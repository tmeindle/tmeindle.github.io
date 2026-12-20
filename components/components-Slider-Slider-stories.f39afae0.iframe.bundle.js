/*! LICENSE: components-Slider-Slider-stories.f39afae0.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["b3"],{"./src/components/Slider/Slider.stories.tsx"(e,a,t){t.r(a),t.d(a,{CssDirection:()=>z,DarkMode:()=>B,DecimalPrecision:()=>I,Default:()=>M,Disabled:()=>D,FractionalSteps:()=>C,IndependentRanges:()=>K,Large:()=>E,LargeFiniteRanges:()=>Q,LightAndDarkSideBySide:()=>P,LightMode:()=>O,MinimumDefault:()=>H,RangeSlider:()=>W,RangeSliderDisabled:()=>$,RangeSliderUncontrolled:()=>_,Showcase:()=>L,Small:()=>j,Uncontrolled:()=>A,VerticalAncestor:()=>N,VerticalWithMarks:()=>U,WithMarks:()=>T,WithValueLabel:()=>F,__namedExportsOrder:()=>Z,default:()=>R});var l=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),i=t("./.storybook/Examples.tsx"),n=t("./src/components/FormField/FormField.tsx"),s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),u=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),o=t("../ui-base/src/hooks/useCommittedRef.ts"),d=t("../ui-base/src/utilities/forwardRef/index.ts"),c=t("../ui-base/src/utilities/composeRefs/index.ts"),m=t("../ui-base/src/utilities/decimalArithmetic.ts");function getRangeBounds(e,a){let t=Number.isFinite(e)?e:0;return{lower:t,upper:Math.max(t,Number.isFinite(a)?a:100)}}function getRangeRatio(e,a,t){let{lower:l,upper:i}=getRangeBounds(a,t);if(l===i||!Number.isFinite(e))return 0;let n=Math.min(i,Math.max(l,e)),s=i-l;return Math.min(1,Math.max(0,Number.isFinite(s)?(n-l)/s:(n/2-l/2)/(i/2-l/2)))}function midpoint(e,a){let t=m.N(e),l=m.N(a),i=Math.min(t.exponent,l.exponent),n=m.d(t,i)+m.d(l,i);return n%2n===0n?{coefficient:n/2n,exponent:i}:{coefficient:5n*n,exponent:i-1}}function normalizeRangeValue(e,a,t,l){let{lower:i,upper:n}=getRangeBounds(a,t),s=Number.isFinite(e)?null:midpoint(i,n),u=null==s?e:m._(s.coefficient,s.exponent),o=m.N(i),d=m.N(n),c=m.N(Math.min(n,Math.max(i,u)));if("any"===l)return m._(c.coefficient,c.exponent);let p=Number.isFinite(l)&&l>0?l:1,f=m.N(p),b=Math.min(o.exponent,d.exponent,f.exponent,c.exponent),g=m.d(o,b),v=m.d(d,b),h=m.d(c,b),V=m.d(f,b),y=(v-g)/V,x=m.D(h-g,V);return x>y&&(x=y),m._(g+x*V,b)}function normalizeRangeValues(e,a,t,l,i){let n=normalizeRangeValue(e,t,l,i),s=normalizeRangeValue(a,t,l,i);return[Math.min(n,s),Math.max(n,s)]}var p=t("../ui-base/src/hooks/useFocus/useFocus.ts"),f=t("../ui-base/src/hooks/useFocusVisible/useFocusVisible.ts"),b=t("../ui-base/src/hooks/useHover/useHover.ts"),g=t("../ui-base/src/utilities/mergeProps/index.ts");let v=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Home","End","PageUp","PageDown"]),h=d.R(function BaseSliderRender({ref:e,min:a=0,max:t=100,value:i,defaultValue:n,step:s=1,disabled:o=!1,readOnly:d=!1,className:m,onChange:h,onInput:V,onClick:y,onKeyDown:x,onFocus:w,onBlur:k,onHoverStart:S,onHoverEnd:R,onHoverChange:L,onFocusChange:M,onFocusVisibleChange:F,id:C,name:T,form:j,tabIndex:E,"aria-label":D,"aria-labelledby":z,"aria-describedby":N,"aria-invalid":A,"aria-valuetext":H,"aria-orientation":_,style:W}){let{hoverProps:I,isHovered:$}=b.M({isDisabled:o,onHoverStart:S,onHoverEnd:R,onHoverChange:L}),{focusProps:P}=p.i({isDisabled:o,onFocusChange:M}),{isFocusVisible:O,isFocused:B,focusVisibleProps:U,focusVisibleRef:K}=f.Y({isDisabled:o,onFocusVisibleChange:F}),Q=c.s(K,e),Z={};w&&(Z.onFocus=w),k&&(Z.onBlur=k);let X=g.v(I,P,U,Z);return(0,l.jsx)("input",{ref:Q,type:"range",min:a,max:t,...void 0!==i?{value:i}:{defaultValue:n},step:s,disabled:o,"aria-disabled":o||void 0,"aria-readonly":!o&&!!d||void 0,"aria-valuetext":H,"aria-orientation":_,className:u.A("reset-CuQd3Nlgsc",m),...X,onChange:d?e=>e.preventDefault():h,onInput:d?void 0:V,onClick:y,onKeyDown:e=>{d&&v.has(e.key)&&e.preventDefault(),x?.(e)},onPointerDown:d?e=>{e.isPrimary&&0===e.button&&!e.currentTarget.matches(":disabled")&&(e.preventDefault(),e.currentTarget.focus())}:void 0,onMouseMove:d?e=>e.preventDefault():void 0,"data-hovered":$||void 0,"data-focused":B||void 0,"data-focus-visible":O||void 0,"data-disabled":o||void 0,id:C,name:T,form:j,tabIndex:E,"aria-label":D,"aria-labelledby":z,"aria-describedby":N,"aria-invalid":A,style:W})});h.__docgenInfo={description:`Unstyled accessible slider primitive.

Owns all ARIA responsibilities for the slider pattern:
https://www.w3.org/WAI/ARIA/apg/patterns/slider/

- Native \`<input type="range">\` — keyboard arrow keys adjust value,
  Home/End set min/max.
- Native value, min and max supply the accessible value and bounds.
- Mirrors \`disabled\` onto \`aria-disabled\` for screen reader announcements.`,methods:[],displayName:"BaseSlider",props:{min:{required:!1,tsType:{name:"number"},description:"Minimum value. @default 0",defaultValue:{value:"0",computed:!1}},max:{required:!1,tsType:{name:"number"},description:"Maximum value. @default 100",defaultValue:{value:"100",computed:!1}},value:{required:!1,tsType:{name:"number"},description:"Controlled current value. Omit (or pass `defaultValue`) for uncontrolled usage."},defaultValue:{required:!1,tsType:{name:"number"},description:`Initial uncontrolled value and native form-reset default. When omitted in uncontrolled mode, the browser applies
the native range default (50 with the default min, max, and step).`},step:{required:!1,tsType:{name:"union",raw:"number | 'any'",elements:[{name:"number"},{name:"literal",value:"'any'"}]},description:"Step granularity. Use `'any'` for continuous. @default 1",defaultValue:{value:"1",computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:"Disables the slider.\nSets both the native `disabled` attribute and `aria-disabled`.",defaultValue:{value:"false",computed:!1}},readOnly:{required:!1,tsType:{name:"boolean"},description:"Prevents user edits while retaining focus and native form participation.",defaultValue:{value:"false",computed:!1}},"aria-valuetext":{required:!1,tsType:{name:"string"},description:`Human-readable text for the current value announced to screen readers.
E.g. "50 miles" instead of just "50".`},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles — forwarded directly to the underlying `<input>`."},className:{required:!1,tsType:{name:"string"},description:"CSS class appended to the root element."},id:{required:!1,tsType:{name:"string"},description:"HTML `id` attribute."},name:{required:!1,tsType:{name:"string"},description:"HTML `name` attribute."},form:{required:!1,tsType:{name:"string"},description:"Associates the input with a `<form>` by ID."},tabIndex:{required:!1,tsType:{name:"number"},description:"Tab index override."},onChange:{required:!1,tsType:{name:"ReactChangeEventHandler",raw:"React.ChangeEventHandler<HTMLInputElement>",elements:[{name:"HTMLInputElement"}]},description:"Native change handler."},onInput:{required:!1,tsType:{name:"ReactFormEventHandler",raw:"React.FormEventHandler<HTMLInputElement>",elements:[{name:"HTMLInputElement"}]},description:"Native input handler."},onClick:{required:!1,tsType:{name:"ReactMouseEventHandler",raw:"React.MouseEventHandler<HTMLInputElement>",elements:[{name:"HTMLInputElement"}]},description:"Native click handler."},onKeyDown:{required:!1,tsType:{name:"ReactKeyboardEventHandler",raw:"React.KeyboardEventHandler<HTMLInputElement>",elements:[{name:"HTMLInputElement"}]},description:"Native keydown handler."},onFocus:{required:!1,tsType:{name:"ReactFocusEventHandler",raw:"React.FocusEventHandler<HTMLInputElement>",elements:[{name:"HTMLInputElement"}]},description:"Native focus handler."},onBlur:{required:!1,tsType:{name:"ReactFocusEventHandler",raw:"React.FocusEventHandler<HTMLInputElement>",elements:[{name:"HTMLInputElement"}]},description:"Native blur handler."},"aria-label":{required:!1,tsType:{name:"string"},description:""},"aria-labelledby":{required:!1,tsType:{name:"string"},description:""},"aria-describedby":{required:!1,tsType:{name:"string"},description:""},"aria-invalid":{required:!1,tsType:{name:"AriaAttributes['aria-invalid']",raw:"AriaAttributes['aria-invalid']"},description:""},"aria-orientation":{required:!1,tsType:{name:"union",raw:"'horizontal' | 'vertical'",elements:[{name:"literal",value:"'horizontal'"},{name:"literal",value:"'vertical'"}]},description:""},onHoverStart:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: HoverEvent) => void",signature:{arguments:[{type:{name:"HoverEvent"},name:"e"}],return:{name:"void"}}},description:"Called when a hover interaction starts (filtered on touch devices)."},onHoverEnd:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: HoverEvent) => void",signature:{arguments:[{type:{name:"HoverEvent"},name:"e"}],return:{name:"void"}}},description:"Called when a hover interaction ends."},onHoverChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(isHovering: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"isHovering"}],return:{name:"void"}}},description:"Called when the hover state changes."},onFocusChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(isFocused: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"isFocused"}],return:{name:"void"}}},description:"Called when the focus state changes."},onFocusVisibleChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(isFocusVisible: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"isFocusVisible"}],return:{name:"void"}}},description:"Called when focus-visible state changes (keyboard vs pointer focus)."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLInputElement"}],raw:"Ref<HTMLInputElement>"},description:""}}};var V=t("../ui-base/src/hooks/useControlledValue/useControlledValue.ts"),y=t("../ui-base/src/hooks/useFormReset/useFormReset.ts"),x={wrapper:"wrapper-AGKlD3UONu","wrapper-horizontal":"wrapper-horizontal-eWvozkAImc",wrapperHorizontal:"wrapper-horizontal-eWvozkAImc","wrapper-sm":"wrapper-sm-yiSDKGW8bA",wrapperSm:"wrapper-sm-yiSDKGW8bA","wrapper-md":"wrapper-md-BOPQpM_97I",wrapperMd:"wrapper-md-BOPQpM_97I","wrapper-lg":"wrapper-lg-iiMt8BdUrQ",wrapperLg:"wrapper-lg-iiMt8BdUrQ",wrapperDisabled:"wrapperDisabled-WUSXQBCJDW",header:"header-wVtdaOzwdu",valueLabel:"valueLabel-zkYg2uC4If",trackWrapper:"trackWrapper-FTZQI5AlNo",track:"track-qHPzd_VRjw",input:"input-TwflmoF3Ev","track-sm":"track-sm-xkd3EfhmC6",trackSm:"track-sm-xkd3EfhmC6","track-md":"track-md-namYfq_kDs",trackMd:"track-md-namYfq_kDs","track-lg":"track-lg-EoEx29d4n3",trackLg:"track-lg-EoEx29d4n3",fill:"fill-IZYTovbzcW","input-sm":"input-sm-JTNqVgG7jr",inputSm:"input-sm-JTNqVgG7jr","input-md":"input-md-PsCdzMOKFU",inputMd:"input-md-PsCdzMOKFU","input-lg":"input-lg-_jNdcch_xs",inputLg:"input-lg-_jNdcch_xs",marks:"marks-QZZZmrKUs5",mark:"mark-VpMCy0EBCg",markLabel:"markLabel-h0VdfAfodq","wrapper-vertical":"wrapper-vertical-zxKkSHahkg",wrapperVertical:"wrapper-vertical-zxKkSHahkg"};function hasAcceptedReset(e){return e?.previousAccepted||e?.didReset?.()===!0}let w=d.R(function SliderRender({ref:e,size:a="md",orientation:t="horizontal",showValueLabel:i=!1,formatValue:n,marks:d,min:m=0,max:p=100,value:f,defaultValue:b,step:g=1,disabled:v=!1,readOnly:w=!1,className:k,onChange:S,id:R,style:L,"aria-label":M,"aria-labelledby":F,"aria-describedby":C,"aria-valuetext":T,...j}){let{value:E,onChange:D,reset:z}=V.j({value:f,defaultValue:b??m}),N=normalizeRangeValue(E??m,m,p,g),A=(0,s.useRef)(null),H=o.R({disabled:v,readOnly:w,min:m,max:p,step:g,value:f,onChange:S}),_=(0,s.useRef)(N),W=(0,s.useRef)(null);(0,s.useInsertionEffect)(function publishCommittedValue(){_.current=N});let{formResetRef:I,settlePendingFormResets:$}=y.F({getForm:()=>A.current?.form,descriptorResolution:"mounted",getResetContext:e=>{let a={event:e,previousAccepted:hasAcceptedReset(W.current?.deref())};return W.current=new WeakRef(a),a},getControls:e=>{let a=A.current??e.find(e=>"input"in e)?.input;return a?[{input:a,defaultValue:normalizeRangeValue(f??b??m,m,p,g),onResetCapture:(e,a,t)=>{let l=W.current?.deref();l?.event===a&&(l.didReset=t)}}]:[]},onReset:(e,a)=>{let t=W.current?.deref();t&&!a.includes(t)?t.previousAccepted=!1:W.current=null;let l=normalizeRangeValue(z()??m,m,p,g);_.current=l;let i=e.find(e=>"input"in e)?.input;i&&(i.value=String(l))}}),P=c.s(A,I);c.C(e,()=>A.current,[]);let O=n?n(N):String(N),B=100*getRangeRatio(N,m,p),U=u.A(x.wrapper,x[`wrapper-${t}`],x[`wrapper-${a}`],v&&x.wrapperDisabled,k);return(0,l.jsxs)("div",{className:U,style:L,children:[i?(0,l.jsx)("div",{className:x.header,children:(0,l.jsx)("span",{className:x.valueLabel,children:O})}):null,(0,l.jsxs)("div",{className:x.trackWrapper,onInputCapture:e=>{let a=A.current;if(!a||e.target!==a||!hasAcceptedReset(W.current?.deref()))return;let t=a.valueAsNumber,l=normalizeRangeValue(f??b??m,m,p,g);a.value=String(l),t!==l&&(a.valueAsNumber=t)},children:[(0,l.jsx)("div",{className:u.A(x.track,x[`track-${a}`]),"aria-hidden":"true",children:(0,l.jsx)("div",{className:x.fill,style:{["vertical"===t?"height":"width"]:`${B}%`}})}),(0,l.jsx)(h,{ref:P,...j,min:m,max:p,value:N,defaultValue:void 0,step:g,disabled:v,readOnly:w,className:u.A(x.input,x[`input-${a}`]),onChange:e=>{let a=e.currentTarget,t=a.valueAsNumber;$();let l=H.current;if(A.current!==a||!a.isConnected)return;if(l.disabled||l.readOnly||a.matches(":disabled")){a.value=String(_.current);return}let i=normalizeRangeValue(t,l.min,l.max,l.step);_.current=normalizeRangeValue(l.value??i,l.min,l.max,l.step),a.value=String(i),D(i),l.onChange?.(e)},id:R,"aria-label":M,"aria-labelledby":F,"aria-describedby":C,"aria-valuetext":T??(n?O:void 0),"aria-orientation":t,style:{"--slider-fill":`${B}%`,"--_slider-value":B/100}})]}),d&&d.length>0?(0,l.jsx)("div",{className:x.marks,"aria-hidden":"true",children:d.map(e=>{let a=100*getRangeRatio(e.value,m,p);return(0,l.jsx)("span",{className:x.mark,style:{["vertical"===t?"bottom":"insetInlineStart"]:`${a}%`},children:null!=e.label?(0,l.jsx)("span",{className:x.markLabel,children:e.label()}):null},e.value)})}):null]})});w.__docgenInfo={description:`Styled slider with size variants, value text, marks, and orientation support.
ARIA logic lives in BaseSlider.`,methods:[],displayName:"Slider",props:{size:{defaultValue:{value:"'md'",computed:!1},required:!1},orientation:{defaultValue:{value:"'horizontal'",computed:!1},required:!1},showValueLabel:{defaultValue:{value:"false",computed:!1},required:!1},min:{defaultValue:{value:"0",computed:!1},required:!1},max:{defaultValue:{value:"100",computed:!1},required:!1},step:{defaultValue:{value:"1",computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1},readOnly:{defaultValue:{value:"false",computed:!1},required:!1}}};var k={trackWrapper:"trackWrapper-v7XG1kB_7n","trackWrapper-sm":"trackWrapper-sm-ai5wHxSXiJ",trackWrapperSm:"trackWrapper-sm-ai5wHxSXiJ","trackWrapper-md":"trackWrapper-md-HKMzD6VAkY",trackWrapperMd:"trackWrapper-md-HKMzD6VAkY","trackWrapper-lg":"trackWrapper-lg-ek8qHnqEZl",trackWrapperLg:"trackWrapper-lg-ek8qHnqEZl",track:"track-CDQw6cpE8F",thumb:"thumb-wTzIkiOZ0g","track-sm":"track-sm-wFP4hbE4g6",trackSm:"track-sm-wFP4hbE4g6","track-md":"track-md-Pbk_Q4nZEe",trackMd:"track-md-Pbk_Q4nZEe","track-lg":"track-lg-BsAZazN1g4",trackLg:"track-lg-BsAZazN1g4",fill:"fill-OGkzaibJN3","thumb-sm":"thumb-sm-ijoXMhMcd1",thumbSm:"thumb-sm-ijoXMhMcd1","thumb-md":"thumb-md-fBXKw70MIc",thumbMd:"thumb-md-fBXKw70MIc","thumb-lg":"thumb-lg-JRZC9X1rTI",thumbLg:"thumb-lg-JRZC9X1rTI"};function nativeResetActive(e){return e.isTrusted&&e.eventPhase!==Event.NONE}function acceptedDefaults(e){if(e)return!nativeResetActive(e.event)&&e.didReset?.()?e.defaults:e.previous}function publishEndpoint(e,a,[t,l],i){if("low"===a){let a=String(i?Math.max(l,i[1]):l);e.max!==a&&(e.max=a),e.value=String(t)}else{let a=String(i?Math.min(t,i[0]):t);e.min!==a&&(e.min=a),e.value=String(l)}}let S=d.R(function MultiThumbSliderRender({ref:e,min:a=0,max:t=100,minValue:i,maxValue:n,defaultMinValue:d,defaultMaxValue:m,step:p=1,disabled:f=!1,readOnly:b=!1,onChange:g,minLabel:v="Minimum",maxLabel:w="Maximum",size:S="md",showValueLabel:R=!1,formatValue:L,className:M,id:F,"aria-label":C,"aria-labelledby":T,"aria-describedby":j,"aria-invalid":E}){let D=(0,s.useId)(),z=`${D}-min-label`,N=`${D}-max-label`,A=T?.trim()||void 0,thumbLabel=e=>C?.trim()?`${C.trim()} ${e}`:e,{value:H,onChange:_,reset:W}=V.j({value:i,defaultValue:d??a}),{value:I,onChange:$,reset:P}=V.j({value:n,defaultValue:m??t}),[O,B]=normalizeRangeValues(H??a,I??t,a,t,p),U=i??d??a,K=n??m??t,Q=normalizeRangeValues(U,K,a,t,p),Z=(0,s.useRef)(null),X=(0,s.useRef)(null),Y=(0,s.useRef)(null),G=(0,s.useRef)({}),J=(0,s.useCallback)(e=>{e&&(G.current.low=e)},[]),ee=(0,s.useCallback)(e=>{e&&(G.current.high=e)},[]);function endpointOf(e){return G.current.low===e?"low":G.current.high===e?"high":void 0}let ea=o.R({disabled:f,readOnly:b,min:a,max:t,step:p,minValue:i,maxValue:n,onChange:g,resetPair:Q}),er=(0,s.useRef)([O,B]),et=(0,s.useRef)(0),el=(0,s.useRef)(null);(0,s.useInsertionEffect)(function publishCommittedPair(){er.current=[O,B],et.current+=1},[O,B,i,n,a,t,p]);let[ei,en]=Q;(0,s.useInsertionEffect)(function publishNativeValues(){let e=el.current?.deref();e&&nativeResetActive(e.event)&&(e.defaults=[U,K]);let l=acceptedDefaults(e);l&&(er.current=normalizeRangeValues(i??l[0],n??l[1],a,t,p));let{low:s,high:u}=G.current;s&&publishEndpoint(s,"low",er.current),u&&publishEndpoint(u,"high",er.current)},[O,B,U,K,i,n,a,t,p]);let es=(0,s.useRef)(new Map);function prepareActiveResets(){for(let e of es.current.values())e.prepare()}(0,s.useInsertionEffect)(prepareActiveResets),(0,s.useInsertionEffect)(function retainResetParticipants(){let e=es.current;return()=>{for(let a of e.values())a.finish()}},[]);let{formResetRef:eu,refreshFormResetControls:eo,settlePendingFormResets:ed}=y.F({getForm:()=>X.current?.form,descriptorResolution:"mounted",getResetContext:e=>{let a={event:e,defaults:[U,K],previous:acceptedDefaults(el.current?.deref())};return el.current=new WeakRef(a),a},getControls:e=>{let[a,t]=Q,l=e.flatMap(e=>"input"in e&&e.input?[e.input]:[]),i=X.current??l.find(e=>"low"===endpointOf(e)),n=Y.current??l.find(e=>"high"===endpointOf(e)),prepareBounds=(e,a,t)=>{let l=endpointOf(e),s=a.composedPath().at(-1);if(!l||!s||e.form!==a.target||a.defaultPrevented)return;let u=es.current;u.get(e)?.finish();let o=el.current?.deref();o?.event===a&&(o.didReset??=t);let d=er.current,c=et.current,m=[i?.valueAsNumber??d[0],n?.valueAsNumber??d[1]],livePair=()=>et.current===c?m:er.current,prepare=()=>{if(!nativeResetActive(a)||e.form!==a.target)return;let t=ea.current.resetPair,i=String(t[+("low"!==l)]);e.defaultValue!==i&&(e.defaultValue=i),publishEndpoint(e,l,livePair(),a.defaultPrevented?void 0:t)},finish=t=>{if(t&&(t!==a||!nativeResetActive(a))||(s.removeEventListener("reset",finish),u.delete(e),!t))return;let i=!a.defaultPrevented&&e.form===a.target;publishEndpoint(e,l,i?ea.current.resetPair:livePair())};prepare(),u.set(e,{prepare,finish}),s.addEventListener("reset",finish),queueMicrotask(function checkStoppedReset(){if(u.get(e)?.finish===finish){if(nativeResetActive(a))return void setTimeout(checkStoppedReset,0);finish(),t()||publishEndpoint(e,l,livePair())}})};return[...i?[{input:i,defaultValue:a,onResetCapture:prepareBounds}]:[],...n?[{input:n,defaultValue:t,onResetCapture:prepareBounds}]:[]]},onReset:(e,l)=>{let i=el.current?.deref();i&&nativeResetActive(i.event)?i.previous=void 0:el.current=null;let n=l.at(-1)?.defaults;for(let l of(er.current=normalizeRangeValues(W((e,a)=>n?.[0]??a)??a,P((e,a)=>n?.[1]??a)??t,a,t,p),et.current+=1,e))if("input"in l&&l.input){let e=endpointOf(l.input);e&&publishEndpoint(l.input,e,er.current)}}}),ec=c.s(X,J,eu),em=c.s(Y,ee,eo);c.C(e,()=>Z.current,[]);let ep=L?L(O):String(O),ef=L?L(B):String(B),eb=getRangeRatio(O,a,t),eg=100*eb,ev=getRangeRatio(B,a,t),eh=100*ev,handleThumbChange=e=>{if("change"===e.type&&"input"===e.nativeEvent.type)return;let a=e.target===X.current?"min":"max",t="min"===a?X.current:Y.current;if(!t||e.target!==t)return;let l=t.valueAsNumber;ed();let i=ea.current;if(("min"===a?X.current:Y.current)!==t||!t.isConnected)return;if(i.disabled||i.readOnly||t.matches(":disabled")){t.value=String(er.current[+("min"!==a)]);return}let[n,s]=er.current,u=normalizeRangeValue(l,i.min,i.max,i.step),o="min"===a?[Math.min(u,s),s]:[n,Math.max(u,n)];if(o[0]===n&&o[1]===s){publishEndpoint(t,"min"===a?"low":"high",er.current),prepareActiveResets();return}er.current=normalizeRangeValues(i.minValue??o[0],i.maxValue??o[1],i.min,i.max,i.step),(er.current[0]!==n||er.current[1]!==s)&&(et.current+=1),X.current&&publishEndpoint(X.current,"low",er.current),Y.current&&publishEndpoint(Y.current,"high",er.current),prepareActiveResets(),_(o[0]),$(o[1]),i.onChange?.(o)},eV=u.A(x.wrapper,x["wrapper-horizontal"],x[`wrapper-${S}`],f&&x.wrapperDisabled,M);return(0,l.jsxs)("div",{ref:Z,className:eV,id:F,role:"group","aria-label":C,"aria-labelledby":A,"aria-describedby":j,children:[R?(0,l.jsx)("div",{className:x.header,children:(0,l.jsxs)("span",{className:x.valueLabel,children:[ep," – ",ef]})}):null,A?(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("span",{id:z,hidden:!0,children:v}),(0,l.jsx)("span",{id:N,hidden:!0,children:w})]}):null,(0,l.jsxs)("div",{className:u.A(k.trackWrapper,k[`trackWrapper-${S}`]),onInput:handleThumbChange,onChange:handleThumbChange,children:[(0,l.jsx)("div",{className:u.A(k.track,k[`track-${S}`]),children:(0,l.jsx)("div",{className:k.fill,style:{insetInlineStart:`${eg}%`,width:`${eh-eg}%`}})}),(0,l.jsx)(h,{ref:ec,min:a,max:B,defaultValue:ei,step:p,disabled:f,readOnly:b,"aria-label":A?void 0:thumbLabel(v),"aria-labelledby":A?`${A} ${z}`:void 0,"aria-describedby":j,"aria-invalid":E,"aria-valuetext":L?ep:void 0,className:u.A(k.thumb,k[`thumb-${S}`]),style:{insetInlineStart:0,"--_slider-travel":ev,zIndex:eb>.5?3:1}}),(0,l.jsx)(h,{ref:em,min:O,max:t,defaultValue:en,step:p,disabled:f,readOnly:b,"aria-label":A?void 0:thumbLabel(w),"aria-labelledby":A?`${A} ${N}`:void 0,"aria-describedby":j,"aria-invalid":E,"aria-valuetext":L?ef:void 0,className:u.A(k.thumb,k[`thumb-${S}`]),style:{insetInlineEnd:0,"--_slider-travel":1-eb,zIndex:2}})]})]})});function SliderField({title:e,disabled:a,readOnly:t,...i}){return(0,l.jsx)(n.z,{title:e,disabled:a,readOnly:t,control:({controlProps:e})=>(0,l.jsx)(w,{...i,...e})})}function RangeField({title:e,disabled:a,readOnly:t,...i}){return(0,l.jsx)(n.z,{labelMode:"aria",title:e,disabled:a,readOnly:t,control:({controlProps:e})=>(0,l.jsx)(S,{...i,...e})})}S.__docgenInfo={description:`Styled range slider with two independent thumbs for selecting a range.

Uses two overlaid BaseSlider components (which own the CSS reset and
\`aria-disabled\` mirroring), each with proper ARIA labels to distinguish
min and max for screen readers.`,methods:[],displayName:"MultiThumbSlider",props:{min:{defaultValue:{value:"0",computed:!1},required:!1},max:{defaultValue:{value:"100",computed:!1},required:!1},step:{defaultValue:{value:"1",computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1},readOnly:{defaultValue:{value:"false",computed:!1},required:!1},minLabel:{defaultValue:{value:"'Minimum'",computed:!1},required:!1},maxLabel:{defaultValue:{value:"'Maximum'",computed:!1},required:!1},size:{defaultValue:{value:"'md'",computed:!1},required:!1},showValueLabel:{defaultValue:{value:"false",computed:!1},required:!1}}};var R={title:"Components/Slider",component:w,tags:["autodocs"],argTypes:{min:{control:"number",table:{defaultValue:{summary:"0"}}},max:{control:"number",table:{defaultValue:{summary:"100"}}},value:{control:!1,description:"Controlled value; pair with onChange."},defaultValue:{control:"number",description:"Initial value in uncontrolled mode. Defaults to min when omitted.",table:{defaultValue:{summary:"min"}}},step:{control:"number",table:{defaultValue:{summary:"1"}}},size:{control:"select",options:["sm","md","lg"],table:{defaultValue:{summary:"md"}}},disabled:{control:"boolean",table:{defaultValue:{summary:"false"}}},showValueLabel:{control:"boolean",table:{defaultValue:{summary:"false"}}},"aria-label":{control:"text",description:"Name used as the field title in this story."},style:{control:!1,description:"Outer-wrapper width, spacing, direction and component tokens."}},args:{defaultValue:50,"aria-label":"Volume"},render:({"aria-label":e,...a})=>(0,l.jsx)(SliderField,{...a,title:()=>e})};let L={name:"Orientations and sizes",parameters:{controls:{disable:!0}},render:()=>(0,l.jsx)(i.U,{label:"Slider comparison",rowHeading:"Orientation",rows:["horizontal","vertical"],columns:i.L,cell:(e,a)=>(0,l.jsx)("div",{style:{minWidth:"9rem",minHeight:"vertical"===e?"10rem":void 0},children:(0,l.jsx)(SliderField,{size:a,orientation:e,defaultValue:40,showValueLabel:!0,title:()=>"Volume"})})})},M={args:{defaultValue:50,"aria-label":"Volume",showValueLabel:!0}},F={name:"With value label",args:{defaultValue:75,"aria-label":"Brightness",showValueLabel:!0,formatValue:e=>`${e}%`}},C={args:{"aria-label":"Fine adjustment",min:-.25,max:.5,step:.1,defaultValue:0,showValueLabel:!0},parameters:{docs:{description:{story:"The minimum anchors each step. A default of 0 lands on 0.05, and End selects 0.45."}}}},T={name:"With marks",args:{defaultValue:50,min:0,max:100,step:25,"aria-label":"Opacity",showValueLabel:!0,formatValue:e=>`${e}%`,marks:[{value:0,label:()=>"0%"},{value:25,label:()=>"25%"},{value:50,label:()=>"50%"},{value:75,label:()=>"75%"},{value:100,label:()=>"100%"}]}},j={args:{size:"sm",defaultValue:30,"aria-label":"Small slider"}},E={args:{size:"lg",defaultValue:70,"aria-label":"Large slider"}},D={args:{disabled:!0,defaultValue:60,"aria-label":"Disabled"}},z={render:()=>(0,l.jsxs)("div",{dir:"ltr",style:{display:"grid",gap:"1.5rem",maxWidth:400},children:[(0,l.jsx)(SliderField,{title:()=>"CSS RTL over HTML LTR",defaultValue:25,style:{direction:"rtl"},marks:[{value:0,label:()=>"0"},{value:25,label:()=>"25"},{value:100,label:()=>"100"}],showValueLabel:!0}),(0,l.jsx)("div",{dir:"rtl",children:(0,l.jsx)(SliderField,{title:()=>"CSS LTR over HTML RTL",defaultValue:25,style:{direction:"ltr"},marks:[{value:0,label:()=>"0"},{value:25,label:()=>"25"},{value:100,label:()=>"100"}],showValueLabel:!0})})]})},N={render:()=>(0,l.jsx)("div",{style:{writingMode:"vertical-rl",direction:"rtl",padding:"2rem"},children:(0,l.jsxs)("div",{style:{display:"grid",gap:"2rem",width:280},children:[(0,l.jsx)(SliderField,{title:()=>"Horizontal volume",defaultValue:25,showValueLabel:!0,marks:[{value:0,label:()=>"Quiet"},{value:100,label:()=>"Loud"}]}),(0,l.jsx)(RangeField,{title:()=>"Horizontal range",defaultMinValue:25,defaultMaxValue:75,showValueLabel:!0}),(0,l.jsx)(SliderField,{title:()=>"Vertical volume",orientation:"vertical",defaultValue:25,showValueLabel:!0})]})})},A={render:()=>(0,l.jsx)(SliderField,{defaultValue:30,title:()=>"Volume (uncontrolled)",showValueLabel:!0})},H={name:"Omitted defaultValue (starts at min)",render:()=>(0,l.jsx)(SliderField,{min:20,max:80,title:()=>"Volume",showValueLabel:!0})},_={name:"Range Slider (uncontrolled)",render:()=>(0,l.jsx)("div",{style:{maxWidth:400},children:(0,l.jsx)(RangeField,{defaultMinValue:25,defaultMaxValue:75,title:()=>"Price range (uncontrolled)",showValueLabel:!0,formatValue:e=>`$${e}`})})},W={name:"Range Slider (MultiThumb)",parameters:{docs:{description:{story:"Tab reaches Minimum then Maximum. End on Minimum and Home on Maximum move to the other thumb. Use the opposite key to reopen the range."}}},render:()=>(0,l.jsx)("div",{style:{maxWidth:400},children:(0,l.jsx)(RangeField,{min:0,max:100,defaultMinValue:25,defaultMaxValue:75,title:()=>"Price range",showValueLabel:!0,formatValue:e=>`$${e}`})})},I={name:"Decimal precision and ties",render:()=>(0,l.jsxs)("div",{style:{display:"grid",gap:"1.5rem",maxWidth:400},children:[(0,l.jsx)(SliderField,{min:1e3,max:1000.3,step:.1,defaultValue:1000.05,title:()=>"Single value at a decimal tie",showValueLabel:!0,formatValue:e=>`$${e}`}),(0,l.jsx)(RangeField,{min:1e3,max:1000.3,step:.1,defaultMinValue:1000.05,defaultMaxValue:1000.25,title:()=>"Range values at decimal ties",showValueLabel:!0,formatValue:e=>`$${e}`})]})},$={name:"Range Slider (disabled)",render:()=>(0,l.jsx)("div",{style:{maxWidth:400},children:(0,l.jsx)(RangeField,{min:0,max:100,defaultMinValue:20,defaultMaxValue:80,disabled:!0,title:()=>"Disabled range",showValueLabel:!0})})},P={name:"Light & Dark (side by side)",parameters:{layout:"fullscreen"},render:()=>(0,l.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",minHeight:"100vh"},children:[(0,l.jsxs)("div",{"data-theme":"light",style:{display:"flex",flexDirection:"column",gap:"1.5rem",padding:"2rem",background:"var(--ui-color-background)"},children:[(0,l.jsx)("p",{style:{color:"var(--ui-color-text-secondary)",fontSize:"0.75rem",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.05em",margin:0},children:"Light Mode"}),(0,l.jsx)(SliderField,{defaultValue:50,title:()=>"Volume",showValueLabel:!0}),(0,l.jsx)(SliderField,{defaultValue:75,title:()=>"Brightness",showValueLabel:!0,formatValue:e=>`${e}%`,size:"sm"}),(0,l.jsx)(SliderField,{defaultValue:30,title:()=>"Large",size:"lg"}),(0,l.jsx)(SliderField,{defaultValue:60,title:()=>"Disabled",disabled:!0}),(0,l.jsx)(RangeField,{min:0,max:100,defaultMinValue:25,defaultMaxValue:75,title:()=>"Range",showValueLabel:!0})]}),(0,l.jsxs)("div",{"data-theme":"dark",style:{display:"flex",flexDirection:"column",gap:"1.5rem",padding:"2rem",background:"var(--ui-color-background)"},children:[(0,l.jsx)("p",{style:{color:"var(--ui-color-text-secondary)",fontSize:"0.75rem",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.05em",margin:0},children:"Dark Mode"}),(0,l.jsx)(SliderField,{defaultValue:50,title:()=>"Volume",showValueLabel:!0}),(0,l.jsx)(SliderField,{defaultValue:75,title:()=>"Brightness",showValueLabel:!0,formatValue:e=>`${e}%`,size:"sm"}),(0,l.jsx)(SliderField,{defaultValue:30,title:()=>"Large",size:"lg"}),(0,l.jsx)(SliderField,{defaultValue:60,title:()=>"Disabled",disabled:!0}),(0,l.jsx)(RangeField,{min:0,max:100,defaultMinValue:25,defaultMaxValue:75,title:()=>"Range",showValueLabel:!0})]})]})},O={args:M.args,globals:{theme:"light"},decorators:[e=>(0,l.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,l.jsx)(e,{})})]},B={args:M.args,globals:{theme:"dark"},decorators:[e=>(0,l.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,l.jsx)(e,{})})]},U={args:{value:void 0,defaultValue:25,orientation:"vertical","aria-label":"Volume",showValueLabel:!0,step:25,marks:[{value:0,label:()=>"Quiet"},{value:50,label:()=>"Medium"},{value:100,label:()=>"Loud"}]}},K={render:()=>(0,l.jsxs)("div",{style:{display:"grid",gap:"1.5rem",maxWidth:400},children:[(0,l.jsx)(RangeField,{title:()=>"Price range",defaultMinValue:20,defaultMaxValue:80,showValueLabel:!0,formatValue:e=>`$${e}`}),(0,l.jsx)(RangeField,{title:()=>"Delivery window",minLabel:"Earliest",maxLabel:"Latest",defaultMinValue:10,defaultMaxValue:90,showValueLabel:!0})]})},Q={render:()=>(0,l.jsxs)("div",{style:{display:"grid",gap:"1.5rem",maxWidth:400},children:[(0,l.jsx)(SliderField,{title:()=>"Magnitude",min:-1e308,max:1e308,step:1e308,defaultValue:0,showValueLabel:!0,formatValue:e=>e.toExponential(),marks:[{value:-1e308,label:()=>"Minimum"},{value:0,label:()=>"Zero"},{value:1e308,label:()=>"Maximum"}]}),(0,l.jsx)(RangeField,{title:()=>"Magnitude interval",min:-1e308,max:1e308,step:1e308,defaultMinValue:-1e308,defaultMaxValue:-1e308,showValueLabel:!0,formatValue:e=>e.toExponential()})]})},Z=["Showcase","Default","WithValueLabel","FractionalSteps","WithMarks","Small","Large","Disabled","CssDirection","VerticalAncestor","Uncontrolled","MinimumDefault","RangeSliderUncontrolled","RangeSlider","DecimalPrecision","RangeSliderDisabled","LightAndDarkSideBySide","LightMode","DarkMode","VerticalWithMarks","IndependentRanges","LargeFiniteRanges"];L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Orientations and sizes',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleMatrix label="Slider comparison" rowHeading="Orientation" rows={['horizontal', 'vertical'] as const} columns={sizes} cell={(orientation, size) => <div style={{
    minWidth: '9rem',
    minHeight: orientation === 'vertical' ? '10rem' : undefined
  }}>\r
          <SliderField size={size} orientation={orientation} defaultValue={40} showValueLabel title={() => 'Volume'} />\r
        </div>} />
}`,...L.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: 50,
    'aria-label': 'Volume',
    showValueLabel: true
  }
}`,...M.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'With value label',
  args: {
    defaultValue: 75,
    'aria-label': 'Brightness',
    showValueLabel: true,
    formatValue: (v: number) => \`$\{v}%\`
  }
}`,...F.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Fine adjustment',
    min: -0.25,
    max: 0.5,
    step: 0.1,
    defaultValue: 0,
    showValueLabel: true
  },
  parameters: {
    docs: {
      description: {
        story: 'The minimum anchors each step. A default of 0 lands on 0.05, and End selects 0.45.'
      }
    }
  }
}`,...C.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'With marks',
  args: {
    defaultValue: 50,
    min: 0,
    max: 100,
    step: 25,
    'aria-label': 'Opacity',
    showValueLabel: true,
    formatValue: (v: number) => \`$\{v}%\`,
    marks: [{
      value: 0,
      label: () => '0%'
    }, {
      value: 25,
      label: () => '25%'
    }, {
      value: 50,
      label: () => '50%'
    }, {
      value: 75,
      label: () => '75%'
    }, {
      value: 100,
      label: () => '100%'
    }]
  }
}`,...T.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    defaultValue: 30,
    'aria-label': 'Small slider'
  }
}`,...j.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    defaultValue: 70,
    'aria-label': 'Large slider'
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    defaultValue: 60,
    'aria-label': 'Disabled'
  }
}`,...D.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => <div dir="ltr" style={{
    display: 'grid',
    gap: '1.5rem',
    maxWidth: 400
  }}>\r
      <SliderField title={() => 'CSS RTL over HTML LTR'} defaultValue={25} style={{
      direction: 'rtl'
    }} marks={[{
      value: 0,
      label: () => '0'
    }, {
      value: 25,
      label: () => '25'
    }, {
      value: 100,
      label: () => '100'
    }]} showValueLabel />\r
      <div dir="rtl">\r
        <SliderField title={() => 'CSS LTR over HTML RTL'} defaultValue={25} style={{
        direction: 'ltr'
      }} marks={[{
        value: 0,
        label: () => '0'
      }, {
        value: 25,
        label: () => '25'
      }, {
        value: 100,
        label: () => '100'
      }]} showValueLabel />\r
      </div>\r
    </div>
}`,...z.parameters?.docs?.source},description:{story:"Native travel, logical fill and centered marks share the wrapper's CSS direction.",...z.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    writingMode: 'vertical-rl',
    direction: 'rtl',
    padding: '2rem'
  }}>\r
      <div style={{
      display: 'grid',
      gap: '2rem',
      width: 280
    }}>\r
        <SliderField title={() => 'Horizontal volume'} defaultValue={25} showValueLabel marks={[{
        value: 0,
        label: () => 'Quiet'
      }, {
        value: 100,
        label: () => 'Loud'
      }]} />\r
        <RangeField title={() => 'Horizontal range'} defaultMinValue={25} defaultMaxValue={75} showValueLabel />\r
        <SliderField title={() => 'Vertical volume'} orientation="vertical" defaultValue={25} showValueLabel />\r
      </div>\r
    </div>
}`,...N.parameters?.docs?.source},description:{story:"The selected native axis and decoration stay aligned inside vertical text flow.",...N.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => <SliderField defaultValue={30} title={() => 'Volume (uncontrolled)'} showValueLabel />
}`,...A.parameters?.docs?.source},description:{story:"Uncontrolled slider — no `value` or `onChange` props.\r\n`defaultValue` sets the initial thumb position; the value label updates on interaction.",...A.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Omitted defaultValue (starts at min)',
  render: () => <SliderField min={20} max={80} title={() => 'Volume'} showValueLabel />
}`,...H.parameters?.docs?.source},description:{story:"The styled composition uses its minimum as the initial uncontrolled value.",...H.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Range Slider (uncontrolled)',
  render: () => <div style={{
    maxWidth: 400
  }}>\r
      <RangeField defaultMinValue={25} defaultMaxValue={75} title={() => 'Price range (uncontrolled)'} showValueLabel formatValue={v => \`$$\{v}\`} />\r
    </div>
}`,..._.parameters?.docs?.source},description:{story:"Uncontrolled range slider — no `minValue`/`maxValue` or `onChange` props.\r\n`defaultMinValue`/`defaultMaxValue` set initial positions; both labels update on interaction.",..._.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Range Slider (MultiThumb)',
  parameters: {
    docs: {
      description: {
        story: 'Tab reaches Minimum then Maximum. End on Minimum and Home on Maximum move to the other thumb. Use the opposite key to reopen the range.'
      }
    }
  },
  render: () => <div style={{
    maxWidth: 400
  }}>\r
      <RangeField min={0} max={100} defaultMinValue={25} defaultMaxValue={75} title={() => 'Price range'} showValueLabel formatValue={v => \`$$\{v}\`} />\r
    </div>
}`,...W.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Decimal precision and ties',
  render: () => <div style={{
    display: 'grid',
    gap: '1.5rem',
    maxWidth: 400
  }}>\r
      <SliderField min={1000} max={1000.3} step={0.1} defaultValue={1000.05} title={() => 'Single value at a decimal tie'} showValueLabel formatValue={value => \`$$\{value}\`} />\r
      <RangeField min={1000} max={1000.3} step={0.1} defaultMinValue={1000.05} defaultMaxValue={1000.25} title={() => 'Range values at decimal ties'} showValueLabel formatValue={value => \`$$\{value}\`} />\r
    </div>
}`,...I.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'Range Slider (disabled)',
  render: () => <div style={{
    maxWidth: 400
  }}>\r
      <RangeField min={0} max={100} defaultMinValue={20} defaultMaxValue={80} disabled title={() => 'Disabled range'} showValueLabel />\r
    </div>
}`,...$.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Light & Dark (side by side)',
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    minHeight: '100vh'
  }}>\r
      <div data-theme="light" style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem',
      padding: '2rem',
      background: 'var(--ui-color-background)'
    }}>\r
        <p style={{
        color: 'var(--ui-color-text-secondary)',
        fontSize: '0.75rem',
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        margin: 0
      }}>\r
          Light Mode\r
        </p>\r
        <SliderField defaultValue={50} title={() => 'Volume'} showValueLabel />\r
        <SliderField defaultValue={75} title={() => 'Brightness'} showValueLabel formatValue={v => \`$\{v}%\`} size="sm" />\r
        <SliderField defaultValue={30} title={() => 'Large'} size="lg" />\r
        <SliderField defaultValue={60} title={() => 'Disabled'} disabled />\r
        <RangeField min={0} max={100} defaultMinValue={25} defaultMaxValue={75} title={() => 'Range'} showValueLabel />\r
      </div>\r
      <div data-theme="dark" style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem',
      padding: '2rem',
      background: 'var(--ui-color-background)'
    }}>\r
        <p style={{
        color: 'var(--ui-color-text-secondary)',
        fontSize: '0.75rem',
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        margin: 0
      }}>\r
          Dark Mode\r
        </p>\r
        <SliderField defaultValue={50} title={() => 'Volume'} showValueLabel />\r
        <SliderField defaultValue={75} title={() => 'Brightness'} showValueLabel formatValue={v => \`$\{v}%\`} size="sm" />\r
        <SliderField defaultValue={30} title={() => 'Large'} size="lg" />\r
        <SliderField defaultValue={60} title={() => 'Disabled'} disabled />\r
        <RangeField min={0} max={100} defaultMinValue={25} defaultMaxValue={75} title={() => 'Range'} showValueLabel />\r
      </div>\r
    </div>
}`,...P.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
}`,...O.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    value: undefined,
    defaultValue: 25,
    orientation: 'vertical',
    'aria-label': 'Volume',
    showValueLabel: true,
    step: 25,
    marks: [{
      value: 0,
      label: () => 'Quiet'
    }, {
      value: 50,
      label: () => 'Medium'
    }, {
      value: 100,
      label: () => 'Loud'
    }]
  }
}`,...U.parameters?.docs?.source},description:{story:"Rotated native range: bottom-to-top pointer travel, Up/Right increase, Down/Left decrease, and Home/End endpoints.",...U.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'grid',
    gap: '1.5rem',
    maxWidth: 400
  }}>\r
      <RangeField title={() => 'Price range'} defaultMinValue={20} defaultMaxValue={80} showValueLabel formatValue={value => \`$$\{value}\`} />\r
      <RangeField title={() => 'Delivery window'} minLabel="Earliest" maxLabel="Latest" defaultMinValue={10} defaultMaxValue={90} showValueLabel />\r
    </div>
}`,...K.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'grid',
    gap: '1.5rem',
    maxWidth: 400
  }}>\r
      <SliderField title={() => 'Magnitude'} min={-1e308} max={1e308} step={1e308} defaultValue={0} showValueLabel formatValue={value => value.toExponential()} marks={[{
      value: -1e308,
      label: () => 'Minimum'
    }, {
      value: 0,
      label: () => 'Zero'
    }, {
      value: 1e308,
      label: () => 'Maximum'
    }]} />\r
      <RangeField title={() => 'Magnitude interval'} min={-1e308} max={1e308} step={1e308} defaultMinValue={-1e308} defaultMaxValue={-1e308} showValueLabel formatValue={value => value.toExponential()} />\r
    </div>
}`,...Q.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,t,l="";if("string"==typeof e||"number"==typeof e)l+=e;else if("object"==typeof e)if(Array.isArray(e)){var i=e.length;for(a=0;a<i;a++)e[a]&&(t=r(e[a]))&&(l&&(l+=" "),l+=t)}else for(t in e)e[t]&&(l&&(l+=" "),l+=t);return l}a.A=function clsx(){for(var e,a,t=0,l="",i=arguments.length;t<i;t++)(e=arguments[t])&&(a=r(e))&&(l&&(l+=" "),l+=a);return l}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,t){var l=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=Symbol.for("react.element"),n=Symbol.for("react.fragment"),s=Object.prototype.hasOwnProperty,u=l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,o={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,t){var l,n={},d=null,c=null;for(l in void 0!==t&&(d=""+t),void 0!==a.key&&(d=""+a.key),void 0!==a.ref&&(c=a.ref),a)s.call(a,l)&&!o.hasOwnProperty(l)&&(n[l]=a[l]);if(e&&e.defaultProps)for(l in a=e.defaultProps)void 0===n[l]&&(n[l]=a[l]);return{$$typeof:i,type:e,key:d,ref:c,props:n,_owner:u.current}}a.Fragment=n,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,t){e.exports=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/hooks/useControlledValue/useControlledValue.ts"(e,a,t){var l=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=t("../ui-base/src/hooks/useCommittedRef.ts");function useControlledValue(e){let{value:a,defaultValue:t}=e,n=(0,l.useRef)(void 0!==a);(0,l.useLayoutEffect)(function warnOnControlledToUncontrolledTransition(){n.current=void 0!==a});let s=i.R(e),[u,o]=(0,l.useState)(()=>t),d=(0,l.useRef)(t);return{value:void 0!==a?a:u,onChange:(0,l.useCallback)(e=>{let a="function"==typeof e?e(void 0!==s.current.value?s.current.value:d.current):e;void 0===s.current.value&&(d.current=a,o(()=>a)),s.current.isDisabled||s.current.onChange?.(a)},[s]),reset:(0,l.useCallback)(e=>{let a=s.current;if(void 0!==a.value)return a.value;let t=e?e(d.current,a.defaultValue):a.defaultValue;return d.current=t,o(()=>t),t},[s])}}t.d(a,{},{j:useControlledValue})},"../ui-base/src/hooks/useFocus/useFocus.ts"(e,a,t){var l=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=t("../ui-base/src/hooks/useCommittedRef.ts"),n=t("../ui-base/src/utilities/composedTree.ts");function isNativeTargetFocused(e){let a=n._(e),t=n.c(a);if(9!==t&&11!==t)return!1;let l=n.n(a),i=n.S(e);return l===e&&void 0!==i&&!0===n.L(i,"hasFocus")}function useFocus(e={}){let{isDisabled:a=!1}=e,t=i.R(e),n=(0,l.useRef)(0),s=(0,l.useCallback)(e=>{if(e.target!==e.currentTarget||t.current.isDisabled)return;n.current+=1;let a=n.current;t.current.onFocus?.({type:"focus",target:e.target}),n.current===a&&!t.current.isDisabled&&isNativeTargetFocused(e.currentTarget)&&t.current.onFocusChange?.(!0)},[t]),u=(0,l.useCallback)(e=>{if(e.target!==e.currentTarget||t.current.isDisabled)return;n.current+=1;let a=n.current;t.current.onBlur?.({type:"blur",target:e.target}),n.current!==a||t.current.isDisabled||isNativeTargetFocused(e.currentTarget)||t.current.onFocusChange?.(!1)},[t]);return a?{focusProps:{}}:{focusProps:{onFocus:s,onBlur:u}}}t.d(a,{},{i:useFocus})},"../ui-base/src/hooks/useFocusVisible/useFocusVisible.ts"(e,a,t){var l=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=t("../ui-base/src/utilities/composedTree.ts");let n=new WeakMap,s=new Set(["Shift","Control","Alt","Meta","AltGraph","CapsLock","NumLock","ScrollLock","Fn","FnLock","Symbol","SymbolLock"]);function getDocumentChain(e){let a=[e],t=e;for(;;){let e;try{let a=i.D(t),l=a?i.Z(a,"frameElement"):null;e=l?i.S(l):void 0}catch{break}if(!e||a.includes(e))break;a.push(e),t=e}return a}function getModalityContext(e){let a=e[e.length-1],t=n.get(a);return t||(t={modality:"pointer",listeners:new Set,documents:new Map},n.set(a,t)),t}function observeDocument(e,a){let t=e.documents.get(a);if(t)t.count+=1;else{let notify=()=>{for(let a of[...e.listeners])a()},onKeyDown=a=>{s.has(a.key)||(e.modality="keyboard",notify())},onPointerDown=()=>{e.modality="pointer",notify()},t=i.D(a),onWindowFocusChange=e=>{e.target===t&&notify()};i.L(a,"addEventListener",["keydown",onKeyDown,!0]),i.L(a,"addEventListener",["pointerdown",onPointerDown,!0]),i.L(a,"addEventListener",["mousedown",onPointerDown,!0]),t?.addEventListener("focus",onWindowFocusChange),t?.addEventListener("blur",onWindowFocusChange),e.documents.set(a,{count:1,remove:()=>{i.L(a,"removeEventListener",["keydown",onKeyDown,!0]),i.L(a,"removeEventListener",["pointerdown",onPointerDown,!0]),i.L(a,"removeEventListener",["mousedown",onPointerDown,!0]),t?.removeEventListener("focus",onWindowFocusChange),t?.removeEventListener("blur",onWindowFocusChange)}})}return()=>{let t=e.documents.get(a);!t||(t.count-=1,t.count>0||(t.remove(),e.documents.delete(a)))}}function subscribeModality(e,a){let t=getDocumentChain(e),l=getModalityContext(t),i=t.map(e=>observeDocument(l,e));l.listeners.add(a);let n=!0;return()=>{if(n)for(let e of(n=!1,l.listeners.delete(a),i))e()}}function getCurrentModality(e){return getModalityContext(getDocumentChain(e)).modality}function ownsFocus(e){let a=i._(e),t=i.S(e);return e.isConnected&&!!(t?i.L(t,"hasFocus"):void 0)&&(9===i.c(a)||11===i.c(a))&&i.n(a)===e}function useFocusVisible(e={}){let{isDisabled:a=!1}=e,t=(0,l.useRef)(e);(0,l.useLayoutEffect)(function publishCommittedFocusVisibleOptions(){t.current=e});let n=(0,l.useRef)(null),s=(0,l.useRef)(null),[u,o]=(0,l.useState)({isFocused:!1,modality:"pointer"}),d=(0,l.useRef)({committed:u,requested:u}),c=(0,l.useCallback)(()=>{let e=n.current,a={isFocused:!t.current.isDisabled&&null!==e&&ownsFocus(e),modality:e?getCurrentModality(i.S(e)):"pointer"},{committed:l,requested:s}=d.current;(l.isFocused!==a.isFocused||l.modality!==a.modality||s.isFocused!==a.isFocused||s.modality!==a.modality)&&(d.current.requested=a,o(a))},[]),m=(0,l.useCallback)(()=>{let e=n.current?i.S(n.current):void 0;s.current?.ownerDocument!==e&&(s.current?.unsubscribe(),s.current=e?{ownerDocument:e,unsubscribe:subscribeModality(e,c)}:null)},[c]),p=(0,l.useCallback)(e=>{n.current=e,m(),c()},[c,m]);(0,l.useLayoutEffect)(function reconcileObservedFocusOnCommit(){d.current.committed=u,m(),c()}),(0,l.useLayoutEffect)(function disposeModalitySubscription(){return()=>{s.current?.unsubscribe(),s.current=null}},[]);let f=!a&&u.isFocused,b=f&&"keyboard"===u.modality,g=(0,l.useRef)(!1);(0,l.useEffect)(function notifyFocusVisibilityChange(){g.current!==b&&(g.current=b,t.current.onFocusVisibleChange?.(b))},[b]);let v=(0,l.useCallback)(e=>{e.target===e.currentTarget&&n.current===e.currentTarget&&(m(),c())},[c,m]);return{isFocusVisible:b,isFocused:f,focusVisibleRef:p,focusVisibleProps:a?{}:{onFocus:v,onBlur:v}}}t.d(a,{},{Y:useFocusVisible,b:getCurrentModality})},"../ui-base/src/utilities/decimalArithmetic.ts"(e,a,t){function decimalFromNumber(e){let[a,t="0"]=e.toString().split("e"),[l,i=""]=a.split("."),n=BigInt(l+i),s=Number(t)-i.length;for(;0n!==n&&n%10n===0n;)n/=10n,s+=1;return{coefficient:n,exponent:s}}function coefficientAt(e,a){return e.coefficient*10n**BigInt(e.exponent-a)}function decimalToNumber(e,a){return Number(`${e}e${a}`)}function roundDecimalQuotient(e,a){let t=e/a,l=e%a*2n;return l>=a?t+1n:l<-a?t-1n:t}t.d(a,{},{D:roundDecimalQuotient,N:decimalFromNumber,_:decimalToNumber,d:coefficientAt})}}]);