import{useEffect as j,useRef as r,useState as a}from"preact/hooks";import{html as s,AppDialog as ce,AlertDialog as ue,SmallButton as l}from"../ui/components.js";import{renderQrToCanvas as ae,startCameraScanner as de}from"../core/qr.js";import{APP_VERSION as fe}from"../app/version.js";function R(d){const m=Number(d)||0;if(m<1024)return m+" B";const o=m/1024;return o<1024?o.toFixed(1)+" KB":(o/1024).toFixed(1)+" MB"}function pe(d){const m=d.platform==="android"?"\u6765\u81EA\u5B89\u5353\u7248\u3002":d.platform==="web"?"\u6765\u81EA\u7F51\u9875\u7248\u3002":"",o="\u63A5\u6536\u300C"+d.name+"\u300D\uFF08"+R(d.size)+"\uFF09\uFF1F"+m;return d.kind==="backup"?o+"\u5907\u4EFD\u91CC\u5B58\u5728\u7684\u6A21\u5757\u4F1A\u6574\u4F53\u8986\u76D6\u5F53\u524D\u6570\u636E\uFF1B\u6FC0\u6D3B\u6B21\u6570\u3001\u65F6\u957F\u5361\u3001\u6C38\u4E45\u89E3\u9501\u548C\u8BBE\u5907\u7801\u4E0D\u53D7\u5F71\u54CD\uFF0C\u4E5F\u4E0D\u4F1A\u53D1\u9001 MIDI\u3002":o+"\u63A5\u6536\u540E\u4FDD\u5B58\u5230\u6B4C\u66F2\u5E93\uFF0C\u5F53\u524D\u5DE5\u4F5C\u533A\u4E0D\u53D8\u3002"}function we({kind:d="backup",senderName:m="\u5907\u4EFD",payloadProvider:o,onReceived:G,onClose:P}){const[$,ie]=a("send"),[i,y]=a("idle"),[H,v]=a(""),[x,J]=a(""),[C,U]=a(""),[f,b]=a(null),[u,X]=a(null),[D,I]=a(""),[A,M]=a(null),[S,g]=a(!1),[F,w]=a(""),[V,Y]=a(""),h=r(null),Q=r(0),B=r(""),k=r(null),_=r(""),L=r(!1),T=r(G);T.current=G;const O=r(null),W=r(null),Z=r(null),ee=r(null),ne=r(null),te=r(null);function oe(e){var n;if(e.type==="code"){J(e.code),U(e.role),b(null),g(!1),v(e.role==="offer"?"\u7B49\u5F85\u5BF9\u65B9\u626B\u7801\u2026":"\u8BA9\u53D1\u9001\u65B9\u626B\u63CF\u6B64\u786E\u8BA4\u7801\u2026");return}if(e.type==="state"){y(e.state),e.message&&v(e.message),e.state==="connecting"&&b(null);return}if(e.type==="progress"){X({direction:e.direction,bytes:e.bytes,total:e.total});return}if(e.type==="invalid"){v(e.message||"\u914D\u5BF9\u7801\u65E0\u6548");return}if(e.type==="error"){I(e.message||"\u8FDE\u63A5\u5931\u8D25"),y("error"),b(null);return}if(e.type==="done")if(Y(e.role),y("done"),b(null),e.role==="receive"){if(!L.current){L.current=!0;const c=B.current;c?(n=T.current)==null||n.call(T,c,e.meta||{}):v("\u63A5\u6536\u5B8C\u6210")}}else v("\u53D1\u9001\u5B8C\u6210")}function se(e){return{getSendPayload:()=>Promise.resolve(new TextEncoder().encode(_.current)),getSendMeta:()=>Promise.resolve({kind:d,name:m,platform:"web",appVersion:fe}),confirmReceive:n=>(M(n),new Promise(c=>{k.current=c})),writeReceived:n=>(B.current=new TextDecoder().decode(n),Promise.resolve()),emit:n=>{Q.current===e&&oe(n)}}}function E(){if(Q.current+=1,h.current){try{h.current.cancel()}catch{}h.current=null}if(k.current){const e=k.current;k.current=null,M(null),e(!1)}}function q(e){var n;if(E(),ie(e),y("starting"),v(e==="send"?"\u6B63\u5728\u751F\u6210\u8FDE\u63A5\u7801\u2026":"\u5BF9\u51C6\u53D1\u9001\u65B9\u5C4F\u5E55\u4E0A\u7684\u8FDE\u63A5\u7801\u2026"),J(""),U(""),X(null),I(""),Y(""),M(null),g(!1),w(""),L.current=!1,B.current="",e==="send"){if(b(null),!_.current)try{_.current=String((n=o==null?void 0:o())!=null?n:"")}catch(t){I("\u8BFB\u53D6\u8981\u53D1\u9001\u7684\u6570\u636E\u5931\u8D25\uFF1A"+((t==null?void 0:t.message)||t)),y("error");return}const c=++Q.current,p=new window.EVLan.Session({role:"send",localIp:"",adapter:se(c)});h.current=p,p.start()}else{const c=++Q.current,p=new window.EVLan.Session({role:"receive",localIp:"",adapter:se(c)});h.current=p,p.start(),b("receive")}}j(()=>(q("send"),()=>E()),[]),j(()=>{if(!f)return;const e=f==="send"?Z.current:ne.current,n=f==="send"?ee.current:te.current;if(!e||!n)return;let c=!1,p=null;return de({video:e,canvas:n,onFrame:t=>{var K;(K=h.current)==null||K.acceptCode(t)},onError:t=>v("\u626B\u7801\u5931\u8D25\uFF1A"+t)}).then(t=>{if(c)try{t()}catch{}else p=t}).catch(t=>{c||v("\u76F8\u673A\u542F\u52A8\u5931\u8D25\uFF1A"+((t==null?void 0:t.message)||t)+"\u3002\u53EF\u4EE5\u6539\u7528\u300C\u7C98\u8D34\u914D\u5BF9\u7801\u300D")}),()=>{if(c=!0,p)try{p()}catch{}}},[f]),j(()=>{x&&(C==="offer"&&O.current?ae(x,O.current,820):C==="answer"&&W.current&&ae(x,W.current,820))},[x,C,f]);function N(e){const n=k.current;k.current=null,M(null),n&&n(e===!0)}function re(){var n;const e=F.trim();e&&((n=h.current)==null||n.acceptCode(e),g(!1),w(""))}const le=i==="connected"||i==="sending"||i==="receiving"||i==="verifying"||i==="confirm",z=()=>{E(),P==null||P()};return s`
    <${ce} title="WiFi 直传" onClose=${z}>
      <div class="button-row">
        <${l}
          label="发送"
          active=${$==="send"}
          disabled=${le}
          onClick=${()=>{$!=="send"&&q("send")}}
        />
        <${l}
          label="接收"
          active=${$==="receive"}
          disabled=${le}
          onClick=${()=>{$!=="receive"&&q("receive")}}
        />
      </div>
      <p class="hint">
        两台设备连接同一 WiFi。发送方显示二维码，接收方扫码后显示确认二维码，
        发送方再扫一次建立通道。
      </p>

      ${D?s`
        <p class="hint" style="color:#ff5a5f">${D}</p>
        <div class="button-row">
          <${l} label="重试" active=${!0} onClick=${()=>q($)} />
          <${l} label="关闭" onClick=${z} />
        </div>
      `:V?s`
        <p class="hint">${V==="send"?"\u53D1\u9001\u5B8C\u6210\uFF0C\u5BF9\u65B9\u5DF2\u786E\u8BA4\u63A5\u6536\u3002":"\u63A5\u6536\u5B8C\u6210\u3002"}</p>
        <div class="button-row">
          <${l} label="完成" active=${!0} onClick=${z} />
        </div>
      `:$==="send"?s`
        <p class="hint">${H}</p>
        ${f==="send"?s`
          <video ref=${Z} class="qr-video" playsinline muted></video>
          <canvas ref=${ee} style="display:none"></canvas>
          <div class="button-row">
            <${l} label="返回我的二维码" onClick=${()=>b(null)} />
          </div>
        `:$==="send"&&C==="offer"&&!f&&!V&&!D?s`
          <div class="qr-canvas-wrap">
            <canvas ref=${O} class="qr-canvas"></canvas>
          </div>
          <div class="button-row">
            <${l} label="扫描对方确认码" onClick=${()=>b("send")} />
            <${l} label="粘贴确认码" onClick=${()=>g(!S)} />
          </div>
          <p class="hint">另一台设备：设置 → 备份与恢复 → WiFi 直传 → 接收，然后扫描此二维码。</p>
        `:null}
        ${S?s`
          <textarea
            class="backup-text"
            placeholder="粘贴对方屏幕上显示的确认码…"
            value=${F}
            onInput=${e=>w(e.currentTarget.value)}
          ></textarea>
          <div class="button-row">
            <${l} label="确定" active=${!0} onClick=${re} />
            <${l} label="取消" onClick=${()=>{g(!1),w("")}} />
          </div>
        `:null}
        ${u&&(i==="sending"||i==="receiving")?s`
          <div class="lan-progress">
            <div class="lan-progress-track">
              <div class="lan-progress-bar" style=${"width:"+Math.min(100,Math.round(u.bytes/Math.max(1,u.total)*100))+"%"}></div>
            </div>
            <p class="hint">已发送 ${R(u.bytes)} / ${R(u.total)}</p>
          </div>
        `:null}
      `:s`
        <p class="hint">${H}</p>
        ${f==="receive"?s`
          <video ref=${ne} class="qr-video" playsinline muted></video>
          <canvas ref=${te} style="display:none"></canvas>
          <div class="button-row">
            <${l} label="粘贴配对码" onClick=${()=>g(!S)} />
          </div>
        `:$==="receive"&&C==="answer"&&!f&&(i==="waiting"||i==="starting")?s`
          <div class="qr-canvas-wrap">
            <canvas ref=${W} class="qr-canvas"></canvas>
          </div>
          <p class="hint">让发送方点「扫描对方确认码」，对准此二维码。等待较久会自动刷新，请扫描最新的一张。</p>
        `:null}
        ${S?s`
          <textarea
            class="backup-text"
            placeholder="粘贴发送方屏幕上的连接码…"
            value=${F}
            onInput=${e=>w(e.currentTarget.value)}
          ></textarea>
          <div class="button-row">
            <${l} label="确定" active=${!0} onClick=${re} />
            <${l} label="取消" onClick=${()=>{g(!1),w("")}} />
          </div>
        `:null}
        ${u&&(i==="sending"||i==="receiving")?s`
          <div class="lan-progress">
            <div class="lan-progress-track">
              <div class="lan-progress-bar" style=${"width:"+Math.min(100,Math.round(u.bytes/Math.max(1,u.total)*100))+"%"}></div>
            </div>
            <p class="hint">已接收 ${R(u.bytes)} / ${R(u.total)}</p>
          </div>
        `:null}
      `}

    </${ce}>
    ${A?s`
      <${ue}
        title=${A.kind==="backup"?"\u63A5\u6536\u5907\u4EFD\uFF1F":"\u63A5\u6536\u6B4C\u66F2\uFF1F"}
        message=${pe(A)}
        actions=${[{label:"\u62D2\u7EDD",onClick:()=>N(!1)},{label:"\u63A5\u6536",primary:!0,onClick:()=>N(!0)}]}
        onClose=${()=>N(!1)}
      />
    `:null}
  `}export{we as LanTransferDialog};
