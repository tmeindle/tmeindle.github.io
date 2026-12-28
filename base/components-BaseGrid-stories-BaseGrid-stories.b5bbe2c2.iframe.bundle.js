"use strict";(globalThis.rspackChunkui_base||=[]).push([["zm"],{"./src/components/BaseGrid/stories/BaseGrid.stories.tsx"(e,r,t){t.r(r);var o=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),n=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),a=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),s=t("./stories/support/GridViews.tsx"),l=t("./stories/support/VirtualGridExample.tsx"),i=t("./stories/support/GridRowExamples.tsx"),c=t("./stories/support/GridExample.module.scss"),d=t("./src/components/BaseGrid/strategies/selectionStrategies.ts"),m=t("./src/components/BaseGrid/BaseGrid.tsx"),u=t("./src/components/BaseGrid/gridFactories.ts");let p=[u.F({key:"name",header:()=>"Name",width:150}),u.F({key:"email",header:()=>"Email",width:250}),u.F({key:"role",header:()=>"Role",width:120}),u.F({key:"status",header:()=>"Status",width:100})];function makeSampleRows(e=5,r=[]){let t=[{name:"Alice Johnson",email:"alice@example.com",role:"Engineer",status:"Active"},{name:"Bob Smith",email:"bob@example.com",role:"Designer",status:"Inactive"},{name:"Carol Williams",email:"carol@example.com",role:"Manager",status:"Active"},{name:"Dan Brown",email:"dan@example.com",role:"Engineer",status:"Active"},{name:"Eve Davis",email:"eve@example.com",role:"Analyst",status:"Inactive"}],o=Array.from({length:e},(e,r)=>({key:`row-${r}`,employee:t[r%t.length]})),n=r.filter(({columnKey:e})=>p.some(r=>r.key===e));return n.length&&o.sort((e,r)=>{for(let{columnKey:t,direction:o}of n){let n=e.employee[t].localeCompare(r.employee[t]);if(n)return"asc"===o?n:-n}return 0}),o.map(({key:e,employee:r})=>u.l({key:e,cells:p.map(({key:e})=>u.$({columnKey:e,content:()=>r[e]}))}))}r.default={title:"Base/BaseGrid",component:m.o,tags:["autodocs"],parameters:{docs:{description:{component:"Supply prepared rows and column definitions. Your application owns fetching, sorting, filtering, grouping and pagination. BaseGrid handles layout, selection, focus and accessible navigation. Each state can be controlled independently. See `packages/ui-base/docs/grid-views.md` for the ownership table. [Try a saved view](?path=/story/base-basegrid--saved-view)."}}},args:{scrollable:{x:!0},"aria-label":"Employees"}};let g={render:e=>(0,o.jsx)(m.o,{...e,columns:p,rows:makeSampleRows()})},y={name:"Y-axis scroll",render:e=>(0,o.jsx)(m.o,{...e,columns:[u.F({key:"name",header:()=>"Name",width:"65%"}),u.F({key:"status",header:()=>"Status",width:"35%"})],rows:makeSampleRows(20),scrollable:{y:!0,maxBodyHeight:200}})},w={name:"XY scroll + horizontal sync",render:e=>{let r=Array.from({length:12},(e,r)=>u.F({key:`col-${r}`,header:()=>`Column ${r+1}`,width:180})),t=Array.from({length:30},(e,t)=>u.l({key:`row-${t}`,cells:r.map(e=>u.$({columnKey:e.key,content:()=>`R${t+1}C${e.key.split("-")[1]}`}))}));return(0,o.jsx)("div",{style:{maxWidth:600},children:(0,o.jsx)(m.o,{...e,columns:r,rows:t,scrollable:{x:!0,y:!0,maxBodyHeight:300}})})}},h={name:"Overlay scrollbars",render:e=>(0,o.jsx)(m.o,{...e,columns:p,rows:makeSampleRows(30),scrollable:{x:!0,y:!0,maxBodyHeight:250}})};function LargeRowCountTemplate(e){let r=(0,n.useMemo)(()=>makeSampleRows(1e3),[]);return(0,o.jsx)(m.o,{...e,columns:p,rows:r,scrollable:{x:!0,y:!0,maxBodyHeight:400},"aria-rowcount":1001})}let S={name:"Large row count (1000)",render:e=>(0,o.jsx)(LargeRowCountTemplate,{...e})};function ExpandableRowsTemplate({onRowActivate:e,...r}){let[t,a]=(0,n.useState)(new Set(["dept-eng"]));function toggle(e){a(r=>{let t=new Set(r);return t.has(e)?t.delete(e):t.add(e),t})}let s=[{key:"dept-eng",name:"Engineering",members:[{key:"emp-1",name:"Alice Johnson",role:"Engineer",status:"Active"},{key:"emp-2",name:"Bob Smith",role:"Engineer",status:"Active"}]},{key:"dept-design",name:"Design",members:[{key:"emp-3",name:"Carol Williams",role:"Designer",status:"Active"}]},{key:"dept-mktg",name:"Marketing",members:[{key:"emp-4",name:"Dan Brown",role:"Marketing Manager",status:"Inactive"}]}],l=[u.F({key:"name",header:()=>"Name",width:250}),u.F({key:"role",header:()=>"Role / Members",width:180}),u.F({key:"status",header:()=>"Status",width:100})],i=[];for(let e of s){let r=t.has(e.key);if(i.push(u.l({key:e.key,depth:0,expanded:r,cells:[u.$({columnKey:"name",content:()=>(0,o.jsxs)("button",{type:"button",tabIndex:-1,"aria-expanded":r,onClick:()=>toggle(e.key),style:{background:"none",border:"none",cursor:"pointer",padding:0,fontWeight:600},children:[r?"▼":"►"," ",e.name]})}),u.$({columnKey:"role",content:()=>`${e.members.length} member${1!==e.members.length?"s":""}`}),u.$({columnKey:"status",content:()=>""})]})),r)for(let r of e.members)i.push(u.l({key:r.key,depth:1,cells:[u.$({columnKey:"name",content:()=>(0,o.jsx)("span",{style:{paddingLeft:24},children:r.name})}),u.$({columnKey:"role",content:()=>r.role}),u.$({columnKey:"status",content:()=>r.status})]}))}return(0,o.jsx)(m.o,{...r,columns:l,rows:i,onRowActivate:r=>{let t=s.find(e=>e.key===r);t&&toggle(t.key),e?.(r)}})}let x={name:"Expandable rows",render:e=>(0,o.jsx)(ExpandableRowsTemplate,{...e})},f={name:"Custom cell renderers",render:e=>{let r=[u.F({key:"name",header:()=>"Name",width:150}),u.F({key:"salary",header:()=>"Salary",width:120,alignment:"right",cellRenderer:e=>`$${Number(e()).toLocaleString()}`}),u.F({key:"status",header:()=>"Status",width:100})],t=[u.l({key:"row-1",cells:[u.$({columnKey:"name",content:()=>"Alice"}),u.$({columnKey:"salary",content:()=>95e3}),u.$({columnKey:"status",content:()=>"Active"})]}),u.l({key:"row-2",cells:[u.$({columnKey:"name",content:()=>"Bob"}),u.$({columnKey:"salary",content:()=>72e3}),u.$({columnKey:"status",content:()=>"Inactive"})]})];return(0,o.jsx)(m.o,{...e,columns:r,rows:t})}};function ColumnPinningTemplate({className:e,...r}){let t=[u.F({key:"id",header:()=>"ID",width:60}),u.F({key:"name",header:()=>"Name",width:150}),u.F({key:"email",header:()=>"Email",width:250}),u.F({key:"role",header:()=>"Role",width:120}),u.F({key:"actions",header:()=>"Actions",width:100})],s=Array.from({length:10},(e,r)=>u.l({key:`row-${r}`,cells:[u.$({columnKey:"id",content:()=>String(r+1)}),u.$({columnKey:"name",content:()=>`User ${r+1}`}),u.$({columnKey:"email",content:()=>`user${r+1}@example.com`}),u.$({columnKey:"role",content:()=>r%2==0?"Admin":"User"}),u.d({columnKey:"actions",content:()=>"..."})]})),[l,i]=(0,n.useState)({id:"left",actions:"right"});return(0,o.jsxs)("div",{style:{maxWidth:500},children:[(0,o.jsx)("p",{children:"ID pinned left, Actions pinned right. Scroll horizontally to see."}),(0,o.jsx)(m.o,{...r,className:a.A(c.A.grid,e),columns:t,rows:s,initialColumnPinning:l,onColumnPinningChange:i,scrollable:{x:!0,y:!0,maxBodyHeight:300}})]})}let b={name:"Column pinning",render:e=>(0,o.jsx)(ColumnPinningTemplate,{...e})},k={name:"Row pinning",render:e=>{let r=Array.from({length:20},(e,r)=>u.l({key:`row-${r}`,cells:[u.$({columnKey:"name",content:()=>`Person ${r+1}`}),u.$({columnKey:"email",content:()=>`person${r+1}@example.com`}),u.$({columnKey:"role",content:()=>r%3==0?"Manager":"Staff"}),u.$({columnKey:"status",content:()=>r%2==0?"Active":"Inactive"})]}));return(0,o.jsx)(m.o,{...e,columns:p,rows:r,initialRowPinning:new Map([["row-0","top"],["row-19","bottom"]]),scrollable:{x:!0,y:!0,maxBodyHeight:250}})}};function ColumnSizingTemplate(e){let[r,t]=(0,n.useState)({name:200,email:300,role:100,status:80});return(0,o.jsxs)("div",{children:[(0,o.jsxs)("p",{children:["Column widths: ",JSON.stringify(r)]}),(0,o.jsx)(m.o,{...e,columns:p.map(e=>({...e,resizeLabel:`Resize ${e.key}`})),rows:makeSampleRows(),initialColumnSizing:r,onColumnSizingChange:t})]})}let C={name:"Column sizing",render:e=>(0,o.jsx)(ColumnSizingTemplate,{...e})},v={name:"Server page",render:e=>(0,o.jsx)(m.o,{...e,columns:p,rows:makeSampleRows(),rowOffset:10,"aria-rowcount":101})};function ColumnOrderTemplate(e){let[r,t]=(0,n.useState)(["status","name","role","email"]);return(0,o.jsxs)("div",{children:[(0,o.jsxs)("p",{children:["Column order: ",r.join(" → ")]}),(0,o.jsx)("button",{type:"button",onClick:()=>t(e=>[...e].reverse()),children:"Reverse order"}),(0,o.jsx)(m.o,{...e,columns:p,rows:makeSampleRows(),columnOrder:r,onColumnOrderChange:t})]})}let R={name:"Column order",render:e=>(0,o.jsx)(ColumnOrderTemplate,{...e})};function SortingStateTemplate({initialSorting:e,...r}){let[t,a]=(0,n.useState)(e??[{columnKey:"name",direction:"asc"},{columnKey:"role",direction:"desc"}]),s=(0,n.useMemo)(()=>({...m.D,getHeaderCellProps:({grid:e,column:r})=>"leaf"!==r.kind?{}:{onClick(){let t=r.key,o=e.sorting.find(e=>e.columnKey===t);o?"asc"===o.direction?e.setSorting([{columnKey:t,direction:"desc"}]):e.setSorting([]):e.setSorting([{columnKey:t,direction:"asc"}])}}}),[]),l=p.map(e=>({...e,header:r=>{let n=t.find(r=>r.columnKey===e.key),a=t.findIndex(r=>r.columnKey===e.key)+1;return(0,o.jsxs)("button",{type:"button","aria-label":`Sort by ${String(e.key)}${n?`, priority ${a}, currently ${n.direction}ending`:""}`,style:{background:"none",border:"none",cursor:"pointer",fontWeight:600},children:[e.header(r)," ",n?"asc"===n.direction?"↑":"↓":""]})}}));return(0,o.jsxs)("div",{children:[(0,o.jsxs)("p",{children:["Active sorting:"," ",t.length?t.map(({columnKey:e,direction:r})=>`${e} ${r}`).join(" → "):"none"]}),(0,o.jsx)(m.o,{...r,columns:l,rows:makeSampleRows(5,t),strategy:s,sorting:t,onSortingChange:a})]})}let G={name:"Sorting state",render:e=>(0,o.jsx)(SortingStateTemplate,{...e})};function GroupingTemplate({onRowActivate:e,...r}){let t=(0,n.useMemo)(()=>[{id:1,name:"Alice Johnson",department:"Engineering",role:"Engineer",salary:95e3},{id:2,name:"Bob Smith",department:"Engineering",role:"Senior Engineer",salary:12e4},{id:3,name:"Eve Davis",department:"Engineering",role:"Engineer",salary:88e3},{id:4,name:"Hank Martinez",department:"Engineering",role:"Staff Engineer",salary:145e3},{id:5,name:"Carol Williams",department:"Design",role:"Designer",salary:85e3},{id:6,name:"Frank Wilson",department:"Design",role:"Senior Designer",salary:97e3},{id:7,name:"Dan Brown",department:"Marketing",role:"Manager",salary:92e3},{id:8,name:"Grace Lee",department:"Marketing",role:"Analyst",salary:76e3}],[]),a=(0,n.useMemo)(()=>[u.F({key:"name",header:()=>"Name",width:200}),u.F({key:"department",header:()=>"Department",width:150}),u.F({key:"role",header:()=>"Role",width:160}),u.F({key:"salary",header:()=>"Salary",width:110,alignment:"right"})],[]),[s,l]=(0,n.useState)("department"),[i,c]=(0,n.useState)(new Set(["Engineering","Design","Marketing"])),d=(0,n.useCallback)(e=>{c(r=>{let t=new Set(r);return t.has(e)?t.delete(e):t.add(e),t})},[]),p=(0,n.useMemo)(()=>s?[s]:[],[s]),g=(0,n.useMemo)(()=>{let e=[];if(s){let r=new Map;for(let e of t){let t=String(e[s]),o=r.get(t);o?o.push(e):r.set(t,[e])}for(let[t,n]of r){let r=i.has(t),a=n.reduce((e,r)=>e+r.salary,0),s=r?"▼":"►";if(e.push(u.l({key:`group-${t}`,depth:0,expanded:r,cells:[u.$({columnKey:"name",content:()=>(0,o.jsxs)("button",{type:"button",tabIndex:-1,"aria-expanded":r,onClick:()=>d(t),style:{background:"none",border:"none",cursor:"pointer",padding:0,fontWeight:700,display:"flex",alignItems:"center",gap:6},children:[(0,o.jsx)("span",{children:s}),(0,o.jsx)("span",{children:t}),(0,o.jsxs)("span",{style:{fontWeight:400,opacity:.6,fontSize:"0.85em"},children:["(",n.length,")"]})]})}),u.$({columnKey:"department",content:()=>""}),u.$({columnKey:"role",content:()=>""}),u.$({columnKey:"salary",content:()=>`Σ $${a.toLocaleString()}`})]})),r)for(let r of n)e.push(u.l({key:`emp-${r.id}`,depth:1,cells:[u.$({columnKey:"name",content:()=>(0,o.jsx)("span",{style:{paddingLeft:20},children:r.name})}),u.$({columnKey:"department",content:()=>r.department}),u.$({columnKey:"role",content:()=>r.role}),u.$({columnKey:"salary",content:()=>`$${r.salary.toLocaleString()}`})]}))}}else for(let r of t)e.push(u.l({key:`emp-${r.id}`,cells:[u.$({columnKey:"name",content:()=>r.name}),u.$({columnKey:"department",content:()=>r.department}),u.$({columnKey:"role",content:()=>r.role}),u.$({columnKey:"salary",content:()=>`$${r.salary.toLocaleString()}`})]}));return e},[s,i,t,d]),y=(0,n.useCallback)(e=>l(e[0]??null),[]);return(0,o.jsxs)("div",{children:[(0,o.jsxs)("div",{style:{marginBottom:8,display:"flex",gap:6,alignItems:"center"},children:[(0,o.jsx)("span",{style:{fontSize:13},children:"Group by:"}),(0,o.jsx)("button",{type:"button",onClick:()=>l("department"),style:{fontSize:13},children:"Department"}),(0,o.jsx)("button",{type:"button",onClick:()=>l("role"),style:{fontSize:13},children:"Role"}),(0,o.jsx)("button",{type:"button",onClick:()=>l(null),style:{fontSize:13},children:"None (flat)"})]}),(0,o.jsx)(m.o,{...r,columns:a,rows:g,grouping:p,onGroupingChange:y,onRowActivate:r=>{"string"==typeof r&&r.startsWith("group-")&&d(r.slice(6)),e?.(r)},scrollable:{x:!0,y:!0,maxBodyHeight:350}})]})}let $={name:"Grouping",render:e=>(0,o.jsx)(GroupingTemplate,{...e})};function GroupedHeadersTemplate({className:e,...r}){let[t,s]=(0,n.useState)(!0),[l,i]=(0,n.useState)("default"),g="pinned"===l,y="split"===l,w=u.G({key:"details",header:()=>"Contact",className:"basegrid-details",headerClassName:"basegrid-details-heading",columns:p.slice(0,2)});return(0,o.jsxs)("div",{children:[(0,o.jsx)("style",{children:`
        .basegrid-details-heading { font-weight: 600; }
        .basegrid-details[role="gridcell"] { font-variant-numeric: tabular-nums; }
      `}),(0,o.jsxs)("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap",marginBottom:12},children:[(0,o.jsxs)("label",{children:["Selection"," ",(0,o.jsxs)("select",{value:t?"row":"cell",onChange:e=>s("row"===e.target.value),children:[(0,o.jsx)("option",{value:"row",children:"Row"}),(0,o.jsx)("option",{value:"cell",children:"Cell"})]})]}),(0,o.jsx)("button",{type:"button","aria-pressed":g,onClick:()=>i(g?"default":"pinned"),children:"Pin email left"}),(0,o.jsx)("button",{type:"button","aria-pressed":y,onClick:()=>i(y?"default":"split"),children:"Move role between name and email"})]}),(0,o.jsx)(m.o,{...r,className:a.A(c.A.grid,e),strategy:t?d.O():d._(),columns:[u.G({key:"employee",header:()=>"Employee",columns:[w,p[2]]}),p[3]],rows:makeSampleRows(),columnPinning:g?{email:"left"}:{},columnOrder:y?["name","role","email","status"]:[],scrollable:{x:!0,y:!1}})]})}let j={render:e=>(0,o.jsx)(GroupedHeadersTemplate,{...e})},K={name:"Controlled filters, visibility and saved views",render:()=>(0,o.jsx)(s.j,{grid:m.o,base:!0})},B={name:"Uncontrolled sorting, filters and visibility",render:()=>(0,o.jsx)(s.j,{controlled:!1,grid:m.o,base:!0})},A={name:"Row virtualization",render:()=>(0,o.jsx)(l.G,{axis:"rows",grid:m.o,base:!0})},T={name:"Column virtualization",render:()=>(0,o.jsx)(l.G,{axis:"columns",grid:m.o,base:!0})},E={name:"Row and column virtualization",render:()=>(0,o.jsx)(l.G,{axis:"both",grid:m.o,base:!0})},P={name:"Row pinning controls and copies",render:()=>(0,o.jsx)(i._,{grid:m.o,base:!0})},z={name:"Loading, refresh and append",render:()=>(0,o.jsx)(i.x,{grid:m.o,base:!0})},D={name:"Sparse cells, disabled rows and focus",render:()=>(0,o.jsx)(i.W,{grid:m.o,base:!0})};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: (args) => <BaseGrid {...args} columns={sampleColumns} rows={makeSampleRows()} />,
}`,...g.parameters?.docs?.source},description:{story:"Default grid with 5 rows.",...g.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Y-axis scroll',
  render: (args) => (
    <BaseGrid
      {...args}
      columns={[
        gridColumn({ key: 'name', header: () => 'Name', width: '65%' }),
        gridColumn({ key: 'status', header: () => 'Status', width: '35%' }),
      ]}
      rows={makeSampleRows(20)}
      scrollable={{ y: true, maxBodyHeight: 200 }}
    />
  ),
}`,...y.parameters?.docs?.source},description:{story:"Vertical scrolling with a max body height of 200px.",...y.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'XY scroll + horizontal sync',
  render: (args) => {
    const wideColumns: GridLeafColumn[] = Array.from({ length: 12 }, (_, i) =>
      gridColumn({ key: \`col-$\{i}\`, header: () => \`Column $\{i + 1}\`, width: 180 }),
    );

    const rows: GridRowModel[] = Array.from({ length: 30 }, (_, ri) =>
      gridRow({
        key: \`row-$\{ri}\`,
        cells: wideColumns.map((col) =>
          gridCell({ columnKey: col.key, content: () => \`R$\{ri + 1}C$\{col.key.split('-')[1]}\` }),
        ),
      }),
    );

    return (
      <div style={{ maxWidth: 600 }}>
        <BaseGrid {...args} columns={wideColumns} rows={rows} scrollable={{ x: true, y: true, maxBodyHeight: 300 }} />
      </div>
    );
  },
}`,...w.parameters?.docs?.source},description:{story:"Both axes scrollable with wide columns that overflow.",...w.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Overlay scrollbars',
  render: (args) => (
    <BaseGrid
      {...args}
      columns={sampleColumns}
      rows={makeSampleRows(30)}
      scrollable={{ x: true, y: true, maxBodyHeight: 250 }}
    />
  ),
}`,...h.parameters?.docs?.source},description:{story:"Overlay scrollbar styling enabled.",...h.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Large row count (1000)',
  render: (args) => <LargeRowCountTemplate {...args} />,
}`,...S.parameters?.docs?.source},description:{story:"Large row count for performance observation.",...S.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Expandable rows',
  render: (args) => <ExpandableRowsTemplate {...args} />,
}`,...x.parameters?.docs?.source},description:{story:"Expandable rows. Press Enter from a parent row to toggle its children.",...x.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Custom cell renderers',
  render: (args) => {
    const columns: GridLeafColumn[] = [
      gridColumn({ key: 'name', header: () => 'Name', width: 150 }),
      gridColumn({
        key: 'salary',
        header: () => 'Salary',
        width: 120,
        alignment: 'right',
        cellRenderer: (content) => \`$$\{Number(content()).toLocaleString()}\`,
      }),
      gridColumn({ key: 'status', header: () => 'Status', width: 100 }),
    ];

    const rows: GridRowModel[] = [
      gridRow({
        key: 'row-1',
        cells: [
          gridCell({ columnKey: 'name', content: () => 'Alice' }),
          gridCell({ columnKey: 'salary', content: () => 95000 }),
          gridCell({ columnKey: 'status', content: () => 'Active' }),
        ],
      }),
      gridRow({
        key: 'row-2',
        cells: [
          gridCell({ columnKey: 'name', content: () => 'Bob' }),
          gridCell({ columnKey: 'salary', content: () => 72000 }),
          gridCell({ columnKey: 'status', content: () => 'Inactive' }),
        ],
      }),
    ];

    return <BaseGrid {...args} columns={columns} rows={rows} />;
  },
}`,...f.parameters?.docs?.source},description:{story:"Custom cell renderer demonstrating column-level rendering.",...f.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Column pinning',
  render: (args) => <ColumnPinningTemplate {...args} />,
}`,...b.parameters?.docs?.source},description:{story:"Column pinning with initial left/right pinned columns.",...b.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Row pinning',
  render: (args) => {
    const rows: GridRowModel[] = Array.from({ length: 20 }, (_, i) =>
      gridRow({
        key: \`row-$\{i}\`,
        cells: [
          gridCell({ columnKey: 'name', content: () => \`Person $\{i + 1}\` }),
          gridCell({ columnKey: 'email', content: () => \`person$\{i + 1}@example.com\` }),
          gridCell({ columnKey: 'role', content: () => (i % 3 === 0 ? 'Manager' : 'Staff') }),
          gridCell({ columnKey: 'status', content: () => (i % 2 === 0 ? 'Active' : 'Inactive') }),
        ],
      }),
    );

    return (
      <BaseGrid
        {...args}
        columns={sampleColumns}
        rows={rows}
        initialRowPinning={
          new Map([
            ['row-0', 'top'],
            ['row-19', 'bottom'],
          ])
        }
        scrollable={{ x: true, y: true, maxBodyHeight: 250 }}
      />
    );
  },
}`,...k.parameters?.docs?.source},description:{story:"Row pinning with top/bottom pinned rows.",...k.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Column sizing',
  render: (args) => <ColumnSizingTemplate {...args} />,
}`,...C.parameters?.docs?.source},description:{story:"Column sizing with initial widths and resize callback.",...C.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Server page',
  render: (args) => (
    <BaseGrid {...args} columns={sampleColumns} rows={makeSampleRows()} rowOffset={10} aria-rowcount={101} />
  ),
}`,...v.parameters?.docs?.source},description:{story:"The third page starts at body position 11. The heading occupies the first ARIA row.",...v.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Column order',
  render: (args) => <ColumnOrderTemplate {...args} />,
}`,...R.parameters?.docs?.source},description:{story:"Column order with reorder callback.",...R.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Sorting state',
  render: (args) => <SortingStateTemplate {...args} />,
}`,...G.parameters?.docs?.source},description:{story:"Header actions sort the employee records by priority. Clearing the sort restores their source order.",...G.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'Grouping',
  render: (args) => <GroupingTemplate {...args} />,
}`,...$.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: (args) => <GroupedHeadersTemplate {...args} />,
}`,...j.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Controlled filters, visibility and saved views',
  render: () => <SavedViewExample grid={BaseGrid} base />,
}`,...K.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Uncontrolled sorting, filters and visibility',
  render: () => <SavedViewExample controlled={false} grid={BaseGrid} base />,
}`,...B.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Row virtualization',
  render: () => <VirtualGridExample axis="rows" grid={BaseGrid} base />,
}`,...A.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Column virtualization',
  render: () => <VirtualGridExample axis="columns" grid={BaseGrid} base />,
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Row and column virtualization',
  render: () => <VirtualGridExample axis="both" grid={BaseGrid} base />,
}`,...E.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Row pinning controls and copies',
  render: () => <RowPinningExample grid={BaseGrid} base />,
}`,...P.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Loading, refresh and append',
  render: () => <LoadingExample grid={BaseGrid} base />,
}`,...z.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Sparse cells, disabled rows and focus',
  render: () => <SparseRowsExample grid={BaseGrid} base />,
}`,...D.parameters?.docs?.source}}},t.d(r,{},{ColumnOrderStory:R,ColumnPinningStory:b,ColumnSizingStory:C,CustomRenderers:f,Default:g,ExpandableRows:x,GroupedHeaders:j,GroupingStory:$,HorizontalSync:w,InteractiveRowPinning:P,LargeRowCount:S,Loading:z,OverlayScrollbars:h,RowPinningStory:k,SavedView:K,ServerWindow:v,SortingStateStory:G,SparseRows:D,UncontrolledState:B,VerticalScroll:y,VirtualizedColumns:T,VirtualizedRows:A,VirtualizedRowsAndColumns:E,__namedExportsOrder:["Default","VerticalScroll","HorizontalSync","OverlayScrollbars","LargeRowCount","ExpandableRows","CustomRenderers","ColumnPinningStory","RowPinningStory","ColumnSizingStory","ServerWindow","ColumnOrderStory","SortingStateStory","GroupingStory","GroupedHeaders","SavedView","UncontrolledState","VirtualizedRows","VirtualizedColumns","VirtualizedRowsAndColumns","InteractiveRowPinning","Loading","SparseRows"]})},"./src/components/BaseTreeGrid/strategies/composeTreeGridStrategies.ts"(e,r,t){var o=t("./src/utilities/mergeProps/index.ts");function composeTreeGridStrategies(...e){let r=e.find(e=>e.selectionTarget)?.selectionTarget,t=e.some(e=>"multiple"===e.rowSelectionMode)?"multiple":e.find(e=>"single"===e.rowSelectionMode)?.rowSelectionMode??"none";return{selectionTarget:r,rowSelectionMode:"cell"===r||"range"===r?"none":t,getTreeGridProps:r=>o.v(...e.map(e=>e.getTreeGridProps?.(r)??{})),getRowProps:r=>o.v(...e.map(e=>e.getRowProps?.(r)??{})),getCellProps:r=>o.v(...e.map(e=>e.getCellProps?.(r)??{})),getHeaderCellProps:r=>o.v(...e.map(e=>e.getHeaderCellProps?.(r)??{}))}}t.d(r,{},{e:composeTreeGridStrategies})},"./src/components/BaseTreeGrid/strategies/keyboardStrategy.ts"(e,r,t){var o=t("./src/internal/dom/resolveKeyboardCommand.ts"),n=t("./src/components/BaseGrid/gridFactories.ts"),a=t("./src/components/BaseGrid/internal/gridNavigation.ts"),s=t("./src/components/BaseGrid/internal/gridKeyboardBindings.ts");function keyboardStrategy({wrapNavigation:e=!1,allowMultiRowSelection:r=!0}={}){let t=s.w(r);return{rowSelectionMode:r?"multiple":"single",getCellProps(s){let l={rowKey:s.flatRow.row.key,columnKey:s.column.key};return{onKeyDown(i){if(i.target!==i.currentTarget)return;let c="range"===s.getSelectionTarget();if(c&&"command"===o.L(i,o.m).kind){if(!s.treeGridRef.current?.isConnected)return;s.setSelectedCellRange(null)&&i.preventDefault();return}let d=o.L(i,t);if("command"!==d.kind)return;let{command:m}=d,u=r&&!c&&"cell"!==s.getSelectionTarget();if("selectAll"===m&&!u)return;if("Enter"===m||" "===m||"selectAll"===m){i.preventDefault();let e="Enter"===m?"activate":"toggleSelection";s.handleKeyboardAction("selectAll"===m?"selectAll":e,l,r);return}if("ArrowLeft"===m||"ArrowRight"===m){i.preventDefault(),s.handleHorizontalKey(m,l,{wrapNavigation:e,shiftKey:i.shiftKey});return}let{rowIndex:p,colIndex:g,flatRows:y,columns:w,navigationRows:h}=s,S=y.map(e=>e.row),x=S[p];if(!x||!w[g])return;let f=h.indexOf(p);if(f<0)return;let hasCell=(e,r)=>S[e]?.cells.some(e=>e.columnKey===w[r]?.key&&n.b(e)),{shiftKey:b}=i,k=u&&b&&("ArrowUp"===m||"ArrowDown"===m)?x.key:void 0,requestMove=e=>{if(!e)return!1;let{rowPosition:r,column:t}=e,o=h[r];return void 0!==o&&!!hasCell(o,t)&&(s.focusCell({row:o,col:t},({position:e,updateKeyboardSelection:r})=>{(s.setKeyboardIntent(e),c&&b&&m.startsWith("Arrow"))?s.extendCellRange({rowKey:x.key,columnKey:w[g].key},{rowKey:S[o].key,columnKey:w[t].key}):b&&(void 0===k||"cell"===s.getSelectionTarget()||"range"===s.getSelectionTarget())||r(k)}),!0)},boundaryColumn=(e,r)=>a.G(w.length,"start"===r?1:-1,r=>hasCell(e,r)),moveBoundary=(e,r,t)=>{requestMove(a.W(h,e,t,e=>boundaryColumn(e,r)))},moveVertical=(e,r)=>{let t=!b&&("ArrowUp"===m||"ArrowDown"===m);requestMove(a.o(h,e,r,g,hasCell,t?boundaryColumn:void 0))};switch(m){case"ArrowUp":i.preventDefault(),moveVertical(f-1,-1);break;case"ArrowDown":i.preventDefault(),moveVertical(f+1,1);break;case"Home":i.preventDefault(),moveBoundary(f,"start",1);break;case"End":i.preventDefault(),moveBoundary(f,"end",-1);break;case"firstRow":i.preventDefault(),moveVertical(0,1);break;case"lastRow":i.preventDefault(),moveVertical(h.length-1,-1);break;case"PageUp":case"PageDown":{i.preventDefault();let e="PageDown"===m?1:-1,r=a.r(s.bodyRef.current?.clientHeight);requestMove(a.z(h,f,r,e,r=>hasCell(r,g)?g:boundaryColumn(r,e>0?"start":"end")))}}}}}}}t.d(r,{},{L:keyboardStrategy})},"./src/components/BaseTreeGrid/strategies/mouseStrategy.ts"(e,r,t){var o=t("./src/internal/grid/pointerSelection.ts"),n=t("./src/components/BaseGrid/internal/isGridCellEventOwner.ts");function mouseStrategy({hoverHighlight:e=!0}={}){return{rowSelectionMode:"multiple",getRowProps:()=>({"data-hover-highlight":e}),getCellProps:e=>({onClick(r){!(e.flatRow.row.disabled||o.S(r))&&!(e.rowIndex<0)&&n.A(r)&&o.G(r,e,e.colIndex,{rowKey:e.flatRow.row.key,columnKey:e.column.key})}})}}t.d(r,{},{r:mouseStrategy})},"./src/components/BaseTreeGrid/strategies/selectionStrategies.ts"(e,r,t){var o=t("./src/internal/grid/pointerSelection.ts"),n=t("./src/internal/dom/composedTree.ts"),a=t("./src/components/BaseGrid/internal/isGridCellEventOwner.ts"),s=t("./src/components/BaseTreeGrid/strategies/composeTreeGridStrategies.ts"),l=t("./src/components/BaseTreeGrid/strategies/keyboardStrategy.ts"),i=t("./src/components/BaseTreeGrid/strategies/mouseStrategy.ts");function selectionStrategy(e){let r="row"===e,t=i.r({hoverHighlight:r});return s.e(l.L({allowMultiRowSelection:r}),{...t,selectionTarget:e,getCellProps(e){let r=t.getCellProps?.(e).onClick;return{onClick(t){if(n.R(t.target)&&n.L(t.target,"hasAttribute",["data-treegrid-toggle"])){!o.S(t)&&a.A(t)&&e.handleCellExpansion({rowKey:e.flatRow.row.key,columnKey:e.column.key});return}r?.(t)}}}},{getRowProps:e=>r?o.o(e,e.flatRow.row):{}})}function rowSelectionStrategy(){return selectionStrategy("row")}function cellSelectionStrategy(){return selectionStrategy("cell")}function cellRangeSelectionStrategy(){return selectionStrategy("range")}t.d(r,{},{O:rowSelectionStrategy,P:cellRangeSelectionStrategy,_:cellSelectionStrategy})}}]);
//# sourceMappingURL=components-BaseGrid-stories-BaseGrid-stories.b5bbe2c2.iframe.bundle.js.map