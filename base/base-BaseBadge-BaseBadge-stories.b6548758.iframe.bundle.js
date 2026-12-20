/*! LICENSE: base-BaseBadge-BaseBadge-stories.b6548758.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_base||=[]).push([["0n"],{"./src/base/BaseBadge/BaseBadge.stories.tsx"(e,t,a){a.r(t),a.d(t,{Decorative:()=>m,Default:()=>c,DynamicStatus:()=>l,WithAriaLabel:()=>p,__namedExportsOrder:()=>u,default:()=>d});var s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");let i=a("./src/utilities/forwardRef/index.ts").R(function BaseBadgeRender({ref:e,children:t,className:a,id:o,style:i,"aria-label":d,"aria-hidden":c,role:l}){let m=n.A("reset-mooKkkh6xy",a),p=d?.trim()?d:void 0;return(0,s.jsx)("div",{ref:e,id:o,className:m,style:i,"aria-label":p,"aria-hidden":c,role:l??(p?"img":void 0),children:t})});i.__docgenInfo={description:`Unstyled accessible badge primitive.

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
Omit for static badges.`},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLDivElement"}],raw:"Ref<HTMLDivElement>"},description:""}}};var d={title:"Base/BaseBadge",component:i,tags:["autodocs"],argTypes:{children:{control:"text",description:"Badge content (number, text, icon)"},role:{control:"select",options:[void 0,"status"],description:'ARIA role. Use "status" for dynamic badges that update.'},"aria-label":{control:"text",description:"Accessible label for non-text badge content"},"aria-hidden":{control:"boolean",description:"Hides decorative badges from the accessibility tree"}},args:{children:"5"},decorators:[e=>(0,s.jsx)("div",{style:{padding:"2rem",background:"var(--ui-color-background)",color:"var(--ui-color-text-primary)"},children:(0,s.jsx)(e,{})})]};function DynamicStatusDemo(){let[e,t]=(0,o.useState)(12);return(0,s.jsxs)("div",{children:[(0,s.jsx)("button",{type:"button",onClick:()=>t(e=>e+1),children:"Update unread count"}),(0,s.jsx)("div",{children:(0,s.jsxs)(i,{role:"status",children:[e," unread messages"]})})]})}let c={args:{children:"3"}},l={name:"Dynamic (role=status)",render:()=>(0,s.jsx)(DynamicStatusDemo,{})},m={args:{children:"●","aria-hidden":!0}},p={name:"Icon with aria-label",args:{children:"↑","aria-label":"Trending up"}},u=["Default","DynamicStatus","Decorative","WithAriaLabel"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    children: '3'
  }
}`,...c.parameters?.docs?.source},description:{story:"Bare badge with a structural inline-flex `<div>` root.",...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Dynamic (role=status)',
  render: () => <DynamicStatusDemo />
}`,...l.parameters?.docs?.source},description:{story:`Badge with \`role="status"\` for dynamic content that updates\r
(e.g., unread message count). The persistent container exposes polite live\r
updates; the manual announcement workflow checks delivered speech.`,...l.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    children: '●',
    'aria-hidden': true
  }
}`,...m.parameters?.docs?.source},description:{story:`Decorative badge hidden from the accessibility tree.\r
Use when the information is already conveyed by surrounding text.`,...m.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Icon with aria-label',
  args: {
    children: '↑',
    'aria-label': 'Trending up'
  }
}`,...p.parameters?.docs?.source},description:{story:"Badge with an accessible label for non-text content.",...p.parameters?.docs?.description}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,t){function r(e){var t,a,s="";if("string"==typeof e||"number"==typeof e)s+=e;else if("object"==typeof e)if(Array.isArray(e)){var o=e.length;for(t=0;t<o;t++)e[t]&&(a=r(e[t]))&&(s&&(s+=" "),s+=a)}else for(a in e)e[a]&&(s&&(s+=" "),s+=a);return s}t.A=function clsx(){for(var e,t,a=0,s="",o=arguments.length;a<o;a++)(e=arguments[a])&&(t=r(e))&&(s&&(s+=" "),s+=t);return s}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,t,a){var s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=Symbol.for("react.element"),n=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,d=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c={key:!0,ref:!0,__self:!0,__source:!0};function q(e,t,a){var s,n={},l=null,m=null;for(s in void 0!==a&&(l=""+a),void 0!==t.key&&(l=""+t.key),void 0!==t.ref&&(m=t.ref),t)i.call(t,s)&&!c.hasOwnProperty(s)&&(n[s]=t[s]);if(e&&e.defaultProps)for(s in t=e.defaultProps)void 0===n[s]&&(n[s]=t[s]);return{$$typeof:o,type:e,key:l,ref:m,props:n,_owner:d.current}}t.Fragment=n,t.jsx=q,t.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,t,a){e.exports=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"./src/utilities/forwardRef/index.ts"(e,t,a){var s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let o=parseInt(s.version.split(".")[0],10)>=19;function forwardRef(e){return o?e:(0,s.forwardRef)((t,a)=>e({...t,ref:a??void 0}))}a.d(t,{},{R:forwardRef})}}]);