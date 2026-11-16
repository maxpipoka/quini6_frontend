;!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="07988139-2a78-4958-bc0c-56cbd82871f1",e._sentryDebugIdIdentifier="sentry-dbid-07988139-2a78-4958-bc0c-56cbd82871f1")}catch(e){}}();/* empty css                                              */
import '../../chunks/sentry.server.config_CbBpjCt_.mjs';
import '../../chunks/_sentry-release-injection-file_DexgFDSQ.mjs';
import { e as createAstro, f as createComponent, m as maybeRenderHead, h as addAttribute, r as renderTemplate, n as renderSlot, l as renderScript, k as renderComponent } from '../../chunks/astro/server_Cs7eO85N.mjs';
import 'piccolore';
import { $ as $$Layout } from '../../chunks/layout_B8K7IcQ7.mjs';
import { jsxs, jsx } from 'react/jsx-runtime';
import { useState, useRef, useEffect } from 'react';
import { Calendar, Filter, X } from 'lucide-react';
import { M as MODALITY_ORDER } from '../../chunks/schemas_BXB0GcuA.mjs';
import { $ as $$Table } from '../../chunks/Table_D0UDBrWJ.mjs';
import 'clsx';
/* empty css                                    */
import { D as DrawFormWizard } from '../../chunks/DrawFormWizard_Cj9VH9Cw.mjs';
export { renderers } from '../../renderers.mjs';

function DrawTableFilters({
  initialFilters,
  onFilterChange,
  isLoading = false
}) {
  const [filters, setFilters] = useState({
    startDate: initialFilters?.startDate ?? "",
    endDate: initialFilters?.endDate ?? "",
    modality: initialFilters?.modality ?? ""
  });
  const didMountRef = useRef(false);
  useEffect(() => {
    onFilterChange?.(filters);
    if (didMountRef.current) {
      window.dispatchEvent(new CustomEvent("filters-changed", { detail: filters }));
    }
    didMountRef.current = true;
  }, [filters, onFilterChange]);
  const handleChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };
  const handleClear = () => {
    const cleared = { startDate: "", endDate: "", modality: "" };
    setFilters(cleared);
    onFilterChange?.(cleared);
  };
  const hasActiveFilters = filters.startDate || filters.endDate || filters.modality;
  return /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-4 rounded-xl border border-border bg-surface-elevated p-4 lg:flex-row", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
      /* @__PURE__ */ jsxs("label", { htmlFor: "start-date", className: "mb-1 block text-sm font-medium text-text-secondary", children: [
        /* @__PURE__ */ jsx(Calendar, { className: "mr-1 inline size-4", "aria-hidden": "true" }),
        "Fecha desde"
      ] }),
      /* @__PURE__ */ jsx(
        "input",
        {
          type: "date",
          id: "start-date",
          value: filters.startDate,
          onChange: (e) => handleChange("startDate", e.target.value),
          disabled: isLoading,
          className: "w-full rounded-lg border border-border bg-surface px-4 py-2.5 text-text-primary placeholder-text-muted transition-colors focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:cursor-not-allowed disabled:opacity-50"
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
      /* @__PURE__ */ jsxs("label", { htmlFor: "end-date", className: "mb-1 block text-sm font-medium text-text-secondary", children: [
        /* @__PURE__ */ jsx(Calendar, { className: "mr-1 inline size-4", "aria-hidden": "true" }),
        "Fecha hasta"
      ] }),
      /* @__PURE__ */ jsx(
        "input",
        {
          type: "date",
          id: "end-date",
          value: filters.endDate,
          onChange: (e) => handleChange("endDate", e.target.value),
          disabled: isLoading,
          className: "w-full rounded-lg border border-border bg-surface px-4 py-2.5 text-text-primary placeholder-text-muted transition-colors focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:cursor-not-allowed disabled:opacity-50"
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
      /* @__PURE__ */ jsxs(
        "label",
        {
          htmlFor: "modality-filter",
          className: "mb-1 block text-sm font-medium text-text-secondary",
          children: [
            /* @__PURE__ */ jsx(Filter, { className: "mr-1 inline size-4", "aria-hidden": "true" }),
            "Modalidad"
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        "select",
        {
          id: "modality-filter",
          value: filters.modality,
          onChange: (e) => handleChange("modality", e.target.value),
          disabled: isLoading,
          className: "w-full rounded-lg border border-border bg-surface px-4 py-2.5 text-text-primary transition-colors focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:cursor-not-allowed disabled:opacity-50",
          children: [
            /* @__PURE__ */ jsx("option", { value: "", children: "Todas" }),
            MODALITY_ORDER.map((modality) => /* @__PURE__ */ jsx("option", { value: modality, children: modality.charAt(0) + modality.slice(1).toLowerCase().replace("_", " ") }, modality))
          ]
        }
      )
    ] }),
    hasActiveFilters && /* @__PURE__ */ jsxs(
      "button",
      {
        type: "button",
        onClick: handleClear,
        disabled: isLoading,
        className: "flex h-fit items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-text-secondary transition-colors hover:bg-surface hover:text-text-primary disabled:cursor-not-allowed disabled:opacity-50",
        "aria-label": "Limpiar filtros",
        children: [
          /* @__PURE__ */ jsx(X, { className: "size-4", "aria-hidden": "true" }),
          /* @__PURE__ */ jsx("span", { className: "font-medium", children: "Limpiar filtros" })
        ]
      }
    )
  ] });
}

