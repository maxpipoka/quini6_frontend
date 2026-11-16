;!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="bb3f2f23-0418-4f5d-99bc-714693e77cd2",e._sentryDebugIdIdentifier="sentry-dbid-bb3f2f23-0418-4f5d-99bc-714693e77cd2")}catch(e){}}();/* empty css                                                    */
import '../../../../chunks/sentry.server.config_CbBpjCt_.mjs';
import '../../../../chunks/_sentry-release-injection-file_DexgFDSQ.mjs';
import { e as createAstro, f as createComponent, k as renderComponent, r as renderTemplate, m as maybeRenderHead, l as renderScript } from '../../../../chunks/astro/server_Cs7eO85N.mjs';
import 'piccolore';
import { $ as $$Layout } from '../../../../chunks/layout_B8K7IcQ7.mjs';
import { D as DrawFormWizard } from '../../../../chunks/DrawFormWizard_Cj9VH9Cw.mjs';
export { renderers } from '../../../../renderers.mjs';

const $$Astro = createAstro("https://quini6.com");
function getStaticPaths() {
  return [];
}
const $$Edit = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Edit;
  const drawId = Astro2.params.id;
  return renderTemplate`${renderComponent($$result, "AdminLayout", $$Layout, { "title": "Editar Sorteo - Admin Quini 6" }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="mx-auto max-w-4xl"> <div class="mb-6"> <h1 class="font-sans text-2xl font-bold text-text-primary">Editar Sorteo</h1> <p class="mt-1 text-text-secondary">Modifique los datos del sorteo y sus modalidades</p> </div> <div class="rounded-xl border border-border bg-surface-elevated p-6"> ${renderComponent($$result2, "DrawFormWizard", DrawFormWizard, { "client:load": true, "isEditing": true, "drawId": drawId, "onSubmit": (async (data) => {
    const response = await fetch(`/api/admin/draws/${drawId}`, {
      method: "PATCH",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        "X-CSRF-Token": window.getCsrfToken?.() ?? ""
      },
      body: JSON.stringify(data)
    });
    if (!response.ok) {
      let message = "Error al actualizar sorteo";
      try {
        const errorData = await response.json();
        const isValidError = errorData !== null && typeof errorData === "object" && "message" in errorData && typeof errorData.message === "string";
        if (isValidError) {
          message = String(errorData.message);
        }
      } catch {
      }
      throw new Error(message);
    }
    window.location.href = "/admin/draws";
  }), "onCancel": (() => {
    window.location.href = "/admin/draws";
  }), "client:component-hydration": "load", "client:component-path": "@components/admin/DrawFormWizard.tsx", "client:component-export": "DrawFormWizard" })} </div> </div> ${renderScript($$result2, "D:/Desarrollo/quini6_frontend/src/pages/admin/draws/[id]/edit.astro?astro&type=script&index=0&lang.ts")} ` })}`;
}, "D:/Desarrollo/quini6_frontend/src/pages/admin/draws/[id]/edit.astro", void 0);

const $$file = "D:/Desarrollo/quini6_frontend/src/pages/admin/draws/[id]/edit.astro";
const $$url = "/admin/draws/[id]/edit";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Edit,
  file: $$file,
  getStaticPaths,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
