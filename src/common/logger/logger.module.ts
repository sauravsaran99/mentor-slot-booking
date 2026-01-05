// app.module.ts or logger.module.ts
import { Module } from '@nestjs/common';
import { LoggerProvider } from './logger.provider';

@Module({
  providers: [LoggerProvider],
  exports: ['APP_LOGGER'],
})
export class LoggerModule {}
