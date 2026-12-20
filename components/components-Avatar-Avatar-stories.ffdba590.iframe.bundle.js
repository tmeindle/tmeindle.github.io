/*! LICENSE: components-Avatar-Avatar-stories.ffdba590.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["e"],{"./.storybook/Examples.module.scss"(e,a){a.A={grid:"grid-ivWUWQbQfl",example:"example-SWZfugahQT",matrix:"matrix-hcOamQxNhy",label:"label-QywK5amAgd"}},"./src/components/Avatar/Avatar.stories.tsx"(e,a,t){t.r(a),t.d(a,{DarkMode:()=>j,Default:()=>f,ExtraLarge:()=>b,Large:()=>h,LightMode:()=>S,Showcase:()=>g,Small:()=>y,Square:()=>v,WithImage:()=>x,__namedExportsOrder:()=>_,default:()=>u});var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),n=t("./.storybook/Examples.tsx"),o=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),i=t("../ui-base/src/utilities/forwardRef/index.ts"),l=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let m="function"==typeof Intl.Segmenter?new Intl.Segmenter(void 0,{granularity:"grapheme"}):void 0;function subscribeToSegmenterCapability(){return()=>void 0}function getClientSegmenterCapability(){return m}function getServerSegmenterCapability(){}function firstInitial(e,a){return a?a.segment(e)[Symbol.iterator]().next().value?.segment??"":Array.from(e.normalize("NFC"))[0]??""}function getInitials(e,a){let t=e.trim().split(/\s+/);return(firstInitial(t[0],a)+(t.length>1?firstInitial(t[t.length-1],a):"")).toUpperCase()}let d=i.R(function BaseAvatarRender({ref:e,name:a,src:t,className:n,id:i,style:m,fallback:d}){let c=(0,l.useSyncExternalStore)(subscribeToSegmenterCapability,getClientSegmenterCapability,getServerSegmenterCapability),[p,u]=(0,l.useState)({src:t,failed:!1}),g=(0,l.useRef)(null);p.src!==t&&u({src:t,failed:!1});let f=(0,l.useCallback)(()=>{u(e=>e!==p||e.failed?e:{...e,failed:!0})},[p]);(0,l.useEffect)(function reconcileNativeImageDecode(){let e=g.current;if(!e||!t||p.src!==t||p.failed)return;let a=!0;return e.decode().catch(()=>{a&&g.current===e&&e.getAttribute("src")===t&&u(e=>e===p?{...e,failed:!0}:e)}),()=>{a=!1}},[p,t]);let x=t&&p.src===t&&!p.failed,v=a.trim().length>0,y=getInitials(a,c);return(0,s.jsx)("div",{ref:e,role:v?"img":void 0,"aria-label":v?a:void 0,"aria-hidden":!v||void 0,id:i,className:o.A("reset-de3lxSHym0",n),style:m,children:x?(0,s.jsx)("img",{ref:g,src:t,alt:"",className:"image-S1koexv9nI",onError:f},t):(0,s.jsx)("span",{"aria-hidden":"true",className:"fallback-CYsDz62vko",children:null!=d?d():y})})});d.__docgenInfo={description:`Unstyled accessible avatar primitive.

Renders a named image when \`name\` is meaningful and a decorative avatar
otherwise. Displays an image when \`src\` is provided, falling back to initials
on error or when omitted.

@see ./docs/adr/0001-base-avatar.md`,methods:[],displayName:"BaseAvatar",props:{name:{required:!0,tsType:{name:"string"},description:"Full name used for the accessible name and initials fallback. Blank names make the avatar decorative."},src:{required:!1,tsType:{name:"string"},description:"Image URL. Falls back to initials when omitted or on load error."},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the root `<div>`."},id:{required:!1,tsType:{name:"string"},description:"HTML `id` attribute."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles on the root `<div>`."},fallback:{required:!1,tsType:{name:"signature",type:"function",raw:"() => ReactNode",signature:{arguments:[],return:{name:"ReactNode"}}},description:"Custom fallback content instead of auto-generated initials."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLDivElement"}],raw:"Ref<HTMLDivElement>"},description:""}}};var c={avatar:"avatar-oXlTqGzBJB",circle:"circle-p5O2Sccwj3",square:"square-MXMi9qQljM",sm:"sm-bYsPVDvdDw",md:"md-wDfj48a0VH",lg:"lg-fK1UMWcg8S",xl:"xl-m2lYFno8cc"};let p=i.R(function AvatarRender({ref:e,variant:a="circle",size:t="md",className:n,...i}){let l=o.A(c.avatar,c[a],c[t],n);return(0,s.jsx)(d,{ref:e,...i,className:l})});p.__docgenInfo={description:"Styled avatar component. ARIA logic lives in BaseAvatar.",methods:[],displayName:"Avatar",props:{name:{required:!0,tsType:{name:"string"},description:"Full name used for the accessible name and initials fallback. Blank names make the avatar decorative."},src:{required:!1,tsType:{name:"string"},description:"Image URL. Falls back to initials when omitted or on load error."},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the root `<div>`."},id:{required:!1,tsType:{name:"string"},description:"HTML `id` attribute."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles on the root `<div>`."},fallback:{required:!1,tsType:{name:"signature",type:"function",raw:"() => ReactNode",signature:{arguments:[],return:{name:"ReactNode"}}},description:"Custom fallback content instead of auto-generated initials."},variant:{required:!1,tsType:{name:"union",raw:"'circle' | 'square'",elements:[{name:"literal",value:"'circle'"},{name:"literal",value:"'square'"}]},description:"Shape of the avatar. @default 'circle'",defaultValue:{value:"'circle'",computed:!1}},size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md' | 'lg' | 'xl'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"},{name:"literal",value:"'xl'"}]},description:"Size of the avatar. @default 'md'",defaultValue:{value:"'md'",computed:!1}},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLDivElement"}],raw:"Ref<HTMLDivElement>"},description:""}}};var u={title:"Components/Avatar",component:p,tags:["autodocs"],argTypes:{variant:{control:"select",options:["circle","square"]},size:{control:"select",options:["sm","md","lg","xl"]},name:{control:"text"},src:{control:"text"}},args:{name:"Jane Doe"}};let g={name:"Variants and sizes",parameters:{controls:{disable:!0}},render:()=>(0,s.jsx)(n.U,{label:"Avatar comparison",rowHeading:"Variant",rows:["circle","square"],columns:["sm","md","lg","xl"],cell:(e,a)=>(0,s.jsx)(p,{name:"Avery Chen",variant:e,size:a})})},f={args:{name:"Jane Doe"}},x={args:{name:"Jane Doe",src:"https://i.pravatar.cc/150?u=jane"}},v={args:{name:"Jane Doe",variant:"square"}},y={args:{name:"Jane Doe",size:"sm"}},h={args:{name:"Jane Doe",size:"lg"}},b={args:{name:"Jane Doe",size:"xl"}},S={globals:{theme:"light"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]},j={globals:{theme:"dark"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]},_=["Showcase","Default","WithImage","Square","Small","Large","ExtraLarge","LightMode","DarkMode"];g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Variants and sizes',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleMatrix label="Avatar comparison" rowHeading="Variant" rows={['circle', 'square'] as const} columns={['sm', 'md', 'lg', 'xl'] as const} cell={(variant, size) => <Avatar name="Avery Chen" variant={variant} size={size} />} />
}`,...g.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Jane Doe'
  }
}`,...f.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Jane Doe',
    src: 'https://i.pravatar.cc/150?u=jane'
  }
}`,...x.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Jane Doe',
    variant: 'square'
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Jane Doe',
    size: 'sm'
  }
}`,...y.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Jane Doe',
    size: 'lg'
  }
}`,...h.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Jane Doe',
    size: 'xl'
  }
}`,...b.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,t,s="";if("string"==typeof e||"number"==typeof e)s+=e;else if("object"==typeof e)if(Array.isArray(e)){var n=e.length;for(a=0;a<n;a++)e[a]&&(t=r(e[a]))&&(s&&(s+=" "),s+=t)}else for(t in e)e[t]&&(s&&(s+=" "),s+=t);return s}a.A=function clsx(){for(var e,a,t=0,s="",n=arguments.length;t<n;t++)(e=arguments[t])&&(a=r(e))&&(s&&(s+=" "),s+=a);return s}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=Symbol.for("react.element"),o=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,l=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,m={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,t){var s,o={},d=null,c=null;for(s in void 0!==t&&(d=""+t),void 0!==a.key&&(d=""+a.key),void 0!==a.ref&&(c=a.ref),a)i.call(a,s)&&!m.hasOwnProperty(s)&&(o[s]=a[s]);if(e&&e.defaultProps)for(s in a=e.defaultProps)void 0===o[s]&&(o[s]=a[s]);return{$$typeof:n,type:e,key:d,ref:c,props:o,_owner:l.current}}a.Fragment=o,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,t){e.exports=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/utilities/forwardRef/index.ts"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let n=parseInt(s.version.split(".")[0],10)>=19;function forwardRef(e){return n?e:(0,s.forwardRef)((a,t)=>e({...a,ref:t??void 0}))}t.d(a,{},{R:forwardRef})},"./.storybook/Examples.tsx"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),n=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=t("./.storybook/Examples.module.scss");let i={sm:"Small",md:"Medium",lg:"Large",xl:"Extra large"};function exampleLabel(e){return i[e]??e.charAt(0).toUpperCase()+e.slice(1)}function ExampleGrid({children:e}){return(0,s.jsx)("div",{className:o.A.grid,children:e})}function Example({title:e,children:a}){return(0,s.jsxs)("section",{className:o.A.example,children:[(0,s.jsx)("h3",{className:o.A.label,children:e}),a]})}function ExampleMatrix({label:e,rowHeading:a,rows:t,columns:i,cell:l}){let m=(0,n.useId)();return(0,s.jsx)("div",{"aria-labelledby":m,className:o.A.matrix,role:"region",tabIndex:0,children:(0,s.jsxs)("table",{children:[(0,s.jsx)("caption",{id:m,children:e}),(0,s.jsx)("thead",{children:(0,s.jsxs)("tr",{children:[(0,s.jsx)("th",{scope:"col",children:a}),i.map(e=>(0,s.jsx)("th",{scope:"col",children:exampleLabel(e)},e))]})}),(0,s.jsx)("tbody",{children:t.map(e=>(0,s.jsxs)("tr",{children:[(0,s.jsx)("th",{scope:"row",children:exampleLabel(e)}),i.map(a=>(0,s.jsx)("td",{children:l(e,a)},a))]},e))})]})})}ExampleGrid.__docgenInfo={description:"",methods:[],displayName:"ExampleGrid",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""}}},Example.__docgenInfo={description:"",methods:[],displayName:"Example",props:{title:{required:!0,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}},ExampleMatrix.__docgenInfo={description:"",methods:[],displayName:"ExampleMatrix",props:{label:{required:!0,tsType:{name:"string"},description:""},rowHeading:{required:!0,tsType:{name:"string"},description:""},rows:{required:!0,tsType:{name:"Array",elements:[{name:"Row"}],raw:"readonly Row[]"},description:""},columns:{required:!0,tsType:{name:"Array",elements:[{name:"Column"}],raw:"readonly Column[]"},description:""},cell:{required:!0,tsType:{name:"signature",type:"function",raw:"(row: Row, column: Column) => ReactNode",signature:{arguments:[{type:{name:"Row"},name:"row"},{type:{name:"Column"},name:"column"}],return:{name:"ReactNode"}}},description:""}}},t.d(a,{},{J:ExampleGrid,L:["sm","md","lg"],R:Example,U:ExampleMatrix,h:exampleLabel})}}]);