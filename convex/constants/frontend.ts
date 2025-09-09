import { fromEnv } from './utils';

export const ORIGIN = fromEnv('FRONTEND_ORIGIN') ?? 'http://localhost:3000';
