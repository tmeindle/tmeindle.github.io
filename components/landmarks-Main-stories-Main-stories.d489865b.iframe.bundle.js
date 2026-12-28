/*! LICENSE: landmarks-Main-stories-Main-stories.d489865b.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["uox"],{"./stories/support/Examples.module.scss"(e,n){n.A={example:"example-Hq22wu9AkR",matrix:"matrix-OgXLiGgRAb",label:"label-Us2PD2nf0D",pinned:"pinned-ZHU3u56Dwj"}},"./src/landmarks/Main/stories/Main.stories.tsx"(e,n,a){a.r(n);var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("./stories/landmarks/LandmarkExample.tsx"),o=a("./src/landmarks/Main/Main.tsx"),i=a("./src/landmarks/SkipLink/SkipLink.tsx");n.default={title:"Landmarks/Main",component:o.g,tags:["autodocs"],parameters:{docs:{description:{component:"The Main landmark contains the primary content of the page. There should be only one main landmark per page, and it should not be nested within other landmarks."}}},argTypes:{centered:{control:"boolean",description:"Whether to constrain width and center the content",table:{defaultValue:{summary:"false"}}}}};let d={name:"Main content in a workspace",parameters:{controls:{disable:!0}},render:()=>(0,t.jsx)(s.z,{title:"Order workspace",children:(0,t.jsxs)(o.g,{label:"Order overview",children:[(0,t.jsx)("h1",{children:"Orders awaiting pickup"}),(0,t.jsxs)("section",{children:[(0,t.jsx)("h2",{children:"Ready today"}),(0,t.jsxs)("ul",{children:[(0,t.jsx)("li",{children:"Order ORD-1052"}),(0,t.jsx)("li",{children:"Order ORD-1053"})]})]}),(0,t.jsxs)("section",{children:[(0,t.jsx)("h2",{children:"Waiting for carrier scan"}),(0,t.jsx)("p",{children:"Order ORD-1051 was collected at 14:40."})]})]})})},l={render:e=>(0,t.jsxs)(o.g,{...e,children:[(0,t.jsx)("h1",{children:"Page Title"}),(0,t.jsx)("p",{children:"This is the primary content area of the page. The main landmark should contain the dominant content of the document."}),(0,t.jsx)("p",{children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."})]})},c={argTypes:{id:{control:!1}},render:e=>(0,t.jsxs)("div",{children:[(0,t.jsx)(i.q,{}),(0,t.jsx)("header",{style:{padding:"16px",background:"#f5f5f5",color:"#111827",colorScheme:"light",marginBottom:"16px"},children:(0,t.jsx)("p",{style:{margin:0},children:"Press Tab to reveal the skip link, then press Enter to reach the main content."})}),(0,t.jsxs)(o.g,{...e,id:"main-content",children:[(0,t.jsx)("h1",{children:"Main Content"}),(0,t.jsx)("p",{children:"Use the skip link (visible when focused) to jump directly to this content."})]})]})},m={name:"Custom Max Width",args:{centered:!0},render:e=>(0,t.jsxs)(o.g,{...e,style:{"--landmark-main-max-width":"800px","--landmark-main-padding":"32px",background:"#f9f9f9",color:"#111827",colorScheme:"light"},children:[(0,t.jsx)("h1",{children:"Constrained Width"}),(0,t.jsx)("p",{children:"This main content has a max-width of 800px and is centered. Useful for readable text content that shouldn't span the full viewport width."}),(0,t.jsx)("p",{children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."})]})},p={render:e=>(0,t.jsxs)("div",{style:{display:"flex",flexDirection:"column",minHeight:"400px"},children:[(0,t.jsx)("header",{style:{padding:"16px",background:"#1a1a2e",color:"#fff"},children:"Site Header"}),(0,t.jsxs)(o.g,{...e,style:{flex:1},children:[(0,t.jsx)("h1",{children:"Welcome"}),(0,t.jsx)("p",{children:"This demonstrates how Main fills available vertical space in a flex layout."})]}),(0,t.jsx)("footer",{style:{padding:"16px",background:"#f5f5f5",color:"#111827",colorScheme:"light"},children:"Site Footer"})]})};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Main content in a workspace',
  parameters: { controls: { disable: true } },
  render: () => (
    <LandmarkExample title="Order workspace">
      <Main label="Order overview">
        <h1>Orders awaiting pickup</h1>
        <section>
          <h2>Ready today</h2>
          <ul>
            <li>Order ORD-1052</li>
            <li>Order ORD-1053</li>
          </ul>
        </section>
        <section>
          <h2>Waiting for carrier scan</h2>
          <p>Order ORD-1051 was collected at 14:40.</p>
        </section>
      </Main>
    </LandmarkExample>
  ),
}`,...d.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <Main {...args}>
      <h1>Page Title</h1>
      <p>
        This is the primary content area of the page. The main landmark should contain the dominant content of the
        document.
      </p>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua.
      </p>
    </Main>
  ),
}`,...l.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  argTypes: { id: { control: false } },
  render: (args) => (
    <div>
      <SkipLink />
      <header
        style={{ padding: '16px', background: '#f5f5f5', color: '#111827', colorScheme: 'light', marginBottom: '16px' }}
      >
        <p style={{ margin: 0 }}>Press Tab to reveal the skip link, then press Enter to reach the main content.</p>
      </header>
      <Main {...args} id="main-content">
        <h1>Main Content</h1>
        <p>Use the skip link (visible when focused) to jump directly to this content.</p>
      </Main>
    </div>
  ),
}`,...c.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Custom Max Width',
  args: { centered: true },
  render: (args) => (
    <Main
      {...args}
      style={{
        '--landmark-main-max-width': '800px',
        '--landmark-main-padding': '32px',
        background: '#f9f9f9',
        color: '#111827',
        colorScheme: 'light',
      }}
    >
      <h1>Constrained Width</h1>
      <p>
        This main content has a max-width of 800px and is centered. Useful for readable text content that shouldn&apos;t
        span the full viewport width.
      </p>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
        consequat.
      </p>
    </Main>
  ),
}`,...m.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '400px' }}>
      <header style={{ padding: '16px', background: '#1a1a2e', color: '#fff' }}>Site Header</header>
      <Main {...args} style={{ flex: 1 }}>
        <h1>Welcome</h1>
        <p>This demonstrates how Main fills available vertical space in a flex layout.</p>
      </Main>
      <footer style={{ padding: '16px', background: '#f5f5f5', color: '#111827', colorScheme: 'light' }}>
        Site Footer
      </footer>
    </div>
  ),
}`,...p.parameters?.docs?.source}}},a.d(n,{},{CustomWidth:m,Default:l,FullPageLayout:p,Showcase:d,WithSkipLink:c,__namedExportsOrder:["Showcase","Default","WithSkipLink","CustomWidth","FullPageLayout"]})},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,n){function r(e){var n,a,t="";if("string"==typeof e||"number"==typeof e)t+=e;else if("object"==typeof e)if(Array.isArray(e)){var s=e.length;for(n=0;n<s;n++)e[n]&&(a=r(e[n]))&&(t&&(t+=" "),t+=a)}else for(a in e)e[a]&&(t&&(t+=" "),t+=a);return t}n.A=function clsx(){for(var e,n,a=0,t="",s=arguments.length;a<s;a++)(e=arguments[a])&&(n=r(e))&&(t&&(t+=" "),t+=n);return t}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,n,a){var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=Symbol.for("react.element"),o=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,d=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function q(e,n,a){var t,o={},c=null,m=null;for(t in void 0!==a&&(c=""+a),void 0!==n.key&&(c=""+n.key),void 0!==n.ref&&(m=n.ref),n)i.call(n,t)&&!l.hasOwnProperty(t)&&(o[t]=n[t]);if(e&&e.defaultProps)for(t in n=e.defaultProps)void 0===o[t]&&(o[t]=n[t]);return{$$typeof:s,type:e,key:c,ref:m,props:o,_owner:d.current}}n.Fragment=o,n.jsx=q,n.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,n,a){e.exports=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/utilities/composeRefs/index.ts"(e,n,a){var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let s=parseInt(t.version,10)>=19,o=0;function isCallbackRefDeliveryActive(){return o>0}function deliverCallbackRef(e,n){o+=1;try{return e(n)}finally{o-=1}}function assignRef(e,n){if("function"==typeof e)return deliverCallbackRef(e,n);e&&(e.current=n)}function composeRefs(...e){let n;return a=>{if(n?.(),null===a)return;let t=e.map(e=>{let n=assignRef(e,a);return"function"==typeof n?n:()=>assignRef(e,null)}),i=!0,cleanup=()=>{if(i){i=!1,n=void 0,o+=1;try{t.reverse().forEach(e=>e())}finally{o-=1}}};return n=cleanup,s?cleanup:void 0}}function useComposedRefs(e,n,a){return(0,t.useMemo)(()=>composeRefs(e,n,a),[e,n,a])}function useComposedImperativeHandle(e,n,a){let s=useComposedRefs(e,void 0);(0,t.useImperativeHandle)(s,n,a)}a.d(n,{},{C:useComposedImperativeHandle,D:isCallbackRefDeliveryActive,s:useComposedRefs,t:composeRefs})},"../ui-base/src/utilities/forwardRef/index.ts"(e,n,a){var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let s=parseInt(t.version.split(".")[0],10)>=19;function forwardRef(e){return s?e:(0,t.forwardRef)((n,a)=>e({...n,ref:a??void 0}))}a.d(n,{},{R:forwardRef})},"./src/landmarks/Main/Main.tsx"(e,n,a){a.d(n,{g:()=>i});var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),o=a("../ui-base/src/landmarks/BaseLandmarks.tsx");let i=a("../ui-base/src/utilities/forwardRef/index.ts").R(function MainRender({ref:e,centered:n=!1,className:a,...i}){let d=s.A("main-CZm_W2hQ1q",n&&"centered-qUZsSV7vHF",a);return(0,t.jsx)(o.L,{ref:e,className:d,...i})})},"./src/landmarks/SkipLink/SkipLink.tsx"(e,n,a){a.d(n,{q:()=>i});var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),o=a("../ui-base/src/landmarks/BaseLandmarks.tsx");let i=a("../ui-base/src/utilities/forwardRef/index.ts").R(function SkipLinkRender({ref:e,className:n,...a}){let i=s.A("skipLink-Mlf7qETH1s",n);return(0,t.jsx)(o.x,{ref:e,className:i,...a})})},"./stories/landmarks/LandmarkExample.tsx"(e,n,a){var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("./stories/support/Examples.module.scss");function LandmarkExample({title:e,children:n}){return(0,t.jsxs)("div",{className:s.A.example,children:[(0,t.jsx)("h3",{className:s.A.label,children:e}),n]})}a.d(n,{},{z:LandmarkExample})}}]);