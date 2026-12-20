/*! LICENSE: components-CardGroup-CardGroup-stories.b4c6aa7a.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["gg"],{"./.storybook/Examples.module.scss"(e,a){a.A={grid:"grid-ivWUWQbQfl",example:"example-SWZfugahQT",matrix:"matrix-hcOamQxNhy",label:"label-QywK5amAgd"}},"./src/components/CardGroup/CardGroup.stories.tsx"(e,a,s){s.r(a),s.d(a,{DarkMode:()=>w,Default:()=>y,GridLayout:()=>x,LargeSpacing:()=>v,LightMode:()=>C,MixedVariants:()=>j,NarrowGrid:()=>f,Showcase:()=>g,SmallSpacing:()=>b,__namedExportsOrder:()=>_,default:()=>u});var t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),d=s("./.storybook/Examples.tsx"),i=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),l=s("../ui-base/src/utilities/forwardRef/index.ts"),n=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let o=l.R(function BaseCardGroupRender({ref:e,children:a,className:s,id:d,style:l,"aria-label":o,"aria-labelledby":m}){let c=i.A("list-e2bl6CB9_w",s);return(0,t.jsx)("ul",{ref:e,id:d,className:c,style:l,role:"list","aria-label":o,"aria-labelledby":m,children:n.Children.map(a,e=>null==e?null:(0,t.jsx)("li",{className:"item-sB0VK4P5cF",children:e}))})});o.__docgenInfo={description:'Unstyled card group primitive.\n\nWraps card children in a named `<ul role="list">` with each child in an `<li>`, so\nscreen readers retain list context when list markers are visually suppressed.\n\nRequires either `aria-label` or `aria-labelledby` for an accessible name.',methods:[],displayName:"BaseCardGroup",props:{ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLUListElement"}],raw:"Ref<HTMLUListElement>"},description:""}}};var m={list:"list-_VQ6bmHiCE",item:"item-sp6GF12dlb",flex:"flex-YEOxUJDhcc",grid:"grid-AzUMGBYMin","gap-sm":"gap-sm-bCUmG0n34c",gapSm:"gap-sm-bCUmG0n34c","gap-md":"gap-md-TGkvR1JLjH",gapMd:"gap-md-TGkvR1JLjH","gap-lg":"gap-lg-tpRP44vBdg",gapLg:"gap-lg-tpRP44vBdg"};let c=l.R(function CardGroupRender({ref:e,layout:a="flex",spacing:s="md",className:d,style:l,children:n,id:c,"aria-label":p,"aria-labelledby":u}){let h=i.A(m.list,m[a],m[`gap-${s}`],d);return(0,t.jsx)(o,{ref:e,className:h,style:l,id:c,...null!=p?{"aria-label":p}:{"aria-labelledby":u},children:n})});c.__docgenInfo={description:"Styled card group component.\n\nWraps `BaseCardGroup` with layout (flex/grid) and spacing presets.",methods:[],displayName:"CardGroup",props:{ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLUListElement"}],raw:"Ref<HTMLUListElement>"},description:""},layout:{defaultValue:{value:"'flex'",computed:!1},required:!1},spacing:{defaultValue:{value:"'md'",computed:!1},required:!1}}};var p=s("./src/components/Card/Card.tsx"),u={title:"Components/CardGroup",component:c,tags:["autodocs"],argTypes:{layout:{control:"select",options:["flex","grid"],description:"Layout mode",table:{defaultValue:{summary:"flex"}}},spacing:{control:"select",options:["sm","md","lg"],description:"Gap between cards",table:{defaultValue:{summary:"md"}}}}};let h=[(0,t.jsx)(p.Z,{variant:"outlined",header:({headingId:e})=>(0,t.jsx)("h3",{id:e,children:"Alice Johnson"}),children:(0,t.jsx)("p",{children:"Frontend Engineer with 5 years of experience."})},"1"),(0,t.jsx)(p.Z,{variant:"outlined",header:({headingId:e})=>(0,t.jsx)("h3",{id:e,children:"Bob Smith"}),children:(0,t.jsx)("p",{children:"Backend Engineer specializing in distributed systems."})},"2"),(0,t.jsx)(p.Z,{variant:"outlined",header:({headingId:e})=>(0,t.jsx)("h3",{id:e,children:"Carol Williams"}),children:(0,t.jsx)("p",{children:"UX Designer focused on accessibility."})},"3"),(0,t.jsx)(p.Z,{variant:"outlined",header:({headingId:e})=>(0,t.jsx)("h3",{id:e,children:"Dave Brown"}),children:(0,t.jsx)("p",{children:"DevOps Engineer managing cloud infrastructure."})},"4")],g={name:"Layouts at the same width",parameters:{controls:{disable:!0}},render:()=>(0,t.jsxs)(d.J,{children:[(0,t.jsx)(d.R,{title:"Flex with a compact gap",children:(0,t.jsx)(c,{layout:"flex",spacing:"sm","aria-label":"Team members in a flex layout",children:h})}),(0,t.jsx)(d.R,{title:"Grid with a wider gap",children:(0,t.jsx)(c,{layout:"grid",spacing:"lg","aria-label":"Team members in a grid layout",children:h})})]})},y={args:{"aria-label":"Team members",layout:"flex",spacing:"md",children:h}},x={args:{"aria-label":"Team members",layout:"grid",spacing:"md",children:h}},f={args:x.args,decorators:[e=>(0,t.jsx)("div",{style:{width:"15rem",maxWidth:"100%"},children:(0,t.jsx)(e,{})})]},b={args:{"aria-label":"Compact list",layout:"grid",spacing:"sm",children:h}},v={args:{"aria-label":"Spacious list",layout:"grid",spacing:"lg",children:h}},j={args:{"aria-label":"Product showcase",layout:"grid",spacing:"md",children:[(0,t.jsx)(p.Z,{variant:"outlined",header:({headingId:e})=>(0,t.jsx)("h3",{id:e,children:"Outlined"}),children:(0,t.jsx)("p",{children:"An outlined card in a group."})},"1"),(0,t.jsx)(p.Z,{variant:"elevated",header:({headingId:e})=>(0,t.jsx)("h3",{id:e,children:"Elevated"}),children:(0,t.jsx)("p",{children:"An elevated card in a group."})},"2"),(0,t.jsx)(p.Z,{variant:"filled",header:({headingId:e})=>(0,t.jsx)("h3",{id:e,children:"Filled"}),children:(0,t.jsx)("p",{children:"A filled card in a group."})},"3")]}},C={args:y.args,globals:{theme:"light"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]},w={args:y.args,globals:{theme:"dark"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]},_=["Showcase","Default","GridLayout","NarrowGrid","SmallSpacing","LargeSpacing","MixedVariants","LightMode","DarkMode"];g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Layouts at the same width',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleGrid>\r
      <Example title="Flex with a compact gap">\r
        <CardGroup layout="flex" spacing="sm" aria-label="Team members in a flex layout">\r
          {sampleCards}\r
        </CardGroup>\r
      </Example>\r
      <Example title="Grid with a wider gap">\r
        <CardGroup layout="grid" spacing="lg" aria-label="Team members in a grid layout">\r
          {sampleCards}\r
        </CardGroup>\r
      </Example>\r
    </ExampleGrid>
}`,...g.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Team members',
    layout: 'flex',
    spacing: 'md',
    children: sampleCards
  }
}`,...y.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Team members',
    layout: 'grid',
    spacing: 'md',
    children: sampleCards
  }
}`,...x.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: GridLayout.args,
  decorators: [Story => <div style={{
    width: '15rem',
    maxWidth: '100%'
  }}>\r
        <Story />\r
      </div>]
}`,...f.parameters?.docs?.source},description:{story:"The preferred grid column minimum is capped at a narrow panel's available width.",...f.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Compact list',
    layout: 'grid',
    spacing: 'sm',
    children: sampleCards
  }
}`,...b.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Spacious list',
    layout: 'grid',
    spacing: 'lg',
    children: sampleCards
  }
}`,...v.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Product showcase',
    layout: 'grid',
    spacing: 'md',
    children: [<Card key="1" variant="outlined" header={({
      headingId
    }) => <h3 id={headingId}>Outlined</h3>}>\r
        <p>An outlined card in a group.</p>\r
      </Card>, <Card key="2" variant="elevated" header={({
      headingId
    }) => <h3 id={headingId}>Elevated</h3>}>\r
        <p>An elevated card in a group.</p>\r
      </Card>, <Card key="3" variant="filled" header={({
      headingId
    }) => <h3 id={headingId}>Filled</h3>}>\r
        <p>A filled card in a group.</p>\r
      </Card>]
  }
}`,...j.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: Default.args,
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
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: Default.args,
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
}`,...w.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,s,t="";if("string"==typeof e||"number"==typeof e)t+=e;else if("object"==typeof e)if(Array.isArray(e)){var d=e.length;for(a=0;a<d;a++)e[a]&&(s=r(e[a]))&&(t&&(t+=" "),t+=s)}else for(s in e)e[s]&&(t&&(t+=" "),t+=s);return t}a.A=function clsx(){for(var e,a,s=0,t="",d=arguments.length;s<d;s++)(e=arguments[s])&&(a=r(e))&&(t&&(t+=" "),t+=a);return t}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,s){var t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),d=Symbol.for("react.element"),i=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,n=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,o={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,s){var t,i={},m=null,c=null;for(t in void 0!==s&&(m=""+s),void 0!==a.key&&(m=""+a.key),void 0!==a.ref&&(c=a.ref),a)l.call(a,t)&&!o.hasOwnProperty(t)&&(i[t]=a[t]);if(e&&e.defaultProps)for(t in a=e.defaultProps)void 0===i[t]&&(i[t]=a[t]);return{$$typeof:d,type:e,key:m,ref:c,props:i,_owner:n.current}}a.Fragment=i,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,s){e.exports=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/utilities/forwardRef/index.ts"(e,a,s){var t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let d=parseInt(t.version.split(".")[0],10)>=19;function forwardRef(e){return d?e:(0,t.forwardRef)((a,s)=>e({...a,ref:s??void 0}))}s.d(a,{},{R:forwardRef})},"./.storybook/Examples.tsx"(e,a,s){var t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),d=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=s("./.storybook/Examples.module.scss");let l={sm:"Small",md:"Medium",lg:"Large",xl:"Extra large"};function exampleLabel(e){return l[e]??e.charAt(0).toUpperCase()+e.slice(1)}function ExampleGrid({children:e}){return(0,t.jsx)("div",{className:i.A.grid,children:e})}function Example({title:e,children:a}){return(0,t.jsxs)("section",{className:i.A.example,children:[(0,t.jsx)("h3",{className:i.A.label,children:e}),a]})}function ExampleMatrix({label:e,rowHeading:a,rows:s,columns:l,cell:n}){let o=(0,d.useId)();return(0,t.jsx)("div",{"aria-labelledby":o,className:i.A.matrix,role:"region",tabIndex:0,children:(0,t.jsxs)("table",{children:[(0,t.jsx)("caption",{id:o,children:e}),(0,t.jsx)("thead",{children:(0,t.jsxs)("tr",{children:[(0,t.jsx)("th",{scope:"col",children:a}),l.map(e=>(0,t.jsx)("th",{scope:"col",children:exampleLabel(e)},e))]})}),(0,t.jsx)("tbody",{children:s.map(e=>(0,t.jsxs)("tr",{children:[(0,t.jsx)("th",{scope:"row",children:exampleLabel(e)}),l.map(a=>(0,t.jsx)("td",{children:n(e,a)},a))]},e))})]})})}ExampleGrid.__docgenInfo={description:"",methods:[],displayName:"ExampleGrid",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""}}},Example.__docgenInfo={description:"",methods:[],displayName:"Example",props:{title:{required:!0,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}},ExampleMatrix.__docgenInfo={description:"",methods:[],displayName:"ExampleMatrix",props:{label:{required:!0,tsType:{name:"string"},description:""},rowHeading:{required:!0,tsType:{name:"string"},description:""},rows:{required:!0,tsType:{name:"Array",elements:[{name:"Row"}],raw:"readonly Row[]"},description:""},columns:{required:!0,tsType:{name:"Array",elements:[{name:"Column"}],raw:"readonly Column[]"},description:""},cell:{required:!0,tsType:{name:"signature",type:"function",raw:"(row: Row, column: Column) => ReactNode",signature:{arguments:[{type:{name:"Row"},name:"row"},{type:{name:"Column"},name:"column"}],return:{name:"ReactNode"}}},description:""}}},s.d(a,{},{J:ExampleGrid,L:["sm","md","lg"],R:Example,U:ExampleMatrix,h:exampleLabel})},"./src/components/Card/Card.tsx"(e,a,s){s.d(a,{Z:()=>m});var t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),d=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),i=s("../ui-base/src/utilities/forwardRef/index.ts"),l=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");function hasSlotContent(e){return null!=e&&"boolean"!=typeof e&&""!==e}let n=i.R(function BaseCardRender({ref:e,header:a,children:s,footer:i,className:n,headerClassName:o,bodyClassName:m,footerClassName:c,id:p,style:u,"aria-label":h,"aria-labelledby":g,"aria-describedby":y}){let x=(0,l.useId)(),f=`card-heading-${x}`,b=a?.({headingId:f}),v=i?.(),j=g??(hasSlotContent(b)?f:void 0),C=d.A("card-v1G7m5zNp6",n);return(0,t.jsxs)("article",{ref:e,id:p,className:C,style:u,"aria-label":h,"aria-labelledby":j,"aria-describedby":y,children:[hasSlotContent(b)?(0,t.jsx)("div",{className:d.A("header-dktTTxcKjv",o),children:b}):null,hasSlotContent(s)?(0,t.jsx)("div",{className:d.A("body-ZP6X1d7qmw",m),children:s}):null,hasSlotContent(v)?(0,t.jsx)("div",{className:d.A("footer-hSoOwTKYl3",c),children:v}):null]})});n.__docgenInfo={description:"Unstyled accessible card primitive.\n\nRenders an `<article>` element with `aria-labelledby` linked to the heading\ninside the card. Provides `header`, `children` (body), and `footer` slots.\n\nConsumers control the heading level by rendering their own heading element\ninside the `header` render function and applying the provided `headingId`.\n\n@see https://inclusive-components.design/cards/",methods:[],displayName:"BaseCard",props:{header:{required:!1,tsType:{name:"signature",type:"function",raw:"(props: BaseCardHeaderProps) => ReactNode",signature:{arguments:[{type:{name:"BaseCardHeaderProps"},name:"props"}],return:{name:"ReactNode"}}},description:"Render function for the card header. Receives `{ headingId }` which must\nbe applied to the heading element so the card is labelled by its title."},children:{required:!1,tsType:{name:"ReactNode"},description:"Card body content."},footer:{required:!1,tsType:{name:"signature",type:"function",raw:"() => ReactNode",signature:{arguments:[],return:{name:"ReactNode"}}},description:"Render function for optional footer content (actions, metadata)."},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the `<article>` element."},headerClassName:{required:!1,tsType:{name:"string"},description:"CSS class applied to the header wrapper."},bodyClassName:{required:!1,tsType:{name:"string"},description:"CSS class applied to the body wrapper."},footerClassName:{required:!1,tsType:{name:"string"},description:"CSS class applied to the footer wrapper."},id:{required:!1,tsType:{name:"string"},description:"HTML `id` attribute."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles applied to the `<article>` element."},"aria-label":{required:!1,tsType:{name:"string"},description:""},"aria-labelledby":{required:!1,tsType:{name:"string"},description:""},"aria-describedby":{required:!1,tsType:{name:"string"},description:""},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLElement"}],raw:"Ref<HTMLElement>"},description:""}}};var o={card:"card-If0911zu3c",outlined:"outlined-tXKJtoLOfQ",elevated:"elevated-NC0FJbJVL4",filled:"filled-WUOIRiCsjQ",sm:"sm-Uwst8fKXl0",header:"header-wCYmo0jWoo",body:"body-vSeXabfgbQ",footer:"footer-Bd1Xs0eJ4Y",md:"md-uytXgBA1SX",lg:"lg-M0pXxz554Y",fullWidth:"fullWidth-spxqAOq1Pg"};let m=i.R(function CardRender({ref:e,variant:a="outlined",size:s="md",fullWidth:i=!1,className:l,headerClassName:m,bodyClassName:c,footerClassName:p,style:u,...h}){let g=d.A(o.card,o[a],o[s],i&&o.fullWidth,l);return(0,t.jsx)(n,{ref:e,className:g,headerClassName:d.A(o.header,m),bodyClassName:d.A(o.body,c),footerClassName:d.A(o.footer,p),style:u,...h})});m.__docgenInfo={description:`Styled card component.

Wraps \`BaseCard\` with variant styling (outlined, elevated, filled),
size presets, and theme integration.`,methods:[],displayName:"Card",props:{variant:{required:!1,tsType:{name:"union",raw:"'outlined' | 'elevated' | 'filled'",elements:[{name:"literal",value:"'outlined'"},{name:"literal",value:"'elevated'"},{name:"literal",value:"'filled'"}]},description:"Visual variant. @default 'outlined'",defaultValue:{value:"'outlined'",computed:!1}},size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"Size (controls padding, font-size, border-radius). @default 'md'",defaultValue:{value:"'md'",computed:!1}},fullWidth:{required:!1,tsType:{name:"boolean"},description:"Stretches the card to fill its container width.",defaultValue:{value:"false",computed:!1}},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the outer element."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles applied to the outer element."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLElement"}],raw:"Ref<HTMLElement>"},description:""}},composes:["Omit"]}}}]);