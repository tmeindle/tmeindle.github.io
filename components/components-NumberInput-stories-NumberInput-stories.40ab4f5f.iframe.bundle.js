"use strict";(globalThis.rspackChunkui_components||=[]).push([["yu"],{"./src/components/NumberInput/stories/NumberInput.stories.tsx"(e,a,r){r.r(a),r.d(a,{Controlled:()=>z,DarkMode:()=>V,Default:()=>g,Disabled:()=>S,DraftAtBound:()=>k,Large:()=>y,LightMode:()=>C,LocalizedDecimal:()=>x,Showcase:()=>p,Small:()=>h,TextKeyboard:()=>v,WithPrefix:()=>b,WithSuffix:()=>f,__namedExportsOrder:()=>j,default:()=>c});var s=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=r("./stories/support/Examples.tsx"),o=r("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),n=r("../ui-base/src/utilities/forwardRef/index.ts"),l=r("../ui-base/src/internal/forms/ariaInvalid.ts"),d=r("../ui-base/src/components/BaseNumberInput/BaseNumberInput.tsx"),m={numberInput:"numberInput-tGFUacmzOl",invalid:"invalid-p1gTBD5UXs","size-sm":"size-sm-TXuIDqTIFY",sizeSm:"size-sm-TXuIDqTIFY","size-md":"size-md-Jj2cXecpfN",sizeMd:"size-md-Jj2cXecpfN","size-lg":"size-lg-FVW_zZCIjt",sizeLg:"size-lg-FVW_zZCIjt"};let u=n.R(function NumberInputRender({ref:e,size:a="md",className:r,style:t,...i}){return(0,s.jsx)(d.l,{ref:e,className:o.A(m.numberInput,m[`size-${a}`],l.J(i["aria-invalid"])&&m.invalid,r),style:t,...i})});var c={title:"Components/NumberInput",component:u,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"]},min:{control:"number"},max:{control:"number"},step:{control:"number"},inputMode:{control:"select",options:["decimal","numeric","text"]},disabled:{control:"boolean"}}};let p={name:"Number input sizes",parameters:{controls:{disable:!0}},render:()=>(0,s.jsx)(i.J,{children:i.L.map(e=>(0,s.jsx)(i.R,{title:i.h(e),children:(0,s.jsx)(u,{size:e,"aria-label":"Quantity",min:0,max:100,defaultValue:12})},e))})},g={args:{"aria-label":"Quantity",defaultValue:0,min:0,max:100,step:1,size:"md"}},b={args:{"aria-label":"Price in US dollars",defaultValue:10,min:0,prefix:()=>"$",size:"md"}},f={args:{"aria-label":"Weight in kilograms",defaultValue:5,min:0,suffix:()=>"kg",size:"md"}},x={args:{"aria-label":"Price in euros",defaultValue:10.5,min:0,step:.01,inputMode:"decimal",formatValue:e=>e.toFixed(2).replace(".",","),parseValue:e=>Number.parseFloat(e.replace(",",".")),prefix:()=>"€"}},v={args:{"aria-label":"Signed decimal amount",defaultValue:-10.5,step:.01,inputMode:"text"}},h={args:{"aria-label":"Small input",defaultValue:0,size:"sm"}},y={args:{"aria-label":"Large input",defaultValue:0,size:"lg"}},S={args:{"aria-label":"Disabled",defaultValue:42,disabled:!0,size:"md"}};function ControlledTemplate({defaultValue:e=25,value:a=e,onChange:r,...i}){let[o,n]=(0,t.useState)(a),[l,d]=(0,t.useState)(a);function handleChange(e){n(e),r?.(e)}return Object.is(l,a)||(d(a),n(a)),(0,s.jsxs)("div",{children:[(0,s.jsx)(u,{...i,value:o,onChange:handleChange}),(0,s.jsxs)("p",{style:{marginTop:8},children:["Value: ",o]})]})}let z={args:{"aria-label":"Price in US dollars",value:25,min:0,max:100,prefix:()=>"$"},render:e=>(0,s.jsx)(ControlledTemplate,{...e})};function DraftAtBoundTemplate({max:e=10,onChange:a,...r}){let[i,o]=(0,t.useState)(e);return(0,s.jsx)(u,{...r,value:i,max:e,onChange:e=>{o(e),a?.(e)}})}let k={args:{"aria-label":"Quantity",min:0,max:10},parameters:{controls:{exclude:["value","defaultValue"]}},render:e=>(0,s.jsx)(DraftAtBoundTemplate,{...e},e.max)},C={args:g.args,globals:{theme:"light"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]},V={args:g.args,globals:{theme:"dark"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]},j=["Showcase","Default","WithPrefix","WithSuffix","LocalizedDecimal","TextKeyboard","Small","Large","Disabled","Controlled","DraftAtBound","LightMode","DarkMode"];p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Number input sizes',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleGrid>
      {sizes.map((size) => (
        <Example key={size} title={exampleLabel(size)}>
          <NumberInput size={size} aria-label="Quantity" min={0} max={100} defaultValue={12} />
        </Example>
      ))}
    </ExampleGrid>
  ),
}`,...p.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Quantity',
    defaultValue: 0,
    min: 0,
    max: 100,
    step: 1,
    size: 'md',
  },
}`,...g.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Price in US dollars',
    defaultValue: 10,
    min: 0,
    prefix: () => '$',
    size: 'md',
  },
}`,...b.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Weight in kilograms',
    defaultValue: 5,
    min: 0,
    suffix: () => 'kg',
    size: 'md',
  },
}`,...f.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Price in euros',
    defaultValue: 10.5,
    min: 0,
    step: 0.01,
    inputMode: 'decimal',
    formatValue: (value) => value.toFixed(2).replace('.', ','),
    parseValue: (text) => Number.parseFloat(text.replace(',', '.')),
    prefix: () => '€',
  },
}`,...x.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Signed decimal amount',
    defaultValue: -10.5,
    step: 0.01,
    inputMode: 'text',
  },
}`,...v.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Small input',
    defaultValue: 0,
    size: 'sm',
  },
}`,...h.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Large input',
    defaultValue: 0,
    size: 'lg',
  },
}`,...y.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Disabled',
    defaultValue: 42,
    disabled: true,
    size: 'md',
  },
}`,...S.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Price in US dollars',
    value: 25,
    min: 0,
    max: 100,
    prefix: () => '$',
  },
  render: (args) => <ControlledTemplate {...args} />,
}`,...z.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: { 'aria-label': 'Quantity', min: 0, max: 10 },
  parameters: { controls: { exclude: ['value', 'defaultValue'] } },
  render: (args) => <DraftAtBoundTemplate key={args.max} {...args} />,
}`,...k.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: Default.args,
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
}`,...C.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: Default.args,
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
}`,...V.parameters?.docs?.source}}}},"../ui-base/src/hooks/useFormField/internal/useAccessibleNameWarning.ts"(e,a,r){var s=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),t=r("../ui-base/src/utilities/composeRefs/index.ts");function useAccessibleNameWarning(e,a,{id:r,ariaLabel:i,ariaLabelledby:o,ownedControlRefs:n},l){let d=(0,s.useRef)(null);return t.C(a,()=>d.current,[]),(0,s.useEffect)(function warnOnMissingAccessibleName(){},[e,r,i,o,l,n]),d}r.d(a,{},{T:useAccessibleNameWarning})},"../ui-base/src/internal/dom/isComposingKeyboardEvent.ts"(e,a,r){function isComposingKeyboardEvent(e){let a="nativeEvent"in e?e.nativeEvent:e;return a.isComposing||229===a.keyCode}r.d(a,{},{f:isComposingKeyboardEvent})},"../ui-base/src/internal/dom/resolveKeyboardCommand.ts"(e,a,r){var s=r("../ui-base/src/internal/dom/isComposingKeyboardEvent.ts");function keyboardBindings(e,a){return e.map(e=>({key:e,modifiers:a,command:e}))}function plainAndShiftBindings(e){return[...keyboardBindings(e),...keyboardBindings(e,["Shift"])]}let t=plainAndShiftBindings(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"]),i=plainAndShiftBindings(["Enter"," "]),o=keyboardBindings(["Escape"]);function matchKeyboardCommand(e,a){let r="nativeEvent"in e?e.nativeEvent:e;if(!r.getModifierState?.("AltGraph"))return a.find(({key:a,modifiers:r})=>a===e.key&&e.altKey===(r?.includes("Alt")??!1)&&e.ctrlKey===(r?.includes("Control")??!1)&&e.metaKey===(r?.includes("Meta")??!1)&&e.shiftKey===(r?.includes("Shift")??!1))?.command}function resolveKeyboardCommand(e,a){let r="nativeEvent"in e?e.nativeEvent:e;if(e.defaultPrevented||r.defaultPrevented||s.f(e))return{kind:"ignored"};let t=matchKeyboardCommand(e,a);return void 0===t?{kind:"unbound"}:{kind:"command",command:t}}r.d(a,{},{E:keyboardBindings,F:[{key:"ContextMenu",command:"openContextMenu"},{key:"F10",modifiers:["Shift"],command:"openContextMenu"}],L:resolveKeyboardCommand,W:matchKeyboardCommand,_:t,j:i,m:o,y:[{key:"Tab",command:"tabForward"},{key:"Tab",modifiers:["Shift"],command:"tabBackward"}]})},"../ui-base/src/internal/forms/ariaInvalid.ts"(e,a,r){function isAriaInvalid(e){return null!=e&&!1!==e&&"false"!==e}r.d(a,{},{J:isAriaInvalid})}}]);