const $$Astro = createAstro("https://quini6.com");
const $$Modal = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Modal;
  const {
    isOpen,
    id,
    title,
    size = "md",
    class: className = "",
    closeOnBackdrop = true,
    closeOnEscape = true,
    // onClose is handled via custom event in client script
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onClose: _onClose,
    "aria-describedby": ariaDescribedBy,
    // aria-labelledby is handled via aria-labelledby={titleId} in the template
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    "aria-labelledby": _ariaLabelledBy,
    // rest is not needed as we spread on the root element
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    ..._rest
  } = Astro2.props;
  const modalId = id ?? `modal-${Math.random().toString(36).slice(2, 9)}`;
  const titleId = title ? `${modalId}-title` : void 0;
  const sizeClasses = {
    sm: "max-w-sm",
    md: "max-w-lg",
    lg: "max-w-2xl"
  };
  return renderTemplate`${maybeRenderHead()}<div${addAttribute(modalId, "id")}${addAttribute([
    "fixed inset-0 z-modal-backdrop flex items-center justify-center p-4",
    { hidden: !isOpen }
  ], "class:list")} role="dialog" aria-modal="true"${addAttribute(titleId, "aria-labelledby")}${addAttribute(ariaDescribedBy, "aria-describedby")} data-modal-root${addAttribute(closeOnBackdrop, "data-close-on-backdrop")}${addAttribute(closeOnEscape, "data-close-on-escape")} data-astro-cid-hrybwmjy>  <div class="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-200" aria-hidden="true" data-modal-backdrop data-astro-cid-hrybwmjy></div>  <div${addAttribute([
    `relative w-full ${sizeClasses[size]}
      max-h-[90vh] transform animate-fade-in
      animate-in animate-zoom-in-95 overflow-hidden rounded-xl
      bg-surface shadow-xl transition-all
      duration-200 ease-out
      focus:outline-none`,
    className
  ], "class:list")} data-modal-panel data-astro-cid-hrybwmjy> ${title && renderTemplate`<header class="flex items-center justify-between border-b border-border px-6 py-4" data-astro-cid-hrybwmjy> <h2${addAttribute(titleId, "id")} class="text-heading-md font-semibold text-text-primary" data-astro-cid-hrybwmjy> ${title} </h2> <button type="button" class="rounded-lg p-1 text-text-muted transition-colors hover:bg-neutral-100 hover:text-text-primary focus:outline-none focus:ring-2 focus:ring-focus focus:ring-offset-2 dark:hover:bg-neutral-800" aria-label="Cerrar modal" data-modal-close data-astro-cid-hrybwmjy> <svg class="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" data-astro-cid-hrybwmjy> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" data-astro-cid-hrybwmjy></path> </svg> </button> </header>`} <div class="max-h-[calc(90vh-80px)] overflow-y-auto px-6 py-4" data-modal-content data-astro-cid-hrybwmjy> ${renderSlot($$result, $$slots["default"])} </div> </div> </div> ${renderScript($$result, "D:/Desarrollo/quini6_frontend/src/components/ui/Modal.astro?astro&type=script&index=0&lang.ts")} `;
}, "D:/Desarrollo/quini6_frontend/src/components/ui/Modal.astro", void 0);

