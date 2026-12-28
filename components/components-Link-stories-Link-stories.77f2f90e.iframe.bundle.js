"use strict";(globalThis.rspackChunkui_components||=[]).push([["h"],{"./src/components/Link/stories/Link.stories.tsx"(e,r,a){a.r(r);var n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),i=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=a("./stories/support/Examples.tsx"),o=a("./src/components/Link/Link.tsx");r.default={title:"Components/Link",component:o.N,tags:["autodocs"],argTypes:{variant:{control:"select",options:["primary","secondary","underlined","standalone"],description:"Visual style of the link",table:{defaultValue:{summary:"primary"}}},size:{control:"select",options:["sm","md","lg"],description:"Size of the link",table:{defaultValue:{summary:"md"}}},external:{control:"boolean",description:"Opens in new tab with security attributes",table:{defaultValue:{summary:"false"}}},disabled:{control:"boolean",description:"Disables the link",table:{defaultValue:{summary:"false"}}},showExternalIcon:{control:"boolean",description:"Shows ↗ indicator for external links",table:{defaultValue:{summary:"false"}}},current:{control:"boolean",description:"Marks as current page/location",table:{defaultValue:{summary:"false"}}},children:{control:"text",description:"Link text"}},args:{href:"#",children:"Link text"}};let t={name:"Variants and sizes",parameters:{controls:{disable:!0}},render:()=>(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(s.U,{label:"Link comparison",rowHeading:"Variant",rows:["primary","secondary","underlined","standalone"],columns:s.L,cell:(e,r)=>(0,n.jsx)(o.N,{variant:e,size:r,href:"#link-samples-handbook",children:"Team handbook"})}),(0,n.jsx)("p",{id:"link-samples-handbook",children:"Handbook updates are published on Fridays."})]})},d={args:{variant:"primary",children:"Primary link"}},l={args:{variant:"secondary",children:"Secondary link"}},c={args:{variant:"underlined",children:"Underlined link"}},m={args:{variant:"standalone",children:"Standalone link"}},p={args:{size:"sm",children:"Small link"}},u={args:{size:"lg",children:"Large link"}},h={args:{href:"https://example.com",external:!0,showExternalIcon:!0,children:"External link"}},g={args:{disabled:!0,children:"Disabled link"}},k={name:"Current page",args:{current:!0,children:"Home"}};function ServicePolicies(){let e=(0,i.useId)(),r=`${e}-terms`,a=`${e}-privacy`;return(0,n.jsxs)("div",{style:{color:"var(--ui-color-text-primary)",fontFamily:"sans-serif",lineHeight:1.6},children:[(0,n.jsxs)("p",{children:["Read our"," ",(0,n.jsx)(o.N,{href:`#${r}`,variant:"underlined",children:"Terms of Service"})," ","and"," ",(0,n.jsx)(o.N,{href:`#${a}`,variant:"underlined",children:"Privacy Policy"})," ","before continuing."]}),(0,n.jsxs)("p",{id:r,tabIndex:-1,children:[(0,n.jsx)("strong",{children:"Terms of Service"})," Keep your account details up to date."]}),(0,n.jsxs)("p",{id:a,tabIndex:-1,children:[(0,n.jsx)("strong",{children:"Privacy Policy"})," Your email address is used for account notifications."]})]})}let x={name:"Inline in text",parameters:{controls:{disable:!0}},render:()=>(0,n.jsx)(ServicePolicies,{})},f={name:"Light & Dark (side by side)",parameters:{layout:"fullscreen"},render:()=>(0,n.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",minHeight:"100vh"},children:[(0,n.jsxs)("div",{"data-theme":"light",style:{display:"flex",flexDirection:"column",gap:"0.75rem",padding:"2rem",background:"var(--ui-color-background)"},children:[(0,n.jsx)("p",{style:{color:"var(--ui-color-text-secondary)",fontSize:"0.75rem",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.05em",margin:0},children:"Light Mode"}),(0,n.jsx)(o.N,{href:"#",variant:"primary",children:"Primary"}),(0,n.jsx)(o.N,{href:"#",variant:"secondary",children:"Secondary"}),(0,n.jsx)(o.N,{href:"#",variant:"underlined",children:"Underlined"}),(0,n.jsx)(o.N,{href:"#",variant:"standalone",children:"Standalone"}),(0,n.jsx)(o.N,{href:"https://example.com",external:!0,showExternalIcon:!0,children:"External"}),(0,n.jsx)(o.N,{href:"#",disabled:!0,children:"Disabled"}),(0,n.jsx)(o.N,{href:"#",current:!0,children:"Current page"}),(0,n.jsx)(o.N,{href:"#",size:"sm",children:"Small"}),(0,n.jsx)(o.N,{href:"#",size:"lg",children:"Large"})]}),(0,n.jsxs)("div",{"data-theme":"dark",style:{display:"flex",flexDirection:"column",gap:"0.75rem",padding:"2rem",background:"var(--ui-color-background)"},children:[(0,n.jsx)("p",{style:{color:"var(--ui-color-text-secondary)",fontSize:"0.75rem",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.05em",margin:0},children:"Dark Mode"}),(0,n.jsx)(o.N,{href:"#",variant:"primary",children:"Primary"}),(0,n.jsx)(o.N,{href:"#",variant:"secondary",children:"Secondary"}),(0,n.jsx)(o.N,{href:"#",variant:"underlined",children:"Underlined"}),(0,n.jsx)(o.N,{href:"#",variant:"standalone",children:"Standalone"}),(0,n.jsx)(o.N,{href:"https://example.com",external:!0,showExternalIcon:!0,children:"External"}),(0,n.jsx)(o.N,{href:"#",disabled:!0,children:"Disabled"}),(0,n.jsx)(o.N,{href:"#",current:!0,children:"Current page"}),(0,n.jsx)(o.N,{href:"#",size:"sm",children:"Small"}),(0,n.jsx)(o.N,{href:"#",size:"lg",children:"Large"})]})]})},y={globals:{theme:"light"},decorators:[e=>(0,n.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,n.jsx)(e,{})})]},b={globals:{theme:"dark"},decorators:[e=>(0,n.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,n.jsx)(e,{})})]};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Variants and sizes',
  parameters: { controls: { disable: true } },
  render: () => (
    <>
      <ExampleMatrix
        label="Link comparison"
        rowHeading="Variant"
        rows={['primary', 'secondary', 'underlined', 'standalone'] as const}
        columns={sizes}
        cell={(variant, size) => (
          <Link variant={variant} size={size} href="#link-samples-handbook">
            Team handbook
          </Link>
        )}
      />
      <p id="link-samples-handbook">Handbook updates are published on Fridays.</p>
    </>
  ),
}`,...t.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'primary',
    children: 'Primary link',
  },
}`,...d.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'secondary',
    children: 'Secondary link',
  },
}`,...l.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'underlined',
    children: 'Underlined link',
  },
}`,...c.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'standalone',
    children: 'Standalone link',
  },
}`,...m.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    children: 'Small link',
  },
}`,...p.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    children: 'Large link',
  },
}`,...u.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    href: 'https://example.com',
    external: true,
    showExternalIcon: true,
    children: 'External link',
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    children: 'Disabled link',
  },
}`,...g.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Current page',
  args: {
    current: true,
    children: 'Home',
  },
}`,...k.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Inline in text',
  parameters: { controls: { disable: true } },
  render: () => <ServicePolicies />,
}`,...x.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Light & Dark (side by side)',
  parameters: { layout: 'fullscreen' },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: '100vh' }}>
      <div
        data-theme="light"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
          padding: '2rem',
          background: 'var(--ui-color-background)',
        }}
      >
        <p
          style={{
            color: 'var(--ui-color-text-secondary)',
            fontSize: '0.75rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            margin: 0,
          }}
        >
          Light Mode
        </p>
        <Link href="#" variant="primary">
          Primary
        </Link>
        <Link href="#" variant="secondary">
          Secondary
        </Link>
        <Link href="#" variant="underlined">
          Underlined
        </Link>
        <Link href="#" variant="standalone">
          Standalone
        </Link>
        <Link href="https://example.com" external showExternalIcon>
          External
        </Link>
        <Link href="#" disabled>
          Disabled
        </Link>
        <Link href="#" current>
          Current page
        </Link>
        <Link href="#" size="sm">
          Small
        </Link>
        <Link href="#" size="lg">
          Large
        </Link>
      </div>
      <div
        data-theme="dark"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
          padding: '2rem',
          background: 'var(--ui-color-background)',
        }}
      >
        <p
          style={{
            color: 'var(--ui-color-text-secondary)',
            fontSize: '0.75rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            margin: 0,
          }}
        >
          Dark Mode
        </p>
        <Link href="#" variant="primary">
          Primary
        </Link>
        <Link href="#" variant="secondary">
          Secondary
        </Link>
        <Link href="#" variant="underlined">
          Underlined
        </Link>
        <Link href="#" variant="standalone">
          Standalone
        </Link>
        <Link href="https://example.com" external showExternalIcon>
          External
        </Link>
        <Link href="#" disabled>
          Disabled
        </Link>
        <Link href="#" current>
          Current page
        </Link>
        <Link href="#" size="sm">
          Small
        </Link>
        <Link href="#" size="lg">
          Large
        </Link>
      </div>
    </div>
  ),
}`,...f.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}},a.d(r,{},{CurrentPage:k,DarkMode:b,Disabled:g,External:h,InlineText:x,Large:u,LightAndDarkSideBySide:f,LightMode:y,Primary:d,Secondary:l,Showcase:t,Small:p,Standalone:m,Underlined:c,__namedExportsOrder:["Showcase","Primary","Secondary","Underlined","Standalone","Small","Large","External","Disabled","CurrentPage","InlineText","LightAndDarkSideBySide","LightMode","DarkMode"]})}}]);