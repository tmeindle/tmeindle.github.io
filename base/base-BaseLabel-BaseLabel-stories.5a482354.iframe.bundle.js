/*! LICENSE: base-BaseLabel-BaseLabel-stories.5a482354.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_base||=[]).push([["op"],{"./src/base/BaseLabel/BaseLabel.stories.tsx"(e,a,t){t.r(a);var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");a.default={title:"Base/BaseLabel",component:t("./src/base/BaseLabel/BaseLabel.tsx").y,tags:["autodocs"],argTypes:{htmlFor:{control:"text",description:"The `id` of the form control this label is associated with."},required:{control:"boolean",description:"Show the required indicator.",table:{defaultValue:{summary:"false"}}},description:{control:!1,description:"Render function for secondary help text below the label."}},args:{htmlFor:"base-label-default-input"},decorators:[(e,{args:a})=>(0,s.jsxs)("div",{style:{padding:"2rem",background:"var(--ui-color-background)",color:"var(--ui-color-text-primary)"},children:[(0,s.jsx)(e,{}),(0,s.jsx)("input",{id:a.htmlFor,"aria-describedby":a.descriptionId,required:a.required,style:{display:"block",marginTop:"4px"}})]})]};let o={args:{htmlFor:"base-label-default-input",children:"Email address"}},i={args:{htmlFor:"base-label-required-input",children:"Full name",required:!0}},n={name:"Custom required indicator",args:{htmlFor:"base-label-custom-required-input",children:"Full name",required:!0,requiredIndicator:()=>" (required)"}},d={args:{htmlFor:"base-label-description-input",children:"Password",description:()=>"Must be at least 8 characters",descriptionId:"pwd-desc"}},l={args:{htmlFor:"base-label-required-description-input",children:"Username",required:!0,description:()=>"Letters and numbers only",descriptionId:"user-desc"}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    htmlFor: 'base-label-default-input',
    children: 'Email address'
  }
}`,...o.parameters?.docs?.source}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    htmlFor: 'base-label-required-input',
    children: 'Full name',
    required: true
  }
}`,...i.parameters?.docs?.source}}},n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'Custom required indicator',
  args: {
    htmlFor: 'base-label-custom-required-input',
    children: 'Full name',
    required: true,
    requiredIndicator: () => ' (required)'
  }
}`,...n.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    htmlFor: 'base-label-description-input',
    children: 'Password',
    description: () => 'Must be at least 8 characters',
    descriptionId: 'pwd-desc'
  }
}`,...d.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    htmlFor: 'base-label-required-description-input',
    children: 'Username',
    required: true,
    description: () => 'Letters and numbers only',
    descriptionId: 'user-desc'
  }
}`,...l.parameters?.docs?.source}}},t.d(a,{},{CustomRequiredIndicator:n,Default:o,Required:i,RequiredWithDescription:l,WithDescription:d,__namedExportsOrder:["Default","Required","CustomRequiredIndicator","WithDescription","RequiredWithDescription"]})},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,t,s="";if("string"==typeof e||"number"==typeof e)s+=e;else if("object"==typeof e)if(Array.isArray(e)){var o=e.length;for(a=0;a<o;a++)e[a]&&(t=r(e[a]))&&(s&&(s+=" "),s+=t)}else for(t in e)e[t]&&(s&&(s+=" "),s+=t);return s}a.A=function clsx(){for(var e,a,t=0,s="",o=arguments.length;t<o;t++)(e=arguments[t])&&(a=r(e))&&(s&&(s+=" "),s+=a);return s}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=Symbol.for("react.element"),i=Symbol.for("react.fragment"),n=Object.prototype.hasOwnProperty,d=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,t){var s,i={},c=null,u=null;for(s in void 0!==t&&(c=""+t),void 0!==a.key&&(c=""+a.key),void 0!==a.ref&&(u=a.ref),a)n.call(a,s)&&!l.hasOwnProperty(s)&&(i[s]=a[s]);if(e&&e.defaultProps)for(s in a=e.defaultProps)void 0===i[s]&&(i[s]=a[s]);return{$$typeof:o,type:e,key:c,ref:u,props:i,_owner:d.current}}a.Fragment=i,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,t){e.exports=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"./src/base/BaseLabel/BaseLabel.tsx"(e,a,t){t.d(a,{y:()=>i});var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");let i=t("./src/utilities/forwardRef/index.ts").R(function BaseLabelRender({ref:e,htmlFor:a,children:t,required:i=!1,requiredIndicator:n,description:d,descriptionId:l,id:c,className:u,style:m,"data-part":p}){let b=o.A("label-dk_GJKpvM8",u);return(0,s.jsxs)("label",{ref:e,htmlFor:a,id:c,className:b,style:m,"data-part":p,children:[(0,s.jsxs)("span",{className:"text-pQMSGuDJDm",children:[t,i&&(0,s.jsx)("span",{className:"requiredIndicator-OgGSmGkwqj","data-part":"required-indicator","aria-hidden":"true",children:null!=n?n():"*"})]}),null!=d&&(0,s.jsx)("span",{id:l,className:"description-aBaku0N_vG","data-part":"description",children:d()})]})});i.__docgenInfo={description:"Unstyled `<label>` primitive for associating a visible label with a native\nlabelable element in the same tree via `htmlFor`.\n\n- Renders a single `<label>` element — no wrapper `<div>`.\n- Label activation follows the browser's native behavior for the target and\n  the part of the label clicked.\n- Children and slot output must be valid phrasing content for a label; do\n  not include another label or an unrelated labelable element.\n- The required indicator is `aria-hidden`. The associated control owns its\n  required semantics: use native `required` where supported, or follow the\n  actual widget's required-state contract. Native required state takes\n  precedence over `aria-required` when both are present.\n- Visible labels are the preferred labelling mechanism for form controls (WCAG 1.3.1).",methods:[],displayName:"BaseLabel",props:{required:{defaultValue:{value:"false",computed:!1},required:!1}}}},"./src/utilities/forwardRef/index.ts"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let o=parseInt(s.version.split(".")[0],10)>=19;function forwardRef(e){return o?e:(0,s.forwardRef)((a,t)=>e({...a,ref:t??void 0}))}t.d(a,{},{R:forwardRef})}}]);