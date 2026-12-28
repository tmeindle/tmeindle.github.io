/*! LICENSE: components-VisuallyHidden-stories-VisuallyHidden-stories.3cdef68b.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_base||=[]).push([["e"],{"./src/components/VisuallyHidden/stories/VisuallyHidden.stories.tsx"(e,n,t){t.r(n),t.d(n,{Default:()=>l,IconButton:()=>c,__namedExportsOrder:()=>m,default:()=>i});var o=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),a=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");let d=t("./src/utilities/forwardRef/index.ts").R(function VisuallyHiddenRender({ref:e,as:n="span",children:t,className:o,id:d,style:i}){return(0,s.createElement)(n,{ref:e,id:d,style:i,className:a.A("root-qH3mNdME6_",o)},t)});var i={title:"Components/VisuallyHidden",component:d,tags:["autodocs"],parameters:{layout:"centered"},args:{children:"This text is visually hidden but read by screen readers"}};let c={name:"Icon-only button",args:{children:"Settings"},render:e=>(0,o.jsxs)("button",{type:"button",style:{display:"inline-flex",alignItems:"center",gap:4,padding:"8px 12px",cursor:"pointer"},children:[(0,o.jsx)("span",{"aria-hidden":!0,children:"⚙️"}),(0,o.jsx)(d,{...e})]})},l={name:"Default (span)"},m=["IconButton","Default"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Icon-only button',
  args: {
    children: 'Settings',
  },
  render: (args) => (
    <button
      type="button"
      style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '8px 12px', cursor: 'pointer' }}
    >
      {/* Using a unicode gear as a stand-in for a real icon component */}
      <span aria-hidden>⚙️</span>
      <VisuallyHidden {...args} />
    </button>
  ),
}`,...c.parameters?.docs?.source},description:{story:`The default story renders \`VisuallyHidden\` inside a button. Sighted users see
only the gear icon; screen readers announce "Settings".

Inspect the rendered DOM in the "Accessibility" panel to confirm the text node
is present in the accessibility tree.`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Default (span)',
}`,...l.parameters?.docs?.source},description:{story:"The `as` prop selects the rendered HTML element. Swap the control to `'div'`\nto see the container change from `<span>` to `<div>`.",...l.parameters?.docs?.description}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,n){function r(e){var n,t,o="";if("string"==typeof e||"number"==typeof e)o+=e;else if("object"==typeof e)if(Array.isArray(e)){var s=e.length;for(n=0;n<s;n++)e[n]&&(t=r(e[n]))&&(o&&(o+=" "),o+=t)}else for(t in e)e[t]&&(o&&(o+=" "),o+=t);return o}n.A=function clsx(){for(var e,n,t=0,o="",s=arguments.length;t<s;t++)(e=arguments[t])&&(n=r(e))&&(o&&(o+=" "),o+=n);return o}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,n,t){var o=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=Symbol.for("react.element"),a=Symbol.for("react.fragment"),d=Object.prototype.hasOwnProperty,i=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c={key:!0,ref:!0,__self:!0,__source:!0};function q(e,n,t){var o,a={},l=null,m=null;for(o in void 0!==t&&(l=""+t),void 0!==n.key&&(l=""+n.key),void 0!==n.ref&&(m=n.ref),n)d.call(n,o)&&!c.hasOwnProperty(o)&&(a[o]=n[o]);if(e&&e.defaultProps)for(o in n=e.defaultProps)void 0===a[o]&&(a[o]=n[o]);return{$$typeof:s,type:e,key:l,ref:m,props:a,_owner:i.current}}n.Fragment=a,n.jsx=q,n.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,n,t){e.exports=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"./src/utilities/forwardRef/index.ts"(e,n,t){var o=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let s=parseInt(o.version.split(".")[0],10)>=19;function forwardRef(e){return s?e:(0,o.forwardRef)((n,t)=>e({...n,ref:t??void 0}))}t.d(n,{},{R:forwardRef})}}]);