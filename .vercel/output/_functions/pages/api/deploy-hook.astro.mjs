;!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="ec4bdd15-2d93-4a86-9c2e-07a3875550a9",e._sentryDebugIdIdentifier="sentry-dbid-ec4bdd15-2d93-4a86-9c2e-07a3875550a9")}catch(e){}}();import '../../chunks/_sentry-release-injection-file_DtFQQ-3Q.mjs';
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
