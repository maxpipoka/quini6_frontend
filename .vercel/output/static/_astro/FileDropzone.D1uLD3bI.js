import{jsxs as s,jsx as r}from"react/jsx-runtime";import{useRef as N,useState as g,useId as A,useCallback as i}from"react";import"./_sentry-release-injection-file.CLyhPnX-.js";(function(){try{var a=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},d=new a.Error().stack;d&&(a._sentryDebugIds=a._sentryDebugIds||{},a._sentryDebugIds[d]="ae038253-7495-4a85-af93-9ca777cf020d",a._sentryDebugIdIdentifier="sentry-dbid-ae038253-7495-4a85-af93-9ca777cf020d")}catch{}})();const V=({accept:a=".csv,.xlsx",maxSize:d=10*1024*1024,onFileSelected:u,onError:f,disabled:o=!1,className:D="","data-testid":w})=>{const C=N(null),m=N(null),[c,x]=g(null),[L,h]=g(!1),[b,v]=g(null),t=A(),k=e=>e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(1)} MB`,y=i(e=>{v(null);const l=a.split(",").map(n=>n.trim().toLowerCase()),j="."+e.name.split(".").pop()?.toLowerCase();if(!l.some(n=>n===j||n===e.type)){const n=`Tipo de archivo no permitido. Use: ${a}`;return v(n),f?.(n),!1}if(e.size>d){const n=`Archivo demasiado grande. Máximo: ${k(d)}`;return v(n),f?.(n),!1}return!0},[a,d,f]),p=i(e=>{y(e)&&(x(e),u?.(e))},[y,u]),$=i(()=>{x(null),m.current&&(m.current.value=""),u?.(null)},[u]),z=i(e=>{e.preventDefault(),e.stopPropagation(),o||h(!0)},[o]),F=i(e=>{e.preventDefault(),e.stopPropagation(),!c&&!o&&h(!1)},[c,o]),I=i(e=>{if(e.preventDefault(),e.stopPropagation(),h(!1),o)return;const l=e.dataTransfer?.files[0];l&&p(l)},[o,p]),T=i(e=>{const l=e.target.files?.[0];l&&p(l)},[p]),M=i(e=>{e.stopPropagation(),$()},[$]);return s("div",{ref:C,id:t,"data-testid":w,className:`
        rounded-lg border-2 border-dashed p-8 text-center
        transition-all duration-200
        ${o?"cursor-not-allowed opacity-50":"cursor-pointer"}
        ${L?"dark:bg-primary-900/20 border-primary-400 bg-primary-50":"border-neutral-300 dark:border-neutral-600"}
        ${c?"dark:bg-primary-900/20 border-primary-400 bg-primary-50":""}
        dark:bg-neutral-800/50 bg-neutral-50
        ${D}
      `,onDragOver:z,onDragLeave:F,onDrop:I,children:[r("input",{ref:m,type:"file",id:`${t}-input`,className:"sr-only",accept:a,disabled:o,"aria-describedby":`${t}-hint`,onChange:T,"aria-label":"Seleccionar archivo CSV o XLSX"}),s("label",{htmlFor:`${t}-input`,className:"inline-flex cursor-pointer flex-col items-center gap-4","aria-label":"Arrastra y suelta un archivo aquí o haz clic para seleccionar",children:[r("svg",{className:"size-12 text-neutral-400 dark:text-neutral-500",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24","aria-hidden":"true",children:r("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:1.5,d:"M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"})}),s("div",{children:[r("p",{className:"text-lg font-medium text-neutral-900 dark:text-neutral-100",children:"Arrastra y suelta un archivo aquí"}),s("p",{className:"text-sm text-neutral-500 dark:text-neutral-400",id:`${t}-hint`,children:["o haz clic para seleccionar ",r("span",{className:"font-medium",children:".csv, .xlsx"})]})]})]}),c&&r("div",{id:`${t}-selected`,className:"mt-4","aria-live":"polite",children:s("div",{className:"flex items-center justify-between rounded-lg border border-neutral-200 bg-white p-3 dark:border-neutral-700 dark:bg-neutral-800",children:[s("div",{className:"flex items-center gap-3",children:[r("svg",{className:"size-6 text-primary-600 dark:text-primary-400",fill:"currentColor",viewBox:"0 0 20 20","aria-hidden":"true",children:r("path",{fillRule:"evenodd",d:"M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z",clipRule:"evenodd"})}),s("div",{children:[r("p",{className:"font-medium text-neutral-900 dark:text-neutral-100",children:c.name}),r("p",{className:"text-sm text-neutral-500 dark:text-neutral-400",children:k(c.size)})]})]}),r("button",{type:"button",id:`${t}-remove`,className:"rounded p-1 text-neutral-400 hover:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:hover:text-neutral-300","aria-label":"Eliminar archivo seleccionado",onClick:M,children:r("svg",{className:"size-5",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24","aria-hidden":"true",children:r("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M6 18L18 6M6 6l12 12"})})})]})}),b&&r("div",{id:`${t}-error`,className:"dark:bg-error-900/20 mt-3 rounded-lg border border-error-400 bg-error-50 p-3 text-sm text-error-600 dark:border-error-700 dark:text-error-400",role:"alert","aria-live":"assertive",children:b}),r("style",{children:`
        #${t}:focus-visible {
          outline: 2px solid var(--color-primary-500);
          outline-offset: 2px;
        }

        @media (forced-colors: active) {
          #${t} {
            forced-color-adjust: none;
            border-color: CanvasText;
            background-color: Canvas;
          }
          #${t}:hover {
            border-color: Highlight;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          #${t} {
            transition: none;
          }
        }
      `})]})};export{V as F};