const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  return renderTemplate`${renderScript($$result, "D:/Desarrollo/quini6_frontend/src/pages/admin/draws/index.astro?astro&type=script&index=0&lang.ts")} ${renderComponent($$result, "AdminLayout", $$Layout, { "title": "Gesti\xF3n de Sorteos - Admin Quini 6", "data-astro-cid-o37htkrf": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="space-y-6" data-astro-cid-o37htkrf> <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between" data-astro-cid-o37htkrf> <div data-astro-cid-o37htkrf> <h1 class="font-sans text-2xl font-bold text-text-primary" data-astro-cid-o37htkrf>Gestión de Sorteos</h1> <p class="mt-1 text-text-secondary" data-astro-cid-o37htkrf>Administra los sorteos del Quini 6</p> </div> <div class="flex items-center gap-3" data-astro-cid-o37htkrf> <a href="/admin/imports/upload" class="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-medium text-text-primary transition-colors hover:bg-surface-elevated focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2" data-astro-cid-o37htkrf> <svg class="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-o37htkrf><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" data-astro-cid-o37htkrf></path></svg>
Importar Sorteos
</a> <button id="create-draw-btn" class="hover:bg-primary-500/90 flex items-center gap-2 rounded-lg bg-primary-500 px-4 py-2.5 text-white transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-surface" data-astro-cid-o37htkrf> <svg class="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-astro-cid-o37htkrf><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" data-astro-cid-o37htkrf></path></svg>
Crear Sorteo
</button> </div> </div> <!-- Filters --> ${renderComponent($$result2, "DrawTableFilters", DrawTableFilters, { "client:load": true, "client:component-hydration": "load", "client:component-path": "@components/admin/DrawTableFilters.tsx", "client:component-export": "DrawTableFilters", "data-astro-cid-o37htkrf": true })} <!-- Draws Table --> <div class="overflow-hidden rounded-xl border border-border bg-surface-elevated" data-astro-cid-o37htkrf> <div class="overflow-x-auto" data-astro-cid-o37htkrf> ${renderComponent($$result2, "Table", $$Table, { "columns": [
    { key: "officialNumber", header: "N\xBA Oficial", align: "center" },
    { key: "drawDate", header: "Fecha", align: "center" },
    { key: "results", header: "Resultados", render: () => ({ html: "" }) },
    // Handled by JS
    { key: "actions", header: "Acciones", align: "center", render: () => ({ html: "" }) }
    // Handled by JS
  ], "data": [], "rowKey": "id", "emptyState": "No hay sorteos registrados", "loadingState": true, "loadingText": "Cargando sorteos...", "aria-label": "Tabla de sorteos", "data-astro-cid-o37htkrf": true }, { "tbody": async ($$result3) => renderTemplate`<tbody id="draws-table-body" class="divide-y divide-border" data-astro-cid-o37htkrf> <tr data-astro-cid-o37htkrf> <td colspan="5" class="py-8 text-center" data-astro-cid-o37htkrf> <span class="inline-block size-8 animate-spin rounded-full border-4 border-primary-500 border-t-transparent" data-astro-cid-o37htkrf></span> <span class="sr-only" data-astro-cid-o37htkrf>Cargando sorteos...</span> </td> </tr> </tbody>` })} <div id="empty-state" class="hidden py-12 text-center text-text-secondary" data-astro-cid-o37htkrf>
No hay sorteos registrados
</div> </div> <div id="pagination" class="border-t border-border px-4 py-3" data-astro-cid-o37htkrf></div> </div> <!-- Create Modal --> ${renderComponent($$result2, "Modal", $$Modal, { "id": "create-modal", "title": "Crear Nuevo Sorteo", "isOpen": false, "class": "max-h-[90vh] max-w-3xl overflow-hidden", "data-astro-cid-o37htkrf": true }, { "default": async ($$result3) => renderTemplate` <div id="create-modal-content" class="p-0" data-astro-cid-o37htkrf> ${renderComponent($$result3, "DrawFormWizard", DrawFormWizard, { "client:load": true, "isEditing": false, "client:component-hydration": "load", "client:component-path": "@components/admin/DrawFormWizard.tsx", "client:component-export": "DrawFormWizard", "data-astro-cid-o37htkrf": true })} </div> ` })} <!-- Edit Modal --> ${renderComponent($$result2, "Modal", $$Modal, { "id": "edit-modal", "title": "Editar Sorteo", "isOpen": false, "class": "max-h-[90vh] max-w-3xl overflow-hidden", "data-astro-cid-o37htkrf": true }, { "default": async ($$result3) => renderTemplate` <div id="edit-modal-content" class="p-0" data-astro-cid-o37htkrf> ${renderComponent($$result3, "DrawFormWizard", DrawFormWizard, { "client:load": true, "isEditing": true, "client:component-hydration": "load", "client:component-path": "@components/admin/DrawFormWizard.tsx", "client:component-export": "DrawFormWizard", "data-astro-cid-o37htkrf": true })} </div> ` })} <!-- Toast Container --> <div id="toast-container" class="fixed bottom-4 right-4 z-50 flex flex-col gap-2" data-astro-cid-o37htkrf></div> </div> ${renderScript($$result2, "D:/Desarrollo/quini6_frontend/src/pages/admin/draws/index.astro?astro&type=script&index=1&lang.ts")}  ` })}`;
}, "D:/Desarrollo/quini6_frontend/src/pages/admin/draws/index.astro", void 0);

const $$file = "D:/Desarrollo/quini6_frontend/src/pages/admin/draws/index.astro";
const $$url = "/admin/draws";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
