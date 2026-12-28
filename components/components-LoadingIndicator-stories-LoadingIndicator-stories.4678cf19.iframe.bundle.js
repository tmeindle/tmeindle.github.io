"use strict";(globalThis.rspackChunkui_components||=[]).push([["xz"],{"./src/components/LoadingIndicator/stories/LoadingIndicator.stories.tsx"(e,r,a){a.r(r);var i=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("./stories/support/Examples.tsx"),o=a("./src/components/Link/Link.tsx"),n=a("./src/components/LoadingIndicator/LoadingIndicator.tsx");r.default={title:"Components/LoadingIndicator",component:n.I,tags:["autodocs"],argTypes:{label:{control:"text",description:"Accessible loading status name; unused when decorative"},size:{control:"select",options:["sm","md","lg","xl"],description:"Size of the spinner",table:{defaultValue:{summary:"md"}}},description:{control:!1,description:"Render function for optional descriptive text below the spinner"},decorative:{control:"boolean",description:"Suppresses duplicate status semantics; descriptions remain exposed beside a separate loading status",table:{defaultValue:{summary:"false"}}},className:{control:"text",description:"Custom CSS class name"}},args:{label:"Loading…",size:"md"}};let t={name:"Indicator sizes",parameters:{controls:{disable:!0}},render:()=>(0,i.jsx)(s.J,{children:[...s.L,"xl"].map(e=>(0,i.jsx)(s.R,{title:s.h(e),children:(0,i.jsx)(n.I,{size:e,decorative:!0})},e))})},d={args:{label:"Loading…"}},l={args:{label:"Fetching data…",description:()=>"Please wait while we load your content"}},c={args:{size:"sm",label:"Loading…"}},p={args:{size:"md",label:"Loading…"}},g={args:{size:"lg",label:"Loading…"}},m={args:{size:"xl",label:"Loading…"}},u={args:{size:"xl",label:"Loading your dashboard…",description:()=>"Initializing all components and fetching your data"},render:e=>(0,i.jsx)("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",minHeight:"400px",backgroundColor:"var(--ui-color-background)",borderRadius:"var(--ui-radius-md)"},children:(0,i.jsx)(n.I,{...e})})},x={name:"In a Card",args:{size:"md",label:"Fetching user data…",description:()=>"Loading profile information"},render:e=>(0,i.jsxs)("div",{style:{backgroundColor:"var(--ui-color-surface)",border:"1px solid var(--ui-color-border)",borderRadius:"var(--ui-radius-md)",padding:"24px",maxWidth:"300px"},children:[(0,i.jsx)("h3",{style:{marginTop:0,marginBottom:"16px",fontSize:"16px"},children:"User Profile"}),(0,i.jsx)("div",{style:{display:"flex",justifyContent:"center",minHeight:"200px",alignItems:"center"},children:(0,i.jsx)(n.I,{...e})})]})},b={name:"Inline (Small)",args:{size:"sm",label:"Saving…",decorative:!0},render:e=>(0,i.jsxs)("div",{role:"status",style:{display:"inline-flex",alignItems:"center",gap:"0.5rem",fontSize:"14px"},children:[e.label??"Saving…"," ",(0,i.jsx)(n.I,{...e})]})},h={args:{size:"sm"},render:()=>(0,i.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:"16px"},children:[(0,i.jsxs)("div",{style:{padding:"16px",border:"1px solid var(--ui-color-border)",textAlign:"center"},children:[(0,i.jsx)(n.I,{label:"Loading feature A…",size:"sm"}),(0,i.jsx)("p",{style:{margin:"8px 0 0 0",fontSize:"12px"},children:"Feature A"})]}),(0,i.jsxs)("div",{style:{padding:"16px",border:"1px solid var(--ui-color-border)",textAlign:"center"},children:[(0,i.jsx)(n.I,{label:"Loading feature B…",size:"sm"}),(0,i.jsx)("p",{style:{margin:"8px 0 0 0",fontSize:"12px"},children:"Feature B"})]}),(0,i.jsxs)("div",{style:{padding:"16px",border:"1px solid var(--ui-color-border)",textAlign:"center"},children:[(0,i.jsx)(n.I,{label:"Loading feature C…",size:"sm"}),(0,i.jsx)("p",{style:{margin:"8px 0 0 0",fontSize:"12px"},children:"Feature C"})]})]})},v={name:"Decorative (Separate Status)",args:{size:"md",label:"Loading…",decorative:!0,description:()=>(0,i.jsxs)(i.Fragment,{children:["Waiting for the report. ",(0,i.jsx)(o.N,{href:"#loading-content-heading",children:"Report loading help"})]})},render:e=>(0,i.jsxs)("div",{children:[(0,i.jsx)("p",{role:"status",style:{marginBlock:0,marginBottom:"12px"},children:e.label??"Loading content"}),(0,i.jsxs)("section",{"aria-busy":"true","aria-labelledby":"loading-content-heading",style:{display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",minHeight:"200px",backgroundColor:"var(--ui-color-surface-sunken)",borderRadius:"var(--ui-radius-md)"},children:[(0,i.jsx)("h3",{id:"loading-content-heading",style:{margin:0},children:"Report content"}),(0,i.jsx)(n.I,{...e,decorative:!0})]})]})},y={name:"Screen Reader Announcement",args:{size:"md",label:"Uploading files to the server. This may take several minutes depending on file size.",description:()=>"Do not close this page or navigate away."},render:e=>(0,i.jsxs)("div",{style:{padding:"24px"},children:[(0,i.jsx)("p",{style:{marginTop:0,marginBottom:"16px"},children:"Try using a screen reader to experience the accessibility features:"}),(0,i.jsxs)("ul",{style:{marginTop:0,marginBottom:"24px"},children:[(0,i.jsx)("li",{children:"The status region has an accessible loading label"}),(0,i.jsx)("li",{children:"Description text is visible and available when reading the region"}),(0,i.jsx)("li",{children:"Use Accessibility / Announcements to check dynamic updates and record actual speech"})]}),(0,i.jsx)("div",{style:{display:"flex",justifyContent:"center",minHeight:"250px",alignItems:"center",backgroundColor:"var(--ui-color-surface)",borderRadius:"var(--ui-radius-md)"},children:(0,i.jsx)(n.I,{...e})})]})},f={globals:{theme:"light"},decorators:[e=>(0,i.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,i.jsx)(e,{})})]},L={globals:{theme:"dark"},decorators:[e=>(0,i.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,i.jsx)(e,{})})]};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Indicator sizes',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleGrid>
      {([...sizes, 'xl'] as const).map((size) => (
        <Example key={size} title={exampleLabel(size)}>
          <LoadingIndicator size={size} decorative />
        </Example>
      ))}
    </ExampleGrid>
  ),
}`,...t.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Loading…',
  },
}`,...d.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Fetching data…',
    description: () => 'Please wait while we load your content',
  },
}`,...l.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    label: 'Loading…',
  },
}`,...c.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'md',
    label: 'Loading…',
  },
}`,...p.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    label: 'Loading…',
  },
}`,...g.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'xl',
    label: 'Loading…',
  },
}`,...m.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'xl',
    label: 'Loading your dashboard…',
    description: () => 'Initializing all components and fetching your data',
  },
  render: (args) => (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '400px',
        backgroundColor: 'var(--ui-color-background)',
        borderRadius: 'var(--ui-radius-md)',
      }}
    >
      <LoadingIndicator {...args} />
    </div>
  ),
}`,...u.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'In a Card',
  args: {
    size: 'md',
    label: 'Fetching user data…',
    description: () => 'Loading profile information',
  },
  render: (args) => (
    <div
      style={{
        backgroundColor: 'var(--ui-color-surface)',
        border: \`1px solid var(--ui-color-border)\`,
        borderRadius: 'var(--ui-radius-md)',
        padding: '24px',
        maxWidth: '300px',
      }}
    >
      <h3 style={{ marginTop: 0, marginBottom: '16px', fontSize: '16px' }}>User Profile</h3>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          minHeight: '200px',
          alignItems: 'center',
        }}
      >
        <LoadingIndicator {...args} />
      </div>
    </div>
  ),
}`,...x.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Inline (Small)',
  args: {
    size: 'sm',
    label: 'Saving…',
    decorative: true,
  },
  render: (args) => (
    <div role="status" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '14px' }}>
      {args.label ?? 'Saving…'} <LoadingIndicator {...args} />
    </div>
  ),
}`,...b.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm',
  },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
      <div style={{ padding: '16px', border: '1px solid var(--ui-color-border)', textAlign: 'center' }}>
        <LoadingIndicator label="Loading feature A…" size="sm" />
        <p style={{ margin: '8px 0 0 0', fontSize: '12px' }}>Feature A</p>
      </div>
      <div style={{ padding: '16px', border: '1px solid var(--ui-color-border)', textAlign: 'center' }}>
        <LoadingIndicator label="Loading feature B…" size="sm" />
        <p style={{ margin: '8px 0 0 0', fontSize: '12px' }}>Feature B</p>
      </div>
      <div style={{ padding: '16px', border: '1px solid var(--ui-color-border)', textAlign: 'center' }}>
        <LoadingIndicator label="Loading feature C…" size="sm" />
        <p style={{ margin: '8px 0 0 0', fontSize: '12px' }}>Feature C</p>
      </div>
    </div>
  ),
}`,...h.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Decorative (Separate Status)',
  args: {
    size: 'md',
    label: 'Loading…',
    decorative: true,
    description: () => (
      <>
        Waiting for the report. <Link href="#loading-content-heading">Report loading help</Link>
      </>
    ),
  },
  render: (args) => (
    <div>
      <p role="status" style={{ marginBlock: 0, marginBottom: '12px' }}>
        {args.label ?? 'Loading content'}
      </p>
      <section
        aria-busy="true"
        aria-labelledby="loading-content-heading"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          minHeight: '200px',
          backgroundColor: 'var(--ui-color-surface-sunken)',
          borderRadius: 'var(--ui-radius-md)',
        }}
      >
        <h3 id="loading-content-heading" style={{ margin: 0 }}>
          Report content
        </h3>
        <LoadingIndicator {...args} decorative />
      </section>
    </div>
  ),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Screen Reader Announcement',
  args: {
    size: 'md',
    label: 'Uploading files to the server. This may take several minutes depending on file size.',
    description: () => 'Do not close this page or navigate away.',
  },
  render: (args) => (
    <div style={{ padding: '24px' }}>
      <p style={{ marginTop: 0, marginBottom: '16px' }}>
        Try using a screen reader to experience the accessibility features:
      </p>
      <ul style={{ marginTop: 0, marginBottom: '24px' }}>
        <li>The status region has an accessible loading label</li>
        <li>Description text is visible and available when reading the region</li>
        <li>Use Accessibility / Announcements to check dynamic updates and record actual speech</li>
      </ul>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          minHeight: '250px',
          alignItems: 'center',
          backgroundColor: 'var(--ui-color-surface)',
          borderRadius: 'var(--ui-radius-md)',
        }}
      >
        <LoadingIndicator {...args} />
      </div>
    </div>
  ),
}`,...y.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  globals: { theme: 'light' },
  decorators: [
    (Story: StoryFn) => (
      <div
        data-theme="light"
        style={{ padding: '1.5rem', background: 'var(--ui-color-background)', borderRadius: '0.5rem' }}
      >
        <Story />
      </div>
    ),
  ],
}`,...f.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  globals: { theme: 'dark' },
  decorators: [
    (Story: StoryFn) => (
      <div
        data-theme="dark"
        style={{ padding: '1.5rem', background: 'var(--ui-color-background)', borderRadius: '0.5rem' }}
      >
        <Story />
      </div>
    ),
  ],
}`,...L.parameters?.docs?.source}}},a.d(r,{},{CardLoading:x,DarkMode:L,Decorative:v,Default:d,ExtraLarge:m,FullPageLoading:u,InlineSmall:b,Large:g,LightMode:f,Medium:p,MultipleLoaders:h,ScreenReaderTest:y,Showcase:t,Small:c,WithDescription:l,__namedExportsOrder:["Showcase","Default","WithDescription","Small","Medium","Large","ExtraLarge","FullPageLoading","CardLoading","InlineSmall","MultipleLoaders","Decorative","ScreenReaderTest","LightMode","DarkMode"]})},"./src/components/LoadingIndicator/LoadingIndicator.tsx"(e,r,a){a.d(r,{I:()=>t});var i=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),o=a("../ui-base/src/utilities/forwardRef/index.ts"),n={loadingIndicator:"loadingIndicator-mdIVRCVPAh",sm:"sm-JjBLpsO0yk",md:"md-n61apymjiY",lg:"lg-n0KfnQIOgk",xl:"xl-oCGRtr5jaD",spinner:"spinner-rzyxOwLBJz","loading-indicator-spin":"loading-indicator-spin-zV92LE9cz7",loadingIndicatorSpin:"loading-indicator-spin-zV92LE9cz7",description:"description-MzOsrGlLWQ"};let t=o.R(function LoadingIndicatorRender({ref:e,label:r="Loading…",size:a="md",className:o,description:t,decorative:d=!1}){let l=s.A(n.loadingIndicator,n[a],o??"");return(0,i.jsxs)("div",{ref:e,className:l,role:d?void 0:"status","aria-label":d?void 0:r,children:[(0,i.jsx)("span",{className:n.spinner,"aria-hidden":"true"}),t?(0,i.jsx)("span",{className:n.description,children:t()}):null]})})}}]);