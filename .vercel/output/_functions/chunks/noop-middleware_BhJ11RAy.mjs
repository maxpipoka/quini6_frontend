;!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="598d5c77-06ba-4f82-9bb7-ca476e0f0333",e._sentryDebugIdIdentifier="sentry-dbid-598d5c77-06ba-4f82-9bb7-ca476e0f0333")}catch(e){}}();import { x as NOOP_MIDDLEWARE_HEADER } from './astro/server_Cs7eO85N.mjs';

const NOOP_MIDDLEWARE_FN = async (_ctx, next) => {
  const response = await next();
  response.headers.set(NOOP_MIDDLEWARE_HEADER, "true");
  return response;
};

export { NOOP_MIDDLEWARE_FN as N };
