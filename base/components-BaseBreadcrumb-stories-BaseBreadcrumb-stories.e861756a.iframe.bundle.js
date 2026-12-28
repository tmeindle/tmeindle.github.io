/*! LICENSE: components-BaseBreadcrumb-stories-BaseBreadcrumb-stories.e861756a.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_base||=[]).push([["k"],{"./src/components/BaseBreadcrumb/stories/BaseBreadcrumb.stories.tsx"(e,a,t){t.r(a),t.d(a,{ChevronSeparator:()=>i,CustomSeparator:()=>l,Default:()=>m,ExplicitCurrent:()=>p,LongTrail:()=>u,SingleItem:()=>d,__namedExportsOrder:()=>f,default:()=>c});var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),n={list:"list-jswszC_Tsc",item:"item-HcgKwzr62J",separator:"separator-FKQnG232ED",link:"link-tQrLClS5jw"};function DefaultLink({href:e,children:a,className:t,"aria-current":o}){return(0,s.jsx)("a",{href:e,className:t,"aria-current":o,children:a})}var c={title:"Base/BaseBreadcrumb",component:t("./src/utilities/forwardRef/index.ts").R(function BaseBreadcrumbRender({ref:e,items:a,"aria-label":t="Breadcrumb",separator:c=()=>"/",linkComponent:m=DefaultLink,className:l,itemClassName:i}){let d=a.findIndex(e=>!0===e.current);return(0,s.jsx)("nav",{ref:e,"aria-label":t,className:o.A(n.nav,l),children:(0,s.jsx)("ol",{className:n.list,children:a.map((e,t)=>{let l=t===a.length-1,u=d>=0?t===d:!1!==e.current&&l;return(0,s.jsxs)("li",{className:o.A(n.item,i),children:[(0,s.jsx)(m,{href:e.href,className:n.link,"aria-current":u?"page":void 0,children:e.label()}),!l&&(0,s.jsx)("span",{className:n.separator,"aria-hidden":"true",children:c()})]},e.name)})})})}),tags:["autodocs"],parameters:{docs:{description:{component:"Unstyled, accessible breadcrumb primitive implementing the WAI-ARIA Breadcrumb Pattern. Renders a nav landmark with an ordered list of links."}}},args:{items:[{name:"home",label:()=>"Home",href:"/"},{name:"products",label:()=>"Products",href:"/products"},{name:"widgets",label:()=>"Widgets",href:"/products/widgets"}]}};let m={},l={args:{separator:()=>"›"}},i={args:{separator:()=>(0,s.jsx)("svg",{viewBox:"0 0 16 16",width:"12",height:"12",fill:"none",style:{margin:"0 4px"},children:(0,s.jsx)("path",{d:"M6 4l4 4-4 4",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})})}},d={args:{items:[{name:"home",label:()=>"Home",href:"/"}]}},u={args:{items:[{name:"home",label:()=>"Home",href:"/"},{name:"cat",label:()=>"Category",href:"/category"},{name:"sub",label:()=>"Subcategory",href:"/category/sub"},{name:"product",label:()=>"Product",href:"/category/sub/product"},{name:"detail",label:()=>"Detail",href:"/category/sub/product/detail"}]}},p={args:{items:[{name:"home",label:()=>"Home",href:"/"},{name:"products",label:()=>"Products",href:"/products",current:!0},{name:"widgets",label:()=>"Widgets",href:"/products/widgets"}]}},f=["Default","CustomSeparator","ChevronSeparator","SingleItem","LongTrail","ExplicitCurrent"];m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:"{}",...m.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    separator: () => '›',
  },
}`,...l.parameters?.docs?.source}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    separator: () => (
      <svg viewBox="0 0 16 16" width="12" height="12" fill="none" style={{ margin: '0 4px' }}>
        <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
}`,...i.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{ name: 'home', label: () => 'Home', href: '/' }],
  },
}`,...d.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    items: [
      { name: 'home', label: () => 'Home', href: '/' },
      { name: 'cat', label: () => 'Category', href: '/category' },
      { name: 'sub', label: () => 'Subcategory', href: '/category/sub' },
      { name: 'product', label: () => 'Product', href: '/category/sub/product' },
      { name: 'detail', label: () => 'Detail', href: '/category/sub/product/detail' },
    ],
  },
}`,...u.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    items: [
      { name: 'home', label: () => 'Home', href: '/' },
      { name: 'products', label: () => 'Products', href: '/products', current: true },
      { name: 'widgets', label: () => 'Widgets', href: '/products/widgets' },
    ],
  },
}`,...p.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,t,s="";if("string"==typeof e||"number"==typeof e)s+=e;else if("object"==typeof e)if(Array.isArray(e)){var o=e.length;for(a=0;a<o;a++)e[a]&&(t=r(e[a]))&&(s&&(s+=" "),s+=t)}else for(t in e)e[t]&&(s&&(s+=" "),s+=t);return s}a.A=function clsx(){for(var e,a,t=0,s="",o=arguments.length;t<o;t++)(e=arguments[t])&&(a=r(e))&&(s&&(s+=" "),s+=a);return s}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=Symbol.for("react.element"),n=Symbol.for("react.fragment"),c=Object.prototype.hasOwnProperty,m=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,t){var s,n={},i=null,d=null;for(s in void 0!==t&&(i=""+t),void 0!==a.key&&(i=""+a.key),void 0!==a.ref&&(d=a.ref),a)c.call(a,s)&&!l.hasOwnProperty(s)&&(n[s]=a[s]);if(e&&e.defaultProps)for(s in a=e.defaultProps)void 0===n[s]&&(n[s]=a[s]);return{$$typeof:o,type:e,key:i,ref:d,props:n,_owner:m.current}}a.Fragment=n,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,t){e.exports=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"./src/utilities/forwardRef/index.ts"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let o=parseInt(s.version.split(".")[0],10)>=19;function forwardRef(e){return o?e:(0,s.forwardRef)((a,t)=>e({...a,ref:t??void 0}))}t.d(a,{},{R:forwardRef})}}]);