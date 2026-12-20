"use strict";(globalThis.rspackChunkui_components||=[]).push([["n8"],{"./.storybook/Examples.module.scss"(e,r){r.A={grid:"grid-ivWUWQbQfl",example:"example-SWZfugahQT",matrix:"matrix-hcOamQxNhy",label:"label-QywK5amAgd"}},"./src/landmarks/Navigation/Navigation.stories.tsx"(e,r,a){a.r(r);var i=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),n=a("./.storybook/Examples.tsx"),o=a("./src/landmarks/Navigation/Navigation.tsx");r.default={title:"Landmarks/Navigation",component:o.V,tags:["autodocs"],parameters:{docs:{description:{component:"The Navigation landmark groups navigational links. Multiple navigation landmarks can exist on a page, but each should have a unique label when there are more than one."}}},argTypes:{direction:{control:"radio",options:["horizontal","vertical"],description:"Layout direction for the navigation links",table:{defaultValue:{summary:"horizontal"}}},label:{control:"text",description:"Accessible name for the navigation (required when multiple navs exist)"}}};let t={name:"Directions and current page",parameters:{controls:{disable:!0}},render:()=>(0,i.jsxs)(n.J,{children:[(0,i.jsx)(n.R,{title:"Horizontal navigation",children:(0,i.jsxs)(o.V,{label:"Workspace",children:[(0,i.jsx)("a",{href:"#nav-orders","aria-current":"page",children:"Orders"}),(0,i.jsx)("a",{href:"#nav-inventory",children:"Inventory"})]})}),(0,i.jsx)(n.R,{title:"Vertical navigation",children:(0,i.jsxs)(o.V,{label:"Settings",direction:"vertical",children:[(0,i.jsx)("a",{href:"#nav-inventory","aria-current":"location",children:"Stock levels"}),(0,i.jsx)("a",{href:"#nav-orders",children:"Open orders"})]})}),(0,i.jsxs)("div",{children:[(0,i.jsx)("p",{id:"nav-orders",children:"Orders awaiting pickup"}),(0,i.jsx)("p",{id:"nav-inventory",children:"Inventory available to ship"})]})]})},s={args:{label:"Main"},render:e=>(0,i.jsxs)(o.V,{...e,children:[(0,i.jsx)("a",{href:"#",children:"Home"}),(0,i.jsx)("a",{href:"#",children:"About"}),(0,i.jsx)("a",{href:"#",children:"Services"}),(0,i.jsx)("a",{href:"#",children:"Contact"})]})},l={args:{label:"Primary",direction:"horizontal"},render:e=>(0,i.jsxs)(o.V,{...e,children:[(0,i.jsx)("a",{href:"#",children:"Products"}),(0,i.jsx)("a",{href:"#",children:"Solutions"}),(0,i.jsx)("a",{href:"#",children:"Pricing"}),(0,i.jsx)("a",{href:"#",children:"Resources"}),(0,i.jsx)("a",{href:"#",children:"Company"})]})},d={args:{label:"Sidebar",direction:"vertical"},render:e=>(0,i.jsx)("div",{style:{width:"200px",padding:"16px",background:"#f5f5f5",color:"#111827",colorScheme:"light"},children:(0,i.jsxs)(o.V,{...e,children:[(0,i.jsx)("a",{href:"#",children:"Dashboard"}),(0,i.jsx)("a",{href:"#",children:"Projects"}),(0,i.jsx)("a",{href:"#",children:"Team"}),(0,i.jsx)("a",{href:"#",children:"Reports"}),(0,i.jsx)("a",{href:"#",children:"Settings"})]})})},c={render:()=>(0,i.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"24px"},children:[(0,i.jsxs)(o.V,{label:"Primary",children:[(0,i.jsx)("a",{href:"#",children:"Home"}),(0,i.jsx)("a",{href:"#",children:"Products"}),(0,i.jsx)("a",{href:"#",children:"About"})]}),(0,i.jsxs)(o.V,{label:"Footer",children:[(0,i.jsx)("a",{href:"#",children:"Privacy"}),(0,i.jsx)("a",{href:"#",children:"Terms"}),(0,i.jsx)("a",{href:"#",children:"Contact"})]}),(0,i.jsx)("div",{style:{width:"200px",padding:"16px",background:"#f5f5f5",color:"#111827",colorScheme:"light"},children:(0,i.jsxs)(o.V,{label:"Account",direction:"vertical",children:[(0,i.jsx)("a",{href:"#",children:"Profile"}),(0,i.jsx)("a",{href:"#",children:"Settings"}),(0,i.jsx)("a",{href:"#",children:"Sign Out"})]})})]})},p={args:{label:"Projects"},render:e=>(0,i.jsxs)(o.V,{...e,children:[(0,i.jsx)("a",{href:"/projects/new",style:{padding:"8px 16px",border:"1px solid currentColor",borderRadius:4},children:"New Project"}),(0,i.jsx)("a",{href:"/projects/import",style:{padding:"8px 16px",border:"1px solid currentColor",borderRadius:4},children:"Import"}),(0,i.jsx)("a",{href:"/projects/export",style:{padding:"8px 16px",border:"1px solid currentColor",borderRadius:4},children:"Export"})]})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Directions and current page',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleGrid>\r
      <Example title="Horizontal navigation">\r
        <Navigation label="Workspace">\r
          <a href="#nav-orders" aria-current="page">\r
            Orders\r
          </a>\r
          <a href="#nav-inventory">Inventory</a>\r
        </Navigation>\r
      </Example>\r
      <Example title="Vertical navigation">\r
        <Navigation label="Settings" direction="vertical">\r
          <a href="#nav-inventory" aria-current="location">\r
            Stock levels\r
          </a>\r
          <a href="#nav-orders">Open orders</a>\r
        </Navigation>\r
      </Example>\r
      <div>\r
        <p id="nav-orders">Orders awaiting pickup</p>\r
        <p id="nav-inventory">Inventory available to ship</p>\r
      </div>\r
    </ExampleGrid>
}`,...t.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Main'
  },
  render: args => <Navigation {...args}>\r
      <a href="#">Home</a>\r
      <a href="#">About</a>\r
      <a href="#">Services</a>\r
      <a href="#">Contact</a>\r
    </Navigation>
}`,...s.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Primary',
    direction: 'horizontal'
  },
  render: args => <Navigation {...args}>\r
      <a href="#">Products</a>\r
      <a href="#">Solutions</a>\r
      <a href="#">Pricing</a>\r
      <a href="#">Resources</a>\r
      <a href="#">Company</a>\r
    </Navigation>
}`,...l.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Sidebar',
    direction: 'vertical'
  },
  render: args => <div style={{
    width: '200px',
    padding: '16px',
    background: '#f5f5f5',
    color: '#111827',
    colorScheme: 'light'
  }}>\r
      <Navigation {...args}>\r
        <a href="#">Dashboard</a>\r
        <a href="#">Projects</a>\r
        <a href="#">Team</a>\r
        <a href="#">Reports</a>\r
        <a href="#">Settings</a>\r
      </Navigation>\r
    </div>
}`,...d.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '24px'
  }}>\r
      <Navigation label="Primary">\r
        <a href="#">Home</a>\r
        <a href="#">Products</a>\r
        <a href="#">About</a>\r
      </Navigation>\r
