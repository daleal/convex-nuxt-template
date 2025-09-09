import { z } from 'zod/v4';
import { httpAction } from '~/convex/_generated/server';
import { verifyClerkWebhook } from '~/convex/utils/clerk';
import { internal } from '../_generated/api';

const ExistingUserSchema = z.object({
  id: z.string(),
  email_addresses: z.array(z.object({
    email_address: z.string(),
    id: z.string(),
    verification: z.object({
      status: z.literal('verified'),
    }),
  })),
  primary_email_address_id: z.string(),
  image_url: z.string(),
  first_name: z.string().nullable(),
  last_name: z.string().nullable(),
});

const DeletedUserSchema = z.object({
  id: z.string(),
  object: z.literal('user'),
  deleted: z.literal(true),
});

const UserWebhookSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('user.created'), data: ExistingUserSchema }),
  z.object({ type: z.literal('user.updated'), data: ExistingUserSchema }),
  z.object({ type: z.literal('user.deleted'), data: DeletedUserSchema }),
]);

export const clerkWebhookHandler = httpAction(async (ctx, req) => {
  await verifyClerkWebhook(req);

  const rawBody = await req.json();
  const { type, data } = UserWebhookSchema.parse(rawBody);

  if (type === 'user.created') {
    const { email_addresses: addresses, primary_email_address_id: primaryAddressId, first_name: firstName, last_name: lastName, image_url: imageUrl, id: externalId } = data;

    const email = addresses.find((address) => address.id === primaryAddressId)?.email_address;
    if (email) {
      let name = `${firstName ?? ''} ${lastName ?? ''}`.trim();
      name = name === '' ? 'Unknown' : name;

      await ctx.runMutation(internal.clerk.internal.handleUserCreated, {
        externalId,
        email,
        name,
        imageUrl,
      });
    } else {
      console.warn(`Primary email address not found for user creation with id '${data.id}'`);
    }
  } else if (type === 'user.deleted') {
    await ctx.runMutation(internal.clerk.internal.handleUserDeleted, { externalId: data.id });
  }

  return new Response(
    'OK',
    {
      status: 200,
      headers: new Headers({ 'Access-Control-Allow-Origin': '*' }),
    },
  );
});
