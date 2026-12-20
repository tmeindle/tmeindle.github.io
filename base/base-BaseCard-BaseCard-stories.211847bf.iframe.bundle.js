/*! LICENSE: base-BaseCard-BaseCard-stories.211847bf.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_base||=[]).push([[8],{"./src/base/BaseCard/BaseCard.stories.tsx"(e,t,a){a.r(t);var s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");t.default={title:"Base/BaseCard",component:a("./src/base/BaseCard/BaseCard.tsx").a,tags:["autodocs"],argTypes:{"aria-label":{control:"text",description:"Accessible label for the card"},"aria-describedby":{control:"text",description:"ID of element describing the card"}},decorators:[e=>(0,s.jsx)("div",{style:{padding:"2rem",background:"var(--ui-color-background)",color:"var(--ui-color-text-primary)"},children:(0,s.jsx)(e,{})})]};let n={args:{header:({headingId:e})=>(0,s.jsx)("h3",{id:e,children:"Card Title"}),children:(0,s.jsx)("p",{children:"This is the card body content. It can contain any React nodes."}),footer:()=>(0,s.jsx)("small",{children:"Last updated: March 2026"})}},d={args:{header:({headingId:e})=>(0,s.jsx)("h3",{id:e,children:"Header Only Card"})}},o={args:{header:({headingId:e})=>(0,s.jsx)("h3",{id:e,children:"Actions without body content"}),children:void 0,footer:()=>(0,s.jsx)("button",{type:"button",children:"Open details"})}},i={args:{"aria-label":"Status card",children:(0,s.jsx)("p",{children:"Body content without a header — uses aria-label instead."})}},l={args:{header:({headingId:e})=>(0,s.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[(0,s.jsx)("h3",{id:e,children:"Product Name"}),(0,s.jsx)("span",{children:"$29.99"})]}),children:(0,s.jsx)("p",{children:"A detailed product description that explains features and benefits of this item."}),footer:()=>(0,s.jsxs)("div",{style:{display:"flex",gap:"0.5rem"},children:[(0,s.jsx)("button",{type:"button",children:"Add to Cart"}),(0,s.jsx)("button",{type:"button",children:"Details"})]})}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    header: ({
      headingId
    }) => <h3 id={headingId}>Card Title</h3>,
    children: <p>This is the card body content. It can contain any React nodes.</p>,
    footer: () => <small>Last updated: March 2026</small>
  }
}`,...n.parameters?.docs?.source},description:{story:"Basic card with header, body, and footer — no styling.\r\nThe `<article>` is linked to its heading via `aria-labelledby`.",...n.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    header: ({
      headingId
    }) => <h3 id={headingId}>Header Only Card</h3>
  }
}`,...d.parameters?.docs?.source},description:{story:"Card with header only.",...d.parameters?.docs?.description}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    header: ({
      headingId
    }) => <h3 id={headingId}>Actions without body content</h3>,
    children: undefined,
    footer: () => <button type="button">Open details</button>
  }
}`,...o.parameters?.docs?.source},description:{story:"Card with a heading and actions and no body slot.",...o.parameters?.docs?.description}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Status card',
    children: <p>Body content without a header — uses aria-label instead.</p>
  }
}`,...i.parameters?.docs?.source},description:{story:"Card with body content only and an explicit aria-label.",...i.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    header: ({
      headingId
    }) => <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>\r
        <h3 id={headingId}>Product Name</h3>\r
        <span>$29.99</span>\r
      </div>,
    children: <p>A detailed product description that explains features and benefits of this item.</p>,
    footer: () => <div style={{
      display: 'flex',
      gap: '0.5rem'
    }}>\r
        <button type="button">Add to Cart</button>\r
        <button type="button">Details</button>\r
      </div>
  }
}`,...l.parameters?.docs?.source},description:{story:"Card with all slots filled.",...l.parameters?.docs?.description}}},a.d(t,{},{BodyOnly:i,Default:n,FullCard:l,HeaderAndFooterOnly:o,HeaderOnly:d,__namedExportsOrder:["Default","HeaderOnly","HeaderAndFooterOnly","BodyOnly","FullCard"]})},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,t){function r(e){var t,a,s="";if("string"==typeof e||"number"==typeof e)s+=e;else if("object"==typeof e)if(Array.isArray(e)){var n=e.length;for(t=0;t<n;t++)e[t]&&(a=r(e[t]))&&(s&&(s+=" "),s+=a)}else for(a in e)e[a]&&(s&&(s+=" "),s+=a);return s}t.A=function clsx(){for(var e,t,a=0,s="",n=arguments.length;a<n;a++)(e=arguments[a])&&(t=r(e))&&(s&&(s+=" "),s+=t);return s}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,t,a){var s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=Symbol.for("react.element"),d=Symbol.for("react.fragment"),o=Object.prototype.hasOwnProperty,i=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function q(e,t,a){var s,d={},c=null,p=null;for(s in void 0!==a&&(c=""+a),void 0!==t.key&&(c=""+t.key),void 0!==t.ref&&(p=t.ref),t)o.call(t,s)&&!l.hasOwnProperty(s)&&(d[s]=t[s]);if(e&&e.defaultProps)for(s in t=e.defaultProps)void 0===d[s]&&(d[s]=t[s]);return{$$typeof:n,type:e,key:c,ref:p,props:d,_owner:i.current}}t.Fragment=d,t.jsx=q,t.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,t,a){e.exports=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"./src/base/BaseCard/BaseCard.tsx"(e,t,a){a.d(t,{a:()=>o});var s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),d=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function hasSlotContent(e){return null!=e&&"boolean"!=typeof e&&""!==e}let o=a("./src/utilities/forwardRef/index.ts").R(function BaseCardRender({ref:e,header:t,children:a,footer:o,className:i,headerClassName:l,bodyClassName:c,footerClassName:p,id:m,style:u,"aria-label":h,"aria-labelledby":y,"aria-describedby":f}){let b=(0,n.useId)(),g=`card-heading-${b}`,x=t?.({headingId:g}),C=o?.(),j=y??(hasSlotContent(x)?g:void 0),_=d.A("card-cKCR8AQnDg",i);return(0,s.jsxs)("article",{ref:e,id:m,className:_,style:u,"aria-label":h,"aria-labelledby":j,"aria-describedby":f,children:[hasSlotContent(x)?(0,s.jsx)("div",{className:d.A("header-aTV6c1hIds",l),children:x}):null,hasSlotContent(a)?(0,s.jsx)("div",{className:d.A("body-FhQVRMQFaE",c),children:a}):null,hasSlotContent(C)?(0,s.jsx)("div",{className:d.A("footer-hxgupUArA8",p),children:C}):null]})});o.__docgenInfo={description:"Unstyled accessible card primitive.\n\nRenders an `<article>` element with `aria-labelledby` linked to the heading\ninside the card. Provides `header`, `children` (body), and `footer` slots.\n\nConsumers control the heading level by rendering their own heading element\ninside the `header` render function and applying the provided `headingId`.\n\n@see https://inclusive-components.design/cards/",methods:[],displayName:"BaseCard",props:{header:{required:!1,tsType:{name:"signature",type:"function",raw:"(props: BaseCardHeaderProps) => ReactNode",signature:{arguments:[{type:{name:"BaseCardHeaderProps"},name:"props"}],return:{name:"ReactNode"}}},description:"Render function for the card header. Receives `{ headingId }` which must\nbe applied to the heading element so the card is labelled by its title."},children:{required:!1,tsType:{name:"ReactNode"},description:"Card body content."},footer:{required:!1,tsType:{name:"signature",type:"function",raw:"() => ReactNode",signature:{arguments:[],return:{name:"ReactNode"}}},description:"Render function for optional footer content (actions, metadata)."},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the `<article>` element."},headerClassName:{required:!1,tsType:{name:"string"},description:"CSS class applied to the header wrapper."},bodyClassName:{required:!1,tsType:{name:"string"},description:"CSS class applied to the body wrapper."},footerClassName:{required:!1,tsType:{name:"string"},description:"CSS class applied to the footer wrapper."},id:{required:!1,tsType:{name:"string"},description:"HTML `id` attribute."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles applied to the `<article>` element."},"aria-label":{required:!1,tsType:{name:"string"},description:""},"aria-labelledby":{required:!1,tsType:{name:"string"},description:""},"aria-describedby":{required:!1,tsType:{name:"string"},description:""},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLElement"}],raw:"Ref<HTMLElement>"},description:""}}}},"./src/utilities/forwardRef/index.ts"(e,t,a){var s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let n=parseInt(s.version.split(".")[0],10)>=19;function forwardRef(e){return n?e:(0,s.forwardRef)((t,a)=>e({...t,ref:a??void 0}))}a.d(t,{},{R:forwardRef})}}]);