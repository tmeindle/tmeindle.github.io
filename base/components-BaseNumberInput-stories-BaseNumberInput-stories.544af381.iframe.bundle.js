"use strict";(globalThis.rspackChunkui_base||=[]).push([["jm"],{"./src/components/BaseNumberInput/stories/BaseNumberInput.stories.tsx"(e,a,t){t.r(a),t.d(a,{Default:()=>v,Disabled:()=>V,DraftAtBound:()=>k,LocalizedDecimal:()=>D,TextKeyboard:()=>B,WithPrefix:()=>S,WithPrefixAndSuffix:()=>I,WithSuffix:()=>y,__namedExportsOrder:()=>A,default:()=>h});var n=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),l=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),o=t("./src/internal/dom/composedTree.ts"),u=t("./src/utilities/forwardRef/index.ts"),i=t("./src/utilities/composeRefs/index.ts"),c=t("./src/internal/dom/focusability.ts"),d=t("./src/hooks/useControlledValue/useControlledValue.ts"),m=t("./src/internal/react/useCommittedRef.ts"),p=t("./src/components/BaseSpinButton/BaseSpinButton.tsx"),f=t("./src/components/BaseSpinButton/internal/numberUtils.ts"),b=t("./src/components/BaseSpinButton/internal/SpinButtonResetContext.ts"),x=t("./src/components/BaseSpinButton/internal/SpinButtonStepControllerContext.ts"),g="button-AHOBBbBt03";function ownsAvailableEditorFocus(e){let a=o._(e);return(9===o.c(a)||null!==o.M(a))&&o.n(a)===e&&c.K(e)}function snapshotEditorFocus(e){let a=[],t=o._(e);for(;9===o.c(t)||null!==o.M(t);){let e=t;a.push({root:e,active:o.n(e)});let n=o.M(t);if(!n)break;t=o._(n)}return a}let C=u.R(function BaseNumberInputRender({ref:e,prefix:a,suffix:t,className:u,style:c,disabled:C=!1,readOnly:h=!1,value:v,defaultValue:S,min:y,max:D,step:B=1,onChange:I,...V}){let k=(0,s.useRef)(null),A=(0,s.useRef)(null),j=(0,s.useRef)(null),P=(0,s.useRef)(null),R=(0,s.useRef)(null),[_,w]=(0,s.useState)({canDecrement:!1,canIncrement:!1}),E=(0,s.useCallback)(e=>(P.current=e,()=>{P.current===e&&(P.current=null,w({canDecrement:!1,canIncrement:!1}))}),[]),F=(0,s.useCallback)(e=>{w(a=>a.canDecrement===e.canDecrement&&a.canIncrement===e.canIncrement?a:e)},[]),N=(0,s.useMemo)(()=>({stepButtonRefs:[A,j],register:E,notifyAvailabilityChange:F}),[E,F]),{value:O,onChange:M,reset:T}=d.j({value:v,defaultValue:S??0,onChange:I,isDisabled:C}),W=f.J(O??S??0,B,y,D),U=(0,s.useMemo)(()=>({controlled:void 0!==v,defaultValue:v??S??0,reset:T}),[v,S,T]);i.C(e,()=>k.current,[]);let L=m.R({disabled:C,readOnly:h});(0,s.useLayoutEffect)(function releasePointerStepOwnership(){return()=>{R.current=null}},[]);let Q=(0,s.useCallback)(e=>{e||(R.current=null)},[]),z=i.s(A,Q),K=i.s(j,Q),H=(0,s.useCallback)(e=>{R.current=null;let a=k.current,t=P.current;0===e.button&&e.isPrimary&&a?.isConnected&&t&&(R.current={button:e.currentTarget,pointerId:e.pointerId,input:a,controller:t,awaitingDraft:ownsAvailableEditorFocus(a)&&t.hasDraft(),canceled:!1,released:!1})},[]),$=(0,s.useCallback)(e=>{let a=R.current;a&&(a.released=0===e.button&&e.isPrimary&&e.pointerId===a.pointerId&&e.currentTarget===a.button&&a.button.isConnected&&a.input.isConnected&&k.current===a.input&&P.current===a.controller)},[]),G=(0,s.useCallback)(e=>{R.current?.pointerId===e.pointerId&&(R.current=null)},[]),J=(0,s.useCallback)(e=>{let a=R.current,t=a?.awaitingDraft&&!a.controller.hasDraft()?a:null,n=t?snapshotEditorFocus(t.input):[];t&&(t.awaitingDraft=!1),M(e),t&&!ownsAvailableEditorFocus(t.input)&&n.some(({root:e,active:a})=>o.n(e)!==a)&&(t.canceled=!0)},[M]),X=(0,s.useCallback)((e,a)=>{let t=R.current;R.current=null;let n=!(a.detail>0)||t?.button!==a.currentTarget||!t.released||"pointerId"in a.nativeEvent&&a.nativeEvent.pointerId!==t.pointerId?null:t;P.current?.settleResets();let s=k.current,l=P.current;if(n&&(n.canceled||n.input!==s||n.controller!==l)||!s?.isConnected||s.matches(":disabled")||s.readOnly||L.current.disabled||L.current.readOnly||!l?.canStep(e)||(s.focus(),l.settleResets(),k.current!==s||!s.isConnected||s.readOnly||!ownsAvailableEditorFocus(s)))return;let o=L.current;o.disabled||o.readOnly||P.current!==l||l.canStep(e)&&l.finishDraft(()=>{if(l.settleResets(),k.current!==s||!s.isConnected||s.readOnly||!ownsAvailableEditorFocus(s)||P.current!==l||l.hasDraft())return;let a=L.current;!a.disabled&&!a.readOnly&&l.canStep(e)&&l.step(e)})},[L]),Y=(0,s.useCallback)(e=>X(-1,e),[X]),q=(0,s.useCallback)(e=>X(1,e),[X]);return(0,n.jsxs)("div",{className:l.A("numberInput-Y0gMLWnf4E",u),style:c,"data-disabled":C||void 0,children:[(0,n.jsx)("button",{ref:z,type:"button",className:g,tabIndex:-1,"aria-label":"Decrease value","data-part":"step-button",disabled:C||h||!_.canDecrement,onPointerDownCapture:H,onPointerUpCapture:$,onPointerCancel:G,onClick:Y,children:"−"}),null!=a&&(0,n.jsx)("span",{className:"prefix-O1IO5396ks","aria-hidden":"true",children:a()}),(0,n.jsx)(b.F.Provider,{value:U,children:(0,n.jsx)(x.U.Provider,{value:N,children:(0,n.jsx)(p.e,{ref:k,className:"input-Lzn9oXI7s8",value:W,min:y,max:D,step:B,disabled:C,readOnly:h,onChange:J,...V})})}),null!=t&&(0,n.jsx)("span",{className:"suffix-jGLxHfUClC","aria-hidden":"true",children:t()}),(0,n.jsx)("button",{ref:K,type:"button",className:g,tabIndex:-1,"aria-label":"Increase value","data-part":"step-button",disabled:C||h||!_.canIncrement,onPointerDownCapture:H,onPointerUpCapture:$,onPointerCancel:G,onClick:q,children:"+"})]})});var h={title:"Base/BaseNumberInput",component:C,tags:["autodocs"],argTypes:{min:{control:"number"},max:{control:"number"},step:{control:"number"},inputMode:{control:"select",options:["decimal","numeric","text"]},disabled:{control:"boolean"}}};let v={args:{"aria-label":"Quantity",defaultValue:0,min:0,max:100,step:1}},S={args:{"aria-label":"Price in US dollars",defaultValue:10,min:0,prefix:()=>"$"}},y={args:{"aria-label":"Weight in kilograms",defaultValue:5,min:0,suffix:()=>"kg"}},D={args:{"aria-label":"Price in euros",defaultValue:10.5,min:0,step:.01,inputMode:"decimal",formatValue:e=>e.toFixed(2).replace(".",","),parseValue:e=>Number.parseFloat(e.replace(",",".")),prefix:()=>"€"}},B={args:{"aria-label":"Signed decimal amount",defaultValue:-10.5,step:.01,inputMode:"text"}},I={args:{"aria-label":"Approximate percentage",defaultValue:50,min:0,max:100,prefix:()=>"~",suffix:()=>"%"}},V={args:{"aria-label":"Disabled",defaultValue:42,disabled:!0}};function DraftAtBoundTemplate({max:e=10,onChange:a,...t}){let[l,o]=(0,s.useState)(e);return(0,n.jsx)(C,{...t,value:l,max:e,onChange:e=>{o(e),a?.(e)}})}let k={args:{"aria-label":"Quantity",min:0,max:10},parameters:{controls:{exclude:["value","defaultValue"]}},render:e=>(0,n.jsx)(DraftAtBoundTemplate,{...e},e.max)},A=["Default","WithPrefix","WithSuffix","LocalizedDecimal","TextKeyboard","WithPrefixAndSuffix","Disabled","DraftAtBound"];v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Quantity',
    defaultValue: 0,
    min: 0,
    max: 100,
    step: 1,
  },
}`,...v.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Price in US dollars',
    defaultValue: 10,
    min: 0,
    prefix: () => '$',
  },
}`,...S.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Weight in kilograms',
    defaultValue: 5,
    min: 0,
    suffix: () => 'kg',
  },
}`,...y.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Signed decimal amount',
    defaultValue: -10.5,
    step: 0.01,
    inputMode: 'text',
  },
}`,...B.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Approximate percentage',
    defaultValue: 50,
    min: 0,
    max: 100,
    prefix: () => '~',
    suffix: () => '%',
  },
}`,...I.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Disabled',
    defaultValue: 42,
    disabled: true,
  },
}`,...V.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: { 'aria-label': 'Quantity', min: 0, max: 10 },
  parameters: { controls: { exclude: ['value', 'defaultValue'] } },
  render: (args) => <DraftAtBoundTemplate key={args.max} {...args} />,
}`,...k.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,t,n="";if("string"==typeof e||"number"==typeof e)n+=e;else if("object"==typeof e)if(Array.isArray(e)){var s=e.length;for(a=0;a<s;a++)e[a]&&(t=r(e[a]))&&(n&&(n+=" "),n+=t)}else for(t in e)e[t]&&(n&&(n+=" "),n+=t);return n}a.A=function clsx(){for(var e,a,t=0,n="",s=arguments.length;t<s;t++)(e=arguments[t])&&(a=r(e))&&(n&&(n+=" "),n+=a);return n}}}]);