/*! LICENSE: components-Text-Text-stories.b72d609c.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["h6"],{"./.storybook/Examples.module.scss"(e,a){a.A={grid:"grid-ivWUWQbQfl",example:"example-SWZfugahQT",matrix:"matrix-hcOamQxNhy",label:"label-QywK5amAgd"}},"./src/components/Text/Text.stories.tsx"(e,a,t){t.r(a),t.d(a,{AllSizes:()=>h,AllVariants:()=>y,AllWeights:()=>g,Caption:()=>b,DarkMode:()=>w,Default:()=>x,ElementVariants:()=>v,InlineRichContent:()=>f,LightMode:()=>j,Showcase:()=>u,Truncate:()=>T,__namedExportsOrder:()=>k,default:()=>m});var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),n=t("./.storybook/Examples.tsx"),i=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),o=t("../ui-base/src/utilities/forwardRef/index.ts");let d=o.R(function BaseTextRender({ref:e,as:a="span",children:t,className:n,id:o,style:d,"aria-describedby":l}){let c={id:o,className:i.A("reset-z79DUaSdnh",n),style:d,"aria-describedby":l};return"p"===a?(0,s.jsx)("p",{ref:e,...c,children:t}):"div"===a?(0,s.jsx)("div",{ref:e,...c,children:t}):(0,s.jsx)("span",{ref:e,...c,children:t})});d.__docgenInfo={description:'Unstyled text primitive.\n\nRenders a `<span>`, `<p>`, or `<div>` element depending on the `as` prop.\nAn explicit spacing and typography reset preserves native display and hidden state.\n\n### Usage\n- `as="span"` (default) — inline text fragment inside a sentence or label.\n- `as="p"` — block paragraph; use for standalone prose content.\n- `as="div"` — generic block container when paragraph semantics are incorrect.\n\n### Inline element styling\nThis component does not style inline children (`<strong>`, `<em>`, `<code>`).\nUse the `Text` styled component, which provides scoped CSS rules for those\nelements via design tokens.\n\n@see https://developer.mozilla.org/en-US/docs/Web/HTML/Element/p',methods:[],displayName:"BaseText",props:{as:{required:!1,tsType:{name:"union",raw:"'span' | 'p' | 'div'",elements:[{name:"literal",value:"'span'"},{name:"literal",value:"'p'"},{name:"literal",value:"'div'"}]},description:"HTML element to render. Use `'span'` for inline text, `'p'` for paragraphs.  @default 'span'",defaultValue:{value:"'span'",computed:!1}},children:{required:!1,tsType:{name:"ReactNode"},description:"Text content. May include inline elements such as `<strong>`, `<em>`, or `<code>`."},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the element."},id:{required:!1,tsType:{name:"string"},description:"HTML `id` attribute."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles applied to the element."},"aria-label":{required:!1,tsType:{name:"never"},description:`Text elements cannot have accessible names. Put text alternatives in
children (visible or visually hidden), or label a semantic parent instead.`},"aria-labelledby":{required:!1,tsType:{name:"never"},description:""},"aria-describedby":{required:!1,tsType:{name:"string"},description:"ID of an element that provides a supplementary description."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLElement"}],raw:"Ref<HTMLElement>"},description:""}}};var l={text:"text-IJoS2TZ8F2",sm:"sm-oN9NmWEgMN",md:"md-G4uR0TBUI3",lg:"lg-X2qkyi6ais",regular:"regular-TXz4s4NKCc",medium:"medium-CaBYIvFv_9",semibold:"semibold-uOjDx11GTA",bold:"bold-HDxxFF8Hkr",default:"default-JRuOVQfAXH",muted:"muted-I293y9XpUU",danger:"danger-hMH3au64FT",success:"success-nCYeNyadB9",truncate:"truncate-MgswPytmVI"};let c=o.R(function TextRender({ref:e,size:a="md",weight:t="regular",variant:n="default",truncate:o=!1,as:c,className:m,...p}){let u=i.A(l.text,l[a],l[t],l[n],o&&l.truncate,m);return(0,s.jsx)(d,{ref:e,as:c??(o?"div":"span"),className:u,...p})});c.__docgenInfo={description:`Styled text component for body copy, labels, captions, and inline prose.

Delegates semantic element selection to \`BaseText\` via the \`as\` prop.
Inline markup elements (\`<strong>\`, \`<em>\`, \`<code>\`) are automatically
styled via scoped CSS — no extra classes are needed.

### Examples

\`\`\`tsx
// Default inline text (renders <span>)
<Text>Hello world</Text>

// Block paragraph with inline bold/italic/code
<Text as="p">
  This is <strong>important</strong>, <em>emphasised</em>, and <code>coded</code>.
</Text>

// Muted caption
<Text size="sm" variant="muted">Updated 5 minutes ago</Text>

// Truncated single-line label (renders <div>)
<Text truncate>Very long text that should be clipped</Text>
\`\`\``,methods:[],displayName:"Text",props:{size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"Visual font-size scale.\n- `sm` — 12px, use for captions, helper text, and secondary metadata.\n- `md` — 14px, the default body-text size.\n- `lg` — 16px, use for slightly larger body copy.\n@default 'md'",defaultValue:{value:"'md'",computed:!1}},weight:{required:!1,tsType:{name:"union",raw:"'regular' | 'medium' | 'semibold' | 'bold'",elements:[{name:"literal",value:"'regular'"},{name:"literal",value:"'medium'"},{name:"literal",value:"'semibold'"},{name:"literal",value:"'bold'"}]},description:`Font-weight variant.
@default 'regular'`,defaultValue:{value:"'regular'",computed:!1}},variant:{required:!1,tsType:{name:"union",raw:"'default' | 'muted' | 'danger' | 'success'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'muted'"},{name:"literal",value:"'danger'"},{name:"literal",value:"'success'"}]},description:"Color intent.\n- `default` — primary foreground color.\n- `muted` — de-emphasised secondary text.\n- `danger` — error or destructive-action text.\n- `success` — confirmation or positive-outcome text.\n@default 'default'",defaultValue:{value:"'default'",computed:!1}},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLElement"}],raw:"Ref<HTMLElement>"},description:""},truncate:{defaultValue:{value:"false",computed:!1},required:!1}}};var m={title:"Components/Text",component:c,tags:["autodocs"],argTypes:{as:{control:"select",options:["span","p","div"],description:"HTML element: span by default; truncation uses div by default and accepts p or div.",table:{defaultValue:{summary:"span; div when truncated"}}},size:{control:"select",options:["sm","md","lg"],description:"Visual font-size scale.",table:{defaultValue:{summary:"md"}}},weight:{control:"select",options:["regular","medium","semibold","bold"],description:"Font-weight variant.",table:{defaultValue:{summary:"regular"}}},variant:{control:"select",options:["default","muted","danger","success"],description:"Color intent.",table:{defaultValue:{summary:"default"}}},truncate:{control:!1,description:"Truncate overflowing text on a p/div host. Requires bounded width.",table:{defaultValue:{summary:"false"}}},children:{control:"text",description:"Text content."}},args:{children:"The quick brown fox jumps over the lazy dog.",size:"md",weight:"regular",variant:"default"},render:e=>(0,s.jsx)(c,{...e,truncate:!1}),decorators:[e=>(0,s.jsx)("div",{style:{padding:"2rem",background:"var(--ui-color-background)",color:"var(--ui-color-text-primary)"},children:(0,s.jsx)(e,{})})]};let p="International orders awaiting customs clearance",u={name:"Text styles in context",parameters:{controls:{disable:!0}},render:()=>(0,s.jsxs)(n.J,{children:[(0,s.jsxs)(n.R,{title:"Report notes",children:[(0,s.jsx)(c,{as:"p",size:"lg",weight:"semibold",children:"Weekly shipping report"}),(0,s.jsx)(c,{as:"p",variant:"muted",size:"sm",children:"Updated Monday at 09:00"}),(0,s.jsx)(c,{as:"p",variant:"success",children:"18 shipments arrived on time."}),(0,s.jsx)(c,{as:"p",variant:"danger",children:"Two shipments need attention."})]}),(0,s.jsxs)(n.R,{title:"Truncated label",children:[(0,s.jsx)("div",{style:{width:"12rem"},children:(0,s.jsx)(c,{as:"p",truncate:!0,children:p})}),(0,s.jsxs)("details",{children:[(0,s.jsx)("summary",{children:"Show full label"}),(0,s.jsx)(c,{as:"p",size:"sm",children:p})]})]})]})},x={args:{children:"The quick brown fox jumps over the lazy dog."}},h={name:"All sizes",render:()=>(0,s.jsx)("div",{style:{display:"flex",flexDirection:"column",gap:"0.75rem"},children:["sm","md","lg"].map(e=>(0,s.jsxs)(c,{as:"p",size:e,children:[e," — The quick brown fox jumps over the lazy dog."]},e))})},g={name:"All weights",render:()=>(0,s.jsx)("div",{style:{display:"flex",flexDirection:"column",gap:"0.75rem"},children:["regular","medium","semibold","bold"].map(e=>(0,s.jsxs)(c,{as:"p",weight:e,children:[e," — The quick brown fox jumps over the lazy dog."]},e))})},y={name:"All variants",render:()=>(0,s.jsx)("div",{style:{display:"flex",flexDirection:"column",gap:"0.75rem"},children:["default","muted","danger","success"].map(e=>(0,s.jsxs)(c,{as:"p",variant:e,children:[e," — The quick brown fox jumps over the lazy dog."]},e))})},v={name:"Element variants (span / p / div)",render:()=>(0,s.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"0.75rem"},children:[(0,s.jsxs)("div",{children:["Before the ",(0,s.jsx)(c,{as:"span",children:"inline span"})," and after it."]}),(0,s.jsx)(c,{as:"p",children:"Block paragraph — standalone prose content"}),(0,s.jsx)(c,{as:"div",children:"Block div — generic block container"})]})},f={name:"Inline rich content (strong, em, code)",render:()=>(0,s.jsxs)(c,{as:"p",children:["This sentence contains ",(0,s.jsx)("strong",{children:"bold text"}),", ",(0,s.jsx)("em",{children:"italic text"}),", and ",(0,s.jsx)("code",{children:"inline code"})," — all styled automatically."]})},T={args:{as:"div",children:"This text is very long and will be clipped at the container edge."},argTypes:{as:{control:"select",options:["p","div"]}},render:e=>(0,s.jsx)("div",{style:{width:"200px"},children:(0,s.jsx)(c,{...e,as:"p"===e.as?"p":"div",truncate:!0})})},b={name:"Caption (sm + muted)",render:()=>(0,s.jsx)(c,{size:"sm",variant:"muted",children:"Updated 5 minutes ago"})},j={globals:{theme:"light"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]},w={globals:{theme:"dark"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]},k=["Showcase","Default","AllSizes","AllWeights","AllVariants","ElementVariants","InlineRichContent","Truncate","Caption","LightMode","DarkMode"];u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Text styles in context',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleGrid>\r
      <Example title="Report notes">\r
        <Text as="p" size="lg" weight="semibold">\r
          Weekly shipping report\r
        </Text>\r
        <Text as="p" variant="muted" size="sm">\r
          Updated Monday at 09:00\r
        </Text>\r
        <Text as="p" variant="success">\r
          18 shipments arrived on time.\r
        </Text>\r
        <Text as="p" variant="danger">\r
          Two shipments need attention.\r
        </Text>\r
      </Example>\r
      <Example title="Truncated label">\r
        <div style={{
        width: '12rem'
      }}>\r
          <Text as="p" truncate>\r
            {longOrderLabel}\r
          </Text>\r
        </div>\r
        <details>\r
          <summary>Show full label</summary>\r
          <Text as="p" size="sm">\r
            {longOrderLabel}\r
          </Text>\r
        </details>\r
      </Example>\r
    </ExampleGrid>
}`,...u.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'The quick brown fox jumps over the lazy dog.'
  }
}`,...x.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'All sizes',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem'
  }}>\r
      {(['sm', 'md', 'lg'] as const).map(size => <Text key={size} as="p" size={size}>\r
          {size} — The quick brown fox jumps over the lazy dog.\r
        </Text>)}\r
    </div>
}`,...h.parameters?.docs?.source},description:{story:"Three size variants: `sm` (12 px), `md` (14 px, default), and `lg` (16 px).",...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'All weights',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem'
  }}>\r
      {(['regular', 'medium', 'semibold', 'bold'] as const).map(weight => <Text key={weight} as="p" weight={weight}>\r
          {weight} — The quick brown fox jumps over the lazy dog.\r
        </Text>)}\r
    </div>
}`,...g.parameters?.docs?.source},description:{story:"Four weight variants.",...g.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'All variants',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem'
  }}>\r
      {(['default', 'muted', 'danger', 'success'] as const).map(variant => <Text key={variant} as="p" variant={variant}>\r
          {variant} — The quick brown fox jumps over the lazy dog.\r
        </Text>)}\r
    </div>
}`,...y.parameters?.docs?.source},description:{story:"Color intent variants for different semantic contexts.",...y.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Element variants (span / p / div)',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem'
  }}>\r
      <div>\r
        Before the <Text as="span">inline span</Text> and after it.\r
      </div>\r
      <Text as="p">Block paragraph — standalone prose content</Text>\r
      <Text as="div">Block div — generic block container</Text>\r
    </div>
}`,...v.parameters?.docs?.source},description:{story:'The `as` prop controls which HTML element is rendered. All three produce\r\nthe same typography, with native inline or block flow and semantics.\r\n\nUse `as="p"` for standalone prose, `as="span"` for inline fragments.',...v.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Inline rich content (strong, em, code)',
  render: () => <Text as="p">\r
      This sentence contains <strong>bold text</strong>, <em>italic text</em>, and <code>inline code</code> — all styled\r
      automatically.\r
    </Text>
}`,...f.parameters?.docs?.source},description:{story:"`<strong>`, `<em>`, and `<code>` inside a `Text` are automatically styled\r\nby the component's CSS module — no extra classes required.",...f.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    as: 'div',
    children: 'This text is very long and will be clipped at the container edge.'
  },
  argTypes: {
    as: {
      control: 'select',
      options: ['p', 'div']
    }
  },
  render: args => <div style={{
    width: '200px'
  }}>\r
      <Text {...args} as={args.as === 'p' ? 'p' : 'div'} truncate />\r
    </div>
}`,...T.parameters?.docs?.source},description:{story:'`truncate` clips overflow with an ellipsis. Requires the container to have\r\na bounded width. The default host is a div; use as="p" for a paragraph.',...T.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Caption (sm + muted)',
  render: () => <Text size="sm" variant="muted">\r
      Updated 5 minutes ago\r
    </Text>
}`,...b.parameters?.docs?.source},description:{story:"A common pattern for secondary metadata: small, muted text.",...b.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,t,s="";if("string"==typeof e||"number"==typeof e)s+=e;else if("object"==typeof e)if(Array.isArray(e)){var n=e.length;for(a=0;a<n;a++)e[a]&&(t=r(e[a]))&&(s&&(s+=" "),s+=t)}else for(t in e)e[t]&&(s&&(s+=" "),s+=t);return s}a.A=function clsx(){for(var e,a,t=0,s="",n=arguments.length;t<n;t++)(e=arguments[t])&&(a=r(e))&&(s&&(s+=" "),s+=a);return s}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=Symbol.for("react.element"),i=Symbol.for("react.fragment"),o=Object.prototype.hasOwnProperty,d=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,t){var s,i={},c=null,m=null;for(s in void 0!==t&&(c=""+t),void 0!==a.key&&(c=""+a.key),void 0!==a.ref&&(m=a.ref),a)o.call(a,s)&&!l.hasOwnProperty(s)&&(i[s]=a[s]);if(e&&e.defaultProps)for(s in a=e.defaultProps)void 0===i[s]&&(i[s]=a[s]);return{$$typeof:n,type:e,key:c,ref:m,props:i,_owner:d.current}}a.Fragment=i,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,t){e.exports=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/utilities/forwardRef/index.ts"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let n=parseInt(s.version.split(".")[0],10)>=19;function forwardRef(e){return n?e:(0,s.forwardRef)((a,t)=>e({...a,ref:t??void 0}))}t.d(a,{},{R:forwardRef})},"./.storybook/Examples.tsx"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),n=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=t("./.storybook/Examples.module.scss");let o={sm:"Small",md:"Medium",lg:"Large",xl:"Extra large"};function exampleLabel(e){return o[e]??e.charAt(0).toUpperCase()+e.slice(1)}function ExampleGrid({children:e}){return(0,s.jsx)("div",{className:i.A.grid,children:e})}function Example({title:e,children:a}){return(0,s.jsxs)("section",{className:i.A.example,children:[(0,s.jsx)("h3",{className:i.A.label,children:e}),a]})}function ExampleMatrix({label:e,rowHeading:a,rows:t,columns:o,cell:d}){let l=(0,n.useId)();return(0,s.jsx)("div",{"aria-labelledby":l,className:i.A.matrix,role:"region",tabIndex:0,children:(0,s.jsxs)("table",{children:[(0,s.jsx)("caption",{id:l,children:e}),(0,s.jsx)("thead",{children:(0,s.jsxs)("tr",{children:[(0,s.jsx)("th",{scope:"col",children:a}),o.map(e=>(0,s.jsx)("th",{scope:"col",children:exampleLabel(e)},e))]})}),(0,s.jsx)("tbody",{children:t.map(e=>(0,s.jsxs)("tr",{children:[(0,s.jsx)("th",{scope:"row",children:exampleLabel(e)}),o.map(a=>(0,s.jsx)("td",{children:d(e,a)},a))]},e))})]})})}ExampleGrid.__docgenInfo={description:"",methods:[],displayName:"ExampleGrid",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""}}},Example.__docgenInfo={description:"",methods:[],displayName:"Example",props:{title:{required:!0,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}},ExampleMatrix.__docgenInfo={description:"",methods:[],displayName:"ExampleMatrix",props:{label:{required:!0,tsType:{name:"string"},description:""},rowHeading:{required:!0,tsType:{name:"string"},description:""},rows:{required:!0,tsType:{name:"Array",elements:[{name:"Row"}],raw:"readonly Row[]"},description:""},columns:{required:!0,tsType:{name:"Array",elements:[{name:"Column"}],raw:"readonly Column[]"},description:""},cell:{required:!0,tsType:{name:"signature",type:"function",raw:"(row: Row, column: Column) => ReactNode",signature:{arguments:[{type:{name:"Row"},name:"row"},{type:{name:"Column"},name:"column"}],return:{name:"ReactNode"}}},description:""}}},t.d(a,{},{J:ExampleGrid,L:["sm","md","lg"],R:Example,U:ExampleMatrix,h:exampleLabel})}}]);