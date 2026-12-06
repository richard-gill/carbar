import { Redis } from '@upstash/redis';
import { getSecret } from 'astro:env/server';

let client: Redis | null = null;

/** Shared Upstash Redis client (env vars are set by the Vercel Upstash integration) */
export function redis(): Redis {
  client ??= new Redis({
    url: getSecret('KV_REST_API_URL') ?? '',
    token: getSecret('KV_REST_API_TOKEN') ?? '',
  });
  return client;
}
