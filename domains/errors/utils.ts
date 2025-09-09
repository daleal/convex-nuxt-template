import { ConvexError } from 'convex/values';

type ConvexErrorPayload = {
  code: string
  message?: string
};

type SignedConvexErrorPayload = ConvexErrorPayload & {
  __internal: 'true'
};

type InternalConvexError = ConvexError<SignedConvexErrorPayload>;

export const isConvexError = (error: unknown): error is InternalConvexError => {
  return error instanceof ConvexError && error.data.__internal === 'true';
};
