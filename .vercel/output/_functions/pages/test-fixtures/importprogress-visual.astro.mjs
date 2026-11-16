;!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="817bfa8f-f199-4436-a02f-65e31fa54fa0",e._sentryDebugIdIdentifier="sentry-dbid-817bfa8f-f199-4436-a02f-65e31fa54fa0")}catch(e){}}();/* empty css                                              */
import '../../chunks/sentry.server.config_CbBpjCt_.mjs';
import '../../chunks/_sentry-release-injection-file_DexgFDSQ.mjs';
import { e as createAstro, f as createComponent, p as renderHead, k as renderComponent, r as renderTemplate } from '../../chunks/astro/server_Cs7eO85N.mjs';
import 'piccolore';
import { I as ImportProgress } from '../../chunks/ImportProgress_BXIlAt8g.mjs';
import { s as sampleProps } from '../../chunks/visual-test-data_DWzcUFxx.mjs';
/* empty css                                                    */
export { renderers } from '../../renderers.mjs';

const $$Astro = createAstro("https://quini6.com");
const $$ImportProgressVisual = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$ImportProgressVisual;
  const { state = "default" } = Astro2.url.searchParams;
  const props = sampleProps.ImportProgress[state] ?? sampleProps.ImportProgress.default;
  return renderTemplate`<html lang="es" data-astro-cid-rdsv3uva> <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Visual Test: ImportProgress - ${state}</title>${renderHead()}</head> <body data-test-animate="false" class="min-h-screen bg-neutral-50 p-8 dark:bg-neutral-900" data-astro-cid-rdsv3uva> <main data-astro-cid-rdsv3uva> <h1 class="sr-only" data-astro-cid-rdsv3uva>ImportProgress Component Test</h1> ${renderComponent($$result, "ImportProgress", ImportProgress, { ...props, "client:load": true, "client:component-hydration": "load", "client:component-path": "@/components/admin/ImportProgress", "client:component-export": "default", "data-astro-cid-rdsv3uva": true })} </main> </body></html>`;
}, "D:/Desarrollo/quini6_frontend/src/pages/test-fixtures/ImportProgress-visual.astro", void 0);

const $$file = "D:/Desarrollo/quini6_frontend/src/pages/test-fixtures/ImportProgress-visual.astro";
const $$url = "/test-fixtures/ImportProgress-visual";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$ImportProgressVisual,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
