import { Webhook } from 'svix';

const WEBHOOKS_SECRET = process.env.CLERK_WEBHOOKS_SECRET ?? '';

export const verifyClerkWebhook = async (req: Request) => {
  const webhook = new Webhook(WEBHOOKS_SECRET);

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
