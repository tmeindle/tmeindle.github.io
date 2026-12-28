/*! LICENSE: components-Breadcrumb-stories-Breadcrumb-stories.05e1a861.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["a"],{"./src/components/Breadcrumb/stories/Breadcrumb.stories.tsx"(e,a,s){s.r(a),s.d(a,{CssDirection:()=>S,DarkMode:()=>R,Default:()=>j,LightMode:()=>z,LongTrail:()=>v,NativeTabOrder:()=>k,Showcase:()=>h,SingleItem:()=>y,Sizes:()=>w,TokenOverrides:()=>_,__namedExportsOrder:()=>B,default:()=>b});var o=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=s("./src/components/FlexLayout/FlexLayout.tsx"),l=s("./stories/support/Examples.tsx"),i=s("./src/landmarks/Region/Region.tsx"),m=s("./src/components/Button/Button.tsx"),c=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),d={list:"list-ZLGhJkWj2I",item:"item-oxxPrGLDUo",separator:"separator-NBJYHdaOyt",link:"link-fc9attzsqo"},p=s("../ui-base/src/utilities/forwardRef/index.ts");function DefaultLink({href:e,children:a,className:s,"aria-current":t}){return(0,o.jsx)("a",{href:e,className:s,"aria-current":t,children:a})}let u=p.R(function BaseBreadcrumbRender({ref:e,items:a,"aria-label":s="Breadcrumb",separator:t=()=>"/",linkComponent:n=DefaultLink,className:l,itemClassName:i}){let m=a.findIndex(e=>!0===e.current);return(0,o.jsx)("nav",{ref:e,"aria-label":s,className:c.A(d.nav,l),children:(0,o.jsx)("ol",{className:d.list,children:a.map((e,s)=>{let l=s===a.length-1,p=m>=0?s===m:!1!==e.current&&l;return(0,o.jsxs)("li",{className:c.A(d.item,i),children:[(0,o.jsx)(n,{href:e.href,className:d.link,"aria-current":p?"page":void 0,children:e.label()}),!l&&(0,o.jsx)("span",{className:d.separator,"aria-hidden":"true",children:t()})]},e.name)})})})});var g={nav:"nav-wN8mRZ_oxE",item:"item-bI7RXwswEv",separatorIcon:"separatorIcon-FCXQOjNZFw",separatorArtwork:"separatorArtwork-MAfYfF5JN4","size-sm":"size-sm-SVIG5kuL1o",sizeSm:"size-sm-SVIG5kuL1o","size-md":"size-md-JryW2UAyzE",sizeMd:"size-md-JryW2UAyzE","size-lg":"size-lg-DatVkGdujg",sizeLg:"size-lg-DatVkGdujg"};function ChevronSeparator(){return(0,o.jsx)("span",{className:g.separatorIcon,children:(0,o.jsxs)("svg",{viewBox:"0 0 32 16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",className:g.separatorArtwork,children:[(0,o.jsx)("path",{d:"M6 4l4 4-4 4"}),(0,o.jsx)("path",{d:"M26 4l-4 4 4 4"})]})})}let x=p.R(function BreadcrumbRender({ref:e,size:a="md",className:s,separator:t=()=>(0,o.jsx)(ChevronSeparator,{}),...n}){let l=c.A(g.nav,g[`size-${a}`],s);return(0,o.jsx)(u,{...n,ref:e,separator:t,className:l,itemClassName:g.item})}),f=[{name:"home",label:()=>"Home",href:"/"},{name:"products",label:()=>"Products",href:"/products"},{name:"widgets",label:()=>"Widgets",href:"/products/widgets"}];var b={title:"Components/Breadcrumb",component:x,tags:["autodocs"],parameters:{docs:{description:{component:"Styled breadcrumb component with chevron separators and size variants. Wraps BaseBreadcrumb."}}},args:{items:f}};function NavigationTrails(){let e=(0,t.useId)(),a={name:"projects",label:()=>"Projects",href:`#${e}-projects`},s={name:"roadmap",label:()=>"Roadmap",href:`#${e}-roadmap`},n={name:"milestones",label:()=>"Milestones",href:`#${e}-milestones`},i={name:"settings",label:()=>"Settings",href:`#${e}-settings`};return(0,o.jsxs)(l.J,{children:[(0,o.jsxs)(l.R,{title:"Section home",children:[(0,o.jsx)(x,{"aria-label":"Roadmap trail",size:"sm",items:[a,s]}),(0,o.jsx)("p",{id:`${e}-projects`,tabIndex:-1,children:"Projects include the release roadmap and project settings."}),(0,o.jsx)("p",{id:`${e}-roadmap`,tabIndex:-1,children:"Roadmap for the next release."})]}),(0,o.jsxs)(l.R,{title:"Nested page",children:[(0,o.jsx)(x,{"aria-label":"Milestones trail",items:[a,s,n]}),(0,o.jsx)("p",{id:`${e}-milestones`,tabIndex:-1,children:"Milestones for design, testing and launch."})]}),(0,o.jsxs)(l.R,{title:"Page heading navigation",children:[(0,o.jsx)(x,{"aria-label":"Settings trail",size:"lg",items:[a,i]}),(0,o.jsx)("p",{id:`${e}-settings`,tabIndex:-1,children:"Project settings for access and notifications."})]})]})}let h={name:"Navigation trails",parameters:{controls:{disable:!0}},render:()=>(0,o.jsx)(NavigationTrails,{})},j={},w={render:()=>(0,o.jsx)(n.A,{direction:"column",gap:"md",children:["sm","md","lg"].map(e=>(0,o.jsxs)("div",{children:[(0,o.jsxs)("strong",{style:{fontSize:"0.75rem",marginBottom:4,display:"block"},children:["Size: ",e]}),(0,o.jsx)(x,{items:f,size:e})]},e))})},v={args:{items:[{name:"home",label:()=>"Home",href:"/"},{name:"cat",label:()=>"Electronics",href:"/electronics"},{name:"sub",label:()=>"Computers",href:"/electronics/computers"},{name:"type",label:()=>"Laptops",href:"/electronics/computers/laptops"},{name:"product",label:()=>'MacBook Pro 16"',href:"/electronics/computers/laptops/macbook-pro-16"}]}},y={args:{items:[{name:"home",label:()=>"Home",href:"/"}]}},_={render:e=>(0,o.jsx)(i.T,{variant:"flush",label:"Breadcrumb with custom theme tokens",style:{"--ui-breadcrumb-md-font-size":"var(--ui-font-size-md)","--ui-breadcrumb-md-separator-size":"var(--ui-size-sm)","--ui-breadcrumb-md-separator-margin":"0.625rem","--ui-breadcrumb-current-font-weight":"var(--ui-font-weight-action)"},children:(0,o.jsx)(x,{...e})})},k={args:{items:f.map(e=>({...e,current:"products"===e.name}))},render:e=>(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(m.$,{children:"Before trail"}),(0,o.jsx)(x,{...e}),(0,o.jsx)(m.$,{children:"After trail"})]})},S={render:e=>(0,o.jsx)("div",{dir:"ltr",style:{direction:"rtl"},children:(0,o.jsx)(x,{...e})})},z={globals:{theme:"light"},decorators:[e=>(0,o.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,o.jsx)(e,{})})]},R={globals:{theme:"dark"},decorators:[e=>(0,o.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,o.jsx)(e,{})})]},B=["Showcase","Default","Sizes","LongTrail","SingleItem","TokenOverrides","NativeTabOrder","CssDirection","LightMode","DarkMode"];h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Navigation trails',
  parameters: { controls: { disable: true } },
  render: () => <NavigationTrails />,
}`,...h.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:"{}",...j.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FlexLayout direction="column" gap="md">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <div key={size}>
          <strong style={{ fontSize: '0.75rem', marginBottom: 4, display: 'block' }}>Size: {size}</strong>
          <Breadcrumb items={sampleItems} size={size} />
        </div>
      ))}
    </FlexLayout>
  ),
}`,...w.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    items: [
      { name: 'home', label: () => 'Home', href: '/' },
      { name: 'cat', label: () => 'Electronics', href: '/electronics' },
      { name: 'sub', label: () => 'Computers', href: '/electronics/computers' },
      { name: 'type', label: () => 'Laptops', href: '/electronics/computers/laptops' },
      { name: 'product', label: () => 'MacBook Pro 16"', href: '/electronics/computers/laptops/macbook-pro-16' },
    ],
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{ name: 'home', label: () => 'Home', href: '/' }],
  },
}`,...y.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <Region
      variant="flush"
      label="Breadcrumb with custom theme tokens"
      style={{
        '--ui-breadcrumb-md-font-size': 'var(--ui-font-size-md)',
        '--ui-breadcrumb-md-separator-size': 'var(--ui-size-sm)',
        '--ui-breadcrumb-md-separator-margin': '0.625rem',
        '--ui-breadcrumb-current-font-weight': 'var(--ui-font-weight-action)',
      }}
    >
      <Breadcrumb {...args} />
    </Region>
  ),
}`,..._.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    items: sampleItems.map((item) => ({ ...item, current: item.name === 'products' })),
  },
  render: (args) => (
    <>
      <Button>Before trail</Button>
      <Breadcrumb {...args} />
      <Button>After trail</Button>
    </>
  ),
}`,...k.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div dir="ltr" style={{ direction: 'rtl' }}>
      <Breadcrumb {...args} />
    </div>
  ),
}`,...S.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,s,o="";if("string"==typeof e||"number"==typeof e)o+=e;else if("object"==typeof e)if(Array.isArray(e)){var t=e.length;for(a=0;a<t;a++)e[a]&&(s=r(e[a]))&&(o&&(o+=" "),o+=s)}else for(s in e)e[s]&&(o&&(o+=" "),o+=s);return o}a.A=function clsx(){for(var e,a,s=0,o="",t=arguments.length;s<t;s++)(e=arguments[s])&&(a=r(e))&&(o&&(o+=" "),o+=a);return o}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,s){var o=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),t=Symbol.for("react.element"),n=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,i=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,m={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,s){var o,n={},c=null,d=null;for(o in void 0!==s&&(c=""+s),void 0!==a.key&&(c=""+a.key),void 0!==a.ref&&(d=a.ref),a)l.call(a,o)&&!m.hasOwnProperty(o)&&(n[o]=a[o]);if(e&&e.defaultProps)for(o in a=e.defaultProps)void 0===n[o]&&(n[o]=a[o]);return{$$typeof:t,type:e,key:c,ref:d,props:n,_owner:i.current}}a.Fragment=n,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,s){e.exports=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"./src/components/FlexLayout/FlexLayout.tsx"(e,a,s){s.d(a,{A:()=>m});var o=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),n=s("../ui-base/src/utilities/forwardRef/index.ts"),l=s("./src/components/FlexLayout/internal/layout.ts"),i={root:"root-voPzDou4dG",fullWidth:"fullWidth-i9yNiuqyVI","row-gap-none":"row-gap-none-sqpsaN943U",rowGapNone:"row-gap-none-sqpsaN943U","column-gap-none":"column-gap-none-HRmed2jZ_m",columnGapNone:"column-gap-none-HRmed2jZ_m","row-gap-5xs":"row-gap-5xs-Vj83v5zldc",rowGap5Xs:"row-gap-5xs-Vj83v5zldc","column-gap-5xs":"column-gap-5xs-T__4mu9DW0",columnGap5Xs:"column-gap-5xs-T__4mu9DW0","row-gap-4xs":"row-gap-4xs-YUaV4wNWVH",rowGap4Xs:"row-gap-4xs-YUaV4wNWVH","column-gap-4xs":"column-gap-4xs-vsfd3sMKkw",columnGap4Xs:"column-gap-4xs-vsfd3sMKkw","row-gap-3xs":"row-gap-3xs-uZvajOiX6Q",rowGap3Xs:"row-gap-3xs-uZvajOiX6Q","column-gap-3xs":"column-gap-3xs-wVnTfzp3qo",columnGap3Xs:"column-gap-3xs-wVnTfzp3qo","row-gap-2xs":"row-gap-2xs-K4IERvMOvc",rowGap2Xs:"row-gap-2xs-K4IERvMOvc","column-gap-2xs":"column-gap-2xs-o4IpnOeNdU",columnGap2Xs:"column-gap-2xs-o4IpnOeNdU","row-gap-xs":"row-gap-xs-uz7Ms8bxDo",rowGapXs:"row-gap-xs-uz7Ms8bxDo","column-gap-xs":"column-gap-xs-edQrL1zmgV",columnGapXs:"column-gap-xs-edQrL1zmgV","row-gap-sm":"row-gap-sm-CEagrpZIp6",rowGapSm:"row-gap-sm-CEagrpZIp6","column-gap-sm":"column-gap-sm-s7b1mK089w",columnGapSm:"column-gap-sm-s7b1mK089w","row-gap-md":"row-gap-md-Z7Y7Jm4cWo",rowGapMd:"row-gap-md-Z7Y7Jm4cWo","column-gap-md":"column-gap-md-qbCZocegb4",columnGapMd:"column-gap-md-qbCZocegb4","row-gap-lg":"row-gap-lg-IH99NBbaic",rowGapLg:"row-gap-lg-IH99NBbaic","column-gap-lg":"column-gap-lg-Z4A1PqEb05",columnGapLg:"column-gap-lg-Z4A1PqEb05","row-gap-xl":"row-gap-xl-X3DsR_6O8D",rowGapXl:"row-gap-xl-X3DsR_6O8D","column-gap-xl":"column-gap-xl-J0F1LWDJxa",columnGapXl:"column-gap-xl-J0F1LWDJxa","row-gap-2xl":"row-gap-2xl-GLraiV2495",rowGap2Xl:"row-gap-2xl-GLraiV2495","column-gap-2xl":"column-gap-2xl-KY2OUa48Wq",columnGap2Xl:"column-gap-2xl-KY2OUa48Wq","row-gap-3xl":"row-gap-3xl-oPeRvyS2i7",rowGap3Xl:"row-gap-3xl-oPeRvyS2i7","column-gap-3xl":"column-gap-3xl-xS7aHP_Xtq",columnGap3Xl:"column-gap-3xl-xS7aHP_Xtq","row-gap-4xl":"row-gap-4xl-iYkpKu8mww",rowGap4Xl:"row-gap-4xl-iYkpKu8mww","column-gap-4xl":"column-gap-4xl-B37cx4O01u",columnGap4Xl:"column-gap-4xl-B37cx4O01u","row-gap-5xl":"row-gap-5xl-Qh8dU5IE1I",rowGap5Xl:"row-gap-5xl-Qh8dU5IE1I","column-gap-5xl":"column-gap-5xl-tDrWlCWSDw",columnGap5Xl:"column-gap-5xl-tDrWlCWSDw","align-start":"align-start-XiDlhmpie8",alignStart:"align-start-XiDlhmpie8","align-center":"align-center-XsDQjgfxGi",alignCenter:"align-center-XsDQjgfxGi","align-end":"align-end-mIJYJpAImi",alignEnd:"align-end-mIJYJpAImi","align-stretch":"align-stretch-KKOmaplJA8",alignStretch:"align-stretch-KKOmaplJA8","align-baseline":"align-baseline-BgYO61HS7_",alignBaseline:"align-baseline-BgYO61HS7_","justify-start":"justify-start-V5hdoMAPKY",justifyStart:"justify-start-V5hdoMAPKY","justify-center":"justify-center-DZ7QvS_99z",justifyCenter:"justify-center-DZ7QvS_99z","justify-end":"justify-end-K9wdCu_4lo",justifyEnd:"justify-end-K9wdCu_4lo","justify-space-between":"justify-space-between-DCsIkaBLPA",justifySpaceBetween:"justify-space-between-DCsIkaBLPA","justify-space-around":"justify-space-around-OYkkD_Ak5a",justifySpaceAround:"justify-space-around-OYkkD_Ak5a","justify-space-evenly":"justify-space-evenly-pv_0P8_J4v",justifySpaceEvenly:"justify-space-evenly-pv_0P8_J4v",inline:"inline-JRaqdnI8Bc",column:"column-Jr1Fh_ERqZ",wrap:"wrap-xgSD2X5xru"};let m=n.R(function FlexLayoutRender({ref:e,direction:a="row",wrap:s,...n}){let m=t.A("column"===a&&i.column,s&&i.wrap);return(0,o.jsx)("div",{ref:e,...l.B(n,i,m)})})},"./src/landmarks/Region/Region.tsx"(e,a,s){s.d(a,{T:()=>l});var o=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),n=s("../ui-base/src/landmarks/BaseLandmarks.tsx");let l=s("../ui-base/src/utilities/forwardRef/index.ts").R(function RegionRender({ref:e,variant:a="card",className:s,...l}){let i=t.A("region-aQPKGf6fEe","flush"===a&&"regionFlush-IR1L5Y8l2E",s);return(0,o.jsx)(n.V,{ref:e,className:i,...l})})}}]);