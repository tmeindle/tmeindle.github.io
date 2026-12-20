"use strict";(globalThis.rspackChunkui_components||=[]).push([["ey"],{"./.storybook/Examples.module.scss"(e,r){r.A={grid:"grid-ivWUWQbQfl",example:"example-SWZfugahQT",matrix:"matrix-hcOamQxNhy",label:"label-QywK5amAgd"}},"./src/landmarks/Main/Main.stories.tsx"(e,r,a){a.r(r),a.d(r,{CustomWidth:()=>u,Default:()=>m,FullPageLayout:()=>h,Showcase:()=>c,WithSkipLink:()=>p,__namedExportsOrder:()=>f,default:()=>l});var n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),i=a("./src/landmarks/stories/LandmarkExample.tsx"),t=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),s=a("../ui-base/src/base/BaseLandmarks/BaseLandmarks.tsx");let o=a("../ui-base/src/utilities/forwardRef/index.ts").R(function MainRender({ref:e,centered:r=!1,className:a,...i}){let o=t.A("main-CZm_W2hQ1q",r&&"centered-qUZsSV7vHF",a);return(0,n.jsx)(s.L,{ref:e,className:o,...i})});o.__docgenInfo={description:`Styled main landmark for primary page content.

Renders a \`<main>\` element with optional centering and max-width.
Includes skip link support via default \`id="main-content"\`.
Customize via CSS custom properties:
- \`--landmark-main-max-width\`
- \`--landmark-main-margin\`
- \`--landmark-main-padding\`

@example
<>
  <SkipLink />
  <Banner>...</Banner>
  <Main>
    <h1>Page Title</h1>
    <p>Content...</p>
  </Main>
</>`,methods:[],displayName:"Main",props:{label:{required:!1,tsType:{name:"string"},description:`Accessible label for the landmark (aria-label).
Use when no visible heading exists for the landmark.
Do NOT include the landmark role in the label (screen readers announce it).`},labelledBy:{required:!1,tsType:{name:"string"},description:"ID of element providing the accessible name (aria-labelledby).\nPreferred over `label` when a visible heading exists.\nCan reference multiple IDs separated by spaces for compound labels."},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the root element."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles."},children:{required:!1,tsType:{name:"ReactNode"},description:"Child content."},id:{required:!1,tsType:{name:"string"},description:"HTML `id` attribute. Used as the target for skip links.\n@default 'main-content'"},tabIndex:{required:!1,tsType:{name:"number"},description:`Tab index for programmatic focus (skip link support).
Set to -1 to allow focus via skip links without adding to tab order.
@default -1`},centered:{required:!1,tsType:{name:"boolean"},description:`Whether to constrain width and center the content.
@default false`,defaultValue:{value:"false",computed:!1}},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLElement"}],raw:"Ref<HTMLElement>"},description:""}},composes:["Omit"]};var d=a("./src/landmarks/SkipLink/SkipLink.tsx"),l={title:"Landmarks/Main",component:o,tags:["autodocs"],parameters:{docs:{description:{component:"The Main landmark contains the primary content of the page. There should be only one main landmark per page, and it should not be nested within other landmarks."}}},argTypes:{centered:{control:"boolean",description:"Whether to constrain width and center the content",table:{defaultValue:{summary:"false"}}}}};let c={name:"Main content in a workspace",parameters:{controls:{disable:!0}},render:()=>(0,n.jsx)(i.z,{title:"Order workspace",children:(0,n.jsxs)(o,{label:"Order overview",children:[(0,n.jsx)("h1",{children:"Orders awaiting pickup"}),(0,n.jsxs)("section",{children:[(0,n.jsx)("h2",{children:"Ready today"}),(0,n.jsxs)("ul",{children:[(0,n.jsx)("li",{children:"Order ORD-1052"}),(0,n.jsx)("li",{children:"Order ORD-1053"})]})]}),(0,n.jsxs)("section",{children:[(0,n.jsx)("h2",{children:"Waiting for carrier scan"}),(0,n.jsx)("p",{children:"Order ORD-1051 was collected at 14:40."})]})]})})},m={render:()=>(0,n.jsxs)(o,{children:[(0,n.jsx)("h1",{children:"Page Title"}),(0,n.jsx)("p",{children:"This is the primary content area of the page. The main landmark should contain the dominant content of the document."}),(0,n.jsx)("p",{children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."})]})},p={render:()=>(0,n.jsxs)("div",{children:[(0,n.jsx)(d.q,{}),(0,n.jsx)("header",{style:{padding:"16px",background:"#f5f5f5",color:"#111827",colorScheme:"light",marginBottom:"16px"},children:(0,n.jsx)("p",{style:{margin:0},children:"Press Tab to reveal the skip link, then press Enter to reach the main content."})}),(0,n.jsxs)(o,{children:[(0,n.jsx)("h1",{children:"Main Content"}),(0,n.jsx)("p",{children:"Use the skip link (visible when focused) to jump directly to this content."})]})]})},u={name:"Custom Max Width",render:()=>(0,n.jsxs)(o,{style:{"--landmark-main-max-width":"800px","--landmark-main-padding":"32px",background:"#f9f9f9",color:"#111827",colorScheme:"light"},children:[(0,n.jsx)("h1",{children:"Constrained Width"}),(0,n.jsx)("p",{children:"This main content has a max-width of 800px and is centered. Useful for readable text content that shouldn't span the full viewport width."}),(0,n.jsx)("p",{children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."})]})},h={render:()=>(0,n.jsxs)("div",{style:{display:"flex",flexDirection:"column",minHeight:"400px"},children:[(0,n.jsx)("header",{style:{padding:"16px",background:"#1a1a2e",color:"#fff"},children:"Site Header"}),(0,n.jsxs)(o,{style:{flex:1},children:[(0,n.jsx)("h1",{children:"Welcome"}),(0,n.jsx)("p",{children:"This demonstrates how Main fills available vertical space in a flex layout."})]}),(0,n.jsx)("footer",{style:{padding:"16px",background:"#f5f5f5",color:"#111827",colorScheme:"light"},children:"Site Footer"})]})},f=["Showcase","Default","WithSkipLink","CustomWidth","FullPageLayout"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Main content in a workspace',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <LandmarkExample title="Order workspace">\r
      <Main label="Order overview">\r
        <h1>Orders awaiting pickup</h1>\r
        <section>\r
          <h2>Ready today</h2>\r
          <ul>\r
            <li>Order ORD-1052</li>\r
            <li>Order ORD-1053</li>\r
          </ul>\r
        </section>\r
        <section>\r
          <h2>Waiting for carrier scan</h2>\r
          <p>Order ORD-1051 was collected at 14:40.</p>\r
        </section>\r
      </Main>\r
    </LandmarkExample>
}`,...c.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <Main>\r
      <h1>Page Title</h1>\r
      <p>\r
        This is the primary content area of the page. The main landmark should contain the dominant content of the\r
        document.\r
      </p>\r
      <p>\r
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore\r
        magna aliqua.\r
      </p>\r
    </Main>
}`,...m.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <div>\r
      <SkipLink />\r
      <header style={{
      padding: '16px',
      background: '#f5f5f5',
      color: '#111827',
      colorScheme: 'light',
      marginBottom: '16px'
    }}>\r
        <p style={{
        margin: 0
      }}>Press Tab to reveal the skip link, then press Enter to reach the main content.</p>\r
      </header>\r
      <Main>\r
        <h1>Main Content</h1>\r
        <p>Use the skip link (visible when focused) to jump directly to this content.</p>\r
      </Main>\r
    </div>
}`,...p.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Custom Max Width',
  render: () => <Main style={{
    '--landmark-main-max-width': '800px',
    '--landmark-main-padding': '32px',
    background: '#f9f9f9',
    color: '#111827',
    colorScheme: 'light'
  }}>\r
      <h1>Constrained Width</h1>\r
      <p>\r
        This main content has a max-width of 800px and is centered. Useful for readable text content that shouldn&apos;t\r
        span the full viewport width.\r
      </p>\r
      <p>\r
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore\r
        magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo\r
        consequat.\r
      </p>\r
    </Main>
}`,...u.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    minHeight: '400px'
  }}>\r
      <header style={{
      padding: '16px',
      background: '#1a1a2e',
      color: '#fff'
    }}>Site Header</header>\r
      <Main style={{
      flex: 1
    }}>\r
        <h1>Welcome</h1>\r
        <p>This demonstrates how Main fills available vertical space in a flex layout.</p>\r
      </Main>\r
      <footer style={{
      padding: '16px',
      background: '#f5f5f5',
      color: '#111827',
      colorScheme: 'light'
    }}>\r
        Site Footer\r
      </footer>\r
    </div>
}`,...h.parameters?.docs?.source}}}},"../ui-base/src/utilities/composeRefs/index.ts"(e,r,a){var n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let i=parseInt(n.version,10)>=19,t=0;function isCallbackRefDeliveryActive(){return t>0}function deliverCallbackRef(e,r){t+=1;try{return e(r)}finally{t-=1}}function assignRef(e,r){if("function"==typeof e)return deliverCallbackRef(e,r);e&&(e.current=r)}function composeRefs(...e){let r;return a=>{if(r?.(),null===a)return;let n=e.map(e=>{let r=assignRef(e,a);return"function"==typeof r?r:()=>assignRef(e,null)}),s=!0,cleanup=()=>{if(s){s=!1,r=void 0,t+=1;try{n.reverse().forEach(e=>e())}finally{t-=1}}};return r=cleanup,i?cleanup:void 0}}function useComposedRefs(e,r,a){return(0,n.useMemo)(()=>composeRefs(e,r,a),[e,r,a])}function useComposedImperativeHandle(e,r,a){let i=useComposedRefs(e,void 0);(0,n.useImperativeHandle)(i,r,a)}a.d(r,{},{C:useComposedImperativeHandle,D:isCallbackRefDeliveryActive,s:useComposedRefs,t:composeRefs})},"../ui-base/src/utilities/forwardRef/index.ts"(e,r,a){var n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let i=parseInt(n.version.split(".")[0],10)>=19;function forwardRef(e){return i?e:(0,n.forwardRef)((r,a)=>e({...r,ref:a??void 0}))}a.d(r,{},{R:forwardRef})},"./src/landmarks/SkipLink/SkipLink.tsx"(e,r,a){a.d(r,{q:()=>s});var n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),i=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),t=a("../ui-base/src/base/BaseLandmarks/BaseLandmarks.tsx");let s=a("../ui-base/src/utilities/forwardRef/index.ts").R(function SkipLinkRender({ref:e,className:r,...a}){let s=i.A("skipLink-Mlf7qETH1s",r);return(0,n.jsx)(t.x,{ref:e,className:s,...a})});s.__docgenInfo={description:`Styled skip link for keyboard navigation.

Renders visually hidden until focused, then appears as a prominent button.
Customize via CSS custom properties:
- \`--landmark-skiplink-top\`
- \`--landmark-skiplink-left\`
- \`--landmark-skiplink-z-index\`
- \`--landmark-skiplink-padding\`
- \`--landmark-skiplink-bg\`
- \`--landmark-skiplink-color\`
- \`--landmark-skiplink-font-size\`
- \`--landmark-skiplink-border-radius\`
- \`--landmark-skiplink-shadow\`

@example
function App() {
  return (
    <>
      <SkipLink />
      <Banner>...</Banner>
      <Main>...</Main>
    </>
  );
}`,methods:[],displayName:"SkipLink",props:{href:{required:!1,tsType:{name:"string"},description:"Native link target. Use a fragment such as `#main-content` for a page ID,\nor provide a full URL with a fragment for a target on another page.\n@default '#main-content'"},children:{required:!1,tsType:{name:"ReactNode"},description:`Link text.
@default 'Skip to main content'`},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the link element."},id:{required:!1,tsType:{name:"string"},description:"HTML `id` attribute."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLAnchorElement"}],raw:"Ref<HTMLAnchorElement>"},description:""}}}},"./src/landmarks/stories/LandmarkExample.tsx"(e,r,a){var n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),i=a("./.storybook/Examples.module.scss");function LandmarkExample({title:e,children:r}){return(0,n.jsxs)("div",{className:i.A.example,children:[(0,n.jsx)("h3",{className:i.A.label,children:e}),r]})}LandmarkExample.__docgenInfo={description:"Page landmarks need a neutral ancestor to retain their native semantics.",methods:[],displayName:"LandmarkExample",props:{title:{required:!0,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}},a.d(r,{},{z:LandmarkExample})}}]);