"use strict";(globalThis.rspackChunkui_base||=[]).push([["y"],{"./src/base/BaseLandmarks/BaseLandmarks.stories.tsx"(e,a,r){r.r(a);var n=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),t=r("./src/base/BaseLandmarks/BaseLandmarks.tsx");function ContactExample(){let e=(0,s.useId)(),[a,r]=(0,s.useState)(null);return(0,n.jsxs)(t.I,{label:"Contact form",style:{marginTop:12,display:"grid",gap:8},onSubmit:e=>{e.preventDefault();let a=new FormData(e.currentTarget).get("contactName");"string"==typeof a&&r(a)},children:[(0,n.jsx)("label",{htmlFor:e,children:"Name"}),(0,n.jsx)("input",{id:e,name:"contactName",type:"text"}),(0,n.jsx)("button",{type:"submit",children:"Submit"}),(0,n.jsx)("output",{children:null!==a&&(a?`Name: ${a}`:"No name supplied")})]})}function SearchExample({label:e}){let a=(0,s.useId)(),[r,l]=(0,s.useState)(null);return(0,n.jsxs)(t.E,{label:e,style:{maxWidth:380},onSubmit:e=>{e.preventDefault();let a=new FormData(e.currentTarget).get("query");"string"==typeof a&&l(a)},children:[(0,n.jsx)("label",{htmlFor:a,style:{display:"block",marginBottom:8},children:"Search"}),(0,n.jsx)("input",{id:a,name:"query",type:"search",style:{width:"100%"}}),(0,n.jsx)("output",{style:{overflowWrap:"anywhere"},children:null!==r&&(r?`Query: ${r}`:"Empty query")})]})}a.default={title:"Base/BaseLandmarks",component:t.L,tags:["autodocs"]};let l={render:()=>(0,n.jsxs)("div",{style:{border:"1px solid #d1d5db",borderRadius:8,overflow:"hidden"},children:[(0,n.jsx)(t.x,{}),(0,n.jsx)(t.a,{label:"Site header",style:{padding:12,background:"#f3f4f6",color:"#111827",colorScheme:"light"},children:(0,n.jsx)("strong",{children:"BaseBanner"})}),(0,n.jsxs)(t.m,{label:"Primary navigation",style:{padding:12,borderBottom:"1px solid #e5e7eb"},children:[(0,n.jsx)("a",{href:"#",style:{marginRight:12},children:"Home"}),(0,n.jsx)("a",{href:"#",style:{marginRight:12},children:"Docs"}),(0,n.jsx)("a",{href:"#",children:"Support"})]}),(0,n.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"1fr 280px"},children:[(0,n.jsxs)(t.L,{id:"main-content",label:"Main content",style:{padding:12},children:[(0,n.jsx)("h2",{style:{marginTop:0},children:"BaseMain"}),(0,n.jsx)(t.V,{label:"Announcements",style:{border:"1px solid #e5e7eb",padding:10,borderRadius:6},children:(0,n.jsx)("p",{style:{margin:0},children:"BaseRegion landmark content."})}),(0,n.jsx)(ContactExample,{})]}),(0,n.jsx)(t.g,{label:"Sidebar",style:{padding:12,borderLeft:"1px solid #e5e7eb"},children:(0,n.jsx)(SearchExample,{label:"Search docs"})})]}),(0,n.jsx)(t.n,{label:"Footer",style:{padding:12,borderTop:"1px solid #e5e7eb"},children:"BaseContentInfo"})]})},o={name:"BaseSearch only",render:()=>(0,n.jsx)(SearchExample,{label:"Search site"})};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    border: '1px solid #d1d5db',
    borderRadius: 8,
    overflow: 'hidden'
  }}>\r
      <BaseSkipLink />\r
      <BaseBanner label="Site header" style={{
      padding: 12,
      background: '#f3f4f6',
      color: '#111827',
      colorScheme: 'light'
    }}>\r
        <strong>BaseBanner</strong>\r
      </BaseBanner>\r
      <BaseNavigation label="Primary navigation" style={{
      padding: 12,
      borderBottom: '1px solid #e5e7eb'
    }}>\r
        {/* eslint-disable jsx-a11y/anchor-is-valid */}\r
        <a href="#" style={{
        marginRight: 12
      }}>\r
          Home\r
        </a>\r
        <a href="#" style={{
        marginRight: 12
      }}>\r
          Docs\r
        </a>\r
        <a href="#">Support</a>\r
        {/* eslint-enable jsx-a11y/anchor-is-valid */}\r
      </BaseNavigation>\r
      <div style={{
      display: 'grid',
      gridTemplateColumns: '1fr 280px'
    }}>\r
        <BaseMain id="main-content" label="Main content" style={{
        padding: 12
      }}>\r
          <h2 style={{
          marginTop: 0
        }}>BaseMain</h2>\r
          <BaseRegion label="Announcements" style={{
          border: '1px solid #e5e7eb',
          padding: 10,
          borderRadius: 6
        }}>\r
            <p style={{
            margin: 0
          }}>BaseRegion landmark content.</p>\r
          </BaseRegion>\r
          <ContactExample />\r
        </BaseMain>\r
        <BaseComplementary label="Sidebar" style={{
        padding: 12,
        borderLeft: '1px solid #e5e7eb'
      }}>\r
          <SearchExample label="Search docs" />\r
        </BaseComplementary>\r
      </div>\r
      <BaseContentInfo label="Footer" style={{
      padding: 12,
      borderTop: '1px solid #e5e7eb'
    }}>\r
        BaseContentInfo\r
      </BaseContentInfo>\r
    </div>
}`,...l.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'BaseSearch only',
  render: () => <SearchExample label="Search site" />
}`,...o.parameters?.docs?.source}}},r.d(a,{},{PageLayout:l,SearchOnly:o,__namedExportsOrder:["PageLayout","SearchOnly"]})}}]);