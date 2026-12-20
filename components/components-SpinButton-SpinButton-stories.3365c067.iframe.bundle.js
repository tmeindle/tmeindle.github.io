"use strict";(globalThis.rspackChunkui_components||=[]).push([["xb"],{"./src/components/SpinButton/SpinButton.stories.tsx"(e,a,r){r.r(a);var s=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=r("./.storybook/Examples.tsx"),i=r("./src/components/SpinButton/SpinButton.tsx"),l=r("./src/components/FormField/FormField.tsx");a.default={title:"Components/SpinButton",component:i.h,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"]},min:{control:"number"},max:{control:"number"},step:{control:"number"},inputMode:{control:"select",options:["decimal","numeric","text","tel","none"]},disabled:{control:"boolean"}}};let n={name:"Spin button sizes",parameters:{controls:{disable:!0}},render:()=>(0,s.jsx)(o.J,{children:o.L.map(e=>(0,s.jsx)(o.R,{title:o.h(e),children:(0,s.jsx)(i.h,{size:e,"aria-label":"Weight in kg",min:0,max:50,step:.25,defaultValue:2.5})},e))})},d={args:{"aria-label":"Quantity",defaultValue:0,min:0,max:100,step:1,size:"md"}},m={args:{"aria-label":"Small spin button",defaultValue:5,min:0,max:50,step:1,size:"sm"}},u={args:{"aria-label":"Large spin button",defaultValue:10,min:0,max:100,step:5,size:"lg"}},p={args:{"aria-label":"Disabled field",defaultValue:42,disabled:!0,size:"md"}},c={args:{"aria-label":"Weight (kg)",defaultValue:1,min:0,max:10,step:.1,inputMode:"decimal",size:"md"}};function ControlledTemplate({defaultValue:e=25,value:a=e,onChange:r,...o}){let[l,n]=(0,t.useState)(a),[d,m]=(0,t.useState)(a);function handleChange(e){n(e),r?.(e)}return Object.is(d,a)||(m(a),n(a)),(0,s.jsxs)("div",{children:[(0,s.jsx)(i.h,{...o,value:l,onChange:handleChange}),(0,s.jsxs)("p",{style:{marginTop:8},children:["Value: ",l]})]})}let g={args:{"aria-label":"Controlled quantity",value:25,min:0,max:100,step:1},render:e=>(0,s.jsx)(ControlledTemplate,{...e})},b={render:()=>(0,s.jsx)(l.z,{title:()=>"Credit balance",control:({controlProps:e})=>(0,s.jsx)(i.h,{...e,defaultValue:1.5,step:.25})})},x={args:{"aria-label":"Scientific value",defaultValue:-2.5,step:.25,inputMode:"text",parseValue:Number},parameters:{docs:{description:{story:"A text keyboard hint permits signs and exponent syntax such as -2.5e1."}}}},S={args:d.args,globals:{theme:"light"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]},h={args:d.args,globals:{theme:"dark"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'Spin button sizes',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleGrid>\r
      {sizes.map(size => <Example key={size} title={exampleLabel(size)}>\r
          <SpinButton size={size} aria-label="Weight in kg" min={0} max={50} step={0.25} defaultValue={2.5} />\r
        </Example>)}\r
    </ExampleGrid>
}`,...n.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Quantity',
    defaultValue: 0,
    min: 0,
    max: 100,
    step: 1,
    size: 'md'
  }
}`,...d.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Small spin button',
    defaultValue: 5,
    min: 0,
    max: 50,
    step: 1,
    size: 'sm'
  }
}`,...m.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Large spin button',
    defaultValue: 10,
    min: 0,
    max: 100,
    step: 5,
    size: 'lg'
  }
}`,...u.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Disabled field',
    defaultValue: 42,
    disabled: true,
    size: 'md'
  }
}`,...p.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Weight (kg)',
    defaultValue: 1.0,
    min: 0,
    max: 10,
    step: 0.1,
    inputMode: 'decimal',
    size: 'md'
  }
}`,...c.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Controlled quantity',
    value: 25,
    min: 0,
    max: 100,
    step: 1
  },
  render: args => <ControlledTemplate {...args} />
}`,...g.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <FormField title={() => 'Credit balance'} control={({
    controlProps
  }) => <SpinButton {...controlProps} defaultValue={1.5} step={0.25} />} />
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Scientific value',
    defaultValue: -2.5,
    step: 0.25,
    inputMode: 'text',
    parseValue: Number
  },
  parameters: {
    docs: {
      description: {
        story: 'A text keyboard hint permits signs and exponent syntax such as -2.5e1.'
      }
    }
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: Default.args,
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
}`,...S.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: Default.args,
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
}`,...h.parameters?.docs?.source}}},r.d(a,{},{Controlled:g,DarkMode:h,DecimalStep:c,Default:d,DisabledState:p,Large:u,LightMode:S,NativeLabel:b,Showcase:n,SignedExponentEntry:x,Small:m,__namedExportsOrder:["Showcase","Default","Small","Large","DisabledState","DecimalStep","Controlled","NativeLabel","SignedExponentEntry","LightMode","DarkMode"]})},"./src/components/SpinButton/SpinButton.tsx"(e,a,r){r.d(a,{h:()=>d});var s=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=r("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),o=r("../ui-base/src/utilities/forwardRef/index.ts"),i=r("../ui-base/src/utilities/ariaInvalid.ts"),l=r("../ui-base/src/base/BaseNumberInput/BaseNumberInput.tsx"),n={spinButton:"spinButton-xfmNDopx60",invalid:"invalid-TMu_xfdy3G","size-sm":"size-sm-DRG2AYrLsj",sizeSm:"size-sm-DRG2AYrLsj","size-md":"size-md-GNABmxRuG7",sizeMd:"size-md-GNABmxRuG7","size-lg":"size-lg-m19m13ryfN",sizeLg:"size-lg-m19m13ryfN"};let d=o.R(function SpinButtonRender({ref:e,size:a="md",className:r,style:o,...d}){return(0,s.jsx)(l.l,{ref:e,className:t.A(n.spinButton,n[`size-${a}`],i.J(d["aria-invalid"])&&n.invalid,r),style:o,...d})});d.__docgenInfo={description:`Styled spin button — renders \`BaseNumberInput\` with size-based styles.

@example
\`\`\`tsx
<SpinButton
  aria-label="Quantity"
  value={qty}
  onChange={setQty}
  min={0}
  max={99}
  size="md"
/>
\`\`\``,methods:[],displayName:"SpinButton",props:{size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"Size variant — controls font size and button/input dimensions. @default 'md'",defaultValue:{value:"'md'",computed:!1}},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the root wrapper."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles applied to the root wrapper."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLInputElement"}],raw:"Ref<HTMLInputElement>"},description:""}},composes:["Omit"]}}}]);