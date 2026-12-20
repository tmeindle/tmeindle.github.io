/*! LICENSE: components-LoadingIndicator-LoadingIndicator-stories.a5ac27a4.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([[5],{"./.storybook/Examples.module.scss"(e,a){a.A={grid:"grid-ivWUWQbQfl",example:"example-SWZfugahQT",matrix:"matrix-hcOamQxNhy",label:"label-QywK5amAgd"}},"./src/components/LoadingIndicator/LoadingIndicator.stories.tsx"(e,a,i){i.r(a);var s=i("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=i("./.storybook/Examples.tsx"),n=i("./src/components/LoadingIndicator/LoadingIndicator.tsx");a.default={title:"Components/LoadingIndicator",component:n.I,tags:["autodocs"],argTypes:{label:{control:"text",description:"Accessible loading status name; unused when decorative"},size:{control:"select",options:["sm","md","lg","xl"],description:"Size of the spinner",table:{defaultValue:{summary:"md"}}},description:{control:!1,description:"Render function for optional descriptive text below the spinner"},decorative:{control:"boolean",description:"Suppresses duplicate status semantics; descriptions remain exposed beside a separate loading status",table:{defaultValue:{summary:"false"}}},className:{control:"text",description:"Custom CSS class name"}},args:{label:"Loading…",size:"md"}};let t={name:"Indicator sizes",parameters:{controls:{disable:!0}},render:()=>(0,s.jsx)(o.J,{children:[...o.L,"xl"].map(e=>(0,s.jsx)(o.R,{title:o.h(e),children:(0,s.jsx)(n.I,{size:e,decorative:!0})},e))})},d={args:{label:"Loading…"}},l={args:{label:"Fetching data…",description:()=>"Please wait while we load your content"}},c={args:{size:"sm",label:"Loading…"}},m={args:{size:"md",label:"Loading…"}},p={args:{size:"lg",label:"Loading…"}},u={args:{size:"xl",label:"Loading…"}},g={args:{size:"xl",label:"Loading your dashboard…",description:()=>"Initializing all components and fetching your data"},render:e=>(0,s.jsx)("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",minHeight:"400px",backgroundColor:"var(--ui-color-background)",borderRadius:"var(--ui-radius-md)"},children:(0,s.jsx)(n.I,{...e})})},x={name:"In a Card",args:{size:"md",label:"Fetching user data…",description:()=>"Loading profile information"},render:e=>(0,s.jsxs)("div",{style:{backgroundColor:"var(--ui-color-surface)",border:"1px solid var(--ui-color-border)",borderRadius:"var(--ui-radius-md)",padding:"24px",maxWidth:"300px"},children:[(0,s.jsx)("h3",{style:{marginTop:0,marginBottom:"16px",fontSize:"16px"},children:"User Profile"}),(0,s.jsx)("div",{style:{display:"flex",justifyContent:"center",minHeight:"200px",alignItems:"center"},children:(0,s.jsx)(n.I,{...e})})]})},h={name:"Inline (Small)",args:{size:"sm",label:"Saving…",decorative:!0},render:e=>(0,s.jsxs)("div",{role:"status",style:{display:"inline-flex",alignItems:"center",gap:"0.5rem",fontSize:"14px"},children:[e.label??"Saving…"," ",(0,s.jsx)(n.I,{...e})]})},b={args:{size:"sm"},render:()=>(0,s.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:"16px"},children:[(0,s.jsxs)("div",{style:{padding:"16px",border:"1px solid var(--ui-color-border)",textAlign:"center"},children:[(0,s.jsx)(n.I,{label:"Loading feature A…",size:"sm"}),(0,s.jsx)("p",{style:{margin:"8px 0 0 0",fontSize:"12px"},children:"Feature A"})]}),(0,s.jsxs)("div",{style:{padding:"16px",border:"1px solid var(--ui-color-border)",textAlign:"center"},children:[(0,s.jsx)(n.I,{label:"Loading feature B…",size:"sm"}),(0,s.jsx)("p",{style:{margin:"8px 0 0 0",fontSize:"12px"},children:"Feature B"})]}),(0,s.jsxs)("div",{style:{padding:"16px",border:"1px solid var(--ui-color-border)",textAlign:"center"},children:[(0,s.jsx)(n.I,{label:"Loading feature C…",size:"sm"}),(0,s.jsx)("p",{style:{margin:"8px 0 0 0",fontSize:"12px"},children:"Feature C"})]})]})},y={name:"Decorative (Separate Status)",args:{size:"md",label:"Loading…",decorative:!0,description:()=>(0,s.jsxs)(s.Fragment,{children:["Waiting for the report. ",(0,s.jsx)("a",{href:"#loading-content-heading",children:"Report loading help"})]})},render:e=>(0,s.jsxs)("div",{children:[(0,s.jsx)("p",{role:"status",style:{marginBlock:0,marginBottom:"12px"},children:e.label??"Loading content"}),(0,s.jsxs)("section",{"aria-busy":"true","aria-labelledby":"loading-content-heading",style:{display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",minHeight:"200px",backgroundColor:"var(--ui-color-surface-sunken)",borderRadius:"var(--ui-radius-md)"},children:[(0,s.jsx)("h3",{id:"loading-content-heading",style:{margin:0},children:"Report content"}),(0,s.jsx)(n.I,{...e,decorative:!0})]})]})},f={name:"Screen Reader Announcement",args:{size:"md",label:"Uploading files to the server. This may take several minutes depending on file size.",description:()=>"Do not close this page or navigate away."},render:e=>(0,s.jsxs)("div",{style:{padding:"24px"},children:[(0,s.jsx)("p",{style:{marginTop:0,marginBottom:"16px"},children:"Try using a screen reader to experience the accessibility features:"}),(0,s.jsxs)("ul",{style:{marginTop:0,marginBottom:"24px"},children:[(0,s.jsx)("li",{children:"The status region has an accessible loading label"}),(0,s.jsx)("li",{children:"Description text is visible and available when reading the region"}),(0,s.jsx)("li",{children:"Use Accessibility / Announcements to check dynamic updates and record actual speech"})]}),(0,s.jsx)("div",{style:{display:"flex",justifyContent:"center",minHeight:"250px",alignItems:"center",backgroundColor:"var(--ui-color-surface)",borderRadius:"var(--ui-radius-md)"},children:(0,s.jsx)(n.I,{...e})})]})},v={globals:{theme:"light"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]},j={globals:{theme:"dark"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Indicator sizes',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleGrid>\r
      {([...sizes, 'xl'] as const).map(size => <Example key={size} title={exampleLabel(size)}>\r
          <LoadingIndicator size={size} decorative />\r
        </Example>)}\r
    </ExampleGrid>
}`,...t.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Loading…'
  }
}`,...d.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Fetching data…',
    description: () => 'Please wait while we load your content'
  }
}`,...l.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    label: 'Loading…'
  }
}`,...c.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'md',
    label: 'Loading…'
  }
}`,...m.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    label: 'Loading…'
  }
}`,...p.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'xl',
    label: 'Loading…'
  }
}`,...u.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'xl',
    label: 'Loading your dashboard…',
    description: () => 'Initializing all components and fetching your data'
  },
  render: args => <div style={{
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '400px',
    backgroundColor: 'var(--ui-color-background)',
    borderRadius: 'var(--ui-radius-md)'
  }}>\r
      <LoadingIndicator {...args} />\r
    </div>
}`,...g.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'In a Card',
  args: {
    size: 'md',
    label: 'Fetching user data…',
    description: () => 'Loading profile information'
  },
  render: args => <div style={{
    backgroundColor: 'var(--ui-color-surface)',
    border: \`1px solid var(--ui-color-border)\`,
    borderRadius: 'var(--ui-radius-md)',
    padding: '24px',
    maxWidth: '300px'
  }}>\r
      <h3 style={{
      marginTop: 0,
      marginBottom: '16px',
      fontSize: '16px'
    }}>User Profile</h3>\r
      <div style={{
      display: 'flex',
      justifyContent: 'center',
      minHeight: '200px',
      alignItems: 'center'
    }}>\r
        <LoadingIndicator {...args} />\r
      </div>\r
    </div>
}`,...x.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Inline (Small)',
  args: {
    size: 'sm',
    label: 'Saving…',
    decorative: true
  },
  render: args => <div role="status" style={{
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '14px'
  }}>\r
      {args.label ?? 'Saving…'} <LoadingIndicator {...args} />\r
    </div>
}`,...h.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm'
  },
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '16px'
  }}>\r
      <div style={{
      padding: '16px',
      border: '1px solid var(--ui-color-border)',
      textAlign: 'center'
    }}>\r
        <LoadingIndicator label="Loading feature A…" size="sm" />\r
        <p style={{
        margin: '8px 0 0 0',
        fontSize: '12px'
      }}>Feature A</p>\r
      </div>\r
      <div style={{
      padding: '16px',
      border: '1px solid var(--ui-color-border)',
      textAlign: 'center'
    }}>\r
        <LoadingIndicator label="Loading feature B…" size="sm" />\r
        <p style={{
        margin: '8px 0 0 0',
        fontSize: '12px'
      }}>Feature B</p>\r
      </div>\r
      <div style={{
      padding: '16px',
      border: '1px solid var(--ui-color-border)',
      textAlign: 'center'
    }}>\r
        <LoadingIndicator label="Loading feature C…" size="sm" />\r
        <p style={{
        margin: '8px 0 0 0',
        fontSize: '12px'
      }}>Feature C</p>\r
      </div>\r
    </div>
}`,...b.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Decorative (Separate Status)',
  args: {
    size: 'md',
    label: 'Loading…',
    decorative: true,
    description: () => <>\r
        Waiting for the report. <a href="#loading-content-heading">Report loading help</a>\r
      </>
  },
  render: args => <div>\r
      <p role="status" style={{
      marginBlock: 0,
      marginBottom: '12px'
    }}>\r
        {args.label ?? 'Loading content'}\r
      </p>\r
      <section aria-busy="true" aria-labelledby="loading-content-heading" style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      minHeight: '200px',
      backgroundColor: 'var(--ui-color-surface-sunken)',
      borderRadius: 'var(--ui-radius-md)'
    }}>\r
        <h3 id="loading-content-heading" style={{
        margin: 0
      }}>\r
          Report content\r
        </h3>\r
        <LoadingIndicator {...args} decorative />\r
      </section>\r
    </div>
}`,...y.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Screen Reader Announcement',
  args: {
    size: 'md',
    label: 'Uploading files to the server. This may take several minutes depending on file size.',
    description: () => 'Do not close this page or navigate away.'
  },
  render: args => <div style={{
    padding: '24px'
  }}>\r
      <p style={{
      marginTop: 0,
      marginBottom: '16px'
    }}>\r
        Try using a screen reader to experience the accessibility features:\r
      </p>\r
      <ul style={{
      marginTop: 0,
      marginBottom: '24px'
    }}>\r
        <li>The status region has an accessible loading label</li>\r
        <li>Description text is visible and available when reading the region</li>\r
        <li>Use Accessibility / Announcements to check dynamic updates and record actual speech</li>\r
      </ul>\r
      <div style={{
      display: 'flex',
      justifyContent: 'center',
      minHeight: '250px',
      alignItems: 'center',
      backgroundColor: 'var(--ui-color-surface)',
      borderRadius: 'var(--ui-radius-md)'
    }}>\r
        <LoadingIndicator {...args} />\r
      </div>\r
    </div>
}`,...f.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  globals: {
    theme: 'light'
  },
  decorators: [(Story: StoryFn) => <div data-theme="light" style={{
    padding: '1.5rem',
    background: 'var(--ui-color-background)',
    borderRadius: '0.5rem'
  }}>\r
        <Story />\r
      </div>]
}`,...v.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  globals: {
    theme: 'dark'
  },
  decorators: [(Story: StoryFn) => <div data-theme="dark" style={{
    padding: '1.5rem',
    background: 'var(--ui-color-background)',
    borderRadius: '0.5rem'
  }}>\r
        <Story />\r
      </div>]
}`,...j.parameters?.docs?.source}}},i.d(a,{},{CardLoading:x,DarkMode:j,Decorative:y,Default:d,ExtraLarge:u,FullPageLoading:g,InlineSmall:h,Large:p,LightMode:v,Medium:m,MultipleLoaders:b,ScreenReaderTest:f,Showcase:t,Small:c,WithDescription:l,__namedExportsOrder:["Showcase","Default","WithDescription","Small","Medium","Large","ExtraLarge","FullPageLoading","CardLoading","InlineSmall","MultipleLoaders","Decorative","ScreenReaderTest","LightMode","DarkMode"]})},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,i,s="";if("string"==typeof e||"number"==typeof e)s+=e;else if("object"==typeof e)if(Array.isArray(e)){var o=e.length;for(a=0;a<o;a++)e[a]&&(i=r(e[a]))&&(s&&(s+=" "),s+=i)}else for(i in e)e[i]&&(s&&(s+=" "),s+=i);return s}a.A=function clsx(){for(var e,a,i=0,s="",o=arguments.length;i<o;i++)(e=arguments[i])&&(a=r(e))&&(s&&(s+=" "),s+=a);return s}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,i){var s=i("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=Symbol.for("react.element"),n=Symbol.for("react.fragment"),t=Object.prototype.hasOwnProperty,d=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,i){var s,n={},c=null,m=null;for(s in void 0!==i&&(c=""+i),void 0!==a.key&&(c=""+a.key),void 0!==a.ref&&(m=a.ref),a)t.call(a,s)&&!l.hasOwnProperty(s)&&(n[s]=a[s]);if(e&&e.defaultProps)for(s in a=e.defaultProps)void 0===n[s]&&(n[s]=a[s]);return{$$typeof:o,type:e,key:c,ref:m,props:n,_owner:d.current}}a.Fragment=n,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,i){e.exports=i("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/utilities/forwardRef/index.ts"(e,a,i){var s=i("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let o=parseInt(s.version.split(".")[0],10)>=19;function forwardRef(e){return o?e:(0,s.forwardRef)((a,i)=>e({...a,ref:i??void 0}))}i.d(a,{},{R:forwardRef})},"./.storybook/Examples.tsx"(e,a,i){var s=i("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=i("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=i("./.storybook/Examples.module.scss");let t={sm:"Small",md:"Medium",lg:"Large",xl:"Extra large"};function exampleLabel(e){return t[e]??e.charAt(0).toUpperCase()+e.slice(1)}function ExampleGrid({children:e}){return(0,s.jsx)("div",{className:n.A.grid,children:e})}function Example({title:e,children:a}){return(0,s.jsxs)("section",{className:n.A.example,children:[(0,s.jsx)("h3",{className:n.A.label,children:e}),a]})}function ExampleMatrix({label:e,rowHeading:a,rows:i,columns:t,cell:d}){let l=(0,o.useId)();return(0,s.jsx)("div",{"aria-labelledby":l,className:n.A.matrix,role:"region",tabIndex:0,children:(0,s.jsxs)("table",{children:[(0,s.jsx)("caption",{id:l,children:e}),(0,s.jsx)("thead",{children:(0,s.jsxs)("tr",{children:[(0,s.jsx)("th",{scope:"col",children:a}),t.map(e=>(0,s.jsx)("th",{scope:"col",children:exampleLabel(e)},e))]})}),(0,s.jsx)("tbody",{children:i.map(e=>(0,s.jsxs)("tr",{children:[(0,s.jsx)("th",{scope:"row",children:exampleLabel(e)}),t.map(a=>(0,s.jsx)("td",{children:d(e,a)},a))]},e))})]})})}ExampleGrid.__docgenInfo={description:"",methods:[],displayName:"ExampleGrid",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""}}},Example.__docgenInfo={description:"",methods:[],displayName:"Example",props:{title:{required:!0,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}},ExampleMatrix.__docgenInfo={description:"",methods:[],displayName:"ExampleMatrix",props:{label:{required:!0,tsType:{name:"string"},description:""},rowHeading:{required:!0,tsType:{name:"string"},description:""},rows:{required:!0,tsType:{name:"Array",elements:[{name:"Row"}],raw:"readonly Row[]"},description:""},columns:{required:!0,tsType:{name:"Array",elements:[{name:"Column"}],raw:"readonly Column[]"},description:""},cell:{required:!0,tsType:{name:"signature",type:"function",raw:"(row: Row, column: Column) => ReactNode",signature:{arguments:[{type:{name:"Row"},name:"row"},{type:{name:"Column"},name:"column"}],return:{name:"ReactNode"}}},description:""}}},i.d(a,{},{J:ExampleGrid,L:["sm","md","lg"],R:Example,U:ExampleMatrix,h:exampleLabel})},"./src/components/LoadingIndicator/LoadingIndicator.tsx"(e,a,i){i.d(a,{I:()=>d});var s=i("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=i("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),n=i("../ui-base/src/utilities/forwardRef/index.ts"),t={loadingIndicator:"loadingIndicator-mdIVRCVPAh",sm:"sm-JjBLpsO0yk",md:"md-n61apymjiY",lg:"lg-n0KfnQIOgk",xl:"xl-oCGRtr5jaD",spinner:"spinner-rzyxOwLBJz","loading-indicator-spin":"loading-indicator-spin-zV92LE9cz7",loadingIndicatorSpin:"loading-indicator-spin-zV92LE9cz7",description:"description-MzOsrGlLWQ"};let d=n.R(function LoadingIndicatorRender({ref:e,label:a="Loading…",size:i="md",className:n,description:d,decorative:l=!1}){let c=o.A(t.loadingIndicator,t[i],n??"");return(0,s.jsxs)("div",{ref:e,className:c,role:l?void 0:"status","aria-label":l?void 0:a,children:[(0,s.jsx)("span",{className:t.spinner,"aria-hidden":"true"}),d?(0,s.jsx)("span",{className:t.description,children:d()}):null]})});d.__docgenInfo={description:`An accessible loading indicator (spinner) that can be used in various contexts
such as buttons, screens, cards, etc.

ARIA Compliance:
- Supplies a named polite status region for the loading state
- Includes aria-label for context (e.g., "Loading content…")
- Spinner visual is marked aria-hidden (the role="status" communicates the state)
- Decorative mode suppresses duplicate status semantics while preserving meaningful description content
- aria-busy alone does not provide a readable loading message

@example
// In a full-page loading state
<LoadingIndicator label="Loading content…" size="lg" />

@example
// In a card
<div className="card">
  <LoadingIndicator label="Fetching data…" description={() => 'Please wait while we load your information'} />
</div>

@example
// With a separate status outside the busy content
<div>
  <p role="status">Loading report</p>
  <section aria-labelledby="report-heading" aria-busy="true">
    <h2 id="report-heading">Report</h2>
    <LoadingIndicator decorative />
  </section>
</div>`,methods:[],displayName:"LoadingIndicator",props:{label:{defaultValue:{value:"'Loading…'",computed:!1},required:!1},size:{defaultValue:{value:"'md'",computed:!1},required:!1},decorative:{defaultValue:{value:"false",computed:!1},required:!1}}}}}]);