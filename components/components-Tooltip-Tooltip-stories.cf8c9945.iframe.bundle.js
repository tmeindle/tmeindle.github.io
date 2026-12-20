"use strict";(globalThis.rspackChunkui_components||=[]).push([["3h"],{"./src/components/Tooltip/Tooltip.stories.tsx"(e,t,r){r.r(t);var o=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),a=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=r("./.storybook/Examples.tsx"),s=r("./src/components/Tooltip/Tooltip.tsx");function TooltipDemo({label:e="Hover me",children:t="Tooltip description",...r}){let n=(0,a.useRef)(null);return(0,o.jsxs)("div",{style:{minHeight:"5rem",display:"grid",placeItems:"center"},children:[(0,o.jsx)("button",{ref:n,type:"button",style:{padding:"8px 16px",cursor:"pointer",borderRadius:"6px"},children:e}),(0,o.jsx)(s.m,{...r,anchorRef:n,children:t})]})}function ControlledTooltipDemo(){let e=(0,a.useRef)(null),[t,r]=(0,a.useState)(!1);return(0,o.jsxs)("div",{style:{padding:"100px",display:"flex",justifyContent:"center"},children:[(0,o.jsx)("button",{type:"button",ref:e,onClick:()=>r(!0),children:"Show help"}),(0,o.jsx)(s.m,{anchorRef:e,open:t,onOpenChange:r,children:"The parent opened this hint. Press Escape or click outside to close it."})]})}function TooltipTokensDemo(){let e=(0,a.useRef)(null),[t,r]=(0,a.useState)(null);return(0,o.jsxs)("div",{ref:r,style:{padding:100,"--ui-spacing-xs":"8px","--ui-spacing-sm":"16px","--ui-font-size-12":"14px","--ui-radius-sm":"10px","--ui-base-sizing-8":"12px","--ui-duration-fast":"200ms","--ui-tooltip-light-bg":"#fff7ed","--ui-tooltip-light-border":"#c2410c","--ui-tooltip-light-color":"#7c2d12"},children:[(0,o.jsx)("button",{ref:e,type:"button",children:"Scoped tooltip tokens"}),(0,o.jsx)(s.m,{anchorRef:e,portalTarget:t??void 0,variant:"light",openDelay:0,children:"Card spacing, typography, radius, arrow, animation, and light colors follow this scope."})]})}t.default={title:"Components/Tooltip",component:s.m,tags:["autodocs"],argTypes:{placement:{control:"select",options:["top","top-start","top-end","bottom","bottom-start","bottom-end","left","right"],table:{defaultValue:{summary:"top"}}},variant:{control:"select",options:["dark","default","light"],table:{defaultValue:{summary:"dark"}}},showArrow:{control:"boolean",table:{defaultValue:{summary:"true"}}},animated:{control:"boolean",table:{defaultValue:{summary:"true"}}},animationDuration:{control:"number",table:{defaultValue:{summary:"100"}}},openDelay:{control:"number",table:{defaultValue:{summary:"600"}}},closeDelay:{control:"number",table:{defaultValue:{summary:"100"}}},sticky:{control:"boolean",table:{defaultValue:{summary:"true"}}},isDisabled:{control:"boolean",table:{defaultValue:{summary:"false"}}}}};let i={name:"Tooltip variants",parameters:{controls:{disable:!0}},render:()=>(0,o.jsx)(n.J,{children:["default","dark","light"].map(e=>(0,o.jsx)(n.R,{title:n.h(e),children:(0,o.jsx)(TooltipDemo,{variant:e,placement:"bottom",openDelay:0,label:"Export report",children:"Download the selected date range as a CSV file."})},e))})},l={args:{openDelay:0,children:"Save your changes"},render:e=>(0,o.jsx)(TooltipDemo,{...e})},d={render:()=>(0,o.jsx)(ControlledTooltipDemo,{}),parameters:{docs:{description:{story:"The parent explicitly opens this tooltip on click and accepts Escape/click-outside dismissal through onOpenChange(false). Controlled hover, focus, leave, and blur do not change visibility or call onOpenChange. Omit open for automatic hover/focus behavior."}}}},c={name:"Dark variant (default)",args:{variant:"dark",openDelay:0,children:"Dark tooltip — the default"},render:l.render},p={name:"Default (theme surface) variant",args:{variant:"default",openDelay:0,children:"Adapts to light / dark theme"},render:l.render},m={name:"Light variant",args:{variant:"light",openDelay:0,children:"Light tooltip on dark background"},render:e=>(0,o.jsx)("div",{style:{background:"#1f2937",padding:"100px",display:"flex",justifyContent:"center"},children:(0,o.jsx)(TooltipLightVariantDemo,{...e})})},u={name:"Attached to a checkbox",args:{placement:"right",openDelay:0,children:"Check this box to confirm you agree to the terms"},render:e=>(0,o.jsx)(TooltipWithCheckboxDemo,{...e})},h={name:"Sticky (WCAG 1.4.13)",parameters:{docs:{description:{story:"Move slowly or pause between the button and hint. Sticky hover keeps the measured connecting region open without a time limit. Leaving the region ends hover ownership; Escape dismisses the hint."}}},args:{sticky:!0,openDelay:0,closeDelay:0,offset:32,placement:"bottom",children:"Pause in the gap, move onto this hint, or return to the button."},render:l.render},g={name:"All placements",args:{openDelay:0},render:e=>(0,o.jsx)(TooltipAllPlacementsDemo,{...e})},f={name:"Default delay (600 ms hover)",parameters:{docs:{description:{story:"Default 600 ms hover delay prevents noise when the pointer crosses over elements."}}},args:{openDelay:600,children:"Appears after 600 ms of hover"},render:l.render},y={name:"Scoped theme and light palette overrides",render:()=>(0,o.jsx)(TooltipTokensDemo,{})},b={args:{isDisabled:!0,children:"This should never appear"},render:l.render},v={name:"Long content (overflow wrap)",parameters:{docs:{description:{story:"Tooltips use the theme sizing token for their maximum width (256px by default). Long and unbreakable text wraps within that constraint."}}},args:{openDelay:0,placement:"bottom"},render:e=>(0,o.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:60,padding:"80px 120px",alignItems:"center"},children:[(0,o.jsx)(TooltipDemo,{...e,children:"This is a longer tooltip message that demonstrates how the content wraps gracefully within the max-width constraint instead of overflowing."}),(0,o.jsx)(TooltipDemo,{...e,label:"Unbreakable string",children:"Averylongunbreakablewordthatwouldnormallyoverflowbutnowbreakscorrectlyduetothecssrule"})]})},x={name:"No animation",args:{animated:!1,openDelay:0,children:"No entry animation"},render:l.render},D={...l,globals:{theme:"light"},decorators:[e=>(0,o.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,o.jsx)(e,{})})]},k={...l,globals:{theme:"dark"},decorators:[e=>(0,o.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,o.jsx)(e,{})})]};function TooltipLightVariantDemo(e){let t=(0,a.useRef)(null);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)("button",{ref:t,type:"button",style:{padding:"8px 16px",cursor:"pointer",borderRadius:"6px",color:"#fff",background:"#374151",border:"1px solid #4b5563"},children:"Hover me (dark bg)"}),(0,o.jsx)(s.m,{...e,anchorRef:t})]})}function TooltipWithCheckboxDemo(e){let t=(0,a.useRef)(null),r=(0,a.useId)();return(0,o.jsxs)("div",{style:{padding:"100px",display:"flex",justifyContent:"center",gap:"8px",alignItems:"center"},children:[(0,o.jsx)("input",{ref:t,type:"checkbox",id:r}),(0,o.jsx)("label",{htmlFor:r,children:"I agree"}),(0,o.jsx)(s.m,{...e,anchorRef:t})]})}function TooltipPlacementDemo({placement:e,...t}){let r=(0,a.useRef)(null);return(0,o.jsxs)("div",{style:{display:"flex",justifyContent:"center"},children:[(0,o.jsx)("button",{ref:r,type:"button",style:{padding:"6px 12px",borderRadius:"6px"},children:e}),(0,o.jsxs)(s.m,{...t,anchorRef:r,placement:e,children:["Tooltip on ",e]})]})}function TooltipAllPlacementsDemo(e){return(0,o.jsx)("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, auto)",gap:"80px",padding:"80px",justifyContent:"center"},children:["top","bottom","left","right"].map(t=>(0,o.jsx)(TooltipPlacementDemo,{...e,placement:t},t))})}i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'Tooltip variants',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleGrid>\r
      {(['default', 'dark', 'light'] as const).map(variant => <Example key={variant} title={exampleLabel(variant)}>\r
          <TooltipDemo variant={variant} placement="bottom" openDelay={0} label="Export report">\r
            Download the selected date range as a CSV file.\r
          </TooltipDemo>\r
        </Example>)}\r
    </ExampleGrid>
}`,...i.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    openDelay: 0,
    children: 'Save your changes'
  },
  render: args => <TooltipDemo {...args} />
}`,...l.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <ControlledTooltipDemo />,
  parameters: {
    docs: {
      description: {
        story: 'The parent explicitly opens this tooltip on click and accepts Escape/click-outside dismissal through onOpenChange(false). Controlled hover, focus, leave, and blur do not change visibility or call onOpenChange. Omit open for automatic hover/focus behavior.'
      }
    }
  }
}`,...d.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Dark variant (default)',
  args: {
    variant: 'dark',
    openDelay: 0,
    children: 'Dark tooltip — the default'
  },
  render: Default.render
}`,...c.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Default (theme surface) variant',
  args: {
    variant: 'default',
    openDelay: 0,
    children: 'Adapts to light / dark theme'
  },
  render: Default.render
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Light variant',
  args: {
    variant: 'light',
    openDelay: 0,
    children: 'Light tooltip on dark background'
  },
  render: args => <div style={{
    background: '#1f2937',
    padding: '100px',
    display: 'flex',
    justifyContent: 'center'
  }}>\r
      <TooltipLightVariantDemo {...args} />\r
    </div>
}`,...m.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Attached to a checkbox',
  args: {
    placement: 'right',
    openDelay: 0,
    children: 'Check this box to confirm you agree to the terms'
  },
  render: args => <TooltipWithCheckboxDemo {...args} />
}`,...u.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Sticky (WCAG 1.4.13)',
  parameters: {
    docs: {
      description: {
        story: 'Move slowly or pause between the button and hint. Sticky hover keeps the measured connecting region open without a time limit. Leaving the region ends hover ownership; Escape dismisses the hint.'
      }
    }
  },
  args: {
    sticky: true,
    openDelay: 0,
    closeDelay: 0,
    offset: 32,
    placement: 'bottom',
    children: 'Pause in the gap, move onto this hint, or return to the button.'
  },
  render: Default.render
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'All placements',
  args: {
    openDelay: 0
  },
  render: args => <TooltipAllPlacementsDemo {...args} />
}`,...g.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Default delay (600 ms hover)',
  parameters: {
    docs: {
      description: {
        story: 'Default 600 ms hover delay prevents noise when the pointer crosses over elements.'
      }
    }
  },
  args: {
    openDelay: 600,
    children: 'Appears after 600 ms of hover'
  },
  render: Default.render
}`,...f.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Scoped theme and light palette overrides',
  render: () => <TooltipTokensDemo />
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    isDisabled: true,
    children: 'This should never appear'
  },
  render: Default.render
}`,...b.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Long content (overflow wrap)',
  parameters: {
    docs: {
      description: {
        story: 'Tooltips use the theme sizing token for their maximum width (256px by default). Long and unbreakable text wraps within that constraint.'
      }
    }
  },
  args: {
    openDelay: 0,
    placement: 'bottom'
  },
  render: args => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 60,
    padding: '80px 120px',
    alignItems: 'center'
  }}>\r
      <TooltipDemo {...args}>\r
        This is a longer tooltip message that demonstrates how the content wraps gracefully within the max-width\r
        constraint instead of overflowing.\r
      </TooltipDemo>\r
      <TooltipDemo {...args} label="Unbreakable string">\r
        Averylongunbreakablewordthatwouldnormallyoverflowbutnowbreakscorrectlyduetothecssrule\r
      </TooltipDemo>\r
    </div>
}`,...v.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'No animation',
  args: {
    animated: false,
    openDelay: 0,
    children: 'No entry animation'
  },
  render: Default.render
}`,...x.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source}}},r.d(t,{},{AllPlacements:g,Controlled:d,DarkMode:k,DarkVariant:c,Default:l,DefaultVariant:p,Disabled:b,LightMode:D,LightVariant:m,LongContent:v,LongDelay:f,NoAnimation:x,Showcase:i,Sticky:h,ThemeTokens:y,WithCheckbox:u,__namedExportsOrder:["Showcase","Default","Controlled","DarkVariant","DefaultVariant","LightVariant","WithCheckbox","Sticky","AllPlacements","LongDelay","ThemeTokens","Disabled","LongContent","NoAnimation","LightMode","DarkMode"]})},"../ui-base/src/utilities/observeDomOwnership.ts"(e,t,r){var o=r("../ui-base/src/utilities/composedTree.ts");function walkPhysicalAncestry(e,t){let r=e;for(;r;){let e=o.m(r);t(r,e),r=e??o.M(r)}}function createDomOwnershipObserver(e){let t,r,o=new Map;return{update:function update(a,n=MutationObserver){if(r===n&&o.size===a.size){let e=o.entries();if(Array.from(a).every(([t,r])=>{let o=e.next().value;return o?.[0]===t&&o[1]===r}))return!1}t?.disconnect();let s=r===n&&t?t:new n(e);for(let[e,i]of(r=n,o=a,t=s,o))s.observe(e,i);return!0},disconnect:function disconnect(){t?.disconnect(),t=void 0,r=void 0,o=new Map}}}r.d(t,{},{I:walkPhysicalAncestry,g:createDomOwnershipObserver})},"./src/components/Tooltip/Tooltip.tsx"(e,t,r){r.d(t,{m:()=>i});var o=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),a=r("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),n=r("../ui-base/src/utilities/forwardRef/index.ts"),s=r("../ui-base/src/base/BaseTooltip/BaseTooltip.tsx");let i=n.R(function TooltipRender({ref:e,variant:t="dark",animated:r=!0,animationDuration:n,showArrow:i=!0,className:l,style:d,...c}){let p=a.A("default"===t?"variantDefault-rj7IUygvqS":"light"===t?"variantLight-wFy3DYVYIq":"",l)||void 0,m=a.A("tooltip-esfW7UsPmb",r?"animated-ElMJpu9DdI":""),u=r?{"--tooltip-animation-duration":void 0===n?void 0:`${n}ms`,...d}:d;return(0,o.jsx)(s.R,{...c,ref:e,showArrow:i,arrowClassName:"arrow-xeigvsoYfr",contentClassName:m,contentStyle:u,className:p})});i.__docgenInfo={description:`Pre-styled tooltip built on \`BaseTooltip\` and \`BasePopup\`.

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