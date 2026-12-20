"use strict";(globalThis.rspackChunkui_components||=[]).push([["wa"],{"./src/components/Popup/Popup.stories.tsx"(e,r,t){t.r(r),t.d(r,{Dark:()=>h,DarkMode:()=>x,Default:()=>m,Light:()=>f,LightMode:()=>P,NoArrow:()=>g,PlacementRight:()=>v,PlacementTop:()=>b,Showcase:()=>c,Tooltip:()=>w,WithHeaderFooter:()=>y,__namedExportsOrder:()=>D,default:()=>u});var o=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),a=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=t("./.storybook/Examples.tsx"),s=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),i=t("../ui-base/src/utilities/forwardRef/index.ts"),l=t("../ui-base/src/base/BasePopup/BasePopup.tsx");let p=i.R(function PopupRender({ref:e,variant:r="default",animated:t=!0,animationDuration:a=140,header:n,footer:i,className:p,style:d,children:u,showArrow:c=!0,...m}){let h=s.A("dark"===r?"variantDark-oJp9aouxyV":"light"===r?"variantLight-QlsvlgZlDQ":"",p)||void 0,f=s.A("popup-HC_5g29Aux",t?"animated-uK0F5PmCFe":""),g=t?{"--popup-animation-duration":`${a}ms`,...d}:d;return(0,o.jsxs)(l.Y,{...m,ref:e,className:h,contentClassName:f,contentStyle:g,showArrow:c,arrowClassName:"arrow-stY6CPiu8l",children:[null!=n?(0,o.jsx)("div",{className:"header-O8wkz64udk",children:n()}):null,u,null!=i?(0,o.jsx)("div",{className:"footer-x87D5DoYQI",children:i()}):null]})});p.__docgenInfo={description:`Pre-styled popup card component built on \`BasePopup\` and Popper.js.

Provides a card with optional arrow, theme-aware surface/border/foreground
colours, entrance animation, and header/footer slots.

Useful for tooltips, context menus, help panels, and similar patterns.
When you need full styling control use \`BasePopup\` directly.

@example
<Popup aria-label="Details" anchorRef={ref} open={open} onOpenChange={setOpen} placement="top" showArrow>
  <strong>Title</strong>
  <p>Description goes here.</p>
</Popup>

@see ADR-008 Popup System with Popper.js`,methods:[],displayName:"Popup",props:{showArrow:{required:!1,tsType:{name:"boolean"},description:`Show the card's directional arrow toward the anchor.
@default true`,defaultValue:{value:"true",computed:!1}},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles for the inner card. Popper positions the outer floating element."},variant:{required:!1,tsType:{name:"union",raw:"'default' | 'dark' | 'light'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'dark'"},{name:"literal",value:"'light'"}]},description:"Visual style of the popup card.\n- `'default'` — uses the theme's elevated surface and primary text\n- `'dark'`    — uses the theme's tooltip background and foreground\n- `'light'`   — white filled card, always light regardless of theme\n@default 'default'",defaultValue:{value:"'default'",computed:!1}},animated:{required:!1,tsType:{name:"boolean"},description:`Animate in with a fade + scale transition on open.
@default true`,defaultValue:{value:"true",computed:!1}},animationDuration:{required:!1,tsType:{name:"number"},description:"Duration of the open animation in milliseconds.\nOnly used when `animated=true`.\n@default 140",defaultValue:{value:"140",computed:!1}},header:{required:!1,tsType:{name:"signature",type:"function",raw:"() => ReactNode",signature:{arguments:[],return:{name:"ReactNode"}}},description:"Render function for content shown as a header above the main content."},footer:{required:!1,tsType:{name:"signature",type:"function",raw:"() => ReactNode",signature:{arguments:[],return:{name:"ReactNode"}}},description:"Render function for content shown as a footer below the main content."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLDivElement"}],raw:"Ref<HTMLDivElement>"},description:""}},composes:["Omit"]};var d=t("./src/components/Tooltip/Tooltip.tsx"),u={title:"Components/Popup",component:p,tags:["autodocs"],argTypes:{placement:{control:"select",options:["top","top-start","top-end","bottom","bottom-start","bottom-end","left","right"],description:"Preferred popup placement relative to the anchor",table:{defaultValue:{summary:"bottom"}}},variant:{control:"select",options:["default","dark","light"],description:"Visual style variant",table:{defaultValue:{summary:"default"}}},showArrow:{control:"boolean",description:"Show a directional arrow pointing toward the anchor",table:{defaultValue:{summary:"true"}}},animated:{control:"boolean",description:"Animate in with a fade + scale transition",table:{defaultValue:{summary:"true"}}},animationDuration:{control:"number",description:"Open animation duration in ms",table:{defaultValue:{summary:"140"}}},offset:{control:"number",description:"Distance from anchor in pixels",table:{defaultValue:{summary:"8"}}}}};function PopupDemo({children:e,label:r="Open popup",...t}){let n=(0,a.useRef)(null),[s,i]=(0,a.useState)(!1),l=(0,a.useId)(),d=t.id??l;return(0,o.jsxs)("div",{style:{minHeight:"9rem",display:"grid",placeItems:"center"},children:[(0,o.jsx)("button",{type:"button",ref:n,"aria-haspopup":"dialog","aria-expanded":s,"aria-controls":d,onClick:()=>i(e=>!e),style:{padding:"8px 16px",cursor:"pointer"},children:r}),(0,o.jsx)(p,{"aria-label":"Popup information",...t,anchorRef:n,open:s,onOpenChange:i,id:d,children:e})]})}let c={name:"Variants and placements",parameters:{controls:{disable:!0}},render:()=>(0,o.jsxs)(n.J,{children:[["default","dark","light"].map(e=>(0,o.jsx)(n.R,{title:n.h(e),children:(0,o.jsx)(PopupDemo,{variant:e,placement:"bottom",showArrow:!0,label:"Shipping details",children:"Orders placed before noon ship the same business day."})},e)),(0,o.jsx)(n.R,{title:"Above the trigger",children:(0,o.jsx)(PopupDemo,{placement:"top",showArrow:!1,label:"Shipping details",children:"Tracking becomes available after the carrier collects the package."})})]})},m={render:e=>(0,o.jsx)(PopupDemo,{...e,children:"This is a popup card with some content inside."})},h={render:e=>(0,o.jsx)(PopupDemo,{...e,variant:"dark",label:"Dark popup",children:"Dark variant popup"})},f={render:e=>(0,o.jsx)(PopupDemo,{...e,variant:"light",label:"Light popup",children:"Light variant popup"})},g={render:e=>(0,o.jsx)(PopupDemo,{...e,showArrow:!1,label:"No arrow",children:"Popup without an arrow"})},b={name:"Placement: Top",render:e=>(0,o.jsx)(PopupDemo,{...e,placement:"top",label:"Open (top)",children:"Positioned above the anchor"})},v={name:"Placement: Right",render:e=>(0,o.jsx)(PopupDemo,{...e,placement:"right",label:"Open (right)",children:"Positioned to the right"})},y={name:"With Header & Footer",render:e=>(0,o.jsx)(PopupDemo,{...e,label:"Open (header + footer)","aria-label":"Popup Title",header:()=>(0,o.jsx)("strong",{style:{fontSize:13,display:"block",marginBottom:4},children:"Popup Title"}),footer:()=>(0,o.jsx)("div",{style:{marginTop:8,fontSize:12,color:"gray"},children:"Helpful footer note"}),children:"Main content area goes here."})},w={name:"As Tooltip",render:()=>(0,o.jsx)(PopupTooltipDemo,{})},P={...m,globals:{theme:"light"},decorators:[e=>(0,o.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,o.jsx)(e,{})})]},x={...m,globals:{theme:"dark"},decorators:[e=>(0,o.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,o.jsx)(e,{})})]};function PopupTooltipDemo(){let e=(0,a.useRef)(null);return(0,o.jsxs)("div",{style:{padding:"80px",display:"flex",justifyContent:"center"},children:[(0,o.jsx)("button",{type:"button",ref:e,style:{padding:"8px 16px",cursor:"pointer"},children:"Hover or focus me"}),(0,o.jsx)(d.m,{anchorRef:e,placement:"top",variant:"dark",children:"Helpful tooltip text"})]})}let D=["Showcase","Default","Dark","Light","NoArrow","PlacementTop","PlacementRight","WithHeaderFooter","Tooltip","LightMode","DarkMode"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Variants and placements',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleGrid>\r
      {(['default', 'dark', 'light'] as const).map(variant => <Example key={variant} title={exampleLabel(variant)}>\r
          <PopupDemo variant={variant} placement="bottom" showArrow label="Shipping details">\r
            Orders placed before noon ship the same business day.\r
          </PopupDemo>\r
        </Example>)}\r
      <Example title="Above the trigger">\r
        <PopupDemo placement="top" showArrow={false} label="Shipping details">\r
          Tracking becomes available after the carrier collects the package.\r
        </PopupDemo>\r
      </Example>\r
    </ExampleGrid>
}`,...c.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: args => <PopupDemo {...args}>This is a popup card with some content inside.</PopupDemo>
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: args => <PopupDemo {...args} variant="dark" label="Dark popup">\r
      Dark variant popup\r
    </PopupDemo>
}`,...h.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: args => <PopupDemo {...args} variant="light" label="Light popup">\r
      Light variant popup\r
    </PopupDemo>
}`,...f.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: args => <PopupDemo {...args} showArrow={false} label="No arrow">\r
      Popup without an arrow\r
    </PopupDemo>
}`,...g.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Placement: Top',
  render: args => <PopupDemo {...args} placement="top" label="Open (top)">\r
      Positioned above the anchor\r
    </PopupDemo>
}`,...b.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Placement: Right',
  render: args => <PopupDemo {...args} placement="right" label="Open (right)">\r
      Positioned to the right\r
    </PopupDemo>
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'With Header & Footer',
  render: args => <PopupDemo {...args} label="Open (header + footer)" aria-label="Popup Title" header={() => <strong style={{
    fontSize: 13,
    display: 'block',
    marginBottom: 4
  }}>Popup Title</strong>} footer={() => <div style={{
    marginTop: 8,
    fontSize: 12,
    color: 'gray'
  }}>Helpful footer note</div>}>\r
      Main content area goes here.\r
    </PopupDemo>
}`,...y.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'As Tooltip',
  render: () => <PopupTooltipDemo />
}`,...w.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  ...Default,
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
}`,...P.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  ...Default,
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
}`,...x.parameters?.docs?.source}}}},"../ui-base/src/utilities/observeDomOwnership.ts"(e,r,t){var o=t("../ui-base/src/utilities/composedTree.ts");function walkPhysicalAncestry(e,r){let t=e;for(;t;){let e=o.m(t);r(t,e),t=e??o.M(t)}}function createDomOwnershipObserver(e){let r,t,o=new Map;return{update:function update(a,n=MutationObserver){if(t===n&&o.size===a.size){let e=o.entries();if(Array.from(a).every(([r,t])=>{let o=e.next().value;return o?.[0]===r&&o[1]===t}))return!1}r?.disconnect();let s=t===n&&r?r:new n(e);for(let[e,i]of(t=n,o=a,r=s,o))s.observe(e,i);return!0},disconnect:function disconnect(){r?.disconnect(),r=void 0,t=void 0,o=new Map}}}t.d(r,{},{I:walkPhysicalAncestry,g:createDomOwnershipObserver})},"./src/components/Tooltip/Tooltip.tsx"(e,r,t){t.d(r,{m:()=>i});var o=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),a=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),n=t("../ui-base/src/utilities/forwardRef/index.ts"),s=t("../ui-base/src/base/BaseTooltip/BaseTooltip.tsx");let i=n.R(function TooltipRender({ref:e,variant:r="dark",animated:t=!0,animationDuration:n,showArrow:i=!0,className:l,style:p,...d}){let u=a.A("default"===r?"variantDefault-rj7IUygvqS":"light"===r?"variantLight-wFy3DYVYIq":"",l)||void 0,c=a.A("tooltip-esfW7UsPmb",t?"animated-ElMJpu9DdI":""),m=t?{"--tooltip-animation-duration":void 0===n?void 0:`${n}ms`,...p}:p;return(0,o.jsx)(s.R,{...d,ref:e,showArrow:i,arrowClassName:"arrow-xeigvsoYfr",contentClassName:c,contentStyle:m,className:u})});i.__docgenInfo={description:`Pre-styled tooltip built on \`BaseTooltip\` and \`BasePopup\`.

Attaches to any element that accepts a \`ref\`. Without \`open\`, shows on hover
and keyboard focus and closes on pointer leave, blur, and Escape. Providing
\`open\` makes visibility parent-owned: automatic hover/focus changes are ignored,
while Escape and click-outside request dismissal through \`onOpenChange(false)\`.
The \`sticky\` prop keeps an uncontrolled tooltip open while the pointer
traverses the anchor-to-content gap or hovers the tooltip content.

@example
\`\`\`tsx
import { useRef } from 'react';
import { Tooltip } from 'ui-components/Tooltip';

export function DeleteAction() {
  const ref = useRef<HTMLButtonElement>(null);
  return (
    <>
      <button type="button" ref={ref}>
        Delete
      </button>
      <Tooltip anchorRef={ref}>
        Permanently deletes this item
      </Tooltip>
    </>
  );
}
\`\`\`

@see ADR-001 Tooltip Component`,methods:[],displayName:"Tooltip",props:{showArrow:{required:!1,tsType:{name:"boolean"},description:`Show a directional arrow pointing toward the anchor.
@default true`,defaultValue:{value:"true",computed:!1}},style:{required:!1,tsType:{name:"CSSProperties"},description:`Inline styles on the inner tooltip card. For tokens shared by the card and
arrow, set custom properties on their common popup ancestor or portal target.`},variant:{required:!1,tsType:{name:"union",raw:"'dark' | 'default' | 'light'",elements:[{name:"literal",value:"'dark'"},{name:"literal",value:"'default'"},{name:"literal",value:"'light'"}]},description:"Visual style of the tooltip card.\n- `'dark'`    — uses the theme's tooltip background and foreground (default)\n- `'default'` — semantic design tokens, adapts to light/dark theme\n- `'light'`   — light palette card, independent of theme mode\n@default 'dark'",defaultValue:{value:"'dark'",computed:!1}},animated:{required:!1,tsType:{name:"boolean"},description:`Animate in with a fade + scale transition on open.
@default true`,defaultValue:{value:"true",computed:!1}},animationDuration:{required:!1,tsType:{name:"number"},description:"Override the open animation duration in milliseconds when `animated={true}`.\nWhen omitted, uses the theme's fast duration token (100 ms by default)."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLDivElement"}],raw:"Ref<HTMLDivElement>"},description:""}},composes:["Omit"]}}}]);