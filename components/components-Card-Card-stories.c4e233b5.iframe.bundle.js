/*! LICENSE: components-Card-Card-stories.c4e233b5.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["jr"],{"./.storybook/Examples.module.scss"(e,a){a.A={grid:"grid-ivWUWQbQfl",example:"example-SWZfugahQT",matrix:"matrix-hcOamQxNhy",label:"label-QywK5amAgd"}},"./src/components/Card/Card.stories.tsx"(e,a,d){d.r(a);var t=d("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),i=d("./.storybook/Examples.tsx"),n=d("./src/components/Card/Card.tsx");a.default={title:"Components/Card",component:n.Z,tags:["autodocs"],argTypes:{variant:{control:"select",options:["outlined","elevated","filled"],description:"Visual variant",table:{defaultValue:{summary:"outlined"}}},size:{control:"select",options:["sm","md","lg"],description:"Size preset",table:{defaultValue:{summary:"md"}}},fullWidth:{control:"boolean",description:"Stretches the card to fill its container",table:{defaultValue:{summary:"false"}}}},args:{header:({headingId:e})=>(0,t.jsx)("h3",{id:e,children:"Card Title"}),children:(0,t.jsx)("p",{children:"Card body content goes here."})}};let s={name:"Variants and sizes",parameters:{controls:{disable:!0}},render:()=>(0,t.jsx)(i.U,{label:"Card comparison",rowHeading:"Variant",rows:["outlined","elevated","filled"],columns:i.L,cell:(e,a)=>(0,t.jsx)(n.Z,{variant:e,size:a,header:({headingId:e})=>(0,t.jsx)("h3",{id:e,style:{margin:0},children:"Shipping report"}),children:(0,t.jsx)("p",{style:{margin:0},children:"Three orders are ready to send."})})})},o={args:{variant:"outlined",header:({headingId:e})=>(0,t.jsx)("h3",{id:e,children:"Outlined Card"}),children:(0,t.jsx)("p",{children:"A card with a visible border and no shadow."})}},l={args:{variant:"elevated",header:({headingId:e})=>(0,t.jsx)("h3",{id:e,children:"Elevated Card"}),children:(0,t.jsx)("p",{children:"A card with a box shadow for depth."})}},c={args:{variant:"filled",header:({headingId:e})=>(0,t.jsx)("h3",{id:e,children:"Filled Card"}),children:(0,t.jsx)("p",{children:"A card with a filled background color."})}},m={args:{size:"sm",header:({headingId:e})=>(0,t.jsx)("h3",{id:e,children:"Small Card"}),children:(0,t.jsx)("p",{children:"Compact card for dense layouts."})}},p={args:{size:"md",header:({headingId:e})=>(0,t.jsx)("h3",{id:e,children:"Medium Card"}),children:(0,t.jsx)("p",{children:"Default card size."})}},h={args:{size:"lg",header:({headingId:e})=>(0,t.jsx)("h3",{id:e,children:"Large Card"}),children:(0,t.jsx)("p",{children:"Spacious card for feature highlights."})}},u={args:{variant:"outlined",size:"md",header:({headingId:e})=>(0,t.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[(0,t.jsx)("h3",{id:e,style:{margin:0},children:"Product Name"}),(0,t.jsx)("span",{style:{fontWeight:600},children:"$29.99"})]}),children:(0,t.jsx)("p",{style:{margin:0},children:"A detailed product description explaining features and benefits."}),footer:()=>(0,t.jsxs)("div",{style:{display:"flex",gap:"0.5rem"},children:[(0,t.jsx)("button",{type:"button",children:"Add to Cart"}),(0,t.jsx)("button",{type:"button",children:"Details"})]})}},g={args:{size:"md",header:({headingId:e})=>(0,t.jsx)("h3",{id:e,children:"Account summary"}),children:void 0,footer:()=>(0,t.jsx)("button",{type:"button",children:"View account"})}},f={name:"Light & Dark (side by side)",parameters:{layout:"fullscreen"},render:()=>(0,t.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",minHeight:"100vh"},children:[(0,t.jsxs)("div",{"data-theme":"light",style:{display:"flex",flexDirection:"column",gap:"1rem",padding:"2rem",background:"var(--ui-color-background)"},children:[(0,t.jsx)("p",{style:{color:"var(--ui-color-text-secondary)",fontSize:"0.75rem",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.05em",margin:0},children:"Light Mode"}),(0,t.jsx)(n.Z,{variant:"outlined",header:({headingId:e})=>(0,t.jsx)("h3",{id:e,children:"Outlined"}),children:(0,t.jsx)("p",{children:"Light mode outlined card."})}),(0,t.jsx)(n.Z,{variant:"elevated",header:({headingId:e})=>(0,t.jsx)("h3",{id:e,children:"Elevated"}),children:(0,t.jsx)("p",{children:"Light mode elevated card."})}),(0,t.jsx)(n.Z,{variant:"filled",header:({headingId:e})=>(0,t.jsx)("h3",{id:e,children:"Filled"}),children:(0,t.jsx)("p",{children:"Light mode filled card."})})]}),(0,t.jsxs)("div",{"data-theme":"dark",style:{display:"flex",flexDirection:"column",gap:"1rem",padding:"2rem",background:"var(--ui-color-background)"},children:[(0,t.jsx)("p",{style:{color:"var(--ui-color-text-secondary)",fontSize:"0.75rem",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.05em",margin:0},children:"Dark Mode"}),(0,t.jsx)(n.Z,{variant:"outlined",header:({headingId:e})=>(0,t.jsx)("h3",{id:e,children:"Outlined"}),children:(0,t.jsx)("p",{children:"Dark mode outlined card."})}),(0,t.jsx)(n.Z,{variant:"elevated",header:({headingId:e})=>(0,t.jsx)("h3",{id:e,children:"Elevated"}),children:(0,t.jsx)("p",{children:"Dark mode elevated card."})}),(0,t.jsx)(n.Z,{variant:"filled",header:({headingId:e})=>(0,t.jsx)("h3",{id:e,children:"Filled"}),children:(0,t.jsx)("p",{children:"Dark mode filled card."})})]})]})},y={globals:{theme:"light"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]},x={globals:{theme:"dark"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Variants and sizes',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleMatrix label="Card comparison" rowHeading="Variant" rows={['outlined', 'elevated', 'filled'] as const} columns={sizes} cell={(variant, size) => <Card variant={variant} size={size} header={({
    headingId
  }) => <h3 id={headingId} style={{
    margin: 0
  }}>\r
              Shipping report\r
            </h3>}>\r
          <p style={{
      margin: 0
    }}>Three orders are ready to send.</p>\r
        </Card>} />
}`,...s.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'outlined',
    header: ({
      headingId
    }) => <h3 id={headingId}>Outlined Card</h3>,
    children: <p>A card with a visible border and no shadow.</p>
  }
}`,...o.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'elevated',
    header: ({
      headingId
    }) => <h3 id={headingId}>Elevated Card</h3>,
    children: <p>A card with a box shadow for depth.</p>
  }
}`,...l.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'filled',
    header: ({
      headingId
    }) => <h3 id={headingId}>Filled Card</h3>,
    children: <p>A card with a filled background color.</p>
  }
}`,...c.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    header: ({
      headingId
    }) => <h3 id={headingId}>Small Card</h3>,
    children: <p>Compact card for dense layouts.</p>
  }
}`,...m.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'md',
    header: ({
      headingId
    }) => <h3 id={headingId}>Medium Card</h3>,
    children: <p>Default card size.</p>
  }
}`,...p.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    header: ({
      headingId
    }) => <h3 id={headingId}>Large Card</h3>,
    children: <p>Spacious card for feature highlights.</p>
  }
}`,...h.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'outlined',
    size: 'md',
    header: ({
      headingId
    }) => <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>\r
        <h3 id={headingId} style={{
        margin: 0
      }}>\r
          Product Name\r
        </h3>\r
        <span style={{
        fontWeight: 600
      }}>$29.99</span>\r
      </div>,
    children: <p style={{
      margin: 0
    }}>A detailed product description explaining features and benefits.</p>,
    footer: () => <div style={{
      display: 'flex',
      gap: '0.5rem'
    }}>\r
        <button type="button">Add to Cart</button>\r
        <button type="button">Details</button>\r
      </div>
  }
}`,...u.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'md',
    header: ({
      headingId
    }) => <h3 id={headingId}>Account summary</h3>,
    children: undefined,
    footer: () => <button type="button">View account</button>
  }
}`,...g.parameters?.docs?.source},description:{story:"A compact card keeps its size-specific gap when the optional body is absent.",...g.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Light & Dark (side by side)',
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    minHeight: '100vh'
  }}>\r
      <div data-theme="light" style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      padding: '2rem',
      background: 'var(--ui-color-background)'
    }}>\r
        <p style={{
        color: 'var(--ui-color-text-secondary)',
        fontSize: '0.75rem',
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        margin: 0
      }}>\r
          Light Mode\r
        </p>\r
        <Card variant="outlined" header={({
        headingId
      }) => <h3 id={headingId}>Outlined</h3>}>\r
          <p>Light mode outlined card.</p>\r
        </Card>\r
        <Card variant="elevated" header={({
        headingId
      }) => <h3 id={headingId}>Elevated</h3>}>\r
          <p>Light mode elevated card.</p>\r
        </Card>\r
        <Card variant="filled" header={({
        headingId
      }) => <h3 id={headingId}>Filled</h3>}>\r
          <p>Light mode filled card.</p>\r
        </Card>\r
      </div>\r
      <div data-theme="dark" style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      padding: '2rem',
      background: 'var(--ui-color-background)'
    }}>\r
        <p style={{
        color: 'var(--ui-color-text-secondary)',
        fontSize: '0.75rem',
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        margin: 0
      }}>\r
          Dark Mode\r
        </p>\r
        <Card variant="outlined" header={({
        headingId
      }) => <h3 id={headingId}>Outlined</h3>}>\r
          <p>Dark mode outlined card.</p>\r
        </Card>\r
        <Card variant="elevated" header={({
        headingId
      }) => <h3 id={headingId}>Elevated</h3>}>\r
          <p>Dark mode elevated card.</p>\r
        </Card>\r
        <Card variant="filled" header={({
        headingId
      }) => <h3 id={headingId}>Filled</h3>}>\r
          <p>Dark mode filled card.</p>\r
        </Card>\r
      </div>\r
    </div>
}`,...f.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}},d.d(a,{},{DarkMode:x,Elevated:l,Filled:c,FullCard:u,HeaderAndFooterOnly:g,Large:h,LightAndDarkSideBySide:f,LightMode:y,Medium:p,Outlined:o,Showcase:s,Small:m,__namedExportsOrder:["Showcase","Outlined","Elevated","Filled","Small","Medium","Large","FullCard","HeaderAndFooterOnly","LightAndDarkSideBySide","LightMode","DarkMode"]})},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,d,t="";if("string"==typeof e||"number"==typeof e)t+=e;else if("object"==typeof e)if(Array.isArray(e)){var i=e.length;for(a=0;a<i;a++)e[a]&&(d=r(e[a]))&&(t&&(t+=" "),t+=d)}else for(d in e)e[d]&&(t&&(t+=" "),t+=d);return t}a.A=function clsx(){for(var e,a,d=0,t="",i=arguments.length;d<i;d++)(e=arguments[d])&&(a=r(e))&&(t&&(t+=" "),t+=a);return t}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,d){var t=d("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=Symbol.for("react.element"),n=Symbol.for("react.fragment"),s=Object.prototype.hasOwnProperty,o=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,d){var t,n={},c=null,m=null;for(t in void 0!==d&&(c=""+d),void 0!==a.key&&(c=""+a.key),void 0!==a.ref&&(m=a.ref),a)s.call(a,t)&&!l.hasOwnProperty(t)&&(n[t]=a[t]);if(e&&e.defaultProps)for(t in a=e.defaultProps)void 0===n[t]&&(n[t]=a[t]);return{$$typeof:i,type:e,key:c,ref:m,props:n,_owner:o.current}}a.Fragment=n,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,d){e.exports=d("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/utilities/forwardRef/index.ts"(e,a,d){var t=d("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let i=parseInt(t.version.split(".")[0],10)>=19;function forwardRef(e){return i?e:(0,t.forwardRef)((a,d)=>e({...a,ref:d??void 0}))}d.d(a,{},{R:forwardRef})},"./.storybook/Examples.tsx"(e,a,d){var t=d("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),i=d("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=d("./.storybook/Examples.module.scss");let s={sm:"Small",md:"Medium",lg:"Large",xl:"Extra large"};function exampleLabel(e){return s[e]??e.charAt(0).toUpperCase()+e.slice(1)}function ExampleGrid({children:e}){return(0,t.jsx)("div",{className:n.A.grid,children:e})}function Example({title:e,children:a}){return(0,t.jsxs)("section",{className:n.A.example,children:[(0,t.jsx)("h3",{className:n.A.label,children:e}),a]})}function ExampleMatrix({label:e,rowHeading:a,rows:d,columns:s,cell:o}){let l=(0,i.useId)();return(0,t.jsx)("div",{"aria-labelledby":l,className:n.A.matrix,role:"region",tabIndex:0,children:(0,t.jsxs)("table",{children:[(0,t.jsx)("caption",{id:l,children:e}),(0,t.jsx)("thead",{children:(0,t.jsxs)("tr",{children:[(0,t.jsx)("th",{scope:"col",children:a}),s.map(e=>(0,t.jsx)("th",{scope:"col",children:exampleLabel(e)},e))]})}),(0,t.jsx)("tbody",{children:d.map(e=>(0,t.jsxs)("tr",{children:[(0,t.jsx)("th",{scope:"row",children:exampleLabel(e)}),s.map(a=>(0,t.jsx)("td",{children:o(e,a)},a))]},e))})]})})}ExampleGrid.__docgenInfo={description:"",methods:[],displayName:"ExampleGrid",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""}}},Example.__docgenInfo={description:"",methods:[],displayName:"Example",props:{title:{required:!0,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}},ExampleMatrix.__docgenInfo={description:"",methods:[],displayName:"ExampleMatrix",props:{label:{required:!0,tsType:{name:"string"},description:""},rowHeading:{required:!0,tsType:{name:"string"},description:""},rows:{required:!0,tsType:{name:"Array",elements:[{name:"Row"}],raw:"readonly Row[]"},description:""},columns:{required:!0,tsType:{name:"Array",elements:[{name:"Column"}],raw:"readonly Column[]"},description:""},cell:{required:!0,tsType:{name:"signature",type:"function",raw:"(row: Row, column: Column) => ReactNode",signature:{arguments:[{type:{name:"Row"},name:"row"},{type:{name:"Column"},name:"column"}],return:{name:"ReactNode"}}},description:""}}},d.d(a,{},{J:ExampleGrid,L:["sm","md","lg"],R:Example,U:ExampleMatrix,h:exampleLabel})},"./src/components/Card/Card.tsx"(e,a,d){d.d(a,{Z:()=>c});var t=d("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),i=d("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),n=d("../ui-base/src/utilities/forwardRef/index.ts"),s=d("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");function hasSlotContent(e){return null!=e&&"boolean"!=typeof e&&""!==e}let o=n.R(function BaseCardRender({ref:e,header:a,children:d,footer:n,className:o,headerClassName:l,bodyClassName:c,footerClassName:m,id:p,style:h,"aria-label":u,"aria-labelledby":g,"aria-describedby":f}){let y=(0,s.useId)(),x=`card-heading-${y}`,v=a?.({headingId:x}),b=n?.(),j=g??(hasSlotContent(v)?x:void 0),C=i.A("card-v1G7m5zNp6",o);return(0,t.jsxs)("article",{ref:e,id:p,className:C,style:h,"aria-label":u,"aria-labelledby":j,"aria-describedby":f,children:[hasSlotContent(v)?(0,t.jsx)("div",{className:i.A("header-dktTTxcKjv",l),children:v}):null,hasSlotContent(d)?(0,t.jsx)("div",{className:i.A("body-ZP6X1d7qmw",c),children:d}):null,hasSlotContent(b)?(0,t.jsx)("div",{className:i.A("footer-hSoOwTKYl3",m),children:b}):null]})});o.__docgenInfo={description:"Unstyled accessible card primitive.\n\nRenders an `<article>` element with `aria-labelledby` linked to the heading\ninside the card. Provides `header`, `children` (body), and `footer` slots.\n\nConsumers control the heading level by rendering their own heading element\ninside the `header` render function and applying the provided `headingId`.\n\n@see https://inclusive-components.design/cards/",methods:[],displayName:"BaseCard",props:{header:{required:!1,tsType:{name:"signature",type:"function",raw:"(props: BaseCardHeaderProps) => ReactNode",signature:{arguments:[{type:{name:"BaseCardHeaderProps"},name:"props"}],return:{name:"ReactNode"}}},description:"Render function for the card header. Receives `{ headingId }` which must\nbe applied to the heading element so the card is labelled by its title."},children:{required:!1,tsType:{name:"ReactNode"},description:"Card body content."},footer:{required:!1,tsType:{name:"signature",type:"function",raw:"() => ReactNode",signature:{arguments:[],return:{name:"ReactNode"}}},description:"Render function for optional footer content (actions, metadata)."},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the `<article>` element."},headerClassName:{required:!1,tsType:{name:"string"},description:"CSS class applied to the header wrapper."},bodyClassName:{required:!1,tsType:{name:"string"},description:"CSS class applied to the body wrapper."},footerClassName:{required:!1,tsType:{name:"string"},description:"CSS class applied to the footer wrapper."},id:{required:!1,tsType:{name:"string"},description:"HTML `id` attribute."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles applied to the `<article>` element."},"aria-label":{required:!1,tsType:{name:"string"},description:""},"aria-labelledby":{required:!1,tsType:{name:"string"},description:""},"aria-describedby":{required:!1,tsType:{name:"string"},description:""},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLElement"}],raw:"Ref<HTMLElement>"},description:""}}};var l={card:"card-If0911zu3c",outlined:"outlined-tXKJtoLOfQ",elevated:"elevated-NC0FJbJVL4",filled:"filled-WUOIRiCsjQ",sm:"sm-Uwst8fKXl0",header:"header-wCYmo0jWoo",body:"body-vSeXabfgbQ",footer:"footer-Bd1Xs0eJ4Y",md:"md-uytXgBA1SX",lg:"lg-M0pXxz554Y",fullWidth:"fullWidth-spxqAOq1Pg"};let c=n.R(function CardRender({ref:e,variant:a="outlined",size:d="md",fullWidth:n=!1,className:s,headerClassName:c,bodyClassName:m,footerClassName:p,style:h,...u}){let g=i.A(l.card,l[a],l[d],n&&l.fullWidth,s);return(0,t.jsx)(o,{ref:e,className:g,headerClassName:i.A(l.header,c),bodyClassName:i.A(l.body,m),footerClassName:i.A(l.footer,p),style:h,...u})});c.__docgenInfo={description:`Styled card component.

Wraps \`BaseCard\` with variant styling (outlined, elevated, filled),
size presets, and theme integration.`,methods:[],displayName:"Card",props:{variant:{required:!1,tsType:{name:"union",raw:"'outlined' | 'elevated' | 'filled'",elements:[{name:"literal",value:"'outlined'"},{name:"literal",value:"'elevated'"},{name:"literal",value:"'filled'"}]},description:"Visual variant. @default 'outlined'",defaultValue:{value:"'outlined'",computed:!1}},size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"Size (controls padding, font-size, border-radius). @default 'md'",defaultValue:{value:"'md'",computed:!1}},fullWidth:{required:!1,tsType:{name:"boolean"},description:"Stretches the card to fill its container width.",defaultValue:{value:"false",computed:!1}},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the outer element."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles applied to the outer element."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLElement"}],raw:"Ref<HTMLElement>"},description:""}},composes:["Omit"]}}}]);