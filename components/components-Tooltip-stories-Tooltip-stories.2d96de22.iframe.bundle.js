"use strict";(globalThis.rspackChunkui_components||=[]).push([["e6"],{"./src/components/Tooltip/stories/Tooltip.stories.tsx"(e,a,o){o.r(a);var r=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=o("./src/components/FlexLayout/FlexLayout.tsx"),n=o("./stories/support/Examples.tsx"),l=o("./src/components/Button/Button.tsx"),i=o("./src/components/Checkbox/Checkbox.tsx"),c=o("./src/components/Label/Label.tsx"),p=o("./src/components/Tooltip/Tooltip.tsx");function TooltipDemo({label:e="Hover me",children:a="Tooltip description",...o}){let s=(0,t.useRef)(null);return(0,r.jsxs)("div",{style:{minHeight:"5rem",display:"grid",placeItems:"center"},children:[(0,r.jsx)(l.$,{ref:s,type:"button",children:e}),(0,r.jsx)(p.m,{...o,anchorRef:s,children:a})]})}function ControlledTooltipDemo({isDisabled:e,...a}){let o=(0,t.useRef)(null),[s,n]=(0,t.useState)(!1);return(0,r.jsxs)("div",{style:{padding:"100px",display:"flex",justifyContent:"center"},children:[(0,r.jsx)(l.$,{type:"button",ref:o,onPress:()=>n(!0),disabled:e,children:"Show help"}),(0,r.jsx)(p.m,{...a,isDisabled:e,anchorRef:o,open:s,onOpenChange:n,children:"The parent opened this hint. Press Escape or click outside to close it."})]})}function TooltipTokensDemo(){let e=(0,t.useRef)(null),[a,o]=(0,t.useState)(null);return(0,r.jsxs)("div",{ref:o,style:{padding:100,"--ui-spacing-3xs":"8px","--ui-spacing-xs":"16px","--ui-control-font-size-caption":"14px","--ui-radius-sm":"10px","--ui-duration-feedback":"200ms","--ui-color-fixed-light-surface":"#fff7ed","--ui-color-fixed-light-border":"#c2410c","--ui-color-fixed-light-foreground":"#7c2d12"},children:[(0,r.jsx)(l.$,{ref:e,type:"button",children:"Scoped tooltip tokens"}),(0,r.jsx)(p.m,{anchorRef:e,portalTarget:a??void 0,variant:"light",openDelay:0,children:"Card spacing, typography, radius, arrow, animation, and light colors follow this scope."})]})}a.default={title:"Components/Tooltip",component:p.m,tags:["autodocs"],parameters:{controls:{include:["placement","variant","showArrow","animated","animationDuration","openDelay","closeDelay","sticky","isDisabled"]}},argTypes:{placement:{control:"select",options:["top","top-start","top-end","bottom","bottom-start","bottom-end","left","right"],table:{defaultValue:{summary:"top"}}},variant:{control:"select",options:["dark","default","light"],table:{defaultValue:{summary:"dark"}}},showArrow:{control:"boolean",table:{defaultValue:{summary:"true"}}},animated:{control:"boolean",table:{defaultValue:{summary:"true"}}},animationDuration:{control:"number",table:{defaultValue:{summary:"100"}}},openDelay:{control:"number",table:{defaultValue:{summary:"600"}}},closeDelay:{control:"number",table:{defaultValue:{summary:"100"}}},sticky:{control:"boolean",table:{defaultValue:{summary:"true"}}},isDisabled:{control:"boolean",table:{defaultValue:{summary:"false"}}}}};let d={name:"Tooltip variants",parameters:{controls:{disable:!0}},render:()=>(0,r.jsx)(n.J,{children:["default","dark","light"].map(e=>(0,r.jsx)(n.R,{title:n.h(e),children:(0,r.jsx)(TooltipDemo,{variant:e,placement:"bottom",openDelay:0,label:"Export report",children:"Download the selected date range as a CSV file."})},e))})},m={args:{openDelay:0,children:"Save your changes"},render:e=>(0,r.jsx)(TooltipDemo,{...e})},u={render:e=>(0,r.jsx)(ControlledTooltipDemo,{...e}),parameters:{controls:{include:["placement","variant","showArrow","animated","animationDuration","isDisabled"]},docs:{description:{story:"The parent explicitly opens this tooltip on click and accepts Escape/click-outside dismissal through onOpenChange(false). Controlled hover, focus, leave, and blur do not change visibility or call onOpenChange. Omit open for automatic hover/focus behavior."}}}},g={name:"Dark variant (default)",args:{variant:"dark",openDelay:0,children:"Dark tooltip — the default"},render:m.render},h={name:"Default (theme surface) variant",args:{variant:"default",openDelay:0,children:"Adapts to light / dark theme"},render:m.render},x={name:"Light variant",args:{variant:"light",openDelay:0,children:"Light tooltip on dark background"},render:e=>(0,r.jsx)("div",{"data-theme":"dark",style:{padding:"5rem 1rem",background:"var(--ui-color-background)",textAlign:"center"},children:(0,r.jsx)(TooltipLightVariantDemo,{...e})})},f={name:"Attached to a checkbox",args:{placement:"right",openDelay:0,children:"Check this box to confirm you agree to the terms"},render:e=>(0,r.jsx)(TooltipWithCheckboxDemo,{...e})},y={name:"Sticky (WCAG 1.4.13)",parameters:{docs:{description:{story:"Move slowly or pause between the button and hint. Sticky hover keeps the measured connecting region open without a time limit. Leaving the region ends hover ownership; Escape dismisses the hint."}}},args:{sticky:!0,openDelay:0,closeDelay:0,offset:32,placement:"bottom",children:"Pause in the gap, move onto this hint, or return to the button."},render:m.render},b={name:"All placements",parameters:{controls:{include:["variant","showArrow","animated","animationDuration","openDelay","closeDelay","sticky","isDisabled"]}},args:{openDelay:0},render:e=>(0,r.jsx)(TooltipAllPlacementsDemo,{...e})},w={name:"Default delay (600 ms hover)",parameters:{docs:{description:{story:"Default 600 ms hover delay prevents noise when the pointer crosses over elements."}}},args:{openDelay:600,children:"Appears after 600 ms of hover"},render:m.render},D={name:"Scoped theme and fixed-light color overrides",parameters:{controls:{disable:!0}},render:()=>(0,r.jsx)(TooltipTokensDemo,{})},v={args:{isDisabled:!0,children:"This should never appear"},render:m.render},k={name:"Long content (overflow wrap)",parameters:{docs:{description:{story:"Tooltips use the theme sizing token for their maximum width (256px by default). Long and unbreakable text wraps within that constraint."}}},args:{openDelay:0,placement:"bottom"},render:e=>(0,r.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:60,padding:"80px 120px",alignItems:"center"},children:[(0,r.jsx)(TooltipDemo,{...e,children:"This is a longer tooltip message that demonstrates how the content wraps gracefully within the max-width constraint instead of overflowing."}),(0,r.jsx)(TooltipDemo,{...e,label:"Unbreakable string",children:"Averylongunbreakablewordthatwouldnormallyoverflowbutnowbreakscorrectlyduetothecssrule"})]})},j={name:"No animation",args:{animated:!1,openDelay:0,children:"No entry animation"},render:m.render},T={...m,globals:{theme:"light"},decorators:[e=>(0,r.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,r.jsx)(e,{})})]},S={...m,globals:{theme:"dark"},decorators:[e=>(0,r.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,r.jsx)(e,{})})]};function TooltipLightVariantDemo(e){let a=(0,t.useRef)(null);return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(l.$,{ref:a,type:"button",children:"Hover me (dark bg)"}),(0,r.jsx)(p.m,{...e,anchorRef:a})]})}function TooltipWithCheckboxDemo(e){let a=(0,t.useRef)(null),o=(0,t.useId)();return(0,r.jsxs)("div",{style:{padding:"100px",display:"flex",justifyContent:"center",gap:"8px",alignItems:"center"},children:[(0,r.jsx)(i.S,{ref:a,id:o}),(0,r.jsx)(c.J,{htmlFor:o,children:"I agree"}),(0,r.jsx)(p.m,{...e,anchorRef:a})]})}function TooltipPlacementDemo({placement:e,...a}){let o=(0,t.useRef)(null);return(0,r.jsxs)(s.A,{justify:"center",children:[(0,r.jsx)(l.$,{ref:o,type:"button",children:e}),(0,r.jsxs)(p.m,{...a,anchorRef:o,placement:e,children:["Tooltip on ",e]})]})}function TooltipAllPlacementsDemo(e){return(0,r.jsx)("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, auto)",gap:"80px",padding:"80px",justifyContent:"center"},children:["top","bottom","left","right"].map(a=>(0,r.jsx)(TooltipPlacementDemo,{...e,placement:a},a))})}d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Tooltip variants',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleGrid>
      {(['default', 'dark', 'light'] as const).map((variant) => (
        <Example key={variant} title={exampleLabel(variant)}>
          <TooltipDemo variant={variant} placement="bottom" openDelay={0} label="Export report">
            Download the selected date range as a CSV file.
          </TooltipDemo>
        </Example>
      ))}
    </ExampleGrid>
  ),
}`,...d.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { openDelay: 0, children: 'Save your changes' },
  render: (args) => <TooltipDemo {...args} />,
}`,...m.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: (args) => <ControlledTooltipDemo {...args} />,
  parameters: {
    controls: { include: ['placement', 'variant', 'showArrow', 'animated', 'animationDuration', 'isDisabled'] },
    docs: {
      description: {
        story:
          'The parent explicitly opens this tooltip on click and accepts Escape/click-outside dismissal through onOpenChange(false). Controlled hover, focus, leave, and blur do not change visibility or call onOpenChange. Omit open for automatic hover/focus behavior.',
      },
    },
  },
}`,...u.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Dark variant (default)',
  args: { variant: 'dark', openDelay: 0, children: 'Dark tooltip — the default' },
  render: Default.render,
}`,...g.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Default (theme surface) variant',
  args: { variant: 'default', openDelay: 0, children: 'Adapts to light / dark theme' },
  render: Default.render,
}`,...h.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Light variant',
  args: { variant: 'light', openDelay: 0, children: 'Light tooltip on dark background' },
  render: (args) => (
    <div
      data-theme="dark"
      style={{ padding: '5rem 1rem', background: 'var(--ui-color-background)', textAlign: 'center' }}
    >
      <TooltipLightVariantDemo {...args} />
    </div>
  ),
}`,...x.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Attached to a checkbox',
  args: { placement: 'right', openDelay: 0, children: 'Check this box to confirm you agree to the terms' },
  render: (args) => <TooltipWithCheckboxDemo {...args} />,
}`,...f.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Sticky (WCAG 1.4.13)',
  parameters: {
    docs: {
      description: {
        story:
          'Move slowly or pause between the button and hint. Sticky hover keeps the measured connecting region open without a time limit. Leaving the region ends hover ownership; Escape dismisses the hint.',
      },
    },
  },
  args: {
    sticky: true,
    openDelay: 0,
    closeDelay: 0,
    offset: 32,
    placement: 'bottom',
    children: 'Pause in the gap, move onto this hint, or return to the button.',
  },
  render: Default.render,
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'All placements',
  parameters: {
    controls: {
      include: [
        'variant',
        'showArrow',
        'animated',
        'animationDuration',
        'openDelay',
        'closeDelay',
        'sticky',
        'isDisabled',
      ],
    },
  },
  args: { openDelay: 0 },
  render: (args) => <TooltipAllPlacementsDemo {...args} />,
}`,...b.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Default delay (600 ms hover)',
  parameters: {
    docs: {
      description: {
        story: 'Default 600 ms hover delay prevents noise when the pointer crosses over elements.',
      },
    },
  },
  args: { openDelay: 600, children: 'Appears after 600 ms of hover' },
  render: Default.render,
}`,...w.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Scoped theme and fixed-light color overrides',
  parameters: { controls: { disable: true } },
  render: () => <TooltipTokensDemo />,
}`,...D.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: { isDisabled: true, children: 'This should never appear' },
  render: Default.render,
}`,...v.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Long content (overflow wrap)',
  parameters: {
    docs: {
      description: {
        story:
          'Tooltips use the theme sizing token for their maximum width (256px by default). Long and unbreakable text wraps within that constraint.',
      },
    },
  },
  args: { openDelay: 0, placement: 'bottom' },
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 60, padding: '80px 120px', alignItems: 'center' }}>
      <TooltipDemo {...args}>
        This is a longer tooltip message that demonstrates how the content wraps gracefully within the max-width
        constraint instead of overflowing.
      </TooltipDemo>
      <TooltipDemo {...args} label="Unbreakable string">
        Averylongunbreakablewordthatwouldnormallyoverflowbutnowbreakscorrectlyduetothecssrule
      </TooltipDemo>
    </div>
  ),
}`,...k.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'No animation',
  args: { animated: false, openDelay: 0, children: 'No entry animation' },
  render: Default.render,
}`,...j.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
}`,...T.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}},o.d(a,{},{AllPlacements:b,Controlled:u,DarkMode:S,DarkVariant:g,Default:m,DefaultVariant:h,Disabled:v,LightMode:T,LightVariant:x,LongContent:k,LongDelay:w,NoAnimation:j,Showcase:d,Sticky:y,ThemeTokens:D,WithCheckbox:f,__namedExportsOrder:["Showcase","Default","Controlled","DarkVariant","DefaultVariant","LightVariant","WithCheckbox","Sticky","AllPlacements","LongDelay","ThemeTokens","Disabled","LongContent","NoAnimation","LightMode","DarkMode"]})},"./src/components/FlexLayout/FlexLayout.tsx"(e,a,o){o.d(a,{A:()=>i});var r=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=o("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),s=o("../ui-base/src/utilities/forwardRef/index.ts"),n=o("./src/components/FlexLayout/internal/layout.ts"),l={root:"root-voPzDou4dG",fullWidth:"fullWidth-i9yNiuqyVI","row-gap-none":"row-gap-none-sqpsaN943U",rowGapNone:"row-gap-none-sqpsaN943U","column-gap-none":"column-gap-none-HRmed2jZ_m",columnGapNone:"column-gap-none-HRmed2jZ_m","row-gap-5xs":"row-gap-5xs-Vj83v5zldc",rowGap5Xs:"row-gap-5xs-Vj83v5zldc","column-gap-5xs":"column-gap-5xs-T__4mu9DW0",columnGap5Xs:"column-gap-5xs-T__4mu9DW0","row-gap-4xs":"row-gap-4xs-YUaV4wNWVH",rowGap4Xs:"row-gap-4xs-YUaV4wNWVH","column-gap-4xs":"column-gap-4xs-vsfd3sMKkw",columnGap4Xs:"column-gap-4xs-vsfd3sMKkw","row-gap-3xs":"row-gap-3xs-uZvajOiX6Q",rowGap3Xs:"row-gap-3xs-uZvajOiX6Q","column-gap-3xs":"column-gap-3xs-wVnTfzp3qo",columnGap3Xs:"column-gap-3xs-wVnTfzp3qo","row-gap-2xs":"row-gap-2xs-K4IERvMOvc",rowGap2Xs:"row-gap-2xs-K4IERvMOvc","column-gap-2xs":"column-gap-2xs-o4IpnOeNdU",columnGap2Xs:"column-gap-2xs-o4IpnOeNdU","row-gap-xs":"row-gap-xs-uz7Ms8bxDo",rowGapXs:"row-gap-xs-uz7Ms8bxDo","column-gap-xs":"column-gap-xs-edQrL1zmgV",columnGapXs:"column-gap-xs-edQrL1zmgV","row-gap-sm":"row-gap-sm-CEagrpZIp6",rowGapSm:"row-gap-sm-CEagrpZIp6","column-gap-sm":"column-gap-sm-s7b1mK089w",columnGapSm:"column-gap-sm-s7b1mK089w","row-gap-md":"row-gap-md-Z7Y7Jm4cWo",rowGapMd:"row-gap-md-Z7Y7Jm4cWo","column-gap-md":"column-gap-md-qbCZocegb4",columnGapMd:"column-gap-md-qbCZocegb4","row-gap-lg":"row-gap-lg-IH99NBbaic",rowGapLg:"row-gap-lg-IH99NBbaic","column-gap-lg":"column-gap-lg-Z4A1PqEb05",columnGapLg:"column-gap-lg-Z4A1PqEb05","row-gap-xl":"row-gap-xl-X3DsR_6O8D",rowGapXl:"row-gap-xl-X3DsR_6O8D","column-gap-xl":"column-gap-xl-J0F1LWDJxa",columnGapXl:"column-gap-xl-J0F1LWDJxa","row-gap-2xl":"row-gap-2xl-GLraiV2495",rowGap2Xl:"row-gap-2xl-GLraiV2495","column-gap-2xl":"column-gap-2xl-KY2OUa48Wq",columnGap2Xl:"column-gap-2xl-KY2OUa48Wq","row-gap-3xl":"row-gap-3xl-oPeRvyS2i7",rowGap3Xl:"row-gap-3xl-oPeRvyS2i7","column-gap-3xl":"column-gap-3xl-xS7aHP_Xtq",columnGap3Xl:"column-gap-3xl-xS7aHP_Xtq","row-gap-4xl":"row-gap-4xl-iYkpKu8mww",rowGap4Xl:"row-gap-4xl-iYkpKu8mww","column-gap-4xl":"column-gap-4xl-B37cx4O01u",columnGap4Xl:"column-gap-4xl-B37cx4O01u","row-gap-5xl":"row-gap-5xl-Qh8dU5IE1I",rowGap5Xl:"row-gap-5xl-Qh8dU5IE1I","column-gap-5xl":"column-gap-5xl-tDrWlCWSDw",columnGap5Xl:"column-gap-5xl-tDrWlCWSDw","align-start":"align-start-XiDlhmpie8",alignStart:"align-start-XiDlhmpie8","align-center":"align-center-XsDQjgfxGi",alignCenter:"align-center-XsDQjgfxGi","align-end":"align-end-mIJYJpAImi",alignEnd:"align-end-mIJYJpAImi","align-stretch":"align-stretch-KKOmaplJA8",alignStretch:"align-stretch-KKOmaplJA8","align-baseline":"align-baseline-BgYO61HS7_",alignBaseline:"align-baseline-BgYO61HS7_","justify-start":"justify-start-V5hdoMAPKY",justifyStart:"justify-start-V5hdoMAPKY","justify-center":"justify-center-DZ7QvS_99z",justifyCenter:"justify-center-DZ7QvS_99z","justify-end":"justify-end-K9wdCu_4lo",justifyEnd:"justify-end-K9wdCu_4lo","justify-space-between":"justify-space-between-DCsIkaBLPA",justifySpaceBetween:"justify-space-between-DCsIkaBLPA","justify-space-around":"justify-space-around-OYkkD_Ak5a",justifySpaceAround:"justify-space-around-OYkkD_Ak5a","justify-space-evenly":"justify-space-evenly-pv_0P8_J4v",justifySpaceEvenly:"justify-space-evenly-pv_0P8_J4v",inline:"inline-JRaqdnI8Bc",column:"column-Jr1Fh_ERqZ",wrap:"wrap-xgSD2X5xru"};let i=s.R(function FlexLayoutRender({ref:e,direction:a="row",wrap:o,...s}){let i=t.A("column"===a&&l.column,o&&l.wrap);return(0,r.jsx)("div",{ref:e,...n.B(s,l,i)})})},"./src/components/Label/Label.tsx"(e,a,o){o.d(a,{J:()=>i});var r=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=o("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),s=o("../ui-base/src/utilities/forwardRef/index.ts"),n=o("../ui-base/src/components/BaseLabel/BaseLabel.tsx"),l={label:"label-TQerEk4veq","size-sm":"size-sm-WaPKIoLcic",sizeSm:"size-sm-WaPKIoLcic","size-md":"size-md-YWa23V4AXQ",sizeMd:"size-md-YWa23V4AXQ","size-lg":"size-lg-LQQu2O1vIo",sizeLg:"size-lg-LQQu2O1vIo",disabled:"disabled-LMn5zY1TLg",error:"error-na6UAiINQO"};let i=s.R(function LabelRender({ref:e,size:a="md",disabled:o=!1,error:s=!1,className:i,style:c,...p}){let d=t.A(l.label,l[`size-${a}`],o&&l.disabled,s&&l.error,i);return(0,r.jsx)(n.y,{...p,ref:e,className:d,style:c})})},"./src/components/Tooltip/Tooltip.tsx"(e,a,o){o.d(a,{m:()=>l});var r=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=o("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),s=o("../ui-base/src/utilities/forwardRef/index.ts"),n=o("../ui-base/src/components/BaseTooltip/BaseTooltip.tsx");let l=s.R(function TooltipRender({ref:e,variant:a="dark",animated:o=!0,animationDuration:s,showArrow:l=!0,className:i,style:c,...p}){let d=t.A("default"===a?"variantDefault-rj7IUygvqS":"light"===a?"variantLight-wFy3DYVYIq":"",i)||void 0,m=t.A("tooltip-esfW7UsPmb",o?"animated-ElMJpu9DdI":""),u=o?{"--tooltip-animation-duration":void 0===s?void 0:`${s}ms`,...c}:c;return(0,r.jsx)(n.R,{...p,ref:e,showArrow:l,arrowClassName:"arrow-xeigvsoYfr",contentClassName:m,contentStyle:u,className:d})})}}]);