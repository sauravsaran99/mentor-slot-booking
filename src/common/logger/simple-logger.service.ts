// logger/simple-logger.service.ts
export class SimpleLoggerService {
  log(message: string) {
    console.log('[DEV LOG]', message);
  }
}
