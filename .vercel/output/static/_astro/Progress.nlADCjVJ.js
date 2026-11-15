import{jsxs as l,jsx as r}from"react/jsx-runtime";import{useRef as h,useState as b,useEffect as x}from"react";import"./_sentry-release-injection-file.CLyhPnX-.js";(function(){try{var e=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="26fe08f6-6399-49a4-8e91-337ee81e5de4",e._sentryDebugIdIdentifier="sentry-dbid-26fe08f6-6399-49a4-8e91-337ee81e5de4")}catch{}})();const y={processing:"Procesando archivo...",committing:"Guardando sorteos...",completed:"Completado",error:"Error"},v={processing:"bg-primary-600",committing:"bg-blue-600",completed:"bg-success-600",error:"bg-error-600"},k=({value:e,stage:t="processing",label:a,showPercentage:c=!0,"aria-live":u="polite",className:m="",id:f})=>{const n=h(f??`progress-${Math.random().toString(36).slice(2,9)}`),[o,g]=b(e===void 0);x(()=>{g(e===void 0)},[e]);const i=a??y[t],s=v[t],d=o?"":`${Math.round(Math.max(0,Math.min(100,e??0)))}%`,p={animation:"indeterminate 1.5s infinite ease-in-out"};return l("div",{id:n.current,className:`w-full ${m}`,role:"progressbar","aria-valuenow":o?void 0:Math.round(Math.max(0,Math.min(100,e??0))),"aria-valuemin":0,"aria-valuemax":100,"aria-live":u,"aria-label":i,children:[l("div",{className:"mb-2 flex items-center justify-between gap-2",children:[r("span",{className:"text-sm font-medium text-neutral-700 dark:text-neutral-300",id:`${n.current}-label`,children:i}),c&&!o&&r("span",{className:"font-mono text-sm text-neutral-500 dark:text-neutral-400",id:`${n.current}-percentage`,children:d})]}),r("div",{className:"relative h-2 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-700",children:o?r("div",{className:`${s} h-full w-1/4`,style:p,"aria-hidden":!0}):r("div",{id:`${n.current}-bar`,className:`${s} h-full transition-all duration-300 ease-out`,style:{width:d},role:"presentation"})}),a&&r("p",{className:"mt-1 text-xs text-neutral-500 dark:text-neutral-400",id:`${n.current}-detail`,children:a}),r("style",{children:`
        @keyframes indeterminate {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(400%);
          }
        }

        @media (forced-colors: active) {
          .progress-container > div:last-child {
            forced-color-adjust: none;
            background-color: Canvas;
            border: 1px solid CanvasText;
          }
          .h-full bg-primary-500 rounded-full transition-all duration-300,
          .animate-pulse {
            forced-color-adjust: none;
            background-color: Highlight;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .h-full bg-primary-500 rounded-full transition-all duration-300 {
            transition: none;
          }
          .animate-pulse {
            animation: none;
            width: 50%;
          }
        }
      `})]})};export{k as P};
