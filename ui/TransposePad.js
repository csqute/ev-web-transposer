import{useLayoutEffect as h,useRef as b}from"preact/hooks";import{html as y,haptic as r}from"./components.js";import{noteLabel as v,signedOffset as w}from"../core/midi/notes.js";const P=1,z=12;function g({offset:i,step:a,onTranspose:o,onStepChange:f}){const u=b(null),l=b({minus:new Set,plus:new Set,armed:!1,suppressUntil:0});h(()=>{const n=u.current;if(!n)return;let e=0;const s=()=>{cancelAnimationFrame(e),e=requestAnimationFrame(()=>{if(!n.isConnected)return;const $=Math.max(10,Math.min(n.offsetWidth/16,n.offsetHeight/10));n.style.setProperty("--pad-unit",`${Math.round($*10)/10}px`)})};s();const t=typeof ResizeObserver!="undefined"?new ResizeObserver(s):null;return t==null||t.observe(n),window.addEventListener("resize",s),()=>{cancelAnimationFrame(e),t==null||t.disconnect(),window.removeEventListener("resize",s)}},[]);const d=n=>{const e=Math.max(P,Math.min(z,n));e!==a&&f(e)},c=n=>e=>{const s=l.current;try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}s.minus.size===0&&s.plus.size===0&&(s.armed=!1,s.suppressUntil=0),s[n].add(e.pointerId),s.minus.size>0&&s.plus.size>0&&!s.armed&&(s.armed=!0,s.suppressUntil=Date.now()+5e3,i!==0&&(r(),o(-i)))},p=n=>e=>{const s=l.current;s[n].delete(e.pointerId),s.minus.size===0&&s.plus.size===0&&(s.armed=!1)},m=n=>{Date.now()<l.current.suppressUntil||(r(),o(n))};return y`
    <div class="transpose-pad" ref=${u}>
      <div class="pad-current">
        <span class="pad-current-label">当前</span>
        <span class="pad-current-offset">${w(i)}</span>
        <span class="pad-current-note">（${v(i)}）</span>
      </div>
      <div class="pad-nudges">
        <button
          type="button"
          class="pad-btn pad-minus"
          aria-label="移调减（同时按住 − ＋ 归零）"
          onPointerDown=${c("minus")}
          onPointerUp=${p("minus")}
          onPointerCancel=${p("minus")}
          onClick=${()=>m(-a)}
        >
          <span class="pad-symbol main minus" aria-hidden="true"></span>
          <span class="pad-label">移调</span>
        </button>
        <button
          type="button"
          class="pad-btn pad-plus"
          aria-label="移调加（同时按住 − ＋ 归零）"
          onPointerDown=${c("plus")}
          onPointerUp=${p("plus")}
          onPointerCancel=${p("plus")}
          onClick=${()=>m(a)}
        >
          <span class="pad-symbol main plus" aria-hidden="true"></span>
          <span class="pad-label">移调</span>
        </button>
      </div>
      <div class="pad-step">
        <button
          type="button"
          class="pad-step-btn"
          aria-label="步值减"
          onClick=${()=>{r(),d(a-1)}}
        >
          <span class="pad-symbol small">−</span>
        </button>
        <div class="pad-step-value" aria-label=${`\u6B65\u503C ${a}`}>
          <span class="pad-step-label">步值</span>
          <span class="pad-step-number">${a}</span>
        </div>
        <button
          type="button"
          class="pad-step-btn"
          aria-label="步值加"
          onClick=${()=>{r(),d(a+1)}}
        >
          <span class="pad-symbol small">＋</span>
        </button>
      </div>
    </div>
  `}export{g as TransposePad};
