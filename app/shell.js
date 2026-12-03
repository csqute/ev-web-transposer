import{useEffect as H,useLayoutEffect as re,useRef as X,useState as O}from"preact/hooks";import{html as s,Toast as ce,StatusDot as le,SmallButton as N,AppDialog as j,BarIconButton as A}from"../ui/components.js";import{StatusBar as ue}from"../ui/StatusBar.js";import{MainScreen as de}from"../screens/MainScreen.js";import{MixerScreen as pe}from"../screens/MixerScreen.js";import{DrumScreen as $e}from"../screens/DrumScreen.js";import{SoundPickerScreen as q}from"../screens/SoundPickerScreen.js";import{SoundChainScreen as U}from"../screens/SoundChainScreen.js";import{SetListScreen as fe}from"../screens/SetListScreen.js";import{MidiConfigScreen as me}from"../screens/MidiConfigScreen.js";import{StudioScreen as x}from"../screens/StudioScreen.js";import{PlaceholderScreen as ge}from"../screens/PlaceholderScreen.js";import{SettingsDialog as he}from"../dialogs/SettingsDialog.js";import{SupportDialog as ve}from"../dialogs/SupportDialog.js";import{PaywallDialog as we}from"../dialogs/PaywallDialog.js";import{SuccessDialog as be}from"../dialogs/SuccessDialog.js";import{PlaceholderDialog as Se}from"../dialogs/PlaceholderDialog.js";import{PresetDialog as Pe}from"../dialogs/PresetDialog.js";import{layout as c,licenseView as ye,midi as J,openDialog as ke,route as T,saveLayout as d,setFocusMode as Q,showToast as Y,ui as F}from"./store.js";import{navigate as $}from"./router.js";import{toggleFullscreen as Me}from"./fullscreen.js";import{isAppleTouchDevice as De}from"../core/midi/access.js";import{APP_NAME as Ie,APP_VERSION as Ce}from"./version.js";import{PANE_SCREENS as Z,PANE_TITLES as W,withPaneAdded as ee,withPaneMoved as Ae,withPaneRemoved as Le,withPanesSwapped as Ee,withPaneScreen as z}from"./panes.js";const Ne="https://apps.apple.com/app/id6757226617",Te=320,_e=340;function Re(){const n=De();return s`
    <div class="midi-banner" role="status">
      <div class="midi-banner-text">
        <strong>这个浏览器没有 Web MIDI</strong>
        <span>
          ${n?"iPad/iPhone \u7684 Safari \u4E0D\u652F\u6301\uFF1B\u8BF7\u7528 MIDIWeb Browser \u6253\u5F00\u672C\u9875\u3002":"\u8BF7\u7528 Chrome \u6216 Edge \u6253\u5F00\u672C\u9875\uFF08\u9700 HTTPS\uFF09\u3002"}
        </span>
      </div>
      <div class="midi-banner-actions">
        <button type="button" class="banner-btn" onClick=${async()=>{try{await navigator.clipboard.writeText(window.location.href),Y("\u7F51\u5740\u5DF2\u590D\u5236\uFF0C\u8BF7\u5230 MIDIWeb Browser \u91CC\u7C98\u8D34\u6253\u5F00")}catch{Y("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u590D\u5236\u5730\u5740\u680F\u7F51\u5740")}}}>复制网址</button>
        ${n?s`<a class="banner-btn link" href=${Ne} target="_blank" rel="noreferrer">MIDIWeb Browser</a>`:null}
      </div>
    </div>
  `}function Be(){const n=F.value.dialog;return s`
    ${n==="settings"?s`<${he} />`:null}
    ${n==="support"?s`<${ve} />`:null}
    ${n==="paywall"?s`<${we} />`:null}
    ${n==="placeholder"?s`<${Se} />`:null}
    ${n==="presets"?s`<${Pe} />`:null}
    <${be} />
  `}function Oe({screen:n,embedded:a=!1,onNavigate:i=null}){switch(n){case"transpose":return s`<${de} embedded=${a} onNavigate=${i} />`;case"mixer":return s`<${pe} embedded=${a} />`;case"drums":return s`<${$e} embedded=${a} />`;case"midi-config":return s`<${me} embedded=${a} />`;case"sounds":return s`<${q} embedded=${a} pane=${0} />`;case"sounds-2":return s`<${q} embedded=${a} pane=${1} />`;case"sounds-3":return s`<${q} embedded=${a} pane=${2} />`;case"chain":return s`<${U} embedded=${a} pane=${0} />`;case"chain-2":return s`<${U} embedded=${a} pane=${1} />`;case"chain-3":return s`<${U} embedded=${a} pane=${2} />`;case"setlist":return s`<${fe} embedded=${a} />`;case"studio":return s`<${x} embedded=${a} mode="studio" />`;case"studio-pattern":return s`<${x} embedded=${a} mode="pattern" />`;case"studio-setlist":return s`<${x} embedded=${a} mode="setlist" />`;default:return s`<${ge} screen=${n} />`}}function xe({screen:n,onNavigate:a}){const i=X(null),[p,h]=O({width:0,height:0});if(re(()=>{const l=i.current;if(!l)return;let b=0;const P=()=>{cancelAnimationFrame(b),b=requestAnimationFrame(()=>{if(!l.isConnected)return;const _=l.getBoundingClientRect(),R=Math.round(_.width*100)/100,D=Math.round(_.height*100)/100;h(L=>L.width===R&&L.height===D?L:{width:R,height:D})})};P();const y=typeof ResizeObserver!="undefined"?new ResizeObserver(P):null;return y==null||y.observe(l),window.addEventListener("resize",P),window.addEventListener("orientationchange",P),()=>{cancelAnimationFrame(b),y==null||y.disconnect(),window.removeEventListener("resize",P),window.removeEventListener("orientationchange",P)}},[]),n==="studio"||n==="studio-pattern"||n==="studio-setlist")return s`
      <div class="pane-body studio-pane">
        <${x} embedded=${!0} mode=${n==="studio-pattern"?"pattern":n==="studio-setlist"?"setlist":"studio"} />
      </div>
    `;const f=p.width>1&&p.height>1,S=f?Math.min(1,p.width/Te,p.height/_e):1,w=f?{"--pane-zoom":String(S),"--pane-design-w":`${Math.round(p.width/S*100)/100}px`,"--pane-design-h":`${Math.round(p.height/S*100)/100}px`}:void 0,m=f&&p.height<500;return s`
    <div class=${`pane-body${n==="transpose"?" main-pane":""}${m?" pane-compact":""}`}>
      <div class="pane-scale-host" ref=${i}>
        <div class="pane-scaled" style=${w}>
          <${Oe}
            screen=${n}
            embedded=${!0}
            onNavigate=${a}
          />
        </div>
      </div>
    </div>
  `}function Fe({index:n,onClose:a,onSelect:i,onMove:p,onRemove:h,onSettings:f,onFocus:S}){const w=c.value,m=w.panes[n];return s`
    <${j} title=${`\u7A97\u683C \xB7 ${W[m]||m}`} onClose=${a}>
      <div class="pane-dialog">
        <h3 class="section-title">显示页面</h3>
        <div class="pane-page-grid">
          ${Z.map(l=>s`
            <button
              type="button"
              class=${`pane-page-option${l===m?" current":""}${w.panes.includes(l)&&l!==m?" used":""}`}
              onClick=${()=>i(l)}
            >
              <strong>${W[l]}</strong>
              <span>${l===m?"\u5F53\u524D\u7A97\u683C":w.panes.includes(l)?"\u5DF2\u6253\u5F00":"\u53EF\u6DFB\u52A0"}</span>
            </button>
          `)}
        </div>
        <div class="pane-dialog-actions">
          <${N} label="左移" disabled=${n<=0} onClick=${()=>p(-1)} />
          <${N} label="右移" disabled=${n>=w.panes.length-1} onClick=${()=>p(1)} />
          <${N} label="专注此窗格" onClick=${S} />
          <${N} label="设置" onClick=${f} />
          <${N} label="关闭窗格" disabled=${w.panes.length<=1} onClick=${h} />
        </div>
        <p class="hint">
          最多 4 栏（4 栏时排成 2×2）。音色选择和音色链各有 1–3 三个独立窗格，
          可以分别发送到不同琴。点其他窗格即可切换焦点；按住窗格标题拖动可交换位置。
        </p>
      </div>
    <//>
  `}function We({onClose:n,onAdd:a}){const i=c.value,p=Z.filter(h=>!i.panes.includes(h));return s`
    <${j} title="添加窗格" onClose=${n}>
      <div class="pane-dialog">
        <h3 class="section-title">选择新窗格的页面</h3>
        <p class="hint">
          音色选择 1/2/3 和音色链 1/2/3 是相互独立的窗格，可以同时打开并分别发送到三台琴。
          音色链按 KORG / MODX / SX 分链库，每个窗格自己选用哪一条。
        </p>
        <div class="pane-page-grid">
          ${p.map(h=>s`
            <button type="button" class="pane-page-option" onClick=${()=>a(h)}>
              <strong>${W[h]}</strong>
              <span>添加</span>
            </button>
          `)}
        </div>
      </div>
    <//>
  `}function ze(){const n=c.value,[a,i]=O(-1),[p,h]=O(!1),[f,S]=O(null),w=X(!1),m=X(null),l=ye(),b=J.value.devices.filter(e=>e.sendable||e.echoable).length,P=l.text,y=e=>{e!==c.value.focused&&(d({...c.value,focused:e}),$(c.value.panes[e]))},_=e=>{const t=c.value,o=t.panes.indexOf(e);if(o>=0){d({...t,focused:o}),$(e);return}D(t.panes[t.focused]),d(z(t,t.focused,e)),$(e)},R=e=>{const t=c.value,o=e==="sounds"?["sounds","sounds-2","sounds-3"]:[e],r=t.panes.findIndex(u=>o.includes(u));if(r>=0){d({...t,focused:r}),$(t.panes[r]);return}const v=t.panes.map((u,k)=>({item:u,index:k})).filter(({item:u})=>u!=="transpose").map(({index:u})=>u);if(!v.length&&t.panes.length<4){d(ee(t,e)),$(e);return}const I=v.length?v[v.length-1]:t.focused;D(t.panes[I]),d(z(t,I,e)),$(e)},D=e=>{const t=e==="studio"?"studio":e==="studio-pattern"?"pattern":e==="studio-setlist"?"setlist":"";t&&document.querySelectorAll("iframe.studio-frame").forEach(o=>{var r;try{(r=o.contentWindow)==null||r.postMessage({type:"ev-studio:peer-gone",mode:t},window.location.origin)}catch{}})},L=(e,t)=>{const o=c.value,r=o.panes.indexOf(t);if(r>=0&&r!==e){d({...o,focused:r}),$(t),i(-1);return}D(o.panes[e]),d(z(o,e,t)),$(t),i(-1)},te=e=>{d(ee(c.value,e)),$(e),h(!1)},ne=e=>{D(c.value.panes[e]);const t=Le(c.value,e);d(t),$(t.panes[t.focused]),i(-1)},oe=(e,t)=>{d(Ae(c.value,e,t))},se=(e,t)=>{const o=Ee(c.value,e,t);o!==c.value&&(d(o),$(o.panes[o.focused]))},ae=e=>{const t=c.value;e<0||e>=t.panes.length||(d({...t,focused:e}),$(t.panes[e]),i(-1),Q(!0))};H(()=>{const e=t=>{var C;if(t.origin!==window.location.origin)return;const o=(C=t.data)==null?void 0:C.type;if(o!=="ev-studio:focus"&&o!=="ev-studio:expand")return;const r=[...document.querySelectorAll("iframe.studio-frame")].find(g=>g.contentWindow===t.source);if(!r)return;const v=r.closest(".workspace-pane"),u=[...document.querySelectorAll(".workspace-pane")].indexOf(v);if(u<0)return;const k=c.value,M=k.panes[u];M!=="studio"&&M!=="studio-pattern"&&M!=="studio-setlist"||(k.focused!==u&&d({...k,focused:u}),T.value!==M&&$(M),o==="ev-studio:expand"&&(Q(!0),Y("\u5DF2\u653E\u5927\u5DE5\u4F5C\u5BA4\u7A97\u683C\uFF1B\u70B9\u9876\u90E8 \u26F6 \u9000\u51FA\u4E13\u6CE8\u6A21\u5F0F",2600)))};return window.addEventListener("message",e),()=>window.removeEventListener("message",e)},[]),H(()=>()=>{var e;return(e=m.current)==null?void 0:e.call(m)},[]);const ie=(e,t)=>{if(e.pointerType==="mouse"&&e.button!==0||e.target.closest("button"))return;const o=t,r=e.clientX,v=e.clientY;let I=!1,u=o;const k=()=>{window.removeEventListener("pointermove",M),window.removeEventListener("pointerup",C),window.removeEventListener("pointercancel",C),document.body.classList.remove("pane-dragging"),m.current=null},M=g=>{var K;if(g.pointerId!==e.pointerId)return;if(!I){if(Math.hypot(g.clientX-r,g.clientY-v)<8)return;I=!0,document.body.classList.add("pane-dragging"),S({from:o,target:o})}g.preventDefault();const E=document.elementFromPoint(g.clientX,g.clientY),V=(K=E==null?void 0:E.closest)==null?void 0:K.call(E,".workspace-pane");if(!V)return;const B=[...document.querySelectorAll(".workspace-pane")].indexOf(V);B>=0&&B!==u&&(u=B,S({from:o,target:B}))},C=g=>{(g==null?void 0:g.pointerId)!==void 0&&g.pointerId!==e.pointerId||(k(),I&&u!==o&&se(o,u),S(null))};window.addEventListener("pointermove",M,{passive:!1}),window.addEventListener("pointerup",C),window.addEventListener("pointercancel",C),m.current=k};H(()=>{const e=c.value,t=window.location.hash,o=t===""||t==="#"||t==="#/",r=e.panes.indexOf(T.value);if(!w.current){w.current=!0;const v=e.panes[e.focused];if(o&&T.value==="transpose"&&v!=="transpose"){$(v);return}}r<0?d(z(e,e.focused,T.value)):r!==e.focused&&d({...e,focused:r})},[T.value]);const G=n.panes.length===1&&n.panes[0]==="transpose";return s`
    <div class=${`workspace${G?" single-main":""}`}>
      <div class="workspace-bar">
        <div class="workspace-left">
          <${ue} />
          <span class=${`workspace-balance${l.className?` ${l.className}`:""}`}>${P}</span>
        </div>
        <button
          type="button"
          class="workspace-brand"
          title="回到主界面"
          onClick=${()=>_("transpose")}
        >
          <strong>${Ie}</strong>
          <span>v${Ce}</span>
        </button>
        <span class="workspace-conn" title=${b?`\u5DF2\u8FDE\u63A5 ${b} \u53F0\u7434`:"\u672A\u8FDE\u63A5\u7434"}>
          <${le} active=${b>0} danger=${b===0} />
          <span>${b>0?`\u5DF2\u8FDE\u63A5 ${b} \u53F0`:"\u672A\u8FDE\u63A5"}</span>
        </span>
        <div class="workspace-actions">
          ${G?s`
                <${A}
                  label="页面与设置"
                  title="页面与设置"
                  onClick=${()=>i(0)}
                >⋯</${A}>
              `:null}
          <${A}
            label="全屏或专注模式"
            title="全屏 / 专注模式"
            onClick=${()=>Me()}
          >⛶</${A}>
          <${A}
            label="添加窗格"
            title="添加窗格"
            disabled=${n.panes.length>=4}
            onClick=${()=>h(!0)}
          >＋</${A}>
        </div>
      </div>

      <div
        class=${`workspace-panes${F.value.focusMode?" focus":""}`}
        style=${{"--pane-count":String(n.panes.length)}}
        data-pane-count=${n.panes.length}
      >
        ${n.panes.map((e,t)=>s`
          <div
            key=${e}
            class=${`workspace-pane${t===n.focused?" focused":""}${(f==null?void 0:f.from)===t?" dragging":""}${f&&f.target===t&&f.target!==f.from?" drop-target":""}`}
            data-screen=${e}
            onPointerDown=${()=>y(t)}
          >
            <div
              class="pane-head"
              title="按住拖动可交换窗格位置"
              onPointerDown=${o=>ie(o,t)}
            >
              <span class="pane-grip" aria-hidden="true">⠿</span>
              <span class="pane-title">${W[e]}</span>
              ${t===n.focused?s`<span class="pane-focus">当前</span>`:null}
              <button
                type="button"
                class="pane-menu-btn"
                title="窗格选项"
                aria-label="窗格选项"
                onPointerDown=${o=>{o.pointerType==="mouse"&&o.button!==0||(o.preventDefault(),i(t))}}
                onClick=${o=>{o.stopPropagation(),i(t)}}
              >⋯</button>
            </div>
            <${xe}
              screen=${e}
              onNavigate=${e==="transpose"?R:null}
            />
          </div>
        `)}
      </div>
    </div>

    ${a>=0&&a<n.panes.length?s`
          <${Fe}
            index=${a}
            onClose=${()=>i(-1)}
            onSelect=${e=>L(a,e)}
            onMove=${e=>oe(a,e)}
            onRemove=${()=>ne(a)}
            onFocus=${()=>ae(a)}
            onSettings=${()=>{i(-1),ke("settings")}}
          />
        `:null}
    ${p&&n.panes.length<4?s`<${We} onClose=${()=>h(!1)} onAdd=${te} />`:null}
  `}function $t(){const n=F.value.focusMode;return s`
    <div class=${`app${n?" focus-mode":""}`}>
      ${J.value.supported?null:s`<${Re} />`}
      <${ze} />
      <${Be} />
      <${ce} toast=${F.value.toast} />
    </div>
  `}export{$t as App};
