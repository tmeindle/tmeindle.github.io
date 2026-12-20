"use strict";(globalThis.rspackChunkui_components||=[]).push([["xd"],{"./src/components/Select/Select.stories.tsx"(e,r,t){t.r(r),t.d(r,{AllSizes:()=>V,DarkMode:()=>_,Default:()=>T,Disabled:()=>q,FullWidth:()=>H,Large:()=>N,LightAndDark:()=>LightAndDark,LightMode:()=>M,NoLabel:()=>I,Required:()=>E,Showcase:()=>z,Small:()=>B,WithError:()=>W,WithHelperText:()=>A,WithOptgroups:()=>L,__namedExportsOrder:()=>U,default:()=>P});var a=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),l=t("./.storybook/Examples.tsx"),i=t("../ui-base/src/hooks/useFormField/useFormField.ts"),o=t("./src/components/FormField/FormField.tsx"),n=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),d=t("../ui-base/src/utilities/forwardRef/index.ts"),c=t("../ui-base/src/hooks/useFormField/useAccessibleNameWarning.ts"),u=t("../ui-base/src/utilities/ariaInvalid.ts"),p=t("../ui-base/src/utilities/composeRefs/index.ts"),m=t("../ui-base/src/hooks/useFocus/useFocus.ts"),v=t("../ui-base/src/hooks/useFocusVisible/useFocusVisible.ts"),h=t("../ui-base/src/hooks/useHover/useHover.ts"),b=t("../ui-base/src/hooks/useFormReset/useFormReset.ts"),g=t("../ui-base/src/hooks/useCommittedRef.ts"),f=t("../ui-base/src/utilities/mergeProps/index.ts"),y=t("../ui-base/src/utilities/resolveSelectOption.ts"),x=t("../ui-base/src/utilities/composedTree.ts"),S=t("../ui-base/src/hooks/nativeDomAccess.ts");let[j,k=0]=n.version.split(".").map(Number),O=18===j||19===j&&k<2;function resolveReadOnlyOption(e,r,t){let a=t?.option;return t?.readOnly&&t.select===e&&a&&e.options.item(a.index)===a&&(void 0===r||t.value===r&&a.value===String(r))?a:void 0===r?Array.from(e.options).find(e=>!e.matches(":disabled")):y.y(e,r)}function nativeResetOption(e){let r;for(let t of Array.from(e.options))!t.defaultSelected&&(r||t.matches(":disabled"))||(r=t);return r}function observeSelectionWrite(e,r,t){let a=Object.getOwnPropertyDescriptor(e,r);if(a?!a.configurable:!Object.isExtensible(e))return;let l=a,i=Object.getPrototypeOf(e);for(;!l&&i;)l=Object.getOwnPropertyDescriptor(i,r),i=Object.getPrototypeOf(i);if(!l?.get||!l.set)return;let o=l,n=!0;function assign(r){n&&this===e&&t(),o.set.call(this,r)}return Object.defineProperty(e,r,{...o,configurable:!0,set:assign}),()=>{n=!1;let t=Object.getOwnPropertyDescriptor(e,r);t?.configurable&&t.enumerable===o.enumerable&&Reflect.get(t,"get")===Reflect.get(o,"get")&&Reflect.get(t,"set")===assign&&(a?Object.defineProperty(e,r,a):Reflect.deleteProperty(e,r))}}let R=new WeakMap;function observeResetOptions(e){let r,{event:t}=e;if(!e.readOnly||t.defaultPrevented)return;let a=R.get(t);if(a)return void a.add(e);let l=new Set([e]);R.set(t,l);let i=t.composedPath(),o=i.at(-1),n=new AbortController,{signal:s}=n,d=e.select.ownerDocument.defaultView??window,release=()=>{void 0!==r&&d.clearTimeout(r),R.delete(t),n.abort()},observe=e=>{if(e===t&&t.isTrusted&&(t.cancelBubble||t.currentTarget===o)&&(release(),!t.defaultPrevented))for(let e of l)e.associated=e.select.form===t.target,e.associated&&e.readOnly&&(e.option=nativeResetOption(e.select))},{addEventListener:c}=S.j(e.select);for(let e of i)e!==o&&c.call(e,"reset",observe,{capture:!0,signal:s}),c.call(e,"reset",observe,{signal:s});queueMicrotask(()=>{s.aborted||(t.isTrusted&&t.eventPhase!==Event.NONE?r=d.setTimeout(release,0):release())})}let w=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Home","End","PageUp","PageDown","Enter","F4"]),C=d.R(function BaseSelectRender({ref:e,disabled:r=!1,readOnly:t=!1,required:l=!1,className:i,children:o,onChange:d,onFocus:c,onBlur:u,onHoverStart:k,onHoverEnd:R,onHoverChange:C,onFocusChange:D,onFocusVisibleChange:F,id:P,name:z,value:T,defaultValue:A,autoComplete:W,autoFocus:q,form:E,formResetRoot:L,tabIndex:B,style:N,"aria-label":V,"aria-labelledby":H,"aria-describedby":I,"aria-invalid":M,"aria-disabled":_,"aria-required":U,"aria-readonly":$,...J}){let K=(0,n.useRef)(null),G=(0,n.useId)(),Y=L??("u"<typeof document?void 0:document),X=Y?`select[data-ui-select-owner=${CSS.escape(G)}]`:"",Z=g.R({value:T,readOnly:t}),Q=(0,n.useRef)(T??A),ee=(0,n.useRef)(!1),er=(0,n.useRef)(0),et=(0,n.useRef)(0),ea=(0,n.useRef)({active:!1,attached:!1,select:null}),el=(0,n.useRef)(null),ei=(0,n.useCallback)(()=>{let e=el.current;el.current=null,e?.task&&e.task.ownerWindow.clearTimeout(e.task.timeout)},[]),eo=(0,n.useRef)(null),en=(0,n.useRef)(null),es=(0,n.useCallback)(()=>{en.current?.();let e=eo.current;eo.current=null,e?.select.removeEventListener("change",e.listener)},[]);(0,n.useInsertionEffect)(function ownNativeSelectionLifetime(){let e=ea.current;return e.active=!0,function releaseNativeSelectionLifetime(){e.active=!1,e.attached=!1,e.select=null,es(),ei()}},[ei,es]),(0,n.useEffect)(function releaseOlderRuntimeHiddenOwner(){if(!O)return;let e=ea.current;return function releaseOlderRuntimeHiddenSelection(){let{select:r,attached:t}=e;!r||r.isConnected&&(18!==j||t)||(e.active=!1,e.select=null,ei(),es())}},[ei,es]);let ed=(0,n.useRef)(q),ec=(0,n.useRef)(null),eu=(0,n.useCallback)(e=>{e&&ed.current&&(ec.current=S.E(e))},[]),ep=(0,n.useRef)(void 0),em=(0,n.useCallback)(e=>{if(ee.current)return;ee.current=!0;let r=Q.current;void 0!==r&&(ep.current=Array.from(e.options).find(e=>e.value===String(r)&&e.defaultSelected))},[]),ev=(0,n.useRef)(null),eh=(0,n.useRef)(0),eb=(0,n.useRef)(null),eg=(0,n.useCallback)(()=>{let e=K.current;if(e)return e;let r=ea.current;return r.active&&r.select?.isConnected?r.select:null},[]),ef=(0,n.useCallback)(e=>{let r=eg();if(r)return r;let t=ea.current;return t.active&&!t.select&&x.z(e,"select")&&e.isConnected&&x.L(e,"getAttribute",["data-ui-select-owner"])===G?(t.select=e,e):null},[eg,G]),prepareDefault=e=>{let r=T??A;void 0===r?(e=>{let r=ep.current;if(e&&r?.closest("select")===e&&r.defaultSelected){let{selectedIndex:t}=e;r.defaultSelected=!1,e.selectedIndex!==t&&(e.selectedIndex=t)}ep.current=void 0})(e):ep.current=y.y(e,r)},preparedSelection=e=>({select:e,option:void 0===T&&void 0===A?nativeResetOption(e):ep.current,value:T,readOnly:t,authority:eh.current}),acceptCompletedReset=e=>{let r=eb.current?.deref();!r||r.event.isTrusted&&r.event.eventPhase!==Event.NONE||(eb.current=null,en.current?.(),r.select!==e||!r.readOnly||!r.associated||r.authority!==eh.current||r.event.defaultPrevented||(r.event.isTrusted&&r.form===e.form||e.selectedOptions[0]===r.option)&&(ev.current={select:e,option:r.option,value:r.value,readOnly:!0}))},observePreparedReset=e=>{let r;if(observeResetOptions(e),!e.readOnly||e.event.defaultPrevented||en.current)return;let{select:t}=e,beforeWrite=()=>{let e=eb.current?.deref();e?.select===t&&Z.current.readOnly&&t.selectedOptions[0]===e.option&&acceptCompletedReset(t)},a=observeSelectionWrite(t,"value",beforeWrite),l=observeSelectionWrite(t,"selectedIndex",beforeWrite),i=t.ownerDocument.defaultView??window,release=()=>{en.current===release&&(en.current=null,void 0!==r&&i.clearTimeout(r),a?.(),l?.())};en.current=release,queueMicrotask(()=>{if(en.current!==release)return;let e=eb.current?.deref()?.event;e?.isTrusted&&e.eventPhase!==Event.NONE?r=i.setTimeout(release,0):release()})},{formResetRef:ey,settlePendingFormResets:ex}=b.F({unattachedTarget:Y?{root:Y,selector:X}:void 0,descriptorResolution:"mounted",resetOwnership:"form",getForm:()=>eg()?.form,getControls:(e,r)=>{let t=ef(r);t&&em(t);let a=T??A;return void 0===a?[]:[{select:t,defaultValue:String(a)}]},getResetContext:e=>{et.current+=1;let r=eg(),t=e.target;if(!r||!x.z(t,"form"))return null;acceptCompletedReset(r),prepareDefault(r);let a={event:e,form:t,associated:!0,...preparedSelection(r)};return eb.current=new WeakRef(a),observePreparedReset(a),a},onReset:(e,r)=>{let a=eg();if(!a)return;let l=r.filter(e=>e?.select===a&&e.associated).at(-1);if((l&&eb.current?.deref()===l&&(eb.current=null,en.current?.()),l||!r.length&&e.some(e=>"select"in e&&e.select===a))&&(!t||!l||l.authority===eh.current))if(t&&l?.readOnly){let e=resolveReadOnlyOption(a,T,l);ev.current={select:a,option:e,value:T,readOnly:t},void 0!==T&&(a.selectedIndex=e?.index??-1)}else void 0!==T&&(a.selectedIndex=y.y(a,T)?.index??-1),ev.current={select:a,option:a.selectedOptions[0],value:T,readOnly:t}}}),commitSelection=e=>{acceptCompletedReset(e);let r=Z.current,t=ev.current;if(r.readOnly&&t?.select===e&&(!t.readOnly||t.value!==r.value)&&(eh.current+=1),void 0!==r.value){let a=r.readOnly?resolveReadOnlyOption(e,r.value,t):y.y(e,r.value),l=a?.index??-1;e.selectedIndex!==l&&(e.selectedIndex=l),ev.current={select:e,option:a,...r}}else r.readOnly&&t?.readOnly&&t.select===e?void 0!==t.value&&(ev.current={select:e,option:t.option,...r}):ev.current={select:e,option:e.selectedOptions[0],...r}};(0,n.useLayoutEffect)(function rememberCommittedSelection(){let e=K.current;if(!e)return;prepareDefault(e),commitSelection(e);let r=eb.current?.deref();r?.select===e&&r.event.isTrusted&&r.event.eventPhase!==Event.NONE&&(r.associated=r.event.target===e.form,r.associated&&(Object.assign(r,preparedSelection(e)),observePreparedReset(r)))});let{hoverProps:eS,isHovered:ej}=h.M({isDisabled:r,onHoverStart:k,onHoverEnd:R,onHoverChange:C}),{focusProps:ek}=m.i({isDisabled:r,onFocusChange:D}),{isFocusVisible:eO,isFocused:eR,focusVisibleProps:ew,focusVisibleRef:eC}=v.Y({isDisabled:r,onFocusVisibleChange:F}),eD={};c&&(eD.onFocus=c),u&&(eD.onBlur=u);let eF=(0,n.useCallback)(e=>{ex({flushReactUpdates:!1});let r=Z.current.value,t=resolveReadOnlyOption(e,r,ev.current);ev.current={select:e,option:t,value:r,readOnly:!0},e.selectedIndex=t?.index??-1},[Z,ex]),eP=(0,n.useCallback)((e,r)=>{ei();let t={select:e,event:r};el.current=t;let ownsPendingChange=()=>el.current===t&&ea.current.active&&ea.current.select===e&&e.isConnected,settleNativeChange=()=>{if(!ownsPendingChange()){el.current===t&&ei();return}if(t.event.eventPhase!==Event.NONE){let r=e.ownerDocument.defaultView;r&&!t.task&&(t.task={ownerWindow:r,timeout:r.setTimeout(()=>{delete t.task,settleNativeChange()},0)});return}if(ex(),!ownsPendingChange()){el.current===t&&ei();return}let r=Z.current;if(r.readOnly)eF(e);else{if(void 0!==r.value){let t=y.y(e,r.value)?.index??-1;e.selectedIndex!==t&&(e.selectedIndex=t)}ev.current={select:e,option:e.selectedOptions[0],readOnly:!1}}el.current===t&&ei()};queueMicrotask(settleNativeChange)},[ei,Z,eF,ex]),ez=(0,n.useCallback)(e=>{if(ea.current.select!==e&&(ei(),es(),ea.current.select=e),eo.current?.select===e)return;let listener=r=>{ea.current.active&&r.target===e&&eP(e,r)};e.addEventListener("change",listener),eo.current={select:e,listener}},[ei,es,eP]),eT=(0,n.useCallback)(e=>{ea.current.attached=null!==e,e&&ez(e)},[ez]);(0,n.useInsertionEffect)(function reconcileCommittedNativeSelection(){er.current+=1;let e=er.current,r=et.current;queueMicrotask(()=>{let t=ea.current;if(!t.active||er.current!==e)return;let a=eg();if(!a&&!t.select&&Y){let e=x.L(Y,"querySelectorAll",[X]);e?.length===1&&x._(e[0])===Y&&(a=ef(e[0]))}!a||(em(a),ez(a),el.current||et.current!==r||commitSelection(a))})});let eA=p.s(K,ey,eC),eW=p.s(eA,eT,eu);p.C(e,()=>K.current,[]),(0,n.useLayoutEffect)(function focusAutofocusedSelectAfterRefAttachment(){if(!ed.current)return;ed.current=!1;let e=K.current;!e||S.l(ec.current,S.E(e))||e.focus()},[]);let eq=t?{onPointerDown:e=>{0===e.button&&(e.preventDefault(),e.currentTarget.focus())},onClick:e=>e.preventDefault(),onInput:e=>eF(e.currentTarget),onKeyDown:e=>{!w.has(e.key)&&(1!==e.key.length||e.ctrlKey||e.metaKey)||e.preventDefault()}}:{},eE=f.v(eq,J,eS,ek,ew,eD);return(0,a.jsx)("select",{ref:eW,disabled:r,required:l,"aria-disabled":r?void 0:_,"aria-required":l?void 0:U,"aria-invalid":M,className:s.A("reset-FkBnRPxJlc",i),...eE,"aria-readonly":r?void 0:t||$,onChange:e=>{Z.current.readOnly?eF(e.currentTarget):d?.(e)},"data-hovered":ej||void 0,"data-focused":eR||void 0,"data-focus-visible":eO||void 0,"data-disabled":r||void 0,id:P,name:z,defaultValue:T??A,"data-ui-select-owner":G,autoComplete:W,form:E,tabIndex:B,style:N,"aria-label":V,"aria-labelledby":H,"aria-describedby":I,children:o})});C.__docgenInfo={description:"Unstyled accessible select primitive.\n\nRenders a native `<select>` element. Accepts `<option>` and `<optgroup>`\nchildren directly. Single-select only — `multiple` is intentionally excluded.\n\nInteraction hooks (hover, focus, focus-visible) expose data attributes for\nstyling in consuming components.\n\nAn accessible name (`aria-label` or `aria-labelledby`) is required unless a\nvisible `<label htmlFor={id}>` is used.",methods:[],displayName:"BaseSelect",props:{multiple:{required:!1,tsType:{name:"never"},description:"The native control supports only single selection."},size:{required:!1,tsType:{name:"never"},description:"Native listbox geometry is outside the single-select contract."},value:{required:!1,tsType:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}]},description:"Controlled single option value."},defaultValue:{required:!1,tsType:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}]},description:"Initial uncontrolled single option value and native reset default."},formResetRoot:{required:!1,tsType:{name:"union",raw:"Document | ShadowRoot",elements:[{name:"Document"},{name:"ShadowRoot"}]},description:"Native tree for reset capture before the first ref in hidden Activity. Defaults to the current document."},disabled:{required:!1,tsType:{name:"boolean"},description:"Disables the native select and suppresses any explicit `aria-disabled`.",defaultValue:{value:"false",computed:!1}},readOnly:{required:!1,tsType:{name:"boolean"},description:"Prevents user selection while retaining focus and native form participation.",defaultValue:{value:"false",computed:!1}},required:{required:!1,tsType:{name:"boolean"},description:"Applies the native required constraint and suppresses any explicit `aria-required`.",defaultValue:{value:"false",computed:!1}},onHoverStart:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: HoverEvent) => void",signature:{arguments:[{type:{name:"HoverEvent"},name:"e"}],return:{name:"void"}}},description:"Called when hover begins."},onHoverEnd:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: HoverEvent) => void",signature:{arguments:[{type:{name:"HoverEvent"},name:"e"}],return:{name:"void"}}},description:"Called when hover ends."},onHoverChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(isHovering: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"isHovering"}],return:{name:"void"}}},description:"Called when hover state changes."},onFocusChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(isFocused: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"isFocused"}],return:{name:"void"}}},description:"Called when focus state changes."},onFocusVisibleChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(isFocusVisible: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"isFocusVisible"}],return:{name:"void"}}},description:"Called when focus-visible state changes."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLSelectElement"}],raw:"Ref<HTMLSelectElement>"},description:""}},composes:["Omit"]};var D={wrapper:"wrapper-K74vJJDJYE",fullWidth:"fullWidth-yRJtj4vGzh",selectWrapper:"selectWrapper-E4CtwiTq6M",select:"select-pjr3ZRCBsG",chevron:"chevron-cCK_vOoUJV","size-sm":"size-sm-a5PnEDLbNa",sizeSm:"size-sm-a5PnEDLbNa","size-md":"size-md-EVYHnatfXU",sizeMd:"size-md-EVYHnatfXU","size-lg":"size-lg-F5W4UHmOaW",sizeLg:"size-lg-F5W4UHmOaW",error:"error-_FZzCKJoIg"};let F=d.R(function SelectRender({ref:e,size:r="md",fullWidth:t=!1,className:l,style:i,disabled:o=!1,required:d=!1,id:p,children:m,"aria-label":v,"aria-labelledby":h,"aria-invalid":b,...g}){let f=(0,n.useId)(),y=p??`select-${f}`,x=c.T("Select",e,{id:y,ariaLabel:v,ariaLabelledby:h}),S=s.A(D.wrapper,D[`size-${r}`],u.J(b)&&D.error,t&&D.fullWidth,l);return(0,a.jsx)("div",{className:S,style:i,children:(0,a.jsxs)("div",{className:D.selectWrapper,children:[(0,a.jsx)(C,{ref:x,id:y,disabled:o,required:d,"aria-label":v,"aria-labelledby":h,"aria-invalid":b,className:D.select,...g,children:m}),(0,a.jsx)("span",{className:D.chevron,"aria-hidden":"true",children:(0,a.jsx)("svg",{viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",width:"16",height:"16",children:(0,a.jsx)("path",{d:"M4 6l4 4 4-4",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})})})]})})});F.__docgenInfo={description:`Styled select component — wraps \`BaseSelect\` and adds size variants and a
custom chevron indicator. Labels, helper text, and error messages are
composed externally via \`useFormField\`.

Development builds check committed ARIA and native-label content for a usable
name. This advisory check does not compute the complete accessible name.`,methods:[],displayName:"Select",props:{size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"Size variant. @default 'md'",defaultValue:{value:"'md'",computed:!1}},fullWidth:{required:!1,tsType:{name:"boolean"},description:"Stretches to fill its container.",defaultValue:{value:"false",computed:!1}},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the outer wrapper."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles applied to the outer wrapper."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLSelectElement"}],raw:"Ref<HTMLSelectElement>"},description:""},disabled:{defaultValue:{value:"false",computed:!1},required:!1},required:{defaultValue:{value:"false",computed:!1},required:!1}},composes:["Omit"]};var P={title:"Components/Select",component:F,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"],description:"Size of the select",table:{defaultValue:{summary:"md"}}},disabled:{control:"boolean",description:"Disables the select",table:{defaultValue:{summary:"false"}}},required:{control:"boolean",description:"Marks the field as required",table:{defaultValue:{summary:"false"}}},fullWidth:{control:"boolean",description:"Stretches select to fill its container",table:{defaultValue:{summary:"false"}}},"aria-invalid":{control:"boolean",description:"Applies invalid styling to the select. Use FormField to compose a status message."}},args:{"aria-label":"Color",id:"select-demo"}};let z={name:"States and sizes",parameters:{controls:{disable:!0}},render:()=>(0,a.jsx)(l.U,{label:"Delivery method",rowHeading:"State",rows:["optional","required","invalid","disabled"],columns:l.L,cell:(e,r)=>(0,a.jsxs)(F,{size:r,"aria-label":"Delivery method",defaultValue:"invalid"===e?"":"standard",required:"required"===e||"invalid"===e,"aria-invalid":"invalid"===e,disabled:"disabled"===e,children:[(0,a.jsx)("option",{value:"",children:"Choose a method"}),(0,a.jsxs)("optgroup",{label:"Delivery",children:[(0,a.jsx)("option",{value:"standard",children:"Standard"}),(0,a.jsx)("option",{value:"express",children:"Express"})]}),(0,a.jsx)("option",{value:"pickup",children:"Pickup"})]})})},T={render:e=>(0,a.jsxs)(F,{...e,children:[(0,a.jsx)("option",{value:"",children:"Select a color…"}),(0,a.jsx)("option",{value:"red",children:"Red"}),(0,a.jsx)("option",{value:"green",children:"Green"}),(0,a.jsx)("option",{value:"blue",children:"Blue"})]})},A={name:"With helper text",render:function FieldExample(){let e="Select your country of residence.",r=i.W({id:"story-select-country",helperText:e});return(0,a.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"0.25rem"},children:[(0,a.jsx)("label",{...r.labelProps,htmlFor:r.labelProps.htmlFor,children:"Country"}),(0,a.jsxs)(F,{...r.controlProps,children:[(0,a.jsx)("option",{value:"",children:"Choose a country…"}),(0,a.jsx)("option",{value:"us",children:"United States"}),(0,a.jsx)("option",{value:"uk",children:"United Kingdom"}),(0,a.jsx)("option",{value:"ca",children:"Canada"})]}),r.helperId&&(0,a.jsx)("span",{...r.helperProps,style:{fontSize:"0.875rem",color:"var(--ui-color-text-secondary)"},children:e})]})}},W={name:"With error message",render:function FieldExample(){return(0,a.jsx)(o.z,{title:()=>"Category",status:()=>(0,a.jsx)("span",{role:"alert",children:"Please select a category."}),statusTone:"error","aria-invalid":!0,control:({controlProps:e})=>(0,a.jsxs)(F,{...e,children:[(0,a.jsx)("option",{value:"",children:"Choose..."}),(0,a.jsx)("option",{value:"a",children:"Category A"}),(0,a.jsx)("option",{value:"b",children:"Category B"})]})})}},q={args:{"aria-label":"Locked",disabled:!0},render:e=>(0,a.jsx)(F,{...e,children:(0,a.jsx)("option",{value:"locked",children:"Cannot change"})})},E={args:{"aria-label":"Priority",required:!0},render:e=>(0,a.jsxs)(F,{...e,children:[(0,a.jsx)("option",{value:"",children:"Select priority…"}),(0,a.jsx)("option",{value:"low",children:"Low"}),(0,a.jsx)("option",{value:"medium",children:"Medium"}),(0,a.jsx)("option",{value:"high",children:"High"})]})},L={name:"With optgroups",args:{"aria-label":"Vehicle"},render:e=>(0,a.jsxs)(F,{...e,children:[(0,a.jsx)("option",{value:"",children:"Choose a vehicle…"}),(0,a.jsxs)("optgroup",{label:"Cars",children:[(0,a.jsx)("option",{value:"sedan",children:"Sedan"}),(0,a.jsx)("option",{value:"suv",children:"SUV"})]}),(0,a.jsxs)("optgroup",{label:"Trucks",children:[(0,a.jsx)("option",{value:"pickup",children:"Pickup"}),(0,a.jsx)("option",{value:"semi",children:"Semi"})]})]})},B={args:{size:"sm","aria-label":"Small"},render:e=>(0,a.jsxs)(F,{...e,children:[(0,a.jsx)("option",{value:"a",children:"Option A"}),(0,a.jsx)("option",{value:"b",children:"Option B"})]})},N={args:{size:"lg","aria-label":"Large"},render:e=>(0,a.jsxs)(F,{...e,children:[(0,a.jsx)("option",{value:"a",children:"Option A"}),(0,a.jsx)("option",{value:"b",children:"Option B"})]})},V={name:"All sizes",render:()=>(0,a.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"1rem",width:"280px"},children:[(0,a.jsxs)(F,{size:"sm","aria-label":"Small",id:"sizes-sm",children:[(0,a.jsx)("option",{value:"a",children:"Option A"}),(0,a.jsx)("option",{value:"b",children:"Option B"})]}),(0,a.jsxs)(F,{size:"md","aria-label":"Medium",id:"sizes-md",children:[(0,a.jsx)("option",{value:"a",children:"Option A"}),(0,a.jsx)("option",{value:"b",children:"Option B"})]}),(0,a.jsxs)(F,{size:"lg","aria-label":"Large",id:"sizes-lg",children:[(0,a.jsx)("option",{value:"a",children:"Option A"}),(0,a.jsx)("option",{value:"b",children:"Option B"})]})]})},H={name:"Full width",args:{"aria-label":"Full-width select",fullWidth:!0},render:e=>(0,a.jsxs)(F,{...e,children:[(0,a.jsx)("option",{value:"",children:"Choose…"}),(0,a.jsx)("option",{value:"a",children:"Option A"}),(0,a.jsx)("option",{value:"b",children:"Option B"})]})},I={name:"Without label (aria-labelledby)",args:{"aria-label":void 0,"aria-labelledby":"external-select-label"},render:e=>(0,a.jsxs)("div",{children:[(0,a.jsx)("span",{id:"external-select-label",style:{display:"block",marginBottom:"0.25rem"},children:"Color"}),(0,a.jsxs)(F,{...e,children:[(0,a.jsx)("option",{value:"",children:"Pick a color…"}),(0,a.jsx)("option",{value:"red",children:"Red"}),(0,a.jsx)("option",{value:"green",children:"Green"})]})]})},LightAndDark=()=>(0,a.jsxs)("div",{style:{display:"flex",gap:"2rem",flexWrap:"wrap"},children:[(0,a.jsxs)("div",{"data-theme":"light",style:{padding:"2rem",background:"#ffffff",color:"#111827",borderRadius:"8px",display:"flex",flexDirection:"column",gap:"1rem",minWidth:"260px"},children:[(0,a.jsx)("span",{style:{fontWeight:600,marginBottom:"0.5rem"},children:"Light"}),(0,a.jsxs)(F,{"aria-label":"Default",id:"ld-light-1",children:[(0,a.jsx)("option",{value:"a",children:"Option A"}),(0,a.jsx)("option",{value:"b",children:"Option B"})]}),(0,a.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"0.25rem"},children:[(0,a.jsx)(F,{"aria-label":"Error","aria-invalid":!0,id:"ld-light-2","aria-describedby":"ld-light-2-error",children:(0,a.jsx)("option",{value:"",children:"Choose…"})}),(0,a.jsx)("span",{id:"ld-light-2-error",role:"alert",style:{fontSize:"0.875rem",color:"var(--ui-color-error)"},children:"Required"})]}),(0,a.jsx)(F,{"aria-label":"Disabled",disabled:!0,id:"ld-light-3",children:(0,a.jsx)("option",{value:"a",children:"Locked"})})]}),(0,a.jsxs)("div",{"data-theme":"dark",style:{padding:"2rem",background:"#111827",color:"#f9fafb",borderRadius:"8px",display:"flex",flexDirection:"column",gap:"1rem",minWidth:"260px"},children:[(0,a.jsx)("span",{style:{fontWeight:600,marginBottom:"0.5rem"},children:"Dark"}),(0,a.jsxs)(F,{"aria-label":"Default",id:"ld-dark-1",children:[(0,a.jsx)("option",{value:"a",children:"Option A"}),(0,a.jsx)("option",{value:"b",children:"Option B"})]}),(0,a.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"0.25rem"},children:[(0,a.jsx)(F,{"aria-label":"Error","aria-invalid":!0,id:"ld-dark-2","aria-describedby":"ld-dark-2-error",children:(0,a.jsx)("option",{value:"",children:"Choose…"})}),(0,a.jsx)("span",{id:"ld-dark-2-error",role:"alert",style:{fontSize:"0.875rem",color:"var(--ui-color-error)"},children:"Required"})]}),(0,a.jsx)(F,{"aria-label":"Disabled",disabled:!0,id:"ld-dark-3",children:(0,a.jsx)("option",{value:"a",children:"Locked"})})]})]});LightAndDark.storyName="Light & Dark";let M={args:T.args,render:T.render,globals:{theme:"light"},decorators:[e=>(0,a.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,a.jsx)(e,{})})]},_={args:T.args,render:T.render,globals:{theme:"dark"},decorators:[e=>(0,a.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,a.jsx)(e,{})})]},U=["Showcase","Default","WithHelperText","WithError","Disabled","Required","WithOptgroups","Small","Large","AllSizes","FullWidth","NoLabel","LightAndDark","LightMode","DarkMode"];z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'States and sizes',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleMatrix label="Delivery method" rowHeading="State" rows={['optional', 'required', 'invalid', 'disabled'] as const} columns={sizes} cell={(state, size) => <Select size={size} aria-label="Delivery method" defaultValue={state === 'invalid' ? '' : 'standard'} required={state === 'required' || state === 'invalid'} aria-invalid={state === 'invalid'} disabled={state === 'disabled'}>\r
          <option value="">Choose a method</option>\r
          <optgroup label="Delivery">\r
            <option value="standard">Standard</option>\r
            <option value="express">Express</option>\r
          </optgroup>\r
          <option value="pickup">Pickup</option>\r
        </Select>} />
}`,...z.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: args => <Select {...args}>\r
      <option value="">Select a color…</option>\r
      <option value="red">Red</option>\r
      <option value="green">Green</option>\r
      <option value="blue">Blue</option>\r
    </Select>
}`,...T.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'With helper text',
  render: function FieldExample() {
    const helperText = 'Select your country of residence.';
    const field = useFormField({
      id: 'story-select-country',
      helperText
    });
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '0.25rem'
    }}>\r
        <label {...field.labelProps} htmlFor={field.labelProps.htmlFor}>\r
          Country\r
        </label>\r
        <Select {...field.controlProps}>\r
          <option value="">Choose a country…</option>\r
          <option value="us">United States</option>\r
          <option value="uk">United Kingdom</option>\r
          <option value="ca">Canada</option>\r
        </Select>\r
        {field.helperId && <span {...field.helperProps} style={{
        fontSize: '0.875rem',
        color: 'var(--ui-color-text-secondary)'
      }}>\r
            {helperText}\r
          </span>}\r
      </div>;
  }
}`,...A.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'With error message',
  render: function FieldExample() {
    return <FormField title={() => 'Category'} status={() => <span role="alert">Please select a category.</span>} statusTone="error" aria-invalid control={({
      controlProps
    }) => <Select {...controlProps}>\r
            <option value="">Choose...</option>\r
            <option value="a">Category A</option>\r
            <option value="b">Category B</option>\r
          </Select>} />;
  }
}`,...W.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Locked',
    disabled: true
  },
  render: args => <Select {...args}>\r
      <option value="locked">Cannot change</option>\r
    </Select>
}`,...q.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Priority',
    required: true
  },
  render: args => <Select {...args}>\r
      <option value="">Select priority…</option>\r
      <option value="low">Low</option>\r
      <option value="medium">Medium</option>\r
      <option value="high">High</option>\r
    </Select>
}`,...E.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'With optgroups',
  args: {
    'aria-label': 'Vehicle'
  },
  render: args => <Select {...args}>\r
      <option value="">Choose a vehicle…</option>\r
      <optgroup label="Cars">\r
        <option value="sedan">Sedan</option>\r
        <option value="suv">SUV</option>\r
      </optgroup>\r
      <optgroup label="Trucks">\r
        <option value="pickup">Pickup</option>\r
        <option value="semi">Semi</option>\r
      </optgroup>\r
    </Select>
}`,...L.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    'aria-label': 'Small'
  },
  render: args => <Select {...args}>\r
      <option value="a">Option A</option>\r
      <option value="b">Option B</option>\r
    </Select>
}`,...B.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    'aria-label': 'Large'
  },
  render: args => <Select {...args}>\r
      <option value="a">Option A</option>\r
      <option value="b">Option B</option>\r
    </Select>
}`,...N.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'All sizes',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    width: '280px'
  }}>\r
      <Select size="sm" aria-label="Small" id="sizes-sm">\r
        <option value="a">Option A</option>\r
        <option value="b">Option B</option>\r
      </Select>\r
      <Select size="md" aria-label="Medium" id="sizes-md">\r
        <option value="a">Option A</option>\r
        <option value="b">Option B</option>\r
      </Select>\r
      <Select size="lg" aria-label="Large" id="sizes-lg">\r
        <option value="a">Option A</option>\r
        <option value="b">Option B</option>\r
      </Select>\r
    </div>
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Full width',
  args: {
    'aria-label': 'Full-width select',
    fullWidth: true
  },
  render: args => <Select {...args}>\r
      <option value="">Choose…</option>\r
      <option value="a">Option A</option>\r
      <option value="b">Option B</option>\r
    </Select>
}`,...H.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Without label (aria-labelledby)',
  args: {
    'aria-label': undefined,
    'aria-labelledby': 'external-select-label'
  },
  render: args => <div>\r
      <span id="external-select-label" style={{
      display: 'block',
      marginBottom: '0.25rem'
    }}>\r
        Color\r
      </span>\r
      <Select {...args}>\r
        <option value="">Pick a color…</option>\r
        <option value="red">Red</option>\r
        <option value="green">Green</option>\r
      </Select>\r
    </div>
}`,...I.parameters?.docs?.source}}},LightAndDark.parameters={...LightAndDark.parameters,docs:{...LightAndDark.parameters?.docs,source:{originalSource:`() => <div style={{
  display: 'flex',
  gap: '2rem',
  flexWrap: 'wrap'
}}>\r
    <div data-theme="light" style={{
    padding: '2rem',
    background: '#ffffff',
    color: '#111827',
    borderRadius: '8px',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    minWidth: '260px'
  }}>\r
      <span style={{
      fontWeight: 600,
      marginBottom: '0.5rem'
    }}>Light</span>\r
      <Select aria-label="Default" id="ld-light-1">\r
        <option value="a">Option A</option>\r
        <option value="b">Option B</option>\r
      </Select>\r
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '0.25rem'
    }}>\r
        <Select aria-label="Error" aria-invalid id="ld-light-2" aria-describedby="ld-light-2-error">\r
          <option value="">Choose…</option>\r
        </Select>\r
        <span id="ld-light-2-error" role="alert" style={{
        fontSize: '0.875rem',
        color: 'var(--ui-color-error)'
      }}>\r
          Required\r
        </span>\r
      </div>\r
      <Select aria-label="Disabled" disabled id="ld-light-3">\r
        <option value="a">Locked</option>\r
      </Select>\r
    </div>\r
    <div data-theme="dark" style={{
    padding: '2rem',
    background: '#111827',
    color: '#f9fafb',
    borderRadius: '8px',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    minWidth: '260px'
  }}>\r
      <span style={{
      fontWeight: 600,
      marginBottom: '0.5rem'
    }}>Dark</span>\r
      <Select aria-label="Default" id="ld-dark-1">\r
        <option value="a">Option A</option>\r
        <option value="b">Option B</option>\r
      </Select>\r
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '0.25rem'
    }}>\r
        <Select aria-label="Error" aria-invalid id="ld-dark-2" aria-describedby="ld-dark-2-error">\r
          <option value="">Choose…</option>\r
        </Select>\r
        <span id="ld-dark-2-error" role="alert" style={{
        fontSize: '0.875rem',
        color: 'var(--ui-color-error)'
      }}>\r
          Required\r
        </span>\r
      </div>\r
      <Select aria-label="Disabled" disabled id="ld-dark-3">\r
        <option value="a">Locked</option>\r
      </Select>\r
    </div>\r
  </div>`,...LightAndDark.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: Default.args,
  render: Default.render,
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
}`,...M.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: Default.args,
  render: Default.render,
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
}`,..._.parameters?.docs?.source}}}},"../ui-base/src/hooks/useFormField/useFormField.ts"(e,r,t){var a=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");function useFormField({id:e,helperText:r,error:t,"aria-describedby":l}){let i=(0,a.useId)(),o=e??i,n=!!t,s="string"==typeof t&&t.length>0?t:void 0,d=null!=s?`${o}-error`:void 0,c=null==r||n?void 0:`${o}-helper`,u=[l,d??c].filter(Boolean),p=u.length>0?u.join(" "):void 0;return{resolvedId:o,hasError:n,errorMessage:s,errorId:d,helperId:c,ariaDescribedby:p,labelProps:{htmlFor:o},groupLabelProps:{id:`${o}-label`},groupProps:{id:o,"aria-labelledby":`${o}-label`,"aria-describedby":p},controlProps:{id:o,"aria-describedby":p,"aria-invalid":!!n||void 0},errorProps:{id:d??`${o}-error`,role:"alert"},helperProps:{id:c??`${o}-helper`}}}t.d(r,{},{W:useFormField})}}]);