/*! LICENSE: components-BaseEmptyState-stories-BaseEmptyState-stories.8df04541.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_base||=[]).push([[5],{"./src/components/BaseEmptyState/stories/BaseEmptyState.stories.tsx"(e,t,o){o.r(t),o.d(t,{Default:()=>a,HeadingOnly:()=>l,WithIllustration:()=>c,__namedExportsOrder:()=>d,default:()=>i});var s=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),n=o("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function hasSlotContent(e){return null!=e&&"boolean"!=typeof e&&""!==e}var i={title:"Base/BaseEmptyState",component:o("./src/utilities/forwardRef/index.ts").R(function BaseEmptyStateRender({ref:e,illustration:t,heading:o,description:i,action:a,className:l,illustrationClassName:c,headingClassName:d,descriptionClassName:u,actionClassName:m,id:p,style:h,"aria-label":f,"aria-labelledby":y}){let x=t?.(),g=o?.(),j=i?.(),_=a?.();return(0,s.jsxs)("section",{ref:e,id:p,className:n.A("reset-LMi4WGl48u",l),style:h,role:"status","aria-label":f,"aria-labelledby":y,children:[hasSlotContent(x)?(0,s.jsx)("div",{className:n.A("illustration-J6zbe0sukZ",c),children:x}):null,hasSlotContent(g)?(0,s.jsx)("div",{className:n.A("heading-rzZR94UsjU",d),children:g}):null,hasSlotContent(j)?(0,s.jsx)("div",{className:n.A("description-Qh57FsP2NQ",u),children:j}):null,hasSlotContent(_)?(0,s.jsx)("div",{className:n.A("action-_OBIC_ufyp",m),children:_}):null]})}),tags:["autodocs"],argTypes:{"aria-label":{control:"text",description:"Accessible label for the empty state region"}},decorators:[e=>(0,s.jsx)("div",{style:{padding:"2rem",background:"var(--ui-color-background)",color:"var(--ui-color-text-primary)"},children:(0,s.jsx)(e,{})})]};let a={args:{illustration:()=>(0,s.jsx)("span",{"aria-hidden":"true",style:{fontSize:"3rem"},children:"📭"}),heading:()=>(0,s.jsx)("h2",{children:"No results found"}),description:()=>(0,s.jsx)("p",{children:"Try adjusting your search or filter criteria."}),action:()=>(0,s.jsx)("button",{type:"button",children:"Clear filters"}),"aria-label":"No results"}},l={args:{heading:()=>(0,s.jsx)("h2",{children:"Nothing here yet"}),"aria-label":"Empty"}},c={args:{illustration:()=>(0,s.jsxs)("svg",{"aria-hidden":"true",width:"64",height:"64",viewBox:"0 0 64 64",fill:"none",children:[(0,s.jsx)("circle",{cx:"32",cy:"32",r:"30",stroke:"currentColor",strokeWidth:"2"}),(0,s.jsx)("path",{d:"M20 40 Q32 28 44 40",stroke:"currentColor",strokeWidth:"2",fill:"none"}),(0,s.jsx)("circle",{cx:"22",cy:"26",r:"3",fill:"currentColor"}),(0,s.jsx)("circle",{cx:"42",cy:"26",r:"3",fill:"currentColor"})]}),heading:()=>(0,s.jsx)("h2",{children:"No items"}),description:()=>(0,s.jsx)("p",{children:"Your collection is empty."}),"aria-label":"No items in collection"}},d=["Default","HeadingOnly","WithIllustration"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    illustration: () => (
      <span aria-hidden="true" style={{ fontSize: '3rem' }}>
        📭
      </span>
    ),
    heading: () => <h2>No results found</h2>,
    description: () => <p>Try adjusting your search or filter criteria.</p>,
    action: () => <button type="button">Clear filters</button>,
    'aria-label': 'No results',
  },
}`,...a.parameters?.docs?.source},description:{story:"Bare empty state — unstyled layout with all slots.",...a.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    heading: () => <h2>Nothing here yet</h2>,
    'aria-label': 'Empty',
  },
}`,...l.parameters?.docs?.source},description:{story:"Empty state with heading only.",...l.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    illustration: () => (
      <svg aria-hidden="true" width="64" height="64" viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="32" r="30" stroke="currentColor" strokeWidth="2" />
        <path d="M20 40 Q32 28 44 40" stroke="currentColor" strokeWidth="2" fill="none" />
        <circle cx="22" cy="26" r="3" fill="currentColor" />
        <circle cx="42" cy="26" r="3" fill="currentColor" />
      </svg>
    ),
    heading: () => <h2>No items</h2>,
    description: () => <p>Your collection is empty.</p>,
    'aria-label': 'No items in collection',
  },
}`,...c.parameters?.docs?.source},description:{story:"Empty state with illustration and heading.",...c.parameters?.docs?.description}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,t){function r(e){var t,o,s="";if("string"==typeof e||"number"==typeof e)s+=e;else if("object"==typeof e)if(Array.isArray(e)){var n=e.length;for(t=0;t<n;t++)e[t]&&(o=r(e[t]))&&(s&&(s+=" "),s+=o)}else for(o in e)e[o]&&(s&&(s+=" "),s+=o);return s}t.A=function clsx(){for(var e,t,o=0,s="",n=arguments.length;o<n;o++)(e=arguments[o])&&(t=r(e))&&(s&&(s+=" "),s+=t);return s}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,t,o){var s=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=Symbol.for("react.element"),i=Symbol.for("react.fragment"),a=Object.prototype.hasOwnProperty,l=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c={key:!0,ref:!0,__self:!0,__source:!0};function q(e,t,o){var s,i={},d=null,u=null;for(s in void 0!==o&&(d=""+o),void 0!==t.key&&(d=""+t.key),void 0!==t.ref&&(u=t.ref),t)a.call(t,s)&&!c.hasOwnProperty(s)&&(i[s]=t[s]);if(e&&e.defaultProps)for(s in t=e.defaultProps)void 0===i[s]&&(i[s]=t[s]);return{$$typeof:n,type:e,key:d,ref:u,props:i,_owner:l.current}}t.Fragment=i,t.jsx=q,t.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,t,o){e.exports=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"./src/utilities/forwardRef/index.ts"(e,t,o){var s=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let n=parseInt(s.version.split(".")[0],10)>=19;function forwardRef(e){return n?e:(0,s.forwardRef)((t,o)=>e({...t,ref:o??void 0}))}o.d(t,{},{R:forwardRef})}}]);