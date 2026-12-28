"use strict";(globalThis.rspackChunkui_components||=[]).push([["il"],{"./src/components/Popup/stories/Popup.stories.tsx"(e,a,o){o.r(a);var r=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),t=o("./stories/support/Examples.tsx"),n=o("./src/components/Button/Button.tsx"),l=o("./src/components/FlexLayout/FlexLayout.tsx"),p=o("./src/components/Popup/Popup.tsx"),i=o("./src/components/Tooltip/Tooltip.tsx");function PopupDemo({children:e,label:a="Open popup",onDismiss:o,...t}){let l=(0,s.useRef)(null),i=(0,s.useRef)(null),[c,m]=(0,s.useState)(null),[d,u]=(0,s.useState)(!1),g=(0,s.useId)(),h=t.id??g;return(0,r.jsx)("div",{style:{minHeight:"9rem",display:"grid",placeItems:"center"},children:(0,r.jsxs)("div",{ref:m,children:[(0,r.jsx)(n.$,{type:"button",ref:l,"aria-haspopup":"dialog","aria-expanded":d,"aria-controls":d?h:void 0,onClick:()=>u(e=>!e),children:a}),(0,r.jsxs)(p.z,{"aria-label":"Popup information",...t,anchorRef:l,focusBoundaryRef:l,portalTarget:c??void 0,onPositioned:()=>{l.current?.matches(":focus")&&i.current?.focus()},open:d,onOpenChange:(e,a)=>{u(e),o?.(a)},id:h,children:[e,(0,r.jsx)("div",{style:{marginTop:"0.75rem"},children:(0,r.jsx)(n.$,{ref:i,type:"button",size:"sm",onPress:()=>u(!1),children:"Close"})})]})]})})}a.default={title:"Components/Popup",component:p.z,tags:["autodocs"],parameters:{controls:{include:["placement","variant","showArrow","animated","animationDuration","offset"]}},argTypes:{placement:{control:"select",options:["top","top-start","top-end","bottom","bottom-start","bottom-end","left","right"],description:"Preferred popup placement relative to the anchor",table:{defaultValue:{summary:"bottom"}}},variant:{control:"select",options:["default","dark","light"],description:"Visual style variant",table:{defaultValue:{summary:"default"}}},showArrow:{control:"boolean",description:"Show a directional arrow pointing toward the anchor",table:{defaultValue:{summary:"true"}}},animated:{control:"boolean",description:"Animate in with a fade + scale transition",table:{defaultValue:{summary:"true"}}},animationDuration:{control:"number",description:"Open animation duration in ms",table:{defaultValue:{summary:"140"}}},offset:{control:"number",description:"Distance from anchor in pixels",table:{defaultValue:{summary:"8"}}}}};let c={name:"Variants and placements",parameters:{controls:{disable:!0}},render:()=>(0,r.jsxs)(t.J,{children:[["default","dark","light"].map(e=>(0,r.jsx)(t.R,{title:t.h(e),children:(0,r.jsx)(PopupDemo,{variant:e,placement:"bottom",showArrow:!0,label:"Shipping details",children:"Orders placed before noon ship the same business day."})},e)),(0,r.jsx)(t.R,{title:"Above the trigger",children:(0,r.jsx)(PopupDemo,{placement:"top",showArrow:!1,label:"Shipping details",children:"Tracking becomes available after the carrier collects the package."})})]})},m={args:{children:"This is a popup card with some content inside."},render:e=>(0,r.jsx)(PopupDemo,{...e})};function DismissalDemo(){let[e,a]=(0,s.useState)();return(0,r.jsxs)(l.A,{direction:"column",gap:"sm",align:"start",children:[(0,r.jsxs)(l.A,{gap:"lg",align:"center",children:[(0,r.jsx)(PopupDemo,{label:"Show delivery details","aria-label":"Delivery details",onDismiss:a,children:"Standard delivery takes three days."}),(0,r.jsx)(n.$,{variant:"outline",type:"button",children:"Other action"})]}),(0,r.jsx)("output",{children:e?`Last dismissal was ${e}`:"Open the popup, then press Escape, Tab or click outside."})]})}let d={parameters:{controls:{disable:!0}},render:()=>(0,r.jsx)(DismissalDemo,{})},u={args:{variant:"dark",children:"This is a popup card with some content inside."},render:e=>(0,r.jsx)(PopupDemo,{...e,label:"Dark popup"})},g={args:{variant:"light",children:"This is a popup card with some content inside."},render:e=>(0,r.jsx)(PopupDemo,{...e,label:"Light popup"})},h={args:{showArrow:!1,children:"This is a popup card with some content inside."},render:e=>(0,r.jsx)(PopupDemo,{...e,label:"No arrow"})},x={name:"Placement: Top",args:{placement:"top",children:"This is a popup card with some content inside."},render:e=>(0,r.jsx)(PopupDemo,{...e,label:"Open (top)"})},w={name:"Placement: Right",args:{placement:"right",children:"This is a popup card with some content inside."},render:e=>(0,r.jsx)(PopupDemo,{...e,label:"Open (right)"})},f={name:"With Header & Footer",render:e=>(0,r.jsx)(PopupDemo,{...e,label:"Open (header + footer)","aria-label":"Popup Title",header:()=>(0,r.jsx)("strong",{style:{fontSize:13,display:"block",marginBottom:4},children:"Popup Title"}),footer:()=>(0,r.jsx)("div",{style:{marginTop:8,fontSize:12},children:"Helpful footer note"}),children:"Main content area goes here."})},b={name:"As Tooltip",parameters:{controls:{disable:!0}},render:()=>(0,r.jsx)(PopupTooltipDemo,{})},y={...m,globals:{theme:"light"},decorators:[e=>(0,r.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,r.jsx)(e,{})})]},j={...m,globals:{theme:"dark"},decorators:[e=>(0,r.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,r.jsx)(e,{})})]};function PopupTooltipDemo(){let e=(0,s.useRef)(null);return(0,r.jsxs)("div",{style:{padding:"80px",display:"flex",justifyContent:"center"},children:[(0,r.jsx)(n.$,{type:"button",ref:e,children:"Hover or focus me"}),(0,r.jsx)(i.m,{anchorRef:e,placement:"top",variant:"dark",children:"Helpful tooltip text"})]})}c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Variants and placements',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleGrid>
      {(['default', 'dark', 'light'] as const).map((variant) => (
        <Example key={variant} title={exampleLabel(variant)}>
          <PopupDemo variant={variant} placement="bottom" showArrow label="Shipping details">
            Orders placed before noon ship the same business day.
          </PopupDemo>
        </Example>
      ))}
      <Example title="Above the trigger">
        <PopupDemo placement="top" showArrow={false} label="Shipping details">
          Tracking becomes available after the carrier collects the package.
        </PopupDemo>
      </Example>
    </ExampleGrid>
  ),
}`,...c.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { children: 'This is a popup card with some content inside.' },
  render: (args) => <PopupDemo {...args} />,
}`,...m.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => <DismissalDemo />,
}`,...d.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: { variant: 'dark', children: 'This is a popup card with some content inside.' },
  render: (args) => <PopupDemo {...args} label="Dark popup" />,
}`,...u.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: { variant: 'light', children: 'This is a popup card with some content inside.' },
  render: (args) => <PopupDemo {...args} label="Light popup" />,
}`,...g.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: { showArrow: false, children: 'This is a popup card with some content inside.' },
  render: (args) => <PopupDemo {...args} label="No arrow" />,
}`,...h.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Placement: Top',
  args: { placement: 'top', children: 'This is a popup card with some content inside.' },
  render: (args) => <PopupDemo {...args} label="Open (top)" />,
}`,...x.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Placement: Right',
  args: { placement: 'right', children: 'This is a popup card with some content inside.' },
  render: (args) => <PopupDemo {...args} label="Open (right)" />,
}`,...w.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'With Header & Footer',
  render: (args) => (
    <PopupDemo
      {...args}
      label="Open (header + footer)"
      aria-label="Popup Title"
      header={() => <strong style={{ fontSize: 13, display: 'block', marginBottom: 4 }}>Popup Title</strong>}
      footer={() => <div style={{ marginTop: 8, fontSize: 12 }}>Helpful footer note</div>}
    >
      Main content area goes here.
    </PopupDemo>
  ),
}`,...f.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'As Tooltip',
  parameters: { controls: { disable: true } },
  render: () => <PopupTooltipDemo />,
}`,...b.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  ...Default,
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
}`,...y.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  ...Default,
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
}`,...j.parameters?.docs?.source}}},o.d(a,{},{Dark:u,DarkMode:j,Default:m,DismissalReasons:d,Light:g,LightMode:y,NoArrow:h,PlacementRight:w,PlacementTop:x,Showcase:c,Tooltip:b,WithHeaderFooter:f,__namedExportsOrder:["Showcase","Default","DismissalReasons","Dark","Light","NoArrow","PlacementTop","PlacementRight","WithHeaderFooter","Tooltip","LightMode","DarkMode"]})},"./src/components/FlexLayout/FlexLayout.tsx"(e,a,o){o.d(a,{A:()=>p});var r=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=o("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),t=o("../ui-base/src/utilities/forwardRef/index.ts"),n=o("./src/components/FlexLayout/internal/layout.ts"),l={root:"root-voPzDou4dG",fullWidth:"fullWidth-i9yNiuqyVI","row-gap-none":"row-gap-none-sqpsaN943U",rowGapNone:"row-gap-none-sqpsaN943U","column-gap-none":"column-gap-none-HRmed2jZ_m",columnGapNone:"column-gap-none-HRmed2jZ_m","row-gap-5xs":"row-gap-5xs-Vj83v5zldc",rowGap5Xs:"row-gap-5xs-Vj83v5zldc","column-gap-5xs":"column-gap-5xs-T__4mu9DW0",columnGap5Xs:"column-gap-5xs-T__4mu9DW0","row-gap-4xs":"row-gap-4xs-YUaV4wNWVH",rowGap4Xs:"row-gap-4xs-YUaV4wNWVH","column-gap-4xs":"column-gap-4xs-vsfd3sMKkw",columnGap4Xs:"column-gap-4xs-vsfd3sMKkw","row-gap-3xs":"row-gap-3xs-uZvajOiX6Q",rowGap3Xs:"row-gap-3xs-uZvajOiX6Q","column-gap-3xs":"column-gap-3xs-wVnTfzp3qo",columnGap3Xs:"column-gap-3xs-wVnTfzp3qo","row-gap-2xs":"row-gap-2xs-K4IERvMOvc",rowGap2Xs:"row-gap-2xs-K4IERvMOvc","column-gap-2xs":"column-gap-2xs-o4IpnOeNdU",columnGap2Xs:"column-gap-2xs-o4IpnOeNdU","row-gap-xs":"row-gap-xs-uz7Ms8bxDo",rowGapXs:"row-gap-xs-uz7Ms8bxDo","column-gap-xs":"column-gap-xs-edQrL1zmgV",columnGapXs:"column-gap-xs-edQrL1zmgV","row-gap-sm":"row-gap-sm-CEagrpZIp6",rowGapSm:"row-gap-sm-CEagrpZIp6","column-gap-sm":"column-gap-sm-s7b1mK089w",columnGapSm:"column-gap-sm-s7b1mK089w","row-gap-md":"row-gap-md-Z7Y7Jm4cWo",rowGapMd:"row-gap-md-Z7Y7Jm4cWo","column-gap-md":"column-gap-md-qbCZocegb4",columnGapMd:"column-gap-md-qbCZocegb4","row-gap-lg":"row-gap-lg-IH99NBbaic",rowGapLg:"row-gap-lg-IH99NBbaic","column-gap-lg":"column-gap-lg-Z4A1PqEb05",columnGapLg:"column-gap-lg-Z4A1PqEb05","row-gap-xl":"row-gap-xl-X3DsR_6O8D",rowGapXl:"row-gap-xl-X3DsR_6O8D","column-gap-xl":"column-gap-xl-J0F1LWDJxa",columnGapXl:"column-gap-xl-J0F1LWDJxa","row-gap-2xl":"row-gap-2xl-GLraiV2495",rowGap2Xl:"row-gap-2xl-GLraiV2495","column-gap-2xl":"column-gap-2xl-KY2OUa48Wq",columnGap2Xl:"column-gap-2xl-KY2OUa48Wq","row-gap-3xl":"row-gap-3xl-oPeRvyS2i7",rowGap3Xl:"row-gap-3xl-oPeRvyS2i7","column-gap-3xl":"column-gap-3xl-xS7aHP_Xtq",columnGap3Xl:"column-gap-3xl-xS7aHP_Xtq","row-gap-4xl":"row-gap-4xl-iYkpKu8mww",rowGap4Xl:"row-gap-4xl-iYkpKu8mww","column-gap-4xl":"column-gap-4xl-B37cx4O01u",columnGap4Xl:"column-gap-4xl-B37cx4O01u","row-gap-5xl":"row-gap-5xl-Qh8dU5IE1I",rowGap5Xl:"row-gap-5xl-Qh8dU5IE1I","column-gap-5xl":"column-gap-5xl-tDrWlCWSDw",columnGap5Xl:"column-gap-5xl-tDrWlCWSDw","align-start":"align-start-XiDlhmpie8",alignStart:"align-start-XiDlhmpie8","align-center":"align-center-XsDQjgfxGi",alignCenter:"align-center-XsDQjgfxGi","align-end":"align-end-mIJYJpAImi",alignEnd:"align-end-mIJYJpAImi","align-stretch":"align-stretch-KKOmaplJA8",alignStretch:"align-stretch-KKOmaplJA8","align-baseline":"align-baseline-BgYO61HS7_",alignBaseline:"align-baseline-BgYO61HS7_","justify-start":"justify-start-V5hdoMAPKY",justifyStart:"justify-start-V5hdoMAPKY","justify-center":"justify-center-DZ7QvS_99z",justifyCenter:"justify-center-DZ7QvS_99z","justify-end":"justify-end-K9wdCu_4lo",justifyEnd:"justify-end-K9wdCu_4lo","justify-space-between":"justify-space-between-DCsIkaBLPA",justifySpaceBetween:"justify-space-between-DCsIkaBLPA","justify-space-around":"justify-space-around-OYkkD_Ak5a",justifySpaceAround:"justify-space-around-OYkkD_Ak5a","justify-space-evenly":"justify-space-evenly-pv_0P8_J4v",justifySpaceEvenly:"justify-space-evenly-pv_0P8_J4v",inline:"inline-JRaqdnI8Bc",column:"column-Jr1Fh_ERqZ",wrap:"wrap-xgSD2X5xru"};let p=t.R(function FlexLayoutRender({ref:e,direction:a="row",wrap:o,...t}){let p=s.A("column"===a&&l.column,o&&l.wrap);return(0,r.jsx)("div",{ref:e,...n.B(t,l,p)})})},"./src/components/Popup/Popup.tsx"(e,a,o){o.d(a,{z:()=>l});var r=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=o("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),t=o("../ui-base/src/utilities/forwardRef/index.ts"),n=o("../ui-base/src/components/BasePopup/BasePopup.tsx");let l=t.R(function PopupRender({ref:e,variant:a="default",animated:o=!0,animationDuration:t=140,header:l,footer:p,className:i,style:c,children:m,showArrow:d=!0,...u}){let g=s.A("dark"===a?"variantDark-oJp9aouxyV":"light"===a?"variantLight-QlsvlgZlDQ":"",i)||void 0,h=s.A("popup-HC_5g29Aux",o?"animated-uK0F5PmCFe":""),x=o?{"--popup-animation-duration":`${t}ms`,...c}:c;return(0,r.jsxs)(n.Y,{...u,ref:e,className:g,contentClassName:h,contentStyle:x,showArrow:d,arrowClassName:"arrow-stY6CPiu8l",children:[null!=l?(0,r.jsx)("div",{className:"header-O8wkz64udk",children:l()}):null,m,null!=p?(0,r.jsx)("div",{className:"footer-x87D5DoYQI",children:p()}):null]})})},"./src/components/Tooltip/Tooltip.tsx"(e,a,o){o.d(a,{m:()=>l});var r=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=o("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),t=o("../ui-base/src/utilities/forwardRef/index.ts"),n=o("../ui-base/src/components/BaseTooltip/BaseTooltip.tsx");let l=t.R(function TooltipRender({ref:e,variant:a="dark",animated:o=!0,animationDuration:t,showArrow:l=!0,className:p,style:i,...c}){let m=s.A("default"===a?"variantDefault-rj7IUygvqS":"light"===a?"variantLight-wFy3DYVYIq":"",p)||void 0,d=s.A("tooltip-esfW7UsPmb",o?"animated-ElMJpu9DdI":""),u=o?{"--tooltip-animation-duration":void 0===t?void 0:`${t}ms`,...i}:i;return(0,r.jsx)(n.R,{...c,ref:e,showArrow:l,arrowClassName:"arrow-xeigvsoYfr",contentClassName:d,contentStyle:u,className:m})})}}]);