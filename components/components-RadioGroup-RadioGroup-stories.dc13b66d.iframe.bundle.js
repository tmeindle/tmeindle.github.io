/*! LICENSE: components-RadioGroup-RadioGroup-stories.dc13b66d.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["xv"],{"./src/components/RadioGroup/RadioGroup.stories.tsx"(e,t,o){o.r(t),o.d(t,{DarkMode:()=>N,Default:()=>L,Disabled:()=>z,EmptyOptions:()=>E,Horizontal:()=>V,Large:()=>O,LightAndDarkSideBySide:()=>A,LightMode:()=>W,ReadOnly:()=>I,Showcase:()=>T,Small:()=>H,Uncontrolled:()=>M,WithDescription:()=>j,WithDisabledOption:()=>_,WithSelection:()=>D,__namedExportsOrder:()=>P,default:()=>S});var a=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),n=o("./.storybook/Examples.tsx"),i=o("./src/components/FormField/FormField.tsx"),s=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),l=o("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),d=o("../ui-base/src/utilities/forwardRef/index.ts"),u=o("../ui-base/src/utilities/composeRefs/index.ts");let c=(0,s.createContext)(void 0);var m=o("../ui-base/src/hooks/useFocus/useFocus.ts"),p=o("../ui-base/src/hooks/useFocusVisible/useFocusVisible.ts"),g=o("../ui-base/src/hooks/useHover/useHover.ts"),f=o("../ui-base/src/hooks/useFormReset/useFormReset.ts"),h=o("../ui-base/src/utilities/mergeProps/index.ts"),b=o("../ui-base/src/utilities/composedTree.ts");let v=(0,s.createContext)(!1);var y=o("../ui-base/src/base/BaseRadio/useRadioControlledRestore.ts");let R=d.R(function BaseRadioRender({ref:e,checked:t,defaultChecked:o,disabled:n=!1,readOnly:i=!1,className:d,onChange:R,onClick:k,onKeyDown:C,onFocus:w,onBlur:x,onHoverStart:F,onHoverEnd:S,onHoverChange:T,onFocusChange:L,onFocusVisibleChange:D,id:E,name:j,value:V,form:z,formResetRoot:I,tabIndex:_,"aria-label":M,"aria-labelledby":H,"aria-describedby":O}){let A=(0,s.useRef)(null),W=(0,s.useContext)(v),N=i||W,P=(0,s.useContext)(c),G=P?.resetChecked??t,B=I??("u"<typeof document?void 0:document),{identity:K,radioRef:U,defaultCheckedProp:Y,restoreControlledGroup:$,publishClick:Z,ownsInput:J,recordReset:X}=y.R({checked:t,seedChecked:P?.seedChecked,defaultChecked:o,resetChecked:G,getChecked:P?.getChecked,bootstrapRoot:B}),{formResetRef:Q,settlePendingFormResets:ee}=f.F({unattachedTarget:B?{root:B,selector:`input[data-ui-radio-owner=${CSS.escape(K)}]`}:void 0,getForm:()=>A.current?.form,descriptorResolution:"mounted",getControls:(e,t)=>[{input:A.current??t??e.find(e=>"input"in e)?.input,defaultChecked:G,checkedResetPublication:"activation",onResetCapture:X}],onReset:()=>void 0}),{hoverProps:er,isHovered:et}=g.M({isDisabled:n,onHoverStart:F,onHoverEnd:S,onHoverChange:T}),{focusProps:eo}=m.i({isDisabled:n,onFocusChange:L}),{isFocusVisible:ea,isFocused:en,focusVisibleProps:ei,focusVisibleRef:es}=p.Y({isDisabled:n,onFocusVisibleChange:D}),el=u.s(A,U),ed=u.s(el,Q),eu=u.s(ed,es);u.C(e,()=>A.current,[]);let ec={};w&&(ec.onFocus=w),x&&(ec.onBlur=x);let em=h.v(er,eo,ei,ec);return(0,a.jsx)("input",{ref:eu,type:"radio","data-ui-radio-owner":K,defaultChecked:Y,disabled:n,"aria-disabled":n||void 0,className:l.A("reset-ByVSus3Sde",d),...em,onClickCapture:e=>{N&&e.preventDefault(),Z(e)},onInput:e=>{let t=e.currentTarget,o=t.checked;ee({flushReactUpdates:!1}),J(t)&&(t.checked!==o&&b.u(t,"checked",o),R&&(R(e),ee({flushReactUpdates:!1})),$(t))},onChange:()=>void 0,onClick:k,onKeyDown:e=>{N&&[" ","ArrowLeft","ArrowUp","ArrowRight","ArrowDown"].includes(e.key)&&e.preventDefault(),C?.(e)},"data-hovered":et||void 0,"data-focused":en||void 0,"data-focus-visible":ea||void 0,"data-disabled":n||void 0,id:E,name:j,value:V??"on",form:z,tabIndex:_,"aria-label":M,"aria-labelledby":H,"aria-describedby":O})});R.__docgenInfo={description:'Unstyled accessible radio button primitive.\n\nOwns all ARIA responsibilities for the radio pattern:\nhttps://www.w3.org/WAI/ARIA/apg/patterns/radio/\n\n- Native `<input type="radio">` — keyboard activation and arrow key\n  navigation work without extra JavaScript.\n- Requires `name` to group radios (same `name` = same group).\n- Distinct `value` props distinguish submitted choices; omitted `value` uses `on`.\n- Mirrors `disabled` onto `aria-disabled` for screen reader announcements.',methods:[],displayName:"BaseRadio",props:{checked:{required:!1,tsType:{name:"boolean"},description:"Controlled checked state. Omit (or pass `defaultChecked`) for uncontrolled usage."},defaultChecked:{required:!1,tsType:{name:"boolean"},description:"Initial native default and subsequent committed default changes for uncontrolled usage. Defaults to false."},disabled:{required:!1,tsType:{name:"boolean"},description:"Disables the radio.\nSets both the native `disabled` attribute and `aria-disabled`.",defaultValue:{value:"false",computed:!1}},readOnly:{required:!1,tsType:{name:"boolean"},description:"Keeps the input focusable while preventing user selection.",defaultValue:{value:"false",computed:!1}},className:{required:!1,tsType:{name:"string"},description:"CSS class appended to the root element."},id:{required:!1,tsType:{name:"string"},description:"HTML `id` attribute."},name:{required:!1,tsType:{name:"string"},description:"HTML `name` attribute — groups radios with the same name."},value:{required:!1,tsType:{name:"union",raw:"string | number | readonly string[]",elements:[{name:"string"},{name:"number"},{name:"Array",elements:[{name:"string"}],raw:"readonly string[]"}]},description:"HTML `value` attribute — distinguishes which radio is selected. Defaults to 'on' when omitted."},form:{required:!1,tsType:{name:"string"},description:"Associates the input with a `<form>` by ID."},formResetRoot:{required:!1,tsType:{name:"union",raw:"Document | ShadowRoot",elements:[{name:"Document"},{name:"ShadowRoot"}]},description:"Native tree for reset and radio preparation before the first hidden ref. Defaults to the current document."},tabIndex:{required:!1,tsType:{name:"number"},description:"Tab index override."},onChange:{required:!1,tsType:{name:"ReactFormEventHandler",raw:"React.FormEventHandler<HTMLInputElement>",elements:[{name:"HTMLInputElement"}]},description:"Accepted native selection, delivered by the input event after click cancellation is final."},onClick:{required:!1,tsType:{name:"ReactMouseEventHandler",raw:"React.MouseEventHandler<HTMLInputElement>",elements:[{name:"HTMLInputElement"}]},description:"Native click handler."},onKeyDown:{required:!1,tsType:{name:"ReactKeyboardEventHandler",raw:"React.KeyboardEventHandler<HTMLInputElement>",elements:[{name:"HTMLInputElement"}]},description:"Native keydown handler."},onFocus:{required:!1,tsType:{name:"ReactFocusEventHandler",raw:"React.FocusEventHandler<HTMLInputElement>",elements:[{name:"HTMLInputElement"}]},description:"Native focus handler."},onBlur:{required:!1,tsType:{name:"ReactFocusEventHandler",raw:"React.FocusEventHandler<HTMLInputElement>",elements:[{name:"HTMLInputElement"}]},description:"Native blur handler."},"aria-label":{required:!1,tsType:{name:"string"},description:""},"aria-labelledby":{required:!1,tsType:{name:"string"},description:""},"aria-describedby":{required:!1,tsType:{name:"string"},description:""},onHoverStart:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: HoverEvent) => void",signature:{arguments:[{type:{name:"HoverEvent"},name:"e"}],return:{name:"void"}}},description:"Called when a hover interaction starts (filtered on touch devices)."},onHoverEnd:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: HoverEvent) => void",signature:{arguments:[{type:{name:"HoverEvent"},name:"e"}],return:{name:"void"}}},description:"Called when a hover interaction ends."},onHoverChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(isHovering: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"isHovering"}],return:{name:"void"}}},description:"Called when the hover state changes."},onFocusChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(isFocused: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"isFocused"}],return:{name:"void"}}},description:"Called when the focus state changes."},onFocusVisibleChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(isFocusVisible: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"isFocusVisible"}],return:{name:"void"}}},description:"Called when focus-visible state changes (keyboard vs pointer focus)."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLInputElement"}],raw:"Ref<HTMLInputElement>"},description:""}}};let k=d.R(function BaseRadioGroupRender({ref:e,hidden:t,disabled:o=!1,readOnly:n=!1,children:i,className:l,id:d,"data-ui-radio-group-owner":u,"aria-label":c,"aria-labelledby":m,"aria-describedby":p,"aria-invalid":g}){let f=(0,s.useId)(),h=(0,s.useContext)(v)||n;return(0,a.jsx)("fieldset",{ref:e,role:"radiogroup",hidden:t,disabled:o,className:l,id:d??f,"data-ui-radio-group-owner":u,"aria-label":c,"aria-labelledby":m,"aria-describedby":p,"aria-invalid":g,"aria-readonly":h&&!o||void 0,children:(0,a.jsx)(v.Provider,{value:h,children:i})})});k.__docgenInfo={description:`Structural grouping container for related form controls.

Renders a native \`<fieldset>\` while preserving caller-owned children
and selection. Callers provide radio names; native radio inputs keep
browser-managed focus and keyboard navigation. This primitive adds no second
focus model.

https://www.w3.org/WAI/ARIA/apg/patterns/radio/`,methods:[],displayName:"BaseRadioGroup",props:{disabled:{defaultValue:{value:"false",computed:!1},required:!1},readOnly:{defaultValue:{value:"false",computed:!1},required:!1}}};var C=o("../ui-base/src/hooks/useControlledValue/useControlledValue.ts"),w={fieldset:"fieldset-fYm_o1pjH6",options:"options-E_YZt8I5Pj",vertical:"vertical-h1cG5dXE6g",horizontal:"horizontal-_r0NYaE1uI",option:"option-kxK4dChWvm","option-sm":"option-sm-s1lRnLKzZy",optionSm:"option-sm-s1lRnLKzZy","option-md":"option-md-NE5bIh7dmY",optionMd:"option-md-NE5bIh7dmY","option-lg":"option-lg-dGtXmeezCZ",optionLg:"option-lg-dGtXmeezCZ",radio:"radio-iVvbrIQGiY","radio-sm":"radio-sm-pS1W1n1bb4",radioSm:"radio-sm-pS1W1n1bb4","radio-md":"radio-md-MJC8jJCK3H",radioMd:"radio-md-MJC8jJCK3H","radio-lg":"radio-lg-YulUDz140M",radioLg:"radio-lg-YulUDz140M",label:"label-fFR_bZr4qA"};function createOptionRegistry(){let e=!0,t=new Set,o=new Set;return{ids:new Map,added:t,isInitial:()=>e,subscribe:e=>(o.add(e),()=>o.delete(e)),commit(){if(t.clear(),e)for(let t of(e=!1,o))t()}}}function registerRadioInput(e,t,o){o?e.current.set(t,o):e.current.delete(t)}function RadioGroupOptionItem({option:e,name:t,size:o,disabled:n,checked:i,seedChecked:d,resetChecked:u,selection:m,inputs:p,identities:g,onChange:f,formResetRoot:h}){let b=(0,s.useId)(),v=(0,s.useMemo)(()=>({seedChecked:d,resetChecked:u,getChecked:()=>m.current===e.value}),[e.value,u,d,m]);return(0,s.useInsertionEffect)(function publishAuthoredOptionIdentity(){return g.ids.set(e.value,b),g.added.add(e.value),()=>{g.ids.get(e.value)===b&&(g.ids.delete(e.value),g.added.delete(e.value))}},[g,b,e.value]),(0,a.jsxs)("label",{className:l.A(w.option,w[`option-${o}`]),children:[(0,a.jsx)(c.Provider,{value:v,children:(0,a.jsx)(R,{ref:t=>registerRadioInput(p,e.value,t),id:b,name:t,value:e.value,checked:i,disabled:e.disabled||n,onChange:f,formResetRoot:h,className:l.A(w.radio,w[`radio-${o}`])})}),(0,a.jsx)("span",{className:w.label,children:e.label()})]})}let x=d.R(function RadioGroupRender({ref:e,name:t,value:o,defaultValue:n,options:i,onChange:d,layout:c="vertical",size:m="md",disabled:p=!1,hidden:g,className:h,formResetRoot:b,...v}){let{value:y,onChange:R,reset:x}=C.j({value:o,defaultValue:n}),F=(0,s.useRef)(y),S=(0,s.useRef)([]),pendingResets=()=>{let e=S.current;return e.length&&(S.current=e.filter(e=>e.deref()?.isPending())),S.current},T=(0,s.useRef)(null),L=(0,s.useRef)(null),D=(0,s.useCallback)(e=>{e&&(L.current=e)},[]),E=(0,s.useRef)(new Map),[j]=(0,s.useState)(createOptionRegistry),V=(0,s.useSyncExternalStore)(j.subscribe,j.isInitial,j.isInitial),z=(0,s.useId)(),I=b??("u"<typeof document?void 0:document),_=I?`fieldset[data-ui-radio-group-owner=${CSS.escape(z)}]`:void 0,getOptionInputs=(e,o)=>{let a=T.current??o??(L.current?.isConnected?L.current:null);if(!a)return[];L.current=a;let n=Array.from(a.querySelectorAll('input[type="radio"]'));return i.flatMap(o=>{let i=j.ids.get(o.value),ownsInput=e=>!!e&&!!i&&e.id===i&&e.closest("fieldset")===a&&e.name===t&&e.value===o.value&&e.form===a.form,s=e.find(e=>"input"in e&&ownsInput(e.input)),l=[E.current.get(o.value),s&&"input"in s?s.input:null,...n].find(ownsInput);return l?[l]:[]})};(0,s.useInsertionEffect)(function publishCommittedRadioSelection(){let e,t=pendingResets(),a=t.length?L.current?.form:null;for(let i=t.length-1;i>=0;i--){let s=t[i].deref();s?.event.isTrusted&&s.event.eventPhase!==Event.NONE?s.defaultValue=n:!e&&void 0===o&&a&&s?.form===a&&!s.event.defaultPrevented&&(!s.participants.length||s.participants.some(e=>e()))&&(e=s)}let i=e?e.defaultValue:y;F.current=i;let s=!V&&void 0===o&&void 0!==i&&j.added.has(i);if(j.commit(),!s)return;let l=!L.current&&_?I?.querySelectorAll(_):void 0,d=getOptionInputs([],l?.length===1?l[0]:null);if(d.some(e=>e.checked))return;let u=d.find(e=>e.value===i);u&&(u.checked=!0)});let{formResetRef:M}=f.F({unattachedTarget:I&&_?{root:I,selector:_}:void 0,getForm:()=>(T.current??L.current)?.form,descriptorResolution:"mounted",resetOwnership:"form",getResetContext:(e,t)=>{let o={event:e,form:e.target,isPending:t,defaultValue:n,participants:[]};return pendingResets().push(new WeakRef(o)),o},getControls:(e,t)=>getOptionInputs(e,t).map(e=>({input:e,defaultChecked:e.value===(o??n),checkedResetPublication:"activation",onResetCapture:(e,t,o)=>{let a=S.current.at(-1)?.deref();a?.event===t&&a.participants.push(o)}})),onReset:(e,t)=>{F.current=x(()=>{let o=t.at(-1);return o?o.defaultValue:getOptionInputs(e).find(e=>e.checked)?.value})}}),H=u.s(T,D),O=u.s(H,M);u.C(e,()=>T.current,[]);let handleChange=e=>{let t=e.currentTarget.value;void 0===o&&(F.current=t),R(t),d?.(e)};return(0,a.jsx)(k,{...v,ref:O,"data-ui-radio-group-owner":z,disabled:p,hidden:0===i.length||g,className:l.A(w.fieldset,h),children:(0,a.jsx)("div",{className:l.A(w.options,w[c]),children:i.map(e=>(0,a.jsx)(RadioGroupOptionItem,{option:e,name:t,size:m,disabled:p,checked:y===e.value,seedChecked:(V||void 0!==o)&&y===e.value,resetChecked:(o??n)===e.value,selection:F,inputs:E,identities:j,onChange:handleChange,formResetRoot:b},e.value))})})});x.__docgenInfo={description:`Styled radio group with a native fieldset, layout variants,
and visual radio styling.

BaseRadioGroup supplies the group semantics. BaseRadio supplies native options.`,methods:[],displayName:"RadioGroup",props:{layout:{defaultValue:{value:"'vertical'",computed:!1},required:!1},size:{defaultValue:{value:"'md'",computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1}}};let F=[{value:"red",label:()=>"Red"},{value:"green",label:()=>"Green"},{value:"blue",label:()=>"Blue"}];function RadioField({title:e="Choose a color",description:t,...o}){return(0,a.jsx)(i.z,{title:()=>e,description:t,labelMode:"aria",disabled:o.disabled,readOnly:o.readOnly,control:({controlProps:e})=>(0,a.jsx)(x,{...e,...o})})}var S={title:"Components/RadioGroup",component:x,tags:["autodocs"],argTypes:{onChange:{description:"Accepted native selection through the input event after click cancellation is final."},layout:{control:"select",options:["vertical","horizontal"],description:"Layout direction of options",table:{defaultValue:{summary:"vertical"}}},size:{control:"select",options:["sm","md","lg"],description:"Size of each radio",table:{defaultValue:{summary:"md"}}},disabled:{control:"boolean",description:"Disables the entire group",table:{defaultValue:{summary:"false"}}},readOnly:{control:"boolean",description:"Keeps the selection focusable and available to the form while blocking user edits."},value:{control:"text",description:"Controlled selected value; pair with onChange. Use defaultValue for an interactive initial selection."},options:{description:"An empty array hides the group while preserving its selection. Render any status outside the group."}},args:{name:"color",options:F},render:e=>(0,a.jsx)(RadioField,{...e})};let T={name:"Layouts and sizes",parameters:{controls:{disable:!0}},render:()=>(0,a.jsx)(n.U,{label:"Radio group comparison",rowHeading:"Layout",rows:["vertical","horizontal"],columns:n.L,cell:(e,t)=>(0,a.jsx)(RadioField,{title:"Delivery speed",name:`${e}-${t}`,options:[{value:"standard",label:()=>"Standard"},{value:"express",label:()=>"Express"}],layout:e,size:t,defaultValue:"lg"===t?"express":"standard"})})},L={args:{name:"default-color"}},D={name:"With selection",args:{name:"selected-color",defaultValue:"green"}},E={name:"Waiting for choices",args:{name:"pending-color",options:[]},render:e=>(0,a.jsxs)(a.Fragment,{children:[0===e.options.length&&(0,a.jsx)("p",{role:"status",children:"Loading colors…"}),(0,a.jsx)(x,{...e,"aria-label":"Choose a color"})]})},j={name:"With description",args:{name:"described-color",id:"color-group"},render:e=>(0,a.jsx)(RadioField,{...e,description:()=>"Select your preferred color for the dashboard theme."})},V={args:{name:"horizontal-color",layout:"horizontal"}},z={args:{name:"disabled-color",disabled:!0,value:"red"}},I={args:{name:"readonly-color",readOnly:!0,defaultValue:"green"}},_={name:"With disabled option",args:{name:"partial-disabled",options:[{value:"red",label:()=>"Red"},{value:"green",label:()=>"Green",disabled:!0},{value:"blue",label:()=>"Blue"}]}},M={args:{name:"uncontrolled-color",defaultValue:"green"}},H={args:{name:"small-color",size:"sm"}},O={args:{name:"large-color",size:"lg"}},A={name:"Light & Dark (side by side)",parameters:{layout:"fullscreen"},render:()=>(0,a.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",minHeight:"100vh"},children:[(0,a.jsxs)("div",{"data-theme":"light",style:{display:"flex",flexDirection:"column",gap:"1.5rem",padding:"2rem",background:"var(--ui-color-background)"},children:[(0,a.jsx)("p",{style:{color:"var(--ui-color-text-secondary)",fontSize:"0.75rem",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.05em",margin:0},children:"Light Mode"}),(0,a.jsx)(RadioField,{name:"light-color",title:"Vertical",options:F,defaultValue:"green"}),(0,a.jsx)(RadioField,{name:"light-h",title:"Horizontal",options:F,layout:"horizontal",defaultValue:"blue"}),(0,a.jsx)(RadioField,{name:"light-sm",title:"Small",options:F,size:"sm"}),(0,a.jsx)(RadioField,{name:"light-lg",title:"Large",options:F,size:"lg"}),(0,a.jsx)(RadioField,{name:"light-dis",title:"Disabled",options:F,disabled:!0,value:"red"})]}),(0,a.jsxs)("div",{"data-theme":"dark",style:{display:"flex",flexDirection:"column",gap:"1.5rem",padding:"2rem",background:"var(--ui-color-background)"},children:[(0,a.jsx)("p",{style:{color:"var(--ui-color-text-secondary)",fontSize:"0.75rem",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.05em",margin:0},children:"Dark Mode"}),(0,a.jsx)(RadioField,{name:"dark-color",title:"Vertical",options:F,defaultValue:"green"}),(0,a.jsx)(RadioField,{name:"dark-h",title:"Horizontal",options:F,layout:"horizontal",defaultValue:"blue"}),(0,a.jsx)(RadioField,{name:"dark-sm",title:"Small",options:F,size:"sm"}),(0,a.jsx)(RadioField,{name:"dark-lg",title:"Large",options:F,size:"lg"}),(0,a.jsx)(RadioField,{name:"dark-dis",title:"Disabled",options:F,disabled:!0,value:"red"})]})]})},W={args:{...L.args,name:"light-mode-color"},globals:{theme:"light"},decorators:[e=>(0,a.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,a.jsx)(e,{})})]},N={args:{...L.args,name:"dark-mode-color"},globals:{theme:"dark"},decorators:[e=>(0,a.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,a.jsx)(e,{})})]},P=["Showcase","Default","WithSelection","EmptyOptions","WithDescription","Horizontal","Disabled","ReadOnly","WithDisabledOption","Uncontrolled","Small","Large","LightAndDarkSideBySide","LightMode","DarkMode"];T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Layouts and sizes',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleMatrix label="Radio group comparison" rowHeading="Layout" rows={['vertical', 'horizontal'] as const} columns={sizes} cell={(layout, size) => <RadioField title="Delivery speed" name={\`$\{layout}-$\{size}\`} options={[{
    value: 'standard',
    label: () => 'Standard'
  }, {
    value: 'express',
    label: () => 'Express'
  }]} layout={layout} size={size} defaultValue={size === 'lg' ? 'express' : 'standard'} />} />
}`,...T.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'default-color'
  }
}`,...L.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'With selection',
  args: {
    name: 'selected-color',
    defaultValue: 'green'
  }
}`,...D.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Waiting for choices',
  args: {
    name: 'pending-color',
    options: []
  },
  render: args => <>\r
      {args.options.length === 0 && <p role="status">Loading colors…</p>}\r
      <RadioGroup {...args} aria-label="Choose a color" />\r
    </>
}`,...E.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'With description',
  args: {
    name: 'described-color',
    id: 'color-group'
  },
  render: args => <RadioField {...args} description={() => 'Select your preferred color for the dashboard theme.'} />
}`,...j.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'horizontal-color',
    layout: 'horizontal'
  }
}`,...V.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'disabled-color',
    disabled: true,
    value: 'red'
  }
}`,...z.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'readonly-color',
    readOnly: true,
    defaultValue: 'green'
  }
}`,...I.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'With disabled option',
  args: {
    name: 'partial-disabled',
    options: [{
      value: 'red',
      label: () => 'Red'
    }, {
      value: 'green',
      label: () => 'Green',
      disabled: true
    }, {
      value: 'blue',
      label: () => 'Blue'
    }]
  }
}`,..._.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'uncontrolled-color',
    defaultValue: 'green'
  }
}`,...M.parameters?.docs?.source},description:{story:"Uncontrolled — no `value` or `onChange` props.\r\n`defaultValue` initializes one group-owned value, and each radio's checkedness\r\nfollows that value. The native radios retain browser-managed keyboard navigation.",...M.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'small-color',
    size: 'sm'
  }
}`,...H.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'large-color',
    size: 'lg'
  }
}`,...O.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
        <RadioField name="light-color" title="Vertical" options={colorOptions} defaultValue="green" />\r
        <RadioField name="light-h" title="Horizontal" options={colorOptions} layout="horizontal" defaultValue="blue" />\r
        <RadioField name="light-sm" title="Small" options={colorOptions} size="sm" />\r
        <RadioField name="light-lg" title="Large" options={colorOptions} size="lg" />\r
        <RadioField name="light-dis" title="Disabled" options={colorOptions} disabled value="red" />\r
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
        <RadioField name="dark-color" title="Vertical" options={colorOptions} defaultValue="green" />\r
        <RadioField name="dark-h" title="Horizontal" options={colorOptions} layout="horizontal" defaultValue="blue" />\r
        <RadioField name="dark-sm" title="Small" options={colorOptions} size="sm" />\r
        <RadioField name="dark-lg" title="Large" options={colorOptions} size="lg" />\r
        <RadioField name="dark-dis" title="Disabled" options={colorOptions} disabled value="red" />\r
      </div>\r
    </div>
}`,...A.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    name: 'light-mode-color'
  },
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
}`,...W.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    name: 'dark-mode-color'
  },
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
}`,...N.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,t){function r(e){var t,o,a="";if("string"==typeof e||"number"==typeof e)a+=e;else if("object"==typeof e)if(Array.isArray(e)){var n=e.length;for(t=0;t<n;t++)e[t]&&(o=r(e[t]))&&(a&&(a+=" "),a+=o)}else for(o in e)e[o]&&(a&&(a+=" "),a+=o);return a}t.A=function clsx(){for(var e,t,o=0,a="",n=arguments.length;o<n;o++)(e=arguments[o])&&(t=r(e))&&(a&&(a+=" "),a+=t);return a}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,t,o){var a=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=Symbol.for("react.element"),i=Symbol.for("react.fragment"),s=Object.prototype.hasOwnProperty,l=a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,d={key:!0,ref:!0,__self:!0,__source:!0};function q(e,t,o){var a,i={},u=null,c=null;for(a in void 0!==o&&(u=""+o),void 0!==t.key&&(u=""+t.key),void 0!==t.ref&&(c=t.ref),t)s.call(t,a)&&!d.hasOwnProperty(a)&&(i[a]=t[a]);if(e&&e.defaultProps)for(a in t=e.defaultProps)void 0===i[a]&&(i[a]=t[a]);return{$$typeof:n,type:e,key:u,ref:c,props:i,_owner:l.current}}t.Fragment=i,t.jsx=q,t.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,t,o){e.exports=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/hooks/useControlledValue/useControlledValue.ts"(e,t,o){var a=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=o("../ui-base/src/hooks/useCommittedRef.ts");function useControlledValue(e){let{value:t,defaultValue:o}=e,i=(0,a.useRef)(void 0!==t);(0,a.useLayoutEffect)(function warnOnControlledToUncontrolledTransition(){i.current=void 0!==t});let s=n.R(e),[l,d]=(0,a.useState)(()=>o),u=(0,a.useRef)(o);return{value:void 0!==t?t:l,onChange:(0,a.useCallback)(e=>{let t="function"==typeof e?e(void 0!==s.current.value?s.current.value:u.current):e;void 0===s.current.value&&(u.current=t,d(()=>t)),s.current.isDisabled||s.current.onChange?.(t)},[s]),reset:(0,a.useCallback)(e=>{let t=s.current;if(void 0!==t.value)return t.value;let o=e?e(u.current,t.defaultValue):t.defaultValue;return u.current=o,d(()=>o),o},[s])}}o.d(t,{},{j:useControlledValue})},"../ui-base/src/hooks/useFocus/useFocus.ts"(e,t,o){var a=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=o("../ui-base/src/hooks/useCommittedRef.ts"),i=o("../ui-base/src/utilities/composedTree.ts");function isNativeTargetFocused(e){let t=i._(e),o=i.c(t);if(9!==o&&11!==o)return!1;let a=i.n(t),n=i.S(e);return a===e&&void 0!==n&&!0===i.L(n,"hasFocus")}function useFocus(e={}){let{isDisabled:t=!1}=e,o=n.R(e),i=(0,a.useRef)(0),s=(0,a.useCallback)(e=>{if(e.target!==e.currentTarget||o.current.isDisabled)return;i.current+=1;let t=i.current;o.current.onFocus?.({type:"focus",target:e.target}),i.current===t&&!o.current.isDisabled&&isNativeTargetFocused(e.currentTarget)&&o.current.onFocusChange?.(!0)},[o]),l=(0,a.useCallback)(e=>{if(e.target!==e.currentTarget||o.current.isDisabled)return;i.current+=1;let t=i.current;o.current.onBlur?.({type:"blur",target:e.target}),i.current!==t||o.current.isDisabled||isNativeTargetFocused(e.currentTarget)||o.current.onFocusChange?.(!1)},[o]);return t?{focusProps:{}}:{focusProps:{onFocus:s,onBlur:l}}}o.d(t,{},{i:useFocus})},"../ui-base/src/hooks/useFocusVisible/useFocusVisible.ts"(e,t,o){var a=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=o("../ui-base/src/utilities/composedTree.ts");let i=new WeakMap,s=new Set(["Shift","Control","Alt","Meta","AltGraph","CapsLock","NumLock","ScrollLock","Fn","FnLock","Symbol","SymbolLock"]);function getDocumentChain(e){let t=[e],o=e;for(;;){let e;try{let t=n.D(o),a=t?n.Z(t,"frameElement"):null;e=a?n.S(a):void 0}catch{break}if(!e||t.includes(e))break;t.push(e),o=e}return t}function getModalityContext(e){let t=e[e.length-1],o=i.get(t);return o||(o={modality:"pointer",listeners:new Set,documents:new Map},i.set(t,o)),o}function observeDocument(e,t){let o=e.documents.get(t);if(o)o.count+=1;else{let notify=()=>{for(let t of[...e.listeners])t()},onKeyDown=t=>{s.has(t.key)||(e.modality="keyboard",notify())},onPointerDown=()=>{e.modality="pointer",notify()},o=n.D(t),onWindowFocusChange=e=>{e.target===o&&notify()};n.L(t,"addEventListener",["keydown",onKeyDown,!0]),n.L(t,"addEventListener",["pointerdown",onPointerDown,!0]),n.L(t,"addEventListener",["mousedown",onPointerDown,!0]),o?.addEventListener("focus",onWindowFocusChange),o?.addEventListener("blur",onWindowFocusChange),e.documents.set(t,{count:1,remove:()=>{n.L(t,"removeEventListener",["keydown",onKeyDown,!0]),n.L(t,"removeEventListener",["pointerdown",onPointerDown,!0]),n.L(t,"removeEventListener",["mousedown",onPointerDown,!0]),o?.removeEventListener("focus",onWindowFocusChange),o?.removeEventListener("blur",onWindowFocusChange)}})}return()=>{let o=e.documents.get(t);!o||(o.count-=1,o.count>0||(o.remove(),e.documents.delete(t)))}}function subscribeModality(e,t){let o=getDocumentChain(e),a=getModalityContext(o),n=o.map(e=>observeDocument(a,e));a.listeners.add(t);let i=!0;return()=>{if(i)for(let e of(i=!1,a.listeners.delete(t),n))e()}}function getCurrentModality(e){return getModalityContext(getDocumentChain(e)).modality}function ownsFocus(e){let t=n._(e),o=n.S(e);return e.isConnected&&!!(o?n.L(o,"hasFocus"):void 0)&&(9===n.c(t)||11===n.c(t))&&n.n(t)===e}function useFocusVisible(e={}){let{isDisabled:t=!1}=e,o=(0,a.useRef)(e);(0,a.useLayoutEffect)(function publishCommittedFocusVisibleOptions(){o.current=e});let i=(0,a.useRef)(null),s=(0,a.useRef)(null),[l,d]=(0,a.useState)({isFocused:!1,modality:"pointer"}),u=(0,a.useRef)({committed:l,requested:l}),c=(0,a.useCallback)(()=>{let e=i.current,t={isFocused:!o.current.isDisabled&&null!==e&&ownsFocus(e),modality:e?getCurrentModality(n.S(e)):"pointer"},{committed:a,requested:s}=u.current;(a.isFocused!==t.isFocused||a.modality!==t.modality||s.isFocused!==t.isFocused||s.modality!==t.modality)&&(u.current.requested=t,d(t))},[]),m=(0,a.useCallback)(()=>{let e=i.current?n.S(i.current):void 0;s.current?.ownerDocument!==e&&(s.current?.unsubscribe(),s.current=e?{ownerDocument:e,unsubscribe:subscribeModality(e,c)}:null)},[c]),p=(0,a.useCallback)(e=>{i.current=e,m(),c()},[c,m]);(0,a.useLayoutEffect)(function reconcileObservedFocusOnCommit(){u.current.committed=l,m(),c()}),(0,a.useLayoutEffect)(function disposeModalitySubscription(){return()=>{s.current?.unsubscribe(),s.current=null}},[]);let g=!t&&l.isFocused,f=g&&"keyboard"===l.modality,h=(0,a.useRef)(!1);(0,a.useEffect)(function notifyFocusVisibilityChange(){h.current!==f&&(h.current=f,o.current.onFocusVisibleChange?.(f))},[f]);let b=(0,a.useCallback)(e=>{e.target===e.currentTarget&&i.current===e.currentTarget&&(m(),c())},[c,m]);return{isFocusVisible:f,isFocused:g,focusVisibleRef:p,focusVisibleProps:t?{}:{onFocus:b,onBlur:b}}}o.d(t,{},{Y:useFocusVisible,b:getCurrentModality})}}]);