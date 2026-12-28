/*! LICENSE: components-BaseLabel-stories-BaseLabel-stories.b586a927.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_base||=[]).push([["qp"],{"./src/components/BaseLabel/stories/BaseLabel.stories.tsx"(e,s,t){t.r(s);var a=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=t("./src/components/BaseLabel/BaseLabel.tsx");function LabelField({password:e=!1,...s}){return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(o.y,{...s}),(0,a.jsx)("input",{id:s.htmlFor,type:e?"password":"text",minLength:e?8:void 0,"aria-describedby":s.descriptionId,required:s.required,style:{display:"block",marginTop:"4px"}})]})}s.default={title:"Base/BaseLabel",component:o.y,tags:["autodocs"],argTypes:{htmlFor:{control:"text",description:"The `id` of the form control this label is associated with."},required:{control:"boolean",description:"Show the required indicator.",table:{defaultValue:{summary:"false"}}},description:{control:!1,description:"Render function for secondary help text below the label."}},args:{htmlFor:"base-label-default-input"},render:e=>(0,a.jsx)(LabelField,{...e}),decorators:[e=>(0,a.jsx)("div",{style:{padding:"2rem",background:"var(--ui-color-background)",color:"var(--ui-color-text-primary)"},children:(0,a.jsx)(e,{})})]};let d={args:{htmlFor:"base-label-default-input",children:"Email address"}},i={args:{htmlFor:"base-label-required-input",children:"Full name",required:!0}},n={name:"Custom required indicator",args:{htmlFor:"base-label-custom-required-input",children:"Full name",required:!0,requiredIndicator:()=>" (required)"}},l={render:e=>(0,a.jsx)(LabelField,{...e,password:!0}),args:{htmlFor:"base-label-description-input",children:"Password",description:()=>"Must be at least 8 characters",descriptionId:"pwd-desc"}},c={args:{htmlFor:"base-label-required-description-input",children:"Username",required:!0,description:()=>"Letters and numbers only",descriptionId:"user-desc"}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    htmlFor: 'base-label-default-input',
    children: 'Email address',
  },
}`,...d.parameters?.docs?.source}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    htmlFor: 'base-label-required-input',
    children: 'Full name',
    required: true,
  },
}`,...i.parameters?.docs?.source}}},n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'Custom required indicator',
  args: {
    htmlFor: 'base-label-custom-required-input',
    children: 'Full name',
    required: true,
    requiredIndicator: () => ' (required)',
  },
}`,...n.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: (args) => <LabelField {...args} password />,
  args: {
    htmlFor: 'base-label-description-input',
    children: 'Password',
    description: () => 'Must be at least 8 characters',
    descriptionId: 'pwd-desc',
  },
}`,...l.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    htmlFor: 'base-label-required-description-input',
    children: 'Username',
    required: true,
    description: () => 'Letters and numbers only',
    descriptionId: 'user-desc',
  },
}`,...c.parameters?.docs?.source}}},t.d(s,{},{CustomRequiredIndicator:n,Default:d,Required:i,RequiredWithDescription:c,WithDescription:l,__namedExportsOrder:["Default","Required","CustomRequiredIndicator","WithDescription","RequiredWithDescription"]})},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,s){function r(e){var s,t,a="";if("string"==typeof e||"number"==typeof e)a+=e;else if("object"==typeof e)if(Array.isArray(e)){var o=e.length;for(s=0;s<o;s++)e[s]&&(t=r(e[s]))&&(a&&(a+=" "),a+=t)}else for(t in e)e[t]&&(a&&(a+=" "),a+=t);return a}s.A=function clsx(){for(var e,s,t=0,a="",o=arguments.length;t<o;t++)(e=arguments[t])&&(s=r(e))&&(a&&(a+=" "),a+=s);return a}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,s,t){var a=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=Symbol.for("react.element"),d=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,n=a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function q(e,s,t){var a,d={},c=null,u=null;for(a in void 0!==t&&(c=""+t),void 0!==s.key&&(c=""+s.key),void 0!==s.ref&&(u=s.ref),s)i.call(s,a)&&!l.hasOwnProperty(a)&&(d[a]=s[a]);if(e&&e.defaultProps)for(a in s=e.defaultProps)void 0===d[a]&&(d[a]=s[a]);return{$$typeof:o,type:e,key:c,ref:u,props:d,_owner:n.current}}s.Fragment=d,s.jsx=q,s.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,s,t){e.exports=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"./src/components/BaseLabel/BaseLabel.tsx"(e,s,t){t.d(s,{y:()=>d});var a=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");let d=t("./src/utilities/forwardRef/index.ts").R(function BaseLabelRender({ref:e,htmlFor:s,children:t,required:d=!1,requiredIndicator:i,description:n,descriptionId:l,id:c,className:u,style:m,"data-part":p}){let b=o.A("label-hbKrkYrAyt",u);return(0,a.jsxs)("label",{ref:e,htmlFor:s,id:c,className:b,style:m,"data-part":p,children:[(0,a.jsxs)("span",{className:"text-Hez5CHhbLd",children:[t,d&&(0,a.jsx)("span",{className:"requiredIndicator-_yP5NjqiFY","data-part":"required-indicator","aria-hidden":"true",children:null!=i?i():"*"})]}),null!=n&&(0,a.jsx)("span",{id:l,className:"description-JMgJ6byVmI","data-part":"description",children:n()})]})})},"./src/utilities/forwardRef/index.ts"(e,s,t){var a=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let o=parseInt(a.version.split(".")[0],10)>=19;function forwardRef(e){return o?e:(0,a.forwardRef)((s,t)=>e({...s,ref:t??void 0}))}t.d(s,{},{R:forwardRef})}}]);