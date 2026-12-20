"use strict";(globalThis.rspackChunkui_components||=[]).push([["2o"],{"./src/components/NumberInput/NumberInput.stories.tsx"(e,a,r){r.r(a),r.d(a,{Controlled:()=>v,DarkMode:()=>V,Default:()=>g,Disabled:()=>y,DraftAtBound:()=>I,Large:()=>S,LightMode:()=>j,LocalizedDecimal:()=>x,Showcase:()=>c,Small:()=>z,TextKeyboard:()=>h,WithPrefix:()=>b,WithSuffix:()=>f,__namedExportsOrder:()=>D,default:()=>p});var s=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=r("./.storybook/Examples.tsx"),l=r("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),o=r("../ui-base/src/utilities/forwardRef/index.ts"),d=r("../ui-base/src/utilities/ariaInvalid.ts"),n=r("../ui-base/src/base/BaseNumberInput/BaseNumberInput.tsx"),u={numberInput:"numberInput-tGFUacmzOl",invalid:"invalid-p1gTBD5UXs","size-sm":"size-sm-TXuIDqTIFY",sizeSm:"size-sm-TXuIDqTIFY","size-md":"size-md-Jj2cXecpfN",sizeMd:"size-md-Jj2cXecpfN","size-lg":"size-lg-FVW_zZCIjt",sizeLg:"size-lg-FVW_zZCIjt"};let m=o.R(function NumberInputRender({ref:e,size:a="md",className:r,style:t,...i}){return(0,s.jsx)(n.l,{ref:e,className:l.A(u.numberInput,u[`size-${a}`],d.J(i["aria-invalid"])&&u.invalid,r),style:t,...i})});m.__docgenInfo={description:`Styled number input — wraps \`BaseNumberInput\` with size-based styles
and themed visual design.

@example
\`\`\`tsx
<NumberInput
  aria-label="Quantity"
  value={qty}
  onChange={setQty}
  min={0}
  max={99}
  prefix={() => '$'}
  size="md"
/>
\`\`\``,methods:[],displayName:"NumberInput",props:{size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"Size variant — controls font size and dimensions. @default 'md'",defaultValue:{value:"'md'",computed:!1}},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the root wrapper."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles applied to the root wrapper."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLInputElement"}],raw:"Ref<HTMLInputElement>"},description:""}},composes:["Omit"]};var p={title:"Components/NumberInput",component:m,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"]},min:{control:"number"},max:{control:"number"},step:{control:"number"},inputMode:{control:"select",options:["decimal","numeric","text"]},disabled:{control:"boolean"}}};let c={name:"Number input sizes",parameters:{controls:{disable:!0}},render:()=>(0,s.jsx)(i.J,{children:i.L.map(e=>(0,s.jsx)(i.R,{title:i.h(e),children:(0,s.jsx)(m,{size:e,"aria-label":"Quantity",min:0,max:100,defaultValue:12})},e))})},g={args:{"aria-label":"Quantity",defaultValue:0,min:0,max:100,step:1,size:"md"}},b={args:{"aria-label":"Price",defaultValue:10,min:0,prefix:()=>"$",size:"md"}},f={args:{"aria-label":"Weight",defaultValue:5,min:0,suffix:()=>"kg",size:"md"}},x={args:{"aria-label":"Price in euros",defaultValue:10.5,min:0,step:.01,inputMode:"decimal",formatValue:e=>e.toFixed(2).replace(".",","),parseValue:e=>Number.parseFloat(e.replace(",",".")),prefix:()=>"€"}},h={args:{"aria-label":"Signed decimal amount",defaultValue:-10.5,step:.01,inputMode:"text"}},z={args:{"aria-label":"Small input",defaultValue:0,size:"sm"}},S={args:{"aria-label":"Large input",defaultValue:0,size:"lg"}},y={args:{"aria-label":"Disabled",defaultValue:42,disabled:!0,size:"md"}};function ControlledTemplate({defaultValue:e=25,value:a=e,onChange:r,...i}){let[l,o]=(0,t.useState)(a),[d,n]=(0,t.useState)(a);function handleChange(e){o(e),r?.(e)}return Object.is(d,a)||(n(a),o(a)),(0,s.jsxs)("div",{children:[(0,s.jsx)(m,{...i,value:l,onChange:handleChange}),(0,s.jsxs)("p",{style:{marginTop:8},children:["Value: ",l]})]})}let v={args:{"aria-label":"Controlled",value:25,min:0,max:100,prefix:()=>"$"},render:e=>(0,s.jsx)(ControlledTemplate,{...e})};function DraftAtBoundTemplate(){let[e,a]=(0,t.useState)(10);return(0,s.jsx)(m,{"aria-label":"Quantity",value:e,onChange:a,min:0,max:10})}let I={render:function RenderDraftAtBound(){return(0,s.jsx)(DraftAtBoundTemplate,{})}},j={args:g.args,globals:{theme:"light"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]},V={args:g.args,globals:{theme:"dark"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]},D=["Showcase","Default","WithPrefix","WithSuffix","LocalizedDecimal","TextKeyboard","Small","Large","Disabled","Controlled","DraftAtBound","LightMode","DarkMode"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Number input sizes',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleGrid>\r
      {sizes.map(size => <Example key={size} title={exampleLabel(size)}>\r
          <NumberInput size={size} aria-label="Quantity" min={0} max={100} defaultValue={12} />\r
        </Example>)}\r
    </ExampleGrid>
}`,...c.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Quantity',
    defaultValue: 0,
    min: 0,
    max: 100,
    step: 1,
    size: 'md'
  }
}`,...g.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Price',
    defaultValue: 10,
    min: 0,
    prefix: () => '$',
    size: 'md'
  }
}`,...b.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Weight',
    defaultValue: 5,
    min: 0,
    suffix: () => 'kg',
    size: 'md'
  }
}`,...f.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Price in euros',
    defaultValue: 10.5,
    min: 0,
    step: 0.01,
    inputMode: 'decimal',
    formatValue: value => value.toFixed(2).replace('.', ','),
    parseValue: text => Number.parseFloat(text.replace(',', '.')),
    prefix: () => '€'
  }
}`,...x.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Signed decimal amount',
    defaultValue: -10.5,
    step: 0.01,
    inputMode: 'text'
  }
}`,...h.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Small input',
    defaultValue: 0,
    size: 'sm'
  }
}`,...z.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Large input',
    defaultValue: 0,
    size: 'lg'
  }
}`,...S.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Disabled',
    defaultValue: 42,
    disabled: true,
    size: 'md'
  }
}`,...y.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Controlled',
    value: 25,
    min: 0,
    max: 100,
    prefix: () => '$'
  },
  render: args => <ControlledTemplate {...args} />
}`,...v.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: function RenderDraftAtBound() {
    return <DraftAtBoundTemplate />;
  }
}`,...I.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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
}`,...V.parameters?.docs?.source}}}},"../ui-base/src/internal/forms/SubmissionInput.tsx"(e,a,r){var s=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");let t=r("../ui-base/src/utilities/forwardRef/index.ts").R(function SubmissionInputRender({ref:e,type:a="hidden",...r}){return"text"===a?(0,s.jsx)("input",{...r,ref:e,type:"text",hidden:!0,readOnly:!0,tabIndex:-1,"aria-hidden":"true"}):(0,s.jsx)("input",{...r,ref:e,type:"hidden"})});t.__docgenInfo={description:"",methods:[],displayName:"SubmissionInput",props:{type:{defaultValue:{value:"'hidden'",computed:!1},required:!1}}},r.d(a,{},{v:t})}}]);