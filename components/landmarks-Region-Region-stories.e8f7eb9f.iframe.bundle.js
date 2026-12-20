"use strict";(globalThis.rspackChunkui_components||=[]).push([["kp"],{"./.storybook/Examples.module.scss"(e,r){r.A={grid:"grid-ivWUWQbQfl",example:"example-SWZfugahQT",matrix:"matrix-hcOamQxNhy",label:"label-QywK5amAgd"}},"./src/landmarks/Region/Region.stories.tsx"(e,r,i){i.r(r),i.d(r,{CustomStyled:()=>g,Default:()=>c,Flush:()=>m,MultipleRegions:()=>u,Showcase:()=>d,WithHeading:()=>p,__namedExportsOrder:()=>x,default:()=>o});var a=i("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=i("./.storybook/Examples.tsx"),t=i("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),n=i("../ui-base/src/base/BaseLandmarks/BaseLandmarks.tsx");let l=i("../ui-base/src/utilities/forwardRef/index.ts").R(function RegionRender({ref:e,variant:r="card",className:i,...s}){let l=t.A("region-aQPKGf6fEe","flush"===r&&"regionFlush-IR1L5Y8l2E",i);return(0,a.jsx)(n.V,{ref:e,className:l,...s})});l.__docgenInfo={description:`Styled region landmark for important page sections.

Renders a \`<section>\` element with accessible name (required for landmark status).
Customize via CSS custom properties:
- \`--landmark-region-padding\`
- \`--landmark-region-margin\`
- \`--landmark-region-bg\`
- \`--landmark-region-border\`
- \`--landmark-region-border-radius\`

@example
<Region label="Quick stats">
  <StatCard label="Users" value={1234} />
  <StatCard label="Revenue" value="$56k" />
</Region>

@example
<Region labelledBy="section-title" variant="flush">
  <h2 id="section-title">Featured Products</h2>
  <ProductGrid />
</Region>`,methods:[],displayName:"Region",props:{ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLElement"}],raw:"Ref<HTMLElement>"},description:""},variant:{defaultValue:{value:"'card'",computed:!1},required:!1}}};var o={title:"Landmarks/Region",component:l,tags:["autodocs"],parameters:{docs:{description:{component:"The Region landmark represents a perceivable section of the page that is important enough to be included in a summary. Requires an accessible name (label or labelledBy) to be recognized as a landmark."}}},argTypes:{variant:{control:"radio",options:["card","flush"],description:"Visual variant",table:{defaultValue:{summary:"card"}}},label:{control:"text",description:"Accessible name for the region (via aria-label)"},labelledBy:{control:"text",description:"ID of element providing accessible name (via aria-labelledby)"}}};let d={name:"Card and flush regions",parameters:{controls:{disable:!0}},render:()=>(0,a.jsxs)(s.J,{children:[(0,a.jsx)(s.R,{title:"Card region",children:(0,a.jsxs)(l,{label:"Delivery status",variant:"card",children:[(0,a.jsx)("h4",{children:"Delivery status"}),(0,a.jsx)("p",{children:"Two orders are ready to ship."})]})}),(0,a.jsx)(s.R,{title:"Flush region",children:(0,a.jsxs)(l,{label:"Carrier updates",variant:"flush",children:[(0,a.jsx)("h4",{children:"Carrier updates"}),(0,a.jsx)("p",{children:"Pickup is confirmed for Thursday."})]})})]})},c={args:{label:"Quick stats"},render:e=>(0,a.jsx)(l,{...e,children:(0,a.jsxs)("div",{style:{display:"flex",gap:"16px"},children:[(0,a.jsxs)("div",{style:{textAlign:"center"},children:[(0,a.jsx)("div",{style:{fontSize:"2rem",fontWeight:700},children:"1,234"}),(0,a.jsx)("div",{style:{color:"var(--ui-color-text-secondary)"},children:"Users"})]}),(0,a.jsxs)("div",{style:{textAlign:"center"},children:[(0,a.jsx)("div",{style:{fontSize:"2rem",fontWeight:700},children:"$56k"}),(0,a.jsx)("div",{style:{color:"var(--ui-color-text-secondary)"},children:"Revenue"})]}),(0,a.jsxs)("div",{style:{textAlign:"center"},children:[(0,a.jsx)("div",{style:{fontSize:"2rem",fontWeight:700},children:"89%"}),(0,a.jsx)("div",{style:{color:"var(--ui-color-text-secondary)"},children:"Satisfaction"})]})]})})},p={name:"With Heading (labelledBy)",render:()=>(0,a.jsxs)(l,{labelledBy:"featured-heading",children:[(0,a.jsx)("h2",{id:"featured-heading",style:{margin:"0 0 16px"},children:"Featured Products"}),(0,a.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:"16px"},children:[(0,a.jsx)("div",{style:{padding:"16px",background:"#f5f5f5",color:"#111827",colorScheme:"light",borderRadius:"4px"},children:"Product 1"}),(0,a.jsx)("div",{style:{padding:"16px",background:"#f5f5f5",color:"#111827",colorScheme:"light",borderRadius:"4px"},children:"Product 2"}),(0,a.jsx)("div",{style:{padding:"16px",background:"#f5f5f5",color:"#111827",colorScheme:"light",borderRadius:"4px"},children:"Product 3"})]})]})},m={args:{label:"Content section",variant:"flush"},render:e=>(0,a.jsx)("div",{style:{padding:"24px"},children:(0,a.jsxs)(l,{...e,children:[(0,a.jsx)("h2",{style:{margin:"0 0 16px"},children:"Section Title"}),(0,a.jsx)("p",{children:"This region has no visual styling (flush variant) but still provides semantic landmark navigation for assistive technologies."})]})})},u={render:()=>(0,a.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"24px"},children:[(0,a.jsxs)(l,{label:"Statistics",children:[(0,a.jsx)("h3",{style:{margin:"0 0 12px"},children:"Statistics"}),(0,a.jsx)("p",{children:"Key metrics and data visualizations."})]}),(0,a.jsxs)(l,{label:"Recent activity",children:[(0,a.jsx)("h3",{style:{margin:"0 0 12px"},children:"Recent Activity"}),(0,a.jsxs)("ul",{style:{margin:0,paddingLeft:"20px"},children:[(0,a.jsx)("li",{children:"User signed up"}),(0,a.jsx)("li",{children:"Order completed"}),(0,a.jsx)("li",{children:"Review submitted"})]})]}),(0,a.jsxs)(l,{label:"Notifications",children:[(0,a.jsx)("h3",{style:{margin:"0 0 12px"},children:"Notifications"}),(0,a.jsx)("p",{children:"You have 3 unread messages."})]})]})},g={args:{label:"Highlighted section"},render:e=>(0,a.jsxs)(l,{...e,style:{"--landmark-region-bg":"#e3f2fd",color:"#111827","--landmark-region-border":"2px solid #2196f3","--landmark-region-border-radius":"16px","--landmark-region-padding":"24px"},children:[(0,a.jsx)("h3",{style:{margin:"0 0 12px",color:"#1565c0"},children:"Important Notice"}),(0,a.jsx)("p",{style:{margin:0},children:"This region has custom styling via CSS custom properties."})]})},x=["Showcase","Default","WithHeading","Flush","MultipleRegions","CustomStyled"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Card and flush regions',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleGrid>\r
      <Example title="Card region">\r
        <Region label="Delivery status" variant="card">\r
          <h4>Delivery status</h4>\r
          <p>Two orders are ready to ship.</p>\r
        </Region>\r
      </Example>\r
      <Example title="Flush region">\r
        <Region label="Carrier updates" variant="flush">\r
          <h4>Carrier updates</h4>\r
          <p>Pickup is confirmed for Thursday.</p>\r
        </Region>\r
      </Example>\r
    </ExampleGrid>
}`,...d.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Quick stats'
  },
  render: args => <Region {...args}>\r
      <div style={{
      display: 'flex',
      gap: '16px'
    }}>\r
        <div style={{
        textAlign: 'center'
      }}>\r
          <div style={{
          fontSize: '2rem',
          fontWeight: 700
        }}>1,234</div>\r
          <div style={{
          color: 'var(--ui-color-text-secondary)'
        }}>Users</div>\r
        </div>\r
        <div style={{
        textAlign: 'center'
      }}>\r
          <div style={{
          fontSize: '2rem',
          fontWeight: 700
        }}>$56k</div>\r
          <div style={{
          color: 'var(--ui-color-text-secondary)'
        }}>Revenue</div>\r
        </div>\r
        <div style={{
        textAlign: 'center'
      }}>\r
          <div style={{
          fontSize: '2rem',
          fontWeight: 700
        }}>89%</div>\r
          <div style={{
          color: 'var(--ui-color-text-secondary)'
        }}>Satisfaction</div>\r
        </div>\r
      </div>\r
    </Region>
}`,...c.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'With Heading (labelledBy)',
  render: () => <Region labelledBy="featured-heading">\r
      <h2 id="featured-heading" style={{
      margin: '0 0 16px'
    }}>\r
        Featured Products\r
      </h2>\r
      <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '16px'
    }}>\r
        <div style={{
        padding: '16px',
        background: '#f5f5f5',
        color: '#111827',
        colorScheme: 'light',
        borderRadius: '4px'
      }}>\r
          Product 1\r
        </div>\r
        <div style={{
        padding: '16px',
        background: '#f5f5f5',
        color: '#111827',
        colorScheme: 'light',
        borderRadius: '4px'
      }}>\r
          Product 2\r
        </div>\r
        <div style={{
        padding: '16px',
        background: '#f5f5f5',
        color: '#111827',
        colorScheme: 'light',
        borderRadius: '4px'
      }}>\r
          Product 3\r
        </div>\r
      </div>\r
    </Region>
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Content section',
    variant: 'flush'
  },
  render: args => <div style={{
    padding: '24px'
  }}>\r
      <Region {...args}>\r
        <h2 style={{
        margin: '0 0 16px'
      }}>Section Title</h2>\r
        <p>\r
          This region has no visual styling (flush variant) but still provides semantic landmark navigation for\r
          assistive technologies.\r
        </p>\r
      </Region>\r
    </div>
}`,...m.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '24px'
  }}>\r
      <Region label="Statistics">\r
        <h3 style={{
        margin: '0 0 12px'
      }}>Statistics</h3>\r
        <p>Key metrics and data visualizations.</p>\r
      </Region>\r
\r
      <Region label="Recent activity">\r
        <h3 style={{
        margin: '0 0 12px'
      }}>Recent Activity</h3>\r
        <ul style={{
        margin: 0,
        paddingLeft: '20px'
      }}>\r
          <li>User signed up</li>\r
          <li>Order completed</li>\r
          <li>Review submitted</li>\r
        </ul>\r
      </Region>\r
\r
      <Region label="Notifications">\r
        <h3 style={{
        margin: '0 0 12px'
      }}>Notifications</h3>\r
        <p>You have 3 unread messages.</p>\r
      </Region>\r
    </div>
}`,...u.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Highlighted section'
  },
  render: args => <Region {...args} style={{
    '--landmark-region-bg': '#e3f2fd',
    color: '#111827',
    '--landmark-region-border': '2px solid #2196f3',
    '--landmark-region-border-radius': '16px',
    '--landmark-region-padding': '24px'
  }}>\r
      <h3 style={{
      margin: '0 0 12px',
      color: '#1565c0'
    }}>Important Notice</h3>\r
      <p style={{
      margin: 0
    }}>This region has custom styling via CSS custom properties.</p>\r
    </Region>
}`,...g.parameters?.docs?.source}}}},"../ui-base/src/utilities/composeRefs/index.ts"(e,r,i){var a=i("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let s=parseInt(a.version,10)>=19,t=0;function isCallbackRefDeliveryActive(){return t>0}function deliverCallbackRef(e,r){t+=1;try{return e(r)}finally{t-=1}}function assignRef(e,r){if("function"==typeof e)return deliverCallbackRef(e,r);e&&(e.current=r)}function composeRefs(...e){let r;return i=>{if(r?.(),null===i)return;let a=e.map(e=>{let r=assignRef(e,i);return"function"==typeof r?r:()=>assignRef(e,null)}),n=!0,cleanup=()=>{if(n){n=!1,r=void 0,t+=1;try{a.reverse().forEach(e=>e())}finally{t-=1}}};return r=cleanup,s?cleanup:void 0}}function useComposedRefs(e,r,i){return(0,a.useMemo)(()=>composeRefs(e,r,i),[e,r,i])}function useComposedImperativeHandle(e,r,i){let s=useComposedRefs(e,void 0);(0,a.useImperativeHandle)(s,r,i)}i.d(r,{},{C:useComposedImperativeHandle,D:isCallbackRefDeliveryActive,s:useComposedRefs,t:composeRefs})},"../ui-base/src/utilities/forwardRef/index.ts"(e,r,i){var a=i("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let s=parseInt(a.version.split(".")[0],10)>=19;function forwardRef(e){return s?e:(0,a.forwardRef)((r,i)=>e({...r,ref:i??void 0}))}i.d(r,{},{R:forwardRef})},"./.storybook/Examples.tsx"(e,r,i){var a=i("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=i("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),t=i("./.storybook/Examples.module.scss");let n={sm:"Small",md:"Medium",lg:"Large",xl:"Extra large"};function exampleLabel(e){return n[e]??e.charAt(0).toUpperCase()+e.slice(1)}function ExampleGrid({children:e}){return(0,a.jsx)("div",{className:t.A.grid,children:e})}function Example({title:e,children:r}){return(0,a.jsxs)("section",{className:t.A.example,children:[(0,a.jsx)("h3",{className:t.A.label,children:e}),r]})}function ExampleMatrix({label:e,rowHeading:r,rows:i,columns:n,cell:l}){let o=(0,s.useId)();return(0,a.jsx)("div",{"aria-labelledby":o,className:t.A.matrix,role:"region",tabIndex:0,children:(0,a.jsxs)("table",{children:[(0,a.jsx)("caption",{id:o,children:e}),(0,a.jsx)("thead",{children:(0,a.jsxs)("tr",{children:[(0,a.jsx)("th",{scope:"col",children:r}),n.map(e=>(0,a.jsx)("th",{scope:"col",children:exampleLabel(e)},e))]})}),(0,a.jsx)("tbody",{children:i.map(e=>(0,a.jsxs)("tr",{children:[(0,a.jsx)("th",{scope:"row",children:exampleLabel(e)}),n.map(r=>(0,a.jsx)("td",{children:l(e,r)},r))]},e))})]})})}ExampleGrid.__docgenInfo={description:"",methods:[],displayName:"ExampleGrid",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""}}},Example.__docgenInfo={description:"",methods:[],displayName:"Example",props:{title:{required:!0,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}},ExampleMatrix.__docgenInfo={description:"",methods:[],displayName:"ExampleMatrix",props:{label:{required:!0,tsType:{name:"string"},description:""},rowHeading:{required:!0,tsType:{name:"string"},description:""},rows:{required:!0,tsType:{name:"Array",elements:[{name:"Row"}],raw:"readonly Row[]"},description:""},columns:{required:!0,tsType:{name:"Array",elements:[{name:"Column"}],raw:"readonly Column[]"},description:""},cell:{required:!0,tsType:{name:"signature",type:"function",raw:"(row: Row, column: Column) => ReactNode",signature:{arguments:[{type:{name:"Row"},name:"row"},{type:{name:"Column"},name:"column"}],return:{name:"ReactNode"}}},description:""}}},i.d(r,{},{J:ExampleGrid,L:["sm","md","lg"],R:Example,U:ExampleMatrix,h:exampleLabel})}}]);