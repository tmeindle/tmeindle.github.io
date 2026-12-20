"use strict";(globalThis.rspackChunkui_components||=[]).push([["y"],{"./src/components/FormField/FormField.stories.tsx"(e,t,r){r.r(t);var a=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=r("./.storybook/Examples.tsx"),i=r("./src/components/FormField/FormField.tsx"),o=r("./src/landmarks/Form/Form.tsx"),l=r("./src/components/FileUpload/FileUpload.tsx"),d=r("./src/components/SpinButton/SpinButton.tsx"),u=r("./src/components/TextInput/TextInput.tsx");t.default={title:"Components/FormField",component:i.z,tags:["autodocs"],decorators:[e=>(0,a.jsx)("div",{style:{padding:"2rem",background:"var(--ui-color-background)",color:"var(--ui-color-text-primary)",maxWidth:"400px"},children:(0,a.jsx)(e,{})})]};let c={name:"Field anatomy and feedback",parameters:{controls:{disable:!0}},render:()=>(0,a.jsxs)(n.J,{children:[(0,a.jsx)(n.R,{title:"Description and helper",children:(0,a.jsx)(i.z,{title:()=>"Billing email",description:()=>"Receives invoices and payment reminders.",helper:()=>"A shared inbox works well for a finance team.",control:({controlProps:e})=>(0,a.jsx)(u.k,{...e,type:"email",defaultValue:"billing@example.com"})})}),(0,a.jsx)(n.R,{title:"Invalid entry",children:(0,a.jsx)(i.z,{title:()=>"Billing email",required:!0,"aria-invalid":!0,status:()=>"Include the domain, such as example.com.",statusTone:"error",control:({controlProps:e})=>(0,a.jsx)(u.k,{...e,type:"email",required:!0,defaultValue:"billing@"})})}),(0,a.jsx)(n.R,{title:"Read only",children:(0,a.jsx)(i.z,{title:()=>"Workspace ID",readOnly:!0,control:({controlProps:e})=>(0,a.jsx)(u.k,{...e,defaultValue:"workspace-72"})})})]})},m={args:{title:()=>"Email address",control:({controlProps:e})=>(0,a.jsx)(u.k,{...e,type:"email",fullWidth:!0})}},p={name:"With helper text",args:{...m.args,helper:()=>"Enter an address such as name@example.com."}},f={name:"With error",args:{...p.args,"aria-invalid":!0,status:()=>"Please enter a valid email address.",statusTone:"error"}},b={args:{title:()=>"Billing email",description:()=>"Invoices and payment reminders are sent here.",status:()=>"Everyone with access to a shared mailbox can read its billing messages.",statusTone:"warning","aria-invalid":!1,control:({controlProps:e})=>(0,a.jsx)(u.k,{...e,type:"email",defaultValue:"billing@example.com",fullWidth:!0}),helper:()=>"Use an address your finance team can access.",order:["title","description","status","control","helper"]}},h={args:{required:!0,title:()=>"Full name",control:({controlProps:e})=>(0,a.jsx)(u.k,{...e,name:"fullName",required:!0,fullWidth:!0})}};function RequiredFormExample(){let[e,t]=(0,s.useState)("");return(0,a.jsxs)("form",{onSubmit:e=>{e.preventDefault();let r=new FormData(e.currentTarget).get("fullName");t("string"==typeof r?r:"")},children:[(0,a.jsx)(i.z,{required:!0,title:()=>"Full name",control:({controlProps:e})=>(0,a.jsx)(u.k,{...e,name:"fullName",required:!0,fullWidth:!0})}),(0,a.jsx)("button",{type:"submit",children:"Submit name"}),(0,a.jsx)("output",{"aria-label":"Submitted name",children:e})]})}let x={render:()=>(0,a.jsx)(RequiredFormExample,{})},g={args:{required:!0,title:()=>"Resume",control:({controlProps:e})=>(0,a.jsx)(l.e,{...e,name:"resume",required:!0,accept:".pdf",fullWidth:!0}),helper:()=>"Choose a PDF document."}},y={args:{disabled:!0,title:()=>"Username",control:({controlProps:e})=>(0,a.jsx)(u.k,{...e,fullWidth:!0}),helper:()=>"Letters and numbers only."}},v={args:{readOnly:!0,title:()=>"Customer ID",helper:()=>"Include this ID when contacting support.",control:({controlProps:e})=>(0,a.jsx)(u.k,{...e,defaultValue:"CU-10482",fullWidth:!0})}},F=[{value:"design",label:"Design"},{value:"engineering",label:"Engineering"},{value:"research",label:"Research"}],S=["design","research"];function TopicsField({selected:e,onChange:t,disabled:r,readOnly:s,invalid:n,form:o,firstOptionRef:l}){return(0,a.jsx)(i.z,{title:()=>"Topics",labelMode:"aria",disabled:r,readOnly:s,"aria-invalid":n||void 0,status:n?()=>"Choose at least one topic.":void 0,statusTone:"error",submission:{form:o,entries:F.filter(({value:t})=>e.includes(t)).map(({value:e})=>({name:"topics",value:e}))},control:({controlProps:r})=>{let{disabled:s,readOnly:n,"aria-invalid":i,...o}=r;return(0,a.jsx)("fieldset",{...o,disabled:s,children:F.map(({value:r,label:d},u)=>(0,a.jsx)("div",{children:(0,a.jsxs)("label",{children:[(0,a.jsx)("input",{ref:0===u?l:void 0,type:"checkbox",checked:e.includes(r),"aria-invalid":i,"aria-describedby":i?o["aria-describedby"]:void 0,"aria-readonly":!!n&&!s||void 0,onClick:e=>{n&&e.preventDefault()},onChange:a=>{n||t(a.currentTarget.checked?[...e,r]:e.filter(e=>e!==r))}}),d]})},r))})}})}function ControlledMultiSelectExample(){let e=(0,s.useId)(),t=(0,s.useRef)(null),[r,n]=(0,s.useState)(S),[i,l]=(0,s.useState)(!1),[d,u]=(0,s.useState)(!1),[c,m]=(0,s.useState)(!1),[p,f]=(0,s.useState)(!1),[b,h]=(0,s.useState)([]);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("h2",{id:e,children:"Topic preferences"}),(0,a.jsxs)("label",{children:[(0,a.jsx)("input",{type:"checkbox",checked:i,onChange:e=>l(e.currentTarget.checked)}),"Disable topics"]}),(0,a.jsxs)("label",{children:[(0,a.jsx)("input",{type:"checkbox",checked:d,onChange:e=>u(e.currentTarget.checked)}),"Lock topics"]}),(0,a.jsxs)("label",{children:[(0,a.jsx)("input",{type:"checkbox",checked:c,onChange:e=>m(e.currentTarget.checked)}),"Cancel native reset"]}),(0,a.jsxs)(o.l,{labelledBy:e,onReset:e=>{c&&e.preventDefault(),e.defaultPrevented||(n(S),f(!1),h([]))},onSubmit:e=>{e.preventDefault();let r=new FormData(e.currentTarget).getAll("topics").map(String);if(!i&&0===r.length){f(!0),t.current?.focus();return}h(r)},children:[(0,a.jsx)(TopicsField,{selected:r,onChange:e=>{n(e),f(!1)},disabled:i,readOnly:d,invalid:p,firstOptionRef:t}),(0,a.jsx)("button",{type:"submit",children:"Save topics"}),(0,a.jsx)("input",{type:"reset",value:"Reset topics"}),(0,a.jsx)("output",{"aria-label":"Submitted topics",children:b.join(", ")})]})]})}let T={render:()=>(0,a.jsx)(ControlledMultiSelectExample,{})};function MixedFormExample({native:e=!1}){let t=(0,s.useId)(),r=(0,s.useId)(),[n,l]=(0,s.useState)(S),[c,m]=(0,s.useState)(!1),[p,f]=(0,s.useState)("");function onSubmit(e){e.preventDefault();let{submitter:t}=e.nativeEvent;f(JSON.stringify(Array.from(new FormData(e.currentTarget,t))))}function onReset(e){e.defaultPrevented||(l(S),m(!1),f(""))}let b=(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(i.z,{required:!0,title:()=>"Email address",status:c?()=>"Enter a valid email address.":void 0,statusTone:"error","aria-invalid":c||void 0,control:({controlProps:e})=>(0,a.jsx)(u.k,{...e,name:"email",type:"email",required:!0,defaultValue:"person@example.com",onInvalid:()=>m(!0),onChange:()=>m(!1)})}),(0,a.jsx)(i.z,{title:()=>"Quantity",status:()=>"Quantities greater than ten may ship separately.",statusTone:"warning",control:({controlProps:e})=>(0,a.jsx)(d.h,{...e,name:"quantity",min:1,defaultValue:2})}),(0,a.jsx)("button",{type:"submit",name:"intent",value:"save",children:"Save order"}),(0,a.jsx)("input",{type:"reset",value:"Reset order"})]});return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("h2",{id:r,children:"Order details"}),(0,a.jsx)(TopicsField,{selected:n,onChange:l,form:t}),e?(0,a.jsx)("form",{id:t,"aria-labelledby":r,onSubmit:onSubmit,onReset:onReset,children:b}):(0,a.jsx)(o.l,{id:t,labelledBy:r,onSubmit:onSubmit,onReset:onReset,children:b}),(0,a.jsx)("output",{"aria-label":"Submitted entries",children:p})]})}let j={render:()=>(0,a.jsx)(MixedFormExample,{})},k={render:()=>(0,a.jsx)(MixedFormExample,{native:!0})};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Field anatomy and feedback',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleGrid>\r
      <Example title="Description and helper">\r
        <FormField title={() => 'Billing email'} description={() => 'Receives invoices and payment reminders.'} helper={() => 'A shared inbox works well for a finance team.'} control={({
        controlProps
      }) => <TextInput {...controlProps} type="email" defaultValue="billing@example.com" />} />\r
      </Example>\r
      <Example title="Invalid entry">\r
        <FormField title={() => 'Billing email'} required aria-invalid status={() => 'Include the domain, such as example.com.'} statusTone="error" control={({
        controlProps
      }) => <TextInput {...controlProps} type="email" required defaultValue="billing@" />} />\r
      </Example>\r
      <Example title="Read only">\r
        <FormField title={() => 'Workspace ID'} readOnly control={({
        controlProps
      }) => <TextInput {...controlProps} defaultValue="workspace-72" />} />\r
      </Example>\r
    </ExampleGrid>
}`,...c.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    title: () => 'Email address',
    control: ({
      controlProps
    }) => <TextInput {...controlProps} type="email" fullWidth />
  }
}`,...m.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'With helper text',
  args: {
    ...Default.args,
    helper: () => 'Enter an address such as name@example.com.'
  }
}`,...p.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'With error',
  args: {
    ...WithHelperText.args,
    'aria-invalid': true,
    status: () => 'Please enter a valid email address.',
    statusTone: 'error'
  }
}`,...f.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    title: () => 'Billing email',
    description: () => 'Invoices and payment reminders are sent here.',
    status: () => 'Everyone with access to a shared mailbox can read its billing messages.',
    statusTone: 'warning',
    'aria-invalid': false,
    control: ({
      controlProps
    }) => <TextInput {...controlProps} type="email" defaultValue="billing@example.com" fullWidth />,
    helper: () => 'Use an address your finance team can access.',
    order: ['title', 'description', 'status', 'control', 'helper']
  }
}`,...b.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    required: true,
    title: () => 'Full name',
    control: ({
      controlProps
    }) => <TextInput {...controlProps} name="fullName" required fullWidth />
  }
}`,...h.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <RequiredFormExample />
}`,...x.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    required: true,
    title: () => 'Resume',
    control: ({
      controlProps
    }) => <FileUpload {...controlProps} name="resume" required accept=".pdf" fullWidth />,
    helper: () => 'Choose a PDF document.'
  }
}`,...g.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    title: () => 'Username',
    control: ({
      controlProps
    }) => <TextInput {...controlProps} fullWidth />,
    helper: () => 'Letters and numbers only.'
  }
}`,...y.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    readOnly: true,
    title: () => 'Customer ID',
    helper: () => 'Include this ID when contacting support.',
    control: ({
      controlProps
    }) => <TextInput {...controlProps} defaultValue="CU-10482" fullWidth />
  }
}`,...v.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => <ControlledMultiSelectExample />
}`,...T.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => <MixedFormExample />
}`,...j.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => <MixedFormExample native />
}`,...k.parameters?.docs?.source}}},r.d(t,{},{ControlledMultiSelect:T,Default:m,Disabled:y,MixedFormSubmission:j,MixedNativeFormSubmission:k,NativeRequiredSubmission:x,ReadOnly:v,ReorderedSlots:b,Required:h,Showcase:c,UploadWithExternalLabel:g,WithError:f,WithHelperText:p,__namedExportsOrder:["Showcase","Default","WithHelperText","WithError","ReorderedSlots","Required","NativeRequiredSubmission","UploadWithExternalLabel","Disabled","ReadOnly","ControlledMultiSelect","MixedFormSubmission","MixedNativeFormSubmission"]})},"../ui-base/src/hooks/useFocus/useFocus.ts"(e,t,r){var a=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=r("../ui-base/src/hooks/useCommittedRef.ts"),n=r("../ui-base/src/utilities/composedTree.ts");function isNativeTargetFocused(e){let t=n._(e),r=n.c(t);if(9!==r&&11!==r)return!1;let a=n.n(t),s=n.S(e);return a===e&&void 0!==s&&!0===n.L(s,"hasFocus")}function useFocus(e={}){let{isDisabled:t=!1}=e,r=s.R(e),n=(0,a.useRef)(0),i=(0,a.useCallback)(e=>{if(e.target!==e.currentTarget||r.current.isDisabled)return;n.current+=1;let t=n.current;r.current.onFocus?.({type:"focus",target:e.target}),n.current===t&&!r.current.isDisabled&&isNativeTargetFocused(e.currentTarget)&&r.current.onFocusChange?.(!0)},[r]),o=(0,a.useCallback)(e=>{if(e.target!==e.currentTarget||r.current.isDisabled)return;n.current+=1;let t=n.current;r.current.onBlur?.({type:"blur",target:e.target}),n.current!==t||r.current.isDisabled||isNativeTargetFocused(e.currentTarget)||r.current.onFocusChange?.(!1)},[r]);return t?{focusProps:{}}:{focusProps:{onFocus:i,onBlur:o}}}r.d(t,{},{i:useFocus})},"../ui-base/src/hooks/useFocusVisible/useFocusVisible.ts"(e,t,r){var a=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=r("../ui-base/src/utilities/composedTree.ts");let n=new WeakMap,i=new Set(["Shift","Control","Alt","Meta","AltGraph","CapsLock","NumLock","ScrollLock","Fn","FnLock","Symbol","SymbolLock"]);function getDocumentChain(e){let t=[e],r=e;for(;;){let e;try{let t=s.D(r),a=t?s.Z(t,"frameElement"):null;e=a?s.S(a):void 0}catch{break}if(!e||t.includes(e))break;t.push(e),r=e}return t}function getModalityContext(e){let t=e[e.length-1],r=n.get(t);return r||(r={modality:"pointer",listeners:new Set,documents:new Map},n.set(t,r)),r}function observeDocument(e,t){let r=e.documents.get(t);if(r)r.count+=1;else{let notify=()=>{for(let t of[...e.listeners])t()},onKeyDown=t=>{i.has(t.key)||(e.modality="keyboard",notify())},onPointerDown=()=>{e.modality="pointer",notify()},r=s.D(t),onWindowFocusChange=e=>{e.target===r&&notify()};s.L(t,"addEventListener",["keydown",onKeyDown,!0]),s.L(t,"addEventListener",["pointerdown",onPointerDown,!0]),s.L(t,"addEventListener",["mousedown",onPointerDown,!0]),r?.addEventListener("focus",onWindowFocusChange),r?.addEventListener("blur",onWindowFocusChange),e.documents.set(t,{count:1,remove:()=>{s.L(t,"removeEventListener",["keydown",onKeyDown,!0]),s.L(t,"removeEventListener",["pointerdown",onPointerDown,!0]),s.L(t,"removeEventListener",["mousedown",onPointerDown,!0]),r?.removeEventListener("focus",onWindowFocusChange),r?.removeEventListener("blur",onWindowFocusChange)}})}return()=>{let r=e.documents.get(t);!r||(r.count-=1,r.count>0||(r.remove(),e.documents.delete(t)))}}function subscribeModality(e,t){let r=getDocumentChain(e),a=getModalityContext(r),s=r.map(e=>observeDocument(a,e));a.listeners.add(t);let n=!0;return()=>{if(n)for(let e of(n=!1,a.listeners.delete(t),s))e()}}function getCurrentModality(e){return getModalityContext(getDocumentChain(e)).modality}function ownsFocus(e){let t=s._(e),r=s.S(e);return e.isConnected&&!!(r?s.L(r,"hasFocus"):void 0)&&(9===s.c(t)||11===s.c(t))&&s.n(t)===e}function useFocusVisible(e={}){let{isDisabled:t=!1}=e,r=(0,a.useRef)(e);(0,a.useLayoutEffect)(function publishCommittedFocusVisibleOptions(){r.current=e});let n=(0,a.useRef)(null),i=(0,a.useRef)(null),[o,l]=(0,a.useState)({isFocused:!1,modality:"pointer"}),d=(0,a.useRef)({committed:o,requested:o}),u=(0,a.useCallback)(()=>{let e=n.current,t={isFocused:!r.current.isDisabled&&null!==e&&ownsFocus(e),modality:e?getCurrentModality(s.S(e)):"pointer"},{committed:a,requested:i}=d.current;(a.isFocused!==t.isFocused||a.modality!==t.modality||i.isFocused!==t.isFocused||i.modality!==t.modality)&&(d.current.requested=t,l(t))},[]),c=(0,a.useCallback)(()=>{let e=n.current?s.S(n.current):void 0;i.current?.ownerDocument!==e&&(i.current?.unsubscribe(),i.current=e?{ownerDocument:e,unsubscribe:subscribeModality(e,u)}:null)},[u]),m=(0,a.useCallback)(e=>{n.current=e,c(),u()},[u,c]);(0,a.useLayoutEffect)(function reconcileObservedFocusOnCommit(){d.current.committed=o,c(),u()}),(0,a.useLayoutEffect)(function disposeModalitySubscription(){return()=>{i.current?.unsubscribe(),i.current=null}},[]);let p=!t&&o.isFocused,f=p&&"keyboard"===o.modality,b=(0,a.useRef)(!1);(0,a.useEffect)(function notifyFocusVisibilityChange(){b.current!==f&&(b.current=f,r.current.onFocusVisibleChange?.(f))},[f]);let h=(0,a.useCallback)(e=>{e.target===e.currentTarget&&n.current===e.currentTarget&&(c(),u())},[u,c]);return{isFocusVisible:f,isFocused:p,focusVisibleRef:m,focusVisibleProps:t?{}:{onFocus:h,onBlur:h}}}r.d(t,{},{Y:useFocusVisible,b:getCurrentModality})},"./src/components/SpinButton/SpinButton.tsx"(e,t,r){r.d(t,{h:()=>d});var a=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=r("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),n=r("../ui-base/src/utilities/forwardRef/index.ts"),i=r("../ui-base/src/utilities/ariaInvalid.ts"),o=r("../ui-base/src/base/BaseNumberInput/BaseNumberInput.tsx"),l={spinButton:"spinButton-xfmNDopx60",invalid:"invalid-TMu_xfdy3G","size-sm":"size-sm-DRG2AYrLsj",sizeSm:"size-sm-DRG2AYrLsj","size-md":"size-md-GNABmxRuG7",sizeMd:"size-md-GNABmxRuG7","size-lg":"size-lg-m19m13ryfN",sizeLg:"size-lg-m19m13ryfN"};let d=n.R(function SpinButtonRender({ref:e,size:t="md",className:r,style:n,...d}){return(0,a.jsx)(o.l,{ref:e,className:s.A(l.spinButton,l[`size-${t}`],i.J(d["aria-invalid"])&&l.invalid,r),style:n,...d})});d.__docgenInfo={description:`Styled spin button — renders \`BaseNumberInput\` with size-based styles.

@example
\`\`\`tsx
<SpinButton
  aria-label="Quantity"
  value={qty}
  onChange={setQty}
  min={0}
  max={99}
  size="md"
/>
\`\`\``,methods:[],displayName:"SpinButton",props:{size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"Size variant — controls font size and button/input dimensions. @default 'md'",defaultValue:{value:"'md'",computed:!1}},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the root wrapper."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles applied to the root wrapper."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLInputElement"}],raw:"Ref<HTMLInputElement>"},description:""}},composes:["Omit"]}},"./src/components/TextInput/TextInput.tsx"(e,t,r){r.d(t,{k:()=>u});var a=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=r("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),n=r("../ui-base/src/utilities/forwardRef/index.ts"),i=r("../ui-base/src/hooks/useFormField/useAccessibleNameWarning.ts"),o=r("../ui-base/src/utilities/ariaInvalid.ts"),l=r("../ui-base/src/base/BaseInput/BaseInput.tsx"),d={wrapper:"wrapper-cAGcRyLfjg",fullWidth:"fullWidth-st3K2nJs0m",input:"input-p_cer6TWTD",error:"error-hmG_63awQx","input-sm":"input-sm-BVWi2Y3qKS",inputSm:"input-sm-BVWi2Y3qKS","input-md":"input-md-jMrAI0VG70",inputMd:"input-md-jMrAI0VG70","input-lg":"input-lg-usDqg2n4Py",inputLg:"input-lg-usDqg2n4Py"};let u=n.R(function TextInputRender({ref:e,size:t="md",fullWidth:r=!1,disabled:n=!1,className:u,style:c,"aria-label":m,"aria-labelledby":p,"aria-invalid":f,...b}){let h=i.T("TextInput",e,{id:b.id,ariaLabel:m,ariaLabelledby:p}),x=s.A(d.input,d[`input-${t}`],o.J(f)&&d.error,u);return(0,a.jsx)("div",{className:s.A(d.wrapper,r?d.fullWidth:""),children:(0,a.jsx)(l.a,{ref:h,...b,style:c,disabled:n,className:x,"aria-label":m,"aria-labelledby":p,"aria-invalid":f})})});u.__docgenInfo={description:`Styled single-line text input — wraps \`BaseInput\` and adds size variants
and invalid styling derived from \`aria-invalid\`. FormField composes the field's
title and feedback.

Development builds check committed ARIA and native-label content for a usable
name. This advisory check does not compute the complete accessible name.`,methods:[],displayName:"TextInput",props:{size:{defaultValue:{value:"'md'",computed:!1},required:!1},fullWidth:{defaultValue:{value:"false",computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1}}}},"./src/landmarks/Form/Form.tsx"(e,t,r){r.d(t,{l:()=>i});var a=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=r("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),n=r("../ui-base/src/base/BaseLandmarks/BaseLandmarks.tsx");let i=r("../ui-base/src/utilities/forwardRef/index.ts").R(function FormRender({ref:e,variant:t="default",className:r,...i}){let o=s.A("form-XsukJBMdQo","card"===t?"formCard-cWMCqD8GSB":"",r);return(0,a.jsx)(n.I,{ref:e,className:o,...i})});i.__docgenInfo={description:`Styled form landmark for significant forms.

Renders a \`<form>\` element with flex layout. Add an accessible name via
\`label\` or \`labelledBy\` to create a form landmark for navigation.
Customize via CSS custom properties:
- \`--landmark-form-gap\`
- \`--landmark-form-padding\`
- \`--landmark-form-max-width\`
- \`--landmark-form-card-*\` (card variant, including \`--landmark-form-card-color\`)

@example
<Form labelledBy="form-title" onSubmit={handleSubmit}>
  <h2 id="form-title">Contact Us</h2>
  <label htmlFor="contact-name">Name</label>
  <TextInput id="contact-name" name="name" required />
  <label htmlFor="contact-email">Email</label>
  <TextInput id="contact-email" name="email" type="email" required />
  <label htmlFor="contact-message">Message</label>
  <Textarea id="contact-message" name="message" required />
  <Button type="submit">Send</Button>
</Form>`,methods:[],displayName:"Form",props:{label:{required:!1,tsType:{name:"string"},description:`Accessible label for the landmark (aria-label).
Use when no visible heading exists for the landmark.
Do NOT include the landmark role in the label (screen readers announce it).`},labelledBy:{required:!1,tsType:{name:"string"},description:"ID of element providing the accessible name (aria-labelledby).\nPreferred over `label` when a visible heading exists.\nCan reference multiple IDs separated by spaces for compound labels."},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the root element."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles."},children:{required:!1,tsType:{name:"ReactNode"},description:"Child content."},action:{required:!1,tsType:{name:"string"},description:"Form action URL."},method:{required:!1,tsType:{name:"union",raw:"'get' | 'post'",elements:[{name:"literal",value:"'get'"},{name:"literal",value:"'post'"}]},description:"Form method."},encType:{required:!1,tsType:{name:"union",raw:"'application/x-www-form-urlencoded' | 'multipart/form-data' | 'text/plain'",elements:[{name:"literal",value:"'application/x-www-form-urlencoded'"},{name:"literal",value:"'multipart/form-data'"},{name:"literal",value:"'text/plain'"}]},description:"Form encoding type."},noValidate:{required:!1,tsType:{name:"boolean"},description:"Disable browser validation."},autoComplete:{required:!1,tsType:{name:"union",raw:"'on' | 'off'",elements:[{name:"literal",value:"'on'"},{name:"literal",value:"'off'"}]},description:"Autocomplete behavior."},id:{required:!1,tsType:{name:"string"},description:"HTML `id` attribute."},name:{required:!1,tsType:{name:"string"},description:"HTML `name` attribute for the form."},variant:{required:!1,tsType:{name:"union",raw:"'default' | 'card'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'card'"}]},description:"Variant style.\n- `'default'` — vertical flex layout with gap\n- `'card'` — padded card with border and shadow\n@default 'default'",defaultValue:{value:"'default'",computed:!1}},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLFormElement"}],raw:"Ref<HTMLFormElement>"},description:""}},composes:["Omit"]}}}]);