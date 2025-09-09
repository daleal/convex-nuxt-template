import { fromEnv } from './utils';

export const FRONTEND_API_URL = fromEnv('CLERK_FRONTEND_API_URL') ?? '';
