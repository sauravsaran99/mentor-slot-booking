export const LoggerProvider = {
  provide: 'APP_LOGGER',
  useFactory: () => {
    console.log('NODE_ENV =', process.env.NODE_ENV);

    if (process.env.NODE_ENV === 'production') {
      return {
        log: (message: string) => {
          console.log('[PROD LOG]', message);
        },
      };
    }

    return {
      log: (message: string) => {
        console.log('[DEV LOG]', message);
      },
    };
  },
};
