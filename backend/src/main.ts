import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { configureApp } from './configure-app';
import type { Environment } from './config/environment';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule, { abortOnError: false });
  configureApp(app);
  app.enableShutdownHooks();
  const config = app.get(ConfigService<Environment, true>);
  await app.listen(config.getOrThrow('PORT', { infer: true }), '127.0.0.1');
}

void bootstrap().catch((error: unknown) => {
  const message =
    error instanceof Error &&
    error.message.startsWith('Invalid backend configuration.')
      ? error.message
      : 'Backend could not start. Check the configured port and environment.';
  new Logger('Bootstrap').error(message);
  process.exitCode = 1;
});
