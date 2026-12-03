import{useEffect as b,useRef as f,useState as m}from"preact/hooks";import{html as o}from"../ui/components.js";import{licenseView as P}from"../app/store.js";import{StudioGate as U}from"./StudioGate.js";const C=(()=>{try{const r=window.location.hostname;return(r==="localhost"||r==="127.0.0.1"||r==="::1")&&!new URLSearchParams(window.location.search).has("paywall")}catch{return!1}})();function V({embedded:r=!1,mode:c="studio"}){const n=P();return!C&&!n.unlimited&&!n.periodActive?o`<${U} embedded=${r} />`:o`<${I} embedded=${r} mode=${c} />`}const D={studio:"./song-studio/index.html?embed=1&mode=studio",pattern:"./song-studio/index.html?embed=1&mode=pattern",setlist:"./song-studio/index.html?embed=1&mode=setlist"};function I({embedded:r=!1,mode:c="studio"}){const n=c==="pattern"?"pattern":c==="setlist"?"setlist":"studio",E=D[n],R=n==="pattern"?"Pattern \u7A97\u683C":n==="setlist"?"\u6F14\u594F\u5217\u8868":"\u6B4C\u66F2\u5DE5\u4F5C\u5BA4",S=f(null),a=f(!1),s=f(0),l=f(0),$=f(0),[h,T]=m(!("serviceWorker"in navigator)),[d,v]=m(!1),[W,i]=m(!1),[p,y]=m(!1),[L,g]=m(0);b(()=>{a.current=d},[d]),b(()=>{if(h)return;let e=!1;const t=()=>{e||T(!0)},u=setTimeout(t,2500);try{navigator.serviceWorker.ready.then(t).catch(t)}catch{t()}return()=>{e=!0,clearTimeout(u)}},[h]),b(()=>{const e=navigator.serviceWorker;if(!(e!=null&&e.addEventListener))return;const t=()=>{a.current||$.current>=2||($.current+=1,clearTimeout(s.current),s.current=setTimeout(()=>{a.current||g(u=>u+1)},500))};return e.addEventListener("controllerchange",t),()=>{e.removeEventListener("controllerchange",t),clearTimeout(s.current)}},[]),b(()=>{if(d){i(!1);return}const e=setTimeout(()=>i(!0),8e3);return()=>clearTimeout(e)},[d,L,h]);const k=()=>{clearTimeout(s.current),l.current=0,$.current=0,v(!1),y(!1),i(!1),T(!0),g(e=>e+1)},x=()=>{var t;let e=null;try{e=(t=S.current)==null?void 0:t.contentWindow}catch{e=null}if(e!=null&&e.__studio){a.current=!0,l.current=0,$.current=0,v(!0),y(!1),i(!1);return}if(l.current<3){const u=l.current;l.current+=1,clearTimeout(s.current),s.current=setTimeout(()=>{var w,_;(_=(w=S.current)==null?void 0:w.contentWindow)!=null&&_.__studio?(a.current=!0,v(!0),y(!1),i(!1)):g(A=>A+1)},700+u*900);return}v(!1),i(!0),y(!0)};return o`
    <div class=${`sub-screen studio-screen${r?" embedded":""}`}>
      ${d?null:o`
            <div class="studio-loading">
              <div>${p?`${R}\u542F\u52A8\u5931\u8D25`:`${R}\u52A0\u8F7D\u4E2D\u2026`}</div>
              ${p?o`<div class="studio-loading-hint">点下面的按钮重新加载；已经连接过 MIDI 的话设置会保留。</div>`:null}
              ${W||p?o`
                    <button type="button" class="small-btn" onClick=${k}>
                      ${p?"\u91CD\u65B0\u542F\u52A8\u5DE5\u4F5C\u5BA4":"\u91CD\u65B0\u52A0\u8F7D"}
                    </button>
                  `:null}
            </div>
          `}
      ${h?o`
            <iframe
              key=${L}
              ref=${S}
              class="studio-frame"
              data-studio-mode=${n}
              src=${E}
              title=${`Ev Song Studio ${R}`}
              allow="midi; camera"
              onLoad=${x}
            ></iframe>
          `:null}
    </div>
  `}export{V as StudioScreen};
