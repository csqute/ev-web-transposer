import{html as a,SmallButton as i,BarButton as n}from"../ui/components.js";import{StatusBar as y}from"../ui/StatusBar.js";import{ConnectionInline as p}from"../ui/ConnectionInline.js";import{PianoKeyboard as w}from"../ui/PianoKeyboard.js";import{KeyGrid as T}from"../ui/KeyGrid.js";import{TransposePad as x}from"../ui/TransposePad.js";import{MainControlBar as M}from"../ui/MainControlBar.js";import{APP_NAME as N,APP_VERSION as B}from"../app/version.js";import{hasUses as A,licenseView as O,openDialog as u,route as o,settings as d,updateSettings as m}from"../app/store.js";import{navigate as I}from"../app/router.js";import{toggleFullscreen as D}from"../app/fullscreen.js";import{isConnected as E,sendTranspose as L}from"../core/midi/engine.js";import{noteLabel as g,offsetForTap as _,signedOffset as k,wrapOffset as F}from"../core/midi/notes.js";function h(r,$){const l=d.value.offset,s=Math.max(-12,Math.min(12,r));if(s!==l){if(E()&&!A(1)){u("paywall");return}m({offset:s}),L(s,{consume:!0,reason:$}).catch(()=>{})}}function Y({embedded:r=!1,onNavigate:$=null}){const l=O(),s=d.value.offset,f=d.value.step,v=d.value.interfaceStyle,c=v==="MINIMAL",S=l.text,P=`balance${l.className?` ${l.className}`:""}`,t=e=>$?$(e):I(e),b=e=>{h(_(s,e),"\u79FB\u8C03")},C=e=>{h(F(s+e),"\u79FB\u8C03")};return a`
    <div class=${`main-screen${r?" embedded":""}`}>
      ${r?a`
            <div
              class="embedded-nav"
              onPointerDown=${e=>e.stopPropagation()}
              onClick=${e=>e.stopPropagation()}
            >
              <${p} />
              <${n} label="歌单" active=${o.value==="setlist"} onClick=${()=>t("setlist")} />
              <${n}
                label="音色"
                active=${["sounds","sounds-2","sounds-3"].includes(o.value)}
                onClick=${()=>t("sounds")}
              />
              <${n} label="打鼓" active=${o.value==="drums"} onClick=${()=>t("drums")} />
              <${n} label="调音台" active=${o.value==="mixer"} onClick=${()=>t("mixer")} />
              <${n} label="通道" active=${o.value==="midi-config"} onClick=${()=>t("midi-config")} />
              <${n} label="工作室" active=${o.value==="studio"} onClick=${()=>t("studio")} />
              <${n} label="设置" onClick=${()=>u("settings")} />
            </div>
            <div
              class="embedded-compact"
              onPointerDown=${e=>e.stopPropagation()}
              onClick=${e=>e.stopPropagation()}
            >
              <${p} />
              <${n}
                label="通道"
                active=${o.value==="midi-config"}
                onClick=${()=>t("midi-config")}
              />
              <${n}
                label="工作室"
                className="compact-studio"
                active=${o.value==="studio"}
                onClick=${()=>t("studio")}
              />
              ${c?null:a`
              <div class="compact-current">
                <div class="compact-current-line">
                  <span class="compact-current-label">当前</span>
                  <span class="compact-current-value">${k(s)}</span>
                  <span class="compact-current-note">（${g(s)}）</span>
                </div>
                <div class="compact-current-bar" aria-hidden="true">
                  <i style=${{width:`${(s+12)/24*100}%`}}></i>
                </div>
              </div>`}
            </div>
          `:a`
      <div class="topbar">
        <${p} />
        <${y} />
        <span class=${P}>${S}</span>
        <div class="titleblock">
          <h1>${N}</h1>
          <span class="version">v${B}</span>
        </div>
        <div class="top-actions">
          <${i} label="歌单" onClick=${()=>t("setlist")} />
          <${i} label="音色" onClick=${()=>t("sounds")} />
          <${i} label="打鼓" onClick=${()=>t("drums")} />
          <${i} label="调音台" onClick=${()=>t("mixer")} />
          <${i} label="通道" onClick=${()=>t("midi-config")} />
          <${i} label="工作室" onClick=${()=>t("studio")} />
          <${i} label="设置" onClick=${()=>u("settings")} />
          <button
            type="button"
            class="icon-btn"
            title="全屏 / 专注模式"
            aria-label="全屏或专注模式"
            onClick=${()=>D()}
          >⛶</button>
        </div>
      </div>
      `}

      ${c?null:a`
      <div class="current-row">
        <div class="current-left">
          <div class="current-line">
            <span class="current-label">当前</span>
            <span class="current-offset">${k(s)}</span>
            <span class="current-note">（${g(s)}）</span>
          </div>
          <div class="offset-bar" aria-hidden="true">
            <div class="offset-fill" style=${{width:`${(s+12)/24*100}%`}}></div>
          </div>
        </div>
      </div>`}

      <div class=${`keyboard-area${c?" minimal-area":""}`}>
        ${c?a`<${x}
              offset=${s}
              step=${f}
              onTranspose=${C}
              onStepChange=${e=>m({step:e})}
            />`:v==="LARGE_BUTTONS"?a`<${T} offset=${s} onSelect=${b} />`:a`<${w} offset=${s} onSelect=${b} />`}
      </div>

      ${c?null:a`
      <${M}
        step=${f}
        onTranspose=${C}
        onStepChange=${e=>m({step:e})}
      />`}
    </div>
  `}export{Y as MainScreen};
