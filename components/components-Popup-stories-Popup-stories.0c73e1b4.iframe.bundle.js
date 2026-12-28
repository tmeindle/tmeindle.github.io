"use strict";(globalThis.rspackChunkui_components||=[]).push([["il"],{"./src/components/Popup/stories/Popup.stories.tsx"(e,r,o){o.r(r);var a=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=o("./stories/support/Examples.tsx"),n=o("./src/components/Button/Button.tsx"),i=o("./src/components/Popup/Popup.tsx"),p=o("./src/components/Tooltip/Tooltip.tsx");function PopupDemo({children:e,label:r="Open popup",...o}){let s=(0,t.useRef)(null),p=(0,t.useRef)(null),[l,d]=(0,t.useState)(null),[c,m]=(0,t.useState)(!1),u=(0,t.useId)(),h=o.id??u;return(0,a.jsx)("div",{style:{minHeight:"9rem",display:"grid",placeItems:"center"},children:(0,a.jsxs)("div",{ref:d,children:[(0,a.jsx)(n.$,{type:"button",ref:s,"aria-haspopup":"dialog","aria-expanded":c,"aria-controls":c?h:void 0,onClick:()=>m(e=>!e),children:r}),(0,a.jsxs)(i.z,{"aria-label":"Popup information",...o,anchorRef:s,focusBoundaryRef:s,portalTarget:l??void 0,onPositioned:()=>{s.current?.matches(":focus")&&p.current?.focus()},open:c,onOpenChange:m,id:h,children:[e,(0,a.jsx)("div",{style:{marginTop:"0.75rem"},children:(0,a.jsx)(n.$,{ref:p,type:"button",size:"sm",onPress:()=>m(!1),children:"Close"})})]})]})})}r.default={title:"Components/Popup",component:i.z,tags:["autodocs"],parameters:{controls:{include:["placement","variant","showArrow","animated","animationDuration","offset"]}},argTypes:{placement:{control:"select",options:["top","top-start","top-end","bottom","bottom-start","bottom-end","left","right"],description:"Preferred popup placement relative to the anchor",table:{defaultValue:{summary:"bottom"}}},variant:{control:"select",options:["default","dark","light"],description:"Visual style variant",table:{defaultValue:{summary:"default"}}},showArrow:{control:"boolean",description:"Show a directional arrow pointing toward the anchor",table:{defaultValue:{summary:"true"}}},animated:{control:"boolean",description:"Animate in with a fade + scale transition",table:{defaultValue:{summary:"true"}}},animationDuration:{control:"number",description:"Open animation duration in ms",table:{defaultValue:{summary:"140"}}},offset:{control:"number",description:"Distance from anchor in pixels",table:{defaultValue:{summary:"8"}}}}};let l={name:"Variants and placements",parameters:{controls:{disable:!0}},render:()=>(0,a.jsxs)(s.J,{children:[["default","dark","light"].map(e=>(0,a.jsx)(s.R,{title:s.h(e),children:(0,a.jsx)(PopupDemo,{variant:e,placement:"bottom",showArrow:!0,label:"Shipping details",children:"Orders placed before noon ship the same business day."})},e)),(0,a.jsx)(s.R,{title:"Above the trigger",children:(0,a.jsx)(PopupDemo,{placement:"top",showArrow:!1,label:"Shipping details",children:"Tracking becomes available after the carrier collects the package."})})]})},d={args:{children:"This is a popup card with some content inside."},render:e=>(0,a.jsx)(PopupDemo,{...e})},c={args:{variant:"dark",children:"This is a popup card with some content inside."},render:e=>(0,a.jsx)(PopupDemo,{...e,label:"Dark popup"})},m={args:{variant:"light",children:"This is a popup card with some content inside."},render:e=>(0,a.jsx)(PopupDemo,{...e,label:"Light popup"})},u={args:{showArrow:!1,children:"This is a popup card with some content inside."},render:e=>(0,a.jsx)(PopupDemo,{...e,label:"No arrow"})},h={name:"Placement: Top",args:{placement:"top",children:"This is a popup card with some content inside."},render:e=>(0,a.jsx)(PopupDemo,{...e,label:"Open (top)"})},g={name:"Placement: Right",args:{placement:"right",children:"This is a popup card with some content inside."},render:e=>(0,a.jsx)(PopupDemo,{...e,label:"Open (right)"})},b={name:"With Header & Footer",render:e=>(0,a.jsx)(PopupDemo,{...e,label:"Open (header + footer)","aria-label":"Popup Title",header:()=>(0,a.jsx)("strong",{style:{fontSize:13,display:"block",marginBottom:4},children:"Popup Title"}),footer:()=>(0,a.jsx)("div",{style:{marginTop:8,fontSize:12},children:"Helpful footer note"}),children:"Main content area goes here."})},f={name:"As Tooltip",parameters:{controls:{disable:!0}},render:()=>(0,a.jsx)(PopupTooltipDemo,{})},x={...d,globals:{theme:"light"},decorators:[e=>(0,a.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,a.jsx)(e,{})})]},v={...d,globals:{theme:"dark"},decorators:[e=>(0,a.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,a.jsx)(e,{})})]};function PopupTooltipDemo(){let e=(0,t.useRef)(null);return(0,a.jsxs)("div",{style:{padding:"80px",display:"flex",justifyContent:"center"},children:[(0,a.jsx)(n.$,{type:"button",ref:e,children:"Hover or focus me"}),(0,a.jsx)(p.m,{anchorRef:e,placement:"top",variant:"dark",children:"Helpful tooltip text"})]})}l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: { children: 'This is a popup card with some content inside.' },
  render: (args) => <PopupDemo {...args} />,
}`,...d.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: { variant: 'dark', children: 'This is a popup card with some content inside.' },
  render: (args) => <PopupDemo {...args} label="Dark popup" />,
}`,...c.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { variant: 'light', children: 'This is a popup card with some content inside.' },
  render: (args) => <PopupDemo {...args} label="Light popup" />,
}`,...m.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: { showArrow: false, children: 'This is a popup card with some content inside.' },
  render: (args) => <PopupDemo {...args} label="No arrow" />,
}`,...u.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Placement: Top',
  args: { placement: 'top', children: 'This is a popup card with some content inside.' },
  render: (args) => <PopupDemo {...args} label="Open (top)" />,
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Placement: Right',
  args: { placement: 'right', children: 'This is a popup card with some content inside.' },
  render: (args) => <PopupDemo {...args} label="Open (right)" />,
}`,...g.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'As Tooltip',
  parameters: { controls: { disable: true } },
  render: () => <PopupTooltipDemo />,
}`,...f.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}},o.d(r,{},{Dark:c,DarkMode:v,Default:d,Light:m,LightMode:x,NoArrow:u,PlacementRight:g,PlacementTop:h,Showcase:l,Tooltip:f,WithHeaderFooter:b,__namedExportsOrder:["Showcase","Default","Dark","Light","NoArrow","PlacementTop","PlacementRight","WithHeaderFooter","Tooltip","LightMode","DarkMode"]})},"./src/components/Popup/Popup.tsx"(e,r,o){o.d(r,{z:()=>i});var a=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=o("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),s=o("../ui-base/src/utilities/forwardRef/index.ts"),n=o("../ui-base/src/components/BasePopup/BasePopup.tsx");let i=s.R(function PopupRender({ref:e,variant:r="default",animated:o=!0,animationDuration:s=140,header:i,footer:p,className:l,style:d,children:c,showArrow:m=!0,...u}){let h=t.A("dark"===r?"variantDark-oJp9aouxyV":"light"===r?"variantLight-QlsvlgZlDQ":"",l)||void 0,g=t.A("popup-HC_5g29Aux",o?"animated-uK0F5PmCFe":""),b=o?{"--popup-animation-duration":`${s}ms`,...d}:d;return(0,a.jsxs)(n.Y,{...u,ref:e,className:h,contentClassName:g,contentStyle:b,showArrow:m,arrowClassName:"arrow-stY6CPiu8l",children:[null!=i?(0,a.jsx)("div",{className:"header-O8wkz64udk",children:i()}):null,c,null!=p?(0,a.jsx)("div",{className:"footer-x87D5DoYQI",children:p()}):null]})})},"./src/components/Tooltip/Tooltip.tsx"(e,r,o){o.d(r,{m:()=>i});var a=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=o("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),s=o("../ui-base/src/utilities/forwardRef/index.ts"),n=o("../ui-base/src/components/BaseTooltip/BaseTooltip.tsx");let i=s.R(function TooltipRender({ref:e,variant:r="dark",animated:o=!0,animationDuration:s,showArrow:i=!0,className:p,style:l,...d}){let c=t.A("default"===r?"variantDefault-rj7IUygvqS":"light"===r?"variantLight-wFy3DYVYIq":"",p)||void 0,m=t.A("tooltip-esfW7UsPmb",o?"animated-ElMJpu9DdI":""),u=o?{"--tooltip-animation-duration":void 0===s?void 0:`${s}ms`,...l}:l;return(0,a.jsx)(n.R,{...d,ref:e,showArrow:i,arrowClassName:"arrow-xeigvsoYfr",contentClassName:m,contentStyle:u,className:c})})}}]);