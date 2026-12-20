/*! LICENSE: components-Heading-Heading-stories.4962b689.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["gj"],{"./.storybook/Examples.module.scss"(e,a){a.A={grid:"grid-ivWUWQbQfl",example:"example-SWZfugahQT",matrix:"matrix-hcOamQxNhy",label:"label-QywK5amAgd"}},"./src/components/Heading/Heading.stories.tsx"(e,a,i){i.r(a),i.d(a,{AllSizes:()=>b,AllWeights:()=>y,DarkMode:()=>j,DecoupledLevelAndSize:()=>v,Default:()=>g,LandmarkLabel:()=>f,LightMode:()=>w,Showcase:()=>u,SkipLinkTarget:()=>x,__namedExportsOrder:()=>H,default:()=>h});var n=i("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=i("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=i("./.storybook/Examples.tsx"),l=i("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),d=i("../ui-base/src/utilities/forwardRef/index.ts");let o={1:"h1",2:"h2",3:"h3",4:"h4",5:"h5",6:"h6"},m=d.R(function BaseHeadingRender({ref:e,level:a=2,children:i,className:t,id:s,style:d,tabIndex:m,"aria-label":c,"aria-labelledby":p,"aria-describedby":h}){let u=o[a],g=l.A("reset-Dp6yEF7aH1",t);return(0,n.jsx)(u,{ref:e,id:s,className:g,style:d,tabIndex:m,"aria-label":c,"aria-labelledby":p,"aria-describedby":h,children:i})});m.__docgenInfo={description:'Unstyled accessible heading primitive.\n\nRenders a native `<h1>`–`<h6>` element, which carries the implicit\n`role="heading"` and `aria-level` automatically — no extra ARIA markup\nis required.\n\n### Accessibility\n- **Visible text** is the preferred accessible name; avoid `aria-label` when\n  children already convey the meaning.\n- **`id` + `aria-labelledby`** lets sibling landmark regions (`<section>`,\n  `<nav>`, etc.) declare this heading as their label.\n- **`tabIndex={-1}`** enables programmatic focus for skip-link targets so\n  keyboard users land at the correct heading after activation.\n- **Do not skip heading levels** in the document outline (h1 → h2 → h3, not\n  h1 → h3). Visual styling is decoupled from semantic level in the styled\n  `Heading` component.\n\n@see https://www.w3.org/WAI/ARIA/apg/patterns/landmarks/examples/general-principles.html\n@see https://www.w3.org/WAI/tutorials/page-structure/headings/',methods:[],displayName:"BaseHeading",props:{level:{required:!1,tsType:{name:"union",raw:"1 | 2 | 3 | 4 | 5 | 6",elements:[{name:"literal",value:"1"},{name:"literal",value:"2"},{name:"literal",value:"3"},{name:"literal",value:"4"},{name:"literal",value:"5"},{name:"literal",value:"6"}]},description:"Semantic heading level — determines the rendered element (h1–h6). @default 2",defaultValue:{value:"2",computed:!1}},children:{required:!1,tsType:{name:"ReactNode"},description:"Heading content."},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the heading element."},id:{required:!1,tsType:{name:"string"},description:"HTML `id` attribute — required when other elements reference this heading via `aria-labelledby`."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles applied to the heading element."},tabIndex:{required:!1,tsType:{name:"number"},description:"Programmatic focus support.\nSet to `-1` to allow `element.focus()` without including the heading in the\nnatural tab order. Useful for skip-link targets and route-change announcements."},"aria-label":{required:!1,tsType:{name:"string"},description:`Accessible name when the visible heading text is insufficient or absent.
Prefer visible content; use this only when necessary.`},"aria-labelledby":{required:!1,tsType:{name:"string"},description:`ID(s) of element(s) whose text provides the accessible name.
Use when an external element labels this heading.`},"aria-describedby":{required:!1,tsType:{name:"string"},description:"Short description of related content, applied as `aria-describedby`.\nIf needed, pass the id of the descriptor element."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLHeadingElement"}],raw:"Ref<HTMLHeadingElement>"},description:""}}};var c={heading:"heading-WCiUiOFQYM",h1:"h1-yNgtE9S8T8",h2:"h2-_k4n31Pbjw",h3:"h3-uLW6Kpb0oX",h4:"h4-u9_8TW4hbw",h5:"h5-O0ed90Uhug",h6:"h6-Yv1Cz7VVZM",regular:"regular-V_BDm8WUx9",medium:"medium-lhQ2l1jp5Y",semibold:"semibold-rQ68y41W74",bold:"bold-V63dq3t8T0"};let p=d.R(function HeadingRender({ref:e,level:a=2,size:i,weight:t="semibold",className:s,...d}){let o=i??`h${a}`,p=l.A(c.heading,c[o],c[t],s);return(0,n.jsx)(m,{ref:e,level:a,className:p,...d})});p.__docgenInfo={description:"Styled heading component.\n\nSemantic heading level is controlled by `level` (h1–h6).\nVisual typographic size is controlled by `size` and defaults to match `level`.\n\nARIA behaviour lives entirely in `BaseHeading`.",methods:[],displayName:"Heading",props:{level:{required:!1,tsType:{name:"union",raw:"1 | 2 | 3 | 4 | 5 | 6",elements:[{name:"literal",value:"1"},{name:"literal",value:"2"},{name:"literal",value:"3"},{name:"literal",value:"4"},{name:"literal",value:"5"},{name:"literal",value:"6"}]},description:"Semantic heading level — determines the rendered element (h1–h6). @default 2",defaultValue:{value:"2",computed:!1}},children:{required:!1,tsType:{name:"ReactNode"},description:"Heading content."},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the heading element."},id:{required:!1,tsType:{name:"string"},description:"HTML `id` attribute — required when other elements reference this heading via `aria-labelledby`."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles applied to the heading element."},tabIndex:{required:!1,tsType:{name:"number"},description:"Programmatic focus support.\nSet to `-1` to allow `element.focus()` without including the heading in the\nnatural tab order. Useful for skip-link targets and route-change announcements."},"aria-label":{required:!1,tsType:{name:"string"},description:`Accessible name when the visible heading text is insufficient or absent.
Prefer visible content; use this only when necessary.`},"aria-labelledby":{required:!1,tsType:{name:"string"},description:`ID(s) of element(s) whose text provides the accessible name.
Use when an external element labels this heading.`},"aria-describedby":{required:!1,tsType:{name:"string"},description:"Short description of related content, applied as `aria-describedby`.\nIf needed, pass the id of the descriptor element."},size:{required:!1,tsType:{name:"union",raw:"'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'",elements:[{name:"literal",value:"'h1'"},{name:"literal",value:"'h2'"},{name:"literal",value:"'h3'"},{name:"literal",value:"'h4'"},{name:"literal",value:"'h5'"},{name:"literal",value:"'h6'"}]},description:"Visual size of the heading, independent from the semantic `level`.\nUse this when the document outline requires one heading level but the\ndesign calls for a different typographic size.\nDefaults to match `level`."},weight:{required:!1,tsType:{name:"union",raw:"'regular' | 'medium' | 'semibold' | 'bold'",elements:[{name:"literal",value:"'regular'"},{name:"literal",value:"'medium'"},{name:"literal",value:"'semibold'"},{name:"literal",value:"'bold'"}]},description:"Font-weight variant. @default 'semibold'",defaultValue:{value:"'semibold'",computed:!1}},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLHeadingElement"}],raw:"Ref<HTMLHeadingElement>"},description:""}}};var h={title:"Components/Heading",component:p,tags:["autodocs"],argTypes:{level:{control:"select",options:[1,2,3,4,5,6],description:"Semantic heading level — controls the rendered h1–h6 element.",table:{defaultValue:{summary:"2"}}},size:{control:"select",options:["h1","h2","h3","h4","h5","h6"],description:"Visual typographic size, independent from semantic level. Defaults to match level.",table:{defaultValue:{summary:"matches level"}}},weight:{control:"select",options:["regular","medium","semibold","bold"],description:"Font-weight variant.",table:{defaultValue:{summary:"semibold"}}},children:{control:"text",description:"Heading content."}},args:{children:"Page title",level:2},decorators:[e=>(0,n.jsx)("div",{style:{padding:"2rem",background:"var(--ui-color-background)",color:"var(--ui-color-text-primary)"},children:(0,n.jsx)(e,{})})]};let u={name:"Heading hierarchy",parameters:{controls:{disable:!0}},render:()=>(0,n.jsxs)(s.J,{children:[(0,n.jsx)(s.R,{title:"Page structure",children:(0,n.jsxs)("article",{children:[(0,n.jsx)(p,{level:2,size:"h1",children:"Shipping report"}),(0,n.jsx)(p,{level:3,size:"h3",children:"Delivery performance"}),(0,n.jsx)("p",{children:"98% of orders arrived on time this week."}),(0,n.jsx)(p,{level:4,size:"h5",children:"Late shipments"}),(0,n.jsx)("p",{children:"Two orders are awaiting a carrier update."})]})}),(0,n.jsxs)(s.R,{title:"Visual weight",children:[(0,n.jsx)(p,{level:4,size:"h4",weight:"regular",children:"Regular"}),(0,n.jsx)(p,{level:4,size:"h4",weight:"medium",children:"Medium"}),(0,n.jsx)(p,{level:4,size:"h4",weight:"semibold",children:"Semibold"}),(0,n.jsx)(p,{level:4,size:"h4",weight:"bold",children:"Bold"})]})]})},g={args:{level:2,children:"Section title"}},b={name:"All sizes (h1–h6)",render:()=>(0,n.jsx)("div",{style:{display:"flex",flexDirection:"column",gap:"0.75rem"},children:["h1","h2","h3","h4","h5","h6"].map(e=>(0,n.jsxs)(p,{level:2,size:e,children:["Heading size ",e]},e))})},y={name:"All weights",render:()=>(0,n.jsx)("div",{style:{display:"flex",flexDirection:"column",gap:"0.75rem"},children:["regular","medium","semibold","bold"].map(e=>(0,n.jsxs)(p,{level:2,weight:e,children:["Heading — ",e]},e))})},v={name:"Semantic h3, visual h1 size",args:{level:3,size:"h1",children:"Hero tagline"}};function HeadingFocusExample(e){let a=(0,t.useRef)(null);return(0,n.jsxs)("div",{style:{display:"grid",gap:"1rem"},children:[(0,n.jsx)("button",{type:"button",onClick:()=>a.current?.focus(),children:"Focus main content"}),(0,n.jsx)(p,{...e,ref:a,tabIndex:-1}),(0,n.jsx)("button",{type:"button",children:"Continue after heading"})]})}let x={name:"Programmatic focus target",args:{level:1,children:"Main content",id:"main-heading",tabIndex:-1},render:e=>(0,n.jsx)(HeadingFocusExample,{...e})},f={name:"Landmark label via aria-labelledby",render:()=>(0,n.jsxs)("section",{"aria-labelledby":"products-heading",children:[(0,n.jsx)(p,{level:2,id:"products-heading",children:"Products"}),(0,n.jsx)("p",{children:"Landmark region labelled by the heading above."})]})},w={globals:{theme:"light"},decorators:[e=>(0,n.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,n.jsx)(e,{})})]},j={globals:{theme:"dark"},decorators:[e=>(0,n.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,n.jsx)(e,{})})]},H=["Showcase","Default","AllSizes","AllWeights","DecoupledLevelAndSize","SkipLinkTarget","LandmarkLabel","LightMode","DarkMode"];u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Heading hierarchy',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleGrid>\r
      <Example title="Page structure">\r
        <article>\r
          <Heading level={2} size="h1">\r
            Shipping report\r
          </Heading>\r
          <Heading level={3} size="h3">\r
            Delivery performance\r
          </Heading>\r
          <p>98% of orders arrived on time this week.</p>\r
          <Heading level={4} size="h5">\r
            Late shipments\r
          </Heading>\r
          <p>Two orders are awaiting a carrier update.</p>\r
        </article>\r
      </Example>\r
      <Example title="Visual weight">\r
        <Heading level={4} size="h4" weight="regular">\r
          Regular\r
        </Heading>\r
        <Heading level={4} size="h4" weight="medium">\r
          Medium\r
        </Heading>\r
        <Heading level={4} size="h4" weight="semibold">\r
          Semibold\r
        </Heading>\r
        <Heading level={4} size="h4" weight="bold">\r
          Bold\r
        </Heading>\r
      </Example>\r
    </ExampleGrid>
}`,...u.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    level: 2,
    children: 'Section title'
  }
}`,...g.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'All sizes (h1–h6)',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem'
  }}>\r
      {(['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const).map(size => <Heading key={size} level={2} size={size}>\r
          Heading size {size}\r
        </Heading>)}\r
    </div>
}`,...b.parameters?.docs?.source},description:{story:`All six visual size variants rendered with the same semantic level.\r
Use \`size\` when design calls for a typographic scale that differs from\r
the semantic heading level.`,...b.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'All weights',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem'
  }}>\r
      {(['regular', 'medium', 'semibold', 'bold'] as const).map(weight => <Heading key={weight} level={2} weight={weight}>\r
          Heading — {weight}\r
        </Heading>)}\r
    </div>
}`,...y.parameters?.docs?.source},description:{story:"All four weight variants.",...y.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Semantic h3, visual h1 size',
  args: {
    level: 3,
    size: 'h1',
    children: 'Hero tagline'
  }
}`,...v.parameters?.docs?.source},description:{story:`The semantic level and visual size can be set independently.\r
Here the heading is semantically an \`<h3>\` but appears at \`h1\` visual scale.\r
This is useful in layouts where the design requires a large typographic\r
treatment but the document outline must not skip from h1 to h3.`,...v.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Programmatic focus target',
  args: {
    level: 1,
    children: 'Main content',
    id: 'main-heading',
    tabIndex: -1
  },
  render: args => <HeadingFocusExample {...args} />
}`,...x.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Landmark label via aria-labelledby',
  render: () => <section aria-labelledby="products-heading">\r
      <Heading level={2} id="products-heading">\r
        Products\r
      </Heading>\r
      <p>Landmark region labelled by the heading above.</p>\r
    </section>
}`,...f.parameters?.docs?.source},description:{story:"A landmark region can use `aria-labelledby` to reference this heading's `id`,\r\ngiving the region an accessible name without repeating text.",...f.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,i,n="";if("string"==typeof e||"number"==typeof e)n+=e;else if("object"==typeof e)if(Array.isArray(e)){var t=e.length;for(a=0;a<t;a++)e[a]&&(i=r(e[a]))&&(n&&(n+=" "),n+=i)}else for(i in e)e[i]&&(n&&(n+=" "),n+=i);return n}a.A=function clsx(){for(var e,a,i=0,n="",t=arguments.length;i<t;i++)(e=arguments[i])&&(a=r(e))&&(n&&(n+=" "),n+=a);return n}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,i){var n=i("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),t=Symbol.for("react.element"),s=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,d=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,o={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,i){var n,s={},m=null,c=null;for(n in void 0!==i&&(m=""+i),void 0!==a.key&&(m=""+a.key),void 0!==a.ref&&(c=a.ref),a)l.call(a,n)&&!o.hasOwnProperty(n)&&(s[n]=a[n]);if(e&&e.defaultProps)for(n in a=e.defaultProps)void 0===s[n]&&(s[n]=a[n]);return{$$typeof:t,type:e,key:m,ref:c,props:s,_owner:d.current}}a.Fragment=s,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,i){e.exports=i("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/utilities/forwardRef/index.ts"(e,a,i){var n=i("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let t=parseInt(n.version.split(".")[0],10)>=19;function forwardRef(e){return t?e:(0,n.forwardRef)((a,i)=>e({...a,ref:i??void 0}))}i.d(a,{},{R:forwardRef})},"./.storybook/Examples.tsx"(e,a,i){var n=i("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=i("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=i("./.storybook/Examples.module.scss");let l={sm:"Small",md:"Medium",lg:"Large",xl:"Extra large"};function exampleLabel(e){return l[e]??e.charAt(0).toUpperCase()+e.slice(1)}function ExampleGrid({children:e}){return(0,n.jsx)("div",{className:s.A.grid,children:e})}function Example({title:e,children:a}){return(0,n.jsxs)("section",{className:s.A.example,children:[(0,n.jsx)("h3",{className:s.A.label,children:e}),a]})}function ExampleMatrix({label:e,rowHeading:a,rows:i,columns:l,cell:d}){let o=(0,t.useId)();return(0,n.jsx)("div",{"aria-labelledby":o,className:s.A.matrix,role:"region",tabIndex:0,children:(0,n.jsxs)("table",{children:[(0,n.jsx)("caption",{id:o,children:e}),(0,n.jsx)("thead",{children:(0,n.jsxs)("tr",{children:[(0,n.jsx)("th",{scope:"col",children:a}),l.map(e=>(0,n.jsx)("th",{scope:"col",children:exampleLabel(e)},e))]})}),(0,n.jsx)("tbody",{children:i.map(e=>(0,n.jsxs)("tr",{children:[(0,n.jsx)("th",{scope:"row",children:exampleLabel(e)}),l.map(a=>(0,n.jsx)("td",{children:d(e,a)},a))]},e))})]})})}ExampleGrid.__docgenInfo={description:"",methods:[],displayName:"ExampleGrid",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""}}},Example.__docgenInfo={description:"",methods:[],displayName:"Example",props:{title:{required:!0,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}},ExampleMatrix.__docgenInfo={description:"",methods:[],displayName:"ExampleMatrix",props:{label:{required:!0,tsType:{name:"string"},description:""},rowHeading:{required:!0,tsType:{name:"string"},description:""},rows:{required:!0,tsType:{name:"Array",elements:[{name:"Row"}],raw:"readonly Row[]"},description:""},columns:{required:!0,tsType:{name:"Array",elements:[{name:"Column"}],raw:"readonly Column[]"},description:""},cell:{required:!0,tsType:{name:"signature",type:"function",raw:"(row: Row, column: Column) => ReactNode",signature:{arguments:[{type:{name:"Row"},name:"row"},{type:{name:"Column"},name:"column"}],return:{name:"ReactNode"}}},description:""}}},i.d(a,{},{J:ExampleGrid,L:["sm","md","lg"],R:Example,U:ExampleMatrix,h:exampleLabel})}}]);