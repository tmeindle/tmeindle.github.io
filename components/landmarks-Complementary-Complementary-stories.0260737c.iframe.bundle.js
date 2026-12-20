"use strict";(globalThis.rspackChunkui_components||=[]).push([[8],{"./.storybook/Examples.module.scss"(e,r){r.A={grid:"grid-ivWUWQbQfl",example:"example-SWZfugahQT",matrix:"matrix-hcOamQxNhy",label:"label-QywK5amAgd"}},"./src/landmarks/Complementary/Complementary.stories.tsx"(e,r,a){a.r(r),a.d(r,{CustomStyled:()=>y,Default:()=>c,Inline:()=>x,Showcase:()=>p,Sidebar:()=>h,__namedExportsOrder:()=>g,default:()=>m});var n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=a("./.storybook/Examples.tsx"),l=a("./src/landmarks/stories/LandmarkExample.tsx"),i=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),o=a("../ui-base/src/base/BaseLandmarks/BaseLandmarks.tsx");let d=a("../ui-base/src/utilities/forwardRef/index.ts").R(function ComplementaryRender({ref:e,variant:r="sidebar",className:a,...t}){let s=i.A("complementary-t6wtsZf6fA","inline"===r&&"complementaryInline-VqleVd0MJG",a);return(0,n.jsx)(o.g,{ref:e,className:s,...t})});d.__docgenInfo={description:`Styled complementary landmark for supporting content.

Renders an \`<aside>\` element with sidebar or inline styling.
Customize via CSS custom properties:
- \`--landmark-complementary-width\`
- \`--landmark-complementary-padding\`
- \`--landmark-complementary-bg\`
- \`--landmark-complementary-color\`
- \`--landmark-complementary-border\`
- \`--landmark-complementary-border-radius\` (inline variant)

@example
<Complementary label="Related articles">
  <h2>You might also like</h2>
  <ul>...</ul>
</Complementary>

@example
<Complementary label="Note" variant="inline">
  <p>This is an important note.</p>
</Complementary>`,methods:[],displayName:"Complementary",props:{label:{required:!1,tsType:{name:"string"},description:`Accessible label for the landmark (aria-label).
Use when no visible heading exists for the landmark.
Do NOT include the landmark role in the label (screen readers announce it).`},labelledBy:{required:!1,tsType:{name:"string"},description:"ID of element providing the accessible name (aria-labelledby).\nPreferred over `label` when a visible heading exists.\nCan reference multiple IDs separated by spaces for compound labels."},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the root element."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles."},children:{required:!1,tsType:{name:"ReactNode"},description:"Child content."},variant:{required:!1,tsType:{name:"union",raw:"'sidebar' | 'inline'",elements:[{name:"literal",value:"'sidebar'"},{name:"literal",value:"'inline'"}]},description:"Variant style.\n- `'sidebar'` — fixed width with left border, for page sidebars\n- `'inline'` — auto width with rounded corners, for inline callouts\n@default 'sidebar'",defaultValue:{value:"'sidebar'",computed:!1}},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLElement"}],raw:"Ref<HTMLElement>"},description:""}},composes:["Omit"]};var m={title:"Landmarks/Complementary",component:d,tags:["autodocs"],parameters:{docs:{description:{component:"The Complementary landmark (aside) contains content that is tangentially related to the main content. Commonly used for sidebars, callouts, and related content sections."}}},argTypes:{variant:{control:"radio",options:["sidebar","inline"],description:"Visual variant",table:{defaultValue:{summary:"sidebar"}}},label:{control:"text",description:"Accessible name for the complementary landmark"}}};let p={name:"Sidebar and inline variants",parameters:{controls:{disable:!0}},render:()=>(0,n.jsxs)(s.J,{children:[(0,n.jsx)(l.z,{title:"Sidebar",children:(0,n.jsxs)(d,{label:"Shipment filters",variant:"sidebar",children:[(0,n.jsx)("h4",{children:"Shipment filters"}),(0,n.jsxs)("label",{children:[(0,n.jsx)("input",{type:"checkbox",defaultChecked:!0})," Ready to ship"]})]})}),(0,n.jsx)(l.z,{title:"Inline",children:(0,n.jsxs)(d,{label:"Shipping help",variant:"inline",children:[(0,n.jsx)("h4",{children:"Shipping help"}),(0,n.jsxs)("details",{children:[(0,n.jsx)("summary",{children:"When do orders ship?"}),(0,n.jsx)("p",{children:"Pickup is at 15:00 on business days."})]})]})})]})},c={args:{label:"Related content"},render:e=>(0,n.jsxs)(d,{...e,children:[(0,n.jsx)("h3",{style:{margin:"0 0 12px"},children:"Related Articles"}),(0,n.jsxs)("ul",{style:{margin:0,paddingLeft:"20px"},children:[(0,n.jsx)("li",{children:(0,n.jsx)("a",{href:"/getting-started",children:"Getting Started Guide"})}),(0,n.jsx)("li",{children:(0,n.jsx)("a",{href:"/best-practices",children:"Best Practices"})}),(0,n.jsx)("li",{children:(0,n.jsx)("a",{href:"/advanced",children:"Advanced Topics"})})]})]})},u=[{slug:"introduction",title:"Introduction",description:"An overview of the article."},{slug:"getting-started",title:"Getting Started",description:"The first steps for using the examples."},{slug:"api-reference",title:"API Reference",description:"The available properties and their purposes."},{slug:"examples",title:"Examples",description:"Practical ways to apply the article."}];function SidebarTemplate(e){let r=(0,t.useId)(),a=`${r}-contents`;return(0,n.jsxs)("div",{style:{display:"flex",gap:"24px"},children:[(0,n.jsxs)("main",{style:{flex:1,padding:"16px"},children:[(0,n.jsx)("h1",{children:"Main Content"}),u.map(e=>(0,n.jsxs)("section",{children:[(0,n.jsx)("h2",{id:`${r}-${e.slug}`,tabIndex:-1,children:e.title}),(0,n.jsx)("p",{children:e.description})]},e.slug))]}),(0,n.jsxs)(d,{...e,children:[(0,n.jsx)("h3",{id:a,style:{margin:"0 0 12px"},children:"On this page"}),(0,n.jsx)("nav",{"aria-labelledby":a,children:(0,n.jsx)("ul",{style:{margin:0,paddingLeft:"20px"},children:u.map(e=>(0,n.jsx)("li",{children:(0,n.jsx)("a",{href:`#${r}-${e.slug}`,children:e.title})},e.slug))})})]})]})}let h={args:{label:"Page navigation",variant:"sidebar"},render:e=>(0,n.jsx)(SidebarTemplate,{...e})},x={args:{label:"Note",variant:"inline"},render:e=>(0,n.jsxs)("div",{style:{maxWidth:"600px"},children:[(0,n.jsx)("p",{children:"Regular paragraph text here explaining a concept..."}),(0,n.jsxs)(d,{...e,children:[(0,n.jsx)("strong",{style:{display:"block",marginBottom:"8px"},children:"💡 Pro Tip"}),(0,n.jsx)("p",{style:{margin:0},children:"This is an inline callout with supplementary information that's related to but not part of the main content."})]}),(0,n.jsx)("p",{children:"More content continues after the callout..."})]})},y={args:{label:"Advertisement"},render:e=>(0,n.jsxs)(d,{...e,style:{"--landmark-complementary-width":"300px","--landmark-complementary-bg":"#fff8e1","--landmark-complementary-color":"#111827","--landmark-complementary-border":"2px solid #ffc107"},children:[(0,n.jsx)("h3",{style:{margin:"0 0 8px",color:"#a14d00"},children:"Sponsored"}),(0,n.jsx)("p",{style:{margin:0},children:"Custom styled complementary content."})]})},g=["Showcase","Default","Sidebar","Inline","CustomStyled"];p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Sidebar and inline variants',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleGrid>\r
      <LandmarkExample title="Sidebar">\r
        <Complementary label="Shipment filters" variant="sidebar">\r
          <h4>Shipment filters</h4>\r
          <label>\r
            <input type="checkbox" defaultChecked /> Ready to ship\r
          </label>\r
        </Complementary>\r
      </LandmarkExample>\r
      <LandmarkExample title="Inline">\r
        <Complementary label="Shipping help" variant="inline">\r
          <h4>Shipping help</h4>\r
          <details>\r
            <summary>When do orders ship?</summary>\r
            <p>Pickup is at 15:00 on business days.</p>\r
          </details>\r
        </Complementary>\r
      </LandmarkExample>\r
    </ExampleGrid>
}`,...p.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Related content'
  },
  render: args => <Complementary {...args}>\r
      <h3 style={{
      margin: '0 0 12px'
    }}>Related Articles</h3>\r
      <ul style={{
      margin: 0,
      paddingLeft: '20px'
    }}>\r
        <li>\r
          <a href="/getting-started">Getting Started Guide</a>\r
        </li>\r
        <li>\r
          <a href="/best-practices">Best Practices</a>\r
        </li>\r
        <li>\r
          <a href="/advanced">Advanced Topics</a>\r
        </li>\r
      </ul>\r
    </Complementary>
}`,...c.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Page navigation',
    variant: 'sidebar'
  },
  render: args => <SidebarTemplate {...args} />
}`,...h.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Note',
    variant: 'inline'
  },
  render: args => <div style={{
    maxWidth: '600px'
  }}>\r
      <p>Regular paragraph text here explaining a concept...</p>\r
      <Complementary {...args}>\r
        <strong style={{
        display: 'block',
        marginBottom: '8px'
      }}>💡 Pro Tip</strong>\r
        <p style={{
        margin: 0
      }}>\r
          This is an inline callout with supplementary information that&apos;s related to but not part of the main\r
          content.\r
        </p>\r
      </Complementary>\r
      <p>More content continues after the callout...</p>\r
    </div>
}`,...x.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Advertisement'
  },
  render: args => <Complementary {...args} style={{
    '--landmark-complementary-width': '300px',
    '--landmark-complementary-bg': '#fff8e1',
    '--landmark-complementary-color': '#111827',
    '--landmark-complementary-border': '2px solid #ffc107'
  }}>\r
      <h3 style={{
      margin: '0 0 8px',
      color: '#a14d00'
    }}>Sponsored</h3>\r
      <p style={{
      margin: 0
    }}>Custom styled complementary content.</p>\r
    </Complementary>
}`,...y.parameters?.docs?.source}}}},"../ui-base/src/utilities/composeRefs/index.ts"(e,r,a){var n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let t=parseInt(n.version,10)>=19,s=0;function isCallbackRefDeliveryActive(){return s>0}function deliverCallbackRef(e,r){s+=1;try{return e(r)}finally{s-=1}}function assignRef(e,r){if("function"==typeof e)return deliverCallbackRef(e,r);e&&(e.current=r)}function composeRefs(...e){let r;return a=>{if(r?.(),null===a)return;let n=e.map(e=>{let r=assignRef(e,a);return"function"==typeof r?r:()=>assignRef(e,null)}),l=!0,cleanup=()=>{if(l){l=!1,r=void 0,s+=1;try{n.reverse().forEach(e=>e())}finally{s-=1}}};return r=cleanup,t?cleanup:void 0}}function useComposedRefs(e,r,a){return(0,n.useMemo)(()=>composeRefs(e,r,a),[e,r,a])}function useComposedImperativeHandle(e,r,a){let t=useComposedRefs(e,void 0);(0,n.useImperativeHandle)(t,r,a)}a.d(r,{},{C:useComposedImperativeHandle,D:isCallbackRefDeliveryActive,s:useComposedRefs,t:composeRefs})},"../ui-base/src/utilities/forwardRef/index.ts"(e,r,a){var n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let t=parseInt(n.version.split(".")[0],10)>=19;function forwardRef(e){return t?e:(0,n.forwardRef)((r,a)=>e({...r,ref:a??void 0}))}a.d(r,{},{R:forwardRef})},"./.storybook/Examples.tsx"(e,r,a){var n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=a("./.storybook/Examples.module.scss");let l={sm:"Small",md:"Medium",lg:"Large",xl:"Extra large"};function exampleLabel(e){return l[e]??e.charAt(0).toUpperCase()+e.slice(1)}function ExampleGrid({children:e}){return(0,n.jsx)("div",{className:s.A.grid,children:e})}function Example({title:e,children:r}){return(0,n.jsxs)("section",{className:s.A.example,children:[(0,n.jsx)("h3",{className:s.A.label,children:e}),r]})}function ExampleMatrix({label:e,rowHeading:r,rows:a,columns:l,cell:i}){let o=(0,t.useId)();return(0,n.jsx)("div",{"aria-labelledby":o,className:s.A.matrix,role:"region",tabIndex:0,children:(0,n.jsxs)("table",{children:[(0,n.jsx)("caption",{id:o,children:e}),(0,n.jsx)("thead",{children:(0,n.jsxs)("tr",{children:[(0,n.jsx)("th",{scope:"col",children:r}),l.map(e=>(0,n.jsx)("th",{scope:"col",children:exampleLabel(e)},e))]})}),(0,n.jsx)("tbody",{children:a.map(e=>(0,n.jsxs)("tr",{children:[(0,n.jsx)("th",{scope:"row",children:exampleLabel(e)}),l.map(r=>(0,n.jsx)("td",{children:i(e,r)},r))]},e))})]})})}ExampleGrid.__docgenInfo={description:"",methods:[],displayName:"ExampleGrid",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""}}},Example.__docgenInfo={description:"",methods:[],displayName:"Example",props:{title:{required:!0,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}},ExampleMatrix.__docgenInfo={description:"",methods:[],displayName:"ExampleMatrix",props:{label:{required:!0,tsType:{name:"string"},description:""},rowHeading:{required:!0,tsType:{name:"string"},description:""},rows:{required:!0,tsType:{name:"Array",elements:[{name:"Row"}],raw:"readonly Row[]"},description:""},columns:{required:!0,tsType:{name:"Array",elements:[{name:"Column"}],raw:"readonly Column[]"},description:""},cell:{required:!0,tsType:{name:"signature",type:"function",raw:"(row: Row, column: Column) => ReactNode",signature:{arguments:[{type:{name:"Row"},name:"row"},{type:{name:"Column"},name:"column"}],return:{name:"ReactNode"}}},description:""}}},a.d(r,{},{J:ExampleGrid,L:["sm","md","lg"],R:Example,U:ExampleMatrix,h:exampleLabel})},"./src/landmarks/stories/LandmarkExample.tsx"(e,r,a){var n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=a("./.storybook/Examples.module.scss");function LandmarkExample({title:e,children:r}){return(0,n.jsxs)("div",{className:t.A.example,children:[(0,n.jsx)("h3",{className:t.A.label,children:e}),r]})}LandmarkExample.__docgenInfo={description:"Page landmarks need a neutral ancestor to retain their native semantics.",methods:[],displayName:"LandmarkExample",props:{title:{required:!0,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}},a.d(r,{},{z:LandmarkExample})}}]);