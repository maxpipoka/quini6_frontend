import{forwardRef as g,createElement as s}from"react";(function(){try{var e=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="51d55b75-2783-443d-9a01-29cee75f486c",e._sentryDebugIdIdentifier="sentry-dbid-51d55b75-2783-443d-9a01-29cee75f486c")}catch{}})();/**
 * @license lucide-react v0.372.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var w={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.372.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v0.372.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h=(e,t)=>{const r=g(({color:a="currentColor",size:o=24,strokeWidth:d=2,absoluteStrokeWidth:i,className:u="",children:n,...c},l)=>s("svg",{ref:l,...w,width:o,height:o,stroke:a,strokeWidth:i?Number(d)*24/Number(o):d,className:["lucide",`lucide-${y(e)}`,u].join(" "),...c},[...t.map(([f,b])=>s(f,b)),...Array.isArray(n)?n:[n]]));return r.displayName=`${e}`,r};export{h as c};
