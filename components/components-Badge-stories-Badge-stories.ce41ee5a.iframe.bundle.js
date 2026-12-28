/*! LICENSE: components-Badge-stories-Badge-stories.ce41ee5a.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["fz"],{"./src/components/Badge/stories/Badge.stories.tsx"(e,a,s){s.r(a);var o=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=s("./stories/support/Examples.tsx"),d=s("./src/components/Button/Button.tsx"),i=s("./src/components/Badge/Badge.tsx");a.default={title:"Components/Badge",component:i.E,tags:["autodocs"],argTypes:{variant:{control:"select",options:["default","info","success","warning","danger"],description:"Color variant",table:{defaultValue:{summary:"default"}}},size:{control:"select",options:["sm","md","lg"],description:"Size of the badge",table:{defaultValue:{summary:"md"}}},dot:{control:"boolean",description:"Content-free dot. Color-coded meaning needs visible text or another non-color cue. Label meaningful dots; hide decorative dots. Forced colors use CanvasText.",table:{defaultValue:{summary:"false"}}},children:{control:"text",description:"Badge content"}},args:{children:"5"}};let c={name:"Variants and sizes",parameters:{controls:{disable:!0}},render:()=>(0,o.jsx)(n.U,{label:"Badge comparison",rowHeading:"Variant",rows:["default","info","success","warning","danger"],columns:n.L,cell:(e,a)=>(0,o.jsx)(i.E,{variant:e,size:a,children:{default:"Draft",info:"Scheduled",success:"Ready",warning:"In review",danger:"Blocked"}[e]})})},l={args:{variant:"default",children:"3"}},m={args:{variant:"info",children:"New"}},u={args:{variant:"success",children:"✓","aria-label":"Complete"}},g={args:{variant:"warning",children:"!","aria-label":"Warning"}},p={args:{variant:"danger",children:"99+"}},f={args:{size:"sm",children:"2"}},h={args:{size:"md",children:"5"}},v={args:{size:"lg",children:"12"}};function DotBadgeDemo({"aria-label":e,...a}){return(0,o.jsxs)("div",{children:[(0,o.jsx)(i.E,{...a,"aria-label":e})," ",(0,o.jsx)("span",{"aria-hidden":"true",children:e})]})}let b={name:"Dot (default)",args:{dot:!0,variant:"default","aria-label":"Status indicator"},render:DotBadgeDemo},x={name:"Dot (success)",args:{dot:!0,variant:"success","aria-label":"Online"},render:DotBadgeDemo},D={name:"Dot (danger)",args:{dot:!0,variant:"danger","aria-label":"Offline"},render:DotBadgeDemo};function LiveBadgeDemo(){let[e,a]=(0,t.useState)(7);return(0,o.jsxs)("div",{children:[(0,o.jsx)(d.$,{onPress:()=>a(e=>e+1),children:"Update unread notifications"}),(0,o.jsx)("div",{children:(0,o.jsxs)(i.E,{variant:"danger",role:"status",children:[e," unread notifications"]})})]})}let S={name:"Live region (role=status)",render:()=>(0,o.jsx)(LiveBadgeDemo,{})},y={globals:{theme:"light"},decorators:[e=>(0,o.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,o.jsx)(e,{})})]},_={globals:{theme:"dark"},decorators:[e=>(0,o.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,o.jsx)(e,{})})]};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Variants and sizes',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleMatrix
      label="Badge comparison"
      rowHeading="Variant"
      rows={['default', 'info', 'success', 'warning', 'danger'] as const}
      columns={sizes}
      cell={(variant, size) => (
        <Badge variant={variant} size={size}>
          {{ default: 'Draft', info: 'Scheduled', success: 'Ready', warning: 'In review', danger: 'Blocked' }[variant]}
        </Badge>
      )}
    />
  ),
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'default',
    children: '3',
  },
}`,...l.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'info',
    children: 'New',
  },
}`,...m.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'success',
    children: '✓',
    'aria-label': 'Complete',
  },
}`,...u.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'warning',
    children: '!',
    'aria-label': 'Warning',
  },
}`,...g.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'danger',
    children: '99+',
  },
}`,...p.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    children: '2',
  },
}`,...f.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'md',
    children: '5',
  },
}`,...h.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    children: '12',
  },
}`,...v.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Dot (default)',
  args: {
    dot: true,
    variant: 'default',
    'aria-label': 'Status indicator',
  },
  render: DotBadgeDemo,
}`,...b.parameters?.docs?.source},description:{story:`Dot badge renders as a small colored circle with no content.
Color-coded meaning also needs visible text or another non-color cue.
Each example shows its accessible label as visible text, hidden from the
accessibility tree so the dot supplies the name once. Every dot variant uses
CanvasText in forced colors, while the text preserves the status distinction.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Dot (success)',
  args: {
    dot: true,
    variant: 'success',
    'aria-label': 'Online',
  },
  render: DotBadgeDemo,
}`,...x.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Dot (danger)',
  args: {
    dot: true,
    variant: 'danger',
    'aria-label': 'Offline',
  },
  render: DotBadgeDemo,
}`,...D.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Live region (role=status)',
  render: () => <LiveBadgeDemo />,
}`,...S.parameters?.docs?.source},description:{story:'Badge with `role="status"` for announcing dynamic count updates.',...S.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  globals: { theme: 'light' },
  decorators: [
    (Story: StoryFn) => (
      <div
        data-theme="light"
        style={{ padding: '1.5rem', background: 'var(--ui-color-background)', borderRadius: '0.5rem' }}
      >
        <Story />
      </div>
    ),
  ],
}`,...y.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  globals: { theme: 'dark' },
  decorators: [
    (Story: StoryFn) => (
      <div
        data-theme="dark"
        style={{ padding: '1.5rem', background: 'var(--ui-color-background)', borderRadius: '0.5rem' }}
      >
        <Story />
      </div>
    ),
  ],
}`,..._.parameters?.docs?.source}}},s.d(a,{},{Danger:p,DarkMode:_,Default:l,DotDanger:D,DotDefault:b,DotSuccess:x,Info:m,Large:v,LightMode:y,LiveBadge:S,Medium:h,Showcase:c,Small:f,Success:u,Warning:g,__namedExportsOrder:["Showcase","Default","Info","Success","Warning","Danger","Small","Medium","Large","DotDefault","DotSuccess","DotDanger","LiveBadge","LightMode","DarkMode"]})},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,s,o="";if("string"==typeof e||"number"==typeof e)o+=e;else if("object"==typeof e)if(Array.isArray(e)){var t=e.length;for(a=0;a<t;a++)e[a]&&(s=r(e[a]))&&(o&&(o+=" "),o+=s)}else for(s in e)e[s]&&(o&&(o+=" "),o+=s);return o}a.A=function clsx(){for(var e,a,s=0,o="",t=arguments.length;s<t;s++)(e=arguments[s])&&(a=r(e))&&(o&&(o+=" "),o+=a);return o}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,s){var o=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),t=Symbol.for("react.element"),n=Symbol.for("react.fragment"),d=Object.prototype.hasOwnProperty,i=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,s){var o,n={},l=null,m=null;for(o in void 0!==s&&(l=""+s),void 0!==a.key&&(l=""+a.key),void 0!==a.ref&&(m=a.ref),a)d.call(a,o)&&!c.hasOwnProperty(o)&&(n[o]=a[o]);if(e&&e.defaultProps)for(o in a=e.defaultProps)void 0===n[o]&&(n[o]=a[o]);return{$$typeof:t,type:e,key:l,ref:m,props:n,_owner:i.current}}a.Fragment=n,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,s){e.exports=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"./src/components/Badge/Badge.tsx"(e,a,s){s.d(a,{E:()=>c});var o=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),n=s("../ui-base/src/utilities/forwardRef/index.ts");let d=n.R(function BaseBadgeRender({ref:e,children:a,className:s,id:n,style:d,"aria-label":i,"aria-hidden":c,role:l}){let m=t.A("reset-LJL5hpZQcb",s),u=i?.trim()?i:void 0;return(0,o.jsx)("div",{ref:e,id:n,className:m,style:d,"aria-label":u,"aria-hidden":c,role:l??(u?"img":void 0),children:a})});var i={badge:"badge-gtxv4j7Oq_",sm:"sm-XUhxA902Qb",md:"md-rA5TFRLotq",lg:"lg-Kwlq4T7tUI",default:"default-EhdIpHoPE3",info:"info-OuxHzoBaqw",success:"success-mLs6NIeFw0",warning:"warning-udsahT3r8c",danger:"danger-wyYJlAg4bh",dot:"dot-LOuXwc53ZT"};let c=n.R(function BadgeRender({ref:e,variant:a="default",size:s="md",dot:n=!1,className:c,children:l,...m}){let u=t.A(i.badge,i[a],n?i.dot:i[s],c);return(0,o.jsx)(d,{ref:e,...m,className:u,children:n?null:l})})}}]);