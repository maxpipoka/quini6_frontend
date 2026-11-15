;!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="707fe2ee-6599-4541-85da-0a808a33253c",e._sentryDebugIdIdentifier="sentry-dbid-707fe2ee-6599-4541-85da-0a808a33253c")}catch(e){}}();import '../../chunks/_sentry-release-injection-file_ccb94ea1.mjs';
export { renderers } from '../../renderers.mjs';

const POST = async ({ request }) => {
  request.headers.get("authorization");
  {
    console.error("VERCEL_DEPLOY_HOOK_SECRET not configured");
    return new Response(JSON.stringify({ error: "Server configuration error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
