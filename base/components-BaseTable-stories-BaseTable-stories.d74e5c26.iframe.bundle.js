/*! LICENSE: components-BaseTable-stories-BaseTable-stories.d74e5c26.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_base||=[]).push([["uj"],{"./src/components/BaseTable/stories/BaseTable.stories.tsx"(e,a,l){l.r(a),l.d(a,{ComplexHeaders:()=>w,Default:()=>T,RowHeaders:()=>R,SortableHeaders:()=>C,WithCaption:()=>j,WithFooter:()=>f,__namedExportsOrder:()=>y,default:()=>h});var r=l("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=l("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=l("./src/utilities/forwardRef/index.ts"),n=l("./src/utilities/composeRefs/index.ts");let d=o.R(function BaseTableRender({ref:e,children:a,"aria-label":l,"aria-labelledby":o,"aria-describedby":d,"aria-rowcount":i,"aria-busy":c,"aria-colcount":t,id:m,className:p,style:b}){let u=(0,s.useRef)(null),h=n.s(u,e);return(0,s.useEffect)(function validateTableName(){},[l,o,a]),(0,r.jsx)("table",{ref:h,id:m,className:p,style:b,"aria-label":l,"aria-labelledby":o,"aria-describedby":d,"aria-rowcount":i,"aria-busy":c,"aria-colcount":t,children:a})}),i=o.R(function BaseTableHeadRender({ref:e,children:a,className:l,style:s}){let o=n.s(e,void 0);return(0,r.jsx)("thead",{ref:o,className:l,style:s,children:a})}),c=o.R(function BaseTableBodyRender({ref:e,children:a,className:l,style:s}){let o=n.s(e,void 0);return(0,r.jsx)("tbody",{ref:o,className:l,style:s,children:a})}),t=o.R(function BaseTableFootRender({ref:e,children:a,className:l,style:s}){let o=n.s(e,void 0);return(0,r.jsx)("tfoot",{ref:o,className:l,style:s,children:a})}),m=o.R(function BaseTableRowRender({ref:e,children:a,"aria-selected":l,"aria-rowindex":s,"aria-hidden":o,"data-index":d,role:i,onFocusCapture:c,onBlurCapture:t,className:m,style:p}){let b=n.s(e,void 0);return(0,r.jsx)("tr",{ref:b,className:m,style:p,"aria-selected":l,"aria-rowindex":s,"aria-hidden":o,role:i,"data-index":d,onFocusCapture:c,onBlurCapture:t,children:a})}),p=o.R(function BaseTableHeaderCellRender({ref:e,children:a,"aria-sort":l,colSpan:s,rowSpan:o,scope:d,abbr:i,headers:c,id:t,className:m,style:p}){let b=n.s(e,void 0);return(0,r.jsx)("th",{ref:b,id:t,className:m,style:p,colSpan:s,rowSpan:o,scope:d,abbr:i,headers:c,"aria-sort":l,children:a})}),b=o.R(function BaseTableCellRender({ref:e,children:a,colSpan:l,rowSpan:s,headers:o,className:d,style:i}){let c=n.s(e,void 0);return(0,r.jsx)("td",{ref:c,className:d,style:i,colSpan:l,rowSpan:s,headers:o,children:a})}),u=o.R(function BaseTableCaptionRender({ref:e,children:a,className:l,style:s}){let o=n.s(e,void 0);return(0,r.jsx)("caption",{ref:o,className:l,style:s,children:a})});var h={title:"Base/BaseTable",component:d,tags:["autodocs"],args:{"aria-label":"Example table"}};let x=[{id:1,name:"Alice Johnson",email:"alice@example.com",role:"Admin"},{id:2,name:"Bob Smith",email:"bob@example.com",role:"Editor"},{id:3,name:"Carol Williams",email:"carol@example.com",role:"Viewer"}],B=[{id:3,name:"Carol Williams",email:"z.williams@example.com",role:"Viewer"},{id:1,name:"Alice Johnson",email:"m.johnson@example.com",role:"Admin"},{id:2,name:"Bob Smith",email:"a.smith@example.com",role:"Editor"}];function SortableHeadersExample(){let[e,a]=(0,s.useState)(null);function sortBy(e){a(a=>({column:e,direction:a?.column===e&&"ascending"===a.direction?"descending":"ascending"}))}let l=e?[...B].sort((a,l)=>{let r=a[e.column].localeCompare(l[e.column]);return"ascending"===e.direction?r:-r}):B,sortIndicator=a=>e?.column!==a?"":"ascending"===e.direction?" ↑":" ↓";return(0,r.jsxs)(d,{"aria-label":"Sortable user list",children:[(0,r.jsx)(u,{children:"Team members. Activate Name or Email to sort."}),(0,r.jsx)(i,{children:(0,r.jsxs)(m,{children:[(0,r.jsx)(p,{scope:"col","aria-sort":e?.column==="name"?e.direction:void 0,children:(0,r.jsxs)("button",{type:"button",onClick:()=>sortBy("name"),children:["Name",(0,r.jsx)("span",{"aria-hidden":"true",children:sortIndicator("name")})]})}),(0,r.jsx)(p,{scope:"col","aria-sort":e?.column==="email"?e.direction:void 0,children:(0,r.jsxs)("button",{type:"button",onClick:()=>sortBy("email"),children:["Email",(0,r.jsx)("span",{"aria-hidden":"true",children:sortIndicator("email")})]})}),(0,r.jsx)(p,{scope:"col",children:"Role"})]})}),(0,r.jsx)(c,{children:l.map(e=>(0,r.jsxs)(m,{children:[(0,r.jsx)(b,{children:e.name}),(0,r.jsx)(b,{children:e.email}),(0,r.jsx)(b,{children:e.role})]},e.id))})]})}let T={render:()=>(0,r.jsxs)(d,{"aria-label":"Team members",children:[(0,r.jsx)(i,{children:(0,r.jsxs)(m,{children:[(0,r.jsx)(p,{scope:"col",children:"Name"}),(0,r.jsx)(p,{scope:"col",children:"Email"}),(0,r.jsx)(p,{scope:"col",children:"Role"})]})}),(0,r.jsx)(c,{children:x.map(e=>(0,r.jsxs)(m,{children:[(0,r.jsx)(b,{children:e.name}),(0,r.jsx)(b,{children:e.email}),(0,r.jsx)(b,{children:e.role})]},e.id))})]})},j={name:"With caption",render:()=>(0,r.jsxs)(d,{"aria-label":"Team members",children:[(0,r.jsx)(u,{children:"Team directory — 3 members"}),(0,r.jsx)(i,{children:(0,r.jsxs)(m,{children:[(0,r.jsx)(p,{scope:"col",children:"Name"}),(0,r.jsx)(p,{scope:"col",children:"Email"})]})}),(0,r.jsx)(c,{children:x.map(e=>(0,r.jsxs)(m,{children:[(0,r.jsx)(b,{children:e.name}),(0,r.jsx)(b,{children:e.email})]},e.id))})]})},f={name:"With tfoot",render:()=>(0,r.jsxs)(d,{"aria-label":"Expenses",children:[(0,r.jsx)(i,{children:(0,r.jsxs)(m,{children:[(0,r.jsx)(p,{scope:"col",children:"Category"}),(0,r.jsx)(p,{scope:"col",children:"Amount"})]})}),(0,r.jsxs)(c,{children:[(0,r.jsxs)(m,{children:[(0,r.jsx)(b,{children:"Travel"}),(0,r.jsx)(b,{children:"$1,200"})]}),(0,r.jsxs)(m,{children:[(0,r.jsx)(b,{children:"Equipment"}),(0,r.jsx)(b,{children:"$3,500"})]})]}),(0,r.jsx)(t,{children:(0,r.jsxs)(m,{children:[(0,r.jsx)(p,{scope:"row",children:"Total"}),(0,r.jsx)(b,{children:"$4,700"})]})})]})},C={name:"Sortable headers",render:()=>(0,r.jsx)(SortableHeadersExample,{})},R={name:"Row headers",render:()=>(0,r.jsxs)(d,{"aria-label":"Quarterly revenue",children:[(0,r.jsx)(i,{children:(0,r.jsxs)(m,{children:[(0,r.jsx)(p,{scope:"col",children:"Quarter"}),(0,r.jsx)(p,{scope:"col",children:"Revenue"}),(0,r.jsx)(p,{scope:"col",children:"Growth"})]})}),(0,r.jsxs)(c,{children:[(0,r.jsxs)(m,{children:[(0,r.jsx)(p,{scope:"row",children:"Q1 2025"}),(0,r.jsx)(b,{children:"$2.4M"}),(0,r.jsx)(b,{children:"+12%"})]}),(0,r.jsxs)(m,{children:[(0,r.jsx)(p,{scope:"row",children:"Q2 2025"}),(0,r.jsx)(b,{children:"$2.8M"}),(0,r.jsx)(b,{children:"+17%"})]})]})]})};function ComplexHeadersExample(e){let a=(0,s.useId)(),l=`${a}-region`,o=`${a}-revenue`,n=`${a}-q1`,t=`${a}-q2`,h=`${a}-north`;return(0,r.jsxs)(d,{...e,children:[(0,r.jsx)(u,{children:"Quarterly revenue by region"}),(0,r.jsx)("colgroup",{span:1}),(0,r.jsx)("colgroup",{span:2}),(0,r.jsxs)(i,{children:[(0,r.jsxs)(m,{children:[(0,r.jsx)(p,{id:l,scope:"col",rowSpan:2,children:"Region"}),(0,r.jsx)(p,{id:o,scope:"colgroup",colSpan:2,children:"Revenue"})]}),(0,r.jsxs)(m,{children:[(0,r.jsx)(p,{id:n,scope:"col",headers:o,children:"Q1"}),(0,r.jsx)(p,{id:t,scope:"col",headers:o,children:"Q2"})]})]}),(0,r.jsx)(c,{children:(0,r.jsxs)(m,{children:[(0,r.jsx)(p,{id:h,scope:"row",headers:l,children:"North"}),(0,r.jsx)(b,{headers:`${h} ${o} ${n}`,children:"$120,000"}),(0,r.jsx)(b,{headers:`${h} ${o} ${t}`,children:"$135,000"})]})})]})}let w={args:{"aria-label":void 0},render:e=>(0,r.jsx)(ComplexHeadersExample,{...e}),parameters:{docs:{description:{story:"Header cells can name their parent headers with headers, and data cells can name the applicable row, group, and column headers. IDs are unique to each rendered table."}}}},y=["Default","WithCaption","WithFooter","SortableHeaders","RowHeaders","ComplexHeaders"];T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => (
    <BaseTable aria-label="Team members">
      <BaseTableHead>
        <BaseTableRow>
          <BaseTableHeaderCell scope="col">Name</BaseTableHeaderCell>
          <BaseTableHeaderCell scope="col">Email</BaseTableHeaderCell>
          <BaseTableHeaderCell scope="col">Role</BaseTableHeaderCell>
        </BaseTableRow>
      </BaseTableHead>
      <BaseTableBody>
        {sampleData.map((row) => (
          <BaseTableRow key={row.id}>
            <BaseTableCell>{row.name}</BaseTableCell>
            <BaseTableCell>{row.email}</BaseTableCell>
            <BaseTableCell>{row.role}</BaseTableCell>
          </BaseTableRow>
        ))}
      </BaseTableBody>
    </BaseTable>
  ),
}`,...T.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'With caption',
  render: () => (
    <BaseTable aria-label="Team members">
      <BaseTableCaption>Team directory — 3 members</BaseTableCaption>
      <BaseTableHead>
        <BaseTableRow>
          <BaseTableHeaderCell scope="col">Name</BaseTableHeaderCell>
          <BaseTableHeaderCell scope="col">Email</BaseTableHeaderCell>
        </BaseTableRow>
      </BaseTableHead>
      <BaseTableBody>
        {sampleData.map((row) => (
          <BaseTableRow key={row.id}>
            <BaseTableCell>{row.name}</BaseTableCell>
            <BaseTableCell>{row.email}</BaseTableCell>
          </BaseTableRow>
        ))}
      </BaseTableBody>
    </BaseTable>
  ),
}`,...j.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'With tfoot',
  render: () => (
    <BaseTable aria-label="Expenses">
      <BaseTableHead>
        <BaseTableRow>
          <BaseTableHeaderCell scope="col">Category</BaseTableHeaderCell>
          <BaseTableHeaderCell scope="col">Amount</BaseTableHeaderCell>
        </BaseTableRow>
      </BaseTableHead>
      <BaseTableBody>
        <BaseTableRow>
          <BaseTableCell>Travel</BaseTableCell>
          <BaseTableCell>$1,200</BaseTableCell>
        </BaseTableRow>
        <BaseTableRow>
          <BaseTableCell>Equipment</BaseTableCell>
          <BaseTableCell>$3,500</BaseTableCell>
        </BaseTableRow>
      </BaseTableBody>
      <BaseTableFoot>
        <BaseTableRow>
          <BaseTableHeaderCell scope="row">Total</BaseTableHeaderCell>
          <BaseTableCell>$4,700</BaseTableCell>
        </BaseTableRow>
      </BaseTableFoot>
    </BaseTable>
  ),
}`,...f.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Sortable headers',
  render: () => <SortableHeadersExample />,
}`,...C.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Row headers',
  render: () => (
    <BaseTable aria-label="Quarterly revenue">
      <BaseTableHead>
        <BaseTableRow>
          <BaseTableHeaderCell scope="col">Quarter</BaseTableHeaderCell>
          <BaseTableHeaderCell scope="col">Revenue</BaseTableHeaderCell>
          <BaseTableHeaderCell scope="col">Growth</BaseTableHeaderCell>
        </BaseTableRow>
      </BaseTableHead>
      <BaseTableBody>
        <BaseTableRow>
          <BaseTableHeaderCell scope="row">Q1 2025</BaseTableHeaderCell>
          <BaseTableCell>$2.4M</BaseTableCell>
          <BaseTableCell>+12%</BaseTableCell>
        </BaseTableRow>
        <BaseTableRow>
          <BaseTableHeaderCell scope="row">Q2 2025</BaseTableHeaderCell>
          <BaseTableCell>$2.8M</BaseTableCell>
          <BaseTableCell>+17%</BaseTableCell>
        </BaseTableRow>
      </BaseTableBody>
    </BaseTable>
  ),
}`,...R.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: { 'aria-label': undefined },
  render: (args) => <ComplexHeadersExample {...args} />,
  parameters: {
    docs: {
      description: {
        story:
          'Header cells can name their parent headers with headers, and data cells can name the applicable row, group, and column headers. IDs are unique to each rendered table.',
      },
    },
  },
}`,...w.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,l){var r=l("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=Symbol.for("react.element"),o=Symbol.for("react.fragment"),n=Object.prototype.hasOwnProperty,d=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,i={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,l){var r,o={},c=null,t=null;for(r in void 0!==l&&(c=""+l),void 0!==a.key&&(c=""+a.key),void 0!==a.ref&&(t=a.ref),a)n.call(a,r)&&!i.hasOwnProperty(r)&&(o[r]=a[r]);if(e&&e.defaultProps)for(r in a=e.defaultProps)void 0===o[r]&&(o[r]=a[r]);return{$$typeof:s,type:e,key:c,ref:t,props:o,_owner:d.current}}a.Fragment=o,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,l){e.exports=l("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"./src/utilities/composeRefs/index.ts"(e,a,l){var r=l("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let s=parseInt(r.version,10)>=19,o=0;function isCallbackRefDeliveryActive(){return o>0}function deliverCallbackRef(e,a){o+=1;try{return e(a)}finally{o-=1}}function assignRef(e,a){if("function"==typeof e)return deliverCallbackRef(e,a);e&&(e.current=a)}function composeRefs(...e){let a;return l=>{if(a?.(),null===l)return;let r=e.map(e=>{let a=assignRef(e,l);return"function"==typeof a?a:()=>assignRef(e,null)}),n=!0,cleanup=()=>{if(n){n=!1,a=void 0,o+=1;try{r.reverse().forEach(e=>e())}finally{o-=1}}};return a=cleanup,s?cleanup:void 0}}function useComposedRefs(e,a,l){return(0,r.useMemo)(()=>composeRefs(e,a,l),[e,a,l])}function useComposedImperativeHandle(e,a,l){let s=useComposedRefs(e,void 0);(0,r.useImperativeHandle)(s,a,l)}l.d(a,{},{C:useComposedImperativeHandle,D:isCallbackRefDeliveryActive,s:useComposedRefs,t:composeRefs})},"./src/utilities/forwardRef/index.ts"(e,a,l){var r=l("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let s=parseInt(r.version.split(".")[0],10)>=19;function forwardRef(e){return s?e:(0,r.forwardRef)((a,l)=>e({...a,ref:l??void 0}))}l.d(a,{},{R:forwardRef})}}]);