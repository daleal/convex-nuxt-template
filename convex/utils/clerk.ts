import { Webhook } from 'svix';
import * as clerk from '~/convex/constants/clerk';

export const verifyClerkWebhook = async (req: Request) => {
  const webhook = new Webhook(clerk.WEBHOOKS_SECRET);

  try {
    const cloned = req.clone();
    const body = await cloned.text();
    const headers = Object.fromEntries(cloned.headers.entries());
    webhook.verify(body, headers);
  } catch {
    console.error('Invalid Clerk webhook signature');
    throw new Error('Invalid Clerk webhook signature');
  }
};
