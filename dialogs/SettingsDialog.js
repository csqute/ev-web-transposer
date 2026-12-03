import{useRef as W,useState as $}from"preact/hooks";import{html as n,AppDialog as Y,AlertDialog as m,Section as u,Chip as x,Stepper as J,Toggle as K,LogView as z,SmallButton as s}from"../ui/components.js";import{clearLog as G,closeDialog as q,exportBackupJson as f,importBackupJson as A,logLines as E,midi as Q,openDialog as S,setInterfaceStyle as Z,setKeepAfterVoiceChange as ee,setMidiChannel as te,setProtocolMode as le,setTheme as ne,settings as ae,showToast as r,licenseView as oe,setDeviceMode as se}from"../app/store.js";import{BACKUP_MAX_TEXT_BYTES as ie}from"../core/backup.js";import{LanTransferDialog as ce}from"./LanTransferDialog.js";import{MIDI_MODE_OPTIONS as re,PROTOCOL_LABELS as w,SX_MODE_OPTIONS as pe}from"../core/midi/protocols.js";import{refreshDevices as $e,sendTestNote as ue}from"../core/midi/engine.js";import{APP_BUILD as de,APP_VERSION as me}from"../app/version.js";import{INTERFACE_LABELS as ve,THEME_LABELS as be,THEME_ORDER as ge}from"../app/theme.js";const fe=["AUTO","UNIVERSAL","RPN","YAMAHA_MODX_M","YAMAHA_MODX","YAMAHA_MONTAGE","ALL"];function y(l){var a;(a=navigator.clipboard)!=null&&a.writeText?navigator.clipboard.writeText(l).then(()=>r("\u5DF2\u590D\u5236"),()=>r("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u9009\u62E9")):r("\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u81EA\u52A8\u590D\u5236")}function ke(){const l=new Date,a=o=>String(o).padStart(2,"0");return`${l.getFullYear()}${a(l.getMonth()+1)}${a(l.getDate())}-${a(l.getHours())}${a(l.getMinutes())}`}function Ce(l){return l.text?l.text():new Promise((a,o)=>{const i=new FileReader;i.onload=()=>a(String(i.result||"")),i.onerror=()=>o(i.error||new Error("\u8BFB\u53D6\u5931\u8D25")),i.readAsText(l)})}function we(){const l=ae.value,a=oe(),o=Q.value,i=o.devices.filter(e=>!e.isVirtual),M=o.devices.filter(e=>e.isVirtual),[b,g]=$(null),[k,L]=$(""),[B,T]=$(!1),[P,C]=$(!1),[h,_]=$(""),[D,v]=$(""),O=W(null),[R,I]=$(!1),N=async()=>{await ue()||r("\u6CA1\u6709\u53EF\u53D1\u9001\u7684 MIDI \u8F93\u51FA")},U=()=>{const e=E.value.map(t=>`${t.time} ${t.text}`).join(`
`);y(e||"\u6682\u65E0\u65E5\u5FD7")},H=()=>{L(f()),T(!0)},j=()=>{const e=k||f();try{const t=new Blob([e],{type:"application/json"}),p=URL.createObjectURL(t),c=document.createElement("a");c.href=p,c.download=`Ev-Transposer-backup-${ke()}.json`,document.body.appendChild(c),c.click(),c.remove(),setTimeout(()=>URL.revokeObjectURL(p),1e3),r("\u5DF2\u5BFC\u51FA\u5907\u4EFD")}catch{r("\u4E0B\u8F7D\u5931\u8D25\uFF0C\u8BF7\u6539\u7528\u590D\u5236\u5907\u4EFD")}},V=()=>{y(k||f())},F=async e=>{var c;const t=e.currentTarget,p=(c=t.files)==null?void 0:c[0];if(t.value="",!!p){if(p.size>ie){v("\u5907\u4EFD\u6587\u4EF6\u592A\u5927\uFF08\u8D85\u8FC7 2 MB\uFF09");return}try{const d=await Ce(p);g({text:d,source:p.name||"\u6587\u4EF6"})}catch(d){v(`\u8BFB\u53D6\u5931\u8D25\uFF1A${(d==null?void 0:d.message)||d}`)}}},X=()=>{if(!b)return;const e=A(b.text);g(null),v(e.message)};return n`
    <${Y} title="设置" onClose=${q}>
      <${u} title="快捷入口">
        <div class="button-row">
          <${s} label="预设" onClick=${()=>S("presets")} />
          <${s} label="次数与客服" onClick=${()=>S("support")} />
        </div>
        <div class="support-line">
          ${`\u5F53\u524D\uFF1A${a.text}${a.periodActive&&a.untilText?`\uFF08\u81F3 ${a.untilText}\uFF09`:""}`}
        </div>
      <//>

      <${u}
        title="备份与恢复"
        hint="导出预设、音色链（含 MODX 快照）、打鼓 loop、歌单、音色表、MODX 音色表/整理、调音台、外观和 MIDI 设置。不含激活次数/时长卡，可跨设备；安卓和网页版使用同一格式。"
      >
        <div class="button-row">
          <${s} label="导出备份" onClick=${H} />
          <${s} label="导入文件" onClick=${()=>{var e;return(e=O.current)==null?void 0:e.click()}} />
          <${s} label="粘贴备份" onClick=${()=>C(!0)} />
          <${s} label="WiFi 直传" onClick=${()=>I(!0)} />
        </div>
        <input
          ref=${O}
          type="file"
          accept=".json,application/json"
          style="display:none"
          onChange=${F}
        />
        <p class="hint">
          导入会整体覆盖备份里存在的模块，未包含的模块保持不变；
          不会改动激活次数、时长卡、永久解锁或设备码，也不会发送 MIDI。
        </p>
      <//>

      <${u} title="外观">
        <div class="field-label">界面</div>
        <div class="chip-row">
          ${Object.entries(ve).map(([e,t])=>n`
            <${x}
              label=${t}
              selected=${l.interfaceStyle===e}
              onClick=${()=>Z(e)}
            />
          `)}
        </div>
        <div class="field-label spaced">主题</div>
        <div class="chip-row">
          ${ge.map(e=>n`
            <${x}
              label=${be[e]}
              selected=${l.theme===e}
              onClick=${()=>ne(e)}
            />
          `)}
        </div>
      <//>

      <${u}
        title="MIDI"
        hint="自动模式按琴名选择协议；每台琴可以在下面的「连接的琴」里单独改模式。"
      >
        <div class="field-label">默认协议（新设备）</div>
        <div class="chip-row wrap">
          ${fe.map(e=>n`
            <${x}
              label=${w[e]}
              selected=${l.protocolMode===e}
              onClick=${()=>le(e)}
            />
          `)}
        </div>
        <${J}
          label="MIDI 通道（0 = CH1）"
          value=${l.midiChannel}
          min=${0}
          max=${15}
          onChange=${te}
        />
        <${K}
          label="换音色后保持移调"
          checked=${l.keepAfterVoiceChange}
          onChange=${ee}
        />
      <//>

      <${u} title="连接的琴">
        ${i.length===0?n`<p class="hint">未发现设备。接上琴的 USB 后会自动识别。</p>`:i.map(e=>n`
            <div class="device-row">
              <div class="device-main">
                <div class="device-name">${e.displayName}</div>
                <div class="device-meta">
                  ${e.sendable?"\u53EF\u53D1\u9001":"\u4EC5\u63A5\u6536"} · 发送口 ${e.outputCount} · 接收口 ${e.inputCount}
                </div>
              </div>
              <select
                class="device-mode"
                value=${e.mode}
                title="这台琴的模式"
                onChange=${t=>{se(e.key,t.currentTarget.value),$e(!0),r("\u5DF2\u5207\u6362\u8FD9\u53F0\u7434\u7684\u6A21\u5F0F")}}
              >
                ${(e.isSx?pe:re).map(t=>n`
                  <option value=${t}>${w[t]||t}</option>
                `)}
              </select>
            </div>
          `)}
        ${M.length?n`<p class="hint">另有 ${M.length} 个软件/虚拟端口已忽略（MIDIWeb、网络 MIDI 等）。</p>`:null}
        <div class="button-row">
          <${s} label="发送测试" onClick=${N} disabled=${!o.supported} />
        </div>
        ${o.supported?null:n`<p class="callout">这个浏览器没有 Web MIDI。iPad 请用 MIDIWeb Browser 打开本页；电脑/安卓请用 Chrome 或 Edge。</p>`}
        ${o.error?n`<p class="callout">${o.error}</p>`:null}
      <//>

      <${u} title="诊断">
        <${z} lines=${E.value.slice(0,12)} />
        <div class="button-row">
          <${s} label="复制日志" onClick=${U} />
          <${s} label="清空日志" onClick=${G} />
        </div>
        <p class="hint diagnostics">
          Web MIDI：${o.supported?"\u53EF\u7528":"\u4E0D\u53EF\u7528"} ·
          SysEx：${o.sysexEnabled?"\u5DF2\u5F00\u542F":"\u672A\u77E5/\u5173\u95ED"} ·
          UA：${navigator.userAgent}
        </p>
      <//>

      <${u} title="关于">
        <p class="hint">
          Ev移调器 ${de} 版 v${me}。网页版授权支持按次、日卡/周卡/月卡、
          自定义天数和永久解锁；有效期内不扣次数，到期后恢复剩余次数。
          iPad 不支持 BLE 翻页，请用安卓版完成 forScore 翻页。
        </p>
        <p class="hint">
          网页版无法校验安装包签名，激活码只能起到防误用/防随意分享的作用。
        </p>
      <//>

      ${B?n`
        <${m}
          title="导出备份"
          message="可以下载文件，或复制下面的文本到另一台设备。"
          actions=${[{label:"\u5173\u95ED",onClick:()=>T(!1)},{label:"\u590D\u5236",onClick:V},{label:"\u4E0B\u8F7D",primary:!0,onClick:j}]}
        >
          <textarea
            class="backup-text"
            readonly
            value=${k}
            onFocus=${e=>e.currentTarget.select()}
          ></textarea>
        </${m}>
      `:null}

      ${P?n`
        <${m}
          title="粘贴备份"
          message="把另一台设备复制来的备份文本粘贴到这里。"
          actions=${[{label:"\u53D6\u6D88",onClick:()=>C(!1)},{label:"\u4E0B\u4E00\u6B65",primary:!0,onClick:()=>{if(!h.trim()){r("\u8BF7\u5148\u7C98\u8D34\u5907\u4EFD\u6587\u672C");return}g({text:h,source:"\u7C98\u8D34\u7684\u6587\u672C"}),C(!1)}}]}
        >
          <textarea
            class="backup-text"
            value=${h}
            placeholder="粘贴备份 JSON…"
            onInput=${e=>_(e.currentTarget.value)}
          ></textarea>
        </${m}>
      `:null}

      ${b?n`
        <${m}
          title="导入备份？"
          message=${`\u6765\u6E90\uFF1A${b.source}\u3002\u5907\u4EFD\u91CC\u5B58\u5728\u7684\u6A21\u5757\u4F1A\u6574\u4F53\u8986\u76D6\u5F53\u524D\u6570\u636E\uFF1B\u6FC0\u6D3B\u6B21\u6570\u3001\u65F6\u957F\u5361\u3001\u6C38\u4E45\u89E3\u9501\u548C\u8BBE\u5907\u7801\u4E0D\u53D7\u5F71\u54CD\uFF0C\u4E5F\u4E0D\u4F1A\u53D1\u9001 MIDI\u3002`}
          actions=${[{label:"\u53D6\u6D88",onClick:()=>g(null)},{label:"\u5BFC\u5165",primary:!0,onClick:X}]}
        />
      `:null}

      ${D?n`
        <${m}
          title="备份与恢复"
          message=${D}
          actions=${[{label:"\u77E5\u9053\u4E86",primary:!0,onClick:()=>v("")}]}
        />
      `:null}
    <//>

    ${R?n`
      <${ce}
        kind="backup"
        senderName="备份"
        payloadProvider=${()=>f()}
        onReceived=${e=>{const t=A(e);v(t.message),I(!1)}}
        onClose=${()=>I(!1)}
      />
    `:null}
  `}export{we as SettingsDialog};
