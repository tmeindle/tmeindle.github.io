/*! LICENSE: components-BaseCard-stories-BaseCard-stories.56c41929.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_base||=[]).push([["g"],{"./src/components/BaseCard/stories/BaseCard.stories.tsx"(e,t,a){a.r(t);var o=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");t.default={title:"Base/BaseCard",component:a("./src/components/BaseCard/BaseCard.tsx").a,tags:["autodocs"],argTypes:{"aria-label":{control:"text",description:"Accessible label for the card"},"aria-describedby":{control:"text",description:"ID of element describing the card"}},decorators:[e=>(0,o.jsx)("div",{style:{padding:"2rem",background:"var(--ui-color-background)",color:"var(--ui-color-text-primary)"},children:(0,o.jsx)(e,{})})]};let s={args:{header:({headingId:e})=>(0,o.jsx)("h3",{id:e,children:"Card Title"}),children:(0,o.jsx)("p",{children:"This is the card body content. It can contain any React nodes."}),footer:()=>(0,o.jsx)("small",{children:"Last updated: March 2026"})}},d={args:{header:({headingId:e})=>(0,o.jsx)("h3",{id:e,children:"Header Only Card"})}},n={args:{header:({headingId:e})=>(0,o.jsx)("h3",{id:e,children:"Actions without body content"}),children:void 0,footer:()=>(0,o.jsx)("button",{type:"button",children:"Open details"})}},i={args:{"aria-label":"Status card",children:(0,o.jsx)("p",{children:"Body content without a header — uses aria-label instead."})}},c={args:{header:({headingId:e})=>(0,o.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[(0,o.jsx)("h3",{id:e,children:"Product Name"}),(0,o.jsx)("span",{children:"$29.99"})]}),children:(0,o.jsx)("p",{children:"A detailed product description that explains features and benefits of this item."}),footer:()=>(0,o.jsxs)("div",{style:{display:"flex",gap:"0.5rem"},children:[(0,o.jsx)("button",{type:"button",children:"Add to Cart"}),(0,o.jsx)("button",{type:"button",children:"Details"})]})}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    header: ({ headingId }) => <h3 id={headingId}>Card Title</h3>,
    children: <p>This is the card body content. It can contain any React nodes.</p>,
    footer: () => <small>Last updated: March 2026</small>,
  },
}`,...s.parameters?.docs?.source},description:{story:"Basic card with header, body, and footer — no styling.\nThe `<article>` is linked to its heading via `aria-labelledby`.",...s.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    header: ({ headingId }) => <h3 id={headingId}>Header Only Card</h3>,
  },
}`,...d.parameters?.docs?.source},description:{story:"Card with header only.",...d.parameters?.docs?.description}}},n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    header: ({ headingId }) => <h3 id={headingId}>Actions without body content</h3>,
    children: undefined,
    footer: () => <button type="button">Open details</button>,
  },
}`,...n.parameters?.docs?.source},description:{story:"Card with a heading and actions and no body slot.",...n.parameters?.docs?.description}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Status card',
    children: <p>Body content without a header — uses aria-label instead.</p>,
  },
}`,...i.parameters?.docs?.source},description:{story:"Card with body content only and an explicit aria-label.",...i.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    header: ({ headingId }) => (
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 id={headingId}>Product Name</h3>
        <span>$29.99</span>
      </div>
    ),
    children: <p>A detailed product description that explains features and benefits of this item.</p>,
    footer: () => (
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button type="button">Add to Cart</button>
        <button type="button">Details</button>
      </div>
    ),
  },
}`,...c.parameters?.docs?.source},description:{story:"Card with all slots filled.",...c.parameters?.docs?.description}}},a.d(t,{},{BodyOnly:i,Default:s,FullCard:c,HeaderAndFooterOnly:n,HeaderOnly:d,__namedExportsOrder:["Default","HeaderOnly","HeaderAndFooterOnly","BodyOnly","FullCard"]})},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,t){function r(e){var t,a,o="";if("string"==typeof e||"number"==typeof e)o+=e;else if("object"==typeof e)if(Array.isArray(e)){var s=e.length;for(t=0;t<s;t++)e[t]&&(a=r(e[t]))&&(o&&(o+=" "),o+=a)}else for(a in e)e[a]&&(o&&(o+=" "),o+=a);return o}t.A=function clsx(){for(var e,t,a=0,o="",s=arguments.length;a<s;a++)(e=arguments[a])&&(t=r(e))&&(o&&(o+=" "),o+=t);return o}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,t,a){var o=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=Symbol.for("react.element"),d=Symbol.for("react.fragment"),n=Object.prototype.hasOwnProperty,i=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c={key:!0,ref:!0,__self:!0,__source:!0};function q(e,t,a){var o,d={},l=null,p=null;for(o in void 0!==a&&(l=""+a),void 0!==t.key&&(l=""+t.key),void 0!==t.ref&&(p=t.ref),t)n.call(t,o)&&!c.hasOwnProperty(o)&&(d[o]=t[o]);if(e&&e.defaultProps)for(o in t=e.defaultProps)void 0===d[o]&&(d[o]=t[o]);return{$$typeof:s,type:e,key:l,ref:p,props:d,_owner:i.current}}t.Fragment=d,t.jsx=q,t.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,t,a){e.exports=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"./src/components/BaseCard/BaseCard.tsx"(e,t,a){a.d(t,{a:()=>n});var o=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),d=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function hasSlotContent(e){return null!=e&&"boolean"!=typeof e&&""!==e}let n=a("./src/utilities/forwardRef/index.ts").R(function BaseCardRender({ref:e,header:t,children:a,footer:n,className:i,headerClassName:c,bodyClassName:l,footerClassName:p,id:m,style:u,"aria-label":h,"aria-labelledby":y,"aria-describedby":f}){let b=(0,s.useId)(),x=`card-heading-${b}`,g=t?.({headingId:x}),j=n?.(),_=y??(hasSlotContent(g)?x:void 0),v=d.A("card-sa050XfJ9t",i);return(0,o.jsxs)("article",{ref:e,id:m,className:v,style:u,"aria-label":h,"aria-labelledby":_,"aria-describedby":f,children:[hasSlotContent(g)?(0,o.jsx)("div",{className:d.A("header-_YtLKgZsBg",c),children:g}):null,hasSlotContent(a)?(0,o.jsx)("div",{className:d.A("body-ZKwuov9urk",l),children:a}):null,hasSlotContent(j)?(0,o.jsx)("div",{className:d.A("footer-VHWFTIh8hj",p),children:j}):null]})})},"./src/utilities/forwardRef/index.ts"(e,t,a){var o=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let s=parseInt(o.version.split(".")[0],10)>=19;function forwardRef(e){return s?e:(0,o.forwardRef)((t,a)=>e({...t,ref:a??void 0}))}a.d(t,{},{R:forwardRef})}}]);