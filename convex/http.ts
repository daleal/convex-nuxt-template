import { httpRouter } from 'convex/server';
import { clerkWebhookHandler } from '~/convex/clerk/http';

const http = httpRouter();

http.route({
  path: '/clerk',
  method: 'POST',
  handler: clerkWebhookHandler,
});

export default http;
