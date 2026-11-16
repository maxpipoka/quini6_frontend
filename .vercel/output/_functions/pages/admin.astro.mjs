;!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="19d8edb6-89d1-48e8-959a-3fd4fcbbb3be",e._sentryDebugIdIdentifier="sentry-dbid-19d8edb6-89d1-48e8-959a-3fd4fcbbb3be")}catch(e){}}();/* empty css                                           */
import '../chunks/sentry.server.config_CbBpjCt_.mjs';
import '../chunks/_sentry-release-injection-file_DexgFDSQ.mjs';
import { e as createAstro, f as createComponent } from '../chunks/astro/server_Cs7eO85N.mjs';
import 'piccolore';
import 'clsx';
export { renderers } from '../renderers.mjs';

const $$Astro = createAstro("https://quini6.com");
const $$Index = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Index;
  return Astro2.redirect("/admin/draws", 302);
}, "D:/Desarrollo/quini6_frontend/src/pages/admin/index.astro", void 0);

const $$file = "D:/Desarrollo/quini6_frontend/src/pages/admin/index.astro";
const $$url = "/admin";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Index,
	file: $$file,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
