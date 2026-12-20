/*! LICENSE: components-Table-Table-stories.93459c7f.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["r"],{"./.storybook/Examples.module.scss"(e,a){a.A={grid:"grid-ivWUWQbQfl",example:"example-SWZfugahQT",matrix:"matrix-hcOamQxNhy",label:"label-QywK5amAgd"}},"./src/components/Table/Table.stories.tsx"(e,a,l){l.r(a);var s=l("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=l("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),d=l("./.storybook/Examples.tsx"),n=l("../ui-base/src/base/BaseTable/BaseTable.tsx"),i=l("./src/components/Table/Table.tsx");a.default={title:"Components/Table",component:i.X,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"],table:{defaultValue:{summary:"md"}}},variant:{control:"select",options:["default","striped","bordered"],table:{defaultValue:{summary:"default"}}}},args:{"aria-label":"Example table",size:"md",variant:"default"},decorators:[e=>(0,s.jsx)("div",{style:{padding:"2rem",background:"var(--ui-color-background)",color:"var(--ui-color-text-primary)",maxWidth:"48rem"},children:(0,s.jsx)(e,{})})]};let c=[{id:1,name:"Alice Johnson",email:"alice@example.com",role:"Admin"},{id:2,name:"Bob Smith",email:"bob@example.com",role:"Editor"},{id:3,name:"Carol Williams",email:"carol@example.com",role:"Viewer"},{id:4,name:"Dan Brown",email:"dan@example.com",role:"Editor"}],t={name:"Variants and sizes",parameters:{controls:{disable:!0}},render:()=>(0,s.jsx)(d.U,{label:"Table comparison",rowHeading:"Variant",rows:["default","striped","bordered"],columns:d.L,cell:(e,a)=>(0,s.jsxs)(i.X,{variant:e,size:a,"aria-label":"Workspace roles",children:[(0,s.jsx)(n.n,{children:(0,s.jsxs)(n.D,{children:[(0,s.jsx)(n.B,{scope:"col",children:"Name"}),(0,s.jsx)(n.B,{scope:"col",children:"Role"})]})}),(0,s.jsx)(n.G,{children:c.slice(0,3).map(e=>(0,s.jsxs)(n.D,{children:[(0,s.jsx)(n.a,{children:e.name}),(0,s.jsx)(n.a,{children:e.role})]},e.id))})]})})},m={render:e=>(0,s.jsxs)(i.X,{...e,children:[(0,s.jsx)(n.n,{children:(0,s.jsxs)(n.D,{children:[(0,s.jsx)(n.B,{scope:"col",children:"Name"}),(0,s.jsx)(n.B,{scope:"col",children:"Email"}),(0,s.jsx)(n.B,{scope:"col",children:"Role"})]})}),(0,s.jsx)(n.G,{children:c.map(e=>(0,s.jsxs)(n.D,{children:[(0,s.jsx)(n.a,{children:e.name}),(0,s.jsx)(n.a,{children:e.email}),(0,s.jsx)(n.a,{children:e.role})]},e.id))})]})},p={args:{variant:"striped"},render:e=>(0,s.jsxs)(i.X,{...e,children:[(0,s.jsx)(n.n,{children:(0,s.jsxs)(n.D,{children:[(0,s.jsx)(n.B,{scope:"col",children:"Name"}),(0,s.jsx)(n.B,{scope:"col",children:"Email"}),(0,s.jsx)(n.B,{scope:"col",children:"Role"})]})}),(0,s.jsx)(n.G,{children:c.map(e=>(0,s.jsxs)(n.D,{children:[(0,s.jsx)(n.a,{children:e.name}),(0,s.jsx)(n.a,{children:e.email}),(0,s.jsx)(n.a,{children:e.role})]},e.id))})]})},b={args:{variant:"bordered"},render:e=>(0,s.jsxs)(i.X,{...e,children:[(0,s.jsx)(n.n,{children:(0,s.jsxs)(n.D,{children:[(0,s.jsx)(n.B,{scope:"col",children:"Name"}),(0,s.jsx)(n.B,{scope:"col",children:"Email"})]})}),(0,s.jsx)(n.G,{children:c.map(e=>(0,s.jsxs)(n.D,{children:[(0,s.jsx)(n.a,{children:e.name}),(0,s.jsx)(n.a,{children:e.email})]},e.id))})]})},u={name:"Size: sm",args:{size:"sm"},render:e=>(0,s.jsxs)(i.X,{...e,children:[(0,s.jsx)(n.n,{children:(0,s.jsxs)(n.D,{children:[(0,s.jsx)(n.B,{scope:"col",children:"Name"}),(0,s.jsx)(n.B,{scope:"col",children:"Role"})]})}),(0,s.jsx)(n.G,{children:c.map(e=>(0,s.jsxs)(n.D,{children:[(0,s.jsx)(n.a,{children:e.name}),(0,s.jsx)(n.a,{children:e.role})]},e.id))})]})},x={name:"Size: lg",args:{size:"lg"},render:e=>(0,s.jsxs)(i.X,{...e,children:[(0,s.jsx)(n.n,{children:(0,s.jsxs)(n.D,{children:[(0,s.jsx)(n.B,{scope:"col",children:"Name"}),(0,s.jsx)(n.B,{scope:"col",children:"Role"})]})}),(0,s.jsx)(n.G,{children:c.map(e=>(0,s.jsxs)(n.D,{children:[(0,s.jsx)(n.a,{children:e.name}),(0,s.jsx)(n.a,{children:e.role})]},e.id))})]})},h={name:"Caption + footer",render:e=>(0,s.jsxs)(i.X,{...e,children:[(0,s.jsxs)(n.A,{children:["Team directory — ",c.length," members"]}),(0,s.jsx)(n.n,{children:(0,s.jsxs)(n.D,{children:[(0,s.jsx)(n.B,{scope:"col",children:"Name"}),(0,s.jsx)(n.B,{scope:"col",children:"Email"})]})}),(0,s.jsx)(n.G,{children:c.map(e=>(0,s.jsxs)(n.D,{children:[(0,s.jsx)(n.a,{children:e.name}),(0,s.jsx)(n.a,{children:e.email})]},e.id))}),(0,s.jsx)(n.q,{children:(0,s.jsxs)(n.D,{children:[(0,s.jsx)(n.B,{scope:"row",children:"Total"}),(0,s.jsxs)(n.a,{children:[c.length," members"]})]})})]})};function ComplexHeadersExample(e){let a=(0,o.useId)(),l=`${a}-region`,d=`${a}-revenue`,c=`${a}-q1`,t=`${a}-q2`,m=`${a}-north`;return(0,s.jsxs)(i.X,{...e,children:[(0,s.jsx)(n.A,{children:"Quarterly revenue by region"}),(0,s.jsx)("colgroup",{span:1}),(0,s.jsx)("colgroup",{span:2}),(0,s.jsxs)(n.n,{children:[(0,s.jsxs)(n.D,{children:[(0,s.jsx)(n.B,{id:l,scope:"col",rowSpan:2,children:"Region"}),(0,s.jsx)(n.B,{id:d,scope:"colgroup",colSpan:2,children:"Revenue"})]}),(0,s.jsxs)(n.D,{children:[(0,s.jsx)(n.B,{id:c,scope:"col",headers:d,children:"Q1"}),(0,s.jsx)(n.B,{id:t,scope:"col",headers:d,children:"Q2"})]})]}),(0,s.jsx)(n.G,{children:(0,s.jsxs)(n.D,{children:[(0,s.jsx)(n.B,{id:m,scope:"row",headers:l,children:"North"}),(0,s.jsx)(n.a,{headers:`${m} ${d} ${c}`,children:"$120,000"}),(0,s.jsx)(n.a,{headers:`${m} ${d} ${t}`,children:"$135,000"})]})})]})}let T={args:{"aria-label":void 0,variant:"bordered"},render:e=>(0,s.jsx)(ComplexHeadersExample,{...e}),parameters:{docs:{description:{story:"Grouped column headers and row headers keep explicit native headers relationships. The bordered presentation uses the same semantic cells and theme border width."}}}},B={args:{style:{direction:"rtl"}},render:h.render},j={render:m.render,globals:{theme:"light"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]},g={render:m.render,globals:{theme:"dark"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Variants and sizes',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleMatrix label="Table comparison" rowHeading="Variant" rows={['default', 'striped', 'bordered'] as const} columns={sizes} cell={(variant, size) => <Table variant={variant} size={size} aria-label="Workspace roles">\r
          <BaseTableHead>\r
            <BaseTableRow>\r
              <BaseTableHeaderCell scope="col">Name</BaseTableHeaderCell>\r
              <BaseTableHeaderCell scope="col">Role</BaseTableHeaderCell>\r
            </BaseTableRow>\r
          </BaseTableHead>\r
          <BaseTableBody>\r
            {sampleData.slice(0, 3).map(row => <BaseTableRow key={row.id}>\r
                <BaseTableCell>{row.name}</BaseTableCell>\r
                <BaseTableCell>{row.role}</BaseTableCell>\r
              </BaseTableRow>)}\r
          </BaseTableBody>\r
        </Table>} />
}`,...t.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: args => <Table {...args}>\r
      <BaseTableHead>\r
        <BaseTableRow>\r
          <BaseTableHeaderCell scope="col">Name</BaseTableHeaderCell>\r
          <BaseTableHeaderCell scope="col">Email</BaseTableHeaderCell>\r
          <BaseTableHeaderCell scope="col">Role</BaseTableHeaderCell>\r
        </BaseTableRow>\r
      </BaseTableHead>\r
      <BaseTableBody>\r
        {sampleData.map(row => <BaseTableRow key={row.id}>\r
            <BaseTableCell>{row.name}</BaseTableCell>\r
            <BaseTableCell>{row.email}</BaseTableCell>\r
            <BaseTableCell>{row.role}</BaseTableCell>\r
          </BaseTableRow>)}\r
      </BaseTableBody>\r
    </Table>
}`,...m.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'striped'
  },
  render: args => <Table {...args}>\r
      <BaseTableHead>\r
        <BaseTableRow>\r
          <BaseTableHeaderCell scope="col">Name</BaseTableHeaderCell>\r
          <BaseTableHeaderCell scope="col">Email</BaseTableHeaderCell>\r
          <BaseTableHeaderCell scope="col">Role</BaseTableHeaderCell>\r
        </BaseTableRow>\r
      </BaseTableHead>\r
      <BaseTableBody>\r
        {sampleData.map(row => <BaseTableRow key={row.id}>\r
            <BaseTableCell>{row.name}</BaseTableCell>\r
            <BaseTableCell>{row.email}</BaseTableCell>\r
            <BaseTableCell>{row.role}</BaseTableCell>\r
          </BaseTableRow>)}\r
      </BaseTableBody>\r
    </Table>
}`,...p.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'bordered'
  },
  render: args => <Table {...args}>\r
      <BaseTableHead>\r
        <BaseTableRow>\r
          <BaseTableHeaderCell scope="col">Name</BaseTableHeaderCell>\r
          <BaseTableHeaderCell scope="col">Email</BaseTableHeaderCell>\r
        </BaseTableRow>\r
      </BaseTableHead>\r
      <BaseTableBody>\r
        {sampleData.map(row => <BaseTableRow key={row.id}>\r
            <BaseTableCell>{row.name}</BaseTableCell>\r
            <BaseTableCell>{row.email}</BaseTableCell>\r
          </BaseTableRow>)}\r
      </BaseTableBody>\r
    </Table>
}`,...b.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Size: sm',
  args: {
    size: 'sm'
  },
  render: args => <Table {...args}>\r
      <BaseTableHead>\r
        <BaseTableRow>\r
          <BaseTableHeaderCell scope="col">Name</BaseTableHeaderCell>\r
          <BaseTableHeaderCell scope="col">Role</BaseTableHeaderCell>\r
        </BaseTableRow>\r
      </BaseTableHead>\r
      <BaseTableBody>\r
        {sampleData.map(row => <BaseTableRow key={row.id}>\r
            <BaseTableCell>{row.name}</BaseTableCell>\r
            <BaseTableCell>{row.role}</BaseTableCell>\r
          </BaseTableRow>)}\r
      </BaseTableBody>\r
    </Table>
}`,...u.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Size: lg',
  args: {
    size: 'lg'
  },
  render: args => <Table {...args}>\r
      <BaseTableHead>\r
        <BaseTableRow>\r
          <BaseTableHeaderCell scope="col">Name</BaseTableHeaderCell>\r
          <BaseTableHeaderCell scope="col">Role</BaseTableHeaderCell>\r
        </BaseTableRow>\r
      </BaseTableHead>\r
      <BaseTableBody>\r
        {sampleData.map(row => <BaseTableRow key={row.id}>\r
            <BaseTableCell>{row.name}</BaseTableCell>\r
            <BaseTableCell>{row.role}</BaseTableCell>\r
          </BaseTableRow>)}\r
      </BaseTableBody>\r
    </Table>
}`,...x.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Caption + footer',
  render: args => <Table {...args}>\r
      <BaseTableCaption>Team directory — {sampleData.length} members</BaseTableCaption>\r
      <BaseTableHead>\r
        <BaseTableRow>\r
          <BaseTableHeaderCell scope="col">Name</BaseTableHeaderCell>\r
          <BaseTableHeaderCell scope="col">Email</BaseTableHeaderCell>\r
        </BaseTableRow>\r
      </BaseTableHead>\r
      <BaseTableBody>\r
        {sampleData.map(row => <BaseTableRow key={row.id}>\r
            <BaseTableCell>{row.name}</BaseTableCell>\r
            <BaseTableCell>{row.email}</BaseTableCell>\r
          </BaseTableRow>)}\r
      </BaseTableBody>\r
      <BaseTableFoot>\r
        <BaseTableRow>\r
          <BaseTableHeaderCell scope="row">Total</BaseTableHeaderCell>\r
          <BaseTableCell>{sampleData.length} members</BaseTableCell>\r
        </BaseTableRow>\r
      </BaseTableFoot>\r
    </Table>
}`,...h.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': undefined,
    variant: 'bordered'
  },
  render: args => <ComplexHeadersExample {...args} />,
  parameters: {
    docs: {
      description: {
        story: 'Grouped column headers and row headers keep explicit native headers relationships. The bordered presentation uses the same semantic cells and theme border width.'
      }
    }
  }
}`,...T.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    style: {
      direction: 'rtl'
    }
  },
  render: WithCaptionAndFooter.render
}`,...B.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: Default.render,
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
}`,...j.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: Default.render,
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
}`,...g.parameters?.docs?.source}}},l.d(a,{},{Bordered:b,ComplexHeaders:T,DarkMode:g,Default:m,Large:x,LightMode:j,RightToLeft:B,Showcase:t,Small:u,Striped:p,WithCaptionAndFooter:h,__namedExportsOrder:["Showcase","Default","Striped","Bordered","Small","Large","WithCaptionAndFooter","ComplexHeaders","RightToLeft","LightMode","DarkMode"]})},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,l,s="";if("string"==typeof e||"number"==typeof e)s+=e;else if("object"==typeof e)if(Array.isArray(e)){var o=e.length;for(a=0;a<o;a++)e[a]&&(l=r(e[a]))&&(s&&(s+=" "),s+=l)}else for(l in e)e[l]&&(s&&(s+=" "),s+=l);return s}a.A=function clsx(){for(var e,a,l=0,s="",o=arguments.length;l<o;l++)(e=arguments[l])&&(a=r(e))&&(s&&(s+=" "),s+=a);return s}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,l){var s=l("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=Symbol.for("react.element"),d=Symbol.for("react.fragment"),n=Object.prototype.hasOwnProperty,i=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,l){var s,d={},t=null,m=null;for(s in void 0!==l&&(t=""+l),void 0!==a.key&&(t=""+a.key),void 0!==a.ref&&(m=a.ref),a)n.call(a,s)&&!c.hasOwnProperty(s)&&(d[s]=a[s]);if(e&&e.defaultProps)for(s in a=e.defaultProps)void 0===d[s]&&(d[s]=a[s]);return{$$typeof:o,type:e,key:t,ref:m,props:d,_owner:i.current}}a.Fragment=d,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,l){e.exports=l("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/utilities/composeRefs/index.ts"(e,a,l){var s=l("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let o=parseInt(s.version,10)>=19,d=0;function isCallbackRefDeliveryActive(){return d>0}function deliverCallbackRef(e,a){d+=1;try{return e(a)}finally{d-=1}}function assignRef(e,a){if("function"==typeof e)return deliverCallbackRef(e,a);e&&(e.current=a)}function composeRefs(...e){let a;return l=>{if(a?.(),null===l)return;let s=e.map(e=>{let a=assignRef(e,l);return"function"==typeof a?a:()=>assignRef(e,null)}),n=!0,cleanup=()=>{if(n){n=!1,a=void 0,d+=1;try{s.reverse().forEach(e=>e())}finally{d-=1}}};return a=cleanup,o?cleanup:void 0}}function useComposedRefs(e,a,l){return(0,s.useMemo)(()=>composeRefs(e,a,l),[e,a,l])}function useComposedImperativeHandle(e,a,l){let o=useComposedRefs(e,void 0);(0,s.useImperativeHandle)(o,a,l)}l.d(a,{},{C:useComposedImperativeHandle,D:isCallbackRefDeliveryActive,s:useComposedRefs,t:composeRefs})},"../ui-base/src/utilities/forwardRef/index.ts"(e,a,l){var s=l("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let o=parseInt(s.version.split(".")[0],10)>=19;function forwardRef(e){return o?e:(0,s.forwardRef)((a,l)=>e({...a,ref:l??void 0}))}l.d(a,{},{R:forwardRef})},"./.storybook/Examples.tsx"(e,a,l){var s=l("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=l("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),d=l("./.storybook/Examples.module.scss");let n={sm:"Small",md:"Medium",lg:"Large",xl:"Extra large"};function exampleLabel(e){return n[e]??e.charAt(0).toUpperCase()+e.slice(1)}function ExampleGrid({children:e}){return(0,s.jsx)("div",{className:d.A.grid,children:e})}function Example({title:e,children:a}){return(0,s.jsxs)("section",{className:d.A.example,children:[(0,s.jsx)("h3",{className:d.A.label,children:e}),a]})}function ExampleMatrix({label:e,rowHeading:a,rows:l,columns:n,cell:i}){let c=(0,o.useId)();return(0,s.jsx)("div",{"aria-labelledby":c,className:d.A.matrix,role:"region",tabIndex:0,children:(0,s.jsxs)("table",{children:[(0,s.jsx)("caption",{id:c,children:e}),(0,s.jsx)("thead",{children:(0,s.jsxs)("tr",{children:[(0,s.jsx)("th",{scope:"col",children:a}),n.map(e=>(0,s.jsx)("th",{scope:"col",children:exampleLabel(e)},e))]})}),(0,s.jsx)("tbody",{children:l.map(e=>(0,s.jsxs)("tr",{children:[(0,s.jsx)("th",{scope:"row",children:exampleLabel(e)}),n.map(a=>(0,s.jsx)("td",{children:i(e,a)},a))]},e))})]})})}ExampleGrid.__docgenInfo={description:"",methods:[],displayName:"ExampleGrid",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""}}},Example.__docgenInfo={description:"",methods:[],displayName:"Example",props:{title:{required:!0,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}},ExampleMatrix.__docgenInfo={description:"",methods:[],displayName:"ExampleMatrix",props:{label:{required:!0,tsType:{name:"string"},description:""},rowHeading:{required:!0,tsType:{name:"string"},description:""},rows:{required:!0,tsType:{name:"Array",elements:[{name:"Row"}],raw:"readonly Row[]"},description:""},columns:{required:!0,tsType:{name:"Array",elements:[{name:"Column"}],raw:"readonly Column[]"},description:""},cell:{required:!0,tsType:{name:"signature",type:"function",raw:"(row: Row, column: Column) => ReactNode",signature:{arguments:[{type:{name:"Row"},name:"row"},{type:{name:"Column"},name:"column"}],return:{name:"ReactNode"}}},description:""}}},l.d(a,{},{J:ExampleGrid,L:["sm","md","lg"],R:Example,U:ExampleMatrix,h:exampleLabel})}}]);