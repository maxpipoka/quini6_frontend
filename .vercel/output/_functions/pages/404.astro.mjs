;!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="d81cae8a-9b35-474d-8564-5c0374df3b1e",e._sentryDebugIdIdentifier="sentry-dbid-d81cae8a-9b35-474d-8564-5c0374df3b1e")}catch(e){}}();/* empty css                                           */
import '../chunks/sentry.server.config_BR5KkqUU.mjs';
import '../chunks/_sentry-release-injection-file_BHO-pfg3.mjs';
import { f as createComponent, k as renderComponent, r as renderTemplate, m as maybeRenderHead } from '../chunks/astro/server_Cs7eO85N.mjs';
import 'piccolore';
import { $ as $$Layout } from '../chunks/Layout_DOULEXLA.mjs';
import { $ as $$Header, a as $$Container, b as $$Footer } from '../chunks/Container_C8vZ3oEn.mjs';
import { $ as $$Button } from '../chunks/Button_D3_aqL6f.mjs';
export { renderers } from '../renderers.mjs';

const $$404 = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "P\xE1gina no encontrada", "description": "La p\xE1gina que busca no existe. Vuelva al inicio para consultar los sorteos del Quini 6.", "noIndex": true, "noFollow": true }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "Header", $$Header, { "currentPath": "/404" })} ${maybeRenderHead()}<main id="main-content" class="flex flex-1 items-center" role="main"> ${renderComponent($$result2, "Container", $$Container, { "maxWidth": "md", "class": "py-16 text-center" }, { "default": ($$result3) => renderTemplate` <p class="font-sans text-6xl font-bold text-primary-600">404</p> <h1 class="mt-4 font-sans text-display-sm text-text-primary">Página no encontrada</h1> <p class="mt-2 text-text-secondary">
La página que busca no existe o fue movida. Puede volver al inicio y consultar el historial
        de sorteos.
</p> <div class="mt-8 flex justify-center"> ${renderComponent($$result3, "Button", $$Button, { "href": "/", "variant": "primary" }, { "default": ($$result4) => renderTemplate`Volver al inicio` })} </div> ` })} </main> ${renderComponent($$result2, "Footer", $$Footer, {})} ` })}`;
}, "D:/Desarrollo/quini6_frontend/src/pages/404.astro", void 0);

const $$file = "D:/Desarrollo/quini6_frontend/src/pages/404.astro";
const $$url = "/404";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$404,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
