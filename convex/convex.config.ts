import migrations from '@convex-dev/migrations/convex.config';
import { defineApp } from 'convex/server';

const application = defineApp();
application.use(migrations);

export default application;
