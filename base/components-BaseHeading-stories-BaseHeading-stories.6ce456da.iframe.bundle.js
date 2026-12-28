/*! LICENSE: components-BaseHeading-stories-BaseHeading-stories.6ce456da.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_base||=[]).push([["hj"],{"./src/components/BaseHeading/stories/BaseHeading.stories.tsx"(e,a,t){t.r(a);var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),n=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=t("./src/components/BaseHeading/BaseHeading.tsx");a.default={title:"Base/BaseHeading",component:o.g,tags:["autodocs"],argTypes:{level:{control:"select",options:[1,2,3,4,5,6],description:"Semantic heading level — determines the rendered h1–h6 element.",table:{defaultValue:{summary:"2"}}},children:{control:"text",description:"Heading content."},"aria-label":{control:"text",description:"Accessible name when visible text is absent or insufficient."},"aria-labelledby":{control:"text",description:"ID of an external element that provides the accessible name."},"aria-describedby":{control:"text",description:"ID of an element that provides a supplementary description."},tabIndex:{control:"number",description:"Set to -1 to allow programmatic focus (skip-link target) without adding the heading to the tab order."}},args:{children:"Page title",level:2},decorators:[e=>(0,s.jsx)("div",{style:{padding:"2rem",background:"var(--ui-color-background)",color:"var(--ui-color-text-primary)"},children:(0,s.jsx)(e,{})})]};let l={args:{children:"Page title",level:2}},i={name:"All levels (h1–h6)",render:()=>(0,s.jsx)("div",{style:{display:"flex",flexDirection:"column",gap:"0.5rem"},children:[1,2,3,4,5,6].map(e=>(0,s.jsxs)(o.g,{level:e,children:["Heading level ",e]},e))})};function ProgrammaticFocusExample(e){let a=(0,n.useRef)(null);return(0,s.jsxs)("div",{style:{display:"grid",gap:"1rem"},children:[(0,s.jsx)("button",{type:"button",onClick:()=>a.current?.focus(),children:"Focus main content"}),(0,s.jsx)(o.g,{...e,ref:a,tabIndex:-1}),(0,s.jsx)("button",{type:"button",children:"Continue after heading"})]})}let c={name:"Programmatic focus target",args:{children:"Main content",level:1,tabIndex:-1,id:"main-heading"},render:e=>(0,s.jsx)(ProgrammaticFocusExample,{...e})},d={name:"Custom aria-label",args:{children:"Q3 Results",level:2,"aria-label":"Q3 2025 financial results summary"}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Page title',
    level: 2,
  },
}`,...l.parameters?.docs?.source},description:{story:"Bare heading with no styling — just an `<h2>` element.\nThe `reset` class strips all browser default heading styles.",...l.parameters?.docs?.description}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'All levels (h1–h6)',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      {([1, 2, 3, 4, 5, 6] as const).map((level) => (
        <BaseHeading key={level} level={level}>
          Heading level {level}
        </BaseHeading>
      ))}
    </div>
  ),
}`,...i.parameters?.docs?.source},description:{story:'The `level` prop selects the rendered heading element (h1–h6) and carries\nthe implicit `role="heading"` and `aria-level` automatically.',...i.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Programmatic focus target',
  args: {
    children: 'Main content',
    level: 1,
    tabIndex: -1,
    id: 'main-heading',
  },
  render: (args) => <ProgrammaticFocusExample {...args} />,
}`,...c.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Custom aria-label',
  args: {
    children: 'Q3 Results',
    level: 2,
    'aria-label': 'Q3 2025 financial results summary',
  },
}`,...d.parameters?.docs?.source},description:{story:`An accessible label overrides the accessible name when the visible text
alone is insufficient. Prefer visible text where possible.`,...d.parameters?.docs?.description}}},t.d(a,{},{AllLevels:i,Default:l,ProgrammaticFocus:c,WithAriaLabel:d,__namedExportsOrder:["Default","AllLevels","ProgrammaticFocus","WithAriaLabel"]})},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,t,s="";if("string"==typeof e||"number"==typeof e)s+=e;else if("object"==typeof e)if(Array.isArray(e)){var n=e.length;for(a=0;a<n;a++)e[a]&&(t=r(e[a]))&&(s&&(s+=" "),s+=t)}else for(t in e)e[t]&&(s&&(s+=" "),s+=t);return s}a.A=function clsx(){for(var e,a,t=0,s="",n=arguments.length;t<n;t++)(e=arguments[t])&&(a=r(e))&&(s&&(s+=" "),s+=a);return s}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=Symbol.for("react.element"),o=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,i=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,t){var s,o={},d=null,m=null;for(s in void 0!==t&&(d=""+t),void 0!==a.key&&(d=""+a.key),void 0!==a.ref&&(m=a.ref),a)l.call(a,s)&&!c.hasOwnProperty(s)&&(o[s]=a[s]);if(e&&e.defaultProps)for(s in a=e.defaultProps)void 0===o[s]&&(o[s]=a[s]);return{$$typeof:n,type:e,key:d,ref:m,props:o,_owner:i.current}}a.Fragment=o,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,t){e.exports=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"./src/components/BaseHeading/BaseHeading.tsx"(e,a,t){t.d(a,{g:()=>i});var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),n=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),o=t("./src/utilities/forwardRef/index.ts");let l={1:"h1",2:"h2",3:"h3",4:"h4",5:"h5",6:"h6"},i=o.R(function BaseHeadingRender({ref:e,level:a=2,children:t,className:o,id:i,style:c,tabIndex:d,"aria-label":m,"aria-labelledby":p,"aria-describedby":u}){let g=l[a],f=n.A("reset-o5vYF4fFHg",o);return(0,s.jsx)(g,{ref:e,id:i,className:f,style:c,tabIndex:d,"aria-label":m,"aria-labelledby":p,"aria-describedby":u,children:t})})},"./src/utilities/forwardRef/index.ts"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let n=parseInt(s.version.split(".")[0],10)>=19;function forwardRef(e){return n?e:(0,s.forwardRef)((a,t)=>e({...a,ref:t??void 0}))}t.d(a,{},{R:forwardRef})}}]);