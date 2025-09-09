import { ConvexError } from 'convex/values';

type ConvexErrorPayload = {
  code: string
  message?: string
};

export const convexError = (options: ConvexErrorPayload) => {
  return new ConvexError({ ...options, __internal: 'true' });
};
