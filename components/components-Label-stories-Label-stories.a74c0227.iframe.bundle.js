"use strict";(globalThis.rspackChunkui_components||=[]).push([["z9"],{"./src/components/Label/stories/Label.stories.tsx"(e,r,s){s.r(r);var a=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=s("./src/components/GridLayout/GridLayout.tsx"),o=s("./stories/support/Examples.tsx"),l=s("./src/components/TextInput/TextInput.tsx"),d=s("./src/components/Label/Label.tsx");function LabelField({password:e=!1,...r}){return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(d.J,{...r}),(0,a.jsx)(l.k,{id:r.htmlFor,type:e?"password":"text",minLength:e?8:void 0,"aria-describedby":r.descriptionId,required:r.required,disabled:r.disabled,"aria-invalid":r.error||void 0,style:{display:"block",marginTop:"4px"}})]})}function LabelFieldPreview({size:e,state:r}){let s=(0,t.useId)(),o="required"===r,n="disabled"===r;return(0,a.jsxs)(i.J,{gap:"3xs",children:[(0,a.jsx)(d.J,{htmlFor:s,size:e,required:o,disabled:n,children:"Order reference"}),(0,a.jsx)(l.k,{id:s,required:o,disabled:n,placeholder:"ORD-1052"})]})}r.default={title:"Components/Label",component:d.J,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"],description:"Font-size variant.",table:{defaultValue:{summary:"md"}}},disabled:{control:"boolean",description:"Applies disabled appearance. The associated input owns activation and focus; this example mirrors disabled onto it.",table:{defaultValue:{summary:"false"}}},error:{control:"boolean",description:"Error text colour.",table:{defaultValue:{summary:"false"}}},required:{control:"boolean",description:"Show the required indicator.",table:{defaultValue:{summary:"false"}}}},args:{htmlFor:"label-default-input",size:"md"},render:e=>(0,a.jsx)(LabelField,{...e}),decorators:[e=>(0,a.jsx)("div",{style:{padding:"2rem"},children:(0,a.jsx)(e,{})})]};let n={name:"Label states and sizes",parameters:{controls:{disable:!0}},render:()=>(0,a.jsx)(o.U,{label:"Labels attached to native inputs",rowHeading:"State",rows:["optional","required","disabled"],columns:o.L,cell:(e,r)=>(0,a.jsx)(LabelFieldPreview,{state:e,size:r})})},c={args:{htmlFor:"label-default-input",children:"Email address"}},u={args:{htmlFor:"label-small-input",children:"Email address",size:"sm"}},m={args:{htmlFor:"label-large-input",children:"Email address",size:"lg"}},p={args:{htmlFor:"label-required-input",children:"Full name",required:!0}},b={args:{htmlFor:"label-disabled-input",children:"Disabled field",disabled:!0}},h={args:{htmlFor:"label-error-input",children:"Invalid field",error:!0}},g={render:e=>(0,a.jsx)(LabelField,{...e,password:!0}),args:{htmlFor:"label-description-input",children:"Password",description:()=>"Must be at least 8 characters",descriptionId:"pwd-desc"}},v={args:{...c.args,htmlFor:"label-light-mode-input"},globals:{theme:"light"},decorators:[e=>(0,a.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,a.jsx)(e,{})})]},F={args:{...c.args,htmlFor:"label-dark-mode-input"},globals:{theme:"dark"},decorators:[e=>(0,a.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,a.jsx)(e,{})})]};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'Label states and sizes',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleMatrix
      label="Labels attached to native inputs"
      rowHeading="State"
      rows={['optional', 'required', 'disabled'] as const}
      columns={sizes}
      cell={(state, size) => <LabelFieldPreview state={state} size={size} />}
    />
  ),
}`,...n.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: { htmlFor: 'label-default-input', children: 'Email address' },
}`,...c.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: { htmlFor: 'label-small-input', children: 'Email address', size: 'sm' },
}`,...u.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { htmlFor: 'label-large-input', children: 'Email address', size: 'lg' },
}`,...m.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: { htmlFor: 'label-required-input', children: 'Full name', required: true },
}`,...p.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: { htmlFor: 'label-disabled-input', children: 'Disabled field', disabled: true },
}`,...b.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: { htmlFor: 'label-error-input', children: 'Invalid field', error: true },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: (args) => <LabelField {...args} password />,
  args: {
    htmlFor: 'label-description-input',
    children: 'Password',
    description: () => 'Must be at least 8 characters',
    descriptionId: 'pwd-desc',
  },
}`,...g.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: { ...Default.args, htmlFor: 'label-light-mode-input' },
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
}`,...v.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: { ...Default.args, htmlFor: 'label-dark-mode-input' },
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
}`,...F.parameters?.docs?.source}}},s.d(r,{},{DarkMode:F,Default:c,Disabled:b,Error:h,Large:m,LightMode:v,Required:p,Showcase:n,Small:u,WithDescription:g,__namedExportsOrder:["Showcase","Default","Small","Large","Required","Disabled","Error","WithDescription","LightMode","DarkMode"]})},"../ui-base/src/hooks/useFormReset/internal/isNativeResetDispatching.ts"(e,r,s){function isNativeResetDispatching(e){return e.isTrusted&&e.eventPhase!==Event.NONE}s.d(r,{},{d:isNativeResetDispatching})},"../ui-base/src/internal/dom/nativeDomAccess.ts"(e,r,s){var a=s("../ui-base/src/internal/dom/composedTree.ts");function appendActiveFrameDocument(e,r,s){let t;if(e){try{t=a.T(e,"contentDocument")}catch{return}t&&appendFocusCheckpointForTree(t,r,s)}}function appendFocusCheckpointForTree(e,r,s){let t=a._(e);for(;!s.has(t);){s.add(t);let i=a.n(t),o=9===a.c(t)?t:a.S(e),l=!1;try{l=(o?a.L(o,"hasFocus"):void 0)??!1}catch{}r.push({root:t,activeElement:i,ownerDocumentHasFocus:l}),appendActiveFrameDocument(i,r,s);let d=i;for(;d;){let e=a.i(d);if(!e||s.has(e))break;s.add(e);let t=a.n(e),i=!1;try{i=(o?a.L(o,"hasFocus"):void 0)??!1}catch{}r.push({root:e,activeElement:t,ownerDocumentHasFocus:i}),appendActiveFrameDocument(t,r,s),d=t}let n=a.M(t);if(!n)break;t=a._(n)}}function captureNativeFocusCheckpoint(e){let r=[],s=new Set,t=a.S(e);appendFocusCheckpointForTree(e,r,s),t&&!s.has(t)&&appendFocusCheckpointForTree(t,r,s);let i=t,o=new Set(i?[i]:[]);for(;i;){let e=null;try{let r=a.D(i);e=r?a.Z(r,"frameElement")??null:null}catch{break}if(!e)break;let t=a.S(e);if(!t||o.has(t))break;o.add(t),appendFocusCheckpointForTree(e,r,s),i=t}return r}function didNativeFocusCheckpointChange(e,r){return!e||e.length!==r.length||e.some((e,s)=>e.root!==r[s].root||e.activeElement!==r[s].activeElement||e.ownerDocumentHasFocus!==r[s].ownerDocumentHasFocus)}function getNativeEventTargetPrototype(e){let r=Object.getPrototypeOf(e);for(;r;){if(Object.hasOwn(r,"addEventListener")&&Object.hasOwn(r,"removeEventListener")&&Object.hasOwn(r,"dispatchEvent"))return r;r=Object.getPrototypeOf(r)}return EventTarget.prototype}s.d(r,{},{E:captureNativeFocusCheckpoint,j:getNativeEventTargetPrototype,l:didNativeFocusCheckpointChange})},"./src/components/Label/Label.tsx"(e,r,s){s.d(r,{J:()=>d});var a=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),i=s("../ui-base/src/utilities/forwardRef/index.ts"),o=s("../ui-base/src/components/BaseLabel/BaseLabel.tsx"),l={label:"label-TQerEk4veq","size-sm":"size-sm-WaPKIoLcic",sizeSm:"size-sm-WaPKIoLcic","size-md":"size-md-YWa23V4AXQ",sizeMd:"size-md-YWa23V4AXQ","size-lg":"size-lg-LQQu2O1vIo",sizeLg:"size-lg-LQQu2O1vIo",disabled:"disabled-LMn5zY1TLg",error:"error-na6UAiINQO"};let d=i.R(function LabelRender({ref:e,size:r="md",disabled:s=!1,error:i=!1,className:d,style:n,...c}){let u=t.A(l.label,l[`size-${r}`],s&&l.disabled,i&&l.error,d);return(0,a.jsx)(o.y,{...c,ref:e,className:u,style:n})})},"./src/components/TextInput/TextInput.tsx"(e,r,s){s.d(r,{k:()=>c});var a=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),i=s("../ui-base/src/utilities/forwardRef/index.ts"),o=s("../ui-base/src/hooks/useFormField/internal/useAccessibleNameWarning.ts"),l=s("../ui-base/src/internal/forms/ariaInvalid.ts"),d=s("../ui-base/src/components/BaseInput/BaseInput.tsx"),n={wrapper:"wrapper-cAGcRyLfjg",fullWidth:"fullWidth-st3K2nJs0m","size-sm":"size-sm-bhgkihUcvg",sizeSm:"size-sm-bhgkihUcvg","size-md":"size-md-unE_dkRw_D",sizeMd:"size-md-unE_dkRw_D","size-lg":"size-lg-M7OJ_s4xnP",sizeLg:"size-lg-M7OJ_s4xnP",input:"input-p_cer6TWTD",error:"error-hmG_63awQx","input-sm":"input-sm-BVWi2Y3qKS",inputSm:"input-sm-BVWi2Y3qKS","input-md":"input-md-jMrAI0VG70",inputMd:"input-md-jMrAI0VG70","input-lg":"input-lg-usDqg2n4Py",inputLg:"input-lg-usDqg2n4Py"};let c=i.R(function TextInputRender({ref:e,size:r="md",fullWidth:s=!1,disabled:i=!1,className:c,style:u,"aria-label":m,"aria-labelledby":p,"aria-invalid":b,...h}){let g=o.T("TextInput",e,{id:h.id,ariaLabel:m,ariaLabelledby:p}),v=t.A(n.input,n[`input-${r}`],l.J(b)&&n.error,c);return(0,a.jsx)("div",{className:t.A(n.wrapper,n[`size-${r}`],s&&n.fullWidth),children:(0,a.jsx)(d.a,{ref:g,...h,style:u,disabled:i,className:v,"aria-label":m,"aria-labelledby":p,"aria-invalid":b})})})}}]);