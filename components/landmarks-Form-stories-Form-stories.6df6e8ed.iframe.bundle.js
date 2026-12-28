"use strict";(globalThis.rspackChunkui_components||=[]).push([[4],{"./src/landmarks/Form/stories/Form.stories.tsx"(e,r,t){t.r(r);var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),a=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=t("./src/components/FlexLayout/FlexLayout.tsx"),n=t("./src/components/GridLayout/GridLayout.tsx"),o=t("./stories/support/Examples.tsx"),l=t("./src/components/Button/Button.tsx"),d=t("./src/components/FormField/FormField.tsx"),m=t("./src/components/Label/Label.tsx"),u=t("./src/components/PasswordInput/PasswordInput.tsx"),c=t("./src/components/Textarea/Textarea.tsx"),p=t("./src/components/TextInput/TextInput.tsx"),x=t("./src/landmarks/Form/Form.tsx");r.default={title:"Landmarks/Form",component:x.l,tags:["autodocs"],parameters:{docs:{description:{component:"The Form landmark represents a form that provides input functionality. When given an accessible name (label or labelledBy), it becomes a navigable landmark."}}},argTypes:{variant:{control:"radio",options:["default","card"],description:"Visual variant",table:{defaultValue:{summary:"default"}}},label:{control:"text",description:"Accessible name for the form (via aria-label)"},labelledBy:{control:"text",description:"ID of element providing accessible name (via aria-labelledby)"}}};let b={name:"Plain and card forms",parameters:{controls:{disable:!0}},render:()=>(0,s.jsxs)(o.J,{children:[(0,s.jsx)(o.R,{title:"Plain form",children:(0,s.jsx)(WorkspaceNameForm,{variant:"default",initialName:"Shipping desk"})}),(0,s.jsx)(o.R,{title:"Card form",children:(0,s.jsx)(WorkspaceNameForm,{variant:"card",initialName:"Inventory team"})})]})};function WorkspaceNameForm({variant:e,initialName:r}){let t=(0,a.useId)(),[i,o]=(0,a.useState)("");return(0,s.jsxs)(x.l,{label:`${r} preferences`,variant:e,onSubmit:e=>{e.preventDefault();let r=new FormData(e.currentTarget).get("workspace");"string"==typeof r&&o(r)},children:[(0,s.jsxs)(n.J,{gap:"3xs",children:[(0,s.jsx)(m.J,{htmlFor:t,required:!0,children:"Workspace name"}),(0,s.jsx)(p.k,{id:t,name:"workspace",defaultValue:r,required:!0,fullWidth:!0})]}),(0,s.jsx)(l.$,{type:"submit",children:"Save name"}),(0,s.jsx)("output",{children:i&&`Saved as ${i}`})]})}function SubmissionForm({message:e,children:r,...t}){let[i,n]=(0,a.useState)(!1);return(0,s.jsxs)(x.l,{...t,onInput:()=>n(!1),onInvalid:()=>n(!1),onSubmit:e=>{e.preventDefault(),n(!0)},children:[r,(0,s.jsx)("output",{children:i&&e})]})}function EmailField({placeholder:e}){return(0,s.jsx)(d.z,{title:()=>"Email",required:!0,control:({controlProps:r})=>(0,s.jsx)(p.k,{...r,type:"email",name:"email",placeholder:e,required:!0,fullWidth:!0})})}function PasswordField({autoComplete:e}){return(0,s.jsx)(d.z,{title:()=>"Password",required:!0,control:({controlProps:r})=>(0,s.jsx)(u.y,{...r,name:"password",autoComplete:e,required:!0,fullWidth:!0})})}let h={args:{label:"Contact form"},render:e=>(0,s.jsxs)(SubmissionForm,{...e,message:"Contact form submitted.",style:{maxWidth:300},children:[(0,s.jsx)(d.z,{title:()=>"Name",control:({controlProps:e})=>(0,s.jsx)(p.k,{...e,name:"name",fullWidth:!0})}),(0,s.jsx)(EmailField,{}),(0,s.jsx)(d.z,{title:()=>"Message",control:({controlProps:e})=>(0,s.jsx)(c.T,{...e,name:"message",rows:4,fullWidth:!0})}),(0,s.jsx)(l.$,{type:"submit",children:"Submit"})]})},g={args:{label:"Sign in",variant:"card"},render:e=>(0,s.jsx)("div",{style:{padding:"24px",background:"var(--ui-color-background)",color:"var(--ui-color-text-primary)"},children:(0,s.jsxs)(SubmissionForm,{...e,message:"Sign-in form submitted.",style:{maxWidth:400},children:[(0,s.jsx)("h2",{style:{margin:0},children:"Sign In"}),(0,s.jsx)(EmailField,{}),(0,s.jsx)(PasswordField,{autoComplete:"current-password"}),(0,s.jsx)(l.$,{type:"submit",children:"Sign In"})]})})},f={name:"With Heading (labelledBy)",args:{labelledBy:"registration-heading"},render:e=>(0,s.jsxs)(SubmissionForm,{...e,message:"Registration form submitted.",style:{maxWidth:300},children:[(0,s.jsx)("h2",{id:e.labelledBy,style:{margin:0},children:"Create Account"}),(0,s.jsx)(d.z,{title:()=>"Full Name",control:({controlProps:e})=>(0,s.jsx)(p.k,{...e,name:"name",fullWidth:!0})}),(0,s.jsx)(EmailField,{}),(0,s.jsx)(PasswordField,{autoComplete:"new-password"}),(0,s.jsx)(l.$,{type:"submit",children:"Create Account"})]})},j={name:"Inline Subscribe Form",args:{label:"Newsletter signup"},render:e=>(0,s.jsx)(SubmissionForm,{...e,message:"Subscription form submitted.",style:{"--landmark-form-gap":"8px"},children:(0,s.jsxs)(i.A,{align:"end",gap:"xs",wrap:!0,children:[(0,s.jsx)("div",{style:{flex:"1 1 12rem",minWidth:0},children:(0,s.jsx)(EmailField,{placeholder:"you@example.com"})}),(0,s.jsx)(l.$,{type:"submit",children:"Subscribe"})]})})};function ArticleEditor(){let e=(0,a.useId)(),r=(0,a.useId)(),[t,n]=(0,a.useState)("");return(0,s.jsxs)("div",{style:{display:"grid",gap:12,maxWidth:"30rem"},children:[(0,s.jsxs)(x.l,{id:e,labelledBy:r,variant:"card",onSubmit:e=>{e.preventDefault();let{submitter:r}=e.nativeEvent,t=new FormData(e.currentTarget,r),s=t.get("title"),a="string"==typeof s&&s?s:"Untitled article";n("publish"===t.get("intent")?`Published “${a}”`:`Draft saved for “${a}”`)},onReset:()=>n(""),children:[(0,s.jsx)("h2",{id:r,style:{margin:0},children:"Article editor"}),(0,s.jsx)(d.z,{title:()=>"Article title",required:!0,helper:()=>"Save a draft at any time. Publishing requires a title.",control:({controlProps:e})=>(0,s.jsx)(p.k,{...e,name:"title",required:!0,fullWidth:!0})})]}),(0,s.jsxs)(i.A,{align:"center",gap:"xs",wrap:!0,children:[(0,s.jsx)(l.$,{form:e,type:"submit",name:"intent",value:"publish",children:"Publish"}),(0,s.jsx)(l.$,{form:e,type:"submit",name:"intent",value:"draft",color:"secondary",variant:"outline",formNoValidate:!0,children:"Save draft"}),(0,s.jsx)(l.$,{form:e,type:"reset",children:"Reset"})]}),(0,s.jsx)("output",{form:e,"aria-label":"Article submission",children:t})]})}let y={parameters:{controls:{disable:!0}},render:()=>(0,s.jsx)(ArticleEditor,{})};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Plain and card forms',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleGrid>
      <Example title="Plain form">
        <WorkspaceNameForm variant="default" initialName="Shipping desk" />
      </Example>
      <Example title="Card form">
        <WorkspaceNameForm variant="card" initialName="Inventory team" />
      </Example>
    </ExampleGrid>
  ),
}`,...b.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: { label: 'Contact form' },
  render: (args) => (
    <SubmissionForm {...args} message="Contact form submitted." style={{ maxWidth: 300 }}>
      <FormField
        title={() => 'Name'}
        control={({ controlProps }) => <TextInput {...controlProps} name="name" fullWidth />}
      />
      <EmailField />
      <FormField
        title={() => 'Message'}
        control={({ controlProps }) => <Textarea {...controlProps} name="message" rows={4} fullWidth />}
      />
      <Button type="submit">Submit</Button>
    </SubmissionForm>
  ),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: { label: 'Sign in', variant: 'card' },
  render: (args) => (
    <div style={{ padding: '24px', background: 'var(--ui-color-background)', color: 'var(--ui-color-text-primary)' }}>
      <SubmissionForm {...args} message="Sign-in form submitted." style={{ maxWidth: 400 }}>
        <h2 style={{ margin: 0 }}>Sign In</h2>
        <EmailField />
        <PasswordField autoComplete="current-password" />
        <Button type="submit">Sign In</Button>
      </SubmissionForm>
    </div>
  ),
}`,...g.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'With Heading (labelledBy)',
  args: { labelledBy: 'registration-heading' },
  render: (args) => (
    <SubmissionForm {...args} message="Registration form submitted." style={{ maxWidth: 300 }}>
      <h2 id={args.labelledBy} style={{ margin: 0 }}>
        Create Account
      </h2>
      <FormField
        title={() => 'Full Name'}
        control={({ controlProps }) => <TextInput {...controlProps} name="name" fullWidth />}
      />
      <EmailField />
      <PasswordField autoComplete="new-password" />
      <Button type="submit">Create Account</Button>
    </SubmissionForm>
  ),
}`,...f.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Inline Subscribe Form',
  args: { label: 'Newsletter signup' },
  render: (args) => (
    <SubmissionForm {...args} message="Subscription form submitted." style={{ '--landmark-form-gap': '8px' }}>
      <FlexLayout align="end" gap="xs" wrap>
        <div style={{ flex: '1 1 12rem', minWidth: 0 }}>
          <EmailField placeholder="you@example.com" />
        </div>
        <Button type="submit">Subscribe</Button>
      </FlexLayout>
    </SubmissionForm>
  ),
}`,...j.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => <ArticleEditor />,
}`,...y.parameters?.docs?.source}}},t.d(r,{},{CardVariant:g,Default:h,ExternalSubmitters:y,InlineForm:j,Showcase:b,WithHeading:f,__namedExportsOrder:["Showcase","Default","CardVariant","WithHeading","InlineForm","ExternalSubmitters"]})},"../ui-base/src/hooks/useControlledValue/useControlledValue.ts"(e,r,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),a=t("../ui-base/src/internal/react/useCommittedRef.ts");function useControlledValue(e){let{value:r,defaultValue:t}=e,i=(0,s.useRef)(void 0!==r);(0,s.useLayoutEffect)(function warnOnControlledToUncontrolledTransition(){i.current=void 0!==r});let n=a.R(e),[o,l]=(0,s.useState)(()=>t),d=(0,s.useRef)(t);return{value:void 0!==r?r:o,onChange:(0,s.useCallback)(e=>{let r="function"==typeof e?e(void 0!==n.current.value?n.current.value:d.current):e;void 0===n.current.value&&(d.current=r,l(()=>r)),n.current.isDisabled||n.current.onChange?.(r)},[n]),reset:(0,s.useCallback)(e=>{let r=n.current;if(void 0!==r.value)return r.value;let t=e?e(d.current,r.defaultValue):r.defaultValue;return d.current=t,l(()=>t),t},[n])}}t.d(r,{},{j:useControlledValue})},"./src/components/PasswordInput/PasswordInput.tsx"(e,r,t){t.d(r,{y:()=>h});var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),a=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),i=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=t("../ui-base/src/hooks/useControlledValue/useControlledValue.ts"),o=t("../ui-base/src/hooks/useFormField/internal/useAccessibleNameWarning.ts"),l=t("../ui-base/src/hooks/useFormReset/useFormReset.ts"),d=t("../ui-base/src/utilities/forwardRef/index.ts"),m=t("../ui-base/src/utilities/composeRefs/index.ts"),u=t("../ui-base/src/components/BaseButton/BaseButton.tsx"),c=t("../ui-base/src/components/BaseInput/BaseInput.tsx");let p=d.R(function BasePasswordInputRender({ref:e,visible:r,defaultVisible:t=!1,onVisibleChange:d,revealLabel:p,showIcon:x,hideIcon:b,rootClassName:h,revealButtonClassName:g,id:f,disabled:j=!1,...y}){let v=(0,i.useId)(),F=f??v,S=o.T("BasePasswordInput",e,{id:F,ariaLabel:y["aria-label"],ariaLabelledby:y["aria-labelledby"]}),{value:w,onChange:k,reset:I}=n.j({value:r,defaultValue:t,onChange:d,isDisabled:j}),{formResetRef:W,settlePendingFormResets:C}=l.F({getForm:()=>S.current?.form,getControls:()=>[{input:S.current}],onReset:()=>I()}),B=m.s(S,W),E=p?.trim()||"Show password",P=w?b:x;return(0,s.jsxs)("div",{className:a.A("root-i767KXzWQl",h),dir:y.dir,children:[(0,s.jsx)(c.a,{autoCapitalize:"none",autoCorrect:"off",spellCheck:!1,...y,ref:B,id:F,type:w?"text":"password",disabled:j}),(0,s.jsx)(u.S,{type:"button",form:y.form,disabled:j,"aria-disabled":y["aria-disabled"],"aria-label":E,"aria-controls":F,"aria-pressed":w,className:a.A("reveal-y_l5rZGkBK",g),onPointerDown:e=>{0===e.button&&S.current?.matches(":focus")&&e.preventDefault()},onPress:()=>{C(),k(e=>!e)},children:P?(0,s.jsx)("span",{"aria-hidden":"true",children:P()}):E})]})});var x=t("../ui-base/src/internal/forms/ariaInvalid.ts"),b={root:"root-pKOEFMjAjq",fullWidth:"fullWidth-ZG9ccGX4Gk",input:"input-_UvwbVc2jk",error:"error-uTt4QiU9aQ",reveal:"reveal-mEItu1zV_8",sm:"sm-UJJFURbrZJ",md:"md-zKaxMhT48u",lg:"lg-MQym7azTom"};function Eye({crossed:e=!1}){return(0,s.jsxs)("svg",{viewBox:"0 0 24 24",width:"1em",height:"1em",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,s.jsx)("path",{d:"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"}),(0,s.jsx)("circle",{cx:"12",cy:"12",r:"3"}),e&&(0,s.jsx)("path",{d:"M3 3l18 18"})]})}let h=d.R(function PasswordInputRender({ref:e,size:r="md",fullWidth:t=!1,className:i,showIcon:n=()=>(0,s.jsx)(Eye,{}),hideIcon:o=()=>(0,s.jsx)(Eye,{crossed:!0}),...l}){return(0,s.jsx)(p,{...l,ref:e,rootClassName:a.A(b.root,b[r],t&&b.fullWidth,x.J(l["aria-invalid"])&&b.error),className:a.A(b.input,i),revealButtonClassName:b.reveal,showIcon:n,hideIcon:o})})},"./src/components/TextInput/TextInput.tsx"(e,r,t){t.d(r,{k:()=>m});var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),a=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),i=t("../ui-base/src/utilities/forwardRef/index.ts"),n=t("../ui-base/src/hooks/useFormField/internal/useAccessibleNameWarning.ts"),o=t("../ui-base/src/internal/forms/ariaInvalid.ts"),l=t("../ui-base/src/components/BaseInput/BaseInput.tsx"),d={wrapper:"wrapper-cAGcRyLfjg",fullWidth:"fullWidth-st3K2nJs0m","size-sm":"size-sm-bhgkihUcvg",sizeSm:"size-sm-bhgkihUcvg","size-md":"size-md-unE_dkRw_D",sizeMd:"size-md-unE_dkRw_D","size-lg":"size-lg-M7OJ_s4xnP",sizeLg:"size-lg-M7OJ_s4xnP",input:"input-p_cer6TWTD",error:"error-hmG_63awQx","input-sm":"input-sm-BVWi2Y3qKS",inputSm:"input-sm-BVWi2Y3qKS","input-md":"input-md-jMrAI0VG70",inputMd:"input-md-jMrAI0VG70","input-lg":"input-lg-usDqg2n4Py",inputLg:"input-lg-usDqg2n4Py"};let m=i.R(function TextInputRender({ref:e,size:r="md",fullWidth:t=!1,disabled:i=!1,className:m,style:u,"aria-label":c,"aria-labelledby":p,"aria-invalid":x,...b}){let h=n.T("TextInput",e,{id:b.id,ariaLabel:c,ariaLabelledby:p}),g=a.A(d.input,d[`input-${r}`],o.J(x)&&d.error,m);return(0,s.jsx)("div",{className:a.A(d.wrapper,d[`size-${r}`],t&&d.fullWidth),children:(0,s.jsx)(l.a,{ref:h,...b,style:u,disabled:i,className:g,"aria-label":c,"aria-labelledby":p,"aria-invalid":x})})})}}]);