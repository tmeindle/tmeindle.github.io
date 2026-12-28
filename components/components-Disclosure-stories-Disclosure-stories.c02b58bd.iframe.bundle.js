"use strict";(globalThis.rspackChunkui_components||=[]).push([[5],{"./src/components/Disclosure/stories/Disclosure.stories.tsx"(e,r,s){s.r(r);var a=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=s("../ui-theme/dist/variables-js/colors.js"),i=s("./src/components/FlexLayout/FlexLayout.tsx"),n=s("./stories/support/Examples.tsx"),d=s("./src/components/Button/Button.tsx"),l=s("./src/components/Disclosure/Disclosure.tsx");r.default={title:"Components/Disclosure",component:l.E,tags:["autodocs"],parameters:{docs:{description:{component:"Styled disclosure (show/hide) component. Implements the [WAI-ARIA Disclosure pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/). Pass the toggle label via `trigger` and the expandable content as `children`."}}},argTypes:{trigger:{control:!1,description:"Render function for content inside the toggle button."},variant:{control:"radio",options:["default","bordered"],description:"Visual variant.",table:{defaultValue:{summary:"default"}}},size:{control:"radio",options:["sm","md","lg"],description:"Size — controls button padding and font-size.",table:{defaultValue:{summary:"md"}}},defaultOpen:{control:"boolean",description:"Initial open state (uncontrolled).",table:{defaultValue:{summary:"false"}}}},args:{trigger:()=>"What is a disclosure widget?",variant:"default",size:"md",defaultOpen:!1},decorators:[e=>(0,a.jsx)("div",{style:{padding:"2rem",background:"var(--ui-color-background, #fff)",color:"var(--ui-color-text-primary, #111)",maxWidth:480},children:(0,a.jsx)(e,{})})]};let c={name:"Variants and sizes",parameters:{controls:{disable:!0}},render:()=>(0,a.jsx)(n.U,{label:"Disclosure comparison",rowHeading:"Variant",rows:["default","bordered"],columns:n.L,cell:(e,r)=>(0,a.jsx)(l.E,{size:r,variant:e,trigger:()=>"Shipping details",defaultOpen:!0,children:"Orders usually arrive in two business days."})})},u={render:e=>(0,a.jsx)(l.E,{...e,children:(0,a.jsxs)("p",{children:["A disclosure widget shows or hides a section of content. A button controls visibility. When hidden the button reads “collapsed”; when visible it reads “expanded” — communicated to assistive technology via ",(0,a.jsx)("code",{children:"aria-expanded"}),"."]})})},p={args:{trigger:()=>"Bordered variant",variant:"bordered"},render:e=>(0,a.jsx)(l.E,{...e,children:(0,a.jsx)("p",{children:"This disclosure uses the bordered variant — useful for FAQ lists or structured content."})})},m={name:"Default open",args:{trigger:()=>"Section details",defaultOpen:!0},render:e=>(0,a.jsx)(l.E,{...e,children:(0,a.jsx)("p",{children:"This panel starts expanded — useful for always-visible-first content."})})},g={name:"Sizes (sm / md / lg)",render:()=>(0,a.jsx)(i.A,{direction:"column",gap:"md",children:["sm","md","lg"].map(e=>(0,a.jsx)(l.E,{size:e,variant:"bordered",trigger:()=>`Size: ${e}`,children:(0,a.jsxs)("p",{children:["Content using the ",e," size variant."]})},e))})};function ControlledTemplate({defaultOpen:e,...r}){let[s,o]=(0,t.useState)(e??!1);return(0,a.jsxs)("div",{children:[(0,a.jsx)(l.E,{...r,defaultOpen:e,open:s,onChange:o,children:(0,a.jsxs)("p",{children:["Currently ",(0,a.jsx)("strong",{children:s?"open":"closed"}),". The toggle below drives state from outside the component."]})}),(0,a.jsx)("div",{style:{marginTop:12},children:(0,a.jsx)(d.$,{size:"sm",onPress:()=>o(e=>!e),children:"External toggle"})})]})}let h={args:{trigger:()=>"Controlled disclosure"},render:e=>(0,a.jsx)(ControlledTemplate,{...e}),parameters:{docs:{description:{story:"Controlled open state driven externally via `open` + `onChange`."}}}},v=[{q:"What is ARIA?",a:"ARIA (Accessible Rich Internet Applications) is a set of attributes that define ways to make web content and applications accessible to people with disabilities."},{q:"When should I use Disclosure instead of native details?",a:"Use Disclosure for programmatic open state and design-system styling. Its chevron can animate; the panel uses native hidden visibility without an exit-animation interval. Use the native <details> element for browser-managed show/hide behavior."},{q:"Does Disclosure support keyboard interaction?",a:"Yes. Because the button is a native <button>, Space and Enter toggle the panel automatically — no JavaScript key-handling is required."}],b={name:"FAQ list",render:()=>(0,a.jsx)(i.A,{direction:"column",gap:"xs",children:v.map(({q:e,a:r})=>(0,a.jsx)(l.E,{variant:"bordered",trigger:()=>e,children:(0,a.jsx)("p",{children:r})},e))}),parameters:{docs:{description:{story:"Multiple independent `Disclosure` components — each manages its own open state. Use the library’s `Accordion` component for coordinated accordion behavior."}}}};function ThemeBlock({theme:e}){return(0,a.jsxs)("div",{"data-theme":e,style:{padding:"1.5rem",background:"var(--ui-color-background)",color:"var(--ui-color-text-primary)",display:"flex",flexDirection:"column",gap:12},children:[(0,a.jsx)("p",{style:{margin:0,fontSize:12,textTransform:"uppercase",color:o.UQ},children:e}),(0,a.jsx)(l.E,{variant:"bordered",defaultOpen:!0,trigger:()=>"Bordered variant",children:(0,a.jsxs)("p",{children:["Panel content in ",e," mode."]})}),(0,a.jsx)(l.E,{variant:"default",trigger:()=>"Default variant",children:(0,a.jsxs)("p",{children:["Panel content in ",e," mode."]})})]})}let x={name:"Light & Dark (side by side)",decorators:[],parameters:{layout:"fullscreen"},render:()=>(0,a.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",minHeight:"100vh"},children:[(0,a.jsx)(ThemeBlock,{theme:"light"}),(0,a.jsx)(ThemeBlock,{theme:"dark"})]})},f={render:u.render,globals:{theme:"light"},decorators:[e=>(0,a.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,a.jsx)(e,{})})]},y={render:u.render,globals:{theme:"dark"},decorators:[e=>(0,a.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,a.jsx)(e,{})})]};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Variants and sizes',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleMatrix
      label="Disclosure comparison"
      rowHeading="Variant"
      rows={['default', 'bordered'] as const}
      columns={sizes}
      cell={(variant, size) => (
        <Disclosure size={size} variant={variant} trigger={() => 'Shipping details'} defaultOpen>
          Orders usually arrive in two business days.
        </Disclosure>
      )}
    />
  ),
}`,...c.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <Disclosure {...args}>
      <p>
        A disclosure widget shows or hides a section of content. A button controls visibility. When hidden the button
        reads &#8220;collapsed&#8221;; when visible it reads &#8220;expanded&#8221; &#8212; communicated to assistive
        technology via <code>aria-expanded</code>.
      </p>
    </Disclosure>
  ),
}`,...u.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: { trigger: () => 'Bordered variant', variant: 'bordered' },
  render: (args) => (
    <Disclosure {...args}>
      <p>This disclosure uses the bordered variant — useful for FAQ lists or structured content.</p>
    </Disclosure>
  ),
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Default open',
  args: { trigger: () => 'Section details', defaultOpen: true },
  render: (args) => (
    <Disclosure {...args}>
      <p>This panel starts expanded — useful for always-visible-first content.</p>
    </Disclosure>
  ),
}`,...m.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Sizes (sm / md / lg)',
  render: () => (
    <FlexLayout direction="column" gap="md">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Disclosure key={size} size={size} variant="bordered" trigger={() => \`Size: $\{size}\`}>
          <p>Content using the {size} size variant.</p>
        </Disclosure>
      ))}
    </FlexLayout>
  ),
}`,...g.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: { trigger: () => 'Controlled disclosure' },
  render: (args) => <ControlledTemplate {...args} />,
  parameters: {
    docs: {
      description: {
        story: 'Controlled open state driven externally via \`open\` + \`onChange\`.',
      },
    },
  },
}`,...h.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'FAQ list',
  render: () => (
    <FlexLayout direction="column" gap="xs">
      {faqs.map(({ q, a }) => (
        <Disclosure key={q} variant="bordered" trigger={() => q}>
          <p>{a}</p>
        </Disclosure>
      ))}
    </FlexLayout>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Multiple independent \`Disclosure\` components — each manages its own open state. Use the library’s \`Accordion\` component for coordinated accordion behavior.',
      },
    },
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Light & Dark (side by side)',
  decorators: [],
  parameters: { layout: 'fullscreen' },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: '100vh' }}>
      <ThemeBlock theme="light" />
      <ThemeBlock theme="dark" />
    </div>
  ),
}`,...x.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: Default.render,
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
}`,...f.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: Default.render,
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
}`,...y.parameters?.docs?.source}}},s.d(r,{},{Bordered:p,Controlled:h,DarkMode:y,Default:u,DefaultOpen:m,FaqList:b,LightAndDarkSideBySide:x,LightMode:f,Showcase:c,Sizes:g,__namedExportsOrder:["Showcase","Default","Bordered","DefaultOpen","Sizes","Controlled","FaqList","LightAndDarkSideBySide","LightMode","DarkMode"]})}}]);