import { fromEnv } from './utils';

export const FRONTEND_API_URL = fromEnv('CLERK_FRONTEND_API_URL') ?? '';
export const WEBHOOKS_SECRET = fromEnv('CLERK_WEBHOOKS_SECRET') ?? '';
