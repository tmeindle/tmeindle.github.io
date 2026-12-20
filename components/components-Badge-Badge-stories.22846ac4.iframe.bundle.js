/*! LICENSE: components-Badge-Badge-stories.22846ac4.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["l"],{"./.storybook/Examples.module.scss"(e,a){a.A={grid:"grid-ivWUWQbQfl",example:"example-SWZfugahQT",matrix:"matrix-hcOamQxNhy",label:"label-QywK5amAgd"}},"./src/components/Badge/Badge.stories.tsx"(e,a,t){t.r(a),t.d(a,{Danger:()=>v,DarkMode:()=>T,Default:()=>g,DotDanger:()=>_,DotDefault:()=>S,DotSuccess:()=>j,Info:()=>h,Large:()=>w,LightMode:()=>R,LiveBadge:()=>D,Medium:()=>y,Showcase:()=>p,Small:()=>x,Success:()=>f,Warning:()=>b,__namedExportsOrder:()=>B,default:()=>u});var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=t("./.storybook/Examples.tsx"),i=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),d=t("../ui-base/src/utilities/forwardRef/index.ts");let l=d.R(function BaseBadgeRender({ref:e,children:a,className:t,id:o,style:n,"aria-label":d,"aria-hidden":l,role:c}){let m=i.A("reset-NIVZJqZREg",t),u=d?.trim()?d:void 0;return(0,s.jsx)("div",{ref:e,id:o,className:m,style:n,"aria-label":u,"aria-hidden":l,role:c??(u?"img":void 0),children:a})});l.__docgenInfo={description:`Unstyled accessible badge primitive.

Renders a \`<div>\` element for non-interactive status indicators such as
unread counts, colored status dots, and trending arrows.
Place it where flow content is allowed, such as a div or list item.

- Non-interactive: does not accept focus or respond to pointer events.
- Use \`role="status"\` for dynamic badges that update (implies \`aria-live="polite"\`).
- Use \`aria-hidden="true"\` for decorative badges that duplicate text content.
- Use \`aria-label\` when badge content is non-text (icons, dots).

@see https://www.w3.org/WAI/ARIA/apg/patterns/alert/
@see https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/status_role`,methods:[],displayName:"BaseBadge",props:{children:{required:!1,tsType:{name:"ReactNode"},description:"Badge content (number, text, icon, or status dot)."},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the `<div>` element."},id:{required:!1,tsType:{name:"string"},description:"HTML `id` attribute."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles applied to the `<div>` element."},"aria-label":{required:!1,tsType:{name:"string"},description:'Accessible label for non-text badge content (icons, dots).\nWhen badge content is a visible number or text, omit this — the content\nitself serves as the label. A labelled static badge gets `role="img"`\nunless an explicit role (such as `status`) is supplied. Blank labels are\nomitted and do not generate an image role.'},"aria-hidden":{required:!1,tsType:{name:"union",raw:"boolean | 'true' | 'false'",elements:[{name:"boolean"},{name:"literal",value:"'true'"},{name:"literal",value:"'false'"}]},description:`Hides the badge from the accessibility tree.
Use for purely decorative indicators that duplicate information
already available in text.`},role:{required:!1,tsType:{name:"string"},description:`ARIA role. Set to \`"status"\` for badges whose content updates dynamically
(e.g., unread counts) to expose polite live-region semantics. Delivered
announcements depend on the browser and assistive technology.
Omit for static badges.`},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLDivElement"}],raw:"Ref<HTMLDivElement>"},description:""}}};var c={badge:"badge-gtxv4j7Oq_",sm:"sm-XUhxA902Qb",md:"md-rA5TFRLotq",lg:"lg-Kwlq4T7tUI",default:"default-EhdIpHoPE3",info:"info-OuxHzoBaqw",success:"success-mLs6NIeFw0",warning:"warning-udsahT3r8c",danger:"danger-wyYJlAg4bh",dot:"dot-LOuXwc53ZT"};let m=d.R(function BadgeRender({ref:e,variant:a="default",size:t="md",dot:o=!1,className:n,children:d,...m}){let u=i.A(c.badge,c[a],o?c.dot:c[t],n);return(0,s.jsx)(l,{ref:e,...m,className:u,children:o?null:d})});m.__docgenInfo={description:`Styled badge for non-interactive status indicators.
Renders a div; place it in a container that accepts flow content.
ARIA logic lives in BaseBadge.`,methods:[],displayName:"Badge",props:{children:{required:!1,tsType:{name:"ReactNode"},description:"Badge content (number, text, icon, or status dot)."},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the `<div>` element."},id:{required:!1,tsType:{name:"string"},description:"HTML `id` attribute."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles applied to the `<div>` element."},"aria-label":{required:!1,tsType:{name:"string"},description:'Accessible label for non-text badge content (icons, dots).\nWhen badge content is a visible number or text, omit this — the content\nitself serves as the label. A labelled static badge gets `role="img"`\nunless an explicit role (such as `status`) is supplied. Blank labels are\nomitted and do not generate an image role.'},"aria-hidden":{required:!1,tsType:{name:"union",raw:"boolean | 'true' | 'false'",elements:[{name:"boolean"},{name:"literal",value:"'true'"},{name:"literal",value:"'false'"}]},description:`Hides the badge from the accessibility tree.
Use for purely decorative indicators that duplicate information
already available in text.`},role:{required:!1,tsType:{name:"string"},description:`ARIA role. Set to \`"status"\` for badges whose content updates dynamically
(e.g., unread counts) to expose polite live-region semantics. Delivered
announcements depend on the browser and assistive technology.
Omit for static badges.`},variant:{required:!1,tsType:{name:"union",raw:"'default' | 'info' | 'success' | 'warning' | 'danger'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'info'"},{name:"literal",value:"'success'"},{name:"literal",value:"'warning'"},{name:"literal",value:"'danger'"}]},description:"Color variant of the badge. @default 'default'",defaultValue:{value:"'default'",computed:!1}},size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"Size of the badge. @default 'md'",defaultValue:{value:"'md'",computed:!1}},dot:{required:!1,tsType:{name:"boolean"},description:`Renders the badge as a small colored dot with no content.
When color conveys meaning, also provide visible text or another non-color
cue. An accessible label alone does not provide that visible distinction.
Label meaningful dots, or use aria-hidden when nearby text provides their
accessible meaning. In forced colors, every variant uses CanvasText.`,defaultValue:{value:"false",computed:!1}},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLDivElement"}],raw:"Ref<HTMLDivElement>"},description:""}}};var u={title:"Components/Badge",component:m,tags:["autodocs"],argTypes:{variant:{control:"select",options:["default","info","success","warning","danger"],description:"Color variant",table:{defaultValue:{summary:"default"}}},size:{control:"select",options:["sm","md","lg"],description:"Size of the badge",table:{defaultValue:{summary:"md"}}},dot:{control:"boolean",description:"Content-free dot. Color-coded meaning needs visible text or another non-color cue. Label meaningful dots; hide decorative dots. Forced colors use CanvasText.",table:{defaultValue:{summary:"false"}}},children:{control:"text",description:"Badge content"}},args:{children:"5"}};let p={name:"Variants and sizes",parameters:{controls:{disable:!0}},render:()=>(0,s.jsx)(n.U,{label:"Badge comparison",rowHeading:"Variant",rows:["default","info","success","warning","danger"],columns:n.L,cell:(e,a)=>(0,s.jsx)(m,{variant:e,size:a,children:{default:"Draft",info:"Scheduled",success:"Ready",warning:"In review",danger:"Blocked"}[e]})})},g={args:{variant:"default",children:"3"}},h={args:{variant:"info",children:"New"}},f={args:{variant:"success",children:"✓","aria-label":"Complete"}},b={args:{variant:"warning",children:"!","aria-label":"Warning"}},v={args:{variant:"danger",children:"99+"}},x={args:{size:"sm",children:"2"}},y={args:{size:"md",children:"5"}},w={args:{size:"lg",children:"12"}};function DotBadgeDemo({"aria-label":e,...a}){return(0,s.jsxs)("div",{children:[(0,s.jsx)(m,{...a,"aria-label":e})," ",(0,s.jsx)("span",{"aria-hidden":"true",children:e})]})}let S={name:"Dot (default)",args:{dot:!0,variant:"default","aria-label":"Status indicator"},render:DotBadgeDemo},j={name:"Dot (success)",args:{dot:!0,variant:"success","aria-label":"Online"},render:DotBadgeDemo},_={name:"Dot (danger)",args:{dot:!0,variant:"danger","aria-label":"Offline"},render:DotBadgeDemo};function LiveBadgeDemo(){let[e,a]=(0,o.useState)(7);return(0,s.jsxs)("div",{children:[(0,s.jsx)("button",{type:"button",onClick:()=>a(e=>e+1),children:"Update unread notifications"}),(0,s.jsx)("div",{children:(0,s.jsxs)(m,{variant:"danger",role:"status",children:[e," unread notifications"]})})]})}let D={name:"Live region (role=status)",render:()=>(0,s.jsx)(LiveBadgeDemo,{})},R={globals:{theme:"light"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]},T={globals:{theme:"dark"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]},B=["Showcase","Default","Info","Success","Warning","Danger","Small","Medium","Large","DotDefault","DotSuccess","DotDanger","LiveBadge","LightMode","DarkMode"];p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Variants and sizes',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleMatrix label="Badge comparison" rowHeading="Variant" rows={['default', 'info', 'success', 'warning', 'danger'] as const} columns={sizes} cell={(variant, size) => <Badge variant={variant} size={size}>\r
          {{
      default: 'Draft',
      info: 'Scheduled',
      success: 'Ready',
      warning: 'In review',
      danger: 'Blocked'
    }[variant]}\r
        </Badge>} />
}`,...p.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'default',
    children: '3'
  }
}`,...g.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'info',
    children: 'New'
  }
}`,...h.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'success',
    children: '✓',
    'aria-label': 'Complete'
  }
}`,...f.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'warning',
    children: '!',
    'aria-label': 'Warning'
  }
}`,...b.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'danger',
    children: '99+'
  }
}`,...v.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    children: '2'
  }
}`,...x.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'md',
    children: '5'
  }
}`,...y.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    children: '12'
  }
}`,...w.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Dot (default)',
  args: {
    dot: true,
    variant: 'default',
    'aria-label': 'Status indicator'
  },
  render: DotBadgeDemo
}`,...S.parameters?.docs?.source},description:{story:`Dot badge renders as a small colored circle with no content.\r
Color-coded meaning also needs visible text or another non-color cue.\r
Each example shows its accessible label as visible text, hidden from the\r
accessibility tree so the dot supplies the name once. Every dot variant uses\r
CanvasText in forced colors, while the text preserves the status distinction.`,...S.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Dot (success)',
  args: {
    dot: true,
    variant: 'success',
    'aria-label': 'Online'
  },
  render: DotBadgeDemo
}`,...j.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Dot (danger)',
  args: {
    dot: true,
    variant: 'danger',
    'aria-label': 'Offline'
  },
  render: DotBadgeDemo
}`,..._.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Live region (role=status)',
  render: () => <LiveBadgeDemo />
}`,...D.parameters?.docs?.source},description:{story:'Badge with `role="status"` for announcing dynamic count updates.',...D.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
}`,...T.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,t,s="";if("string"==typeof e||"number"==typeof e)s+=e;else if("object"==typeof e)if(Array.isArray(e)){var o=e.length;for(a=0;a<o;a++)e[a]&&(t=r(e[a]))&&(s&&(s+=" "),s+=t)}else for(t in e)e[t]&&(s&&(s+=" "),s+=t);return s}a.A=function clsx(){for(var e,a,t=0,s="",o=arguments.length;t<o;t++)(e=arguments[t])&&(a=r(e))&&(s&&(s+=" "),s+=a);return s}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=Symbol.for("react.element"),n=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,d=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,t){var s,n={},c=null,m=null;for(s in void 0!==t&&(c=""+t),void 0!==a.key&&(c=""+a.key),void 0!==a.ref&&(m=a.ref),a)i.call(a,s)&&!l.hasOwnProperty(s)&&(n[s]=a[s]);if(e&&e.defaultProps)for(s in a=e.defaultProps)void 0===n[s]&&(n[s]=a[s]);return{$$typeof:o,type:e,key:c,ref:m,props:n,_owner:d.current}}a.Fragment=n,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,t){e.exports=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/utilities/forwardRef/index.ts"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let o=parseInt(s.version.split(".")[0],10)>=19;function forwardRef(e){return o?e:(0,s.forwardRef)((a,t)=>e({...a,ref:t??void 0}))}t.d(a,{},{R:forwardRef})},"./.storybook/Examples.tsx"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=t("./.storybook/Examples.module.scss");let i={sm:"Small",md:"Medium",lg:"Large",xl:"Extra large"};function exampleLabel(e){return i[e]??e.charAt(0).toUpperCase()+e.slice(1)}function ExampleGrid({children:e}){return(0,s.jsx)("div",{className:n.A.grid,children:e})}function Example({title:e,children:a}){return(0,s.jsxs)("section",{className:n.A.example,children:[(0,s.jsx)("h3",{className:n.A.label,children:e}),a]})}function ExampleMatrix({label:e,rowHeading:a,rows:t,columns:i,cell:d}){let l=(0,o.useId)();return(0,s.jsx)("div",{"aria-labelledby":l,className:n.A.matrix,role:"region",tabIndex:0,children:(0,s.jsxs)("table",{children:[(0,s.jsx)("caption",{id:l,children:e}),(0,s.jsx)("thead",{children:(0,s.jsxs)("tr",{children:[(0,s.jsx)("th",{scope:"col",children:a}),i.map(e=>(0,s.jsx)("th",{scope:"col",children:exampleLabel(e)},e))]})}),(0,s.jsx)("tbody",{children:t.map(e=>(0,s.jsxs)("tr",{children:[(0,s.jsx)("th",{scope:"row",children:exampleLabel(e)}),i.map(a=>(0,s.jsx)("td",{children:d(e,a)},a))]},e))})]})})}ExampleGrid.__docgenInfo={description:"",methods:[],displayName:"ExampleGrid",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""}}},Example.__docgenInfo={description:"",methods:[],displayName:"Example",props:{title:{required:!0,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}},ExampleMatrix.__docgenInfo={description:"",methods:[],displayName:"ExampleMatrix",props:{label:{required:!0,tsType:{name:"string"},description:""},rowHeading:{required:!0,tsType:{name:"string"},description:""},rows:{required:!0,tsType:{name:"Array",elements:[{name:"Row"}],raw:"readonly Row[]"},description:""},columns:{required:!0,tsType:{name:"Array",elements:[{name:"Column"}],raw:"readonly Column[]"},description:""},cell:{required:!0,tsType:{name:"signature",type:"function",raw:"(row: Row, column: Column) => ReactNode",signature:{arguments:[{type:{name:"Row"},name:"row"},{type:{name:"Column"},name:"column"}],return:{name:"ReactNode"}}},description:""}}},t.d(a,{},{J:ExampleGrid,L:["sm","md","lg"],R:Example,U:ExampleMatrix,h:exampleLabel})}}]);