import { z } from 'zod';

const schema = z.object({
  JWT_SECRET: z.string().min(16, 'JWT_SECRET must be set and at least 16 characters'),
  JWT_EXPIRES_IN: z.string().default('7d'),
  PORT: z.coerce.number().default(4100),
  FRONTEND_ORIGIN: z.string().default('http://localhost:5173'),
  GOOGLE_CLIENT_ID: z.string().optional(),
  // Number of reverse-proxy hops in front of the app (1 on Render, Railway, Fly).
  // Without it every request looks like it came from the proxy, so the rate
  // limiters lump all users into one bucket. Leave at 0 when nothing proxies.
  TRUST_PROXY: z.coerce.number().int().min(0).default(0),
});

export const config = schema.parse(process.env);
