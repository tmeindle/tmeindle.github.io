"use strict";(globalThis.rspackChunkui_base||=[]).push([[9],{"./src/landmarks/stories/BaseLandmarks.stories.tsx"(e,a,r){r.r(a);var n=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),t=r("./src/landmarks/BaseLandmarks.tsx");function ContactExample(){let e=(0,s.useId)(),[a,r]=(0,s.useState)(null);return(0,n.jsxs)(t.I,{label:"Contact form",style:{marginTop:12,display:"grid",gridTemplateColumns:"minmax(0, 1fr)",gap:8},onSubmit:e=>{e.preventDefault();let a=new FormData(e.currentTarget).get("contactName");"string"==typeof a&&r(a)},children:[(0,n.jsx)("label",{htmlFor:e,children:"Name"}),(0,n.jsx)("input",{id:e,name:"contactName",type:"text"}),(0,n.jsx)("button",{type:"submit",children:"Submit"}),(0,n.jsx)("output",{children:null!==a&&(a?`Name: ${a}`:"No name supplied")})]})}function SearchExample({label:e}){let a=(0,s.useId)(),[r,o]=(0,s.useState)(null);return(0,n.jsxs)(t.E,{id:"search-docs",tabIndex:-1,label:e,style:{maxWidth:380},onSubmit:e=>{e.preventDefault();let a=new FormData(e.currentTarget).get("query");"string"==typeof a&&o(a)},children:[(0,n.jsx)("label",{htmlFor:a,style:{display:"block",marginBottom:8},children:"Search"}),(0,n.jsx)("input",{id:a,name:"query",type:"search",style:{width:"100%",boxSizing:"border-box"}}),(0,n.jsx)("output",{style:{overflowWrap:"anywhere"},children:null!==r&&(r?`Query: ${r}`:"Empty query")})]})}a.default={title:"Base/BaseLandmarks",component:t.L,tags:["autodocs"]};let o={render:()=>(0,n.jsxs)("div",{style:{border:"1px solid #d1d5db",borderRadius:8,overflow:"hidden"},children:[(0,n.jsx)(t.x,{}),(0,n.jsx)(t.a,{label:"Site header",style:{padding:12,background:"#f3f4f6",color:"#111827",colorScheme:"light"},children:(0,n.jsx)("strong",{children:"BaseBanner"})}),(0,n.jsxs)(t.m,{label:"Primary navigation",style:{padding:12,borderBottom:"1px solid #e5e7eb"},children:[(0,n.jsx)("a",{href:"#main-content",style:{marginRight:12},children:"Home"}),(0,n.jsx)("a",{href:"#search-docs",style:{marginRight:12},children:"Docs"}),(0,n.jsx)("a",{href:"#support",children:"Support"})]}),(0,n.jsxs)("div",{style:{display:"flex",flexWrap:"wrap"},children:[(0,n.jsxs)(t.L,{id:"main-content",label:"Main content",style:{flex:"1 1 280px",padding:12,minWidth:0,overflowWrap:"anywhere"},children:[(0,n.jsx)("h2",{style:{marginTop:0},children:"BaseMain"}),(0,n.jsx)(t.V,{label:"Announcements",style:{border:"1px solid #e5e7eb",padding:10,borderRadius:6},children:(0,n.jsx)("p",{style:{margin:0},children:"BaseRegion landmark content."})}),(0,n.jsx)(ContactExample,{})]}),(0,n.jsx)(t.g,{label:"Sidebar",style:{boxSizing:"border-box",flex:"0 1 280px",minWidth:0,padding:12,borderLeft:"1px solid #e5e7eb"},children:(0,n.jsx)(SearchExample,{label:"Search docs"})})]}),(0,n.jsx)(t.n,{label:"Footer",style:{padding:12,borderTop:"1px solid #e5e7eb"},children:(0,n.jsx)("span",{id:"support",tabIndex:-1,children:"Support is available on weekdays."})})]})},l={name:"BaseSearch only",render:()=>(0,n.jsx)(SearchExample,{label:"Search site"})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div style={{ border: '1px solid #d1d5db', borderRadius: 8, overflow: 'hidden' }}>
      <BaseSkipLink />
      <BaseBanner
        label="Site header"
        style={{ padding: 12, background: '#f3f4f6', color: '#111827', colorScheme: 'light' }}
      >
        <strong>BaseBanner</strong>
      </BaseBanner>
      <BaseNavigation label="Primary navigation" style={{ padding: 12, borderBottom: '1px solid #e5e7eb' }}>
        <a href="#main-content" style={{ marginRight: 12 }}>
          Home
        </a>
        <a href="#search-docs" style={{ marginRight: 12 }}>
          Docs
        </a>
        <a href="#support">Support</a>
      </BaseNavigation>
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        <BaseMain
          id="main-content"
          label="Main content"
          style={{ flex: '1 1 280px', padding: 12, minWidth: 0, overflowWrap: 'anywhere' }}
        >
          <h2 style={{ marginTop: 0 }}>BaseMain</h2>
          <BaseRegion label="Announcements" style={{ border: '1px solid #e5e7eb', padding: 10, borderRadius: 6 }}>
            <p style={{ margin: 0 }}>BaseRegion landmark content.</p>
          </BaseRegion>
          <ContactExample />
        </BaseMain>
        <BaseComplementary
          label="Sidebar"
          style={{
            boxSizing: 'border-box',
            flex: '0 1 280px',
            minWidth: 0,
            padding: 12,
            borderLeft: '1px solid #e5e7eb',
          }}
        >
          <SearchExample label="Search docs" />
        </BaseComplementary>
      </div>
      <BaseContentInfo label="Footer" style={{ padding: 12, borderTop: '1px solid #e5e7eb' }}>
        <span id="support" tabIndex={-1}>
          Support is available on weekdays.
        </span>
      </BaseContentInfo>
    </div>
  ),
}`,...o.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'BaseSearch only',
  render: () => <SearchExample label="Search site" />,
}`,...l.parameters?.docs?.source}}},r.d(a,{},{PageLayout:o,SearchOnly:l,__namedExportsOrder:["PageLayout","SearchOnly"]})},"./src/utilities/composeRefs/index.ts"(e,a,r){var n=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let s=parseInt(n.version,10)>=19,t=0;function isCallbackRefDeliveryActive(){return t>0}function deliverCallbackRef(e,a){t+=1;try{return e(a)}finally{t-=1}}function assignRef(e,a){if("function"==typeof e)return deliverCallbackRef(e,a);e&&(e.current=a)}function composeRefs(...e){let a;return r=>{if(a?.(),null===r)return;let n=e.map(e=>{let a=assignRef(e,r);return"function"==typeof a?a:()=>assignRef(e,null)}),o=!0,cleanup=()=>{if(o){o=!1,a=void 0,t+=1;try{n.reverse().forEach(e=>e())}finally{t-=1}}};return a=cleanup,s?cleanup:void 0}}function useComposedRefs(e,a,r){return(0,n.useMemo)(()=>composeRefs(e,a,r),[e,a,r])}function useComposedImperativeHandle(e,a,r){let s=useComposedRefs(e,void 0);(0,n.useImperativeHandle)(s,a,r)}r.d(a,{},{C:useComposedImperativeHandle,D:isCallbackRefDeliveryActive,s:useComposedRefs,t:composeRefs})},"./src/utilities/forwardRef/index.ts"(e,a,r){var n=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let s=parseInt(n.version.split(".")[0],10)>=19;function forwardRef(e){return s?e:(0,n.forwardRef)((a,r)=>e({...a,ref:r??void 0}))}r.d(a,{},{R:forwardRef})}}]);