\r
      <Navigation label="Footer">\r
        <a href="#">Privacy</a>\r
        <a href="#">Terms</a>\r
        <a href="#">Contact</a>\r
      </Navigation>\r
\r
      <div style={{
      width: '200px',
      padding: '16px',
      background: '#f5f5f5',
      color: '#111827',
      colorScheme: 'light'
    }}>\r
        <Navigation label="Account" direction="vertical">\r
          <a href="#">Profile</a>\r
          <a href="#">Settings</a>\r
          <a href="#">Sign Out</a>\r
        </Navigation>\r
      </div>\r
    </div>
}`,...c.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Projects'
  },
  render: args => <Navigation {...args}>\r
      <a href="/projects/new" style={{
      padding: '8px 16px',
      border: '1px solid currentColor',
      borderRadius: 4
    }}>\r
        New Project\r
      </a>\r
      <a href="/projects/import" style={{
      padding: '8px 16px',
      border: '1px solid currentColor',
      borderRadius: 4
    }}>\r
        Import\r
      </a>\r
      <a href="/projects/export" style={{
      padding: '8px 16px',
      border: '1px solid currentColor',
      borderRadius: 4
    }}>\r
        Export\r
      </a>\r
    </Navigation>
}`,...p.parameters?.docs?.source}}},a.d(r,{},{ButtonStyledLinks:p,Default:s,Horizontal:l,MultipleNavigations:c,Showcase:t,Vertical:d,__namedExportsOrder:["Showcase","Default","Horizontal","Vertical","MultipleNavigations","ButtonStyledLinks"]})},"../ui-base/src/utilities/composeRefs/index.ts"(e,r,a){var i=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let n=parseInt(i.version,10)>=19,o=0;function isCallbackRefDeliveryActive(){return o>0}function deliverCallbackRef(e,r){o+=1;try{return e(r)}finally{o-=1}}function assignRef(e,r){if("function"==typeof e)return deliverCallbackRef(e,r);e&&(e.current=r)}function composeRefs(...e){let r;return a=>{if(r?.(),null===a)return;let i=e.map(e=>{let r=assignRef(e,a);return"function"==typeof r?r:()=>assignRef(e,null)}),t=!0,cleanup=()=>{if(t){t=!1,r=void 0,o+=1;try{i.reverse().forEach(e=>e())}finally{o-=1}}};return r=cleanup,n?cleanup:void 0}}function useComposedRefs(e,r,a){return(0,i.useMemo)(()=>composeRefs(e,r,a),[e,r,a])}function useComposedImperativeHandle(e,r,a){let n=useComposedRefs(e,void 0);(0,i.useImperativeHandle)(n,r,a)}a.d(r,{},{C:useComposedImperativeHandle,D:isCallbackRefDeliveryActive,s:useComposedRefs,t:composeRefs})},"../ui-base/src/utilities/forwardRef/index.ts"(e,r,a){var i=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let n=parseInt(i.version.split(".")[0],10)>=19;function forwardRef(e){return n?e:(0,i.forwardRef)((r,a)=>e({...r,ref:a??void 0}))}a.d(r,{},{R:forwardRef})},"./.storybook/Examples.tsx"(e,r,a){var i=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=a("./.storybook/Examples.module.scss");let t={sm:"Small",md:"Medium",lg:"Large",xl:"Extra large"};function exampleLabel(e){return t[e]??e.charAt(0).toUpperCase()+e.slice(1)}function ExampleGrid({children:e}){return(0,i.jsx)("div",{className:o.A.grid,children:e})}function Example({title:e,children:r}){return(0,i.jsxs)("section",{className:o.A.example,children:[(0,i.jsx)("h3",{className:o.A.label,children:e}),r]})}function ExampleMatrix({label:e,rowHeading:r,rows:a,columns:t,cell:s}){let l=(0,n.useId)();return(0,i.jsx)("div",{"aria-labelledby":l,className:o.A.matrix,role:"region",tabIndex:0,children:(0,i.jsxs)("table",{children:[(0,i.jsx)("caption",{id:l,children:e}),(0,i.jsx)("thead",{children:(0,i.jsxs)("tr",{children:[(0,i.jsx)("th",{scope:"col",children:r}),t.map(e=>(0,i.jsx)("th",{scope:"col",children:exampleLabel(e)},e))]})}),(0,i.jsx)("tbody",{children:a.map(e=>(0,i.jsxs)("tr",{children:[(0,i.jsx)("th",{scope:"row",children:exampleLabel(e)}),t.map(r=>(0,i.jsx)("td",{children:s(e,r)},r))]},e))})]})})}ExampleGrid.__docgenInfo={description:"",methods:[],displayName:"ExampleGrid",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""}}},Example.__docgenInfo={description:"",methods:[],displayName:"Example",props:{title:{required:!0,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}},ExampleMatrix.__docgenInfo={description:"",methods:[],displayName:"ExampleMatrix",props:{label:{required:!0,tsType:{name:"string"},description:""},rowHeading:{required:!0,tsType:{name:"string"},description:""},rows:{required:!0,tsType:{name:"Array",elements:[{name:"Row"}],raw:"readonly Row[]"},description:""},columns:{required:!0,tsType:{name:"Array",elements:[{name:"Column"}],raw:"readonly Column[]"},description:""},cell:{required:!0,tsType:{name:"signature",type:"function",raw:"(row: Row, column: Column) => ReactNode",signature:{arguments:[{type:{name:"Row"},name:"row"},{type:{name:"Column"},name:"column"}],return:{name:"ReactNode"}}},description:""}}},a.d(r,{},{J:ExampleGrid,L:["sm","md","lg"],R:Example,U:ExampleMatrix,h:exampleLabel})},"./src/landmarks/Navigation/Navigation.tsx"(e,r,a){a.d(r,{V:()=>t});var i=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),n=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),o=a("../ui-base/src/base/BaseLandmarks/BaseLandmarks.tsx");let t=a("../ui-base/src/utilities/forwardRef/index.ts").R(function NavigationRender({ref:e,direction:r="horizontal",className:a,...t}){let s=n.A("navigation-lucuSNwIfg","vertical"===r&&"navigationVertical-tcUNcaO6uI",a);return(0,i.jsx)(o.m,{ref:e,className:s,...t})});t.__docgenInfo={description:`Styled navigation landmark for link groups.

Renders a \`<nav>\` element with flex layout.
Customize via CSS custom properties:
- \`--landmark-navigation-gap\`

@example
<Navigation label="Site">
  <a href="/">Home</a>
  <a href="/about">About</a>
  <a href="/contact">Contact</a>
</Navigation>

@example
<Navigation label="Sidebar" direction="vertical">
  <a href="/dashboard">Dashboard</a>
  <a href="/settings">Settings</a>
</Navigation>`,methods:[],displayName:"Navigation",props:{label:{required:!1,tsType:{name:"string"},description:`Accessible label for the landmark (aria-label).
Use when no visible heading exists for the landmark.
Do NOT include the landmark role in the label (screen readers announce it).`},labelledBy:{required:!1,tsType:{name:"string"},description:"ID of element providing the accessible name (aria-labelledby).\nPreferred over `label` when a visible heading exists.\nCan reference multiple IDs separated by spaces for compound labels."},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the root element."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles."},children:{required:!1,tsType:{name:"ReactNode"},description:"Child content."},direction:{required:!1,tsType:{name:"union",raw:"'horizontal' | 'vertical'",elements:[{name:"literal",value:"'horizontal'"},{name:"literal",value:"'vertical'"}]},description:`Layout direction.
@default 'horizontal'`,defaultValue:{value:"'horizontal'",computed:!1}},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLElement"}],raw:"Ref<HTMLElement>"},description:""}},composes:["Omit"]}}}]);