/*! LICENSE: components-Pagination-Pagination-stories.2c6dc6a9.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["gm"],{"./.storybook/Examples.module.scss"(e,a){a.A={grid:"grid-ivWUWQbQfl",example:"example-SWZfugahQT",matrix:"matrix-hcOamQxNhy",label:"label-QywK5amAgd"}},"./src/components/Pagination/Pagination.stories.tsx"(e,a,t){t.r(a),t.d(a,{DarkMode:()=>_,Default:()=>g,FewPages:()=>f,Large:()=>b,LightMode:()=>v,LocalizedIconControls:()=>P,ManyPages:()=>x,Showcase:()=>u,Small:()=>y,TextControls:()=>h,__namedExportsOrder:()=>C,default:()=>c});var n=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=t("./.storybook/Examples.tsx"),i=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),l=t("../ui-base/src/utilities/forwardRef/index.ts");function activatePaginationButton(e,a,{currentPage:t,totalPages:n,onPageChange:s}){let{currentTarget:o,nativeEvent:i}=e;if(e.defaultPrevented||i.defaultPrevented||o.matches(":disabled")||!i.composedPath().includes(o))return;let{page:l}=a;!a.isDisabled&&null!=l&&l!==t&&l>=1&&l<=n&&s(l)}function computeRange(e,a,t){let n=Math.min(t,10);if(a<=5+2*n)return Array.from({length:a},(e,a)=>a+1);let s=Math.max(e-n,1),o=Math.min(e+n,a),i=s>2,l=o<a-1;if(!i&&l)return[...Array.from({length:3+2*n},(e,a)=>a+1),"ellipsis",a];if(i&&!l){let e=3+2*n;return[1,"ellipsis",...Array.from({length:e},(t,n)=>a-e+n+1)]}return[1,"ellipsis",...Array.from({length:o-s+1},(e,a)=>s+a),"ellipsis",a]}let d=l.R(function BasePaginationRender({ref:e,currentPage:a,totalPages:t,onPageChange:o,siblingCount:i=1,renderItem:l,ellipsisLabel:d=()=>"…","aria-label":m="Pagination",className:p,style:c}){let u=(0,s.useMemo)(()=>computeRange(a,t,i),[a,t,i]),g=(0,s.useMemo)(()=>{let e=[];e.push({type:"previous",page:a>1?a-1:null,isCurrent:!1,isDisabled:a<=1,"aria-label":"Go to previous page"});let n=0;for(let t of u)"ellipsis"===t?(n+=1,e.push({type:"ellipsis",page:null,isCurrent:!1,isDisabled:!0,"aria-label":`Skipped pages (${n})`})):e.push({type:"page",page:t,isCurrent:t===a,isDisabled:!1,"aria-label":`Page ${t}`});return e.push({type:"next",page:a<t?a+1:null,isCurrent:!1,isDisabled:a>=t,"aria-label":"Go to next page"}),e},[u,a,t]),y=(0,s.useCallback)(e=>{if("ellipsis"===e.type)return(0,n.jsx)("span",{"aria-hidden":"true",children:d()});let s=e.page;return"previous"===e.type?s="‹":"next"===e.type&&(s="›"),(0,n.jsx)("button",{type:"button","aria-label":e["aria-label"],"aria-current":e.isCurrent?"page":void 0,disabled:e.isDisabled,onClick:n=>activatePaginationButton(n,e,{currentPage:a,totalPages:t,onPageChange:o}),children:s})},[d,a,t,o]),b=l??y;return(0,n.jsx)("nav",{ref:e,"aria-label":m,className:p,style:c,children:(0,n.jsx)("ul",{className:"list-l8tEDkur7U",children:g.map((e,a)=>{let t=e.type;return"page"===e.type?t=`page-${e.page}`:"ellipsis"===e.type&&(t=`ellipsis-${g[a-1]?.page===1?"start":"end"}`),(0,n.jsx)("li",{children:b(e)},t)})})})});d.__docgenInfo={description:'Unstyled accessible pagination primitive.\n\nImplements `role="navigation"` with `aria-label="Pagination"`, marking the\ncurrent page with `aria-current="page"`.\n\nRenders Previous / page items / Next controls. By default renders `<button>`\nelements; use `renderItem` for custom rendering (e.g. `<a>` links).\n\n@example\n```tsx\n<BasePagination\n  currentPage={3}\n  totalPages={10}\n  onPageChange={(page) => setPage(page)}\n/>\n```',methods:[],displayName:"BasePagination",props:{currentPage:{required:!0,tsType:{name:"number"},description:"Current page: positive 1-based safe integer within totalPages (or 1 when empty). Caller invariant."},totalPages:{required:!0,tsType:{name:"number"},description:"Total number of pages: a nonnegative safe integer (at most Number.MAX_SAFE_INTEGER). Caller invariant."},onPageChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(page: number) => void",signature:{arguments:[{type:{name:"number"},name:"page"}],return:{name:"void"}}},description:`Called when the user selects a different page.
Receives the 1-based safe-integer page number.`},siblingCount:{required:!1,tsType:{name:"number"},description:`Nonnegative safe integer request for sibling pages on each side of the current page.
The effective budget saturates at 10, yielding at most 25 range entries plus Previous/Next.
Safe-integer inputs are caller invariants; page numbers and totalPages are not coerced.
@default 1`,defaultValue:{value:"1",computed:!1}},renderItem:{required:!1,tsType:{name:"signature",type:"function",raw:"(item: PaginationItem) => ReactNode",signature:{arguments:[{type:{name:"PaginationItem"},name:"item"}],return:{name:"ReactNode"}}},description:"Render function for each page item. Receives the item descriptor and\nshould return a `<button>`, `<a>`, or similar interactive element.\n\nWhen not provided a default `<button>` is rendered for each item."},ellipsisLabel:{required:!1,tsType:{name:"signature",type:"function",raw:"() => ReactNode",signature:{arguments:[],return:{name:"ReactNode"}}},description:`Label used as the ellipsis placeholder.
@default '…'`,defaultValue:{value:"() => '…'",computed:!1}},"aria-label":{required:!1,tsType:{name:"string"},description:"Accessible label for the `<nav>` element.\n@default 'Pagination'",defaultValue:{value:"'Pagination'",computed:!1}},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the `<nav>` element."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles applied to the `<nav>` element."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLElement"}],raw:"Ref<HTMLElement>"},description:""}}};var m={pagination:"pagination-tqpn_MiBDk",button:"button-TMRH657rVh",ellipsis:"ellipsis-NvlUUF_Ozi","size-sm":"size-sm-ztKZhKqNtR",sizeSm:"size-sm-ztKZhKqNtR","size-md":"size-md-qpzyKHJsRY",sizeMd:"size-md-qpzyKHJsRY","size-lg":"size-lg-dBRBfQmrxS",sizeLg:"size-lg-dBRBfQmrxS"};let p=l.R(function PaginationRender({ref:e,size:a="md",className:t,style:s,previousControl:o={label:"Go to previous page",display:"icon"},nextControl:l={label:"Go to next page",display:"icon"},...p}){let c=i.A(m.pagination,m[`size-${a}`],t);return(0,n.jsx)(d,{ref:e,className:c,style:s,renderItem:e=>{let a;if("ellipsis"===e.type)return(0,n.jsx)("span",{className:m.ellipsis,"aria-hidden":"true",children:null!=p.ellipsisLabel?p.ellipsisLabel():"…"});"previous"===e.type?a=o:"next"===e.type&&(a=l);let t=e.page;if(a?.display==="icon"){let s="previous"===e.type?"‹":"›";t=(0,n.jsx)("span",{"aria-hidden":"true",children:a.icon?a.icon():s})}else a&&(t=a.label);return(0,n.jsx)("button",{type:"button",className:m.button,"aria-label":a?.label??e["aria-label"],"aria-current":e.isCurrent?"page":void 0,disabled:e.isDisabled,onClick:a=>activatePaginationButton(a,e,p),children:t})},...p})});function normalizeStoryPage(e,a){return a<=0?1:Math.min(Math.max(Math.trunc(e),1),Math.trunc(a))}function ControlledPagination({currentPage:e,onPageChange:a,...t}){let[o,i]=(0,s.useState)(e),l=normalizeStoryPage(o,t.totalPages);return(0,n.jsx)(p,{...t,currentPage:l,onPageChange:e=>{i(e),a?.(e)}})}p.__docgenInfo={description:`Styled pagination — wraps \`BasePagination\` with size-based styles.

@example
\`\`\`tsx
<Pagination
  currentPage={3}
  totalPages={20}
  onPageChange={(page) => setPage(page)}
  size="md"
/>
\`\`\``,methods:[],displayName:"Pagination",props:{size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"Size variant — controls font size and button dimensions. @default 'md'",defaultValue:{value:"'md'",computed:!1}},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the `<nav>` element."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles applied to the `<nav>` element."},previousControl:{required:!1,tsType:{name:"PaginationControl"},description:"Previous button content/name. Defaults to an icon named 'Go to previous page'.",defaultValue:{value:"{ label: 'Go to previous page', display: 'icon' }",computed:!1}},nextControl:{required:!1,tsType:{name:"PaginationControl"},description:"Next button content/name. Defaults to an icon named 'Go to next page'.",defaultValue:{value:"{ label: 'Go to next page', display: 'icon' }",computed:!1}},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLElement"}],raw:"Ref<HTMLElement>"},description:""}},composes:["Omit"]};var c={title:"Components/Pagination",component:p,tags:["autodocs"],args:{currentPage:1,totalPages:10,onPageChange:()=>void 0},render:({currentPage:e,...a})=>(0,n.jsx)(ControlledPagination,{currentPage:e,...a},e),argTypes:{currentPage:{control:{type:"number",min:1,max:Number.MAX_SAFE_INTEGER,step:1}},totalPages:{control:{type:"number",min:0,max:Number.MAX_SAFE_INTEGER,step:1}},size:{control:"select",options:["sm","md","lg"]},siblingCount:{control:{type:"number",min:0,max:10,step:1}}}};let u={name:"Pagination sizes",parameters:{controls:{disable:!0}},render:()=>(0,n.jsx)(o.J,{children:o.L.map(e=>(0,n.jsx)(o.R,{title:o.h(e),children:(0,n.jsx)(ControlledPagination,{size:e,currentPage:2,totalPages:5})},e))})},g={args:{currentPage:1,totalPages:10,size:"md"}},y={args:{currentPage:5,totalPages:20,size:"sm"}},b={args:{currentPage:3,totalPages:10,size:"lg"}},x={args:{currentPage:25,totalPages:50,size:"md",siblingCount:2}},f={args:{currentPage:2,totalPages:3,size:"md"}},h={args:{currentPage:2,totalPages:3,previousControl:{label:"Back"},nextControl:{label:"Forward"}}},P={args:{currentPage:2,totalPages:3,previousControl:{label:"Anterior",display:"icon"},nextControl:{label:"Siguiente",display:"icon"}}},v={globals:{theme:"light"},decorators:[e=>(0,n.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,n.jsx)(e,{})})]},_={globals:{theme:"dark"},decorators:[e=>(0,n.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,n.jsx)(e,{})})]},C=["Showcase","Default","Small","Large","ManyPages","FewPages","TextControls","LocalizedIconControls","LightMode","DarkMode"];u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Pagination sizes',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleGrid>\r
      {sizes.map(size => <Example key={size} title={exampleLabel(size)}>\r
          <ControlledPagination size={size} currentPage={2} totalPages={5} />\r
        </Example>)}\r
    </ExampleGrid>
}`,...u.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    currentPage: 1,
    totalPages: 10,
    size: 'md'
  }
}`,...g.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    currentPage: 5,
    totalPages: 20,
    size: 'sm'
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    currentPage: 3,
    totalPages: 10,
    size: 'lg'
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    currentPage: 25,
    totalPages: 50,
    size: 'md',
    siblingCount: 2
  }
}`,...x.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    currentPage: 2,
    totalPages: 3,
    size: 'md'
  }
}`,...f.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    currentPage: 2,
    totalPages: 3,
    previousControl: {
      label: 'Back'
    },
    nextControl: {
      label: 'Forward'
    }
  }
}`,...h.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    currentPage: 2,
    totalPages: 3,
    previousControl: {
      label: 'Anterior',
      display: 'icon'
    },
    nextControl: {
      label: 'Siguiente',
      display: 'icon'
    }
  }
}`,...P.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,t,n="";if("string"==typeof e||"number"==typeof e)n+=e;else if("object"==typeof e)if(Array.isArray(e)){var s=e.length;for(a=0;a<s;a++)e[a]&&(t=r(e[a]))&&(n&&(n+=" "),n+=t)}else for(t in e)e[t]&&(n&&(n+=" "),n+=t);return n}a.A=function clsx(){for(var e,a,t=0,n="",s=arguments.length;t<s;t++)(e=arguments[t])&&(a=r(e))&&(n&&(n+=" "),n+=a);return n}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,t){var n=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=Symbol.for("react.element"),o=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,l=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,d={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,t){var n,o={},m=null,p=null;for(n in void 0!==t&&(m=""+t),void 0!==a.key&&(m=""+a.key),void 0!==a.ref&&(p=a.ref),a)i.call(a,n)&&!d.hasOwnProperty(n)&&(o[n]=a[n]);if(e&&e.defaultProps)for(n in a=e.defaultProps)void 0===o[n]&&(o[n]=a[n]);return{$$typeof:s,type:e,key:m,ref:p,props:o,_owner:l.current}}a.Fragment=o,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,t){e.exports=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/utilities/forwardRef/index.ts"(e,a,t){var n=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let s=parseInt(n.version.split(".")[0],10)>=19;function forwardRef(e){return s?e:(0,n.forwardRef)((a,t)=>e({...a,ref:t??void 0}))}t.d(a,{},{R:forwardRef})},"./.storybook/Examples.tsx"(e,a,t){var n=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=t("./.storybook/Examples.module.scss");let i={sm:"Small",md:"Medium",lg:"Large",xl:"Extra large"};function exampleLabel(e){return i[e]??e.charAt(0).toUpperCase()+e.slice(1)}function ExampleGrid({children:e}){return(0,n.jsx)("div",{className:o.A.grid,children:e})}function Example({title:e,children:a}){return(0,n.jsxs)("section",{className:o.A.example,children:[(0,n.jsx)("h3",{className:o.A.label,children:e}),a]})}function ExampleMatrix({label:e,rowHeading:a,rows:t,columns:i,cell:l}){let d=(0,s.useId)();return(0,n.jsx)("div",{"aria-labelledby":d,className:o.A.matrix,role:"region",tabIndex:0,children:(0,n.jsxs)("table",{children:[(0,n.jsx)("caption",{id:d,children:e}),(0,n.jsx)("thead",{children:(0,n.jsxs)("tr",{children:[(0,n.jsx)("th",{scope:"col",children:a}),i.map(e=>(0,n.jsx)("th",{scope:"col",children:exampleLabel(e)},e))]})}),(0,n.jsx)("tbody",{children:t.map(e=>(0,n.jsxs)("tr",{children:[(0,n.jsx)("th",{scope:"row",children:exampleLabel(e)}),i.map(a=>(0,n.jsx)("td",{children:l(e,a)},a))]},e))})]})})}ExampleGrid.__docgenInfo={description:"",methods:[],displayName:"ExampleGrid",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""}}},Example.__docgenInfo={description:"",methods:[],displayName:"Example",props:{title:{required:!0,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}},ExampleMatrix.__docgenInfo={description:"",methods:[],displayName:"ExampleMatrix",props:{label:{required:!0,tsType:{name:"string"},description:""},rowHeading:{required:!0,tsType:{name:"string"},description:""},rows:{required:!0,tsType:{name:"Array",elements:[{name:"Row"}],raw:"readonly Row[]"},description:""},columns:{required:!0,tsType:{name:"Array",elements:[{name:"Column"}],raw:"readonly Column[]"},description:""},cell:{required:!0,tsType:{name:"signature",type:"function",raw:"(row: Row, column: Column) => ReactNode",signature:{arguments:[{type:{name:"Row"},name:"row"},{type:{name:"Column"},name:"column"}],return:{name:"ReactNode"}}},description:""}}},t.d(a,{},{J:ExampleGrid,L:["sm","md","lg"],R:Example,U:ExampleMatrix,h:exampleLabel})}}]);