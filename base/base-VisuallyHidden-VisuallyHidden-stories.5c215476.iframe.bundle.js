/*! LICENSE: base-VisuallyHidden-VisuallyHidden-stories.5c215476.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_base||=[]).push([["zd"],{"./src/base/VisuallyHidden/VisuallyHidden.stories.tsx"(e,n,t){t.r(n),t.d(n,{Default:()=>l,IconButton:()=>c,__namedExportsOrder:()=>u,default:()=>d});var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),a=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");let i=t("./src/utilities/forwardRef/index.ts").R(function VisuallyHiddenRender({ref:e,as:n="span",children:t,className:s,id:i,style:d}){return(0,o.createElement)(n,{ref:e,id:i,style:d,className:a.A("root-LI1w2fV4Yj",s)},t)});i.__docgenInfo={description:`Hides its children visually while keeping them in the accessibility tree.

Screen readers announce the content normally; sighted users do not see it.
This is useful when an icon conveys meaning that must also be communicated
via text, or when a native form control needs to be hidden but remain
functional.

### Positioning constraint
The element uses \`position: absolute\`. Its nearest ancestor with
\`position: relative\` or \`position: absolute\` acts as the containing block.
Ensure such an ancestor exists to prevent unintended scrollbars.

@example
// Provide an accessible label for an icon-only button
<button>
  <GearIcon aria-hidden />
  <VisuallyHidden>Settings</VisuallyHidden>
</button>

@see https://webaim.org/techniques/css/invisiblecontent/`,methods:[],displayName:"VisuallyHidden",props:{as:{defaultValue:{value:"'span'",computed:!1},required:!1}}};var d={title:"Components/VisuallyHidden",component:i,tags:["autodocs"],parameters:{layout:"centered"},args:{children:"This text is visually hidden but read by screen readers"}};let c={name:"Icon-only button",args:{children:"Settings"},render:e=>(0,s.jsxs)("button",{type:"button",style:{display:"inline-flex",alignItems:"center",gap:4,padding:"8px 12px",cursor:"pointer"},children:[(0,s.jsx)("span",{"aria-hidden":!0,children:"⚙️"}),(0,s.jsx)(i,{...e})]})},l={name:"Default (span)"},u=["IconButton","Default"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Icon-only button',
  args: {
    children: 'Settings'
  },
  render: args => <button type="button" style={{
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    padding: '8px 12px',
    cursor: 'pointer'
  }}>\r
      {/* Using a unicode gear as a stand-in for a real icon component */}\r
      <span aria-hidden>⚙️</span>\r
      <VisuallyHidden {...args} />\r
    </button>
}`,...c.parameters?.docs?.source},description:{story:`The default story renders \`VisuallyHidden\` inside a button. Sighted users see\r
only the gear icon; screen readers announce "Settings".\r

Inspect the rendered DOM in the "Accessibility" panel to confirm the text node\r
is present in the accessibility tree.`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Default (span)'
}`,...l.parameters?.docs?.source},description:{story:"The `as` prop selects the rendered HTML element. Swap the control to `'div'`\r\nto see the container change from `<span>` to `<div>`.",...l.parameters?.docs?.description}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,n){function r(e){var n,t,s="";if("string"==typeof e||"number"==typeof e)s+=e;else if("object"==typeof e)if(Array.isArray(e)){var o=e.length;for(n=0;n<o;n++)e[n]&&(t=r(e[n]))&&(s&&(s+=" "),s+=t)}else for(t in e)e[t]&&(s&&(s+=" "),s+=t);return s}n.A=function clsx(){for(var e,n,t=0,s="",o=arguments.length;t<o;t++)(e=arguments[t])&&(n=r(e))&&(s&&(s+=" "),s+=n);return s}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,n,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=Symbol.for("react.element"),a=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,d=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c={key:!0,ref:!0,__self:!0,__source:!0};function q(e,n,t){var s,a={},l=null,u=null;for(s in void 0!==t&&(l=""+t),void 0!==n.key&&(l=""+n.key),void 0!==n.ref&&(u=n.ref),n)i.call(n,s)&&!c.hasOwnProperty(s)&&(a[s]=n[s]);if(e&&e.defaultProps)for(s in n=e.defaultProps)void 0===a[s]&&(a[s]=n[s]);return{$$typeof:o,type:e,key:l,ref:u,props:a,_owner:d.current}}n.Fragment=a,n.jsx=q,n.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,n,t){e.exports=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"./src/utilities/forwardRef/index.ts"(e,n,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let o=parseInt(s.version.split(".")[0],10)>=19;function forwardRef(e){return o?e:(0,s.forwardRef)((n,t)=>e({...n,ref:t??void 0}))}t.d(n,{},{R:forwardRef})}}]);