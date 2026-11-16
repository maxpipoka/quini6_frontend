import{M as h,t as b,f as y}from"./schemas.BD9hYiI6.js";import"./_sentry-release-injection-file.DZUWcZcU.js";(function(){try{var e=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},t=new e.Error().stack;t&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[t]="fda4be43-2ccd-4b58-8fc8-43519c2cc124",e._sentryDebugIdIdentifier="sentry-dbid-fda4be43-2ccd-4b58-8fc8-43519c2cc124")}catch{}})();let c=1,u={startDate:"",endDate:"",modality:""},g=1;async function E(e=1,t=u){const r=new URLSearchParams({page:e.toString(),limit:"20"});t.startDate&&r.append("startDate",t.startDate),t.endDate&&r.append("endDate",t.endDate),t.modality&&r.append("modality",t.modality);const a=await fetch(`/api/admin/draws?${r.toString()}`,{credentials:"include"});if(!a.ok)throw new Error("Error al cargar sorteos");return await a.json()}async function v(e){const t=await fetch(`/api/admin/draws/${e}`,{method:"DELETE",credentials:"include",headers:{"X-CSRF-Token":window.getCsrfToken?.()??""}});if(!t.ok){const r=await t.json();throw new Error(r.message??"Error al eliminar sorteo")}}function p(){const e=document.cookie.match(/(?:^|; )csrf_token=([^;]*)/);return e?decodeURIComponent(e[1]):null}window.getCsrfToken=p;function d(e,t="success"){const r=document.getElementById("toast-container");if(!r)return;const a=document.createElement("div");a.className=`toast ${t} flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg animate-slide-in`,a.innerHTML=`
      <span class="text-sm">${e}</span>
      <button class="ml-2 text-current opacity-70 hover:opacity-100" onclick="this.parentElement.remove()">×</button>
    `,r.appendChild(a),setTimeout(()=>a.remove(),5e3)}document.addEventListener("astro:page-load",async()=>{await i()});async function i(){const e=document.getElementById("draws-table-body");if(e){e.innerHTML='<tr><td colspan="5" class="text-center py-8"><span class="animate-spin inline-block size-8 border-4 border-primary-500 border-t-transparent rounded-full"></span><span class="sr-only">Cargando sorteos...</span></td></tr>';try{const t=await E(c,u);k(t.data),T(t.page,t.totalPages)}catch(t){console.error("Error loading draws:",t),e.innerHTML='<tr><td colspan="5" class="text-center py-8 text-error-500">Error al cargar sorteos</td></tr>'}}}function k(e){const t=document.getElementById("draws-table-body"),r=document.getElementById("empty-state");if(t){if(e.length===0){t.innerHTML="",r&&r.classList.remove("hidden");return}r&&r.classList.add("hidden"),t.innerHTML=e.map(a=>{const s=a.results.map(n=>`
        <span class="inline-flex items-center gap-1 px-2 py-1 rounded bg-primary-500/10 text-primary-500 text-xs font-mono">
          ${h[b(n.modality)]}: ${n.numbers.map(o=>y(o)).join(" ")}
        </span>
      `).join(" ");return`
        <tr class="dark:hover:bg-neutral-800/50 transition-colors hover:bg-neutral-50">
          <td class="text-text-primary px-4 py-3 text-sm font-mono">${y(a.officialNumber)}</td>
          <td class="text-text-primary px-4 py-3 text-sm">${new Date(a.drawDate).toLocaleDateString("es-AR")}</td>
          <td class="text-text-primary px-4 py-3 text-sm flex flex-wrap gap-1">${s}</td>
          <td class="text-text-primary px-4 py-3 text-sm">
            <div class="flex items-center gap-2">
              <button
                data-action="edit"
                data-id="${a.officialNumber}"
                class="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-primary-500 hover:bg-primary-500/10 rounded-lg transition-colors"
              >
                <svg class="size-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                Editar
              </button>
              <button
                data-action="delete"
                data-id="${a.officialNumber}"
                class="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-error-500 hover:bg-error-500/10 rounded-lg transition-colors"
              >
                <svg class="size-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                Eliminar
              </button>
            </div>
          </td>
        </tr>
      `}).join(""),t.querySelectorAll('[data-action="edit"]').forEach(a=>{a.addEventListener("click",s=>{const n=s.currentTarget.dataset.id;n&&D(n)})}),t.querySelectorAll('[data-action="delete"]').forEach(a=>{a.addEventListener("click",async s=>{const n=s.currentTarget.dataset.id;if(n&&confirm("¿Está seguro de eliminar este sorteo? Esta acción no se puede deshacer."))try{await v(n),d("Sorteo eliminado correctamente","success"),await i()}catch(o){d(o instanceof Error?o.message:"Error al eliminar","error")}})})}}function T(e,t){const r=document.getElementById("pagination");if(!r)return;if(c=e,g=t,t<=1){r.innerHTML="";return}let a='<nav class="flex items-center justify-center gap-2" aria-label="Paginación">';a+=`
      <button
        data-page="${e-1}"
        ${e===1?"disabled":""}
        class="px-3 py-1.5 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary hover:bg-surface rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Anterior
      </button>
    `;const s=Math.max(1,e-2),n=Math.min(t,e+2);s>1&&(a+='<button data-page="1" class="px-3 py-1.5 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary hover:bg-surface rounded-lg">1</button>',s>2&&(a+='<span class="px-2 text-text-muted">⬦</span>'));for(let o=s;o<=n;o++)a+=`
        <button
          data-page="${o}"
          ${o===e?'aria-current="page"':""}
          class="px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${o===e?"bg-primary-500 text-white":"text-text-secondary hover:text-text-primary hover:bg-surface"}"
        >
          ${o}
        </button>
      `;n<t&&(n<t-1&&(a+='<span class="px-2 text-text-muted">⬦</span>'),a+=`<button data-page="${t}" class="px-3 py-1.5 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary hover:bg-surface rounded-lg">${t}</button>`),a+=`
      <button
        data-page="${e+1}"
        ${e===t?"disabled":""}
        class="px-3 py-1.5 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary hover:bg-surface rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Siguiente
      </button>
    `,a+="</nav>",r.innerHTML=a,r.querySelectorAll("[data-page]").forEach(o=>{o.addEventListener("click",async x=>{const m=parseInt(x.currentTarget.dataset.page??"1");m!==c&&m>=1&&m<=g&&(c=m,await i())})})}let l=null,w=0;function L(){l=null,document.getElementById("create-modal")?.classList.remove("hidden"),window.dispatchEvent(new CustomEvent("modal-open",{detail:{id:"create-modal"}}))}function D(e){l=e;const t=document.getElementById("edit-modal");t&&(t.dataset.drawId=e,t.classList.remove("hidden")),window.dispatchEvent(new CustomEvent("modal-open",{detail:{id:"edit-modal"}})),w+=1,window.dispatchEvent(new CustomEvent("edit-draw-open",{detail:{id:e,token:w}}))}function f(){window.dispatchEvent(new CustomEvent("modal-close-request",{detail:{id:"create-modal"}})),window.dispatchEvent(new CustomEvent("modal-close-request",{detail:{id:"edit-modal"}})),l=null}window.closeModals=f;window.openCreateModal=L;window.addEventListener("filters-changed",async e=>{u=e.detail,c=1,await i()});window.addEventListener("draw-form-submit",async e=>{const{data:t,isEditing:r}=e.detail;r&&l?await S(t,l):await C(t)});window.addEventListener("draws:refresh",async()=>{await i()});async function C(e){try{const t=await fetch("/api/admin/draws",{method:"POST",credentials:"include",headers:{"Content-Type":"application/json","X-CSRF-Token":p()||""},body:JSON.stringify(e)});if(!t.ok){let r="Error al guardar sorteo";try{const a=await t.json();a!==null&&typeof a=="object"&&"message"in a&&typeof a.message=="string"&&(r=String(a.message))}catch{}throw new Error(r)}d("Sorteo creado correctamente","success"),f(),await i()}catch(t){throw d(t instanceof Error?t.message:"Error al guardar","error"),t}}async function S(e,t){try{const r=await fetch(`/api/admin/draws/${t}`,{method:"PATCH",credentials:"include",headers:{"Content-Type":"application/json","X-CSRF-Token":p()||""},body:JSON.stringify(e)});if(!r.ok){const a=await r.json(),n=a!==null&&typeof a=="object"&&"message"in a&&typeof a.message=="string"?String(a.message):"Error al actualizar sorteo";throw new Error(n)}d("Sorteo actualizado correctamente","success"),f(),await i()}catch(r){throw d(r instanceof Error?r.message:"Error al guardar","error"),r}}
