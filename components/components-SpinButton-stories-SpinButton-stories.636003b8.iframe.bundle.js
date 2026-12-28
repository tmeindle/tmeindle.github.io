"use strict";(globalThis.rspackChunkui_components||=[]).push([["u"],{"./src/components/SpinButton/stories/SpinButton.stories.tsx"(e,a,r){r.r(a);var t=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=r("./stories/support/Examples.tsx"),i=r("./src/components/SpinButton/SpinButton.tsx"),o=r("./src/components/FormField/FormField.tsx");a.default={title:"Components/SpinButton",component:i.h,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"]},min:{control:"number"},max:{control:"number"},step:{control:"number"},inputMode:{control:"select",options:["decimal","numeric","text","tel","none"]},disabled:{control:"boolean"}}};let d={name:"Spin button sizes",parameters:{controls:{disable:!0}},render:()=>(0,t.jsx)(n.J,{children:n.L.map(e=>(0,t.jsx)(n.R,{title:n.h(e),children:(0,t.jsx)(i.h,{size:e,"aria-label":"Weight in kg",min:0,max:50,step:.25,defaultValue:2.5})},e))})},l={args:{"aria-label":"Quantity",defaultValue:0,min:0,max:100,step:1,size:"md"}},m={args:{"aria-label":"Small spin button",defaultValue:5,min:0,max:50,step:1,size:"sm"}},u={args:{"aria-label":"Large spin button",defaultValue:10,min:0,max:100,step:5,size:"lg"}},c={args:{"aria-label":"Disabled field",defaultValue:42,disabled:!0,size:"md"}},p={args:{"aria-label":"Weight (kg)",defaultValue:1,min:0,max:10,step:.1,inputMode:"decimal",size:"md"}};function ControlledTemplate({defaultValue:e=25,value:a=e,onChange:r,...n}){let[o,d]=(0,s.useState)(a),[l,m]=(0,s.useState)(a);function handleChange(e){d(e),r?.(e)}return Object.is(l,a)||(m(a),d(a)),(0,t.jsxs)("div",{children:[(0,t.jsx)(i.h,{...n,value:o,onChange:handleChange}),(0,t.jsxs)("p",{style:{marginTop:8},children:["Value: ",o]})]})}let b={args:{"aria-label":"Controlled quantity",value:25,min:0,max:100,step:1},render:e=>(0,t.jsx)(ControlledTemplate,{...e})},g={args:{defaultValue:1.5,step:.25},render:e=>(0,t.jsx)(o.z,{title:()=>"Credit balance",disabled:e.disabled,readOnly:e.readOnly,required:e.required,"aria-invalid":e["aria-invalid"],control:({controlProps:a})=>(0,t.jsx)(i.h,{...e,...a})})},x={args:{"aria-label":"Scientific value",defaultValue:-2.5,step:.25,inputMode:"text",parseValue:Number},parameters:{docs:{description:{story:"A text keyboard hint permits signs and exponent syntax such as -2.5e1."}}}},f={args:l.args,globals:{theme:"light"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]},h={args:l.args,globals:{theme:"dark"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Spin button sizes',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleGrid>
      {sizes.map((size) => (
        <Example key={size} title={exampleLabel(size)}>
          <SpinButton size={size} aria-label="Weight in kg" min={0} max={50} step={0.25} defaultValue={2.5} />
        </Example>
      ))}
    </ExampleGrid>
  ),
}`,...d.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Quantity',
    defaultValue: 0,
    min: 0,
    max: 100,
    step: 1,
    size: 'md',
  },
}`,...l.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Small spin button',
    defaultValue: 5,
    min: 0,
    max: 50,
    step: 1,
    size: 'sm',
  },
}`,...m.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Large spin button',
    defaultValue: 10,
    min: 0,
    max: 100,
    step: 5,
    size: 'lg',
  },
}`,...u.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Disabled field',
    defaultValue: 42,
    disabled: true,
    size: 'md',
  },
}`,...c.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Weight (kg)',
    defaultValue: 1.0,
    min: 0,
    max: 10,
    step: 0.1,
    inputMode: 'decimal',
    size: 'md',
  },
}`,...p.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Controlled quantity',
    value: 25,
    min: 0,
    max: 100,
    step: 1,
  },
  render: (args) => <ControlledTemplate {...args} />,
}`,...b.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: { defaultValue: 1.5, step: 0.25 },
  render: (args) => (
    <FormField
      title={() => 'Credit balance'}
      disabled={args.disabled}
      readOnly={args.readOnly}
      required={args.required}
      aria-invalid={args['aria-invalid']}
      control={({ controlProps }) => <SpinButton {...args} {...controlProps} />}
    />
  ),
}`,...g.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}},r.d(a,{},{Controlled:b,DarkMode:h,DecimalStep:p,Default:l,DisabledState:c,Large:u,LightMode:f,NativeLabel:g,Showcase:d,SignedExponentEntry:x,Small:m,__namedExportsOrder:["Showcase","Default","Small","Large","DisabledState","DecimalStep","Controlled","NativeLabel","SignedExponentEntry","LightMode","DarkMode"]})},"../ui-base/src/components/BaseLabel/BaseLabel.tsx"(e,a,r){r.d(a,{y:()=>n});var t=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=r("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");let n=r("../ui-base/src/utilities/forwardRef/index.ts").R(function BaseLabelRender({ref:e,htmlFor:a,children:r,required:n=!1,requiredIndicator:i,description:o,descriptionId:d,id:l,className:m,style:u,"data-part":c}){let p=s.A("label-ABj5ogmAuk",m);return(0,t.jsxs)("label",{ref:e,htmlFor:a,id:l,className:p,style:u,"data-part":c,children:[(0,t.jsxs)("span",{className:"text-CrwPd8JCAc",children:[r,n&&(0,t.jsx)("span",{className:"requiredIndicator-CtALPwX2ID","data-part":"required-indicator","aria-hidden":"true",children:null!=i?i():"*"})]}),null!=o&&(0,t.jsx)("span",{id:d,className:"description-PlbKciNvs3","data-part":"description",children:o()})]})})},"../ui-base/src/components/FieldStatus/FieldStatus.tsx"(e,a,r){var t=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");let s=r("../ui-base/src/utilities/forwardRef/index.ts").R(function FieldStatusRender({ref:e,tone:a="neutral",...r}){return(0,t.jsx)("div",{...r,ref:e,"data-part":"status","data-tone":a})});r.d(a,{},{v:s})},"../ui-base/src/components/FieldText/FieldText.tsx"(e,a,r){var t=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");let s=r("../ui-base/src/utilities/forwardRef/index.ts").R(function FieldTextRender({ref:e,part:a="description",...r}){return(0,t.jsx)("div",{...r,ref:e,"data-part":a})});r.d(a,{},{c:s})},"../ui-base/src/hooks/useFormField/internal/useAccessibleNameWarning.ts"(e,a,r){var t=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=r("../ui-base/src/utilities/composeRefs/index.ts");function useAccessibleNameWarning(e,a,{id:r,ariaLabel:n,ariaLabelledby:i,ownedControlRefs:o},d){let l=(0,t.useRef)(null);return s.C(a,()=>l.current,[]),(0,t.useEffect)(function warnOnMissingAccessibleName(){},[e,r,n,i,d,o]),l}r.d(a,{},{T:useAccessibleNameWarning})},"../ui-base/src/internal/dom/isComposingKeyboardEvent.ts"(e,a,r){function isComposingKeyboardEvent(e){let a="nativeEvent"in e?e.nativeEvent:e;return a.isComposing||229===a.keyCode}r.d(a,{},{f:isComposingKeyboardEvent})},"../ui-base/src/internal/dom/resolveKeyboardCommand.ts"(e,a,r){var t=r("../ui-base/src/internal/dom/isComposingKeyboardEvent.ts");function keyboardBindings(e,a){return e.map(e=>({key:e,modifiers:a,command:e}))}function plainAndShiftBindings(e){return[...keyboardBindings(e),...keyboardBindings(e,["Shift"])]}let s=plainAndShiftBindings(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"]),n=plainAndShiftBindings(["Enter"," "]),i=keyboardBindings(["Escape"]);function matchKeyboardCommand(e,a){let r="nativeEvent"in e?e.nativeEvent:e;if(!r.getModifierState?.("AltGraph"))return a.find(({key:a,modifiers:r})=>a===e.key&&e.altKey===(r?.includes("Alt")??!1)&&e.ctrlKey===(r?.includes("Control")??!1)&&e.metaKey===(r?.includes("Meta")??!1)&&e.shiftKey===(r?.includes("Shift")??!1))?.command}function resolveKeyboardCommand(e,a){let r="nativeEvent"in e?e.nativeEvent:e;if(e.defaultPrevented||r.defaultPrevented||t.f(e))return{kind:"ignored"};let s=matchKeyboardCommand(e,a);return void 0===s?{kind:"unbound"}:{kind:"command",command:s}}r.d(a,{},{E:keyboardBindings,F:[{key:"ContextMenu",command:"openContextMenu"},{key:"F10",modifiers:["Shift"],command:"openContextMenu"}],L:resolveKeyboardCommand,W:matchKeyboardCommand,_:s,j:n,m:i,y:[{key:"Tab",command:"tabForward"},{key:"Tab",modifiers:["Shift"],command:"tabBackward"}]})},"../ui-base/src/internal/forms/ariaInvalid.ts"(e,a,r){function isAriaInvalid(e){return null!=e&&!1!==e&&"false"!==e}r.d(a,{},{J:isAriaInvalid})},"../ui-base/src/internal/forms/hasSlotContent.ts"(e,a,r){var t=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");function hasSlotContent(e){return null!=e&&"boolean"!=typeof e&&""!==e&&(Array.isArray(e)?e.some(hasSlotContent):!(0,t.isValidElement)(e)||e.type!==t.Fragment||hasSlotContent(e.props.children))}r.d(a,{},{A:hasSlotContent})},"./src/components/FormField/FormField.tsx"(e,a,r){r.d(a,{z:()=>x});var t=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=r("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),n=r("../ui-base/src/utilities/forwardRef/index.ts"),i=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=r("../ui-base/src/internal/forms/hasSlotContent.ts"),d=r("../ui-base/src/internal/forms/SubmissionInput.tsx"),l=r("../ui-base/src/utilities/composeRefs/index.ts"),m=r("../ui-base/src/components/BaseLabel/BaseLabel.tsx");let u=n.R(function FieldLabelRender({ref:e,mode:a,htmlFor:r,required:s,children:n,...i}){let o=l.s(e,void 0);return"aria"===a?(0,t.jsxs)("div",{...i,ref:o,"data-part":"title",children:[n,s&&(0,t.jsx)("span",{"aria-hidden":"true","data-part":"required-indicator",children:"*"})]}):(0,t.jsx)(m.y,{...i,ref:o,htmlFor:r,required:s,"data-part":"title",children:n})});var c=r("../ui-base/src/components/FieldStatus/FieldStatus.tsx"),p=r("../ui-base/src/components/FieldText/FieldText.tsx");let b=["title","description","control","helper","status"];function validateOrder(e){let a=new Set(e);if(Array.from(a).some(e=>!b.includes(e)))throw Error("FormField order contains an unknown slot.");if(a.size!==e.length||!a.has("control"))throw Error("FormField order requires a single control slot and unique slot names.")}let g=n.R(function BaseFormFieldRender({ref:e,title:a,description:r,control:n,helper:l,status:m,order:g=b,labelMode:x="native",statusTone:f="neutral",required:h=!1,disabled:v=!1,readOnly:y=!1,submission:S,id:j,className:k,style:C,"aria-label":F,"aria-labelledby":z,"aria-describedby":A,"aria-invalid":B}){let R,_=(0,i.useId)(),E=`form-field-${_}`;validateOrder(g);let N=new Set(A?.split(/[\t\n\f\r ]+/).filter(Boolean)),w={},L={title:()=>a?.({required:h}),description:r,helper:l,status:m};g.forEach(e=>{if("control"===e)return;let a=L[e]?.();if(!o.A(a))return;let r=`form-field-${e}-${_}`;if("title"===e){R=r,w.title=(0,t.jsx)(u,{..."native"===x?{htmlFor:E}:{mode:"aria"},id:r,required:h,children:a},e);return}N.add(r),w[e]="status"===e?(0,t.jsx)(c.v,{id:r,tone:f,children:a},e):(0,t.jsx)(p.c,{id:r,part:e,children:a},e)}),w.control=(0,t.jsx)("div",{"data-part":"control",children:n({controlProps:{id:E,"aria-label":F,"aria-labelledby":z??("aria"===x?R:void 0),"aria-describedby":Array.from(N).join(" ")||void 0,"aria-invalid":B,disabled:v,readOnly:y}})},"control");let V=new Map,M=S?.entries.map(({name:e,value:a})=>{let r=V.get(e)??0;return V.set(e,r+1),(0,t.jsx)(d.v,{name:e,value:a,form:S.form,disabled:v},JSON.stringify([e,r]))});return(0,t.jsxs)("div",{ref:e,id:j,className:s.A("root-r8gqJ8PgL8",k),style:C,children:[g.map(e=>w[e]),M]})}),x=n.R(function FormFieldRender({ref:e,className:a,...r}){return(0,t.jsx)(g,{ref:e,className:s.A("root-xbWJR_TGgT",a),...r})})},"./src/components/SpinButton/SpinButton.tsx"(e,a,r){r.d(a,{h:()=>l});var t=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=r("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),n=r("../ui-base/src/utilities/forwardRef/index.ts"),i=r("../ui-base/src/internal/forms/ariaInvalid.ts"),o=r("../ui-base/src/components/BaseNumberInput/BaseNumberInput.tsx"),d={spinButton:"spinButton-xfmNDopx60",invalid:"invalid-TMu_xfdy3G","size-sm":"size-sm-DRG2AYrLsj",sizeSm:"size-sm-DRG2AYrLsj","size-md":"size-md-GNABmxRuG7",sizeMd:"size-md-GNABmxRuG7","size-lg":"size-lg-m19m13ryfN",sizeLg:"size-lg-m19m13ryfN"};let l=n.R(function SpinButtonRender({ref:e,size:a="md",className:r,style:n,...l}){return(0,t.jsx)(o.l,{ref:e,className:s.A(d.spinButton,d[`size-${a}`],i.J(l["aria-invalid"])&&d.invalid,r),style:n,...l})})}}]);