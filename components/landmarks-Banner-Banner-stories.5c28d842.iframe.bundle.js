"use strict";(globalThis.rspackChunkui_components||=[]).push([["u"],{"./.storybook/Examples.module.scss"(e,r){r.A={grid:"grid-ivWUWQbQfl",example:"example-SWZfugahQT",matrix:"matrix-hcOamQxNhy",label:"label-QywK5amAgd"}},"./src/landmarks/Banner/Banner.stories.tsx"(e,r,a){a.r(r),a.d(r,{CustomStyled:()=>u,Default:()=>p,Showcase:()=>c,WithLogo:()=>m,__namedExportsOrder:()=>h,default:()=>d});var n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("./src/landmarks/stories/LandmarkExample.tsx"),t=a("./src/landmarks/Navigation/Navigation.tsx"),i=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),o=a("../ui-base/src/base/BaseLandmarks/BaseLandmarks.tsx");let l=a("../ui-base/src/utilities/forwardRef/index.ts").R(function BannerRender({ref:e,className:r,...a}){let s=i.A("banner-fc60NNBY9i",r);return(0,n.jsx)(o.a,{ref:e,className:s,...a})});l.__docgenInfo={description:`Styled banner landmark for site headers.

Renders a \`<header>\` element with flex layout, default height, and border.
Customize via CSS custom properties:
- \`--landmark-banner-min-height\`
- \`--landmark-banner-padding\`
- \`--landmark-banner-bg\`
- \`--landmark-banner-color\`
- \`--landmark-banner-border\`

@example
<Banner>
  <Logo />
  <Navigation label="Site">...</Navigation>
</Banner>`,methods:[],displayName:"Banner",props:{label:{required:!1,tsType:{name:"string"},description:`Accessible label for the landmark (aria-label).
Use when no visible heading exists for the landmark.
Do NOT include the landmark role in the label (screen readers announce it).`},labelledBy:{required:!1,tsType:{name:"string"},description:"ID of element providing the accessible name (aria-labelledby).\nPreferred over `label` when a visible heading exists.\nCan reference multiple IDs separated by spaces for compound labels."},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the root element."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles."},children:{required:!1,tsType:{name:"ReactNode"},description:"Child content."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLElement"}],raw:"Ref<HTMLElement>"},description:""}},composes:["Omit"]};var d={title:"Landmarks/Banner",component:l,tags:["autodocs"],parameters:{docs:{description:{component:"The Banner landmark represents the site header, typically containing a logo, site title, and primary navigation. There should be only one banner per page."}}},decorators:[e=>(0,n.jsx)("div",{style:{minHeight:"200px"},children:(0,n.jsx)(e,{})})]};let c={name:"Workspace header",parameters:{controls:{disable:!0}},render:()=>(0,n.jsxs)(s.z,{title:"Site banner with primary navigation",children:[(0,n.jsxs)(l,{label:"Shipping desk",children:[(0,n.jsx)("strong",{children:"Shipping desk"}),(0,n.jsxs)(t.V,{label:"Workspace",children:[(0,n.jsx)("a",{href:"#banner-orders","aria-current":"page",children:"Orders"}),(0,n.jsx)("a",{href:"#banner-reports",children:"Reports"})]})]}),(0,n.jsx)("p",{id:"banner-orders",children:"Orders awaiting pickup"}),(0,n.jsx)("p",{id:"banner-reports",children:"Weekly shipping reports"})]})},p={render:()=>(0,n.jsxs)(l,{children:[(0,n.jsx)("span",{style:{fontWeight:700,fontSize:"1.25rem"},children:"Logo"}),(0,n.jsxs)("nav",{style:{display:"flex",gap:"16px"},children:[(0,n.jsx)("a",{href:"/home",children:"Home"}),(0,n.jsx)("a",{href:"/about",children:"About"}),(0,n.jsx)("a",{href:"/contact",children:"Contact"})]})]})},m={name:"With Logo and Navigation",render:()=>(0,n.jsxs)(l,{children:[(0,n.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[(0,n.jsx)("div",{style:{width:"32px",height:"32px",background:"#0066cc",borderRadius:"4px"}}),(0,n.jsx)("span",{style:{fontWeight:700},children:"Acme Corp"})]}),(0,n.jsxs)("nav",{style:{display:"flex",gap:"16px"},children:[(0,n.jsx)("a",{href:"/products",children:"Products"}),(0,n.jsx)("a",{href:"/solutions",children:"Solutions"}),(0,n.jsx)("a",{href:"/pricing",children:"Pricing"}),(0,n.jsx)("a",{href:"/docs",children:"Docs"})]}),(0,n.jsx)("button",{type:"button",children:"Sign In"})]})},u={render:()=>(0,n.jsxs)(l,{style:{"--landmark-banner-min-height":"80px","--landmark-banner-bg":"#1a1a2e","--landmark-banner-border":"none",color:"#fff"},children:[(0,n.jsx)("span",{style:{fontWeight:700,fontSize:"1.5rem"},children:"Dark Banner"}),(0,n.jsxs)("nav",{style:{display:"flex",gap:"16px"},children:[(0,n.jsx)("a",{href:"/home",style:{color:"#fff"},children:"Home"}),(0,n.jsx)("a",{href:"/about",style:{color:"#fff"},children:"About"})]})]})},h=["Showcase","Default","WithLogo","CustomStyled"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Workspace header',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <LandmarkExample title="Site banner with primary navigation">\r
      <Banner label="Shipping desk">\r
        <strong>Shipping desk</strong>\r
        <Navigation label="Workspace">\r
          <a href="#banner-orders" aria-current="page">\r
            Orders\r
          </a>\r
          <a href="#banner-reports">Reports</a>\r
        </Navigation>\r
      </Banner>\r
      <p id="banner-orders">Orders awaiting pickup</p>\r
      <p id="banner-reports">Weekly shipping reports</p>\r
    </LandmarkExample>
}`,...c.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <Banner>\r
      <span style={{
      fontWeight: 700,
      fontSize: '1.25rem'
    }}>Logo</span>\r
      <nav style={{
      display: 'flex',
      gap: '16px'
    }}>\r
        <a href="/home">Home</a>\r
        <a href="/about">About</a>\r
        <a href="/contact">Contact</a>\r
      </nav>\r
    </Banner>
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'With Logo and Navigation',
  render: () => <Banner>\r
      <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    }}>\r
        <div style={{
        width: '32px',
        height: '32px',
        background: '#0066cc',
        borderRadius: '4px'
      }} />\r
        <span style={{
        fontWeight: 700
      }}>Acme Corp</span>\r
      </div>\r
      <nav style={{
      display: 'flex',
      gap: '16px'
    }}>\r
        <a href="/products">Products</a>\r
        <a href="/solutions">Solutions</a>\r
        <a href="/pricing">Pricing</a>\r
        <a href="/docs">Docs</a>\r
      </nav>\r
      <button type="button">Sign In</button>\r
    </Banner>
}`,...m.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <Banner style={{
    '--landmark-banner-min-height': '80px',
    '--landmark-banner-bg': '#1a1a2e',
    '--landmark-banner-border': 'none',
    color: '#fff'
  }}>\r
      <span style={{
      fontWeight: 700,
      fontSize: '1.5rem'
    }}>Dark Banner</span>\r
      <nav style={{
      display: 'flex',
      gap: '16px'
    }}>\r
        <a href="/home" style={{
        color: '#fff'
      }}>\r
          Home\r
        </a>\r
        <a href="/about" style={{
        color: '#fff'
      }}>\r
          About\r
        </a>\r
      </nav>\r
    </Banner>
}`,...u.parameters?.docs?.source}}}},"../ui-base/src/utilities/composeRefs/index.ts"(e,r,a){var n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let s=parseInt(n.version,10)>=19,t=0;function isCallbackRefDeliveryActive(){return t>0}function deliverCallbackRef(e,r){t+=1;try{return e(r)}finally{t-=1}}function assignRef(e,r){if("function"==typeof e)return deliverCallbackRef(e,r);e&&(e.current=r)}function composeRefs(...e){let r;return a=>{if(r?.(),null===a)return;let n=e.map(e=>{let r=assignRef(e,a);return"function"==typeof r?r:()=>assignRef(e,null)}),i=!0,cleanup=()=>{if(i){i=!1,r=void 0,t+=1;try{n.reverse().forEach(e=>e())}finally{t-=1}}};return r=cleanup,s?cleanup:void 0}}function useComposedRefs(e,r,a){return(0,n.useMemo)(()=>composeRefs(e,r,a),[e,r,a])}function useComposedImperativeHandle(e,r,a){let s=useComposedRefs(e,void 0);(0,n.useImperativeHandle)(s,r,a)}a.d(r,{},{C:useComposedImperativeHandle,D:isCallbackRefDeliveryActive,s:useComposedRefs,t:composeRefs})},"../ui-base/src/utilities/forwardRef/index.ts"(e,r,a){var n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let s=parseInt(n.version.split(".")[0],10)>=19;function forwardRef(e){return s?e:(0,n.forwardRef)((r,a)=>e({...r,ref:a??void 0}))}a.d(r,{},{R:forwardRef})},"./src/landmarks/Navigation/Navigation.tsx"(e,r,a){a.d(r,{V:()=>i});var n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),t=a("../ui-base/src/base/BaseLandmarks/BaseLandmarks.tsx");let i=a("../ui-base/src/utilities/forwardRef/index.ts").R(function NavigationRender({ref:e,direction:r="horizontal",className:a,...i}){let o=s.A("navigation-lucuSNwIfg","vertical"===r&&"navigationVertical-tcUNcaO6uI",a);return(0,n.jsx)(t.m,{ref:e,className:o,...i})});i.__docgenInfo={description:`Styled navigation landmark for link groups.

Renders a \`<nav>\` element with flex layout.
Customize via CSS custom properties:
- \`--landmark-navigation-gap\`

@example
<Navigation label="Site">
  <a href="/">Home</a>
  <a href="/about">About</a>
  <a href="/contact">Contact</a>
</Navigation>

@example
<Navigation label="Sidebar" direction="vertical">
  <a href="/dashboard">Dashboard</a>
  <a href="/settings">Settings</a>
</Navigation>`,methods:[],displayName:"Navigation",props:{label:{required:!1,tsType:{name:"string"},description:`Accessible label for the landmark (aria-label).
Use when no visible heading exists for the landmark.
Do NOT include the landmark role in the label (screen readers announce it).`},labelledBy:{required:!1,tsType:{name:"string"},description:"ID of element providing the accessible name (aria-labelledby).\nPreferred over `label` when a visible heading exists.\nCan reference multiple IDs separated by spaces for compound labels."},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the root element."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles."},children:{required:!1,tsType:{name:"ReactNode"},description:"Child content."},direction:{required:!1,tsType:{name:"union",raw:"'horizontal' | 'vertical'",elements:[{name:"literal",value:"'horizontal'"},{name:"literal",value:"'vertical'"}]},description:`Layout direction.
@default 'horizontal'`,defaultValue:{value:"'horizontal'",computed:!1}},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLElement"}],raw:"Ref<HTMLElement>"},description:""}},composes:["Omit"]}},"./src/landmarks/stories/LandmarkExample.tsx"(e,r,a){var n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("./.storybook/Examples.module.scss");function LandmarkExample({title:e,children:r}){return(0,n.jsxs)("div",{className:s.A.example,children:[(0,n.jsx)("h3",{className:s.A.label,children:e}),r]})}LandmarkExample.__docgenInfo={description:"Page landmarks need a neutral ancestor to retain their native semantics.",methods:[],displayName:"LandmarkExample",props:{title:{required:!0,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}},a.d(r,{},{z:LandmarkExample})}}]);