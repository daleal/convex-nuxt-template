import * as clerk from '~/convex/constants/clerk';

export default {
  providers: [
    {
      applicationID: 'convex',
      domain: clerk.FRONTEND_API_URL,
    },
  ],
};
