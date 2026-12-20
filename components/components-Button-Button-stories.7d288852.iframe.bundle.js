/*! LICENSE: components-Button-Button-stories.7d288852.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["i"],{"./src/components/Button/Button.stories.tsx"(e,t,o){o.r(t);var s=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),a=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=o("./.storybook/Examples.tsx"),i=o("./src/components/Button/Button.tsx");let l=["primary","secondary","tertiary","success","warning","error","info"],d=["solid","subtle","outline","ghost"];t.default={title:"Components/Button",component:i.$,tags:["autodocs"],argTypes:{color:{control:"select",options:l,description:"Semantic color role",table:{defaultValue:{summary:"primary"}}},variant:{control:"select",options:d,description:"Visual treatment",table:{defaultValue:{summary:"solid"}}},size:{control:"select",options:["sm","md","lg"],table:{defaultValue:{summary:"md"}}},disabled:{control:"boolean"},fullWidth:{control:"boolean"},children:{control:"text"}},args:{children:"Save"}};let c={name:"Color and treatment combinations",parameters:{controls:{disable:!0}},render:()=>(0,s.jsx)(ButtonPalette,{})},m={},u={render:()=>(0,s.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:"0.75rem"},children:[(0,s.jsx)(i.$,{size:"sm",children:"Small"}),(0,s.jsx)(i.$,{size:"md",children:"Medium"}),(0,s.jsx)(i.$,{size:"lg",children:"Large"})]})},p={render:()=>(0,s.jsx)("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.75rem"},children:d.map(e=>(0,s.jsx)(i.$,{variant:e,disabled:!0,children:e},e))})};function ButtonPalette({theme:e}){return(0,s.jsx)("div",{"data-theme":e,style:{minWidth:0},children:(0,s.jsx)(n.U,{label:e?`${n.h(e)} button palette`:"Button palette",rowHeading:"Color",rows:l,columns:d,cell:(e,t)=>(0,s.jsx)(i.$,{color:e,variant:t,children:"info"===e?"Information":n.h(e)})})})}function ButtonActionsPreview(){let[e,t]=(0,a.useState)("");return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(n.J,{children:[(0,s.jsx)(n.R,{title:"Primary and secondary actions",children:(0,s.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.5rem"},children:[(0,s.jsx)(i.$,{icon:()=>"✓",onPress:()=>t("Changes saved"),children:"Save changes"}),(0,s.jsx)(i.$,{color:"secondary",variant:"outline",onPress:()=>t("Preview selected"),children:"Preview"})]})}),(0,s.jsx)(n.R,{title:"Full-width action with a trailing icon",children:(0,s.jsx)(i.$,{fullWidth:!0,size:"lg",iconEnd:()=>"→",onPress:()=>t("Continued to review"),children:"Continue to review"})})]}),(0,s.jsx)("p",{children:(0,s.jsx)("output",{children:e})})]})}let h={parameters:{controls:{disable:!0}},render:()=>(0,s.jsx)(ButtonActionsPreview,{})},x={render:()=>(0,s.jsx)(ButtonPalette,{theme:"light"})},y={render:()=>(0,s.jsx)(ButtonPalette,{theme:"dark"})},f={render:()=>(0,s.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:"1rem"},children:[(0,s.jsx)(ButtonPalette,{theme:"light"}),(0,s.jsx)(ButtonPalette,{theme:"dark"})]})};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Color and treatment combinations',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ButtonPalette />
}`,...c.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:"{}",...m.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem'
  }}>\r
      <Button size="sm">Small</Button>\r
      <Button size="md">Medium</Button>\r
      <Button size="lg">Large</Button>\r
    </div>
}`,...u.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.75rem'
  }}>\r
      {variants.map(variant => <Button key={variant} variant={variant} disabled>\r
          {variant}\r
        </Button>)}\r
    </div>
}`,...p.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ButtonActionsPreview />
}`,...h.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <ButtonPalette theme="light" />
}`,...x.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <ButtonPalette theme="dark" />
}`,...y.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: '1rem'
  }}>\r
      <ButtonPalette theme="light" />\r
      <ButtonPalette theme="dark" />\r
    </div>
}`,...f.parameters?.docs?.source}}},o.d(t,{},{ActionLayouts:h,DarkMode:y,Disabled:p,LightAndDarkSideBySide:f,LightMode:x,Primary:m,Showcase:c,Sizes:u,__namedExportsOrder:["Showcase","Primary","Sizes","Disabled","ActionLayouts","LightMode","DarkMode","LightAndDarkSideBySide"]})},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,t){function r(e){var t,o,s="";if("string"==typeof e||"number"==typeof e)s+=e;else if("object"==typeof e)if(Array.isArray(e)){var a=e.length;for(t=0;t<a;t++)e[t]&&(o=r(e[t]))&&(s&&(s+=" "),s+=o)}else for(o in e)e[o]&&(s&&(s+=" "),s+=o);return s}t.A=function clsx(){for(var e,t,o=0,s="",a=arguments.length;o<a;o++)(e=arguments[o])&&(t=r(e))&&(s&&(s+=" "),s+=t);return s}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,t,o){var s=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),a=Symbol.for("react.element"),n=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,l=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,d={key:!0,ref:!0,__self:!0,__source:!0};function q(e,t,o){var s,n={},c=null,m=null;for(s in void 0!==o&&(c=""+o),void 0!==t.key&&(c=""+t.key),void 0!==t.ref&&(m=t.ref),t)i.call(t,s)&&!d.hasOwnProperty(s)&&(n[s]=t[s]);if(e&&e.defaultProps)for(s in t=e.defaultProps)void 0===n[s]&&(n[s]=t[s]);return{$$typeof:a,type:e,key:c,ref:m,props:n,_owner:l.current}}t.Fragment=n,t.jsx=q,t.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,t,o){e.exports=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")}}]);