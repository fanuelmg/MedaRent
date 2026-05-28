import app from './app';
import { env } from './config/env';

const startServer = () => {
  app.listen(env.port, () => {
    console.log(`MedaRent API running on port ${env.port} [${env.nodeEnv}]`);
  });
};

startServer();
