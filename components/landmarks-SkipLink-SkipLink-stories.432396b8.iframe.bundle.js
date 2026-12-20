"use strict";(globalThis.rspackChunkui_components||=[]).push([["sn"],{"./.storybook/Examples.module.scss"(e,r){r.A={grid:"grid-ivWUWQbQfl",example:"example-SWZfugahQT",matrix:"matrix-hcOamQxNhy",label:"label-QywK5amAgd"}},"./src/landmarks/SkipLink/SkipLink.stories.tsx"(e,r,n){n.r(r);var i=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),a=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),t=n("./src/landmarks/stories/LandmarkExample.tsx"),o=n("./src/landmarks/SkipLink/SkipLink.tsx");function SkipNavigationPreview(){let e=(0,a.useId)(),r=`${e}-main`,n=`${e}-help`;return(0,i.jsxs)(t.z,{title:"Keyboard shortcuts to page regions",children:[(0,i.jsx)("p",{style:{margin:0},children:"Press Tab to reveal the skip links. Press Enter to jump to the chosen region."}),(0,i.jsx)(o.q,{href:`#${r}`,children:"Skip to orders"}),(0,i.jsx)(o.q,{href:`#${n}`,children:"Skip to help"}),(0,i.jsx)("nav",{"aria-label":"Workspace",children:(0,i.jsx)("a",{href:`#${n}`,children:"Shipping help"})}),(0,i.jsx)("main",{id:r,tabIndex:-1,children:(0,i.jsx)("h2",{children:"Orders awaiting pickup"})}),(0,i.jsx)("section",{id:n,tabIndex:-1,"aria-label":"Shipping help",children:(0,i.jsx)("h2",{children:"Shipping help"})})]})}r.default={title:"Landmarks/SkipLink",component:o.q,tags:["autodocs"],parameters:{docs:{description:{component:"A skip link allows keyboard users to bypass repetitive content (like navigation) and jump directly to the main content. It is visually hidden until focused."}}},argTypes:{href:{control:"text",description:"Target element ID (with #)",table:{defaultValue:{summary:"#main-content"}}},children:{control:"text",description:"Link text",table:{defaultValue:{summary:"Skip to main content"}}}}};let s={name:"Jump to page regions",parameters:{controls:{disable:!0}},render:()=>(0,i.jsx)(SkipNavigationPreview,{})},l={render:()=>(0,i.jsxs)("div",{children:[(0,i.jsx)("p",{style:{marginBottom:"16px"},children:(0,i.jsx)("strong",{children:"Tab into this area to see the skip link appear."})}),(0,i.jsx)(o.q,{}),(0,i.jsxs)("main",{id:"main-content",tabIndex:-1,style:{padding:"16px",background:"#f5f5f5",color:"#111827",colorScheme:"light"},children:[(0,i.jsx)("h1",{children:"Main Content"}),(0,i.jsx)("p",{children:"The skip link targets this main content area."})]})]})},d={render:()=>(0,i.jsxs)("div",{children:[(0,i.jsx)("p",{style:{marginBottom:"16px"},children:"Tab to see skip link targeting custom element."}),(0,i.jsx)(o.q,{href:"#custom-target",children:"Skip to custom section"}),(0,i.jsxs)("nav",{style:{padding:"16px",background:"#e0e0e0",color:"#111827",colorScheme:"light",marginBottom:"16px"},children:[(0,i.jsx)("a",{href:"/link1",children:"Link 1"})," | ",(0,i.jsx)("a",{href:"/link2",children:"Link 2"})," | ",(0,i.jsx)("a",{href:"/link3",children:"Link 3"})]}),(0,i.jsxs)("section",{id:"custom-target",tabIndex:-1,style:{padding:"16px",background:"#f5f5f5",color:"#111827",colorScheme:"light"},children:[(0,i.jsx)("h2",{children:"Custom Section"}),(0,i.jsx)("p",{children:"Skip link jumps here."})]})]})},c={render:()=>(0,i.jsxs)("div",{children:[(0,i.jsx)("p",{style:{marginBottom:"16px"},children:"Tab to cycle through multiple skip links."}),(0,i.jsx)(o.q,{href:"#main",children:"Skip to main content"}),(0,i.jsx)(o.q,{href:"#nav",children:"Skip to navigation"}),(0,i.jsx)(o.q,{href:"#search",children:"Skip to search"}),(0,i.jsx)("header",{style:{padding:"16px",background:"#e0e0e0",color:"#111827",colorScheme:"light",marginBottom:"8px"},children:"Header"}),(0,i.jsx)("nav",{id:"nav",tabIndex:-1,style:{padding:"16px",background:"#f0f0f0",color:"#111827",colorScheme:"light",marginBottom:"8px"},children:"Navigation"}),(0,i.jsx)("div",{id:"search",tabIndex:-1,style:{padding:"16px",background:"#f5f5f5",color:"#111827",colorScheme:"light",marginBottom:"8px"},children:"Search"}),(0,i.jsx)("main",{id:"main",tabIndex:-1,style:{padding:"16px",background:"#fafafa",color:"#111827",colorScheme:"light"},children:"Main Content"})]})},p={render:()=>(0,i.jsxs)("div",{children:[(0,i.jsx)("p",{style:{marginBottom:"16px"},children:"Tab to see custom-styled skip link."}),(0,i.jsx)(o.q,{style:{"--landmark-skiplink-bg":"#c2185b","--landmark-skiplink-color":"#fff","--landmark-skiplink-border-radius":"20px","--landmark-skiplink-padding":"16px 32px"},children:"Jump to content"}),(0,i.jsx)("main",{id:"main-content",tabIndex:-1,style:{padding:"16px",background:"#f5f5f5",color:"#111827",colorScheme:"light"},children:(0,i.jsx)("h1",{children:"Main Content"})})]})},m={name:"Full Page Layout",render:()=>(0,i.jsxs)("div",{style:{minHeight:"400px",display:"flex",flexDirection:"column"},children:[(0,i.jsx)(o.q,{}),(0,i.jsxs)("header",{style:{padding:"16px",background:"#1a1a2e",color:"#fff",display:"flex",justifyContent:"space-between"},children:[(0,i.jsx)("span",{style:{fontWeight:700},children:"Logo"}),(0,i.jsxs)("nav",{style:{display:"flex",gap:"16px"},children:[(0,i.jsx)("a",{href:"/home",style:{color:"#fff"},children:"Home"}),(0,i.jsx)("a",{href:"/about",style:{color:"#fff"},children:"About"}),(0,i.jsx)("a",{href:"/products",style:{color:"#fff"},children:"Products"}),(0,i.jsx)("a",{href:"/contact",style:{color:"#fff"},children:"Contact"})]})]}),(0,i.jsxs)("main",{id:"main-content",tabIndex:-1,style:{flex:1,padding:"24px"},children:[(0,i.jsx)("h1",{children:"Welcome to Our Site"}),(0,i.jsx)("p",{children:"Press Tab at the top of the page to reveal the skip link, then press Enter to jump directly here, bypassing the navigation."})]}),(0,i.jsx)("footer",{style:{padding:"16px",background:"#f5f5f5",color:"#111827",colorScheme:"light",textAlign:"center"},children:"© 2026 Company Name"})]})};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Jump to page regions',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <SkipNavigationPreview />
}`,...s.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <div>\r
      <p style={{
      marginBottom: '16px'
    }}>\r
        <strong>Tab into this area to see the skip link appear.</strong>\r
      </p>\r
      <SkipLink />\r
      <main id="main-content" tabIndex={-1} style={{
      padding: '16px',
      background: '#f5f5f5',
      color: '#111827',
      colorScheme: 'light'
    }}>\r
        <h1>Main Content</h1>\r
        <p>The skip link targets this main content area.</p>\r
      </main>\r
    </div>
}`,...l.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <div>\r
      <p style={{
      marginBottom: '16px'
    }}>Tab to see skip link targeting custom element.</p>\r
      <SkipLink href="#custom-target">Skip to custom section</SkipLink>\r
      <nav style={{
      padding: '16px',
      background: '#e0e0e0',
      color: '#111827',
      colorScheme: 'light',
      marginBottom: '16px'
    }}>\r
        <a href="/link1">Link 1</a> | <a href="/link2">Link 2</a> | <a href="/link3">Link 3</a>\r
      </nav>\r
      <section id="custom-target" tabIndex={-1} style={{
      padding: '16px',
      background: '#f5f5f5',
      color: '#111827',
      colorScheme: 'light'
    }}>\r
        <h2>Custom Section</h2>\r
        <p>Skip link jumps here.</p>\r
      </section>\r
    </div>
}`,...d.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <div>\r
      <p style={{
      marginBottom: '16px'
    }}>Tab to cycle through multiple skip links.</p>\r
      <SkipLink href="#main">Skip to main content</SkipLink>\r
      <SkipLink href="#nav">Skip to navigation</SkipLink>\r
      <SkipLink href="#search">Skip to search</SkipLink>\r
      <header style={{
      padding: '16px',
      background: '#e0e0e0',
      color: '#111827',
      colorScheme: 'light',
      marginBottom: '8px'
    }}>\r
        Header\r
      </header>\r
      <nav id="nav" tabIndex={-1} style={{
      padding: '16px',
      background: '#f0f0f0',
      color: '#111827',
      colorScheme: 'light',
      marginBottom: '8px'
    }}>\r
        Navigation\r
      </nav>\r
      <div id="search" tabIndex={-1} style={{
      padding: '16px',
      background: '#f5f5f5',
      color: '#111827',
      colorScheme: 'light',
      marginBottom: '8px'
    }}>\r
        Search\r
      </div>\r
      <main id="main" tabIndex={-1} style={{
      padding: '16px',
      background: '#fafafa',
      color: '#111827',
      colorScheme: 'light'
    }}>\r
        Main Content\r
      </main>\r
    </div>
}`,...c.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <div>\r
      <p style={{
      marginBottom: '16px'
    }}>Tab to see custom-styled skip link.</p>\r
      <SkipLink style={{
      '--landmark-skiplink-bg': '#c2185b',
      '--landmark-skiplink-color': '#fff',
      '--landmark-skiplink-border-radius': '20px',
      '--landmark-skiplink-padding': '16px 32px'
    }}>\r
        Jump to content\r
      </SkipLink>\r
      <main id="main-content" tabIndex={-1} style={{
      padding: '16px',
      background: '#f5f5f5',
      color: '#111827',
      colorScheme: 'light'
    }}>\r
        <h1>Main Content</h1>\r
      </main>\r
    </div>
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Full Page Layout',
  render: () => <div style={{
    minHeight: '400px',
    display: 'flex',
    flexDirection: 'column'
  }}>\r
      <SkipLink />\r
      <header style={{
      padding: '16px',
      background: '#1a1a2e',
      color: '#fff',
      display: 'flex',
      justifyContent: 'space-between'
    }}>\r
        <span style={{
        fontWeight: 700
      }}>Logo</span>\r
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
          <a href="/products" style={{
          color: '#fff'
        }}>\r
            Products\r
          </a>\r
          <a href="/contact" style={{
          color: '#fff'
        }}>\r
            Contact\r
          </a>\r
        </nav>\r
      </header>\r
      <main id="main-content" tabIndex={-1} style={{
      flex: 1,
      padding: '24px'
    }}>\r
        <h1>Welcome to Our Site</h1>\r
        <p>\r
          Press Tab at the top of the page to reveal the skip link, then press Enter to jump directly here, bypassing\r
          the navigation.\r
        </p>\r
      </main>\r
      <footer style={{
      padding: '16px',
      background: '#f5f5f5',
      color: '#111827',
      colorScheme: 'light',
      textAlign: 'center'
    }}>\r
        \xa9 2026 Company Name\r
      </footer>\r
    </div>
}`,...m.parameters?.docs?.source}}},n.d(r,{},{CustomStyled:p,CustomTarget:d,Default:l,FullPageExample:m,MultipleSkipLinks:c,Showcase:s,__namedExportsOrder:["Showcase","Default","CustomTarget","MultipleSkipLinks","CustomStyled","FullPageExample"]})},"../ui-base/src/utilities/composeRefs/index.ts"(e,r,n){var i=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let a=parseInt(i.version,10)>=19,t=0;function isCallbackRefDeliveryActive(){return t>0}function deliverCallbackRef(e,r){t+=1;try{return e(r)}finally{t-=1}}function assignRef(e,r){if("function"==typeof e)return deliverCallbackRef(e,r);e&&(e.current=r)}function composeRefs(...e){let r;return n=>{if(r?.(),null===n)return;let i=e.map(e=>{let r=assignRef(e,n);return"function"==typeof r?r:()=>assignRef(e,null)}),o=!0,cleanup=()=>{if(o){o=!1,r=void 0,t+=1;try{i.reverse().forEach(e=>e())}finally{t-=1}}};return r=cleanup,a?cleanup:void 0}}function useComposedRefs(e,r,n){return(0,i.useMemo)(()=>composeRefs(e,r,n),[e,r,n])}function useComposedImperativeHandle(e,r,n){let a=useComposedRefs(e,void 0);(0,i.useImperativeHandle)(a,r,n)}n.d(r,{},{C:useComposedImperativeHandle,D:isCallbackRefDeliveryActive,s:useComposedRefs,t:composeRefs})},"../ui-base/src/utilities/forwardRef/index.ts"(e,r,n){var i=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let a=parseInt(i.version.split(".")[0],10)>=19;function forwardRef(e){return a?e:(0,i.forwardRef)((r,n)=>e({...r,ref:n??void 0}))}n.d(r,{},{R:forwardRef})},"./src/landmarks/SkipLink/SkipLink.tsx"(e,r,n){n.d(r,{q:()=>o});var i=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),a=n("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),t=n("../ui-base/src/base/BaseLandmarks/BaseLandmarks.tsx");let o=n("../ui-base/src/utilities/forwardRef/index.ts").R(function SkipLinkRender({ref:e,className:r,...n}){let o=a.A("skipLink-Mlf7qETH1s",r);return(0,i.jsx)(t.x,{ref:e,className:o,...n})});o.__docgenInfo={description:`Styled skip link for keyboard navigation.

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
@default 'Skip to main content'`},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the link element."},id:{required:!1,tsType:{name:"string"},description:"HTML `id` attribute."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLAnchorElement"}],raw:"Ref<HTMLAnchorElement>"},description:""}}}},"./src/landmarks/stories/LandmarkExample.tsx"(e,r,n){var i=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),a=n("./.storybook/Examples.module.scss");function LandmarkExample({title:e,children:r}){return(0,i.jsxs)("div",{className:a.A.example,children:[(0,i.jsx)("h3",{className:a.A.label,children:e}),r]})}LandmarkExample.__docgenInfo={description:"Page landmarks need a neutral ancestor to retain their native semantics.",methods:[],displayName:"LandmarkExample",props:{title:{required:!0,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}},n.d(r,{},{z:LandmarkExample})}}]);