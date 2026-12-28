/*! LICENSE: components-FileUpload-stories-FileUpload-stories.1b6c9cc0.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["2w"],{"./src/components/FileUpload/stories/FileUpload.stories.tsx"(e,a,s){s.r(a);var t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),l=s("./stories/support/Examples.tsx"),i=s("./src/components/FormField/FormField.tsx"),n=s("./src/components/FileUpload/FileUpload.tsx");function UploadPreview({onChange:e,...a}){let[s,l]=(0,o.useState)([]);return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.e,{...a,onChange:a=>{l(a.map(e=>e.name)),e?.(a)}}),s.length>0&&(0,t.jsxs)("p",{"aria-hidden":"true",style:{overflowWrap:"anywhere"},children:["Selected files: ",s.join(", ")]})]})}a.default={title:"Components/FileUpload",component:n.e,tags:["autodocs"],render:e=>(0,t.jsx)(UploadPreview,{...e}),argTypes:{size:{control:"select",options:["sm","md","lg"],description:"Size of the drop zone",table:{defaultValue:{summary:"md"}}},"aria-invalid":{control:"boolean",description:"Applies invalid appearance. Use the field Status slot to describe the error."},fullWidth:{control:"boolean",description:"Full width layout"},multiple:{control:"boolean",description:"Allow multiple files"},disabled:{control:"boolean",description:"Disabled state"},form:{control:"text",description:"ID of an external form that owns the native file input."}}};let d={name:"File upload sizes",parameters:{controls:{disable:!0}},render:()=>(0,t.jsx)(l.J,{children:l.L.map(e=>(0,t.jsx)(l.R,{title:l.h(e),children:(0,t.jsx)(UploadPreview,{size:e,label:()=>"Attach a receipt"})},e))})},p={parameters:{controls:{exclude:["multiple"]}},args:{multiple:!0,label:()=>(0,t.jsx)("span",{children:"Drag files here or click to browse"})}},c={name:"With helper text",args:{accept:".pdf,.doc,.docx"},render:e=>(0,t.jsx)(i.z,{disabled:e.disabled,readOnly:e.readOnly,required:e.required,title:()=>"Resume",helper:()=>e.multiple?"Choose PDF, DOC, or DOCX documents.":"Choose a PDF, DOC, or DOCX document.","aria-invalid":e["aria-invalid"],control:({controlProps:a})=>(0,t.jsx)(UploadPreview,{...e,...a})})},m={name:"Error state",args:{"aria-invalid":!0,label:()=>(0,t.jsx)("span",{children:"Upload image"})},render:e=>(0,t.jsx)(i.z,{disabled:e.disabled,readOnly:e.readOnly,required:e.required,title:()=>"Image",status:()=>"Example upload validation error.",statusTone:"error","aria-invalid":e["aria-invalid"],control:({controlProps:a})=>(0,t.jsx)(UploadPreview,{...e,...a})})},u={args:{size:"sm",label:()=>(0,t.jsx)("span",{children:"Browse"})}},x={parameters:{controls:{exclude:["multiple"]}},args:{size:"lg",multiple:!0,label:()=>(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("span",{"aria-hidden":"true",style:{fontSize:"1.5rem"},children:"📁"}),(0,t.jsx)("span",{children:"Drag and drop files here"})]})}},h={parameters:{controls:{exclude:["multiple"]}},name:"Full width",args:{fullWidth:!0,multiple:!0,label:()=>(0,t.jsx)("span",{children:"Drop files anywhere in this area"})}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'File upload sizes',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleGrid>
      {sizes.map((size) => (
        <Example key={size} title={exampleLabel(size)}>
          <UploadPreview size={size} label={() => 'Attach a receipt'} />
        </Example>
      ))}
    </ExampleGrid>
  ),
}`,...d.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { exclude: ['multiple'] } },
  args: {
    multiple: true,
    label: () => <span>Drag files here or click to browse</span>,
  },
}`,...p.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'With helper text',
  args: { accept: '.pdf,.doc,.docx' },
  render: (args) => (
    <FormField
      disabled={args.disabled}
      readOnly={args.readOnly}
      required={args.required}
      title={() => 'Resume'}
      helper={() => (args.multiple ? 'Choose PDF, DOC, or DOCX documents.' : 'Choose a PDF, DOC, or DOCX document.')}
      aria-invalid={args['aria-invalid']}
      control={({ controlProps }) => <UploadPreview {...args} {...controlProps} />}
    />
  ),
}`,...c.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Error state',
  args: { 'aria-invalid': true, label: () => <span>Upload image</span> },
  render: (args) => (
    <FormField
      disabled={args.disabled}
      readOnly={args.readOnly}
      required={args.required}
      title={() => 'Image'}
      status={() => 'Example upload validation error.'}
      statusTone="error"
      aria-invalid={args['aria-invalid']}
      control={({ controlProps }) => <UploadPreview {...args} {...controlProps} />}
    />
  ),
}`,...m.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    label: () => <span>Browse</span>,
  },
}`,...u.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { exclude: ['multiple'] } },
  args: {
    size: 'lg',
    multiple: true,
    label: () => (
      <>
        <span aria-hidden="true" style={{ fontSize: '1.5rem' }}>
          📁
        </span>
        <span>Drag and drop files here</span>
      </>
    ),
  },
}`,...x.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { exclude: ['multiple'] } },
  name: 'Full width',
  args: {
    fullWidth: true,
    multiple: true,
    label: () => <span>Drop files anywhere in this area</span>,
  },
}`,...h.parameters?.docs?.source}}},s.d(a,{},{Default:p,ErrorState:m,FullWidth:h,Large:x,Showcase:d,Small:u,WithHelperText:c,__namedExportsOrder:["Showcase","Default","WithHelperText","ErrorState","Small","Large","FullWidth"]})},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,s,t="";if("string"==typeof e||"number"==typeof e)t+=e;else if("object"==typeof e)if(Array.isArray(e)){var o=e.length;for(a=0;a<o;a++)e[a]&&(s=r(e[a]))&&(t&&(t+=" "),t+=s)}else for(s in e)e[s]&&(t&&(t+=" "),t+=s);return t}a.A=function clsx(){for(var e,a,s=0,t="",o=arguments.length;s<o;s++)(e=arguments[s])&&(a=r(e))&&(t&&(t+=" "),t+=a);return t}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,s){var t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=Symbol.for("react.element"),l=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,n=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,d={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,s){var t,l={},p=null,c=null;for(t in void 0!==s&&(p=""+s),void 0!==a.key&&(p=""+a.key),void 0!==a.ref&&(c=a.ref),a)i.call(a,t)&&!d.hasOwnProperty(t)&&(l[t]=a[t]);if(e&&e.defaultProps)for(t in a=e.defaultProps)void 0===l[t]&&(l[t]=a[t]);return{$$typeof:o,type:e,key:p,ref:c,props:l,_owner:n.current}}a.Fragment=l,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,s){e.exports=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/components/BaseLabel/BaseLabel.tsx"(e,a,s){s.d(a,{y:()=>l});var t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");let l=s("../ui-base/src/utilities/forwardRef/index.ts").R(function BaseLabelRender({ref:e,htmlFor:a,children:s,required:l=!1,requiredIndicator:i,description:n,descriptionId:d,id:p,className:c,style:m,"data-part":u}){let x=o.A("label-ABj5ogmAuk",c);return(0,t.jsxs)("label",{ref:e,htmlFor:a,id:p,className:x,style:m,"data-part":u,children:[(0,t.jsxs)("span",{className:"text-CrwPd8JCAc",children:[s,l&&(0,t.jsx)("span",{className:"requiredIndicator-CtALPwX2ID","data-part":"required-indicator","aria-hidden":"true",children:null!=i?i():"*"})]}),null!=n&&(0,t.jsx)("span",{id:d,className:"description-PlbKciNvs3","data-part":"description",children:n()})]})})},"../ui-base/src/internal/forms/SubmissionInput.tsx"(e,a,s){var t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");let o=s("../ui-base/src/utilities/forwardRef/index.ts").R(function SubmissionInputRender({ref:e,type:a="hidden",...s}){return"text"===a?(0,t.jsx)("input",{...s,ref:e,type:"text",hidden:!0,readOnly:!0,tabIndex:-1,"aria-hidden":"true"}):(0,t.jsx)("input",{...s,ref:e,type:"hidden"})});s.d(a,{},{v:o})},"../ui-base/src/internal/forms/ariaInvalid.ts"(e,a,s){function isAriaInvalid(e){return null!=e&&!1!==e&&"false"!==e}s.d(a,{},{J:isAriaInvalid})}}]);