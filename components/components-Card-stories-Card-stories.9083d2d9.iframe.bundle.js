"use strict";(globalThis.rspackChunkui_components||=[]).push([["mb"],{"./src/components/Card/stories/Card.stories.tsx"(e,r,a){a.r(r);var d=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),i=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=a("./src/components/FlexLayout/FlexLayout.tsx"),t=a("./src/components/GridLayout/GridLayout.tsx"),o=a("./src/components/Button/Button.tsx"),l=a("./src/components/Disclosure/Disclosure.tsx"),n=a("./stories/support/Examples.tsx"),c=a("./src/components/Card/Card.tsx");r.default={title:"Components/Card",component:c.Z,tags:["autodocs"],argTypes:{variant:{control:"select",options:["outlined","elevated","filled"],description:"Visual variant",table:{defaultValue:{summary:"outlined"}}},size:{control:"select",options:["sm","md","lg"],description:"Size preset",table:{defaultValue:{summary:"md"}}},fullWidth:{control:"boolean",description:"Stretches the card to fill its container",table:{defaultValue:{summary:"false"}}}},args:{header:({headingId:e})=>(0,d.jsx)("h3",{id:e,children:"Card Title"}),children:(0,d.jsx)("p",{children:"Card body content goes here."})}};let h={name:"Variants and sizes",parameters:{controls:{disable:!0}},render:()=>(0,d.jsx)(n.U,{label:"Card comparison",rowHeading:"Variant",rows:["outlined","elevated","filled"],columns:n.L,cell:(e,r)=>(0,d.jsx)(c.Z,{variant:e,size:r,header:({headingId:e})=>(0,d.jsx)("h3",{id:e,style:{margin:0},children:"Shipping report"}),children:(0,d.jsx)("p",{style:{margin:0},children:"Three orders are ready to send."})})})},m={args:{variant:"outlined",header:({headingId:e})=>(0,d.jsx)("h3",{id:e,children:"Outlined Card"}),children:(0,d.jsx)("p",{children:"A card with a visible border and no shadow."})}},p={args:{variant:"elevated",header:({headingId:e})=>(0,d.jsx)("h3",{id:e,children:"Elevated Card"}),children:(0,d.jsx)("p",{children:"A card with a box shadow for depth."})}},u={args:{variant:"filled",header:({headingId:e})=>(0,d.jsx)("h3",{id:e,children:"Filled Card"}),children:(0,d.jsx)("p",{children:"A card with a filled background color."})}},g={args:{size:"sm",header:({headingId:e})=>(0,d.jsx)("h3",{id:e,children:"Small Card"}),children:(0,d.jsx)("p",{children:"Compact card for dense layouts."})}},x={args:{size:"md",header:({headingId:e})=>(0,d.jsx)("h3",{id:e,children:"Medium Card"}),children:(0,d.jsx)("p",{children:"Default card size."})}},f={args:{size:"lg",header:({headingId:e})=>(0,d.jsx)("h3",{id:e,children:"Large Card"}),children:(0,d.jsx)("p",{children:"Spacious card for feature highlights."})}};function ProductActions(){let[e,r]=(0,i.useState)(0);return(0,d.jsxs)(t.J,{gap:"xs",children:[(0,d.jsxs)(s.A,{gap:"xs",wrap:!0,children:[(0,d.jsx)(o.$,{onPress:()=>r(e=>e+1),children:"Add to Cart"}),(0,d.jsx)(l.E,{trigger:()=>"Details",children:"Includes a one-year warranty and free returns."})]}),(0,d.jsx)("output",{children:e>0&&`Cart quantity: ${e}`})]})}let v={args:{variant:"outlined",size:"md",header:({headingId:e})=>(0,d.jsxs)(s.A,{align:"center",justify:"space-between",children:[(0,d.jsx)("h3",{id:e,style:{margin:0},children:"Product Name"}),(0,d.jsx)("span",{style:{fontWeight:600},children:"$29.99"})]}),children:(0,d.jsx)("p",{style:{margin:0},children:"A detailed product description explaining features and benefits."}),footer:()=>(0,d.jsx)(ProductActions,{})}},y={args:{size:"md",header:({headingId:e})=>(0,d.jsx)("h3",{id:e,children:"Account summary"}),children:void 0,footer:()=>(0,d.jsx)(l.E,{trigger:()=>"View account",children:"Standard plan · 3 active projects"})}},j={name:"Light & Dark (side by side)",parameters:{layout:"fullscreen"},render:()=>(0,d.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",minHeight:"100vh"},children:[(0,d.jsxs)("div",{"data-theme":"light",style:{display:"flex",flexDirection:"column",gap:"1rem",padding:"2rem",background:"var(--ui-color-background)"},children:[(0,d.jsx)("p",{style:{color:"var(--ui-color-text-secondary)",fontSize:"0.75rem",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.05em",margin:0},children:"Light Mode"}),(0,d.jsx)(c.Z,{variant:"outlined",header:({headingId:e})=>(0,d.jsx)("h3",{id:e,children:"Outlined"}),children:(0,d.jsx)("p",{children:"Light mode outlined card."})}),(0,d.jsx)(c.Z,{variant:"elevated",header:({headingId:e})=>(0,d.jsx)("h3",{id:e,children:"Elevated"}),children:(0,d.jsx)("p",{children:"Light mode elevated card."})}),(0,d.jsx)(c.Z,{variant:"filled",header:({headingId:e})=>(0,d.jsx)("h3",{id:e,children:"Filled"}),children:(0,d.jsx)("p",{children:"Light mode filled card."})})]}),(0,d.jsxs)("div",{"data-theme":"dark",style:{display:"flex",flexDirection:"column",gap:"1rem",padding:"2rem",background:"var(--ui-color-background)"},children:[(0,d.jsx)("p",{style:{color:"var(--ui-color-text-secondary)",fontSize:"0.75rem",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.05em",margin:0},children:"Dark Mode"}),(0,d.jsx)(c.Z,{variant:"outlined",header:({headingId:e})=>(0,d.jsx)("h3",{id:e,children:"Outlined"}),children:(0,d.jsx)("p",{children:"Dark mode outlined card."})}),(0,d.jsx)(c.Z,{variant:"elevated",header:({headingId:e})=>(0,d.jsx)("h3",{id:e,children:"Elevated"}),children:(0,d.jsx)("p",{children:"Dark mode elevated card."})}),(0,d.jsx)(c.Z,{variant:"filled",header:({headingId:e})=>(0,d.jsx)("h3",{id:e,children:"Filled"}),children:(0,d.jsx)("p",{children:"Dark mode filled card."})})]})]})},b={globals:{theme:"light"},decorators:[e=>(0,d.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,d.jsx)(e,{})})]},C={globals:{theme:"dark"},decorators:[e=>(0,d.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,d.jsx)(e,{})})]};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Variants and sizes',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleMatrix
      label="Card comparison"
      rowHeading="Variant"
      rows={['outlined', 'elevated', 'filled'] as const}
      columns={sizes}
      cell={(variant, size) => (
        <Card
          variant={variant}
          size={size}
          header={({ headingId }) => (
            <h3 id={headingId} style={{ margin: 0 }}>
              Shipping report
            </h3>
          )}
        >
          <p style={{ margin: 0 }}>Three orders are ready to send.</p>
        </Card>
      )}
    />
  ),
}`,...h.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'outlined',
    header: ({ headingId }) => <h3 id={headingId}>Outlined Card</h3>,
    children: <p>A card with a visible border and no shadow.</p>,
  },
}`,...m.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'elevated',
    header: ({ headingId }) => <h3 id={headingId}>Elevated Card</h3>,
    children: <p>A card with a box shadow for depth.</p>,
  },
}`,...p.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'filled',
    header: ({ headingId }) => <h3 id={headingId}>Filled Card</h3>,
    children: <p>A card with a filled background color.</p>,
  },
}`,...u.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    header: ({ headingId }) => <h3 id={headingId}>Small Card</h3>,
    children: <p>Compact card for dense layouts.</p>,
  },
}`,...g.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'md',
    header: ({ headingId }) => <h3 id={headingId}>Medium Card</h3>,
    children: <p>Default card size.</p>,
  },
}`,...x.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    header: ({ headingId }) => <h3 id={headingId}>Large Card</h3>,
    children: <p>Spacious card for feature highlights.</p>,
  },
}`,...f.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'outlined',
    size: 'md',
    header: ({ headingId }) => (
      <FlexLayout align="center" justify="space-between">
        <h3 id={headingId} style={{ margin: 0 }}>
          Product Name
        </h3>
        <span style={{ fontWeight: 600 }}>$29.99</span>
      </FlexLayout>
    ),
    children: <p style={{ margin: 0 }}>A detailed product description explaining features and benefits.</p>,
    footer: () => <ProductActions />,
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'md',
    header: ({ headingId }) => <h3 id={headingId}>Account summary</h3>,
    children: undefined,
    footer: () => <Disclosure trigger={() => 'View account'}>Standard plan \xb7 3 active projects</Disclosure>,
  },
}`,...y.parameters?.docs?.source},description:{story:"A compact card keeps its size-specific gap when the optional body is absent.",...y.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Light & Dark (side by side)',
  parameters: { layout: 'fullscreen' },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: '100vh' }}>
      <div
        data-theme="light"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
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
        <Card variant="outlined" header={({ headingId }) => <h3 id={headingId}>Outlined</h3>}>
          <p>Light mode outlined card.</p>
        </Card>
        <Card variant="elevated" header={({ headingId }) => <h3 id={headingId}>Elevated</h3>}>
          <p>Light mode elevated card.</p>
        </Card>
        <Card variant="filled" header={({ headingId }) => <h3 id={headingId}>Filled</h3>}>
          <p>Light mode filled card.</p>
        </Card>
      </div>
      <div
        data-theme="dark"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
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
        <Card variant="outlined" header={({ headingId }) => <h3 id={headingId}>Outlined</h3>}>
          <p>Dark mode outlined card.</p>
        </Card>
        <Card variant="elevated" header={({ headingId }) => <h3 id={headingId}>Elevated</h3>}>
          <p>Dark mode elevated card.</p>
        </Card>
        <Card variant="filled" header={({ headingId }) => <h3 id={headingId}>Filled</h3>}>
          <p>Dark mode filled card.</p>
        </Card>
      </div>
    </div>
  ),
}`,...j.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}},a.d(r,{},{DarkMode:C,Elevated:p,Filled:u,FullCard:v,HeaderAndFooterOnly:y,Large:f,LightAndDarkSideBySide:j,LightMode:b,Medium:x,Outlined:m,Showcase:h,Small:g,__namedExportsOrder:["Showcase","Outlined","Elevated","Filled","Small","Medium","Large","FullCard","HeaderAndFooterOnly","LightAndDarkSideBySide","LightMode","DarkMode"]})},"./src/components/Card/Card.tsx"(e,r,a){a.d(r,{Z:()=>n});var d=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),i=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),s=a("../ui-base/src/utilities/forwardRef/index.ts"),t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");function hasSlotContent(e){return null!=e&&"boolean"!=typeof e&&""!==e}let o=s.R(function BaseCardRender({ref:e,header:r,children:a,footer:s,className:o,headerClassName:l,bodyClassName:n,footerClassName:c,id:h,style:m,"aria-label":p,"aria-labelledby":u,"aria-describedby":g}){let x=(0,t.useId)(),f=`card-heading-${x}`,v=r?.({headingId:f}),y=s?.(),j=u??(hasSlotContent(v)?f:void 0),b=i.A("card-kA0Wpk1QJw",o);return(0,d.jsxs)("article",{ref:e,id:h,className:b,style:m,"aria-label":p,"aria-labelledby":j,"aria-describedby":g,children:[hasSlotContent(v)?(0,d.jsx)("div",{className:i.A("header-N2e0PfM2IQ",l),children:v}):null,hasSlotContent(a)?(0,d.jsx)("div",{className:i.A("body-UCBgpJ_MLg",n),children:a}):null,hasSlotContent(y)?(0,d.jsx)("div",{className:i.A("footer-CxUVh_iPQC",c),children:y}):null]})});var l={card:"card-If0911zu3c",outlined:"outlined-tXKJtoLOfQ",elevated:"elevated-NC0FJbJVL4",filled:"filled-WUOIRiCsjQ",sm:"sm-Uwst8fKXl0",header:"header-wCYmo0jWoo",body:"body-vSeXabfgbQ",footer:"footer-Bd1Xs0eJ4Y",md:"md-uytXgBA1SX",lg:"lg-M0pXxz554Y",fullWidth:"fullWidth-spxqAOq1Pg"};let n=s.R(function CardRender({ref:e,variant:r="outlined",size:a="md",fullWidth:s=!1,className:t,headerClassName:n,bodyClassName:c,footerClassName:h,style:m,...p}){let u=i.A(l.card,l[r],l[a],s&&l.fullWidth,t);return(0,d.jsx)(o,{ref:e,className:u,headerClassName:i.A(l.header,n),bodyClassName:i.A(l.body,c),footerClassName:i.A(l.footer,h),style:m,...p})})}}]);