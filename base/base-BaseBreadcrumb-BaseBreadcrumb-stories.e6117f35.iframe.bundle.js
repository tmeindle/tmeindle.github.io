/*! LICENSE: base-BaseBreadcrumb-BaseBreadcrumb-stories.e6117f35.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_base||=[]).push([["up"],{"./src/base/BaseBreadcrumb/BaseBreadcrumb.stories.tsx"(e,a,t){t.r(a),t.d(a,{ChevronSeparator:()=>d,CustomSeparator:()=>i,Default:()=>m,ExplicitCurrent:()=>f,LongTrail:()=>p,SingleItem:()=>u,__namedExportsOrder:()=>h,default:()=>c});var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),n={list:"list-AYEOi72wg8",item:"item-Ne35FGABQk",separator:"separator-kD8LBkk2XS",link:"link-JOn1iaiFxz"};function DefaultLink({href:e,children:a,className:t,"aria-current":o}){return(0,s.jsx)("a",{href:e,className:t,"aria-current":o,children:a})}let l=t("./src/utilities/forwardRef/index.ts").R(function BaseBreadcrumbRender({ref:e,items:a,"aria-label":t="Breadcrumb",separator:l=()=>"/",linkComponent:c=DefaultLink,className:m,itemClassName:i}){let d=a.findIndex(e=>!0===e.current);return(0,s.jsx)("nav",{ref:e,"aria-label":t,className:o.A(n.nav,m),children:(0,s.jsx)("ol",{className:n.list,children:a.map((e,t)=>{let m=t===a.length-1,u=d>=0?t===d:!1!==e.current&&m;return(0,s.jsxs)("li",{className:o.A(n.item,i),children:[(0,s.jsx)(c,{href:e.href,className:n.link,"aria-current":u?"page":void 0,children:e.label()}),!m&&(0,s.jsx)("span",{className:n.separator,"aria-hidden":"true",children:l()})]},e.name)})})})});l.__docgenInfo={description:`Unstyled, accessible breadcrumb primitive.

Implements the [WAI-ARIA Breadcrumb Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/).

Renders a \`<nav>\` landmark containing an ordered list of links.
The first explicitly current item receives \`aria-current="page"\`. Otherwise the last
item receives it unless that item has \`current: false\`.

@example
\`\`\`tsx
<BaseBreadcrumb items={[
  { name: 'home', label: () => 'Home', href: '/' },
  { name: 'products', label: () => 'Products', href: '/products' },
  { name: 'widget', label: () => 'Widget', href: '/products/widget' },
]} />
\`\`\``,methods:[],displayName:"BaseBreadcrumb",props:{"aria-label":{defaultValue:{value:"'Breadcrumb'",computed:!1},required:!1},separator:{defaultValue:{value:"() => '/'",computed:!1},required:!1},linkComponent:{defaultValue:{value:`function DefaultLink({ href, children, className, 'aria-current': ariaCurrent }: BreadcrumbLinkProps) {
  return (
    <a href={href} className={className} aria-current={ariaCurrent}>
      {children}
    </a>
  );
}`,computed:!1},required:!1}}};var c={title:"Base/BaseBreadcrumb",component:l,tags:["autodocs"],parameters:{docs:{description:{component:"Unstyled, accessible breadcrumb primitive implementing the WAI-ARIA Breadcrumb Pattern. Renders a nav landmark with an ordered list of links."}}},args:{items:[{name:"home",label:()=>"Home",href:"/"},{name:"products",label:()=>"Products",href:"/products"},{name:"widgets",label:()=>"Widgets",href:"/products/widgets"}]}};let m={},i={args:{separator:()=>"›"}},d={args:{separator:()=>(0,s.jsx)("svg",{viewBox:"0 0 16 16",width:"12",height:"12",fill:"none",style:{margin:"0 4px"},children:(0,s.jsx)("path",{d:"M6 4l4 4-4 4",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})})}},u={args:{items:[{name:"home",label:()=>"Home",href:"/"}]}},p={args:{items:[{name:"home",label:()=>"Home",href:"/"},{name:"cat",label:()=>"Category",href:"/category"},{name:"sub",label:()=>"Subcategory",href:"/category/sub"},{name:"product",label:()=>"Product",href:"/category/sub/product"},{name:"detail",label:()=>"Detail",href:"/category/sub/product/detail"}]}},f={args:{items:[{name:"home",label:()=>"Home",href:"/"},{name:"products",label:()=>"Products",href:"/products",current:!0},{name:"widgets",label:()=>"Widgets",href:"/products/widgets"}]}},h=["Default","CustomSeparator","ChevronSeparator","SingleItem","LongTrail","ExplicitCurrent"];m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:"{}",...m.parameters?.docs?.source}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    separator: () => '›'
  }
}`,...i.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    separator: () => <svg viewBox="0 0 16 16" width="12" height="12" fill="none" style={{
      margin: '0 4px'
    }}>\r
        <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />\r
      </svg>
  }
}`,...d.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      name: 'home',
      label: () => 'Home',
      href: '/'
    }]
  }
}`,...u.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      name: 'home',
      label: () => 'Home',
      href: '/'
    }, {
      name: 'cat',
      label: () => 'Category',
      href: '/category'
    }, {
      name: 'sub',
      label: () => 'Subcategory',
      href: '/category/sub'
    }, {
      name: 'product',
      label: () => 'Product',
      href: '/category/sub/product'
    }, {
      name: 'detail',
      label: () => 'Detail',
      href: '/category/sub/product/detail'
    }]
  }
}`,...p.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      name: 'home',
      label: () => 'Home',
      href: '/'
    }, {
      name: 'products',
      label: () => 'Products',
      href: '/products',
      current: true
    }, {
      name: 'widgets',
      label: () => 'Widgets',
      href: '/products/widgets'
    }]
  }
}`,...f.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,t,s="";if("string"==typeof e||"number"==typeof e)s+=e;else if("object"==typeof e)if(Array.isArray(e)){var o=e.length;for(a=0;a<o;a++)e[a]&&(t=r(e[a]))&&(s&&(s+=" "),s+=t)}else for(t in e)e[t]&&(s&&(s+=" "),s+=t);return s}a.A=function clsx(){for(var e,a,t=0,s="",o=arguments.length;t<o;t++)(e=arguments[t])&&(a=r(e))&&(s&&(s+=" "),s+=a);return s}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=Symbol.for("react.element"),n=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,c=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,m={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,t){var s,n={},i=null,d=null;for(s in void 0!==t&&(i=""+t),void 0!==a.key&&(i=""+a.key),void 0!==a.ref&&(d=a.ref),a)l.call(a,s)&&!m.hasOwnProperty(s)&&(n[s]=a[s]);if(e&&e.defaultProps)for(s in a=e.defaultProps)void 0===n[s]&&(n[s]=a[s]);return{$$typeof:o,type:e,key:i,ref:d,props:n,_owner:c.current}}a.Fragment=n,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,t){e.exports=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"./src/utilities/forwardRef/index.ts"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let o=parseInt(s.version.split(".")[0],10)>=19;function forwardRef(e){return o?e:(0,s.forwardRef)((a,t)=>e({...a,ref:t??void 0}))}t.d(a,{},{R:forwardRef})}}]);