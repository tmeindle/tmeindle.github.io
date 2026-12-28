/*! LICENSE: components-Slider-stories-Slider-stories.30a2122c.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["cp"],{"./src/components/Slider/Slider.module.scss"(e,a){a.A={wrapper:"wrapper-AGKlD3UONu","wrapper-horizontal":"wrapper-horizontal-eWvozkAImc",wrapperHorizontal:"wrapper-horizontal-eWvozkAImc","wrapper-sm":"wrapper-sm-yiSDKGW8bA",wrapperSm:"wrapper-sm-yiSDKGW8bA","wrapper-md":"wrapper-md-BOPQpM_97I",wrapperMd:"wrapper-md-BOPQpM_97I","wrapper-lg":"wrapper-lg-iiMt8BdUrQ",wrapperLg:"wrapper-lg-iiMt8BdUrQ",wrapperDisabled:"wrapperDisabled-WUSXQBCJDW",header:"header-wVtdaOzwdu",valueLabel:"valueLabel-zkYg2uC4If",trackWrapper:"trackWrapper-FTZQI5AlNo",track:"track-qHPzd_VRjw",input:"input-TwflmoF3Ev","track-sm":"track-sm-xkd3EfhmC6",trackSm:"track-sm-xkd3EfhmC6","track-md":"track-md-namYfq_kDs",trackMd:"track-md-namYfq_kDs","track-lg":"track-lg-EoEx29d4n3",trackLg:"track-lg-EoEx29d4n3",fill:"fill-IZYTovbzcW","input-sm":"input-sm-JTNqVgG7jr",inputSm:"input-sm-JTNqVgG7jr","input-md":"input-md-PsCdzMOKFU",inputMd:"input-md-PsCdzMOKFU","input-lg":"input-lg-_jNdcch_xs",inputLg:"input-lg-_jNdcch_xs",marks:"marks-QZZZmrKUs5",mark:"mark-VpMCy0EBCg",markLabel:"markLabel-h0VdfAfodq","wrapper-vertical":"wrapper-vertical-zxKkSHahkg",wrapperVertical:"wrapper-vertical-zxKkSHahkg"}},"./src/components/Slider/stories/Slider.stories.tsx"(e,a,t){t.r(a),t.d(a,{CssDirection:()=>A,DarkMode:()=>B,DecimalPrecision:()=>E,Default:()=>R,Disabled:()=>F,FractionalSteps:()=>k,IndependentRanges:()=>P,Large:()=>M,LargeFiniteRanges:()=>O,LightAndDarkSideBySide:()=>T,LightMode:()=>$,MinimumDefault:()=>D,RangeSlider:()=>z,RangeSliderDisabled:()=>W,RangeSliderUncontrolled:()=>N,Showcase:()=>y,Small:()=>L,Uncontrolled:()=>C,VerticalAncestor:()=>_,VerticalWithMarks:()=>I,WithMarks:()=>j,WithValueLabel:()=>w,__namedExportsOrder:()=>H,default:()=>S});var l=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),i=t("./stories/support/Examples.tsx"),s=t("./src/components/FormField/FormField.tsx"),n=t("./src/components/Slider/Slider.tsx"),d=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),u=t("../ui-base/src/internal/react/useCommittedRef.ts"),m=t("../ui-base/src/utilities/forwardRef/index.ts"),c=t("../ui-base/src/utilities/composeRefs/index.ts"),p=t("../ui-base/src/components/BaseSlider/normalizeRangeValue.ts"),f=t("../ui-base/src/components/BaseSlider/rangeGeometry.ts"),b=t("../ui-base/src/components/BaseSlider/BaseSlider.tsx"),h=t("../ui-base/src/hooks/useControlledValue/useControlledValue.ts"),g=t("../ui-base/src/hooks/useFormReset/useFormReset.ts"),v=t("./src/components/Slider/Slider.module.scss"),x={trackWrapper:"trackWrapper-v7XG1kB_7n","trackWrapper-sm":"trackWrapper-sm-ai5wHxSXiJ",trackWrapperSm:"trackWrapper-sm-ai5wHxSXiJ","trackWrapper-md":"trackWrapper-md-HKMzD6VAkY",trackWrapperMd:"trackWrapper-md-HKMzD6VAkY","trackWrapper-lg":"trackWrapper-lg-ek8qHnqEZl",trackWrapperLg:"trackWrapper-lg-ek8qHnqEZl",track:"track-CDQw6cpE8F",thumb:"thumb-wTzIkiOZ0g","track-sm":"track-sm-wFP4hbE4g6",trackSm:"track-sm-wFP4hbE4g6","track-md":"track-md-Pbk_Q4nZEe",trackMd:"track-md-Pbk_Q4nZEe","track-lg":"track-lg-BsAZazN1g4",trackLg:"track-lg-BsAZazN1g4",fill:"fill-OGkzaibJN3","thumb-sm":"thumb-sm-ijoXMhMcd1",thumbSm:"thumb-sm-ijoXMhMcd1","thumb-md":"thumb-md-fBXKw70MIc",thumbMd:"thumb-md-fBXKw70MIc","thumb-lg":"thumb-lg-JRZC9X1rTI",thumbLg:"thumb-lg-JRZC9X1rTI"};function nativeResetActive(e){return e.isTrusted&&e.eventPhase!==Event.NONE}function acceptedDefaults(e){if(e)return!nativeResetActive(e.event)&&e.didReset?.()?e.defaults:e.previous}function publishEndpoint(e,a,[t,l],i){if("low"===a){let a=String(i?Math.max(l,i[1]):l);e.max!==a&&(e.max=a),e.value=String(t)}else{let a=String(i?Math.min(t,i[0]):t);e.min!==a&&(e.min=a),e.value=String(l)}}let V=m.R(function MultiThumbSliderRender({ref:e,min:a=0,max:t=100,minValue:i,maxValue:s,defaultMinValue:n,defaultMaxValue:m,step:V=1,disabled:S=!1,readOnly:y=!1,onChange:R,minLabel:w="Minimum",maxLabel:k="Maximum",size:j="md",showValueLabel:L=!1,formatValue:M,className:F,id:A,"aria-label":_,"aria-labelledby":C,"aria-describedby":D,"aria-invalid":N}){let z=(0,d.useId)(),E=`${z}-min-label`,W=`${z}-max-label`,T=C?.trim()||void 0,thumbLabel=e=>_?.trim()?`${_.trim()} ${e}`:e,{value:$,onChange:B,reset:I}=h.j({value:i,defaultValue:n??a}),{value:P,onChange:O,reset:H}=h.j({value:s,defaultValue:m??t}),[U,Q]=p.V($??a,P??t,a,t,V),Z=i??n??a,K=s??m??t,X=p.V(Z,K,a,t,V),G=(0,d.useRef)(null),J=(0,d.useRef)(null),Y=(0,d.useRef)(null),ee=(0,d.useRef)({}),ea=(0,d.useCallback)(e=>{e&&(ee.current.low=e)},[]),er=(0,d.useCallback)(e=>{e&&(ee.current.high=e)},[]);function endpointOf(e){return ee.current.low===e?"low":ee.current.high===e?"high":void 0}let et=u.R({disabled:S,readOnly:y,min:a,max:t,step:V,minValue:i,maxValue:s,onChange:R,resetPair:X}),el=(0,d.useRef)([U,Q]),ei=(0,d.useRef)(0),es=(0,d.useRef)(null);(0,d.useInsertionEffect)(function publishCommittedPair(){el.current=[U,Q],ei.current+=1},[U,Q,i,s,a,t,V]);let[en,ed]=X;(0,d.useInsertionEffect)(function publishNativeValues(){let e=es.current?.deref();e&&nativeResetActive(e.event)&&(e.defaults=[Z,K]);let l=acceptedDefaults(e);l&&(el.current=p.V(i??l[0],s??l[1],a,t,V));let{low:n,high:d}=ee.current;n&&publishEndpoint(n,"low",el.current),d&&publishEndpoint(d,"high",el.current)},[U,Q,Z,K,i,s,a,t,V]);let eo=(0,d.useRef)(new Map);function prepareActiveResets(){for(let e of eo.current.values())e.prepare()}(0,d.useInsertionEffect)(prepareActiveResets),(0,d.useInsertionEffect)(function retainResetParticipants(){let e=eo.current;return()=>{for(let a of e.values())a.finish()}},[]);let{formResetRef:eu,refreshFormResetControls:em,settlePendingFormResets:ec}=g.F({getForm:()=>J.current?.form,descriptorResolution:"mounted",getResetContext:e=>{let a={event:e,defaults:[Z,K],previous:acceptedDefaults(es.current?.deref())};return es.current=new WeakRef(a),a},getControls:e=>{let[a,t]=X,l=e.flatMap(e=>"input"in e&&e.input?[e.input]:[]),i=J.current??l.find(e=>"low"===endpointOf(e)),s=Y.current??l.find(e=>"high"===endpointOf(e)),prepareBounds=(e,a,t)=>{let l=endpointOf(e),n=a.composedPath().at(-1);if(!l||!n||e.form!==a.target||a.defaultPrevented)return;let d=eo.current;d.get(e)?.finish();let o=es.current?.deref();o?.event===a&&(o.didReset??=t);let u=el.current,m=ei.current,c=[i?.valueAsNumber??u[0],s?.valueAsNumber??u[1]],livePair=()=>ei.current===m?c:el.current,prepare=()=>{if(!nativeResetActive(a)||e.form!==a.target)return;let t=et.current.resetPair,i=String(t[+("low"!==l)]);e.defaultValue!==i&&(e.defaultValue=i),publishEndpoint(e,l,livePair(),a.defaultPrevented?void 0:t)},finish=t=>{if(t&&(t!==a||!nativeResetActive(a))||(n.removeEventListener("reset",finish),d.delete(e),!t))return;let i=!a.defaultPrevented&&e.form===a.target;publishEndpoint(e,l,i?et.current.resetPair:livePair())};prepare(),d.set(e,{prepare,finish}),n.addEventListener("reset",finish),queueMicrotask(function checkStoppedReset(){if(d.get(e)?.finish===finish){if(nativeResetActive(a))return void setTimeout(checkStoppedReset,0);finish(),t()||publishEndpoint(e,l,livePair())}})};return[...i?[{input:i,defaultValue:a,onResetCapture:prepareBounds}]:[],...s?[{input:s,defaultValue:t,onResetCapture:prepareBounds}]:[]]},onReset:(e,l)=>{let i=es.current?.deref();i&&nativeResetActive(i.event)?i.previous=void 0:es.current=null;let s=l.at(-1)?.defaults,n=I((e,a)=>s?.[0]??a)??a,d=H((e,a)=>s?.[1]??a)??t;for(let l of(el.current=p.V(n,d,a,t,V),ei.current+=1,e))if("input"in l&&l.input){let e=endpointOf(l.input);e&&publishEndpoint(l.input,e,el.current)}}}),ep=c.s(J,ea,eu),ef=c.s(Y,er,em);c.C(e,()=>G.current,[]);let eb=M?M(U):String(U),eh=M?M(Q):String(Q),eg=f.o(U,a,t),ev=100*eg,ex=f.o(Q,a,t),eV=100*ex,handleThumbChange=e=>{if("change"===e.type&&"input"===e.nativeEvent.type)return;let a=e.target===J.current?"min":"max",t="min"===a?J.current:Y.current;if(!t||e.target!==t)return;let l=t.valueAsNumber;ec();let i=et.current;if(("min"===a?J.current:Y.current)!==t||!t.isConnected)return;if(i.disabled||i.readOnly||t.matches(":disabled")){t.value=String(el.current[+("min"!==a)]);return}let[s,n]=el.current,d=p.a(l,i.min,i.max,i.step),o="min"===a?[Math.min(d,n),n]:[s,Math.max(d,s)];if(o[0]===s&&o[1]===n){publishEndpoint(t,"min"===a?"low":"high",el.current),prepareActiveResets();return}el.current=p.V(i.minValue??o[0],i.maxValue??o[1],i.min,i.max,i.step),(el.current[0]!==s||el.current[1]!==n)&&(ei.current+=1),J.current&&publishEndpoint(J.current,"low",el.current),Y.current&&publishEndpoint(Y.current,"high",el.current),prepareActiveResets(),B(o[0]),O(o[1]),i.onChange?.(o)},eS=o.A(v.A.wrapper,v.A["wrapper-horizontal"],v.A[`wrapper-${j}`],S&&v.A.wrapperDisabled,F);return(0,l.jsxs)("div",{ref:G,className:eS,id:A,role:"group","aria-label":_,"aria-labelledby":T,"aria-describedby":D,children:[L?(0,l.jsx)("div",{className:v.A.header,children:(0,l.jsxs)("span",{className:v.A.valueLabel,children:[eb," – ",eh]})}):null,T?(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("span",{id:E,hidden:!0,children:w}),(0,l.jsx)("span",{id:W,hidden:!0,children:k})]}):null,(0,l.jsxs)("div",{className:o.A(x.trackWrapper,x[`trackWrapper-${j}`]),onInput:handleThumbChange,onChange:handleThumbChange,children:[(0,l.jsx)("div",{className:o.A(x.track,x[`track-${j}`]),children:(0,l.jsx)("div",{className:x.fill,style:{insetInlineStart:`${ev}%`,width:`${eV-ev}%`}})}),(0,l.jsx)(b.j,{ref:ep,min:a,max:Q,defaultValue:en,step:V,disabled:S,readOnly:y,"aria-label":T?void 0:thumbLabel(w),"aria-labelledby":T?`${T} ${E}`:void 0,"aria-describedby":D,"aria-invalid":N,"aria-valuetext":M?eb:void 0,className:o.A(x.thumb,x[`thumb-${j}`]),style:{insetInlineStart:0,"--_slider-travel":ex,zIndex:eg>.5?3:1}}),(0,l.jsx)(b.j,{ref:ef,min:U,max:t,defaultValue:ed,step:V,disabled:S,readOnly:y,"aria-label":T?void 0:thumbLabel(k),"aria-labelledby":T?`${T} ${W}`:void 0,"aria-describedby":D,"aria-invalid":N,"aria-valuetext":M?eh:void 0,className:o.A(x.thumb,x[`thumb-${j}`]),style:{insetInlineEnd:0,"--_slider-travel":1-eg,zIndex:2}})]})]})});function SliderField({title:e,disabled:a,readOnly:t,...i}){return(0,l.jsx)(s.z,{title:e,disabled:a,readOnly:t,control:({controlProps:e})=>(0,l.jsx)(n.A,{...i,...e})})}function RangeField({title:e,disabled:a,readOnly:t,...i}){return(0,l.jsx)(s.z,{labelMode:"aria",title:e,disabled:a,readOnly:t,helper:a||t?void 0:()=>"Drag a thumb or focus it and use the arrow keys.",control:({controlProps:e})=>(0,l.jsx)(V,{...i,...e})})}var S={title:"Components/Slider",component:n.A,tags:["autodocs"],argTypes:{min:{control:"number",table:{defaultValue:{summary:"0"}}},max:{control:"number",table:{defaultValue:{summary:"100"}}},value:{control:!1,description:"Controlled value; pair with onChange."},defaultValue:{control:"number",description:"Initial value in uncontrolled mode. Defaults to min when omitted.",table:{defaultValue:{summary:"min"}}},step:{control:"number",table:{defaultValue:{summary:"1"}}},size:{control:"select",options:["sm","md","lg"],table:{defaultValue:{summary:"md"}}},disabled:{control:"boolean",table:{defaultValue:{summary:"false"}}},showValueLabel:{control:"boolean",table:{defaultValue:{summary:"false"}}},"aria-label":{control:"text",description:"Name used as the field title in this story."},style:{control:!1,description:"Outer-wrapper width, spacing, direction and component tokens."}},args:{defaultValue:50,"aria-label":"Volume"},render:({"aria-label":e,...a})=>(0,l.jsx)(SliderField,{...a,title:()=>e})};let y={name:"Orientations and sizes",parameters:{controls:{disable:!0}},render:()=>(0,l.jsx)(i.U,{label:"Slider comparison",rowHeading:"Orientation",rows:["horizontal","vertical"],columns:i.L,cell:(e,a)=>(0,l.jsx)("div",{style:{minWidth:"9rem",minHeight:"vertical"===e?"10rem":void 0},children:(0,l.jsx)(SliderField,{size:a,orientation:e,defaultValue:40,showValueLabel:!0,title:()=>"Volume"})})})},R={args:{defaultValue:50,"aria-label":"Volume",showValueLabel:!0}},w={name:"With value label",args:{defaultValue:75,"aria-label":"Brightness",showValueLabel:!0,formatValue:e=>`${e}%`}},k={args:{"aria-label":"Fine adjustment",min:-.25,max:.5,step:.1,defaultValue:0,showValueLabel:!0},parameters:{docs:{description:{story:"The minimum anchors each step. A default of 0 lands on 0.05, and End selects 0.45."}}}},j={name:"With marks",args:{defaultValue:50,min:0,max:100,step:25,"aria-label":"Opacity",showValueLabel:!0,formatValue:e=>`${e}%`,marks:[{value:0,label:()=>"0%"},{value:25,label:()=>"25%"},{value:50,label:()=>"50%"},{value:75,label:()=>"75%"},{value:100,label:()=>"100%"}]}},L={args:{size:"sm",defaultValue:30,"aria-label":"Small slider"}},M={args:{size:"lg",defaultValue:70,"aria-label":"Large slider"}},F={args:{disabled:!0,defaultValue:60,"aria-label":"Disabled"}},A={render:()=>(0,l.jsxs)("div",{dir:"ltr",style:{display:"grid",gap:"1.5rem",maxWidth:400},children:[(0,l.jsx)(SliderField,{title:()=>"CSS RTL over HTML LTR",defaultValue:25,style:{direction:"rtl"},marks:[{value:0,label:()=>"0"},{value:25,label:()=>"25"},{value:100,label:()=>"100"}],showValueLabel:!0}),(0,l.jsx)("div",{dir:"rtl",children:(0,l.jsx)(SliderField,{title:()=>"CSS LTR over HTML RTL",defaultValue:25,style:{direction:"ltr"},marks:[{value:0,label:()=>"0"},{value:25,label:()=>"25"},{value:100,label:()=>"100"}],showValueLabel:!0})})]})},_={render:()=>(0,l.jsx)("div",{style:{writingMode:"vertical-rl",direction:"rtl",padding:"2rem"},children:(0,l.jsxs)("div",{style:{display:"grid",gap:"2rem",width:280},children:[(0,l.jsx)(SliderField,{title:()=>"Horizontal volume",defaultValue:25,showValueLabel:!0,marks:[{value:0,label:()=>"Quiet"},{value:100,label:()=>"Loud"}]}),(0,l.jsx)(RangeField,{title:()=>"Horizontal range",defaultMinValue:25,defaultMaxValue:75,showValueLabel:!0}),(0,l.jsx)(SliderField,{title:()=>"Vertical volume",orientation:"vertical",defaultValue:25,showValueLabel:!0})]})})},C={render:()=>(0,l.jsx)(SliderField,{defaultValue:30,title:()=>"Volume (uncontrolled)",showValueLabel:!0})},D={name:"Omitted defaultValue (starts at min)",render:()=>(0,l.jsx)(SliderField,{min:20,max:80,title:()=>"Volume",showValueLabel:!0})},N={name:"Range Slider (uncontrolled)",render:()=>(0,l.jsx)("div",{style:{maxWidth:400},children:(0,l.jsx)(RangeField,{defaultMinValue:25,defaultMaxValue:75,title:()=>"Price range (uncontrolled)",showValueLabel:!0,formatValue:e=>`$${e}`})})},z={name:"Range Slider (MultiThumb)",parameters:{docs:{description:{story:"Tab reaches Minimum then Maximum. End on Minimum and Home on Maximum move to the other thumb. Use the opposite key to reopen the range."}}},render:()=>(0,l.jsx)("div",{style:{maxWidth:400},children:(0,l.jsx)(RangeField,{min:0,max:100,defaultMinValue:25,defaultMaxValue:75,title:()=>"Price range",showValueLabel:!0,formatValue:e=>`$${e}`})})},E={name:"Decimal precision and ties",render:()=>(0,l.jsxs)("div",{style:{display:"grid",gap:"1.5rem",maxWidth:400},children:[(0,l.jsx)(SliderField,{min:1e3,max:1000.3,step:.1,defaultValue:1000.05,title:()=>"Single value at a decimal tie",showValueLabel:!0,formatValue:e=>`$${e}`}),(0,l.jsx)(RangeField,{min:1e3,max:1000.3,step:.1,defaultMinValue:1000.05,defaultMaxValue:1000.25,title:()=>"Range values at decimal ties",showValueLabel:!0,formatValue:e=>`$${e}`})]})},W={name:"Range Slider (disabled)",render:()=>(0,l.jsx)("div",{style:{maxWidth:400},children:(0,l.jsx)(RangeField,{min:0,max:100,defaultMinValue:20,defaultMaxValue:80,disabled:!0,title:()=>"Disabled range",showValueLabel:!0})})},T={name:"Light & Dark (side by side)",parameters:{layout:"fullscreen"},render:()=>(0,l.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",minHeight:"100vh"},children:[(0,l.jsxs)("div",{"data-theme":"light",style:{display:"flex",flexDirection:"column",gap:"1.5rem",padding:"2rem",background:"var(--ui-color-background)"},children:[(0,l.jsx)("p",{style:{color:"var(--ui-color-text-secondary)",fontSize:"0.75rem",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.05em",margin:0},children:"Light Mode"}),(0,l.jsx)(SliderField,{defaultValue:50,title:()=>"Volume",showValueLabel:!0}),(0,l.jsx)(SliderField,{defaultValue:75,title:()=>"Brightness",showValueLabel:!0,formatValue:e=>`${e}%`,size:"sm"}),(0,l.jsx)(SliderField,{defaultValue:30,title:()=>"Large",size:"lg"}),(0,l.jsx)(SliderField,{defaultValue:60,title:()=>"Disabled",disabled:!0}),(0,l.jsx)(RangeField,{min:0,max:100,defaultMinValue:25,defaultMaxValue:75,title:()=>"Range",showValueLabel:!0})]}),(0,l.jsxs)("div",{"data-theme":"dark",style:{display:"flex",flexDirection:"column",gap:"1.5rem",padding:"2rem",background:"var(--ui-color-background)"},children:[(0,l.jsx)("p",{style:{color:"var(--ui-color-text-secondary)",fontSize:"0.75rem",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.05em",margin:0},children:"Dark Mode"}),(0,l.jsx)(SliderField,{defaultValue:50,title:()=>"Volume",showValueLabel:!0}),(0,l.jsx)(SliderField,{defaultValue:75,title:()=>"Brightness",showValueLabel:!0,formatValue:e=>`${e}%`,size:"sm"}),(0,l.jsx)(SliderField,{defaultValue:30,title:()=>"Large",size:"lg"}),(0,l.jsx)(SliderField,{defaultValue:60,title:()=>"Disabled",disabled:!0}),(0,l.jsx)(RangeField,{min:0,max:100,defaultMinValue:25,defaultMaxValue:75,title:()=>"Range",showValueLabel:!0})]})]})},$={args:R.args,globals:{theme:"light"},decorators:[e=>(0,l.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,l.jsx)(e,{})})]},B={args:R.args,globals:{theme:"dark"},decorators:[e=>(0,l.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,l.jsx)(e,{})})]},I={args:{value:void 0,defaultValue:25,orientation:"vertical","aria-label":"Volume",showValueLabel:!0,step:25,marks:[{value:0,label:()=>"Quiet"},{value:50,label:()=>"Medium"},{value:100,label:()=>"Loud"}]}},P={render:()=>(0,l.jsxs)("div",{style:{display:"grid",gap:"1.5rem",maxWidth:400},children:[(0,l.jsx)(RangeField,{title:()=>"Price range",defaultMinValue:20,defaultMaxValue:80,showValueLabel:!0,formatValue:e=>`$${e}`}),(0,l.jsx)(RangeField,{title:()=>"Delivery window",minLabel:"Earliest",maxLabel:"Latest",defaultMinValue:10,defaultMaxValue:90,showValueLabel:!0})]})},O={render:()=>(0,l.jsxs)("div",{style:{display:"grid",gap:"1.5rem",maxWidth:400,paddingInline:"2rem"},children:[(0,l.jsx)(SliderField,{title:()=>"Magnitude",min:-1e308,max:1e308,step:1e308,defaultValue:0,showValueLabel:!0,formatValue:e=>e.toExponential(),marks:[{value:-1e308,label:()=>"Minimum"},{value:0,label:()=>"Zero"},{value:1e308,label:()=>"Maximum"}]}),(0,l.jsx)(RangeField,{title:()=>"Magnitude interval",min:-1e308,max:1e308,step:1e308,defaultMinValue:-1e308,defaultMaxValue:-1e308,showValueLabel:!0,formatValue:e=>e.toExponential()})]})},H=["Showcase","Default","WithValueLabel","FractionalSteps","WithMarks","Small","Large","Disabled","CssDirection","VerticalAncestor","Uncontrolled","MinimumDefault","RangeSliderUncontrolled","RangeSlider","DecimalPrecision","RangeSliderDisabled","LightAndDarkSideBySide","LightMode","DarkMode","VerticalWithMarks","IndependentRanges","LargeFiniteRanges"];y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Orientations and sizes',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleMatrix
      label="Slider comparison"
      rowHeading="Orientation"
      rows={['horizontal', 'vertical'] as const}
      columns={sizes}
      cell={(orientation, size) => (
        <div style={{ minWidth: '9rem', minHeight: orientation === 'vertical' ? '10rem' : undefined }}>
          <SliderField size={size} orientation={orientation} defaultValue={40} showValueLabel title={() => 'Volume'} />
        </div>
      )}
    />
  ),
}`,...y.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: 50,
    'aria-label': 'Volume',
    showValueLabel: true,
  },
}`,...R.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'With value label',
  args: {
    defaultValue: 75,
    'aria-label': 'Brightness',
    showValueLabel: true,
    formatValue: (v: number) => \`$\{v}%\`,
  },
}`,...w.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Fine adjustment',
    min: -0.25,
    max: 0.5,
    step: 0.1,
    defaultValue: 0,
    showValueLabel: true,
  },
  parameters: {
    docs: {
      description: { story: 'The minimum anchors each step. A default of 0 lands on 0.05, and End selects 0.45.' },
    },
  },
}`,...k.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'With marks',
  args: {
    defaultValue: 50,
    min: 0,
    max: 100,
    step: 25,
    'aria-label': 'Opacity',
    showValueLabel: true,
    formatValue: (v: number) => \`$\{v}%\`,
    marks: [
      { value: 0, label: () => '0%' },
      { value: 25, label: () => '25%' },
      { value: 50, label: () => '50%' },
      { value: 75, label: () => '75%' },
      { value: 100, label: () => '100%' },
    ],
  },
}`,...j.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: { size: 'sm', defaultValue: 30, 'aria-label': 'Small slider' },
}`,...L.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: { size: 'lg', defaultValue: 70, 'aria-label': 'Large slider' },
}`,...M.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: { disabled: true, defaultValue: 60, 'aria-label': 'Disabled' },
}`,...F.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div dir="ltr" style={{ display: 'grid', gap: '1.5rem', maxWidth: 400 }}>
      <SliderField
        title={() => 'CSS RTL over HTML LTR'}
        defaultValue={25}
        style={{ direction: 'rtl' }}
        marks={[
          { value: 0, label: () => '0' },
          { value: 25, label: () => '25' },
          { value: 100, label: () => '100' },
        ]}
        showValueLabel
      />
      <div dir="rtl">
        <SliderField
          title={() => 'CSS LTR over HTML RTL'}
          defaultValue={25}
          style={{ direction: 'ltr' }}
          marks={[
            { value: 0, label: () => '0' },
            { value: 25, label: () => '25' },
            { value: 100, label: () => '100' },
          ]}
          showValueLabel
        />
      </div>
    </div>
  ),
}`,...A.parameters?.docs?.source},description:{story:"Native travel, logical fill and centered marks share the wrapper's CSS direction.",...A.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div style={{ writingMode: 'vertical-rl', direction: 'rtl', padding: '2rem' }}>
      <div style={{ display: 'grid', gap: '2rem', width: 280 }}>
        <SliderField
          title={() => 'Horizontal volume'}
          defaultValue={25}
          showValueLabel
          marks={[
            { value: 0, label: () => 'Quiet' },
            { value: 100, label: () => 'Loud' },
          ]}
        />
        <RangeField title={() => 'Horizontal range'} defaultMinValue={25} defaultMaxValue={75} showValueLabel />
        <SliderField title={() => 'Vertical volume'} orientation="vertical" defaultValue={25} showValueLabel />
      </div>
    </div>
  ),
}`,..._.parameters?.docs?.source},description:{story:"The selected native axis and decoration stay aligned inside vertical text flow.",..._.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <SliderField defaultValue={30} title={() => 'Volume (uncontrolled)'} showValueLabel />,
}`,...C.parameters?.docs?.source},description:{story:"Uncontrolled slider — no `value` or `onChange` props.\n`defaultValue` sets the initial thumb position; the value label updates on interaction.",...C.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Omitted defaultValue (starts at min)',
  render: () => <SliderField min={20} max={80} title={() => 'Volume'} showValueLabel />,
}`,...D.parameters?.docs?.source},description:{story:"The styled composition uses its minimum as the initial uncontrolled value.",...D.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Range Slider (uncontrolled)',
  render: () => (
    <div style={{ maxWidth: 400 }}>
      <RangeField
        defaultMinValue={25}
        defaultMaxValue={75}
        title={() => 'Price range (uncontrolled)'}
        showValueLabel
        formatValue={(v) => \`$$\{v}\`}
      />
    </div>
  ),
}`,...N.parameters?.docs?.source},description:{story:"Uncontrolled range slider — no `minValue`/`maxValue` or `onChange` props.\n`defaultMinValue`/`defaultMaxValue` set initial positions; both labels update on interaction.",...N.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Range Slider (MultiThumb)',
  parameters: {
    docs: {
      description: {
        story:
          'Tab reaches Minimum then Maximum. End on Minimum and Home on Maximum move to the other thumb. Use the opposite key to reopen the range.',
      },
    },
  },
  render: () => (
    <div style={{ maxWidth: 400 }}>
      <RangeField
        min={0}
        max={100}
        defaultMinValue={25}
        defaultMaxValue={75}
        title={() => 'Price range'}
        showValueLabel
        formatValue={(v) => \`$$\{v}\`}
      />
    </div>
  ),
}`,...z.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Decimal precision and ties',
  render: () => (
    <div style={{ display: 'grid', gap: '1.5rem', maxWidth: 400 }}>
      <SliderField
        min={1000}
        max={1000.3}
        step={0.1}
        defaultValue={1000.05}
        title={() => 'Single value at a decimal tie'}
        showValueLabel
        formatValue={(value) => \`$$\{value}\`}
      />
      <RangeField
        min={1000}
        max={1000.3}
        step={0.1}
        defaultMinValue={1000.05}
        defaultMaxValue={1000.25}
        title={() => 'Range values at decimal ties'}
        showValueLabel
        formatValue={(value) => \`$$\{value}\`}
      />
    </div>
  ),
}`,...E.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Range Slider (disabled)',
  render: () => (
    <div style={{ maxWidth: 400 }}>
      <RangeField
        min={0}
        max={100}
        defaultMinValue={20}
        defaultMaxValue={80}
        disabled
        title={() => 'Disabled range'}
        showValueLabel
      />
    </div>
  ),
}`,...W.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Light & Dark (side by side)',
  parameters: { layout: 'fullscreen' },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: '100vh' }}>
      <div
        data-theme="light"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
          padding: '2rem',
          background: 'var(--ui-color-background)',
        }}
      >
        <p
          style={{
            color: 'var(--ui-color-text-secondary)',
            fontSize: '0.75rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            margin: 0,
          }}
        >
          Light Mode
        </p>
        <SliderField defaultValue={50} title={() => 'Volume'} showValueLabel />
        <SliderField
          defaultValue={75}
          title={() => 'Brightness'}
          showValueLabel
          formatValue={(v) => \`$\{v}%\`}
          size="sm"
        />
        <SliderField defaultValue={30} title={() => 'Large'} size="lg" />
        <SliderField defaultValue={60} title={() => 'Disabled'} disabled />
        <RangeField min={0} max={100} defaultMinValue={25} defaultMaxValue={75} title={() => 'Range'} showValueLabel />
      </div>
      <div
        data-theme="dark"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
          padding: '2rem',
          background: 'var(--ui-color-background)',
        }}
      >
        <p
          style={{
            color: 'var(--ui-color-text-secondary)',
            fontSize: '0.75rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            margin: 0,
          }}
        >
          Dark Mode
        </p>
        <SliderField defaultValue={50} title={() => 'Volume'} showValueLabel />
        <SliderField
          defaultValue={75}
          title={() => 'Brightness'}
          showValueLabel
          formatValue={(v) => \`$\{v}%\`}
          size="sm"
        />
        <SliderField defaultValue={30} title={() => 'Large'} size="lg" />
        <SliderField defaultValue={60} title={() => 'Disabled'} disabled />
        <RangeField min={0} max={100} defaultMinValue={25} defaultMaxValue={75} title={() => 'Range'} showValueLabel />
      </div>
    </div>
  ),
}`,...T.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    value: undefined,
    defaultValue: 25,
    orientation: 'vertical',
    'aria-label': 'Volume',
    showValueLabel: true,
    step: 25,
    marks: [
      { value: 0, label: () => 'Quiet' },
      { value: 50, label: () => 'Medium' },
      { value: 100, label: () => 'Loud' },
    ],
  },
}`,...I.parameters?.docs?.source},description:{story:"Rotated native range: bottom-to-top pointer travel, Up/Right increase, Down/Left decrease, and Home/End endpoints.",...I.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div style={{ display: 'grid', gap: '1.5rem', maxWidth: 400 }}>
      <RangeField
        title={() => 'Price range'}
        defaultMinValue={20}
        defaultMaxValue={80}
        showValueLabel
        formatValue={(value) => \`$$\{value}\`}
      />
      <RangeField
        title={() => 'Delivery window'}
        minLabel="Earliest"
        maxLabel="Latest"
        defaultMinValue={10}
        defaultMaxValue={90}
        showValueLabel
      />
    </div>
  ),
}`,...P.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div style={{ display: 'grid', gap: '1.5rem', maxWidth: 400, paddingInline: '2rem' }}>
      <SliderField
        title={() => 'Magnitude'}
        min={-1e308}
        max={1e308}
        step={1e308}
        defaultValue={0}
        showValueLabel
        formatValue={(value) => value.toExponential()}
        marks={[
          { value: -1e308, label: () => 'Minimum' },
          { value: 0, label: () => 'Zero' },
          { value: 1e308, label: () => 'Maximum' },
        ]}
      />
      <RangeField
        title={() => 'Magnitude interval'}
        min={-1e308}
        max={1e308}
        step={1e308}
        defaultMinValue={-1e308}
        defaultMaxValue={-1e308}
        showValueLabel
        formatValue={(value) => value.toExponential()}
      />
    </div>
  ),
}`,...O.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,t,l="";if("string"==typeof e||"number"==typeof e)l+=e;else if("object"==typeof e)if(Array.isArray(e)){var i=e.length;for(a=0;a<i;a++)e[a]&&(t=r(e[a]))&&(l&&(l+=" "),l+=t)}else for(t in e)e[t]&&(l&&(l+=" "),l+=t);return l}a.A=function clsx(){for(var e,a,t=0,l="",i=arguments.length;t<i;t++)(e=arguments[t])&&(a=r(e))&&(l&&(l+=" "),l+=a);return l}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,t){var l=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=Symbol.for("react.element"),s=Symbol.for("react.fragment"),n=Object.prototype.hasOwnProperty,d=l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,o={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,t){var l,s={},u=null,m=null;for(l in void 0!==t&&(u=""+t),void 0!==a.key&&(u=""+a.key),void 0!==a.ref&&(m=a.ref),a)n.call(a,l)&&!o.hasOwnProperty(l)&&(s[l]=a[l]);if(e&&e.defaultProps)for(l in a=e.defaultProps)void 0===s[l]&&(s[l]=a[l]);return{$$typeof:i,type:e,key:u,ref:m,props:s,_owner:d.current}}a.Fragment=s,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,t){e.exports=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/components/BaseLabel/BaseLabel.tsx"(e,a,t){t.d(a,{y:()=>s});var l=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),i=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");let s=t("../ui-base/src/utilities/forwardRef/index.ts").R(function BaseLabelRender({ref:e,htmlFor:a,children:t,required:s=!1,requiredIndicator:n,description:d,descriptionId:o,id:u,className:m,style:c,"data-part":p}){let f=i.A("label-ABj5ogmAuk",m);return(0,l.jsxs)("label",{ref:e,htmlFor:a,id:u,className:f,style:c,"data-part":p,children:[(0,l.jsxs)("span",{className:"text-CrwPd8JCAc",children:[t,s&&(0,l.jsx)("span",{className:"requiredIndicator-CtALPwX2ID","data-part":"required-indicator","aria-hidden":"true",children:null!=n?n():"*"})]}),null!=d&&(0,l.jsx)("span",{id:o,className:"description-PlbKciNvs3","data-part":"description",children:d()})]})})},"../ui-base/src/components/BaseSlider/BaseSlider.tsx"(e,a,t){t.d(a,{j:()=>p});var l=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),i=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),s=t("../ui-base/src/utilities/forwardRef/index.ts"),n=t("../ui-base/src/utilities/composeRefs/index.ts"),d=t("../ui-base/src/hooks/useFocus/useFocus.ts"),o=t("../ui-base/src/hooks/useFocusVisible/useFocusVisible.ts"),u=t("../ui-base/src/hooks/useHover/useHover.ts"),m=t("../ui-base/src/utilities/mergeProps/index.ts");let c=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Home","End","PageUp","PageDown"]),p=s.R(function BaseSliderRender({ref:e,min:a=0,max:t=100,value:s,defaultValue:p,step:f=1,disabled:b=!1,readOnly:h=!1,className:g,onChange:v,onInput:x,onClick:V,onKeyDown:S,onFocus:y,onBlur:R,onHoverStart:w,onHoverEnd:k,onHoverChange:j,onFocusChange:L,onFocusVisibleChange:M,id:F,name:A,form:_,tabIndex:C,"aria-label":D,"aria-labelledby":N,"aria-describedby":z,"aria-invalid":E,"aria-valuetext":W,"aria-orientation":T,style:$}){let{hoverProps:B,isHovered:I}=u.M({isDisabled:b,onHoverStart:w,onHoverEnd:k,onHoverChange:j}),{focusProps:P}=d.i({isDisabled:b,onFocusChange:L}),{isFocusVisible:O,isFocused:H,focusVisibleProps:U,focusVisibleRef:Q}=o.Y({isDisabled:b,onFocusVisibleChange:M}),Z=n.s(Q,e),K={};y&&(K.onFocus=y),R&&(K.onBlur=R);let X=m.v(B,P,U,K);return(0,l.jsx)("input",{ref:Z,type:"range",min:a,max:t,...void 0!==s?{value:s}:{defaultValue:p},step:f,disabled:b,"aria-disabled":b||void 0,"aria-readonly":!b&&!!h||void 0,"aria-valuetext":W,"aria-orientation":T,className:i.A("reset-yMXrN1zxVc",g),...X,onChange:h?e=>e.preventDefault():v,onInput:h?void 0:x,onClick:V,onKeyDown:e=>{h&&c.has(e.key)&&e.preventDefault(),S?.(e)},onPointerDown:h?e=>{e.isPrimary&&0===e.button&&!e.currentTarget.matches(":disabled")&&(e.preventDefault(),e.currentTarget.focus())}:void 0,onMouseMove:h?e=>e.preventDefault():void 0,"data-hovered":I||void 0,"data-focused":H||void 0,"data-focus-visible":O||void 0,"data-disabled":b||void 0,id:F,name:A,form:_,tabIndex:C,"aria-label":D,"aria-labelledby":N,"aria-describedby":z,"aria-invalid":E,style:$})})},"../ui-base/src/components/BaseSlider/normalizeRangeValue.ts"(e,a,t){var l=t("../ui-base/src/internal/forms/decimalArithmetic.ts"),i=t("../ui-base/src/components/BaseSlider/rangeGeometry.ts");function midpoint(e,a){let t=l.N(e),i=l.N(a),s=Math.min(t.exponent,i.exponent),n=l.d(t,s)+l.d(i,s);return n%2n===0n?{coefficient:n/2n,exponent:s}:{coefficient:5n*n,exponent:s-1}}function normalizeRangeValue(e,a,t,s){let{lower:n,upper:d}=i.X(a,t),o=Number.isFinite(e)?null:midpoint(n,d),u=null==o?e:l._(o.coefficient,o.exponent),m=l.N(n),c=l.N(d),p=l.N(Math.min(d,Math.max(n,u)));if("any"===s)return l._(p.coefficient,p.exponent);let f=Number.isFinite(s)&&s>0?s:1,b=l.N(f),h=Math.min(m.exponent,c.exponent,b.exponent,p.exponent),g=l.d(m,h),v=l.d(c,h),x=l.d(p,h),V=l.d(b,h),S=(v-g)/V,y=l.D(x-g,V);return y>S&&(y=S),l._(g+y*V,h)}function normalizeRangeValues(e,a,t,l,i){let s=normalizeRangeValue(e,t,l,i),n=normalizeRangeValue(a,t,l,i);return[Math.min(s,n),Math.max(s,n)]}t.d(a,{},{V:normalizeRangeValues,a:normalizeRangeValue})},"../ui-base/src/components/BaseSlider/rangeGeometry.ts"(e,a,t){function getRangeBounds(e,a){let t=Number.isFinite(e)?e:0;return{lower:t,upper:Math.max(t,Number.isFinite(a)?a:100)}}function getRangeRatio(e,a,t){let{lower:l,upper:i}=getRangeBounds(a,t);if(l===i||!Number.isFinite(e))return 0;let s=Math.min(i,Math.max(l,e)),n=i-l;return Math.min(1,Math.max(0,Number.isFinite(n)?(s-l)/n:(s/2-l/2)/(i/2-l/2)))}t.d(a,{},{X:getRangeBounds,o:getRangeRatio})},"../ui-base/src/components/FieldStatus/FieldStatus.tsx"(e,a,t){var l=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");let i=t("../ui-base/src/utilities/forwardRef/index.ts").R(function FieldStatusRender({ref:e,tone:a="neutral",...t}){return(0,l.jsx)("div",{...t,ref:e,"data-part":"status","data-tone":a})});t.d(a,{},{v:i})},"../ui-base/src/components/FieldText/FieldText.tsx"(e,a,t){var l=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");let i=t("../ui-base/src/utilities/forwardRef/index.ts").R(function FieldTextRender({ref:e,part:a="description",...t}){return(0,l.jsx)("div",{...t,ref:e,"data-part":a})});t.d(a,{},{c:i})},"../ui-base/src/hooks/useControlledValue/useControlledValue.ts"(e,a,t){var l=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=t("../ui-base/src/internal/react/useCommittedRef.ts");function useControlledValue(e){let{value:a,defaultValue:t}=e,s=(0,l.useRef)(void 0!==a);(0,l.useLayoutEffect)(function warnOnControlledToUncontrolledTransition(){s.current=void 0!==a});let n=i.R(e),[d,o]=(0,l.useState)(()=>t),u=(0,l.useRef)(t);return{value:void 0!==a?a:d,onChange:(0,l.useCallback)(e=>{let a="function"==typeof e?e(void 0!==n.current.value?n.current.value:u.current):e;void 0===n.current.value&&(u.current=a,o(()=>a)),n.current.isDisabled||n.current.onChange?.(a)},[n]),reset:(0,l.useCallback)(e=>{let a=n.current;if(void 0!==a.value)return a.value;let t=e?e(u.current,a.defaultValue):a.defaultValue;return u.current=t,o(()=>t),t},[n])}}t.d(a,{},{j:useControlledValue})},"../ui-base/src/internal/forms/SubmissionInput.tsx"(e,a,t){var l=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");let i=t("../ui-base/src/utilities/forwardRef/index.ts").R(function SubmissionInputRender({ref:e,type:a="hidden",...t}){return"text"===a?(0,l.jsx)("input",{...t,ref:e,type:"text",hidden:!0,readOnly:!0,tabIndex:-1,"aria-hidden":"true"}):(0,l.jsx)("input",{...t,ref:e,type:"hidden"})});t.d(a,{},{v:i})},"../ui-base/src/internal/forms/decimalArithmetic.ts"(e,a,t){function decimalFromNumber(e){let[a,t="0"]=e.toString().split("e"),[l,i=""]=a.split("."),s=BigInt(l+i),n=Number(t)-i.length;for(;0n!==s&&s%10n===0n;)s/=10n,n+=1;return{coefficient:s,exponent:n}}function coefficientAt(e,a){return e.coefficient*10n**BigInt(e.exponent-a)}function decimalToNumber(e,a){return Number(`${e}e${a}`)}function roundDecimalQuotient(e,a){let t=e/a,l=e%a*2n;return l>=a?t+1n:l<-a?t-1n:t}t.d(a,{},{D:roundDecimalQuotient,N:decimalFromNumber,_:decimalToNumber,d:coefficientAt})},"../ui-base/src/internal/forms/hasSlotContent.ts"(e,a,t){var l=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");function hasSlotContent(e){return null!=e&&"boolean"!=typeof e&&""!==e&&(Array.isArray(e)?e.some(hasSlotContent):!(0,l.isValidElement)(e)||e.type!==l.Fragment||hasSlotContent(e.props.children))}t.d(a,{},{A:hasSlotContent})},"./src/components/FormField/FormField.tsx"(e,a,t){t.d(a,{z:()=>g});var l=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),i=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),s=t("../ui-base/src/utilities/forwardRef/index.ts"),n=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),d=t("../ui-base/src/internal/forms/hasSlotContent.ts"),o=t("../ui-base/src/internal/forms/SubmissionInput.tsx"),u=t("../ui-base/src/utilities/composeRefs/index.ts"),m=t("../ui-base/src/components/BaseLabel/BaseLabel.tsx");let c=s.R(function FieldLabelRender({ref:e,mode:a,htmlFor:t,required:i,children:s,...n}){let d=u.s(e,void 0);return"aria"===a?(0,l.jsxs)("div",{...n,ref:d,"data-part":"title",children:[s,i&&(0,l.jsx)("span",{"aria-hidden":"true","data-part":"required-indicator",children:"*"})]}):(0,l.jsx)(m.y,{...n,ref:d,htmlFor:t,required:i,"data-part":"title",children:s})});var p=t("../ui-base/src/components/FieldStatus/FieldStatus.tsx"),f=t("../ui-base/src/components/FieldText/FieldText.tsx");let b=["title","description","control","helper","status"];function validateOrder(e){let a=new Set(e);if(Array.from(a).some(e=>!b.includes(e)))throw Error("FormField order contains an unknown slot.");if(a.size!==e.length||!a.has("control"))throw Error("FormField order requires a single control slot and unique slot names.")}let h=s.R(function BaseFormFieldRender({ref:e,title:a,description:t,control:s,helper:u,status:m,order:h=b,labelMode:g="native",statusTone:v="neutral",required:x=!1,disabled:V=!1,readOnly:S=!1,submission:y,id:R,className:w,style:k,"aria-label":j,"aria-labelledby":L,"aria-describedby":M,"aria-invalid":F}){let A,_=(0,n.useId)(),C=`form-field-${_}`;validateOrder(h);let D=new Set(M?.split(/[\t\n\f\r ]+/).filter(Boolean)),N={},z={title:()=>a?.({required:x}),description:t,helper:u,status:m};h.forEach(e=>{if("control"===e)return;let a=z[e]?.();if(!d.A(a))return;let t=`form-field-${e}-${_}`;if("title"===e){A=t,N.title=(0,l.jsx)(c,{..."native"===g?{htmlFor:C}:{mode:"aria"},id:t,required:x,children:a},e);return}D.add(t),N[e]="status"===e?(0,l.jsx)(p.v,{id:t,tone:v,children:a},e):(0,l.jsx)(f.c,{id:t,part:e,children:a},e)}),N.control=(0,l.jsx)("div",{"data-part":"control",children:s({controlProps:{id:C,"aria-label":j,"aria-labelledby":L??("aria"===g?A:void 0),"aria-describedby":Array.from(D).join(" ")||void 0,"aria-invalid":F,disabled:V,readOnly:S}})},"control");let E=new Map,W=y?.entries.map(({name:e,value:a})=>{let t=E.get(e)??0;return E.set(e,t+1),(0,l.jsx)(o.v,{name:e,value:a,form:y.form,disabled:V},JSON.stringify([e,t]))});return(0,l.jsxs)("div",{ref:e,id:R,className:i.A("root-r8gqJ8PgL8",w),style:k,children:[h.map(e=>N[e]),W]})}),g=s.R(function FormFieldRender({ref:e,className:a,...t}){return(0,l.jsx)(h,{ref:e,className:i.A("root-xbWJR_TGgT",a),...t})})},"./src/components/Slider/Slider.tsx"(e,a,t){var l=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),i=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),n=t("../ui-base/src/internal/react/useCommittedRef.ts"),d=t("../ui-base/src/utilities/forwardRef/index.ts"),o=t("../ui-base/src/utilities/composeRefs/index.ts"),u=t("../ui-base/src/components/BaseSlider/normalizeRangeValue.ts"),m=t("../ui-base/src/components/BaseSlider/rangeGeometry.ts"),c=t("../ui-base/src/components/BaseSlider/BaseSlider.tsx"),p=t("../ui-base/src/hooks/useControlledValue/useControlledValue.ts"),f=t("../ui-base/src/hooks/useFormReset/useFormReset.ts"),b=t("./src/components/Slider/Slider.module.scss");function hasAcceptedReset(e){return e?.previousAccepted||e?.didReset?.()===!0}let h=d.R(function SliderRender({ref:e,size:a="md",orientation:t="horizontal",showValueLabel:d=!1,formatValue:h,marks:g,min:v=0,max:x=100,value:V,defaultValue:S,step:y=1,disabled:R=!1,readOnly:w=!1,className:k,onChange:j,id:L,style:M,"aria-label":F,"aria-labelledby":A,"aria-describedby":_,"aria-valuetext":C,...D}){let{value:N,onChange:z,reset:E}=p.j({value:V,defaultValue:S??v}),W=u.a(N??v,v,x,y),T=(0,i.useRef)(null),$=n.R({disabled:R,readOnly:w,min:v,max:x,step:y,value:V,onChange:j}),B=(0,i.useRef)(W),I=(0,i.useRef)(null);(0,i.useInsertionEffect)(function publishCommittedValue(){B.current=W});let{formResetRef:P,settlePendingFormResets:O}=f.F({getForm:()=>T.current?.form,descriptorResolution:"mounted",getResetContext:e=>{let a={event:e,previousAccepted:hasAcceptedReset(I.current?.deref())};return I.current=new WeakRef(a),a},getControls:e=>{let a=T.current??e.find(e=>"input"in e)?.input;return a?[{input:a,defaultValue:u.a(V??S??v,v,x,y),onResetCapture:(e,a,t)=>{let l=I.current?.deref();l?.event===a&&(l.didReset=t)}}]:[]},onReset:(e,a)=>{let t=I.current?.deref();t&&!a.includes(t)?t.previousAccepted=!1:I.current=null;let l=u.a(E()??v,v,x,y);B.current=l;let i=e.find(e=>"input"in e)?.input;i&&(i.value=String(l))}}),H=o.s(T,P);o.C(e,()=>T.current,[]);let U=h?h(W):String(W),Q=100*m.o(W,v,x),Z=s.A(b.A.wrapper,b.A[`wrapper-${t}`],b.A[`wrapper-${a}`],R&&b.A.wrapperDisabled,k);return(0,l.jsxs)("div",{className:Z,style:M,children:[d?(0,l.jsx)("div",{className:b.A.header,children:(0,l.jsx)("span",{className:b.A.valueLabel,children:U})}):null,(0,l.jsxs)("div",{className:b.A.trackWrapper,onInputCapture:e=>{let a=T.current;if(!a||e.target!==a||!hasAcceptedReset(I.current?.deref()))return;let t=a.valueAsNumber,l=u.a(V??S??v,v,x,y);a.value=String(l),t!==l&&(a.valueAsNumber=t)},children:[(0,l.jsx)("div",{className:s.A(b.A.track,b.A[`track-${a}`]),"aria-hidden":"true",children:(0,l.jsx)("div",{className:b.A.fill,style:{["vertical"===t?"height":"width"]:`${Q}%`}})}),(0,l.jsx)(c.j,{ref:H,...D,min:v,max:x,value:W,defaultValue:void 0,step:y,disabled:R,readOnly:w,className:s.A(b.A.input,b.A[`input-${a}`]),onChange:e=>{let a=e.currentTarget,t=a.valueAsNumber;O();let l=$.current;if(T.current!==a||!a.isConnected)return;if(l.disabled||l.readOnly||a.matches(":disabled")){a.value=String(B.current);return}let i=u.a(t,l.min,l.max,l.step);B.current=u.a(l.value??i,l.min,l.max,l.step),a.value=String(i),z(i),l.onChange?.(e)},id:L,"aria-label":F,"aria-labelledby":A,"aria-describedby":_,"aria-valuetext":C??(h?U:void 0),"aria-orientation":t,style:{"--slider-fill":`${Q}%`,"--_slider-value":Q/100}})]}),g&&g.length>0?(0,l.jsx)("div",{className:b.A.marks,"aria-hidden":"true",children:g.map(e=>{let a=100*m.o(e.value,v,x);return(0,l.jsx)("span",{className:b.A.mark,style:{["vertical"===t?"bottom":"insetInlineStart"]:`${a}%`},children:null!=e.label?(0,l.jsx)("span",{className:b.A.markLabel,children:e.label()}):null},e.value)})}):null]})});t.d(a,{},{A:h})}}]);