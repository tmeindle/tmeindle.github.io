/*! LICENSE: base-BaseDivider-BaseDivider-stories.db03ce3a.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_base||=[]).push([["5k"],{"./src/base/BaseDivider/BaseDivider.stories.tsx"(e,t,a){a.r(t),a.d(t,{Horizontal:()=>c,HorizontalMeaningful:()=>m,Vertical:()=>p,VerticalMeaningful:()=>u,__namedExportsOrder:()=>v,default:()=>d});var n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),i=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),o=a("./src/utilities/forwardRef/index.ts"),s={divider:"divider-ifx5QvhhF6",horizontal:"horizontal-oUowNXswyy",vertical:"vertical-HRuTryIJZy"};let l=o.R(function BaseDividerRender({ref:e,orientation:t="horizontal",decorative:a=!0,label:o,className:l,style:d}){let c=i.A(s.divider,s[t],l);return"vertical"===t?(0,n.jsx)("div",{ref:e,role:a?"none":"separator","aria-orientation":a?void 0:"vertical","aria-label":a?void 0:o,"aria-hidden":!!a||void 0,className:c,style:d}):(0,n.jsx)("hr",{ref:e,role:a?"none":void 0,"aria-label":a?void 0:o,"aria-hidden":!!a||void 0,className:c,style:d})});l.__docgenInfo={description:'Unstyled accessible divider / separator primitive.\n\nRenders a visual rule between sections of content.\n\nARIA notes:\n- Horizontal dividers use a native `<hr>` which carries the implicit\n  `role="separator"`. When decorative, `aria-hidden="true"` is added.\n- Meaningful vertical dividers use a `<div>` with an explicit\n  `role="separator"` and `aria-orientation="vertical"`.\n- For decorative dividers (the common case), assistive technology skips the\n  element entirely.\n- When `decorative={false}`, an optional `label` names the semantic\n  boundary when that context benefits from one.\n\n@see https://www.w3.org/WAI/ARIA/apg/patterns/\n@see https://developer.mozilla.org/en-US/docs/Web/HTML/Element/hr',methods:[],displayName:"BaseDivider",props:{orientation:{required:!1,tsType:{name:"union",raw:"DividerOrientation | undefined",elements:[{name:"union",raw:"'horizontal' | 'vertical'",elements:[{name:"literal",value:"'horizontal'"},{name:"literal",value:"'vertical'"}]},{name:"undefined"}]},description:"Visual orientation of the divider.\n- `'horizontal'` renders a native `<hr>` element. Meaningful horizontal\n  dividers keep its implicit separator semantics.\n- `'vertical'` renders a `<div>`; meaningful vertical dividers receive\n  `role=\"separator\"` and `aria-orientation=\"vertical\"`.\n@default 'horizontal'",defaultValue:{value:"'horizontal'",computed:!1}},decorative:{required:!1,tsType:{name:"boolean"},description:'When `true` the divider is purely decorative and hidden from the\naccessibility tree (`aria-hidden="true"`).\nWhen `false` the divider is a meaningful content separator. Set `label`\nwhen an accessible name helps explain that boundary.\n@default true',defaultValue:{value:"true",computed:!1}},label:{required:!1,tsType:{name:"string"},description:"Accessible label for a meaningful (non-decorative) separator.\nOnly used when `decorative` is `false`."},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the element."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles applied to the element."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLElement"}],raw:"Ref<HTMLElement>"},description:""}}};var d={title:"Base/BaseDivider",component:l,tags:["autodocs"],argTypes:{orientation:{control:"select",options:["horizontal","vertical"],description:"Visual orientation of the divider.",table:{defaultValue:{summary:"horizontal"}}},decorative:{control:"boolean",description:"When true, the divider is hidden from the accessibility tree.",table:{defaultValue:{summary:"true"}}},label:{control:"text",description:"Accessible label for a meaningful (non-decorative) separator."}},args:{orientation:"horizontal",decorative:!0},decorators:[e=>(0,n.jsx)("div",{style:{padding:"2rem",background:"var(--ui-color-background)",color:"var(--ui-color-text-primary)"},children:(0,n.jsx)(e,{})})]};let c={args:{orientation:"horizontal"},decorators:[e=>(0,n.jsxs)("div",{children:[(0,n.jsx)("p",{children:"Content above the divider."}),(0,n.jsx)(e,{}),(0,n.jsx)("p",{children:"Content below the divider."})]})]},m={name:"Horizontal (Meaningful)",args:{orientation:"horizontal",decorative:!1,label:"End of primary section"},decorators:[e=>(0,n.jsxs)("div",{children:[(0,n.jsx)("p",{children:"Primary content."}),(0,n.jsx)(e,{}),(0,n.jsx)("p",{children:"Secondary content."})]})]},p={args:{orientation:"vertical"},decorators:[e=>(0,n.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:"1rem",height:"2rem"},children:[(0,n.jsx)("span",{children:"Left"}),(0,n.jsx)(e,{}),(0,n.jsx)("span",{children:"Right"})]})]},u={name:"Vertical (Meaningful)",args:{orientation:"vertical",decorative:!1,label:"Column boundary"},decorators:[e=>(0,n.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:"1rem",height:"2rem"},children:[(0,n.jsx)("span",{children:"Left content"}),(0,n.jsx)(e,{}),(0,n.jsx)("span",{children:"Right content"})]})]},v=["Horizontal","HorizontalMeaningful","Vertical","VerticalMeaningful"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'horizontal'
  },
  decorators: [Story => <div>\r
        <p>Content above the divider.</p>\r
        <Story />\r
        <p>Content below the divider.</p>\r
      </div>]
}`,...c.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Horizontal (Meaningful)',
  args: {
    orientation: 'horizontal',
    decorative: false,
    label: 'End of primary section'
  },
  decorators: [Story => <div>\r
        <p>Primary content.</p>\r
        <Story />\r
        <p>Secondary content.</p>\r
      </div>]
}`,...m.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'vertical'
  },
  decorators: [Story => <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    height: '2rem'
  }}>\r
        <span>Left</span>\r
        <Story />\r
        <span>Right</span>\r
      </div>]
}`,...p.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Vertical (Meaningful)',
  args: {
    orientation: 'vertical',
    decorative: false,
    label: 'Column boundary'
  },
  decorators: [Story => <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    height: '2rem'
  }}>\r
        <span>Left content</span>\r
        <Story />\r
        <span>Right content</span>\r
      </div>]
}`,...u.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,t){function r(e){var t,a,n="";if("string"==typeof e||"number"==typeof e)n+=e;else if("object"==typeof e)if(Array.isArray(e)){var i=e.length;for(t=0;t<i;t++)e[t]&&(a=r(e[t]))&&(n&&(n+=" "),n+=a)}else for(a in e)e[a]&&(n&&(n+=" "),n+=a);return n}t.A=function clsx(){for(var e,t,a=0,n="",i=arguments.length;a<i;a++)(e=arguments[a])&&(t=r(e))&&(n&&(n+=" "),n+=t);return n}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,t,a){var n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=Symbol.for("react.element"),o=Symbol.for("react.fragment"),s=Object.prototype.hasOwnProperty,l=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,d={key:!0,ref:!0,__self:!0,__source:!0};function q(e,t,a){var n,o={},c=null,m=null;for(n in void 0!==a&&(c=""+a),void 0!==t.key&&(c=""+t.key),void 0!==t.ref&&(m=t.ref),t)s.call(t,n)&&!d.hasOwnProperty(n)&&(o[n]=t[n]);if(e&&e.defaultProps)for(n in t=e.defaultProps)void 0===o[n]&&(o[n]=t[n]);return{$$typeof:i,type:e,key:c,ref:m,props:o,_owner:l.current}}t.Fragment=o,t.jsx=q,t.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,t,a){e.exports=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"./src/utilities/forwardRef/index.ts"(e,t,a){var n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let i=parseInt(n.version.split(".")[0],10)>=19;function forwardRef(e){return i?e:(0,n.forwardRef)((t,a)=>e({...t,ref:a??void 0}))}a.d(t,{},{R:forwardRef})}}]);