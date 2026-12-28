"use strict";(globalThis.rspackChunkui_components||=[]).push([["k"],{"./src/components/Text/stories/Text.stories.tsx"(e,a,s){s.r(a);var r=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=s("./src/components/FlexLayout/FlexLayout.tsx"),n=s("./stories/support/Examples.tsx"),i=s("./src/landmarks/Form/Form.tsx"),l=s("./src/components/Button/Button.tsx"),d=s("./src/components/Disclosure/Disclosure.tsx"),c=s("./src/components/Label/Label.tsx"),m=s("./src/components/Heading/Heading.tsx"),p=s("./src/components/TextInput/TextInput.tsx"),u=s("./src/components/Text/Text.tsx");a.default={title:"Components/Text",component:u.E,tags:["autodocs"],argTypes:{as:{control:"select",options:["span","p","div"],description:"HTML element: span by default; truncation uses div by default and accepts p or div.",table:{defaultValue:{summary:"span; div when truncated"}}},size:{control:"select",options:["sm","md","lg"],description:"Supporting (sm), body (md), and subheading (lg) sizes follow the active density.",table:{defaultValue:{summary:"md"}}},weight:{control:"select",options:["regular","medium","semibold","bold"],description:"Font-weight variant.",table:{defaultValue:{summary:"regular"}}},variant:{control:"select",options:["default","muted","danger","success"],description:"Color intent.",table:{defaultValue:{summary:"default"}}},truncate:{control:!1,description:"Truncate overflowing text on a p/div host. Requires bounded width.",table:{defaultValue:{summary:"false"}}},children:{control:"text",description:"Text content."}},args:{children:"The quick brown fox jumps over the lazy dog.",size:"md",weight:"regular",variant:"default"},render:e=>(0,r.jsx)(u.E,{...e,truncate:!1}),decorators:[e=>(0,r.jsx)("div",{style:{padding:"2rem",background:"var(--ui-color-background)",color:"var(--ui-color-text-primary)"},children:(0,r.jsx)(e,{})})]};let g="International orders awaiting customs clearance",x={name:"Text styles in context",parameters:{controls:{disable:!0}},render:()=>(0,r.jsxs)(n.J,{children:[(0,r.jsxs)(n.R,{title:"Report notes",children:[(0,r.jsx)(u.E,{as:"p",size:"lg",weight:"semibold",children:"Weekly shipping report"}),(0,r.jsx)(u.E,{as:"p",variant:"muted",size:"sm",children:"Updated Monday at 09:00"}),(0,r.jsx)(u.E,{as:"p",variant:"success",children:"18 shipments arrived on time."}),(0,r.jsx)(u.E,{as:"p",variant:"danger",children:"Two shipments need attention."})]}),(0,r.jsxs)(n.R,{title:"Truncated label",children:[(0,r.jsx)("div",{style:{width:"12rem"},children:(0,r.jsx)(u.E,{as:"p",truncate:!0,children:g})}),(0,r.jsx)(d.E,{trigger:()=>"Show full label",children:(0,r.jsx)(u.E,{as:"p",size:"sm",children:g})})]})]})},h={args:{children:"The quick brown fox jumps over the lazy dog."}},w={name:"All sizes",parameters:{controls:{disable:!0}},render:()=>(0,r.jsx)(o.A,{direction:"column",gap:"sm",children:["sm","md","lg"].map(e=>(0,r.jsxs)(u.E,{as:"p",size:e,children:[e," — The quick brown fox jumps over the lazy dog."]},e))})},y={name:"All weights",render:()=>(0,r.jsx)(o.A,{direction:"column",gap:"sm",children:["regular","medium","semibold","bold"].map(e=>(0,r.jsxs)(u.E,{as:"p",weight:e,children:[e," — The quick brown fox jumps over the lazy dog."]},e))})},b={name:"All variants",render:()=>(0,r.jsx)(o.A,{direction:"column",gap:"sm",children:["default","muted","danger","success"].map(e=>(0,r.jsxs)(u.E,{as:"p",variant:e,children:[e," — The quick brown fox jumps over the lazy dog."]},e))})},v={name:"Element variants (span / p / div)",render:()=>(0,r.jsxs)(o.A,{direction:"column",gap:"sm",children:[(0,r.jsxs)("div",{children:["Before the ",(0,r.jsx)(u.E,{as:"span",children:"inline span"})," and after it."]}),(0,r.jsx)(u.E,{as:"p",children:"Block paragraph — standalone prose content"}),(0,r.jsx)(u.E,{as:"div",children:"Block div — generic block container"})]})},f={name:"Inline rich content (strong, em, code)",render:()=>(0,r.jsxs)(u.E,{as:"p",children:["This sentence contains ",(0,r.jsx)("strong",{children:"bold text"}),", ",(0,r.jsx)("em",{children:"italic text"}),", and ",(0,r.jsx)("code",{children:"inline code"})," — all styled automatically."]})},j={args:{as:"div",children:"This text is very long and will be clipped at the container edge."},argTypes:{as:{control:"select",options:["p","div"]}},render:e=>(0,r.jsx)("div",{style:{width:"200px"},children:(0,r.jsx)(u.E,{...e,as:"p"===e.as?"p":"div",truncate:!0})})},T={name:"Caption (sm + muted)",render:()=>(0,r.jsx)(u.E,{size:"sm",variant:"muted",children:"Updated 5 minutes ago"})},k={globals:{theme:"light"},decorators:[e=>(0,r.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,r.jsx)(e,{})})]},S={globals:{theme:"dark"},decorators:[e=>(0,r.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,r.jsx)(e,{})})]};function ReleaseNotifications(){let e=(0,t.useId)(),[a,s]=(0,t.useState)(!1);return(0,r.jsxs)(i.l,{labelledBy:`${e}-heading`,style:{maxWidth:"22rem",display:"grid",gap:"var(--ui-spacing-sm)",overflowWrap:"anywhere"},onSubmit:e=>{e.preventDefault(),s(!0)},onChange:()=>s(!1),children:[(0,r.jsx)(m.D,{id:`${e}-heading`,level:2,children:"Release notifications"}),(0,r.jsx)(u.E,{as:"p",children:"Receive an email when your team publishes a new version."}),(0,r.jsx)(u.E,{as:"p",size:"sm",variant:"muted",children:"You can change this preference at any time."}),(0,r.jsx)(c.J,{htmlFor:e,children:"Email address"}),(0,r.jsx)(p.k,{id:e,fullWidth:!0,type:"email",required:!0,placeholder:"you@example.com"}),(0,r.jsx)(l.$,{type:"submit",children:"Subscribe to release notifications"}),(0,r.jsx)("output",{children:a&&"Subscription saved for this preview."})]})}let _={globals:{textSpacing:"stress"},parameters:{controls:{disable:!0}},render:()=>(0,r.jsx)(ReleaseNotifications,{})};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Text styles in context',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleGrid>
      <Example title="Report notes">
        <Text as="p" size="lg" weight="semibold">
          Weekly shipping report
        </Text>
        <Text as="p" variant="muted" size="sm">
          Updated Monday at 09:00
        </Text>
        <Text as="p" variant="success">
          18 shipments arrived on time.
        </Text>
        <Text as="p" variant="danger">
          Two shipments need attention.
        </Text>
      </Example>
      <Example title="Truncated label">
        <div style={{ width: '12rem' }}>
          <Text as="p" truncate>
            {longOrderLabel}
          </Text>
        </div>
        <Disclosure trigger={() => 'Show full label'}>
          <Text as="p" size="sm">
            {longOrderLabel}
          </Text>
        </Disclosure>
      </Example>
    </ExampleGrid>
  ),
}`,...x.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'The quick brown fox jumps over the lazy dog.',
  },
}`,...h.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'All sizes',
  parameters: { controls: { disable: true } },
  render: () => (
    <FlexLayout direction="column" gap="sm">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Text key={size} as="p" size={size}>
          {size} — The quick brown fox jumps over the lazy dog.
        </Text>
      ))}
    </FlexLayout>
  ),
}`,...w.parameters?.docs?.source},description:{story:"The supporting, body and subheading sizes follow the active density.",...w.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'All weights',
  render: () => (
    <FlexLayout direction="column" gap="sm">
      {(['regular', 'medium', 'semibold', 'bold'] as const).map((weight) => (
        <Text key={weight} as="p" weight={weight}>
          {weight} — The quick brown fox jumps over the lazy dog.
        </Text>
      ))}
    </FlexLayout>
  ),
}`,...y.parameters?.docs?.source},description:{story:"Four weight variants.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'All variants',
  render: () => (
    <FlexLayout direction="column" gap="sm">
      {(['default', 'muted', 'danger', 'success'] as const).map((variant) => (
        <Text key={variant} as="p" variant={variant}>
          {variant} — The quick brown fox jumps over the lazy dog.
        </Text>
      ))}
    </FlexLayout>
  ),
}`,...b.parameters?.docs?.source},description:{story:"Color intent variants for different semantic contexts.",...b.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Element variants (span / p / div)',
  render: () => (
    <FlexLayout direction="column" gap="sm">
      <div>
        Before the <Text as="span">inline span</Text> and after it.
      </div>
      <Text as="p">Block paragraph — standalone prose content</Text>
      <Text as="div">Block div — generic block container</Text>
    </FlexLayout>
  ),
}`,...v.parameters?.docs?.source},description:{story:'The `as` prop controls which HTML element is rendered. All three produce\nthe same typography, with native inline or block flow and semantics.\n\nUse `as="p"` for standalone prose, `as="span"` for inline fragments.',...v.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Inline rich content (strong, em, code)',
  render: () => (
    <Text as="p">
      This sentence contains <strong>bold text</strong>, <em>italic text</em>, and <code>inline code</code> — all styled
      automatically.
    </Text>
  ),
}`,...f.parameters?.docs?.source},description:{story:"`<strong>`, `<em>`, and `<code>` inside a `Text` are automatically styled\nby the component's CSS module — no extra classes required.",...f.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    as: 'div',
    children: 'This text is very long and will be clipped at the container edge.',
  },
  argTypes: {
    as: { control: 'select', options: ['p', 'div'] },
  },
  render: (args) => (
    <div style={{ width: '200px' }}>
      <Text {...args} as={args.as === 'p' ? 'p' : 'div'} truncate />
    </div>
  ),
}`,...j.parameters?.docs?.source},description:{story:'`truncate` clips overflow with an ellipsis. Requires the container to have\na bounded width. The default host is a div; use as="p" for a paragraph.',...j.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Caption (sm + muted)',
  render: () => (
    <Text size="sm" variant="muted">
      Updated 5 minutes ago
    </Text>
  ),
}`,...T.parameters?.docs?.source},description:{story:"A common pattern for secondary metadata: small, muted text.",...T.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  globals: { textSpacing: 'stress' },
  parameters: { controls: { disable: true } },
  render: () => <ReleaseNotifications />,
}`,..._.parameters?.docs?.source},description:{story:"Open in Canvas and switch Density to check wrapping, field labels and action height.",..._.parameters?.docs?.description}}},s.d(a,{},{AllSizes:w,AllVariants:b,AllWeights:y,Caption:T,DarkMode:S,Default:h,ElementVariants:v,InlineRichContent:f,LightMode:k,Showcase:x,TextSpacing:_,Truncate:j,__namedExportsOrder:["Showcase","Default","AllSizes","AllWeights","AllVariants","ElementVariants","InlineRichContent","Truncate","Caption","LightMode","DarkMode","TextSpacing"]})},"../ui-base/src/components/BaseHeading/BaseHeading.tsx"(e,a,s){s.d(a,{g:()=>i});var r=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),o=s("../ui-base/src/utilities/forwardRef/index.ts");let n={1:"h1",2:"h2",3:"h3",4:"h4",5:"h5",6:"h6"},i=o.R(function BaseHeadingRender({ref:e,level:a=2,children:s,className:o,id:i,style:l,tabIndex:d,"aria-label":c,"aria-labelledby":m,"aria-describedby":p}){let u=n[a],g=t.A("reset-h2SzEECkHa",o);return(0,r.jsx)(u,{ref:e,id:i,className:g,style:l,tabIndex:d,"aria-label":c,"aria-labelledby":m,"aria-describedby":p,children:s})})},"./src/components/FlexLayout/FlexLayout.tsx"(e,a,s){s.d(a,{A:()=>l});var r=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),o=s("../ui-base/src/utilities/forwardRef/index.ts"),n=s("./src/components/FlexLayout/internal/layout.ts"),i={root:"root-voPzDou4dG",fullWidth:"fullWidth-i9yNiuqyVI","row-gap-none":"row-gap-none-sqpsaN943U",rowGapNone:"row-gap-none-sqpsaN943U","column-gap-none":"column-gap-none-HRmed2jZ_m",columnGapNone:"column-gap-none-HRmed2jZ_m","row-gap-5xs":"row-gap-5xs-Vj83v5zldc",rowGap5Xs:"row-gap-5xs-Vj83v5zldc","column-gap-5xs":"column-gap-5xs-T__4mu9DW0",columnGap5Xs:"column-gap-5xs-T__4mu9DW0","row-gap-4xs":"row-gap-4xs-YUaV4wNWVH",rowGap4Xs:"row-gap-4xs-YUaV4wNWVH","column-gap-4xs":"column-gap-4xs-vsfd3sMKkw",columnGap4Xs:"column-gap-4xs-vsfd3sMKkw","row-gap-3xs":"row-gap-3xs-uZvajOiX6Q",rowGap3Xs:"row-gap-3xs-uZvajOiX6Q","column-gap-3xs":"column-gap-3xs-wVnTfzp3qo",columnGap3Xs:"column-gap-3xs-wVnTfzp3qo","row-gap-2xs":"row-gap-2xs-K4IERvMOvc",rowGap2Xs:"row-gap-2xs-K4IERvMOvc","column-gap-2xs":"column-gap-2xs-o4IpnOeNdU",columnGap2Xs:"column-gap-2xs-o4IpnOeNdU","row-gap-xs":"row-gap-xs-uz7Ms8bxDo",rowGapXs:"row-gap-xs-uz7Ms8bxDo","column-gap-xs":"column-gap-xs-edQrL1zmgV",columnGapXs:"column-gap-xs-edQrL1zmgV","row-gap-sm":"row-gap-sm-CEagrpZIp6",rowGapSm:"row-gap-sm-CEagrpZIp6","column-gap-sm":"column-gap-sm-s7b1mK089w",columnGapSm:"column-gap-sm-s7b1mK089w","row-gap-md":"row-gap-md-Z7Y7Jm4cWo",rowGapMd:"row-gap-md-Z7Y7Jm4cWo","column-gap-md":"column-gap-md-qbCZocegb4",columnGapMd:"column-gap-md-qbCZocegb4","row-gap-lg":"row-gap-lg-IH99NBbaic",rowGapLg:"row-gap-lg-IH99NBbaic","column-gap-lg":"column-gap-lg-Z4A1PqEb05",columnGapLg:"column-gap-lg-Z4A1PqEb05","row-gap-xl":"row-gap-xl-X3DsR_6O8D",rowGapXl:"row-gap-xl-X3DsR_6O8D","column-gap-xl":"column-gap-xl-J0F1LWDJxa",columnGapXl:"column-gap-xl-J0F1LWDJxa","row-gap-2xl":"row-gap-2xl-GLraiV2495",rowGap2Xl:"row-gap-2xl-GLraiV2495","column-gap-2xl":"column-gap-2xl-KY2OUa48Wq",columnGap2Xl:"column-gap-2xl-KY2OUa48Wq","row-gap-3xl":"row-gap-3xl-oPeRvyS2i7",rowGap3Xl:"row-gap-3xl-oPeRvyS2i7","column-gap-3xl":"column-gap-3xl-xS7aHP_Xtq",columnGap3Xl:"column-gap-3xl-xS7aHP_Xtq","row-gap-4xl":"row-gap-4xl-iYkpKu8mww",rowGap4Xl:"row-gap-4xl-iYkpKu8mww","column-gap-4xl":"column-gap-4xl-B37cx4O01u",columnGap4Xl:"column-gap-4xl-B37cx4O01u","row-gap-5xl":"row-gap-5xl-Qh8dU5IE1I",rowGap5Xl:"row-gap-5xl-Qh8dU5IE1I","column-gap-5xl":"column-gap-5xl-tDrWlCWSDw",columnGap5Xl:"column-gap-5xl-tDrWlCWSDw","align-start":"align-start-XiDlhmpie8",alignStart:"align-start-XiDlhmpie8","align-center":"align-center-XsDQjgfxGi",alignCenter:"align-center-XsDQjgfxGi","align-end":"align-end-mIJYJpAImi",alignEnd:"align-end-mIJYJpAImi","align-stretch":"align-stretch-KKOmaplJA8",alignStretch:"align-stretch-KKOmaplJA8","align-baseline":"align-baseline-BgYO61HS7_",alignBaseline:"align-baseline-BgYO61HS7_","justify-start":"justify-start-V5hdoMAPKY",justifyStart:"justify-start-V5hdoMAPKY","justify-center":"justify-center-DZ7QvS_99z",justifyCenter:"justify-center-DZ7QvS_99z","justify-end":"justify-end-K9wdCu_4lo",justifyEnd:"justify-end-K9wdCu_4lo","justify-space-between":"justify-space-between-DCsIkaBLPA",justifySpaceBetween:"justify-space-between-DCsIkaBLPA","justify-space-around":"justify-space-around-OYkkD_Ak5a",justifySpaceAround:"justify-space-around-OYkkD_Ak5a","justify-space-evenly":"justify-space-evenly-pv_0P8_J4v",justifySpaceEvenly:"justify-space-evenly-pv_0P8_J4v",inline:"inline-JRaqdnI8Bc",column:"column-Jr1Fh_ERqZ",wrap:"wrap-xgSD2X5xru"};let l=o.R(function FlexLayoutRender({ref:e,direction:a="row",wrap:s,...o}){let l=t.A("column"===a&&i.column,s&&i.wrap);return(0,r.jsx)("div",{ref:e,...n.B(o,i,l)})})},"./src/components/Heading/Heading.tsx"(e,a,s){s.d(a,{D:()=>l});var r=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),o=s("../ui-base/src/utilities/forwardRef/index.ts"),n=s("../ui-base/src/components/BaseHeading/BaseHeading.tsx"),i={heading:"heading-WCiUiOFQYM",h1:"h1-yNgtE9S8T8",h2:"h2-_k4n31Pbjw",h3:"h3-uLW6Kpb0oX",h4:"h4-u9_8TW4hbw",h5:"h5-O0ed90Uhug",h6:"h6-Yv1Cz7VVZM",regular:"regular-V_BDm8WUx9",medium:"medium-lhQ2l1jp5Y",semibold:"semibold-rQ68y41W74",bold:"bold-V63dq3t8T0"};let l=o.R(function HeadingRender({ref:e,level:a=2,size:s,weight:o="semibold",className:l,...d}){let c=s??`h${a}`,m=t.A(i.heading,i[c],i[o],l);return(0,r.jsx)(n.g,{ref:e,level:a,className:m,...d})})},"./src/components/Text/Text.tsx"(e,a,s){s.d(a,{E:()=>l});var r=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),o=s("../ui-base/src/utilities/forwardRef/index.ts");let n=o.R(function BaseTextRender({ref:e,as:a="span",children:s,className:o,id:n,style:i,"aria-describedby":l}){let d={id:n,className:t.A("reset-EW04feKUyd",o),style:i,"aria-describedby":l};return"p"===a?(0,r.jsx)("p",{ref:e,...d,children:s}):"div"===a?(0,r.jsx)("div",{ref:e,...d,children:s}):(0,r.jsx)("span",{ref:e,...d,children:s})});var i={text:"text-IJoS2TZ8F2",sm:"sm-oN9NmWEgMN",md:"md-G4uR0TBUI3",lg:"lg-X2qkyi6ais",regular:"regular-TXz4s4NKCc",medium:"medium-CaBYIvFv_9",semibold:"semibold-uOjDx11GTA",bold:"bold-HDxxFF8Hkr",default:"default-JRuOVQfAXH",muted:"muted-I293y9XpUU",danger:"danger-hMH3au64FT",success:"success-nCYeNyadB9",truncate:"truncate-MgswPytmVI"};let l=o.R(function TextRender({ref:e,size:a="md",weight:s="regular",variant:o="default",truncate:l=!1,as:d,className:c,...m}){let p=t.A(i.text,i[a],i[s],i[o],l&&i.truncate,c);return(0,r.jsx)(n,{ref:e,as:d??(l?"div":"span"),className:p,...m})})},"./src/landmarks/Form/Form.tsx"(e,a,s){s.d(a,{l:()=>n});var r=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),o=s("../ui-base/src/landmarks/BaseLandmarks.tsx");let n=s("../ui-base/src/utilities/forwardRef/index.ts").R(function FormRender({ref:e,variant:a="default",className:s,...n}){let i=t.A("form-XsukJBMdQo","card"===a?"formCard-cWMCqD8GSB":"",s);return(0,r.jsx)(o.I,{ref:e,className:i,...n})})}}]);