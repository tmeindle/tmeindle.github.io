"use strict";(globalThis.rspackChunkui_base||=[]).push([["zu"],{"./src/base/BaseNumberInput/BaseNumberInput.stories.tsx"(e,t,a){a.r(t),a.d(t,{Default:()=>y,Disabled:()=>P,DraftAtBound:()=>V,LocalizedDecimal:()=>D,TextKeyboard:()=>B,WithPrefix:()=>C,WithPrefixAndSuffix:()=>I,WithSuffix:()=>S,__namedExportsOrder:()=>R,default:()=>v});var n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),l=a("./src/utilities/composedTree.ts"),u=a("./src/utilities/forwardRef/index.ts"),o=a("./src/utilities/composeRefs/index.ts"),c=a("./src/utilities/focusability.ts"),d=a("./src/hooks/useControlledValue/useControlledValue.ts"),p=a("./src/hooks/useCommittedRef.ts"),m=a("./src/base/BaseSpinButton/BaseSpinButton.tsx"),f=a("./src/base/BaseSpinButton/numberUtils.ts"),b=a("./src/base/BaseSpinButton/SpinButtonResetContext.ts"),x=a("./src/base/BaseSpinButton/SpinButtonStepControllerContext.ts"),g="button-Q5LSdUwtEV";function ownsAvailableEditorFocus(e){let t=l._(e);return(9===l.c(t)||null!==l.M(t))&&l.n(t)===e&&c.K(e)}function snapshotEditorFocus(e){let t=[],a=l._(e);for(;9===l.c(a)||null!==l.M(a);){let e=a;t.push({root:e,active:l.n(e)});let n=l.M(a);if(!n)break;a=l._(n)}return t}let h=u.R(function BaseNumberInputRender({ref:e,prefix:t,suffix:a,className:u,style:c,disabled:h=!1,readOnly:v=!1,value:y,defaultValue:C,min:S,max:D,step:B=1,onChange:I,...P}){let V=(0,s.useRef)(null),R=(0,s.useRef)(null),N=(0,s.useRef)(null),A=(0,s.useRef)(null),k=(0,s.useRef)(null),[w,j]=(0,s.useState)({canDecrement:!1,canIncrement:!1}),T=(0,s.useCallback)(e=>(A.current=e,()=>{A.current===e&&(A.current=null,j({canDecrement:!1,canIncrement:!1}))}),[]),_=(0,s.useCallback)(e=>{j(t=>t.canDecrement===e.canDecrement&&t.canIncrement===e.canIncrement?t:e)},[]),E=(0,s.useMemo)(()=>({stepButtonRefs:[R,N],register:T,notifyAvailabilityChange:_}),[T,_]),{value:O,onChange:F,reset:M}=d.j({value:y,defaultValue:C??0,onChange:I,isDisabled:h}),W=f.J(O??C??0,B,S,D),q=(0,s.useMemo)(()=>({controlled:void 0!==y,defaultValue:y??C??0,reset:M}),[y,C,M]);o.C(e,()=>V.current,[]);let U=p.R({disabled:h,readOnly:v});(0,s.useLayoutEffect)(function releasePointerStepOwnership(){return()=>{k.current=null}},[]);let L=(0,s.useCallback)(e=>{e||(k.current=null)},[]),Q=o.s(R,L),$=o.s(N,L),z=(0,s.useCallback)(e=>{k.current=null;let t=V.current,a=A.current;0===e.button&&e.isPrimary&&t?.isConnected&&a&&(k.current={button:e.currentTarget,pointerId:e.pointerId,input:t,controller:a,awaitingDraft:ownsAvailableEditorFocus(t)&&a.hasDraft(),canceled:!1,released:!1})},[]),K=(0,s.useCallback)(e=>{let t=k.current;t&&(t.released=0===e.button&&e.isPrimary&&e.pointerId===t.pointerId&&e.currentTarget===t.button&&t.button.isConnected&&t.input.isConnected&&V.current===t.input&&A.current===t.controller)},[]),G=(0,s.useCallback)(e=>{k.current?.pointerId===e.pointerId&&(k.current=null)},[]),H=(0,s.useCallback)(e=>{let t=k.current,a=t?.awaitingDraft&&!t.controller.hasDraft()?t:null,n=a?snapshotEditorFocus(a.input):[];a&&(a.awaitingDraft=!1),F(e),a&&!ownsAvailableEditorFocus(a.input)&&n.some(({root:e,active:t})=>l.n(e)!==t)&&(a.canceled=!0)},[F]),Y=(0,s.useCallback)((e,t)=>{let a=k.current;k.current=null;let n=!(t.detail>0)||a?.button!==t.currentTarget||!a.released||"pointerId"in t.nativeEvent&&t.nativeEvent.pointerId!==a.pointerId?null:a;A.current?.settleResets();let s=V.current,i=A.current;if(n&&(n.canceled||n.input!==s||n.controller!==i)||!s?.isConnected||s.matches(":disabled")||s.readOnly||U.current.disabled||U.current.readOnly||!i?.canStep(e)||(s.focus(),i.settleResets(),V.current!==s||!s.isConnected||s.readOnly||!ownsAvailableEditorFocus(s)))return;let l=U.current;l.disabled||l.readOnly||A.current!==i||i.canStep(e)&&i.finishDraft(()=>{if(i.settleResets(),V.current!==s||!s.isConnected||s.readOnly||!ownsAvailableEditorFocus(s)||A.current!==i||i.hasDraft())return;let t=U.current;!t.disabled&&!t.readOnly&&i.canStep(e)&&i.step(e)})},[U]),J=(0,s.useCallback)(e=>Y(-1,e),[Y]),X=(0,s.useCallback)(e=>Y(1,e),[Y]);return(0,n.jsxs)("div",{className:i.A("numberInput-faY5YWluRE",u),style:c,"data-disabled":h||void 0,children:[(0,n.jsx)("button",{ref:Q,type:"button",className:g,tabIndex:-1,"aria-label":"Decrease value","data-part":"step-button",disabled:h||v||!w.canDecrement,onPointerDownCapture:z,onPointerUpCapture:K,onPointerCancel:G,onClick:J,children:"−"}),null!=t&&(0,n.jsx)("span",{className:"prefix-uBcagRE_iZ","aria-hidden":"true",children:t()}),(0,n.jsx)(b.F.Provider,{value:q,children:(0,n.jsx)(x.U.Provider,{value:E,children:(0,n.jsx)(m.e,{ref:V,className:"input-Wj_EOVOjPu",value:W,min:S,max:D,step:B,disabled:h,readOnly:v,onChange:H,...P})})}),null!=a&&(0,n.jsx)("span",{className:"suffix-DUIgGexTXA","aria-hidden":"true",children:a()}),(0,n.jsx)("button",{ref:$,type:"button",className:g,tabIndex:-1,"aria-label":"Increase value","data-part":"step-button",disabled:h||v||!w.canIncrement,onPointerDownCapture:z,onPointerUpCapture:K,onPointerCancel:G,onClick:X,children:"+"})]})});h.__docgenInfo={description:`Unstyled number input primitive.

Wraps \`BaseSpinButton\` with optional prefix/suffix adornments and
increment/decrement buttons. Implements the W3C APG Spinbutton pattern.
Button availability follows the editor's visible finite draft, and activation
consumes any remaining draft before stepping from the accepted number.

Prefix and suffix elements are \`aria-hidden="true"\` — the \`aria-label\` or
\`aria-valuetext\` on the spinbutton conveys the semantic meaning.

@example
\`\`\`tsx
<BaseNumberInput
  aria-label="Price"
  prefix={() => '$'}
  value={price}
  onChange={setPrice}
  min={0}
  step={0.01}
/>
\`\`\``,methods:[],displayName:"BaseNumberInput",props:{prefix:{required:!1,tsType:{name:"signature",type:"function",raw:"() => ReactNode",signature:{arguments:[],return:{name:"ReactNode"}}},description:'Noninteractive content before the input (e.g., "$"). Decorative — `aria-hidden`.'},suffix:{required:!1,tsType:{name:"signature",type:"function",raw:"() => ReactNode",signature:{arguments:[],return:{name:"ReactNode"}}},description:'Noninteractive content after the input (e.g., "kg"). Decorative — `aria-hidden`.'},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the root wrapper element."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles on the root wrapper element."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLInputElement"}],raw:"Ref<HTMLInputElement>"},description:""},disabled:{defaultValue:{value:"false",computed:!1},required:!1},readOnly:{defaultValue:{value:"false",computed:!1},required:!1},step:{defaultValue:{value:"1",computed:!1},required:!1}},composes:["Omit"]};var v={title:"Base/BaseNumberInput",component:h,tags:["autodocs"],argTypes:{min:{control:"number"},max:{control:"number"},step:{control:"number"},inputMode:{control:"select",options:["decimal","numeric","text"]},disabled:{control:"boolean"}}};let y={args:{"aria-label":"Quantity",defaultValue:0,min:0,max:100,step:1}},C={args:{"aria-label":"Price",defaultValue:10,min:0,prefix:()=>"$"}},S={args:{"aria-label":"Weight",defaultValue:5,min:0,suffix:()=>"kg"}},D={args:{"aria-label":"Price in euros",defaultValue:10.5,min:0,step:.01,inputMode:"decimal",formatValue:e=>e.toFixed(2).replace(".",","),parseValue:e=>Number.parseFloat(e.replace(",",".")),prefix:()=>"€"}},B={args:{"aria-label":"Signed decimal amount",defaultValue:-10.5,step:.01,inputMode:"text"}},I={args:{"aria-label":"Percentage",defaultValue:50,min:0,max:100,prefix:()=>"~",suffix:()=>"%"}},P={args:{"aria-label":"Disabled",defaultValue:42,disabled:!0}};function DraftAtBoundTemplate(){let[e,t]=(0,s.useState)(10);return(0,n.jsx)(h,{"aria-label":"Quantity",value:e,onChange:t,min:0,max:10})}let V={render:function RenderDraftAtBound(){return(0,n.jsx)(DraftAtBoundTemplate,{})}},R=["Default","WithPrefix","WithSuffix","LocalizedDecimal","TextKeyboard","WithPrefixAndSuffix","Disabled","DraftAtBound"];y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Quantity',
    defaultValue: 0,
    min: 0,
    max: 100,
    step: 1
  }
}`,...y.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Price',
    defaultValue: 10,
    min: 0,
    prefix: () => '$'
  }
}`,...C.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Weight',
    defaultValue: 5,
    min: 0,
    suffix: () => 'kg'
  }
}`,...S.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Signed decimal amount',
    defaultValue: -10.5,
    step: 0.01,
    inputMode: 'text'
  }
}`,...B.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Percentage',
    defaultValue: 50,
    min: 0,
    max: 100,
    prefix: () => '~',
    suffix: () => '%'
  }
}`,...I.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Disabled',
    defaultValue: 42,
    disabled: true
  }
}`,...P.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: function RenderDraftAtBound() {
    return <DraftAtBoundTemplate />;
  }
}`,...V.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,t){function r(e){var t,a,n="";if("string"==typeof e||"number"==typeof e)n+=e;else if("object"==typeof e)if(Array.isArray(e)){var s=e.length;for(t=0;t<s;t++)e[t]&&(a=r(e[t]))&&(n&&(n+=" "),n+=a)}else for(a in e)e[a]&&(n&&(n+=" "),n+=a);return n}t.A=function clsx(){for(var e,t,a=0,n="",s=arguments.length;a<s;a++)(e=arguments[a])&&(t=r(e))&&(n&&(n+=" "),n+=t);return n}}}]);