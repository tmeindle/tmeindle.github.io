"use strict";(globalThis.rspackChunkui_components||=[]).push([["0u"],{"./src/components/FormField/stories/FormField.stories.tsx"(e,r,s){s.r(r),s.d(r,{ControlledMultiSelect:()=>z,Default:()=>v,Disabled:()=>T,MixedFormSubmission:()=>W,MixedNativeFormSubmission:()=>B,NativeRequiredSubmission:()=>R,ReadOnly:()=>E,ReorderedSlots:()=>S,Required:()=>k,Showcase:()=>j,UploadWithExternalLabel:()=>I,WithError:()=>y,WithHelperText:()=>F,__namedExportsOrder:()=>D,default:()=>f});var t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),a=s("../ui-base/src/landmarks/BaseLandmarks.tsx"),l=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=s("./src/components/FlexLayout/FlexLayout.tsx"),i=s("./stories/support/Examples.tsx"),n=s("./src/components/FormField/FormField.tsx"),d=s("./src/components/Button/Button.tsx"),c=s("./src/components/Checkbox/Checkbox.tsx"),m=s("./src/components/Label/Label.tsx"),u=s("./src/components/SpinButton/SpinButton.tsx"),p=s("./src/components/TextInput/TextInput.tsx");let x=[{value:"design",label:"Design"},{value:"engineering",label:"Engineering"},{value:"research",label:"Research"}],h=["design","research"];function TopicsField({selected:e,onChange:r,disabled:s,readOnly:a,invalid:o,form:i,firstOptionRef:d}){let u=(0,l.useId)(),p=o&&!s&&!a;return(0,t.jsx)(n.z,{title:()=>"Topics",labelMode:"aria",disabled:s,readOnly:a,"aria-invalid":p||void 0,status:p?()=>"Choose at least one topic.":void 0,statusTone:"error",submission:{form:i,entries:x.filter(({value:r})=>e.includes(r)).map(({value:e})=>({name:"topics",value:e}))},control:({controlProps:s})=>{let{disabled:a,readOnly:l,"aria-invalid":o,...i}=s;return(0,t.jsx)("fieldset",{...i,disabled:a,children:x.map(({value:s,label:n},p)=>(0,t.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:8},children:[(0,t.jsx)(c.S,{id:`${u}-${s}`,ref:0===p?d:void 0,checked:e.includes(s),disabled:a,readOnly:l,"aria-invalid":o,"aria-describedby":o?i["aria-describedby"]:void 0,onChange:t=>{r(t.currentTarget.checked?[...e,s]:e.filter(e=>e!==s))}}),(0,t.jsx)(m.J,{htmlFor:`${u}-${s}`,disabled:a,children:n})]},s))})}})}function MixedFormExample({renderForm:e}){let r=(0,l.useId)(),s=(0,l.useId)(),[a,o]=(0,l.useState)(h),[i,c]=(0,l.useState)(!1),[m,x]=(0,l.useState)("");function onSubmit(e){e.preventDefault();let{submitter:r}=e.nativeEvent;x(JSON.stringify(Array.from(new FormData(e.currentTarget,r))))}function onReset(e){e.defaultPrevented||(o(h),c(!1),x(""))}let g=(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.z,{required:!0,title:()=>"Email address",status:i?()=>"Enter a valid email address.":void 0,statusTone:"error","aria-invalid":i||void 0,control:({controlProps:e})=>(0,t.jsx)(p.k,{...e,name:"email",type:"email",required:!0,defaultValue:"person@example.com",onInvalid:()=>c(!0),onChange:()=>c(!1)})}),(0,t.jsx)(n.z,{title:()=>"Quantity",status:()=>"Quantities greater than ten may ship separately.",statusTone:"warning",control:({controlProps:e})=>(0,t.jsx)(u.h,{...e,name:"quantity",min:1,defaultValue:2})}),(0,t.jsx)(d.$,{type:"submit",name:"intent",value:"save",children:"Save order"}),(0,t.jsx)(d.$,{type:"reset",children:"Reset order"})]});return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("h2",{id:s,children:"Order details"}),(0,t.jsx)(TopicsField,{selected:a,onChange:o,form:r}),e({id:r,labelledBy:s,onSubmit,onReset,children:g}),(0,t.jsx)("output",{"aria-label":"Submitted entries",children:m})]})}var g=s("./src/landmarks/Form/Form.tsx"),b=s("./src/components/FileUpload/FileUpload.tsx"),f={title:"Components/FormField",component:n.z,tags:["autodocs"],decorators:[e=>(0,t.jsx)("div",{style:{padding:"2rem",background:"var(--ui-color-background)",color:"var(--ui-color-text-primary)",maxWidth:"400px"},children:(0,t.jsx)(e,{})})]};let j={name:"Field anatomy and feedback",parameters:{controls:{disable:!0}},render:()=>(0,t.jsxs)(i.J,{children:[(0,t.jsx)(i.R,{title:"Description and helper",children:(0,t.jsx)(n.z,{title:()=>"Billing email",description:()=>"Receives invoices and payment reminders.",helper:()=>"A shared inbox works well for a finance team.",control:({controlProps:e})=>(0,t.jsx)(p.k,{...e,type:"email",defaultValue:"billing@example.com"})})}),(0,t.jsx)(i.R,{title:"Invalid entry",children:(0,t.jsx)(n.z,{title:()=>"Billing email",required:!0,"aria-invalid":!0,status:()=>"Include the domain, such as example.com.",statusTone:"error",control:({controlProps:e})=>(0,t.jsx)(p.k,{...e,type:"email",required:!0,defaultValue:"billing@"})})}),(0,t.jsx)(i.R,{title:"Read only",children:(0,t.jsx)(n.z,{title:()=>"Workspace ID",readOnly:!0,control:({controlProps:e})=>(0,t.jsx)(p.k,{...e,defaultValue:"workspace-72"})})})]})},v={args:{title:()=>"Email address",control:({controlProps:e})=>(0,t.jsx)(p.k,{...e,type:"email",fullWidth:!0})}},F={name:"With helper text",args:{...v.args,helper:()=>"Enter an address such as name@example.com."}},y={name:"With error",args:{...F.args,"aria-invalid":!0,status:()=>"Please enter a valid email address.",statusTone:"error"}},S={args:{title:()=>"Billing email",description:()=>"Invoices and payment reminders are sent here.",status:()=>"Everyone with access to a shared mailbox can read its billing messages.",statusTone:"warning","aria-invalid":!1,control:({controlProps:e})=>(0,t.jsx)(p.k,{...e,type:"email",defaultValue:"billing@example.com",fullWidth:!0}),helper:()=>"Use an address your finance team can access.",order:["title","description","status","control","helper"]}},k={args:{required:!0,title:()=>"Full name",control:({controlProps:e})=>(0,t.jsx)(p.k,{...e,name:"fullName",required:!0,fullWidth:!0})}};function RequiredFormExample(){let[e,r]=(0,l.useState)("");return(0,t.jsxs)(g.l,{label:"Name",onSubmit:e=>{e.preventDefault();let s=new FormData(e.currentTarget).get("fullName");r("string"==typeof s?s:"")},children:[(0,t.jsx)(n.z,{required:!0,title:()=>"Full name",control:({controlProps:e})=>(0,t.jsx)(p.k,{...e,name:"fullName",required:!0,fullWidth:!0})}),(0,t.jsx)(d.$,{type:"submit",children:"Submit name"}),(0,t.jsx)("output",{"aria-label":"Submitted name",children:e})]})}let R={parameters:{controls:{disable:!0}},render:()=>(0,t.jsx)(RequiredFormExample,{})},I={args:{required:!0,title:()=>"Resume",control:({controlProps:e})=>(0,t.jsx)(b.e,{...e,name:"resume",required:!0,accept:".pdf",fullWidth:!0}),helper:()=>"Choose a PDF document."}},T={args:{disabled:!0,title:()=>"Username",control:({controlProps:e})=>(0,t.jsx)(p.k,{...e,fullWidth:!0}),helper:()=>"Letters and numbers only."}},E={args:{readOnly:!0,title:()=>"Customer ID",helper:()=>"Include this ID when contacting support.",control:({controlProps:e})=>(0,t.jsx)(p.k,{...e,defaultValue:"CU-10482",fullWidth:!0})}};function ControlledMultiSelectExample(){let e=(0,l.useId)(),r=(0,l.useRef)(null),[s,a]=(0,l.useState)(h),[i,n]=(0,l.useState)(!1),[u,p]=(0,l.useState)(!1),[x,b]=(0,l.useState)(!1),[f,j]=(0,l.useState)(!1),[v,F]=(0,l.useState)(null);return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("h2",{id:e,children:"Topic preferences"}),(0,t.jsxs)(o.A,{align:"center",gap:"xs",children:[(0,t.jsx)(c.S,{id:`${e}-disable`,checked:i,onChange:e=>{n(e.currentTarget.checked),j(!1)}}),(0,t.jsx)(m.J,{htmlFor:`${e}-disable`,children:"Disable topics"})]}),(0,t.jsxs)(o.A,{align:"center",gap:"xs",children:[(0,t.jsx)(c.S,{id:`${e}-lock`,checked:u,onChange:e=>{p(e.currentTarget.checked),j(!1)}}),(0,t.jsx)(m.J,{htmlFor:`${e}-lock`,children:"Lock topics"})]}),(0,t.jsxs)(o.A,{align:"center",gap:"xs",children:[(0,t.jsx)(c.S,{id:`${e}-cancel`,checked:x,onChange:e=>b(e.currentTarget.checked)}),(0,t.jsx)(m.J,{htmlFor:`${e}-cancel`,children:"Cancel native reset"})]}),(0,t.jsxs)(g.l,{labelledBy:e,onReset:e=>{x&&e.preventDefault(),e.defaultPrevented||(a(h),j(!1),F(null))},onSubmit:e=>{e.preventDefault();let s=new FormData(e.currentTarget).getAll("topics").map(String);if(!i&&!u&&0===s.length){F(null),j(!0),r.current?.focus();return}j(!1),F(s.length?s.join(", "):"Saved with no topics.")},children:[(0,t.jsx)(TopicsField,{selected:s,onChange:e=>{a(e),j(!1)},disabled:i,readOnly:u,invalid:f,firstOptionRef:r}),(0,t.jsx)(d.$,{type:"submit",children:"Save topics"}),(0,t.jsx)(d.$,{type:"reset",children:"Reset topics"}),(0,t.jsx)("output",{"aria-label":"Submitted topics",children:v})]})]})}let z={parameters:{controls:{disable:!0}},render:()=>(0,t.jsx)(ControlledMultiSelectExample,{})},W={parameters:{controls:{disable:!0}},render:()=>(0,t.jsx)(MixedFormExample,{renderForm:e=>(0,t.jsx)(g.l,{...e})})},B={parameters:{controls:{disable:!0}},render:()=>(0,t.jsx)(MixedFormExample,{renderForm:e=>(0,t.jsx)(a.I,{...e})})},D=["Showcase","Default","WithHelperText","WithError","ReorderedSlots","Required","NativeRequiredSubmission","UploadWithExternalLabel","Disabled","ReadOnly","ControlledMultiSelect","MixedFormSubmission","MixedNativeFormSubmission"];j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Field anatomy and feedback',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleGrid>
      <Example title="Description and helper">
        <FormField
          title={() => 'Billing email'}
          description={() => 'Receives invoices and payment reminders.'}
          helper={() => 'A shared inbox works well for a finance team.'}
          control={({ controlProps }) => (
            <TextInput {...controlProps} type="email" defaultValue="billing@example.com" />
          )}
        />
      </Example>
      <Example title="Invalid entry">
        <FormField
          title={() => 'Billing email'}
          required
          aria-invalid
          status={() => 'Include the domain, such as example.com.'}
          statusTone="error"
          control={({ controlProps }) => <TextInput {...controlProps} type="email" required defaultValue="billing@" />}
        />
      </Example>
      <Example title="Read only">
        <FormField
          title={() => 'Workspace ID'}
          readOnly
          control={({ controlProps }) => <TextInput {...controlProps} defaultValue="workspace-72" />}
        />
      </Example>
    </ExampleGrid>
  ),
}`,...j.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    title: () => 'Email address',
    control: ({ controlProps }) => <TextInput {...controlProps} type="email" fullWidth />,
  },
}`,...v.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'With helper text',
  args: {
    ...Default.args,
    helper: () => 'Enter an address such as name@example.com.',
  },
}`,...F.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'With error',
  args: {
    ...WithHelperText.args,
    'aria-invalid': true,
    status: () => 'Please enter a valid email address.',
    statusTone: 'error',
  },
}`,...y.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    title: () => 'Billing email',
    description: () => 'Invoices and payment reminders are sent here.',
    status: () => 'Everyone with access to a shared mailbox can read its billing messages.',
    statusTone: 'warning',
    'aria-invalid': false,
    control: ({ controlProps }) => (
      <TextInput {...controlProps} type="email" defaultValue="billing@example.com" fullWidth />
    ),
    helper: () => 'Use an address your finance team can access.',
    order: ['title', 'description', 'status', 'control', 'helper'],
  },
}`,...S.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    required: true,
    title: () => 'Full name',
    control: ({ controlProps }) => <TextInput {...controlProps} name="fullName" required fullWidth />,
  },
}`,...k.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => <RequiredFormExample />,
}`,...R.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    required: true,
    title: () => 'Resume',
    control: ({ controlProps }) => <FileUpload {...controlProps} name="resume" required accept=".pdf" fullWidth />,
    helper: () => 'Choose a PDF document.',
  },
}`,...I.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    title: () => 'Username',
    control: ({ controlProps }) => <TextInput {...controlProps} fullWidth />,
    helper: () => 'Letters and numbers only.',
  },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    readOnly: true,
    title: () => 'Customer ID',
    helper: () => 'Include this ID when contacting support.',
    control: ({ controlProps }) => <TextInput {...controlProps} defaultValue="CU-10482" fullWidth />,
  },
}`,...E.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => <ControlledMultiSelectExample />,
}`,...z.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => <MixedFormExample renderForm={(props) => <Form {...props} />} />,
}`,...W.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => <MixedFormExample renderForm={(props) => <BaseForm {...props} />} />,
}`,...B.parameters?.docs?.source}}}},"./src/components/Label/Label.tsx"(e,r,s){s.d(r,{J:()=>n});var t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),a=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),l=s("../ui-base/src/utilities/forwardRef/index.ts"),o=s("../ui-base/src/components/BaseLabel/BaseLabel.tsx"),i={label:"label-TQerEk4veq","size-sm":"size-sm-WaPKIoLcic",sizeSm:"size-sm-WaPKIoLcic","size-md":"size-md-YWa23V4AXQ",sizeMd:"size-md-YWa23V4AXQ","size-lg":"size-lg-LQQu2O1vIo",sizeLg:"size-lg-LQQu2O1vIo",disabled:"disabled-LMn5zY1TLg",error:"error-na6UAiINQO"};let n=l.R(function LabelRender({ref:e,size:r="md",disabled:s=!1,error:l=!1,className:n,style:d,...c}){let m=a.A(i.label,i[`size-${r}`],s&&i.disabled,l&&i.error,n);return(0,t.jsx)(o.y,{...c,ref:e,className:m,style:d})})},"./src/components/SpinButton/SpinButton.tsx"(e,r,s){s.d(r,{h:()=>d});var t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),a=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),l=s("../ui-base/src/utilities/forwardRef/index.ts"),o=s("../ui-base/src/internal/forms/ariaInvalid.ts"),i=s("../ui-base/src/components/BaseNumberInput/BaseNumberInput.tsx"),n={spinButton:"spinButton-xfmNDopx60",invalid:"invalid-TMu_xfdy3G","size-sm":"size-sm-DRG2AYrLsj",sizeSm:"size-sm-DRG2AYrLsj","size-md":"size-md-GNABmxRuG7",sizeMd:"size-md-GNABmxRuG7","size-lg":"size-lg-m19m13ryfN",sizeLg:"size-lg-m19m13ryfN"};let d=l.R(function SpinButtonRender({ref:e,size:r="md",className:s,style:l,...d}){return(0,t.jsx)(i.l,{ref:e,className:a.A(n.spinButton,n[`size-${r}`],o.J(d["aria-invalid"])&&n.invalid,s),style:l,...d})})},"./src/landmarks/Form/Form.tsx"(e,r,s){s.d(r,{l:()=>o});var t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),a=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),l=s("../ui-base/src/landmarks/BaseLandmarks.tsx");let o=s("../ui-base/src/utilities/forwardRef/index.ts").R(function FormRender({ref:e,variant:r="default",className:s,...o}){let i=a.A("form-XsukJBMdQo","card"===r?"formCard-cWMCqD8GSB":"",s);return(0,t.jsx)(l.I,{ref:e,className:i,...o})})}}]);