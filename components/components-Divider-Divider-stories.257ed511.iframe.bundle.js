/*! LICENSE: components-Divider-Divider-stories.257ed511.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["jl"],{"./.storybook/Examples.module.scss"(e,a){a.A={grid:"grid-ivWUWQbQfl",example:"example-SWZfugahQT",matrix:"matrix-hcOamQxNhy",label:"label-QywK5amAgd"}},"./src/components/Divider/Divider.stories.tsx"(e,a,t){t.r(a),t.d(a,{AllVariants:()=>b,Default:()=>v,Meaningful:()=>h,Showcase:()=>u,Strong:()=>f,Subtle:()=>g,Vertical:()=>y,VerticalStrong:()=>x,__namedExportsOrder:()=>j,default:()=>p});var n=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),i=t("./.storybook/Examples.tsx"),s=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),o=t("../ui-base/src/utilities/forwardRef/index.ts"),l={divider:"divider-z52JV2ku4D",horizontal:"horizontal-Gk3XOtXg1o",vertical:"vertical-TXKJGrswoX"};let d=o.R(function BaseDividerRender({ref:e,orientation:a="horizontal",decorative:t=!0,label:i,className:o,style:d}){let c=s.A(l.divider,l[a],o);return"vertical"===a?(0,n.jsx)("div",{ref:e,role:t?"none":"separator","aria-orientation":t?void 0:"vertical","aria-label":t?void 0:i,"aria-hidden":!!t||void 0,className:c,style:d}):(0,n.jsx)("hr",{ref:e,role:t?"none":void 0,"aria-label":t?void 0:i,"aria-hidden":!!t||void 0,className:c,style:d})});d.__docgenInfo={description:'Unstyled accessible divider / separator primitive.\n\nRenders a visual rule between sections of content.\n\nARIA notes:\n- Horizontal dividers use a native `<hr>` which carries the implicit\n  `role="separator"`. When decorative, `aria-hidden="true"` is added.\n- Meaningful vertical dividers use a `<div>` with an explicit\n  `role="separator"` and `aria-orientation="vertical"`.\n- For decorative dividers (the common case), assistive technology skips the\n  element entirely.\n- When `decorative={false}`, an optional `label` names the semantic\n  boundary when that context benefits from one.\n\n@see https://www.w3.org/WAI/ARIA/apg/patterns/\n@see https://developer.mozilla.org/en-US/docs/Web/HTML/Element/hr',methods:[],displayName:"BaseDivider",props:{orientation:{required:!1,tsType:{name:"union",raw:"DividerOrientation | undefined",elements:[{name:"union",raw:"'horizontal' | 'vertical'",elements:[{name:"literal",value:"'horizontal'"},{name:"literal",value:"'vertical'"}]},{name:"undefined"}]},description:"Visual orientation of the divider.\n- `'horizontal'` renders a native `<hr>` element. Meaningful horizontal\n  dividers keep its implicit separator semantics.\n- `'vertical'` renders a `<div>`; meaningful vertical dividers receive\n  `role=\"separator\"` and `aria-orientation=\"vertical\"`.\n@default 'horizontal'",defaultValue:{value:"'horizontal'",computed:!1}},decorative:{required:!1,tsType:{name:"boolean"},description:'When `true` the divider is purely decorative and hidden from the\naccessibility tree (`aria-hidden="true"`).\nWhen `false` the divider is a meaningful content separator. Set `label`\nwhen an accessible name helps explain that boundary.\n@default true',defaultValue:{value:"true",computed:!1}},label:{required:!1,tsType:{name:"string"},description:"Accessible label for a meaningful (non-decorative) separator.\nOnly used when `decorative` is `false`."},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the element."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles applied to the element."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLElement"}],raw:"Ref<HTMLElement>"},description:""}}};var c={divider:"divider-vb9tkebSnE",horizontal:"horizontal-jlghJwqxkB",vertical:"vertical-pjuFApSkAg","variant-default":"variant-default-v1mqXWpu6E",variantDefault:"variant-default-v1mqXWpu6E","variant-strong":"variant-strong-erkUbhJvKi",variantStrong:"variant-strong-erkUbhJvKi","variant-subtle":"variant-subtle-ryMjBSElJg",variantSubtle:"variant-subtle-ryMjBSElJg",meaningful:"meaningful-TU9teGwsAf"};let m=o.R(function DividerRender({ref:e,variant:a="default",orientation:t="horizontal",decorative:i=!0,className:o,style:l,...m}){let p=s.A(c.divider,c[`variant-${a}`],c[t],!i&&c.meaningful,o);return(0,n.jsx)(d,{ref:e,orientation:t,decorative:i,className:p,style:l,...m})});m.__docgenInfo={description:`Styled divider / horizontal or vertical rule.
All ARIA responsibilities are owned by BaseDivider.`,methods:[],displayName:"Divider",props:{orientation:{required:!1,tsType:{name:"union",raw:"DividerOrientation | undefined",elements:[{name:"union",raw:"'horizontal' | 'vertical'",elements:[{name:"literal",value:"'horizontal'"},{name:"literal",value:"'vertical'"}]},{name:"undefined"}]},description:"Visual orientation of the divider.\n- `'horizontal'` renders a native `<hr>` element. Meaningful horizontal\n  dividers keep its implicit separator semantics.\n- `'vertical'` renders a `<div>`; meaningful vertical dividers receive\n  `role=\"separator\"` and `aria-orientation=\"vertical\"`.\n@default 'horizontal'",defaultValue:{value:"'horizontal'",computed:!1}},decorative:{required:!1,tsType:{name:"boolean"},description:'When `true` the divider is purely decorative and hidden from the\naccessibility tree (`aria-hidden="true"`).\nWhen `false` the divider is a meaningful content separator. Set `label`\nwhen an accessible name helps explain that boundary.\n@default true',defaultValue:{value:"true",computed:!1}},label:{required:!1,tsType:{name:"string"},description:"Accessible label for a meaningful (non-decorative) separator.\nOnly used when `decorative` is `false`."},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the element."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles applied to the element."},variant:{required:!1,tsType:{name:"union",raw:"'default' | 'strong' | 'subtle'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'strong'"},{name:"literal",value:"'subtle'"}]},description:"Decorative line color. Relative lightness depends on the theme.\n- `'default'` uses `--ui-color-divider`.\n- `'strong'` uses `--ui-color-border-strong`.\n- `'subtle'` uses `--ui-color-border-subtle`.\n\nWith `decorative={false}`, every variant uses `--ui-divider-color-meaningful`,\nwhich defaults to `--ui-color-text-secondary`. Forced colors use `CanvasText`\nfor meaningful lines.\n@default 'default'",defaultValue:{value:"'default'",computed:!1}},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLElement"}],raw:"Ref<HTMLElement>"},description:""}}};var p={title:"Components/Divider",component:m,tags:["autodocs"],argTypes:{orientation:{control:"select",options:["horizontal","vertical"],table:{defaultValue:{summary:"horizontal"}}},variant:{control:"select",options:["default","strong","subtle"],table:{defaultValue:{summary:"default"}}},decorative:{control:"boolean",table:{defaultValue:{summary:"true"}}},label:{control:"text",description:"Accessible label for a meaningful separator (decorative=false)."}},args:{orientation:"horizontal",variant:"default",decorative:!0},decorators:[e=>(0,n.jsx)("div",{style:{padding:"2rem",background:"var(--ui-color-background)",color:"var(--ui-color-text-primary)"},children:(0,n.jsx)(e,{})})]};let u={name:"Variants and orientations",parameters:{controls:{disable:!0}},render:()=>(0,n.jsx)(i.U,{label:"Divider comparison",rowHeading:"Variant",rows:["default","strong","subtle"],columns:["horizontal","vertical"],cell:(e,a)=>(0,n.jsx)("div",{style:{width:"8rem",height:"3rem",display:"grid",placeItems:"center"},children:(0,n.jsx)(m,{orientation:a,variant:e})})})},v={decorators:[e=>(0,n.jsxs)("div",{children:[(0,n.jsx)("p",{style:{margin:"0 0 1rem"},children:"Content above."}),(0,n.jsx)(e,{}),(0,n.jsx)("p",{style:{margin:"1rem 0 0"},children:"Content below."})]})]},h={args:{decorative:!1,label:"Detailed results follow"},decorators:[e=>(0,n.jsxs)("div",{children:[(0,n.jsx)("p",{style:{margin:"0 0 1rem"},children:"Summary of this quarter's results."}),(0,n.jsx)(e,{}),(0,n.jsx)("p",{style:{margin:"1rem 0 0"},children:"Revenue and operating expenses by department."})]})]},f={args:{variant:"strong"},decorators:[e=>(0,n.jsxs)("div",{children:[(0,n.jsx)("p",{style:{margin:"0 0 1rem"},children:"Content above."}),(0,n.jsx)(e,{}),(0,n.jsx)("p",{style:{margin:"1rem 0 0"},children:"Content below."})]})]},g={args:{variant:"subtle"},decorators:[e=>(0,n.jsxs)("div",{children:[(0,n.jsx)("p",{style:{margin:"0 0 1rem"},children:"Content above."}),(0,n.jsx)(e,{}),(0,n.jsx)("p",{style:{margin:"1rem 0 0"},children:"Content below."})]})]},y={args:{orientation:"vertical"},decorators:[e=>(0,n.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:"1rem",height:"2rem"},children:[(0,n.jsx)("span",{children:"Left"}),(0,n.jsx)(e,{}),(0,n.jsx)("span",{children:"Right"})]})]},x={name:"Vertical / Strong",args:{orientation:"vertical",variant:"strong"},decorators:[e=>(0,n.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:"1rem",height:"2rem"},children:[(0,n.jsx)("span",{children:"Left"}),(0,n.jsx)(e,{}),(0,n.jsx)("span",{children:"Right"})]})]},b={render:()=>(0,n.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"2rem"},children:[(0,n.jsxs)("div",{children:[(0,n.jsx)("p",{style:{margin:"0 0 0.5rem",fontSize:"0.75rem",opacity:.6},children:"default"}),(0,n.jsx)(m,{variant:"default"})]}),(0,n.jsxs)("div",{children:[(0,n.jsx)("p",{style:{margin:"0 0 0.5rem",fontSize:"0.75rem",opacity:.6},children:"strong"}),(0,n.jsx)(m,{variant:"strong"})]}),(0,n.jsxs)("div",{children:[(0,n.jsx)("p",{style:{margin:"0 0 0.5rem",fontSize:"0.75rem",opacity:.6},children:"subtle"}),(0,n.jsx)(m,{variant:"subtle"})]})]})},j=["Showcase","Default","Meaningful","Strong","Subtle","Vertical","VerticalStrong","AllVariants"];u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Variants and orientations',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleMatrix label="Divider comparison" rowHeading="Variant" rows={['default', 'strong', 'subtle'] as const} columns={['horizontal', 'vertical'] as const} cell={(variant, orientation) => <div style={{
    width: '8rem',
    height: '3rem',
    display: 'grid',
    placeItems: 'center'
  }}>\r
          <Divider orientation={orientation} variant={variant} />\r
        </div>} />
}`,...u.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div>\r
        <p style={{
      margin: '0 0 1rem'
    }}>Content above.</p>\r
        <Story />\r
        <p style={{
      margin: '1rem 0 0'
    }}>Content below.</p>\r
      </div>]
}`,...v.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    decorative: false,
    label: 'Detailed results follow'
  },
  decorators: [Story => <div>\r
        <p style={{
      margin: '0 0 1rem'
    }}>Summary of this quarter&apos;s results.</p>\r
        <Story />\r
        <p style={{
      margin: '1rem 0 0'
    }}>Revenue and operating expenses by department.</p>\r
      </div>]
}`,...h.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'strong'
  },
  decorators: [Story => <div>\r
        <p style={{
      margin: '0 0 1rem'
    }}>Content above.</p>\r
        <Story />\r
        <p style={{
      margin: '1rem 0 0'
    }}>Content below.</p>\r
      </div>]
}`,...f.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'subtle'
  },
  decorators: [Story => <div>\r
        <p style={{
      margin: '0 0 1rem'
    }}>Content above.</p>\r
        <Story />\r
        <p style={{
      margin: '1rem 0 0'
    }}>Content below.</p>\r
      </div>]
}`,...g.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Vertical / Strong',
  args: {
    orientation: 'vertical',
    variant: 'strong'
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
}`,...x.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem'
  }}>\r
      <div>\r
        <p style={{
        margin: '0 0 0.5rem',
        fontSize: '0.75rem',
        opacity: 0.6
      }}>default</p>\r
        <Divider variant="default" />\r
      </div>\r
      <div>\r
        <p style={{
        margin: '0 0 0.5rem',
        fontSize: '0.75rem',
        opacity: 0.6
      }}>strong</p>\r
        <Divider variant="strong" />\r
      </div>\r
      <div>\r
        <p style={{
        margin: '0 0 0.5rem',
        fontSize: '0.75rem',
        opacity: 0.6
      }}>subtle</p>\r
        <Divider variant="subtle" />\r
      </div>\r
    </div>
}`,...b.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,t,n="";if("string"==typeof e||"number"==typeof e)n+=e;else if("object"==typeof e)if(Array.isArray(e)){var i=e.length;for(a=0;a<i;a++)e[a]&&(t=r(e[a]))&&(n&&(n+=" "),n+=t)}else for(t in e)e[t]&&(n&&(n+=" "),n+=t);return n}a.A=function clsx(){for(var e,a,t=0,n="",i=arguments.length;t<i;t++)(e=arguments[t])&&(a=r(e))&&(n&&(n+=" "),n+=a);return n}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,t){var n=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=Symbol.for("react.element"),s=Symbol.for("react.fragment"),o=Object.prototype.hasOwnProperty,l=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,d={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,t){var n,s={},c=null,m=null;for(n in void 0!==t&&(c=""+t),void 0!==a.key&&(c=""+a.key),void 0!==a.ref&&(m=a.ref),a)o.call(a,n)&&!d.hasOwnProperty(n)&&(s[n]=a[n]);if(e&&e.defaultProps)for(n in a=e.defaultProps)void 0===s[n]&&(s[n]=a[n]);return{$$typeof:i,type:e,key:c,ref:m,props:s,_owner:l.current}}a.Fragment=s,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,t){e.exports=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/utilities/forwardRef/index.ts"(e,a,t){var n=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let i=parseInt(n.version.split(".")[0],10)>=19;function forwardRef(e){return i?e:(0,n.forwardRef)((a,t)=>e({...a,ref:t??void 0}))}t.d(a,{},{R:forwardRef})},"./.storybook/Examples.tsx"(e,a,t){var n=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),i=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=t("./.storybook/Examples.module.scss");let o={sm:"Small",md:"Medium",lg:"Large",xl:"Extra large"};function exampleLabel(e){return o[e]??e.charAt(0).toUpperCase()+e.slice(1)}function ExampleGrid({children:e}){return(0,n.jsx)("div",{className:s.A.grid,children:e})}function Example({title:e,children:a}){return(0,n.jsxs)("section",{className:s.A.example,children:[(0,n.jsx)("h3",{className:s.A.label,children:e}),a]})}function ExampleMatrix({label:e,rowHeading:a,rows:t,columns:o,cell:l}){let d=(0,i.useId)();return(0,n.jsx)("div",{"aria-labelledby":d,className:s.A.matrix,role:"region",tabIndex:0,children:(0,n.jsxs)("table",{children:[(0,n.jsx)("caption",{id:d,children:e}),(0,n.jsx)("thead",{children:(0,n.jsxs)("tr",{children:[(0,n.jsx)("th",{scope:"col",children:a}),o.map(e=>(0,n.jsx)("th",{scope:"col",children:exampleLabel(e)},e))]})}),(0,n.jsx)("tbody",{children:t.map(e=>(0,n.jsxs)("tr",{children:[(0,n.jsx)("th",{scope:"row",children:exampleLabel(e)}),o.map(a=>(0,n.jsx)("td",{children:l(e,a)},a))]},e))})]})})}ExampleGrid.__docgenInfo={description:"",methods:[],displayName:"ExampleGrid",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""}}},Example.__docgenInfo={description:"",methods:[],displayName:"Example",props:{title:{required:!0,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}},ExampleMatrix.__docgenInfo={description:"",methods:[],displayName:"ExampleMatrix",props:{label:{required:!0,tsType:{name:"string"},description:""},rowHeading:{required:!0,tsType:{name:"string"},description:""},rows:{required:!0,tsType:{name:"Array",elements:[{name:"Row"}],raw:"readonly Row[]"},description:""},columns:{required:!0,tsType:{name:"Array",elements:[{name:"Column"}],raw:"readonly Column[]"},description:""},cell:{required:!0,tsType:{name:"signature",type:"function",raw:"(row: Row, column: Column) => ReactNode",signature:{arguments:[{type:{name:"Row"},name:"row"},{type:{name:"Column"},name:"column"}],return:{name:"ReactNode"}}},description:""}}},t.d(a,{},{J:ExampleGrid,L:["sm","md","lg"],R:Example,U:ExampleMatrix,h:exampleLabel})}}]);