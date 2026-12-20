"use strict";(globalThis.rspackChunkui_components||=[]).push([["6o"],{"./src/components/Textarea/Textarea.stories.tsx"(e,r,a){a.r(r),a.d(r,{AllSizes:()=>N,DarkMode:()=>I,Default:()=>j,Disabled:()=>R,ErrorStylingOnly:()=>C,FullWidth:()=>P,Large:()=>H,LightAndDark:()=>LightAndDark,LightMode:()=>O,Medium:()=>A,NativeRefEdit:()=>L,ReadOnly:()=>V,Required:()=>W,Showcase:()=>z,Small:()=>q,WithCharacterCount:()=>F,WithError:()=>D,WithHelperText:()=>E,__namedExportsOrder:()=>M,default:()=>S});var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),l=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=a("../ui-theme/dist/variables-js/colors.js"),s=a("./.storybook/Examples.tsx"),o=a("./src/components/FormField/FormField.tsx"),n=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),d=a("../ui-base/src/hooks/useFormField/useAccessibleNameWarning.ts"),u=a("../ui-base/src/hooks/useNativeTextEdit.ts"),c=a("../ui-base/src/utilities/composedTree.ts"),m=a("../ui-base/src/utilities/ariaInvalid.ts"),p=a("../ui-base/src/utilities/forwardRef/index.ts"),h=a("../ui-base/src/utilities/composeRefs/index.ts"),f=a("../ui-base/src/hooks/useFormReset/useFormReset.ts"),g=a("../ui-base/src/hooks/useFocus/useFocus.ts"),b=a("../ui-base/src/hooks/useFocusVisible/useFocusVisible.ts"),x=a("../ui-base/src/hooks/useHover/useHover.ts"),v=a("../ui-base/src/utilities/mergeProps/index.ts"),y=a("../ui-base/src/hooks/nativeDomAccess.ts");function BeforeTextareaUpdate({capture:e}){return(0,l.useInsertionEffect)(e),null}function TextareaHost({nodeRef:e,composedRef:r,...a}){let{value:i,defaultValue:s}=a,o=(0,l.useRef)({composedRef:r,value:i,defaultValue:s}),n=(0,l.useRef)(null);function captureSelection(){let a=e.current;if(!a||o.current.composedRef!==r||void 0!==o.current.value||void 0!==i||o.current.defaultValue!==s||!a.matches(":focus")||!a.selectionEnd||a.value!==a.defaultValue.replace(/\r\n?/g,`
`))return;let{selectionStart:t,selectionEnd:l,selectionDirection:d}=a;n.current={node:a,value:a.value,selectionStart:t,selectionEnd:l,selectionDirection:d}}return(0,l.useInsertionEffect)(function preserveNativeSelection(){o.current={composedRef:r,value:i,defaultValue:s};let a=n.current;n.current=null;let t=e.current;a&&t===a.node&&t.matches(":focus")&&t.value===a.value&&0===t.selectionEnd&&t.setSelectionRange(a.selectionStart,a.selectionEnd,a.selectionDirection)}),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(BeforeTextareaUpdate,{capture:captureSelection}),(0,t.jsx)("textarea",{...a,ref:r})]})}let T=p.R(function BaseTextareaRender({ref:e,disabled:r=!1,required:a=!1,readOnly:i=!1,rows:s=3,cols:o,wrap:d="soft",className:u,onChange:c,onInput:m,onClick:p,onKeyDown:f,onFocus:T,onBlur:w,onHoverStart:k,onHoverEnd:S,onHoverChange:z,onFocusChange:j,onFocusVisibleChange:E,id:D,name:C,value:R,defaultValue:V,placeholder:W,autoComplete:F,autoFocus:L,minLength:q,maxLength:A,form:H,tabIndex:N,"aria-label":P,"aria-labelledby":O,"aria-describedby":I,"aria-disabled":M,"aria-required":B,"aria-readonly":_,"aria-invalid":U,...$}){let{hoverProps:Y,isHovered:Q}=x.M({isDisabled:r,onHoverStart:k,onHoverEnd:S,onHoverChange:z}),{focusProps:G}=g.i({isDisabled:r,onFocusChange:j}),{isFocusVisible:J,isFocused:Z,focusVisibleProps:K,focusVisibleRef:X}=b.Y({isDisabled:r,onFocusVisibleChange:E}),ee=(0,l.useRef)(null),er=(0,l.useRef)(L),ea=(0,l.useRef)(null),et=(0,l.useCallback)(e=>{e&&er.current&&(ea.current=y.E(e))},[]),el=h.s(ee,X,et),ei=h.s(el,e),es={};T&&(es.onFocus=T),w&&(es.onBlur=w);let eo=v.v($,Y,G,K,es);return(0,l.useLayoutEffect)(function focusAutofocusedTextareaAfterRefAttachment(){if(!er.current)return;er.current=!1;let e=ee.current;!e||y.l(ea.current,y.E(e))||e.focus()},[]),(0,t.jsx)(TextareaHost,{nodeRef:ee,composedRef:ei,disabled:r,required:a,readOnly:i,rows:s,cols:o,wrap:d,"aria-disabled":r?void 0:M,"aria-required":a?void 0:B,"aria-readonly":i?void 0:_,"aria-invalid":U,className:n.A("reset-O5Ezds5H7X",u),...eo,onChange:c,onInput:m,onClick:p,onKeyDown:f,"data-hovered":Q||void 0,"data-focused":Z||void 0,"data-focus-visible":J||void 0,"data-disabled":r||void 0,id:D,name:C,value:R,defaultValue:V,placeholder:W,autoComplete:F,minLength:q,maxLength:A,form:H,tabIndex:N,"aria-label":P,"aria-labelledby":O,"aria-describedby":I})});T.__docgenInfo={description:"Unstyled accessible textarea primitive for multi-line text input.\n\n- Native `<textarea>` element — keyboard, focus, resize, and autofill work\n  automatically.\n- Supports controlled and uncontrolled usage via `value` / `defaultValue`.\n- Forwards explicit ARIA states only when the corresponding native state is inactive.\n- Ships with a CSS reset so styled layers start from a blank slate.",methods:[],displayName:"BaseTextarea",props:{disabled:{required:!1,tsType:{name:"boolean"},description:"Disables the native textarea and suppresses any explicit `aria-disabled`.",defaultValue:{value:"false",computed:!1}},required:{required:!1,tsType:{name:"boolean"},description:"Applies the native required constraint and suppresses any explicit `aria-required`.",defaultValue:{value:"false",computed:!1}},readOnly:{required:!1,tsType:{name:"boolean"},description:"Prevents editing while retaining focusability and suppresses any explicit `aria-readonly`.",defaultValue:{value:"false",computed:!1}},rows:{required:!1,tsType:{name:"number"},description:"Initial visible line count. @default 3",defaultValue:{value:"3",computed:!1}},cols:{required:!1,tsType:{name:"number"},description:"Visible character width."},wrap:{required:!1,tsType:{name:"union",raw:"'hard' | 'soft' | 'off'",elements:[{name:"literal",value:"'hard'"},{name:"literal",value:"'soft'"},{name:"literal",value:"'off'"}]},description:"Line wrapping behaviour. @default 'soft'",defaultValue:{value:"'soft'",computed:!1}},onHoverStart:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: HoverEvent) => void",signature:{arguments:[{type:{name:"HoverEvent"},name:"e"}],return:{name:"void"}}},description:"Called when a hover interaction starts."},onHoverEnd:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: HoverEvent) => void",signature:{arguments:[{type:{name:"HoverEvent"},name:"e"}],return:{name:"void"}}},description:"Called when a hover interaction ends."},onHoverChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(isHovering: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"isHovering"}],return:{name:"void"}}},description:"Called when the hover state changes."},onFocusChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(isFocused: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"isFocused"}],return:{name:"void"}}},description:"Called when the focus state changes."},onFocusVisibleChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(isFocusVisible: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"isFocusVisible"}],return:{name:"void"}}},description:"Called when the owning document's keyboard/pointer focus-visible state changes."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLTextAreaElement"}],raw:"Ref<HTMLTextAreaElement>"},description:""}},composes:["Omit"]};var w={wrapper:"wrapper-ClmUwYqtoE",fullWidth:"fullWidth-YnVZceEy1P",textarea:"textarea-BYNqn_WweA","size-sm":"size-sm-CsAemLNmB6",sizeSm:"size-sm-CsAemLNmB6","size-md":"size-md-rUPyiuZ17V",sizeMd:"size-md-rUPyiuZ17V","size-lg":"size-lg-bpv8nc7Poh",sizeLg:"size-lg-bpv8nc7Poh",error:"error-QoipSvUzR0",count:"count-qH8uTJg3gW"};function getTextareaValue(e){return"string"==typeof e||"number"==typeof e?String(e):e?.join(",")??""}function normalizeTextareaValue(e){return e.replace(/\r\n?/g,`
`)}function getTextareaValueLength(e){return normalizeTextareaValue(getTextareaValue(e)).length}let k=p.R(function TextareaRender({ref:e,size:r="md",fullWidth:a=!1,showCount:i=!1,hidden:s,className:o,style:p,disabled:g=!1,required:b=!1,readOnly:x=!1,id:v,"aria-label":y,"aria-labelledby":k,"aria-invalid":S,maxLength:z,value:j,defaultValue:E,onChangeCapture:D,onChange:C,onInputCapture:R,onInput:V,...W}){let F=(0,l.useId)(),L=v??`textarea-${F}`,q=d.T("Textarea",void 0,{id:L,ariaLabel:y,ariaLabelledby:k}),[A,H]=(0,l.useState)(()=>getTextareaValueLength(j??E)),N=void 0!==j,P=(0,l.useRef)(N),O=(0,l.useRef)(null),I=(0,l.useRef)(()=>void 0),M=(0,l.useCallback)(()=>I.current({flushReactUpdates:!1}),[]),B=(0,l.useCallback)(e=>{P.current||q.current!==e||H(e.value.length)},[q]),{pristineRef:_,beginEdit:U,getResetContext:$,acceptReset:Y,reconcileDefault:Q}=u.a("textarea",{settle:M,normalize:normalizeTextareaValue,onEdit:B}),{formResetRef:G,settlePendingFormResets:J}=f.F({getForm:()=>q.current?.form,getResetContext:$,descriptorResolution:"mounted",getControls:e=>{let r=q.current??e.find(e=>"textarea"in e)?.textarea;return r?[{textarea:r,defaultValue:getTextareaValue(j??E)}]:[]},onReset:(e,r)=>{if(void 0!==j)return;let a=e.find(e=>"textarea"in e)?.textarea;if(!a)return;Y(a,r);let t=c.D(a.ownerDocument);if(!t)return;H(a.value.length),O.current&&O.current.ownerWindow.clearTimeout(O.current.timeout);let l=t.setTimeout(()=>{O.current=null,q.current===a&&H(a.value.length)},0);O.current={ownerWindow:t,timeout:l}}});(0,l.useInsertionEffect)(function publishTextareaEditOptions(){P.current=N,I.current=J},[N,J]),(0,l.useLayoutEffect)(function reconcileCountFromNativeDefault(){if(void 0!==j||!q.current)return;let e=q.current;Q(e,getTextareaValue(E)),H(e.value.length)},[q,E,j,Q]);let Z=h.s(q,_,G);function deliverEdit(e,r,a=!1){let t=e.currentTarget;a?U(t,e.nativeEvent):J();try{r?.(e)}finally{B(t)}}h.C(e,()=>q.current,[q]),(0,l.useEffect)(function cleanUpPendingCountReconciliation(){return function cancelPendingCountReconciliation(){O.current&&(O.current.ownerWindow.clearTimeout(O.current.timeout),O.current=null)}},[]);let K=n.A(w.wrapper,w[`size-${r}`],m.J(S)&&w.error,a&&w.fullWidth,o);return(0,t.jsxs)("div",{className:K,hidden:s,style:p,children:[(0,t.jsx)(T,{ref:Z,hidden:s,id:L,disabled:g,required:b,readOnly:x,maxLength:z,value:j,defaultValue:E,onInputCapture:e=>deliverEdit(e,R,!0),onInput:e=>deliverEdit(e,V),onChangeCapture:e=>deliverEdit(e,D,"input"!==e.nativeEvent.type),onChange:e=>deliverEdit(e,C),"aria-label":y,"aria-labelledby":k,"aria-invalid":S,className:w.textarea,...W}),i&&null!=z&&(0,t.jsxs)("span",{className:w.count,"aria-hidden":"true",children:[void 0!==j?getTextareaValueLength(j):A," / ",z]})]})});k.__docgenInfo={description:"Styled textarea component — wraps `BaseTextarea` and adds size variants\nand optional character count. FormField composes the field's title and\nfeedback. Invalid styling follows `aria-invalid`.\n\nIn development, a bounded advisory checks for usable naming content in the\nnative control's tree. `aria-labelledby` takes precedence when its targets\nsupply usable content. A nonempty `aria-label` or an associated native\n`<label>` can supply the name when the references yield no usable content.",methods:[],displayName:"Textarea",props:{size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"Typography and padding variant; native `rows` remains independent. @default 'md'",defaultValue:{value:"'md'",computed:!1}},fullWidth:{required:!1,tsType:{name:"boolean"},description:"Stretches to fill its container.",defaultValue:{value:"false",computed:!1}},showCount:{required:!1,tsType:{name:"boolean"},description:"Display a character count (current / maxLength).",defaultValue:{value:"false",computed:!1}},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the outer wrapper."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles applied to the outer wrapper."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLTextAreaElement"}],raw:"Ref<HTMLTextAreaElement>"},description:""},disabled:{defaultValue:{value:"false",computed:!1},required:!1},required:{defaultValue:{value:"false",computed:!1},required:!1},readOnly:{defaultValue:{value:"false",computed:!1},required:!1}},composes:["Omit"]};var S={title:"Components/Textarea",component:k,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"],description:"Typography and padding; rows controls the native visible line count independently.",table:{defaultValue:{summary:"md"}}},disabled:{control:"boolean",description:"Disables the textarea",table:{defaultValue:{summary:"false"}}},required:{control:"boolean",description:"Marks the field as required",table:{defaultValue:{summary:"false"}}},readOnly:{control:"boolean",description:"Makes the field read-only",table:{defaultValue:{summary:"false"}}},fullWidth:{control:"boolean",description:"Stretches textarea to fill its container",table:{defaultValue:{summary:"false"}}},showCount:{control:"boolean",description:"Shows character count",table:{defaultValue:{summary:"false"}}},"aria-invalid":{control:"boolean"},placeholder:{control:"text",description:"Placeholder text"}},args:{"aria-label":"Label",id:"textarea-demo",placeholder:"Placeholder"}};let z={name:"Writing and reviewing notes",parameters:{controls:{disable:!0}},render:()=>(0,t.jsxs)(s.J,{children:[(0,t.jsx)(s.R,{title:"Short note",children:(0,t.jsx)(k,{size:"sm",rows:2,"aria-label":"Packing note",placeholder:"Leave with the concierge",fullWidth:!0})}),(0,t.jsx)(s.R,{title:"Comment with a limit",children:(0,t.jsx)(k,{size:"md",rows:4,"aria-label":"Order comment",maxLength:80,showCount:!0,fullWidth:!0})}),(0,t.jsx)(s.R,{title:"Read-only message",children:(0,t.jsx)(k,{size:"lg",rows:4,"aria-label":"Carrier note",readOnly:!0,defaultValue:"Delivery scheduled for Thursday.",fullWidth:!0})})]})},j={args:{"aria-label":"Bio",placeholder:"Tell us about yourself..."}},E={name:"With helper text",render:()=>(0,t.jsx)(o.z,{title:()=>"Description",helper:()=>"Be as detailed as possible.",control:({controlProps:e})=>(0,t.jsx)(k,{...e,placeholder:"Describe the issue..."})})},D={name:"With error message",render:()=>(0,t.jsx)(o.z,{title:()=>"Comments",status:()=>"This field is required.",statusTone:"error","aria-invalid":!0,control:({controlProps:e})=>(0,t.jsx)(k,{...e})})},C={name:"Error (styling only)",render:()=>(0,t.jsx)(o.z,{title:()=>"Notes","aria-invalid":!0,control:({controlProps:e})=>(0,t.jsx)(k,{...e})})},R={args:{"aria-label":"Locked field",disabled:!0,defaultValue:"Cannot change this"}},V={args:{"aria-label":"Terms",readOnly:!0,defaultValue:"These terms cannot be edited."}},W={args:{"aria-label":"Feedback",required:!0,placeholder:"Your feedback..."}},F={name:"With character count",args:{"aria-label":"Tweet",showCount:!0,maxLength:280,placeholder:"What's happening?"}};function NativeTextareaEditExample(){let e=(0,l.useRef)(null);return(0,t.jsxs)("form",{"aria-label":"Feedback",onSubmit:e=>e.preventDefault(),children:[(0,t.jsx)(k,{ref:e,name:"feedback","aria-label":"Feedback text",defaultValue:"Feedback",showCount:!0,maxLength:80}),(0,t.jsx)("button",{type:"button",onClick:()=>{e.current&&(e.current.value="Draft feedback")},children:"Set feedback through the native ref"}),(0,t.jsx)("button",{type:"reset",children:"Reset feedback"})]})}let L={render:()=>(0,t.jsx)(NativeTextareaEditExample,{})},q={args:{size:"sm","aria-label":"Small",placeholder:"Small textarea"}},A={args:{size:"md","aria-label":"Medium",placeholder:"Medium textarea"}},H={args:{size:"lg","aria-label":"Large",placeholder:"Large textarea"}},N={name:"All sizes",parameters:{docs:{description:{story:"All three sizes use the same three native rows. Size selects typography and padding; callers can set rows separately."}}},render:function SizeExamples(){let e=(0,l.useId)();return(0,t.jsx)("div",{style:{display:"flex",flexDirection:"column",gap:"1rem",width:"320px"},children:["sm","md","lg"].map(r=>(0,t.jsxs)("div",{children:[(0,t.jsxs)("label",{htmlFor:`${e}-${r}`,children:[r," / 3 rows"]}),(0,t.jsx)(k,{size:r,rows:3,placeholder:"Notes",id:`${e}-${r}`})]},r))})}},P={name:"Full width",args:{"aria-label":"Full-width textarea",fullWidth:!0,placeholder:"Fills its container"}},LightAndDark=()=>(0,t.jsxs)("div",{style:{display:"flex",gap:"2rem",flexWrap:"wrap"},children:[(0,t.jsxs)("div",{"data-theme":"light",style:{padding:"2rem",background:"#ffffff",color:"#111827",borderRadius:"8px",display:"flex",flexDirection:"column",gap:"1rem",minWidth:"280px"},children:[(0,t.jsx)("span",{style:{fontWeight:600,marginBottom:"0.5rem"},children:"Light"}),(0,t.jsx)(k,{"aria-label":"Default",placeholder:"Placeholder",id:"ld-light-1"}),(0,t.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"0.25rem"},children:[(0,t.jsx)(k,{"aria-label":"With helper",id:"ld-light-2","aria-describedby":"ld-light-2-helper"}),(0,t.jsx)("span",{id:"ld-light-2-helper",style:{fontSize:"0.875rem",color:i.UQ},children:"Helper text"})]}),(0,t.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"0.25rem"},children:[(0,t.jsx)(k,{"aria-label":"Error","aria-invalid":!0,id:"ld-light-3","aria-describedby":"ld-light-3-error"}),(0,t.jsx)("span",{id:"ld-light-3-error",role:"alert",style:{fontSize:"0.875rem",color:"var(--ui-color-error)"},children:"Something went wrong."})]}),(0,t.jsx)(k,{"aria-label":"Disabled",disabled:!0,defaultValue:"Cannot edit",id:"ld-light-4"})]}),(0,t.jsxs)("div",{"data-theme":"dark",style:{padding:"2rem",background:"#111827",color:"#f9fafb",borderRadius:"8px",display:"flex",flexDirection:"column",gap:"1rem",minWidth:"280px"},children:[(0,t.jsx)("span",{style:{fontWeight:600,marginBottom:"0.5rem"},children:"Dark"}),(0,t.jsx)(k,{"aria-label":"Default",placeholder:"Placeholder",id:"ld-dark-1"}),(0,t.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"0.25rem"},children:[(0,t.jsx)(k,{"aria-label":"With helper",id:"ld-dark-2","aria-describedby":"ld-dark-2-helper"}),(0,t.jsx)("span",{id:"ld-dark-2-helper",style:{fontSize:"0.875rem",color:i.UQ},children:"Helper text"})]}),(0,t.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"0.25rem"},children:[(0,t.jsx)(k,{"aria-label":"Error","aria-invalid":!0,id:"ld-dark-3","aria-describedby":"ld-dark-3-error"}),(0,t.jsx)("span",{id:"ld-dark-3-error",role:"alert",style:{fontSize:"0.875rem",color:"var(--ui-color-error)"},children:"Something went wrong."})]}),(0,t.jsx)(k,{"aria-label":"Disabled",disabled:!0,defaultValue:"Cannot edit",id:"ld-dark-4"})]})]});LightAndDark.storyName="Light & Dark";let O={args:j.args,globals:{theme:"light"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]},I={args:j.args,globals:{theme:"dark"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]},M=["Showcase","Default","WithHelperText","WithError","ErrorStylingOnly","Disabled","ReadOnly","Required","WithCharacterCount","NativeRefEdit","Small","Medium","Large","AllSizes","FullWidth","LightAndDark","LightMode","DarkMode"];z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Writing and reviewing notes',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleGrid>\r
      <Example title="Short note">\r
        <Textarea size="sm" rows={2} aria-label="Packing note" placeholder="Leave with the concierge" fullWidth />\r
      </Example>\r
      <Example title="Comment with a limit">\r
        <Textarea size="md" rows={4} aria-label="Order comment" maxLength={80} showCount fullWidth />\r
      </Example>\r
      <Example title="Read-only message">\r
        <Textarea size="lg" rows={4} aria-label="Carrier note" readOnly defaultValue="Delivery scheduled for Thursday." fullWidth />\r
      </Example>\r
    </ExampleGrid>
}`,...z.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Bio',
    placeholder: 'Tell us about yourself...'
  }
}`,...j.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'With helper text',
  render: () => <FormField title={() => 'Description'} helper={() => 'Be as detailed as possible.'} control={({
    controlProps
  }) => <Textarea {...controlProps} placeholder="Describe the issue..." />} />
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'With error message',
  render: () => <FormField title={() => 'Comments'} status={() => 'This field is required.'} statusTone="error" aria-invalid control={({
    controlProps
  }) => <Textarea {...controlProps} />} />
}`,...D.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Error (styling only)',
  render: () => <FormField title={() => 'Notes'} aria-invalid control={({
    controlProps
  }) => <Textarea {...controlProps} />} />
}`,...C.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Locked field',
    disabled: true,
    defaultValue: 'Cannot change this'
  }
}`,...R.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Terms',
    readOnly: true,
    defaultValue: 'These terms cannot be edited.'
  }
}`,...V.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Feedback',
    required: true,
    placeholder: 'Your feedback...'
  }
}`,...W.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'With character count',
  args: {
    'aria-label': 'Tweet',
    showCount: true,
    maxLength: 280,
    placeholder: "What's happening?"
  }
}`,...F.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => <NativeTextareaEditExample />
}`,...L.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    'aria-label': 'Small',
    placeholder: 'Small textarea'
  }
}`,...q.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'md',
    'aria-label': 'Medium',
    placeholder: 'Medium textarea'
  }
}`,...A.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    'aria-label': 'Large',
    placeholder: 'Large textarea'
  }
}`,...H.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'All sizes',
  parameters: {
    docs: {
      description: {
        story: 'All three sizes use the same three native rows. Size selects typography and padding; callers can set rows separately.'
      }
    }
  },
  render: function SizeExamples() {
    const id = useId();
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      width: '320px'
    }}>\r
        {(['sm', 'md', 'lg'] as const).map(size => <div key={size}>\r
            <label htmlFor={\`$\{id}-$\{size}\`}>{size} / 3 rows</label>\r
            <Textarea size={size} rows={3} placeholder="Notes" id={\`$\{id}-$\{size}\`} />\r
          </div>)}\r
      </div>;
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Full width',
  args: {
    'aria-label': 'Full-width textarea',
    fullWidth: true,
    placeholder: 'Fills its container'
  }
}`,...P.parameters?.docs?.source}}},LightAndDark.parameters={...LightAndDark.parameters,docs:{...LightAndDark.parameters?.docs,source:{originalSource:`() => <div style={{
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
    minWidth: '280px'
  }}>\r
      <span style={{
      fontWeight: 600,
      marginBottom: '0.5rem'
    }}>Light</span>\r
      <Textarea aria-label="Default" placeholder="Placeholder" id="ld-light-1" />\r
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '0.25rem'
    }}>\r
        <Textarea aria-label="With helper" id="ld-light-2" aria-describedby="ld-light-2-helper" />\r
        <span id="ld-light-2-helper" style={{
        fontSize: '0.875rem',
        color: colorTextSecondary
      }}>\r
          Helper text\r
        </span>\r
      </div>\r
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '0.25rem'
    }}>\r
        <Textarea aria-label="Error" aria-invalid id="ld-light-3" aria-describedby="ld-light-3-error" />\r
        <span id="ld-light-3-error" role="alert" style={{
        fontSize: '0.875rem',
        color: 'var(--ui-color-error)'
      }}>\r
          Something went wrong.\r
        </span>\r
      </div>\r
      <Textarea aria-label="Disabled" disabled defaultValue="Cannot edit" id="ld-light-4" />\r
    </div>\r
    <div data-theme="dark" style={{
    padding: '2rem',
    background: '#111827',
    color: '#f9fafb',
    borderRadius: '8px',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    minWidth: '280px'
  }}>\r
      <span style={{
      fontWeight: 600,
      marginBottom: '0.5rem'
    }}>Dark</span>\r
      <Textarea aria-label="Default" placeholder="Placeholder" id="ld-dark-1" />\r
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '0.25rem'
    }}>\r
        <Textarea aria-label="With helper" id="ld-dark-2" aria-describedby="ld-dark-2-helper" />\r
        <span id="ld-dark-2-helper" style={{
        fontSize: '0.875rem',
        color: colorTextSecondary
      }}>\r
          Helper text\r
        </span>\r
      </div>\r
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '0.25rem'
    }}>\r
        <Textarea aria-label="Error" aria-invalid id="ld-dark-3" aria-describedby="ld-dark-3-error" />\r
        <span id="ld-dark-3-error" role="alert" style={{
        fontSize: '0.875rem',
        color: 'var(--ui-color-error)'
      }}>\r
          Something went wrong.\r
        </span>\r
      </div>\r
      <Textarea aria-label="Disabled" disabled defaultValue="Cannot edit" id="ld-dark-4" />\r
    </div>\r
  </div>`,...LightAndDark.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
}`,...O.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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
}`,...I.parameters?.docs?.source}}}},"../ui-theme/dist/variables-js/colors.js"(e,r,a){a.d(r,{},{G:"var(--ui-color-background)",IS:"var(--ui-color-surface-sunken)",UQ:"var(--ui-color-text-secondary)",_3:"var(--ui-color-text-primary)",o:"var(--ui-color-border)",t:"var(--ui-color-surface-elevated)",z:"var(--ui-color-surface)"})}}]);
//# sourceMappingURL=components-Textarea-Textarea-stories.fdfe556e.iframe.bundle.js.map