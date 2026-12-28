"use strict";(globalThis.rspackChunkui_base||=[]).push([["y4u"],{"./src/components/BaseSpinButton/stories/BaseSpinButton.stories.tsx"(e,a,r){r.r(a);var t=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),l=r("./src/components/BaseSpinButton/BaseSpinButton.tsx");a.default={title:"Base/BaseSpinButton",component:l.e,tags:["autodocs"],argTypes:{value:{control:"number"},min:{control:"number"},max:{control:"number"},step:{control:"number"},inputMode:{control:"select",options:["decimal","numeric","text","tel","none"]},disabled:{control:"boolean"},readOnly:{control:"boolean"}}};let o={args:{"aria-label":"Quantity",defaultValue:0,min:0,max:100,step:1}},n={args:{"aria-label":"Price",defaultValue:50,min:0,max:100,step:5}},i={args:{"aria-label":"Weight (kg)",defaultValue:1,min:0,max:10,step:.1,inputMode:"decimal"}},d={args:{"aria-label":"Disabled field",defaultValue:42,disabled:!0}},u={args:{"aria-label":"Read-only field",defaultValue:7,readOnly:!0}};function ControlledTemplate(){let[e,a]=(0,s.useState)(25);return(0,t.jsxs)("div",{children:[(0,t.jsx)(l.e,{"aria-label":"Controlled",value:e,onChange:a,min:0,max:100,step:1}),(0,t.jsxs)("p",{style:{marginTop:8},children:["Value: ",e]})]})}let c={parameters:{controls:{disable:!0}},render:()=>(0,t.jsx)(ControlledTemplate,{})};function FormattedTemplate(){let[e,a]=(0,s.useState)(50);return(0,t.jsx)(l.e,{"aria-label":"Percentage",value:e,onChange:a,min:0,max:100,step:1,formatValue:e=>`${e}%`,parseValue:e=>parseFloat(e.replace("%","")),inputMode:"text","aria-valuetext":e=>`${e} percent`})}let p={parameters:{controls:{disable:!0}},render:()=>(0,t.jsx)(FormattedTemplate,{})};function NativeLabelTemplate(e){let a=(0,s.useId)();return(0,t.jsxs)("div",{style:{display:"grid",gap:8},children:[(0,t.jsx)("label",{htmlFor:a,children:"Credit balance"}),(0,t.jsx)(l.e,{...e,id:a})]})}let m={args:{defaultValue:1.5,step:.25},render:e=>(0,t.jsx)(NativeLabelTemplate,{...e})},b={args:{"aria-label":"Scientific value",defaultValue:-2.5,step:.25,inputMode:"text",parseValue:Number},parameters:{docs:{description:{story:"A text keyboard hint permits signs and exponent syntax such as -2.5e1."}}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Quantity',
    defaultValue: 0,
    min: 0,
    max: 100,
    step: 1,
  },
}`,...o.parameters?.docs?.source}}},n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Price',
    defaultValue: 50,
    min: 0,
    max: 100,
    step: 5,
  },
}`,...n.parameters?.docs?.source}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Weight (kg)',
    defaultValue: 1.0,
    min: 0,
    max: 10,
    step: 0.1,
    inputMode: 'decimal',
  },
}`,...i.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Disabled field',
    defaultValue: 42,
    disabled: true,
  },
}`,...d.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Read-only field',
    defaultValue: 7,
    readOnly: true,
  },
}`,...u.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => <ControlledTemplate />,
}`,...c.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => <FormattedTemplate />,
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { defaultValue: 1.5, step: 0.25 },
  render: (args) => <NativeLabelTemplate {...args} />,
}`,...m.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Scientific value',
    defaultValue: -2.5,
    step: 0.25,
    inputMode: 'text',
    parseValue: Number,
  },
  parameters: {
    docs: { description: { story: 'A text keyboard hint permits signs and exponent syntax such as -2.5e1.' } },
  },
}`,...b.parameters?.docs?.source}}},r.d(a,{},{Controlled:c,DecimalStep:i,Default:o,Disabled:d,FormattedValue:p,NativeLabel:m,ReadOnly:u,SignedExponentEntry:b,WithMinMax:n,__namedExportsOrder:["Default","WithMinMax","DecimalStep","Disabled","ReadOnly","Controlled","FormattedValue","NativeLabel","SignedExponentEntry"]})}}]);