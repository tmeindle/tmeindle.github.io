/*! LICENSE: base-BaseTable-BaseTable-stories.8189ecad.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_base||=[]).push([["szs"],{"./src/base/BaseTable/BaseTable.stories.tsx"(e,a,r){r.r(a),r.d(a,{ComplexHeaders:()=>j,Default:()=>y,RowHeaders:()=>R,SortableHeaders:()=>C,WithCaption:()=>x,WithFooter:()=>f,__namedExportsOrder:()=>w,default:()=>T});var s=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),l=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=r("./src/utilities/forwardRef/index.ts"),o=r("./src/utilities/composeRefs/index.ts");let i=n.R(function BaseTableRender({ref:e,children:a,"aria-label":r,"aria-labelledby":n,"aria-describedby":i,"aria-rowcount":t,"aria-busy":d,"aria-colcount":c,id:m,className:p,style:b}){let u=(0,l.useRef)(null),T=o.s(u,e);return(0,l.useEffect)(function validateTableName(){},[r,n,a]),(0,s.jsx)("table",{ref:T,id:m,className:p,style:b,"aria-label":r,"aria-labelledby":n,"aria-describedby":i,"aria-rowcount":t,"aria-busy":d,"aria-colcount":c,children:a})}),t=n.R(function BaseTableHeadRender({ref:e,children:a,className:r,style:l}){let n=o.s(e,void 0);return(0,s.jsx)("thead",{ref:n,className:r,style:l,children:a})}),d=n.R(function BaseTableBodyRender({ref:e,children:a,className:r,style:l}){let n=o.s(e,void 0);return(0,s.jsx)("tbody",{ref:n,className:r,style:l,children:a})}),c=n.R(function BaseTableFootRender({ref:e,children:a,className:r,style:l}){let n=o.s(e,void 0);return(0,s.jsx)("tfoot",{ref:n,className:r,style:l,children:a})}),m=n.R(function BaseTableRowRender({ref:e,children:a,"aria-selected":r,"aria-rowindex":l,"aria-hidden":n,"data-index":i,role:t,onFocusCapture:d,onBlurCapture:c,className:m,style:p}){let b=o.s(e,void 0);return(0,s.jsx)("tr",{ref:b,className:m,style:p,"aria-selected":r,"aria-rowindex":l,"aria-hidden":n,role:t,"data-index":i,onFocusCapture:d,onBlurCapture:c,children:a})}),p=n.R(function BaseTableHeaderCellRender({ref:e,children:a,"aria-sort":r,colSpan:l,rowSpan:n,scope:i,abbr:t,headers:d,id:c,className:m,style:p}){let b=o.s(e,void 0);return(0,s.jsx)("th",{ref:b,id:c,className:m,style:p,colSpan:l,rowSpan:n,scope:i,abbr:t,headers:d,"aria-sort":r,children:a})}),b=n.R(function BaseTableCellRender({ref:e,children:a,colSpan:r,rowSpan:l,headers:n,className:i,style:t}){let d=o.s(e,void 0);return(0,s.jsx)("td",{ref:d,className:i,style:t,colSpan:r,rowSpan:l,headers:n,children:a})}),u=n.R(function BaseTableCaptionRender({ref:e,children:a,className:r,style:l}){let n=o.s(e,void 0);return(0,s.jsx)("caption",{ref:n,className:r,style:l,children:a})});i.__docgenInfo={description:`Semantic data table primitive (\`role="table"\` via native \`<table>\`).

Use this for tabular data with native links, buttons, and cell controls.
For composite cell navigation and selection, use \`BaseGrid\` instead.

Renders a native \`<table>\` element with proper ARIA semantics.
A visible caption, \`aria-label\`, or \`aria-labelledby\` can identify the table.

@example
\`\`\`tsx
<BaseTable aria-label="User list">
  <BaseTableHead>
    <BaseTableRow>
      <BaseTableHeaderCell scope="col">Name</BaseTableHeaderCell>
      <BaseTableHeaderCell scope="col">Email</BaseTableHeaderCell>
    </BaseTableRow>
  </BaseTableHead>
  <BaseTableBody>
    <BaseTableRow>
      <BaseTableCell>Alice</BaseTableCell>
      <BaseTableCell>alice@example.com</BaseTableCell>
    </BaseTableRow>
  </BaseTableBody>
</BaseTable>
\`\`\``,methods:[],displayName:"BaseTable",props:{"aria-busy":{required:!1,tsType:{name:"boolean"},description:"Application-owned loading state; its readable status belongs outside this table."},"aria-rowcount":{required:!1,tsType:{name:"number"},description:"Logical row count including header rows; -1 means unknown."},"aria-colcount":{required:!1,tsType:{name:"number"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:"Table body content — `<BaseTableHead>`, `<BaseTableBody>`, etc."},"aria-label":{required:!1,tsType:{name:"string"},description:"Accessible label for the table.\nUse when a visible caption or `aria-labelledby` does not identify the table."},"aria-labelledby":{required:!1,tsType:{name:"string"},description:"ID of an element that labels this table.\nAn alternative to a visible caption or `aria-label`."},"aria-describedby":{required:!1,tsType:{name:"string"},description:"ID of an element that describes this table."},id:{required:!1,tsType:{name:"string"},description:"HTML `id` attribute."},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the `<table>` element."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles applied to the `<table>` element."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLTableElement"}],raw:"Ref<HTMLTableElement>"},description:""}}},t.__docgenInfo={description:"Semantic `<thead>` wrapper.",methods:[],displayName:"BaseTableHead",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""},className:{required:!1,tsType:{name:"string"},description:""},style:{required:!1,tsType:{name:"CSSProperties"},description:""},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLTableSectionElement"}],raw:"Ref<HTMLTableSectionElement>"},description:""}}},d.__docgenInfo={description:"Semantic `<tbody>` wrapper.",methods:[],displayName:"BaseTableBody",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""},className:{required:!1,tsType:{name:"string"},description:""},style:{required:!1,tsType:{name:"CSSProperties"},description:""},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLTableSectionElement"}],raw:"Ref<HTMLTableSectionElement>"},description:""}}},c.__docgenInfo={description:"Semantic `<tfoot>` wrapper.",methods:[],displayName:"BaseTableFoot",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""},className:{required:!1,tsType:{name:"string"},description:""},style:{required:!1,tsType:{name:"CSSProperties"},description:""},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLTableSectionElement"}],raw:"Ref<HTMLTableSectionElement>"},description:""}}},m.__docgenInfo={description:"Semantic `<tr>` wrapper with optional `aria-selected`.",methods:[],displayName:"BaseTableRow",props:{"aria-rowindex":{required:!1,tsType:{name:"number"},description:""},"aria-hidden":{required:!1,tsType:{name:"boolean"},description:""},role:{required:!1,tsType:{name:"literal",value:"'presentation'"},description:"Decorative gap rows use native tr/td anatomy with no accessible row."},"data-index":{required:!1,tsType:{name:"number"},description:""},onFocusCapture:{required:!1,tsType:{name:"FocusEventHandler",elements:[{name:"HTMLTableRowElement"}],raw:"FocusEventHandler<HTMLTableRowElement>"},description:""},onBlurCapture:{required:!1,tsType:{name:"FocusEventHandler",elements:[{name:"HTMLTableRowElement"}],raw:"FocusEventHandler<HTMLTableRowElement>"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""},"aria-selected":{required:!1,tsType:{name:"boolean"},description:"Whether this row is currently selected."},className:{required:!1,tsType:{name:"string"},description:""},style:{required:!1,tsType:{name:"CSSProperties"},description:""},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLTableRowElement"}],raw:"Ref<HTMLTableRowElement>"},description:""}}},p.__docgenInfo={description:'Semantic `<th>` for column headers and row headers in any table section.\n\nSet `scope="col"` for column headers, `scope="row"` for row headers.\nUse `headers` to reference other header cells in a complex arrangement.\nFor sortable columns, set `aria-sort` to reflect the sort state.',methods:[],displayName:"BaseTableHeaderCell",props:{children:{required:!1,tsType:{name:"ReactNode"},description:""},"aria-sort":{required:!1,tsType:{name:"union",raw:"'ascending' | 'descending' | 'none' | 'other'",elements:[{name:"literal",value:"'ascending'"},{name:"literal",value:"'descending'"},{name:"literal",value:"'none'"},{name:"literal",value:"'other'"}]},description:`Sort direction of this column.
Only set on sortable columns — omit for non-sortable headers.`},className:{required:!1,tsType:{name:"string"},description:""},style:{required:!1,tsType:{name:"CSSProperties"},description:""},id:{required:!1,tsType:{name:"string"},description:""},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLTableCellElement"}],raw:"Ref<HTMLTableCellElement>"},description:""}},composes:["Pick"]},b.__docgenInfo={description:"Semantic `<td>` wrapper.",methods:[],displayName:"BaseTableCell",props:{children:{required:!1,tsType:{name:"ReactNode"},description:""},className:{required:!1,tsType:{name:"string"},description:""},style:{required:!1,tsType:{name:"CSSProperties"},description:""},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLTableCellElement"}],raw:"Ref<HTMLTableCellElement>"},description:""}},composes:["Pick"]},u.__docgenInfo={description:"Semantic `<caption>` — provides a visible accessible name for the table.",methods:[],displayName:"BaseTableCaption",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""},className:{required:!1,tsType:{name:"string"},description:""},style:{required:!1,tsType:{name:"CSSProperties"},description:""},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLTableCaptionElement"}],raw:"Ref<HTMLTableCaptionElement>"},description:""}}};var T={title:"Base/BaseTable",component:i,tags:["autodocs"],args:{"aria-label":"Example table"}};let h=[{id:1,name:"Alice Johnson",email:"alice@example.com",role:"Admin"},{id:2,name:"Bob Smith",email:"bob@example.com",role:"Editor"},{id:3,name:"Carol Williams",email:"carol@example.com",role:"Viewer"}],B=[{id:3,name:"Carol Williams",email:"z.williams@example.com",role:"Viewer"},{id:1,name:"Alice Johnson",email:"m.johnson@example.com",role:"Admin"},{id:2,name:"Bob Smith",email:"a.smith@example.com",role:"Editor"}];function SortableHeadersExample(){let[e,a]=(0,l.useState)(null);function sortBy(e){a(a=>({column:e,direction:a?.column===e&&"ascending"===a.direction?"descending":"ascending"}))}let r=e?[...B].sort((a,r)=>{let s=a[e.column].localeCompare(r[e.column]);return"ascending"===e.direction?s:-s}):B,sortIndicator=a=>e?.column!==a?"":"ascending"===e.direction?" ↑":" ↓";return(0,s.jsxs)(i,{"aria-label":"Sortable user list",children:[(0,s.jsx)(u,{children:"Team members. Activate Name or Email to sort."}),(0,s.jsx)(t,{children:(0,s.jsxs)(m,{children:[(0,s.jsx)(p,{scope:"col","aria-sort":e?.column==="name"?e.direction:void 0,children:(0,s.jsxs)("button",{type:"button",onClick:()=>sortBy("name"),children:["Name",(0,s.jsx)("span",{"aria-hidden":"true",children:sortIndicator("name")})]})}),(0,s.jsx)(p,{scope:"col","aria-sort":e?.column==="email"?e.direction:void 0,children:(0,s.jsxs)("button",{type:"button",onClick:()=>sortBy("email"),children:["Email",(0,s.jsx)("span",{"aria-hidden":"true",children:sortIndicator("email")})]})}),(0,s.jsx)(p,{scope:"col",children:"Role"})]})}),(0,s.jsx)(d,{children:r.map(e=>(0,s.jsxs)(m,{children:[(0,s.jsx)(b,{children:e.name}),(0,s.jsx)(b,{children:e.email}),(0,s.jsx)(b,{children:e.role})]},e.id))})]})}let y={render:()=>(0,s.jsxs)(i,{"aria-label":"Team members",children:[(0,s.jsx)(t,{children:(0,s.jsxs)(m,{children:[(0,s.jsx)(p,{scope:"col",children:"Name"}),(0,s.jsx)(p,{scope:"col",children:"Email"}),(0,s.jsx)(p,{scope:"col",children:"Role"})]})}),(0,s.jsx)(d,{children:h.map(e=>(0,s.jsxs)(m,{children:[(0,s.jsx)(b,{children:e.name}),(0,s.jsx)(b,{children:e.email}),(0,s.jsx)(b,{children:e.role})]},e.id))})]})},x={name:"With caption",render:()=>(0,s.jsxs)(i,{"aria-label":"Team members",children:[(0,s.jsx)(u,{children:"Team directory — 3 members"}),(0,s.jsx)(t,{children:(0,s.jsxs)(m,{children:[(0,s.jsx)(p,{scope:"col",children:"Name"}),(0,s.jsx)(p,{scope:"col",children:"Email"})]})}),(0,s.jsx)(d,{children:h.map(e=>(0,s.jsxs)(m,{children:[(0,s.jsx)(b,{children:e.name}),(0,s.jsx)(b,{children:e.email})]},e.id))})]})},f={name:"With tfoot",render:()=>(0,s.jsxs)(i,{"aria-label":"Expenses",children:[(0,s.jsx)(t,{children:(0,s.jsxs)(m,{children:[(0,s.jsx)(p,{scope:"col",children:"Category"}),(0,s.jsx)(p,{scope:"col",children:"Amount"})]})}),(0,s.jsxs)(d,{children:[(0,s.jsxs)(m,{children:[(0,s.jsx)(b,{children:"Travel"}),(0,s.jsx)(b,{children:"$1,200"})]}),(0,s.jsxs)(m,{children:[(0,s.jsx)(b,{children:"Equipment"}),(0,s.jsx)(b,{children:"$3,500"})]})]}),(0,s.jsx)(c,{children:(0,s.jsxs)(m,{children:[(0,s.jsx)(p,{scope:"row",children:"Total"}),(0,s.jsx)(b,{children:"$4,700"})]})})]})},C={name:"Sortable headers",render:()=>(0,s.jsx)(SortableHeadersExample,{})},R={name:"Row headers",render:()=>(0,s.jsxs)(i,{"aria-label":"Quarterly revenue",children:[(0,s.jsx)(t,{children:(0,s.jsxs)(m,{children:[(0,s.jsx)(p,{scope:"col",children:"Quarter"}),(0,s.jsx)(p,{scope:"col",children:"Revenue"}),(0,s.jsx)(p,{scope:"col",children:"Growth"})]})}),(0,s.jsxs)(d,{children:[(0,s.jsxs)(m,{children:[(0,s.jsx)(p,{scope:"row",children:"Q1 2025"}),(0,s.jsx)(b,{children:"$2.4M"}),(0,s.jsx)(b,{children:"+12%"})]}),(0,s.jsxs)(m,{children:[(0,s.jsx)(p,{scope:"row",children:"Q2 2025"}),(0,s.jsx)(b,{children:"$2.8M"}),(0,s.jsx)(b,{children:"+17%"})]})]})]})};function ComplexHeadersExample(e){let a=(0,l.useId)(),r=`${a}-region`,n=`${a}-revenue`,o=`${a}-q1`,c=`${a}-q2`,T=`${a}-north`;return(0,s.jsxs)(i,{...e,children:[(0,s.jsx)(u,{children:"Quarterly revenue by region"}),(0,s.jsx)("colgroup",{span:1}),(0,s.jsx)("colgroup",{span:2}),(0,s.jsxs)(t,{children:[(0,s.jsxs)(m,{children:[(0,s.jsx)(p,{id:r,scope:"col",rowSpan:2,children:"Region"}),(0,s.jsx)(p,{id:n,scope:"colgroup",colSpan:2,children:"Revenue"})]}),(0,s.jsxs)(m,{children:[(0,s.jsx)(p,{id:o,scope:"col",headers:n,children:"Q1"}),(0,s.jsx)(p,{id:c,scope:"col",headers:n,children:"Q2"})]})]}),(0,s.jsx)(d,{children:(0,s.jsxs)(m,{children:[(0,s.jsx)(p,{id:T,scope:"row",headers:r,children:"North"}),(0,s.jsx)(b,{headers:`${T} ${n} ${o}`,children:"$120,000"}),(0,s.jsx)(b,{headers:`${T} ${n} ${c}`,children:"$135,000"})]})})]})}let j={args:{"aria-label":void 0},render:e=>(0,s.jsx)(ComplexHeadersExample,{...e}),parameters:{docs:{description:{story:"Header cells can name their parent headers with headers, and data cells can name the applicable row, group, and column headers. IDs are unique to each rendered table."}}}},w=["Default","WithCaption","WithFooter","SortableHeaders","RowHeaders","ComplexHeaders"];y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <BaseTable aria-label="Team members">\r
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
    </BaseTable>
}`,...y.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'With caption',
  render: () => <BaseTable aria-label="Team members">\r
      <BaseTableCaption>Team directory — 3 members</BaseTableCaption>\r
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
    </BaseTable>
}`,...x.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'With tfoot',
  render: () => <BaseTable aria-label="Expenses">\r
      <BaseTableHead>\r
        <BaseTableRow>\r
          <BaseTableHeaderCell scope="col">Category</BaseTableHeaderCell>\r
          <BaseTableHeaderCell scope="col">Amount</BaseTableHeaderCell>\r
        </BaseTableRow>\r
      </BaseTableHead>\r
      <BaseTableBody>\r
        <BaseTableRow>\r
          <BaseTableCell>Travel</BaseTableCell>\r
          <BaseTableCell>$1,200</BaseTableCell>\r
        </BaseTableRow>\r
        <BaseTableRow>\r
          <BaseTableCell>Equipment</BaseTableCell>\r
          <BaseTableCell>$3,500</BaseTableCell>\r
        </BaseTableRow>\r
      </BaseTableBody>\r
      <BaseTableFoot>\r
        <BaseTableRow>\r
          <BaseTableHeaderCell scope="row">Total</BaseTableHeaderCell>\r
          <BaseTableCell>$4,700</BaseTableCell>\r
        </BaseTableRow>\r
      </BaseTableFoot>\r
    </BaseTable>
}`,...f.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Sortable headers',
  render: () => <SortableHeadersExample />
}`,...C.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Row headers',
  render: () => <BaseTable aria-label="Quarterly revenue">\r
      <BaseTableHead>\r
        <BaseTableRow>\r
          <BaseTableHeaderCell scope="col">Quarter</BaseTableHeaderCell>\r
          <BaseTableHeaderCell scope="col">Revenue</BaseTableHeaderCell>\r
          <BaseTableHeaderCell scope="col">Growth</BaseTableHeaderCell>\r
        </BaseTableRow>\r
      </BaseTableHead>\r
      <BaseTableBody>\r
        <BaseTableRow>\r
          <BaseTableHeaderCell scope="row">Q1 2025</BaseTableHeaderCell>\r
          <BaseTableCell>$2.4M</BaseTableCell>\r
          <BaseTableCell>+12%</BaseTableCell>\r
        </BaseTableRow>\r
        <BaseTableRow>\r
          <BaseTableHeaderCell scope="row">Q2 2025</BaseTableHeaderCell>\r
          <BaseTableCell>$2.8M</BaseTableCell>\r
          <BaseTableCell>+17%</BaseTableCell>\r
        </BaseTableRow>\r
      </BaseTableBody>\r
    </BaseTable>
}`,...R.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': undefined
  },
  render: args => <ComplexHeadersExample {...args} />,
  parameters: {
    docs: {
      description: {
        story: 'Header cells can name their parent headers with headers, and data cells can name the applicable row, group, and column headers. IDs are unique to each rendered table.'
      }
    }
  }
}`,...j.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,r){var s=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),l=Symbol.for("react.element"),n=Symbol.for("react.fragment"),o=Object.prototype.hasOwnProperty,i=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,t={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,r){var s,n={},d=null,c=null;for(s in void 0!==r&&(d=""+r),void 0!==a.key&&(d=""+a.key),void 0!==a.ref&&(c=a.ref),a)o.call(a,s)&&!t.hasOwnProperty(s)&&(n[s]=a[s]);if(e&&e.defaultProps)for(s in a=e.defaultProps)void 0===n[s]&&(n[s]=a[s]);return{$$typeof:l,type:e,key:d,ref:c,props:n,_owner:i.current}}a.Fragment=n,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,r){e.exports=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"./src/utilities/composeRefs/index.ts"(e,a,r){var s=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let l=parseInt(s.version,10)>=19,n=0;function isCallbackRefDeliveryActive(){return n>0}function deliverCallbackRef(e,a){n+=1;try{return e(a)}finally{n-=1}}function assignRef(e,a){if("function"==typeof e)return deliverCallbackRef(e,a);e&&(e.current=a)}function composeRefs(...e){let a;return r=>{if(a?.(),null===r)return;let s=e.map(e=>{let a=assignRef(e,r);return"function"==typeof a?a:()=>assignRef(e,null)}),o=!0,cleanup=()=>{if(o){o=!1,a=void 0,n+=1;try{s.reverse().forEach(e=>e())}finally{n-=1}}};return a=cleanup,l?cleanup:void 0}}function useComposedRefs(e,a,r){return(0,s.useMemo)(()=>composeRefs(e,a,r),[e,a,r])}function useComposedImperativeHandle(e,a,r){let l=useComposedRefs(e,void 0);(0,s.useImperativeHandle)(l,a,r)}r.d(a,{},{C:useComposedImperativeHandle,D:isCallbackRefDeliveryActive,s:useComposedRefs,t:composeRefs})},"./src/utilities/forwardRef/index.ts"(e,a,r){var s=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let l=parseInt(s.version.split(".")[0],10)>=19;function forwardRef(e){return l?e:(0,s.forwardRef)((a,r)=>e({...a,ref:r??void 0}))}r.d(a,{},{R:forwardRef})}}]);