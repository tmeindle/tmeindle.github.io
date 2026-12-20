/*! LICENSE: components-Label-Label-stories.9fb5aa2c.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["lm"],{"./.storybook/Examples.module.scss"(e,a){a.A={grid:"grid-ivWUWQbQfl",example:"example-SWZfugahQT",matrix:"matrix-hcOamQxNhy",label:"label-QywK5amAgd"}},"./src/components/Label/Label.stories.tsx"(e,a,s){s.r(a),s.d(a,{DarkMode:()=>_,Default:()=>b,Disabled:()=>f,Error:()=>y,Large:()=>g,LightMode:()=>j,Required:()=>x,Showcase:()=>u,Small:()=>h,WithDescription:()=>v,__namedExportsOrder:()=>w,default:()=>p});var t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),l=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=s("./.storybook/Examples.tsx"),i=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),d=s("../ui-base/src/utilities/forwardRef/index.ts"),n=s("../ui-base/src/base/BaseLabel/BaseLabel.tsx"),m={label:"label-TQerEk4veq","size-sm":"size-sm-WaPKIoLcic",sizeSm:"size-sm-WaPKIoLcic","size-md":"size-md-YWa23V4AXQ",sizeMd:"size-md-YWa23V4AXQ","size-lg":"size-lg-LQQu2O1vIo",sizeLg:"size-lg-LQQu2O1vIo",disabled:"disabled-LMn5zY1TLg",error:"error-na6UAiINQO"};let c=d.R(function LabelRender({ref:e,size:a="md",disabled:s=!1,error:l=!1,className:o,style:d,...c}){let p=i.A(m.label,m[`size-${a}`],s&&m.disabled,l&&m.error,o);return(0,t.jsx)(n.y,{...c,ref:e,className:p,style:d})});c.__docgenInfo={description:`Styled label component with a shared native label host and size, disabled,
and error visual states via CSS custom properties.`,methods:[],displayName:"Label",props:{size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"Font-size variant; line height is inherited. @default 'md'",defaultValue:{value:"'md'",computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:`Applies disabled appearance. The associated control owns activation and focus;
set its native disabled state separately. Label and descendant clicks retain native behavior.`,defaultValue:{value:"false",computed:!1}},error:{required:!1,tsType:{name:"boolean"},description:"Applies error text colour.",defaultValue:{value:"false",computed:!1}},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the outer `<label>`."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles applied to the outer `<label>`."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLLabelElement"}],raw:"Ref<HTMLLabelElement>"},description:""}},composes:["Omit"]};var p={title:"Components/Label",component:c,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"],description:"Font-size variant.",table:{defaultValue:{summary:"md"}}},disabled:{control:"boolean",description:"Applies disabled appearance. The associated input owns activation and focus; this example mirrors disabled onto it.",table:{defaultValue:{summary:"false"}}},error:{control:"boolean",description:"Error text colour.",table:{defaultValue:{summary:"false"}}},required:{control:"boolean",description:"Show the required indicator.",table:{defaultValue:{summary:"false"}}}},args:{htmlFor:"label-default-input",size:"md"},render:e=>(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(c,{...e}),(0,t.jsx)("input",{id:e.htmlFor,"aria-describedby":e.descriptionId,required:e.required,disabled:e.disabled,"aria-invalid":e.error||void 0,style:{display:"block",marginTop:"4px"}})]}),decorators:[e=>(0,t.jsx)("div",{style:{padding:"2rem"},children:(0,t.jsx)(e,{})})]};function LabelFieldPreview({size:e,state:a}){let s=(0,l.useId)(),o="required"===a,i="disabled"===a;return(0,t.jsxs)("div",{style:{display:"grid",gap:"0.25rem"},children:[(0,t.jsx)(c,{htmlFor:s,size:e,required:o,disabled:i,children:"Order reference"}),(0,t.jsx)("input",{id:s,required:o,disabled:i,placeholder:"ORD-1052"})]})}let u={name:"Label states and sizes",parameters:{controls:{disable:!0}},render:()=>(0,t.jsx)(o.U,{label:"Labels attached to native inputs",rowHeading:"State",rows:["optional","required","disabled"],columns:o.L,cell:(e,a)=>(0,t.jsx)(LabelFieldPreview,{state:e,size:a})})},b={args:{htmlFor:"label-default-input",children:"Email address"}},h={args:{htmlFor:"label-small-input",children:"Email address",size:"sm"}},g={args:{htmlFor:"label-large-input",children:"Email address",size:"lg"}},x={args:{htmlFor:"label-required-input",children:"Full name",required:!0}},f={args:{htmlFor:"label-disabled-input",children:"Disabled field",disabled:!0}},y={args:{htmlFor:"label-error-input",children:"Invalid field",error:!0}},v={args:{htmlFor:"label-description-input",children:"Password",description:()=>"Must be at least 8 characters",descriptionId:"pwd-desc"}},j={args:{...b.args,htmlFor:"label-light-mode-input"},globals:{theme:"light"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]},_={args:{...b.args,htmlFor:"label-dark-mode-input"},globals:{theme:"dark"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]},w=["Showcase","Default","Small","Large","Required","Disabled","Error","WithDescription","LightMode","DarkMode"];u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Label states and sizes',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleMatrix label="Labels attached to native inputs" rowHeading="State" rows={['optional', 'required', 'disabled'] as const} columns={sizes} cell={(state, size) => <LabelFieldPreview state={state} size={size} />} />
}`,...u.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    htmlFor: 'label-default-input',
    children: 'Email address'
  }
}`,...b.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    htmlFor: 'label-small-input',
    children: 'Email address',
    size: 'sm'
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    htmlFor: 'label-large-input',
    children: 'Email address',
    size: 'lg'
  }
}`,...g.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    htmlFor: 'label-required-input',
    children: 'Full name',
    required: true
  }
}`,...x.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    htmlFor: 'label-disabled-input',
    children: 'Disabled field',
    disabled: true
  }
}`,...f.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    htmlFor: 'label-error-input',
    children: 'Invalid field',
    error: true
  }
}`,...y.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    htmlFor: 'label-description-input',
    children: 'Password',
    description: () => 'Must be at least 8 characters',
    descriptionId: 'pwd-desc'
  }
}`,...v.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    htmlFor: 'label-light-mode-input'
  },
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
}`,...j.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    htmlFor: 'label-dark-mode-input'
  },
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
}`,..._.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,s,t="";if("string"==typeof e||"number"==typeof e)t+=e;else if("object"==typeof e)if(Array.isArray(e)){var l=e.length;for(a=0;a<l;a++)e[a]&&(s=r(e[a]))&&(t&&(t+=" "),t+=s)}else for(s in e)e[s]&&(t&&(t+=" "),t+=s);return t}a.A=function clsx(){for(var e,a,s=0,t="",l=arguments.length;s<l;s++)(e=arguments[s])&&(a=r(e))&&(t&&(t+=" "),t+=a);return t}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,s){var t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),l=Symbol.for("react.element"),o=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,d=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,n={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,s){var t,o={},m=null,c=null;for(t in void 0!==s&&(m=""+s),void 0!==a.key&&(m=""+a.key),void 0!==a.ref&&(c=a.ref),a)i.call(a,t)&&!n.hasOwnProperty(t)&&(o[t]=a[t]);if(e&&e.defaultProps)for(t in a=e.defaultProps)void 0===o[t]&&(o[t]=a[t]);return{$$typeof:l,type:e,key:m,ref:c,props:o,_owner:d.current}}a.Fragment=o,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,s){e.exports=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/base/BaseLabel/BaseLabel.tsx"(e,a,s){s.d(a,{y:()=>o});var t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),l=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");let o=s("../ui-base/src/utilities/forwardRef/index.ts").R(function BaseLabelRender({ref:e,htmlFor:a,children:s,required:o=!1,requiredIndicator:i,description:d,descriptionId:n,id:m,className:c,style:p,"data-part":u}){let b=l.A("label-wl0w9rKFgc",c);return(0,t.jsxs)("label",{ref:e,htmlFor:a,id:m,className:b,style:p,"data-part":u,children:[(0,t.jsxs)("span",{className:"text-mMO85a5wQl",children:[s,o&&(0,t.jsx)("span",{className:"requiredIndicator-roIFlaRbKD","data-part":"required-indicator","aria-hidden":"true",children:null!=i?i():"*"})]}),null!=d&&(0,t.jsx)("span",{id:n,className:"description-s4FzHT4meK","data-part":"description",children:d()})]})});o.__docgenInfo={description:"Unstyled `<label>` primitive for associating a visible label with a native\nlabelable element in the same tree via `htmlFor`.\n\n- Renders a single `<label>` element — no wrapper `<div>`.\n- Label activation follows the browser's native behavior for the target and\n  the part of the label clicked.\n- Children and slot output must be valid phrasing content for a label; do\n  not include another label or an unrelated labelable element.\n- The required indicator is `aria-hidden`. The associated control owns its\n  required semantics: use native `required` where supported, or follow the\n  actual widget's required-state contract. Native required state takes\n  precedence over `aria-required` when both are present.\n- Visible labels are the preferred labelling mechanism for form controls (WCAG 1.3.1).",methods:[],displayName:"BaseLabel",props:{required:{defaultValue:{value:"false",computed:!1},required:!1}}}},"../ui-base/src/utilities/forwardRef/index.ts"(e,a,s){var t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let l=parseInt(t.version.split(".")[0],10)>=19;function forwardRef(e){return l?e:(0,t.forwardRef)((a,s)=>e({...a,ref:s??void 0}))}s.d(a,{},{R:forwardRef})},"./.storybook/Examples.tsx"(e,a,s){var t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),l=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=s("./.storybook/Examples.module.scss");let i={sm:"Small",md:"Medium",lg:"Large",xl:"Extra large"};function exampleLabel(e){return i[e]??e.charAt(0).toUpperCase()+e.slice(1)}function ExampleGrid({children:e}){return(0,t.jsx)("div",{className:o.A.grid,children:e})}function Example({title:e,children:a}){return(0,t.jsxs)("section",{className:o.A.example,children:[(0,t.jsx)("h3",{className:o.A.label,children:e}),a]})}function ExampleMatrix({label:e,rowHeading:a,rows:s,columns:i,cell:d}){let n=(0,l.useId)();return(0,t.jsx)("div",{"aria-labelledby":n,className:o.A.matrix,role:"region",tabIndex:0,children:(0,t.jsxs)("table",{children:[(0,t.jsx)("caption",{id:n,children:e}),(0,t.jsx)("thead",{children:(0,t.jsxs)("tr",{children:[(0,t.jsx)("th",{scope:"col",children:a}),i.map(e=>(0,t.jsx)("th",{scope:"col",children:exampleLabel(e)},e))]})}),(0,t.jsx)("tbody",{children:s.map(e=>(0,t.jsxs)("tr",{children:[(0,t.jsx)("th",{scope:"row",children:exampleLabel(e)}),i.map(a=>(0,t.jsx)("td",{children:d(e,a)},a))]},e))})]})})}ExampleGrid.__docgenInfo={description:"",methods:[],displayName:"ExampleGrid",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""}}},Example.__docgenInfo={description:"",methods:[],displayName:"Example",props:{title:{required:!0,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}},ExampleMatrix.__docgenInfo={description:"",methods:[],displayName:"ExampleMatrix",props:{label:{required:!0,tsType:{name:"string"},description:""},rowHeading:{required:!0,tsType:{name:"string"},description:""},rows:{required:!0,tsType:{name:"Array",elements:[{name:"Row"}],raw:"readonly Row[]"},description:""},columns:{required:!0,tsType:{name:"Array",elements:[{name:"Column"}],raw:"readonly Column[]"},description:""},cell:{required:!0,tsType:{name:"signature",type:"function",raw:"(row: Row, column: Column) => ReactNode",signature:{arguments:[{type:{name:"Row"},name:"row"},{type:{name:"Column"},name:"column"}],return:{name:"ReactNode"}}},description:""}}},s.d(a,{},{J:ExampleGrid,L:["sm","md","lg"],R:Example,U:ExampleMatrix,h:exampleLabel})}}]);