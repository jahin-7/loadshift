import { afterEach, describe, expect, it, vi } from 'vitest';
import request from 'supertest';

const db = { user: { findUnique: vi.fn().mockResolvedValue(null) } };
vi.mock('./db/prisma.js', () => ({ prisma: db }));

process.env.JWT_SECRET = 'test-secret-at-least-16-chars';

// The limiters keep their counts in module state, so each case loads a fresh app.
async function freshApp(trustProxy: string) {
  vi.resetModules();
  process.env.TRUST_PROXY = trustProxy;
  const { createApp } = await import('./app.js');
  return createApp();
}

async function loginAttempts(app: Awaited<ReturnType<typeof freshApp>>, ips: string[]) {
  const statuses: number[] = [];
  for (const ip of ips) {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .set('X-Forwarded-For', ip)
      .send({ email: 'nobody@example.com', password: 'wrongpassword' });
    statuses.push(res.status);
  }
  return statuses;
}

const twentyOneUsers = Array.from({ length: 21 }, (_, i) => `203.0.113.${i + 1}`);

afterEach(() => {
  delete process.env.TRUST_PROXY;
});

describe('auth rate limit behind a proxy', () => {
  it('limits each forwarded client separately when TRUST_PROXY is set', async () => {
    const app = await freshApp('1');
    const statuses = await loginAttempts(app, twentyOneUsers);
    expect(statuses).not.toContain(429);
  });

  it('still limits a single forwarded client after 20 attempts', async () => {
    const app = await freshApp('1');
    const statuses = await loginAttempts(app, Array(21).fill('203.0.113.7'));
    expect(statuses.slice(0, 20)).not.toContain(429);
    expect(statuses[20]).toBe(429);
  });

  it('ignores X-Forwarded-For by default, so it cannot be spoofed locally', async () => {
    const app = await freshApp('0');
    const statuses = await loginAttempts(app, twentyOneUsers);
    expect(statuses[20]).toBe(429);
  });
});
