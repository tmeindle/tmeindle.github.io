"use strict";(globalThis.rspackChunkui_components||=[]).push([[1],{"./src/components/TextInput/TextInput.stories.tsx"(e,a,r){r.r(a);var t=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=r("./.storybook/Examples.tsx"),l=r("./src/components/FormField/FormField.tsx"),i=r("./src/components/TextInput/TextInput.tsx");a.default={title:"Components/TextInput",component:i.k,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"],description:"Size of the input",table:{defaultValue:{summary:"md"}}},type:{control:"select",options:["text","email","tel","url","search","password","number"],description:"Native input type",table:{defaultValue:{summary:"text"}}},disabled:{control:"boolean",description:"Disables the input",table:{defaultValue:{summary:"false"}}},required:{control:"boolean",description:"Marks the field as required",table:{defaultValue:{summary:"false"}}},readOnly:{control:"boolean",description:"Makes the field read-only",table:{defaultValue:{summary:"false"}}},fullWidth:{control:"boolean",description:"Stretches input to fill its container",table:{defaultValue:{summary:"false"}}},"aria-invalid":{control:"boolean"},placeholder:{control:"text",description:"Placeholder text"}},args:{"aria-label":"Label",id:"text-input-demo",placeholder:"Placeholder"}};let o={name:"States and sizes",parameters:{controls:{disable:!0}},render:()=>(0,t.jsx)(s.U,{label:"Email field comparison",rowHeading:"State",rows:["editable","invalid","read-only","disabled"],columns:s.L,cell:(e,a)=>(0,t.jsx)(i.k,{size:a,type:"email","aria-label":"Email address","aria-invalid":"invalid"===e,disabled:"disabled"===e,readOnly:"read-only"===e,defaultValue:"invalid"===e?"avery@":"avery@example.com"})})},n={args:{"aria-label":"Full name",placeholder:"Jane Doe"}},d={name:"Input-local typography tokens",args:{"aria-label":"Monospace value",placeholder:"Component typography tokens",style:{"--ui-text-input-font-family":"ui-monospace, SFMono-Regular, Menlo, monospace","--ui-text-input-font-weight":"600"}}},u={name:"With helper text",render:()=>(0,t.jsx)(l.z,{title:()=>"Username",helper:()=>"Only letters, numbers, and underscores.",control:({controlProps:e})=>(0,t.jsx)(i.k,{...e,placeholder:"jane_doe"})})},c={name:"With error message",render:()=>(0,t.jsx)(l.z,{title:()=>"Email",status:()=>"Please enter a valid email address.",statusTone:"error","aria-invalid":!0,control:({controlProps:e})=>(0,t.jsx)(i.k,{...e,defaultValue:"not-an-email",type:"email"})})},p={name:"Error (styling only)",render:()=>(0,t.jsx)(l.z,{title:()=>"Password","aria-invalid":!0,control:({controlProps:e})=>(0,t.jsx)(i.k,{...e,type:"password"})})},m={args:{"aria-label":"Locked field",disabled:!0,defaultValue:"Cannot change this"}},h={args:{"aria-label":"Account ID",readOnly:!0,defaultValue:"USR-00421"}},g={args:{"aria-label":"Email address",required:!0,type:"email",placeholder:"you@example.com"}},b={args:{"aria-label":"Display name",defaultValue:"Jane Doe",placeholder:"Type your name…"}},f={args:{size:"sm","aria-label":"Small",placeholder:"Small input"}},y={args:{size:"md","aria-label":"Medium",placeholder:"Medium input"}},v={args:{size:"lg","aria-label":"Large",placeholder:"Large input"}},x={name:"All sizes",render:()=>(0,t.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"1rem",width:"280px"},children:[(0,t.jsx)(i.k,{size:"sm","aria-label":"Small",placeholder:"sm",id:"sizes-sm"}),(0,t.jsx)(i.k,{size:"md","aria-label":"Medium",placeholder:"md",id:"sizes-md"}),(0,t.jsx)(i.k,{size:"lg","aria-label":"Large",placeholder:"lg",id:"sizes-lg"})]})},k={name:"Full width",args:{"aria-label":"Full-width input",fullWidth:!0,placeholder:"Fills its container"}},T={name:"Type: email",args:{type:"email","aria-label":"Email address",placeholder:"you@example.com"}},w={name:"Type: password",args:{type:"password","aria-label":"Password",placeholder:"••••••••"}},F={name:"Type: number",args:{type:"number","aria-label":"Quantity",min:0,max:99,step:1,defaultValue:1}},LightAndDark=()=>(0,t.jsxs)("div",{style:{display:"flex",gap:"2rem",flexWrap:"wrap"},children:[(0,t.jsxs)("div",{"data-theme":"light",style:{padding:"2rem",background:"#ffffff",color:"#111827",borderRadius:"8px",display:"flex",flexDirection:"column",gap:"1rem",minWidth:"260px"},children:[(0,t.jsx)("span",{style:{fontWeight:600,marginBottom:"0.5rem"},children:"Light"}),(0,t.jsx)(i.k,{"aria-label":"Default",placeholder:"Placeholder",id:"ld-light-1"}),(0,t.jsx)(i.k,{"aria-label":"With helper",id:"ld-light-2",placeholder:"Focus me"}),(0,t.jsx)(i.k,{"aria-label":"Error","aria-invalid":!0,id:"ld-light-3"}),(0,t.jsx)(i.k,{"aria-label":"Disabled",disabled:!0,defaultValue:"Cannot edit",id:"ld-light-4"}),(0,t.jsx)(i.k,{"aria-label":"Read-only",readOnly:!0,defaultValue:"Read only",id:"ld-light-5"})]}),(0,t.jsxs)("div",{"data-theme":"dark",style:{padding:"2rem",background:"#111827",color:"#f9fafb",borderRadius:"8px",display:"flex",flexDirection:"column",gap:"1rem",minWidth:"260px"},children:[(0,t.jsx)("span",{style:{fontWeight:600,marginBottom:"0.5rem"},children:"Dark"}),(0,t.jsx)(i.k,{"aria-label":"Default",placeholder:"Placeholder",id:"ld-dark-1"}),(0,t.jsx)(i.k,{"aria-label":"With helper",id:"ld-dark-2",placeholder:"Focus me"}),(0,t.jsx)(i.k,{"aria-label":"Error","aria-invalid":!0,id:"ld-dark-3"}),(0,t.jsx)(i.k,{"aria-label":"Disabled",disabled:!0,defaultValue:"Cannot edit",id:"ld-dark-4"}),(0,t.jsx)(i.k,{"aria-label":"Read-only",readOnly:!0,defaultValue:"Read only",id:"ld-dark-5"})]})]});LightAndDark.storyName="Light & Dark";let S={args:n.args,globals:{theme:"light"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]},R={args:n.args,globals:{theme:"dark"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'States and sizes',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleMatrix label="Email field comparison" rowHeading="State" rows={['editable', 'invalid', 'read-only', 'disabled'] as const} columns={sizes} cell={(state, size) => <TextInput size={size} type="email" aria-label="Email address" aria-invalid={state === 'invalid'} disabled={state === 'disabled'} readOnly={state === 'read-only'} defaultValue={state === 'invalid' ? 'avery@' : 'avery@example.com'} />} />
}`,...o.parameters?.docs?.source}}},n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Full name',
    placeholder: 'Jane Doe'
  }
}`,...n.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Input-local typography tokens',
  args: {
    'aria-label': 'Monospace value',
    placeholder: 'Component typography tokens',
    style: {
      '--ui-text-input-font-family': 'ui-monospace, SFMono-Regular, Menlo, monospace',
      '--ui-text-input-font-weight': '600'
    }
  }
}`,...d.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'With helper text',
  render: () => <FormField title={() => 'Username'} helper={() => 'Only letters, numbers, and underscores.'} control={({
    controlProps
  }) => <TextInput {...controlProps} placeholder="jane_doe" />} />
}`,...u.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'With error message',
  render: () => <FormField title={() => 'Email'} status={() => 'Please enter a valid email address.'} statusTone="error" aria-invalid control={({
    controlProps
  }) => <TextInput {...controlProps} defaultValue="not-an-email" type="email" />} />
}`,...c.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Error (styling only)',
  render: () => <FormField title={() => 'Password'} aria-invalid control={({
    controlProps
  }) => <TextInput {...controlProps} type="password" />} />
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Locked field',
    disabled: true,
    defaultValue: 'Cannot change this'
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Account ID',
    readOnly: true,
    defaultValue: 'USR-00421'
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Email address',
    required: true,
    type: 'email',
    placeholder: 'you@example.com'
  }
}`,...g.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Display name',
    defaultValue: 'Jane Doe',
    placeholder: 'Type your name…'
  }
}`,...b.parameters?.docs?.source},description:{story:"Uncontrolled — no `value` or `onChange` props.\r\n`defaultValue` sets the initial value; the browser owns subsequent updates.",...b.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    'aria-label': 'Small',
    placeholder: 'Small input'
  }
}`,...f.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'md',
    'aria-label': 'Medium',
    placeholder: 'Medium input'
  }
}`,...y.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    'aria-label': 'Large',
    placeholder: 'Large input'
  }
}`,...v.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'All sizes',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    width: '280px'
  }}>\r
      <TextInput size="sm" aria-label="Small" placeholder="sm" id="sizes-sm" />\r
      <TextInput size="md" aria-label="Medium" placeholder="md" id="sizes-md" />\r
      <TextInput size="lg" aria-label="Large" placeholder="lg" id="sizes-lg" />\r
    </div>
}`,...x.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Full width',
  args: {
    'aria-label': 'Full-width input',
    fullWidth: true,
    placeholder: 'Fills its container'
  }
}`,...k.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Type: email',
  args: {
    type: 'email',
    'aria-label': 'Email address',
    placeholder: 'you@example.com'
  }
}`,...T.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Type: password',
  args: {
    type: 'password',
    'aria-label': 'Password',
    placeholder: '••••••••'
  }
}`,...w.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Type: number',
  args: {
    type: 'number',
    'aria-label': 'Quantity',
    min: 0,
    max: 99,
    step: 1,
    defaultValue: 1
  }
}`,...F.parameters?.docs?.source}}},LightAndDark.parameters={...LightAndDark.parameters,docs:{...LightAndDark.parameters?.docs,source:{originalSource:`() => <div style={{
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
      <TextInput aria-label="Default" placeholder="Placeholder" id="ld-light-1" />\r
      <TextInput aria-label="With helper" id="ld-light-2" placeholder="Focus me" />\r
      <TextInput aria-label="Error" aria-invalid id="ld-light-3" />\r
      <TextInput aria-label="Disabled" disabled defaultValue="Cannot edit" id="ld-light-4" />\r
      <TextInput aria-label="Read-only" readOnly defaultValue="Read only" id="ld-light-5" />\r
    </div>\r
\r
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
      <TextInput aria-label="Default" placeholder="Placeholder" id="ld-dark-1" />\r
      <TextInput aria-label="With helper" id="ld-dark-2" placeholder="Focus me" />\r
      <TextInput aria-label="Error" aria-invalid id="ld-dark-3" />\r
      <TextInput aria-label="Disabled" disabled defaultValue="Cannot edit" id="ld-dark-4" />\r
      <TextInput aria-label="Read-only" readOnly defaultValue="Read only" id="ld-dark-5" />\r
    </div>\r
  </div>`,...LightAndDark.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source}}},r.d(a,{},{AllSizes:x,DarkMode:R,Default:n,Disabled:m,EmailType:T,ErrorStylingOnly:p,FullWidth:k,InputLocalTypography:d,Large:v,LightAndDark:LightAndDark,LightMode:S,Medium:y,NumberType:F,PasswordType:w,ReadOnly:h,Required:g,Showcase:o,Small:f,Uncontrolled:b,WithError:c,WithHelperText:u,__namedExportsOrder:["Showcase","Default","InputLocalTypography","WithHelperText","WithError","ErrorStylingOnly","Disabled","ReadOnly","Required","Uncontrolled","Small","Medium","Large","AllSizes","FullWidth","EmailType","PasswordType","NumberType","LightAndDark","LightMode","DarkMode"]})},"../ui-base/src/base/BaseInput/BaseInput.tsx"(e,a,r){r.d(a,{a:()=>g});var t=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),l=r("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),i=r("../ui-base/src/utilities/forwardRef/index.ts"),o=r("../ui-base/src/utilities/composeRefs/index.ts"),n=r("../ui-base/src/hooks/useFocus/useFocus.ts"),d=r("../ui-base/src/hooks/useFocusVisible/useFocusVisible.ts"),u=r("../ui-base/src/hooks/useHover/useHover.ts"),c=r("../ui-base/src/hooks/useFormReset/isNativeResetDispatching.ts"),p=r("../ui-base/src/utilities/mergeProps/index.ts"),m=r("../ui-base/src/hooks/nativeDomAccess.ts"),h=r("../ui-base/src/utilities/composedTree.ts");function useNumberInputReset(e,a,r,t){let l=(0,s.useRef)({type:a,value:r,defaultValue:t}),i=(0,s.useRef)(new WeakMap),o=(0,s.useRef)(null),n=(0,s.useCallback)(a=>{let r=o.current?.input,{current:t}=l;if(!r||!e.current&&!r.isConnected||"number"!==t.type||!r.form||a.target!==r.form)return;let s=t.value??t.defaultValue;if(void 0===s||r.defaultValue===String(s))return;let i=r.value;r.defaultValue=String(s),r.value!==i&&(r.value=i)},[e]);(0,s.useInsertionEffect)(function publishCommittedNumberResetOptions(){l.current={type:a,value:r,defaultValue:t}});let d=(0,s.useCallback)(function bindNumberReset(e){if(!e)return;let a=h._(e),{form:r}=e;if(o.current?.input===e&&o.current.root===a&&o.current.form===r||(o.current?.dispose(),o.current=null,!a))return;let t=m.j(a),onReset=a=>{let{target:r}=a;if(!c.d(a)||!h.z(r,"form"))return;let t=i.current.get(r);t?.event!==a&&(t={event:a,matched:!1},i.current.set(r,t)),t.matched||r!==e.form||(t.matched=!0,bindNumberReset(e),n(a))},onFormReset=e=>onReset(e);t.addEventListener.call(a,"reset",onReset,!0),t.addEventListener.call(a,"reset",onReset),r&&r!==a&&t.addEventListener.call(r,"reset",onFormReset,!0),o.current={input:e,root:a,form:r,dispose:()=>{t.removeEventListener.call(a,"reset",onReset,!0),t.removeEventListener.call(a,"reset",onReset),r&&r!==a&&t.removeEventListener.call(r,"reset",onFormReset,!0)}}},[n]);return(0,s.useLayoutEffect)(function reconcileCommittedNumberResetBinding(){d(e.current);let a=e.current?.form,r=a&&i.current.get(a);r&&c.d(r.event)&&(r.matched=!0,n(r.event))}),(0,s.useEffect)(function disposeNumberResetBinding(){return()=>{o.current?.dispose(),o.current=null,i.current=new WeakMap}},[]),d}let g=i.R(function BaseInputRender({ref:e,type:a="text",disabled:r=!1,required:i=!1,readOnly:c=!1,className:h,style:g,onChange:b,onInput:f,onClick:y,onKeyDown:v,onFocus:x,onBlur:k,onHoverStart:T,onHoverEnd:w,onHoverChange:F,onFocusChange:S,onFocusVisibleChange:R,id:D,name:E,value:I,defaultValue:j,placeholder:V,autoComplete:L,autoFocus:C,minLength:W,maxLength:z,pattern:A,min:O,max:N,step:P,form:q,tabIndex:M,"aria-label":_,"aria-labelledby":H,"aria-describedby":B,"aria-disabled":U,"aria-required":J,"aria-readonly":G,"aria-invalid":K,"aria-autocomplete":Q,...Y}){let Z=(0,s.useRef)(null),$=(0,s.useRef)(C),X=(0,s.useRef)(null),ee=(0,s.useCallback)(e=>{e&&$.current&&(X.current=m.E(e))},[]),ea=useNumberInputReset(Z,a,I,j),{hoverProps:er,isHovered:et}=u.M({isDisabled:r,onHoverStart:T,onHoverEnd:w,onHoverChange:F}),{focusProps:es}=n.i({isDisabled:r,onFocusChange:S}),{isFocusVisible:el,isFocused:ei,focusVisibleProps:eo,focusVisibleRef:en}=d.Y({isDisabled:r,onFocusVisibleChange:R}),ed=o.s(Z,ea,en),eu=o.s(ed,ee,e);(0,s.useLayoutEffect)(function focusAutofocusedInputAfterRefAttachment(){if(!$.current)return;$.current=!1;let e=Z.current;!e||m.l(X.current,m.E(e))||e.focus()},[]);let ec={};x&&(ec.onFocus=x),k&&(ec.onBlur=k);let ep=p.v(Y,er,es,eo,ec),em=void 0===I?{}:{value:I};return(0,t.jsx)("input",{ref:eu,type:a,disabled:r,required:i,readOnly:c,"aria-disabled":r?void 0:U,"aria-required":i?void 0:J,"aria-readonly":c?void 0:G,"aria-invalid":K,"aria-autocomplete":Q,className:l.A("reset-BSeyE19PgW",h),...ep,style:g,onChange:b,onInput:f,onClick:y,onKeyDown:v,"data-hovered":et||void 0,"data-focused":ei||void 0,"data-focus-visible":el||void 0,"data-disabled":r||void 0,id:D,name:E,...em,defaultValue:j,placeholder:V,autoComplete:L,minLength:W,maxLength:z,pattern:A,min:O,max:N,step:P,form:q,tabIndex:M,"aria-label":_,"aria-labelledby":H,"aria-describedby":B})});g.__docgenInfo={description:`Unstyled accessible input primitive for text-like input types.

Owns all ARIA responsibilities for single-line text inputs:
https://www.w3.org/TR/accname-1.1/

- Native \`<input>\` element — keyboard, focus, and autofill work automatically.
- Supports controlled and uncontrolled usage via \`value\` / \`defaultValue\`.
- Forwards explicit ARIA states only when the corresponding native state is inactive.
- Ships with a CSS reset so styled layers (TextInput, SearchInput, etc.)
  always start from a blank slate.`,methods:[],displayName:"BaseInput",props:{type:{required:!1,tsType:{name:"union",raw:"'text' | 'email' | 'tel' | 'url' | 'search' | 'password' | 'number'",elements:[{name:"literal",value:"'text'"},{name:"literal",value:"'email'"},{name:"literal",value:"'tel'"},{name:"literal",value:"'url'"},{name:"literal",value:"'search'"},{name:"literal",value:"'password'"},{name:"literal",value:"'number'"}]},description:`Native input type — constrained to text-like types.
@default 'text'`,defaultValue:{value:"'text'",computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:"Disables the native input and suppresses any explicit `aria-disabled`.",defaultValue:{value:"false",computed:!1}},required:{required:!1,tsType:{name:"boolean"},description:"Applies the native required constraint and suppresses any explicit `aria-required`.",defaultValue:{value:"false",computed:!1}},readOnly:{required:!1,tsType:{name:"boolean"},description:"Prevents editing while retaining focusability and suppresses any explicit `aria-readonly`.",defaultValue:{value:"false",computed:!1}},onHoverStart:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: HoverEvent) => void",signature:{arguments:[{type:{name:"HoverEvent"},name:"e"}],return:{name:"void"}}},description:"Called when a hover interaction starts (filtered on touch devices)."},onHoverEnd:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: HoverEvent) => void",signature:{arguments:[{type:{name:"HoverEvent"},name:"e"}],return:{name:"void"}}},description:"Called when a hover interaction ends."},onHoverChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(isHovering: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"isHovering"}],return:{name:"void"}}},description:"Called when the hover state changes."},onFocusChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(isFocused: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"isFocused"}],return:{name:"void"}}},description:"Called when the focus state changes."},onFocusVisibleChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(isFocusVisible: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"isFocusVisible"}],return:{name:"void"}}},description:"Called when focus-visible state changes (keyboard vs pointer focus)."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLInputElement"}],raw:"Ref<HTMLInputElement>"},description:""}},composes:["Omit"]}},"../ui-base/src/hooks/nativeDomAccess.ts"(e,a,r){var t=r("../ui-base/src/utilities/composedTree.ts");function appendActiveFrameDocument(e,a,r){let s;if(e){try{s=t.T(e,"contentDocument")}catch{return}s&&appendFocusCheckpointForTree(s,a,r)}}function appendFocusCheckpointForTree(e,a,r){let s=t._(e);for(;!r.has(s);){r.add(s);let l=t.n(s),i=9===t.c(s)?s:t.S(e),o=!1;try{o=(i?t.L(i,"hasFocus"):void 0)??!1}catch{}a.push({root:s,activeElement:l,ownerDocumentHasFocus:o}),appendActiveFrameDocument(l,a,r);let n=l;for(;n;){let e=t.i(n);if(!e||r.has(e))break;r.add(e);let s=t.n(e),l=!1;try{l=(i?t.L(i,"hasFocus"):void 0)??!1}catch{}a.push({root:e,activeElement:s,ownerDocumentHasFocus:l}),appendActiveFrameDocument(s,a,r),n=s}let d=t.M(s);if(!d)break;s=t._(d)}}function captureNativeFocusCheckpoint(e){let a=[],r=new Set,s=t.S(e);appendFocusCheckpointForTree(e,a,r),s&&!r.has(s)&&appendFocusCheckpointForTree(s,a,r);let l=s,i=new Set(l?[l]:[]);for(;l;){let e=null;try{let a=t.D(l);e=a?t.Z(a,"frameElement")??null:null}catch{break}if(!e)break;let s=t.S(e);if(!s||i.has(s))break;i.add(s),appendFocusCheckpointForTree(e,a,r),l=s}return a}function didNativeFocusCheckpointChange(e,a){return!e||e.length!==a.length||e.some((e,r)=>e.root!==a[r].root||e.activeElement!==a[r].activeElement||e.ownerDocumentHasFocus!==a[r].ownerDocumentHasFocus)}function getNativeEventTargetPrototype(e){let a=Object.getPrototypeOf(e);for(;a;){if(Object.hasOwn(a,"addEventListener")&&Object.hasOwn(a,"removeEventListener")&&Object.hasOwn(a,"dispatchEvent"))return a;a=Object.getPrototypeOf(a)}return EventTarget.prototype}r.d(a,{},{E:captureNativeFocusCheckpoint,j:getNativeEventTargetPrototype,l:didNativeFocusCheckpointChange})},"../ui-base/src/hooks/useFormReset/isNativeResetDispatching.ts"(e,a,r){function isNativeResetDispatching(e){return e.isTrusted&&e.eventPhase!==Event.NONE}r.d(a,{},{d:isNativeResetDispatching})},"./src/components/TextInput/TextInput.tsx"(e,a,r){r.d(a,{k:()=>u});var t=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=r("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),l=r("../ui-base/src/utilities/forwardRef/index.ts"),i=r("../ui-base/src/hooks/useFormField/useAccessibleNameWarning.ts"),o=r("../ui-base/src/utilities/ariaInvalid.ts"),n=r("../ui-base/src/base/BaseInput/BaseInput.tsx"),d={wrapper:"wrapper-cAGcRyLfjg",fullWidth:"fullWidth-st3K2nJs0m",input:"input-p_cer6TWTD",error:"error-hmG_63awQx","input-sm":"input-sm-BVWi2Y3qKS",inputSm:"input-sm-BVWi2Y3qKS","input-md":"input-md-jMrAI0VG70",inputMd:"input-md-jMrAI0VG70","input-lg":"input-lg-usDqg2n4Py",inputLg:"input-lg-usDqg2n4Py"};let u=l.R(function TextInputRender({ref:e,size:a="md",fullWidth:r=!1,disabled:l=!1,className:u,style:c,"aria-label":p,"aria-labelledby":m,"aria-invalid":h,...g}){let b=i.T("TextInput",e,{id:g.id,ariaLabel:p,ariaLabelledby:m}),f=s.A(d.input,d[`input-${a}`],o.J(h)&&d.error,u);return(0,t.jsx)("div",{className:s.A(d.wrapper,r?d.fullWidth:""),children:(0,t.jsx)(n.a,{ref:b,...g,style:c,disabled:l,className:f,"aria-label":p,"aria-labelledby":m,"aria-invalid":h})})});u.__docgenInfo={description:`Styled single-line text input — wraps \`BaseInput\` and adds size variants
and invalid styling derived from \`aria-invalid\`. FormField composes the field's
title and feedback.

Development builds check committed ARIA and native-label content for a usable
name. This advisory check does not compute the complete accessible name.`,methods:[],displayName:"TextInput",props:{size:{defaultValue:{value:"'md'",computed:!1},required:!1},fullWidth:{defaultValue:{value:"false",computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1}}}}}]);