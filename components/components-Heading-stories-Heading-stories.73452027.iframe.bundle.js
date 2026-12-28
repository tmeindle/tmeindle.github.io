/*! LICENSE: components-Heading-stories-Heading-stories.73452027.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["er"],{"./src/components/Heading/stories/Heading.stories.tsx"(e,a,s){s.r(a);var o=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),n=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),l=s("./src/components/FlexLayout/FlexLayout.tsx"),i=s("./src/components/GridLayout/GridLayout.tsx"),t=s("./stories/support/Examples.tsx"),d=s("./src/components/Button/Button.tsx"),c=s("./src/components/Heading/Heading.tsx");a.default={title:"Components/Heading",component:c.D,tags:["autodocs"],argTypes:{level:{control:"select",options:[1,2,3,4,5,6],description:"Semantic heading level — controls the rendered h1–h6 element.",table:{defaultValue:{summary:"2"}}},size:{control:"select",options:["h1","h2","h3","h4","h5","h6"],description:"Visual typographic size, independent from semantic level. Defaults to match level.",table:{defaultValue:{summary:"matches level"}}},weight:{control:"select",options:["regular","medium","semibold","bold"],description:"Font-weight variant.",table:{defaultValue:{summary:"semibold"}}},children:{control:"text",description:"Heading content."}},args:{children:"Page title",level:2},decorators:[e=>(0,o.jsx)("div",{style:{padding:"2rem",background:"var(--ui-color-background)",color:"var(--ui-color-text-primary)"},children:(0,o.jsx)(e,{})})]};let m={name:"Heading hierarchy",parameters:{controls:{disable:!0}},render:()=>(0,o.jsxs)(t.J,{children:[(0,o.jsx)(t.R,{title:"Page structure",children:(0,o.jsxs)("article",{children:[(0,o.jsx)(c.D,{level:2,size:"h1",children:"Shipping report"}),(0,o.jsx)(c.D,{level:3,size:"h3",children:"Delivery performance"}),(0,o.jsx)("p",{children:"98% of orders arrived on time this week."}),(0,o.jsx)(c.D,{level:4,size:"h5",children:"Late shipments"}),(0,o.jsx)("p",{children:"Two orders are awaiting a carrier update."})]})}),(0,o.jsxs)(t.R,{title:"Visual weight",children:[(0,o.jsx)(c.D,{level:4,size:"h4",weight:"regular",children:"Regular"}),(0,o.jsx)(c.D,{level:4,size:"h4",weight:"medium",children:"Medium"}),(0,o.jsx)(c.D,{level:4,size:"h4",weight:"semibold",children:"Semibold"}),(0,o.jsx)(c.D,{level:4,size:"h4",weight:"bold",children:"Bold"})]})]})},p={args:{level:2,children:"Section title"}},u={name:"All sizes (h1–h6)",render:()=>(0,o.jsx)(l.A,{direction:"column",gap:"sm",children:["h1","h2","h3","h4","h5","h6"].map(e=>(0,o.jsxs)(c.D,{level:2,size:e,children:["Heading size ",e]},e))})},g={name:"All weights",render:()=>(0,o.jsx)(l.A,{direction:"column",gap:"sm",children:["regular","medium","semibold","bold"].map(e=>(0,o.jsxs)(c.D,{level:2,weight:e,children:["Heading — ",e]},e))})},h={name:"Semantic h3, visual h1 size",args:{level:3,size:"h1",children:"Hero tagline"}};function HeadingFocusExample(e){let[a,s]=(0,n.useState)(!1),l=(0,n.useRef)(null);return(0,o.jsxs)(i.J,{gap:"md",children:[(0,o.jsx)(d.$,{onPress:()=>l.current?.focus(),children:"Focus main content"}),(0,o.jsx)(c.D,{...e,ref:l,tabIndex:-1}),(0,o.jsx)(d.$,{onPress:()=>s(!0),children:"Continue after heading"}),(0,o.jsx)("output",{children:a&&"You reached the end of the example."})]})}let x={name:"Programmatic focus target",args:{level:1,children:"Main content",id:"main-heading"},argTypes:{tabIndex:{control:!1}},render:e=>(0,o.jsx)(HeadingFocusExample,{...e})},w={name:"Landmark label via aria-labelledby",render:()=>(0,o.jsxs)("section",{"aria-labelledby":"products-heading",children:[(0,o.jsx)(c.D,{level:2,id:"products-heading",children:"Products"}),(0,o.jsx)("p",{children:"Landmark region labelled by the heading above."})]})},b={globals:{theme:"light"},decorators:[e=>(0,o.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,o.jsx)(e,{})})]},y={globals:{theme:"dark"},decorators:[e=>(0,o.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,o.jsx)(e,{})})]};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Heading hierarchy',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleGrid>
      <Example title="Page structure">
        <article>
          <Heading level={2} size="h1">
            Shipping report
          </Heading>
          <Heading level={3} size="h3">
            Delivery performance
          </Heading>
          <p>98% of orders arrived on time this week.</p>
          <Heading level={4} size="h5">
            Late shipments
          </Heading>
          <p>Two orders are awaiting a carrier update.</p>
        </article>
      </Example>
      <Example title="Visual weight">
        <Heading level={4} size="h4" weight="regular">
          Regular
        </Heading>
        <Heading level={4} size="h4" weight="medium">
          Medium
        </Heading>
        <Heading level={4} size="h4" weight="semibold">
          Semibold
        </Heading>
        <Heading level={4} size="h4" weight="bold">
          Bold
        </Heading>
      </Example>
    </ExampleGrid>
  ),
}`,...m.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    level: 2,
    children: 'Section title',
  },
}`,...p.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'All sizes (h1–h6)',
  render: () => (
    <FlexLayout direction="column" gap="sm">
      {(['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const).map((size) => (
        <Heading key={size} level={2} size={size}>
          Heading size {size}
        </Heading>
      ))}
    </FlexLayout>
  ),
}`,...u.parameters?.docs?.source},description:{story:"All six visual size variants rendered with the same semantic level.\nUse `size` when design calls for a typographic scale that differs from\nthe semantic heading level.",...u.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'All weights',
  render: () => (
    <FlexLayout direction="column" gap="sm">
      {(['regular', 'medium', 'semibold', 'bold'] as const).map((weight) => (
        <Heading key={weight} level={2} weight={weight}>
          Heading — {weight}
        </Heading>
      ))}
    </FlexLayout>
  ),
}`,...g.parameters?.docs?.source},description:{story:"All four weight variants.",...g.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Semantic h3, visual h1 size',
  args: {
    level: 3,
    size: 'h1',
    children: 'Hero tagline',
  },
}`,...h.parameters?.docs?.source},description:{story:"The semantic level and visual size can be set independently.\nHere the heading is semantically an `<h3>` but appears at `h1` visual scale.\nThis is useful in layouts where the design requires a large typographic\ntreatment but the document outline must not skip from h1 to h3.",...h.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Programmatic focus target',
  args: {
    level: 1,
    children: 'Main content',
    id: 'main-heading',
  },
  argTypes: { tabIndex: { control: false } },
  render: (args) => <HeadingFocusExample {...args} />,
}`,...x.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Landmark label via aria-labelledby',
  render: () => (
    <section aria-labelledby="products-heading">
      <Heading level={2} id="products-heading">
        Products
      </Heading>
      <p>Landmark region labelled by the heading above.</p>
    </section>
  ),
}`,...w.parameters?.docs?.source},description:{story:"A landmark region can use `aria-labelledby` to reference this heading's `id`,\ngiving the region an accessible name without repeating text.",...w.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}},s.d(a,{},{AllSizes:u,AllWeights:g,DarkMode:y,DecoupledLevelAndSize:h,Default:p,LandmarkLabel:w,LightMode:b,Showcase:m,SkipLinkTarget:x,__namedExportsOrder:["Showcase","Default","AllSizes","AllWeights","DecoupledLevelAndSize","SkipLinkTarget","LandmarkLabel","LightMode","DarkMode"]})},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,s,o="";if("string"==typeof e||"number"==typeof e)o+=e;else if("object"==typeof e)if(Array.isArray(e)){var n=e.length;for(a=0;a<n;a++)e[a]&&(s=r(e[a]))&&(o&&(o+=" "),o+=s)}else for(s in e)e[s]&&(o&&(o+=" "),o+=s);return o}a.A=function clsx(){for(var e,a,s=0,o="",n=arguments.length;s<n;s++)(e=arguments[s])&&(a=r(e))&&(o&&(o+=" "),o+=a);return o}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,s){var o=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=Symbol.for("react.element"),l=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,t=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,d={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,s){var o,l={},c=null,m=null;for(o in void 0!==s&&(c=""+s),void 0!==a.key&&(c=""+a.key),void 0!==a.ref&&(m=a.ref),a)i.call(a,o)&&!d.hasOwnProperty(o)&&(l[o]=a[o]);if(e&&e.defaultProps)for(o in a=e.defaultProps)void 0===l[o]&&(l[o]=a[o]);return{$$typeof:n,type:e,key:c,ref:m,props:l,_owner:t.current}}a.Fragment=l,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,s){e.exports=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/components/BaseHeading/BaseHeading.tsx"(e,a,s){s.d(a,{g:()=>t});var o=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),n=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),l=s("../ui-base/src/utilities/forwardRef/index.ts");let i={1:"h1",2:"h2",3:"h3",4:"h4",5:"h5",6:"h6"},t=l.R(function BaseHeadingRender({ref:e,level:a=2,children:s,className:l,id:t,style:d,tabIndex:c,"aria-label":m,"aria-labelledby":p,"aria-describedby":u}){let g=i[a],h=n.A("reset-h2SzEECkHa",l);return(0,o.jsx)(g,{ref:e,id:t,className:h,style:d,tabIndex:c,"aria-label":m,"aria-labelledby":p,"aria-describedby":u,children:s})})},"./src/components/FlexLayout/FlexLayout.tsx"(e,a,s){s.d(a,{A:()=>d});var o=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),n=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),l=s("../ui-base/src/utilities/forwardRef/index.ts"),i=s("./src/components/FlexLayout/internal/layout.ts"),t={root:"root-voPzDou4dG",fullWidth:"fullWidth-i9yNiuqyVI","row-gap-none":"row-gap-none-sqpsaN943U",rowGapNone:"row-gap-none-sqpsaN943U","column-gap-none":"column-gap-none-HRmed2jZ_m",columnGapNone:"column-gap-none-HRmed2jZ_m","row-gap-5xs":"row-gap-5xs-Vj83v5zldc",rowGap5Xs:"row-gap-5xs-Vj83v5zldc","column-gap-5xs":"column-gap-5xs-T__4mu9DW0",columnGap5Xs:"column-gap-5xs-T__4mu9DW0","row-gap-4xs":"row-gap-4xs-YUaV4wNWVH",rowGap4Xs:"row-gap-4xs-YUaV4wNWVH","column-gap-4xs":"column-gap-4xs-vsfd3sMKkw",columnGap4Xs:"column-gap-4xs-vsfd3sMKkw","row-gap-3xs":"row-gap-3xs-uZvajOiX6Q",rowGap3Xs:"row-gap-3xs-uZvajOiX6Q","column-gap-3xs":"column-gap-3xs-wVnTfzp3qo",columnGap3Xs:"column-gap-3xs-wVnTfzp3qo","row-gap-2xs":"row-gap-2xs-K4IERvMOvc",rowGap2Xs:"row-gap-2xs-K4IERvMOvc","column-gap-2xs":"column-gap-2xs-o4IpnOeNdU",columnGap2Xs:"column-gap-2xs-o4IpnOeNdU","row-gap-xs":"row-gap-xs-uz7Ms8bxDo",rowGapXs:"row-gap-xs-uz7Ms8bxDo","column-gap-xs":"column-gap-xs-edQrL1zmgV",columnGapXs:"column-gap-xs-edQrL1zmgV","row-gap-sm":"row-gap-sm-CEagrpZIp6",rowGapSm:"row-gap-sm-CEagrpZIp6","column-gap-sm":"column-gap-sm-s7b1mK089w",columnGapSm:"column-gap-sm-s7b1mK089w","row-gap-md":"row-gap-md-Z7Y7Jm4cWo",rowGapMd:"row-gap-md-Z7Y7Jm4cWo","column-gap-md":"column-gap-md-qbCZocegb4",columnGapMd:"column-gap-md-qbCZocegb4","row-gap-lg":"row-gap-lg-IH99NBbaic",rowGapLg:"row-gap-lg-IH99NBbaic","column-gap-lg":"column-gap-lg-Z4A1PqEb05",columnGapLg:"column-gap-lg-Z4A1PqEb05","row-gap-xl":"row-gap-xl-X3DsR_6O8D",rowGapXl:"row-gap-xl-X3DsR_6O8D","column-gap-xl":"column-gap-xl-J0F1LWDJxa",columnGapXl:"column-gap-xl-J0F1LWDJxa","row-gap-2xl":"row-gap-2xl-GLraiV2495",rowGap2Xl:"row-gap-2xl-GLraiV2495","column-gap-2xl":"column-gap-2xl-KY2OUa48Wq",columnGap2Xl:"column-gap-2xl-KY2OUa48Wq","row-gap-3xl":"row-gap-3xl-oPeRvyS2i7",rowGap3Xl:"row-gap-3xl-oPeRvyS2i7","column-gap-3xl":"column-gap-3xl-xS7aHP_Xtq",columnGap3Xl:"column-gap-3xl-xS7aHP_Xtq","row-gap-4xl":"row-gap-4xl-iYkpKu8mww",rowGap4Xl:"row-gap-4xl-iYkpKu8mww","column-gap-4xl":"column-gap-4xl-B37cx4O01u",columnGap4Xl:"column-gap-4xl-B37cx4O01u","row-gap-5xl":"row-gap-5xl-Qh8dU5IE1I",rowGap5Xl:"row-gap-5xl-Qh8dU5IE1I","column-gap-5xl":"column-gap-5xl-tDrWlCWSDw",columnGap5Xl:"column-gap-5xl-tDrWlCWSDw","align-start":"align-start-XiDlhmpie8",alignStart:"align-start-XiDlhmpie8","align-center":"align-center-XsDQjgfxGi",alignCenter:"align-center-XsDQjgfxGi","align-end":"align-end-mIJYJpAImi",alignEnd:"align-end-mIJYJpAImi","align-stretch":"align-stretch-KKOmaplJA8",alignStretch:"align-stretch-KKOmaplJA8","align-baseline":"align-baseline-BgYO61HS7_",alignBaseline:"align-baseline-BgYO61HS7_","justify-start":"justify-start-V5hdoMAPKY",justifyStart:"justify-start-V5hdoMAPKY","justify-center":"justify-center-DZ7QvS_99z",justifyCenter:"justify-center-DZ7QvS_99z","justify-end":"justify-end-K9wdCu_4lo",justifyEnd:"justify-end-K9wdCu_4lo","justify-space-between":"justify-space-between-DCsIkaBLPA",justifySpaceBetween:"justify-space-between-DCsIkaBLPA","justify-space-around":"justify-space-around-OYkkD_Ak5a",justifySpaceAround:"justify-space-around-OYkkD_Ak5a","justify-space-evenly":"justify-space-evenly-pv_0P8_J4v",justifySpaceEvenly:"justify-space-evenly-pv_0P8_J4v",inline:"inline-JRaqdnI8Bc",column:"column-Jr1Fh_ERqZ",wrap:"wrap-xgSD2X5xru"};let d=l.R(function FlexLayoutRender({ref:e,direction:a="row",wrap:s,...l}){let d=n.A("column"===a&&t.column,s&&t.wrap);return(0,o.jsx)("div",{ref:e,...i.B(l,t,d)})})},"./src/components/Heading/Heading.tsx"(e,a,s){s.d(a,{D:()=>d});var o=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),n=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),l=s("../ui-base/src/utilities/forwardRef/index.ts"),i=s("../ui-base/src/components/BaseHeading/BaseHeading.tsx"),t={heading:"heading-WCiUiOFQYM",h1:"h1-yNgtE9S8T8",h2:"h2-_k4n31Pbjw",h3:"h3-uLW6Kpb0oX",h4:"h4-u9_8TW4hbw",h5:"h5-O0ed90Uhug",h6:"h6-Yv1Cz7VVZM",regular:"regular-V_BDm8WUx9",medium:"medium-lhQ2l1jp5Y",semibold:"semibold-rQ68y41W74",bold:"bold-V63dq3t8T0"};let d=l.R(function HeadingRender({ref:e,level:a=2,size:s,weight:l="semibold",className:d,...c}){let m=s??`h${a}`,p=n.A(t.heading,t[m],t[l],d);return(0,o.jsx)(i.g,{ref:e,level:a,className:p,...c})})}}]);