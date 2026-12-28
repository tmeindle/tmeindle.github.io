"use strict";(globalThis.rspackChunkui_components||=[]).push([["6r"],{"./src/components/Grid/stories/Grid.stories.tsx"(e,r,t){t.r(r);var o=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),n=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),a=t("../ui-base/stories/support/GridViews.tsx"),s=t("../ui-base/stories/support/VirtualGridExample.tsx"),l=t("../ui-base/stories/support/GridRowExamples.tsx"),i=t("./stories/support/GridStoryControls.tsx"),d=t("./src/components/Button/Button.tsx"),c=t("./src/components/ToggleButton/ToggleButton.tsx"),m=t("./stories/support/Examples.tsx"),u=t("./stories/support/useColumnOrder.ts"),p=t("./stories/support/useColumnPinning.ts"),g=t("./stories/support/useColumnSizing.tsx"),y=t("../ui-base/src/components/BaseGrid/strategies/selectionStrategies.ts"),h=t("./src/components/Grid/Grid.tsx"),w=t("../ui-base/src/components/BaseGrid/gridFactories.ts");let x=[{key:"name",header:()=>"Name",width:150},{key:"email",header:()=>"Email",width:250},{key:"role",header:()=>"Role",width:120},{key:"status",header:()=>"Status",width:100}],S=x.map(e=>w.F(e));function makeSampleRows(e=5,r=[]){let t=[{name:"Alice Johnson",email:"alice@example.com",role:"Engineer",status:"Active"},{name:"Bob Smith",email:"bob@example.com",role:"Designer",status:"Inactive"},{name:"Carol Williams",email:"carol@example.com",role:"Manager",status:"Active"},{name:"Dan Brown",email:"dan@example.com",role:"Engineer",status:"Active"},{name:"Eve Davis",email:"eve@example.com",role:"Analyst",status:"Inactive"}],o=Array.from({length:e},(e,r)=>({key:`row-${r}`,employee:t[r%t.length]})),n=r.filter(({columnKey:e})=>S.some(r=>r.key===e));return n.length&&o.sort((e,r)=>{for(let{columnKey:t,direction:o}of n){let n=e.employee[t].localeCompare(r.employee[t]);if(n)return"asc"===o?n:-n}return 0}),o.map(({key:e,employee:r})=>w.l({key:e,cells:S.map(({key:e})=>w.$({columnKey:e,content:()=>r[e]}))}))}r.default={title:"Components/Grid",component:h.x,tags:["autodocs"],parameters:{docs:{description:{component:"Supply prepared rows and column definitions. Your application owns fetching, sorting, filtering, grouping and pagination. Grid handles layout, selection, focus and accessible navigation. Each state can be controlled independently. See `packages/ui-base/docs/grid-views.md` for the ownership table. [Try a saved view](?path=/story/components-grid--saved-view)."}}},args:{scrollable:{x:!0},"aria-label":"Employees"}};let k={name:"Selecting rows in a pinned grid",render:e=>(0,o.jsx)(m.R,{title:"Team roster",children:(0,o.jsx)("div",{style:{width:"100%",maxWidth:600},children:(0,o.jsx)(SelectionTemplate,{...e,"aria-label":"Team roster",columnPinning:{name:"left"},scrollable:{x:!0,y:!0,maxBodyHeight:350}})})})},f={render:e=>(0,o.jsx)(h.x,{...e,columns:S,rows:makeSampleRows()})},C={name:"Y-axis scroll",render:e=>(0,o.jsx)(h.x,{...e,columns:[w.F({key:"name",header:()=>"Name",width:"65%"}),w.F({key:"status",header:()=>"Status",width:"35%"})],rows:makeSampleRows(20),scrollable:{y:!0,maxBodyHeight:200}})},b={name:"XY scroll + horizontal sync",render:e=>{let r=Array.from({length:12},(e,r)=>w.F({key:`col-${r}`,header:()=>`Column ${r+1}`,width:180})),t=Array.from({length:30},(e,t)=>w.l({key:`row-${t}`,cells:r.map(e=>w.$({columnKey:e.key,content:()=>`R${t+1}C${e.key.split("-")[1]}`}))}));return(0,o.jsx)("div",{style:{maxWidth:600},children:(0,o.jsx)(h.x,{...e,columns:r,rows:t,scrollable:{x:!0,y:!0,maxBodyHeight:300}})})}},v={name:"Overlay scrollbars",render:e=>(0,o.jsx)(h.x,{...e,columns:S,rows:makeSampleRows(30),scrollable:{x:!0,y:!0,maxBodyHeight:250}})};function LargeRowCountTemplate(e){let r=(0,n.useMemo)(()=>makeSampleRows(1e3),[]);return(0,o.jsx)(h.x,{...e,columns:S,rows:r,scrollable:{x:!0,y:!0,maxBodyHeight:400},"aria-rowcount":1001})}let $={name:"Large row count (1000)",render:e=>(0,o.jsx)(LargeRowCountTemplate,{...e})};function ExpandableRowsTemplate({onRowActivate:e,...r}){let[t,a]=(0,n.useState)(new Set(["dept-eng"]));function toggle(e){a(r=>{let t=new Set(r);return t.has(e)?t.delete(e):t.add(e),t})}let s=[{key:"dept-eng",name:"Engineering",members:[{key:"emp-1",name:"Alice Johnson",role:"Engineer",status:"Active"},{key:"emp-2",name:"Bob Smith",role:"Engineer",status:"Active"}]},{key:"dept-design",name:"Design",members:[{key:"emp-3",name:"Carol Williams",role:"Designer",status:"Active"}]},{key:"dept-mktg",name:"Marketing",members:[{key:"emp-4",name:"Dan Brown",role:"Marketing Manager",status:"Inactive"}]}],l=[w.F({key:"name",header:()=>"Name",width:250}),w.F({key:"role",header:()=>"Role / Members",width:180}),w.F({key:"status",header:()=>"Status",width:100})],i=[];for(let e of s){let r=t.has(e.key);if(i.push(w.l({key:e.key,depth:0,expanded:r,cells:[w.$({columnKey:"name",content:()=>(0,o.jsxs)(d.$,{size:"sm",variant:"ghost",tabIndex:-1,"aria-expanded":r,onClick:()=>toggle(e.key),children:[r?"▼":"►"," ",e.name]})}),w.$({columnKey:"role",content:()=>`${e.members.length} member${1!==e.members.length?"s":""}`}),w.$({columnKey:"status",content:()=>""})]})),r)for(let r of e.members)i.push(w.l({key:r.key,depth:1,cells:[w.$({columnKey:"name",content:()=>(0,o.jsx)("span",{style:{paddingLeft:24},children:r.name})}),w.$({columnKey:"role",content:()=>r.role}),w.$({columnKey:"status",content:()=>r.status})]}))}return(0,o.jsx)(h.x,{...r,columns:l,rows:i,onRowActivate:r=>{let t=s.find(e=>e.key===r);t&&toggle(t.key),e?.(r)}})}let R={name:"Expandable rows",render:e=>(0,o.jsx)(ExpandableRowsTemplate,{...e})},j={name:"Custom cell renderers",render:e=>{let r=[w.F({key:"name",header:()=>"Name",width:150}),w.F({key:"salary",header:()=>"Salary",width:120,alignment:"right",cellRenderer:e=>`$${Number(e()).toLocaleString()}`}),w.F({key:"status",header:()=>"Status",width:100})],t=[w.l({key:"row-1",cells:[w.$({columnKey:"name",content:()=>"Alice"}),w.$({columnKey:"salary",content:()=>95e3}),w.$({columnKey:"status",content:()=>"Active"})]}),w.l({key:"row-2",cells:[w.$({columnKey:"name",content:()=>"Bob"}),w.$({columnKey:"salary",content:()=>72e3}),w.$({columnKey:"status",content:()=>"Inactive"})]})];return(0,o.jsx)(h.x,{...e,columns:r,rows:t})}};function ColumnPinningTemplate(e){let r=[{key:"id",header:()=>"ID",width:84},{key:"name",header:()=>"Name",width:150},{key:"email",header:()=>"Email",width:250},{key:"role",header:()=>"Role",width:120},{key:"department",header:()=>"Department",width:160},{key:"actions",header:()=>"Actions",width:120}],t=["Engineering","Design","Marketing","Operations","Finance"],n=["Engineer","Designer","Manager","Analyst","Director"],a=Array.from({length:12},(e,r)=>w.l({key:`row-${r}`,cells:[w.$({columnKey:"id",content:()=>String(r+1)}),w.$({columnKey:"name",content:()=>`Employee ${r+1}`}),w.$({columnKey:"email",content:()=>`emp${r+1}@example.com`}),w.$({columnKey:"role",content:()=>n[r%n.length]}),w.$({columnKey:"department",content:()=>t[r%t.length]}),w.d({columnKey:"actions",content:()=>"···"})]})),{gridRef:s,requested:l,active:d,waiting:c,togglePin:m,setRequested:u,onHeaderFocus:g}=p.d(r,{id:"left",actions:"right"}),y=r.map(e=>w.F({...e,header:()=>{let r=l[e.key],t=e.header(),n="·";"left"===r&&(n="◀"),"right"===r&&(n="▶");let a="right"===r?`Unpin ${t}`:`Pin ${t} to the ${"left"===r?"right":"left"}`;return(0,o.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:4,width:"100%"},children:[(0,o.jsx)("span",{style:{flex:1},children:t}),(0,o.jsx)(i.u,{label:a,onFocus:g,onClick:r=>m(e.key,r.currentTarget),children:n})]})}}));return(0,o.jsxs)("div",{style:{maxWidth:560},children:[(0,o.jsx)("p",{style:{fontSize:13,marginBottom:8},children:"Cycle a header button through left, right and unpinned. Extra pins wait for space."}),(0,o.jsx)("div",{role:"status",children:c.length>0&&`Pins waiting for space: ${c.join(", ")}`}),(0,o.jsx)(h.x,{...e,ref:s,columns:y,rows:a,columnPinning:d,onColumnPinningChange:u,scrollable:{x:!0,y:!0,maxBodyHeight:320}})]})}let G={name:"Column pinning",render:e=>(0,o.jsx)(ColumnPinningTemplate,{...e})},K={name:"Row pinning",render:e=>{let r=[w.F({key:"name",header:()=>"Name",width:180}),w.F({key:"region",header:()=>"Region",width:130}),w.F({key:"sales",header:()=>"Sales",width:110,alignment:"right"}),w.F({key:"status",header:()=>"Status",width:100})],t=["North","South","East","West"],n=["Active","Inactive","Active","Active","Inactive"],a=Array.from({length:18},(e,r)=>({name:`Sales Rep ${r+1}`,region:t[r%t.length],sales:(r+1)*4250,status:n[r%n.length]})),s=a.reduce((e,r)=>r.sales>e.sales?r:e),l=a.reduce((e,r)=>e+r.sales,0),i=a.map((e,r)=>w.l({key:`row-${r}`,cells:[w.$({columnKey:"name",content:()=>e.name}),w.$({columnKey:"region",content:()=>e.region}),w.$({columnKey:"sales",content:()=>`$${e.sales.toLocaleString()}`}),w.$({columnKey:"status",content:()=>e.status})]})),d=w.l({key:"row-pinned-top",pinned:"top",cells:[w.$({columnKey:"name",content:()=>(0,o.jsxs)("strong",{children:["⭐ Top Rep: ",s.name]})}),w.$({columnKey:"region",content:()=>s.region}),w.$({columnKey:"sales",content:()=>(0,o.jsx)("strong",{children:`$${s.sales.toLocaleString()}`})}),w.$({columnKey:"status",content:()=>s.status})]}),c=w.l({key:"row-totals",pinned:"bottom",cells:[w.$({columnKey:"name",content:()=>(0,o.jsx)("strong",{children:"Total"})}),w.$({columnKey:"region",content:()=>""}),w.$({columnKey:"sales",content:()=>(0,o.jsx)("strong",{children:`$${l.toLocaleString()}`})}),w.$({columnKey:"status",content:()=>""})]}),m=[d,...i,c];return(0,o.jsx)(h.x,{...e,columns:r,rows:m,scrollable:{x:!0,y:!0,maxBodyHeight:280}})}};function ColumnSizingTemplate(e){let{sizing:r,setSizing:t,controls:n}=g.M(x,{label:"Employee details",keys:x.slice(0,2).map(({key:e})=>e)}),a=x.map(e=>w.F({...e,resizeLabel:`Resize ${e.header()}`})),s=w.G({key:"details",header:()=>"Employee details",resizeLabel:"Resize Employee details",columns:a.slice(0,2)});return(0,o.jsxs)("div",{children:[(0,o.jsx)(h.x,{...e,columns:[s,...a.slice(2)],rows:makeSampleRows(8),scrollable:{x:!0},columnSizing:r,onColumnSizingChange:t}),n]})}let T={name:"Column sizing",render:e=>(0,o.jsx)(ColumnSizingTemplate,{...e})};function ColumnOrderTemplate(e){let r=["name","email","role","status"],t=["status","role","name","email"],{gridRef:n,order:a,setOrder:s,moveColumn:l}=u.m(r),c="name"===a[0],m=x.map(e=>w.F({...e,width:Math.max(e.width,150),header:()=>{let r=e.header();return(0,o.jsxs)("div",{dir:"ltr",style:{display:"flex",alignItems:"center",gap:2,width:"100%"},children:[(0,o.jsx)(i.u,{label:`Move ${r} left`,onClick:r=>l(e.key,"left",r),children:"←"}),(0,o.jsx)("span",{style:{flex:1,textAlign:"center"},children:r}),(0,o.jsx)(i.u,{label:`Move ${r} right`,onClick:r=>l(e.key,"right",r),children:"→"})]})}}));return(0,o.jsxs)("div",{children:[(0,o.jsxs)("div",{style:{marginBottom:8,display:"flex",gap:8,alignItems:"center"},children:[(0,o.jsxs)("span",{style:{fontSize:13},children:["Order: ",a.join(" → ")]}),(0,o.jsx)(d.$,{size:"sm",variant:"outline",onClick:()=>s(c?t:r),children:c?"Switch to alternate order":"Reset to default order"})]}),(0,o.jsx)(h.x,{...e,ref:n,columns:m,rows:makeSampleRows(6),columnOrder:a,onColumnOrderChange:s})]})}let E={name:"Column order",render:e=>(0,o.jsx)(ColumnOrderTemplate,{...e})};function SortingStateTemplate({initialSorting:e,...r}){let[t,a]=(0,n.useState)(e??[{columnKey:"name",direction:"asc"},{columnKey:"role",direction:"desc"}]),s=(0,n.useMemo)(()=>({...h.D,getHeaderCellProps:({grid:e,column:r})=>"leaf"!==r.kind?{}:{onClick(t){if(t.defaultPrevented||t.nativeEvent.defaultPrevented)return;let o=r.key,n=e.sorting.find(e=>e.columnKey===o);n?"asc"===n.direction?e.setSorting([{columnKey:o,direction:"desc"}]):e.setSorting([]):e.setSorting([{columnKey:o,direction:"asc"}])}}}),[]),l=S.map(e=>({...e,header:r=>{let n=t.find(r=>r.columnKey===e.key),a=t.findIndex(r=>r.columnKey===e.key)+1,s="";return n&&(s="asc"===n.direction?" ↑":" ↓"),(0,o.jsxs)(d.$,{size:"sm",variant:"ghost","aria-label":`Sort by ${String(e.key)}${n?`, priority ${a}, currently ${n.direction}ending`:""}`,children:[e.header(r),s&&(0,o.jsx)("span",{"aria-hidden":"true",style:{opacity:.7,fontSize:"0.85em"},children:s})]})}})),i=t.length?`Sorted by ${t.map(({columnKey:e,direction:r},t)=>`${0===t?'"':'then "'}${e}" ${r}ending`).join(", ")}`:"No sort active";return(0,o.jsxs)("div",{children:[(0,o.jsxs)("p",{style:{marginBottom:8,fontSize:13},children:[i," — click a header to change"]}),(0,o.jsx)(h.x,{...r,columns:l,rows:makeSampleRows(8,t),strategy:s,sorting:t,onSortingChange:a})]})}let A={name:"Sorting state",render:e=>(0,o.jsx)(SortingStateTemplate,{...e})};function GroupedTemplate({onRowActivate:e,onGroupingChange:r,...t}){let a=(0,n.useMemo)(()=>[{id:1,name:"Alice Johnson",department:"Engineering",role:"Engineer",salary:95e3},{id:2,name:"Bob Smith",department:"Engineering",role:"Senior Engineer",salary:12e4},{id:3,name:"Eve Davis",department:"Engineering",role:"Engineer",salary:88e3},{id:4,name:"Hank Martinez",department:"Engineering",role:"Staff Engineer",salary:145e3},{id:5,name:"Carol Williams",department:"Design",role:"Designer",salary:85e3},{id:6,name:"Frank Wilson",department:"Design",role:"Senior Designer",salary:97e3},{id:7,name:"Dan Brown",department:"Marketing",role:"Manager",salary:92e3},{id:8,name:"Grace Lee",department:"Marketing",role:"Analyst",salary:76e3}],[]),s=(0,n.useMemo)(()=>["department","role"],[]),[l,c]=(0,n.useState)("department"),[m,u]=(0,n.useState)(new Set(["Engineering","Design","Marketing"])),p=(0,n.useCallback)(e=>{u(r=>{let t=new Set(r);return t.has(e)?t.delete(e):t.add(e),t})},[]),g=(0,n.useMemo)(()=>l?[l]:[],[l]),y=(0,n.useMemo)(()=>[w.F({key:"name",header:()=>"Name",width:200}),w.F({key:"department",header:()=>"Department",width:150}),w.F({key:"role",header:()=>"Role",width:160}),w.F({key:"salary",header:()=>"Salary",width:110,alignment:"right"})],[]),x=(0,n.useMemo)(()=>y.map(e=>({...e,header:r=>{let t=r.grid.grouping.includes(e.key),n=s.find(r=>r===e.key),a=t?"Clear grouping":`Group by ${e.key}`;return(0,o.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:4,width:"100%"},children:[(0,o.jsx)("span",{style:{flex:1},children:e.header(r)}),void 0!==n&&(0,o.jsx)(i.u,{label:a,onClick:()=>r.grid.setGrouping(t?[]:[n]),children:t?"⊞ ×":"⊞"})]})}})),[y,s]),S=(0,n.useMemo)(()=>{let e=[];if(l){let r=new Map;for(let e of a){let t=e[l],o=r.get(t);o?o.push(e):r.set(t,[e])}for(let[t,n]of r){let r=m.has(t),a=n.reduce((e,r)=>e+r.salary,0),s=r?"▼":"►";if(e.push(w.l({key:`group-${t}`,depth:0,expanded:r,cells:[w.$({columnKey:"name",content:()=>(0,o.jsxs)(d.$,{size:"sm",variant:"ghost",tabIndex:-1,"aria-expanded":r,onClick:()=>p(t),children:[(0,o.jsx)("span",{"aria-hidden":"true",children:s}),(0,o.jsx)("span",{children:t}),(0,o.jsxs)("span",{style:{fontWeight:400,opacity:.6,fontSize:"0.85em"},children:["(",n.length,")"]})]})}),w.$({columnKey:"department",content:()=>""}),w.$({columnKey:"role",content:()=>""}),w.$({columnKey:"salary",content:()=>(0,o.jsx)("strong",{children:`Σ $${a.toLocaleString()}`})})]})),r)for(let r of n)e.push(w.l({key:`emp-${r.id}`,depth:1,cells:[w.$({columnKey:"name",content:()=>(0,o.jsx)("span",{style:{paddingLeft:20},children:r.name})}),w.$({columnKey:"department",content:()=>r.department}),w.$({columnKey:"role",content:()=>r.role}),w.$({columnKey:"salary",content:()=>`$${r.salary.toLocaleString()}`})]}))}}else for(let r of a)e.push(w.l({key:`emp-${r.id}`,cells:[w.$({columnKey:"name",content:()=>r.name}),w.$({columnKey:"department",content:()=>r.department}),w.$({columnKey:"role",content:()=>r.role}),w.$({columnKey:"salary",content:()=>`$${r.salary.toLocaleString()}`})]}));return e},[l,m,a,p]);function handleGroupingChange(e){c(s.find(r=>r===e[0])??null),r?.(e)}let k=g.length?`Grouped by ${g.join(", ")}`:"No grouping — flat list";return(0,o.jsxs)("div",{children:[(0,o.jsxs)("p",{style:{marginBottom:8,fontSize:13},children:[k," — click ⊞ in a column header to group, ⊞× to clear"]}),(0,o.jsx)(h.x,{...t,columns:x,rows:S,grouping:g,onGroupingChange:handleGroupingChange,onRowActivate:r=>{"string"==typeof r&&r.startsWith("group-")&&p(r.slice(6)),e?.(r)},scrollable:{x:!0,y:!0,maxBodyHeight:350}})]})}let z={name:"Grouping",render:e=>(0,o.jsx)(GroupedTemplate,{...e})};function SelectionTemplate({scrollable:e={x:!0,y:!0,maxBodyHeight:350},...r}){let[t,a]=(0,n.useState)(new Set),s=[w.F({key:"name",header:()=>"Name",width:200}),w.F({key:"email",header:()=>"Email",width:250}),w.F({key:"role",header:()=>"Role",width:150}),w.F({key:"status",header:()=>"Status",width:120})],l=makeSampleRows(10),i=t.size,c=i===l.length?"✓ All selected":`Select all (${l.length})`,m=i>0?`Clear (${i} selected)`:"Clear selection";return(0,o.jsxs)("div",{children:[(0,o.jsxs)("div",{style:{marginBottom:12,display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",fontSize:13},children:[(0,o.jsx)("span",{children:0===i?"No rows selected":`${i} row${1===i?"":"s"} selected`}),(0,o.jsx)(d.$,{size:"sm",variant:"outline",onClick:()=>a(new Set(l.map(e=>e.key))),children:c}),(0,o.jsx)(d.$,{size:"sm",variant:"outline",onClick:()=>a(new Set),children:m})]}),(0,o.jsx)("p",{style:{marginBottom:12,fontSize:12,opacity:.7},children:"Use Up and Down to highlight a row. Enter or a click selects it. Space or Ctrl/Cmd+Click toggles it. Shift+Up or Shift+Down extends the selection. Ctrl/Cmd+A selects all enabled rows."}),(0,o.jsx)(h.x,{...r,columns:s,rows:l,strategy:y.O(),selectedRows:t,onSelectionChange:a,scrollable:e}),(0,o.jsxs)("div",{style:{marginTop:12,fontSize:12,opacity:.7},children:[(0,o.jsx)("strong",{children:"Selected keys:"})," ",Array.from(t).join(", ")||"(none)"]})]})}let B={args:{scrollable:{x:!0,y:!0,maxBodyHeight:350}},render:e=>(0,o.jsx)(SelectionTemplate,{...e})},D={render:f.render,globals:{theme:"light"},decorators:[e=>(0,o.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,o.jsx)(e,{})})]},P={render:f.render,globals:{theme:"dark"},decorators:[e=>(0,o.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,o.jsx)(e,{})})]};function GroupedHeadersTemplate(e){let[r,t]=(0,n.useState)(!0),[a,s]=(0,n.useState)("default"),l="pinned"===a,d="split"===a,m=w.G({key:"details",header:()=>"Contact",className:"grid-details",headerClassName:"grid-details-heading",columns:S.slice(0,2)});return(0,o.jsxs)("div",{children:[(0,o.jsx)("style",{children:`
        .grid-details-heading { font-weight: 600; }
        .grid-details[role="gridcell"] { font-variant-numeric: tabular-nums; }
      `}),(0,o.jsxs)("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap",marginBottom:12},children:[(0,o.jsx)(i.Q,{byRow:r,onChange:t}),(0,o.jsx)(c.f,{size:"sm",variant:"outline",pressed:l,onPressedChange:e=>s(e?"pinned":"default"),children:"Pin email left"}),(0,o.jsx)(c.f,{size:"sm",variant:"outline",pressed:d,onPressedChange:e=>s(e?"split":"default"),children:"Move role between name and email"})]}),(0,o.jsx)(h.x,{...e,strategy:r?y.O():y._(),columns:[w.G({key:"employee",header:()=>"Employee",columns:[m,S[2]]}),S[3]],rows:makeSampleRows(),columnPinning:l?{email:"left"}:{},columnOrder:d?["name","role","email","status"]:[],scrollable:{x:!0,y:!1}})]})}let M={render:e=>(0,o.jsx)(GroupedHeadersTemplate,{...e})},L={name:"Server page",render:e=>(0,o.jsx)(h.x,{...e,columns:S,rows:makeSampleRows(),rowOffset:10,"aria-rowcount":101})},F={name:"Controlled filters, visibility and saved views",render:()=>(0,o.jsx)(a.j,{controls:i.x,grid:h.x})},H={name:"Uncontrolled sorting, filters and visibility",render:()=>(0,o.jsx)(a.j,{controls:i.x,controlled:!1,grid:h.x})},I={name:"Row virtualization",render:()=>(0,o.jsx)(s.G,{controls:i.x,axis:"rows",grid:h.x})},O={name:"Column virtualization",render:()=>(0,o.jsx)(s.G,{controls:i.x,axis:"columns",grid:h.x})},V={name:"Row and column virtualization",render:()=>(0,o.jsx)(s.G,{controls:i.x,axis:"both",grid:h.x})},N={name:"Row pinning controls and copies",render:()=>(0,o.jsx)(l._,{controls:i.x,grid:h.x})},W={name:"Loading, refresh and append",render:()=>(0,o.jsx)(l.x,{controls:i.x,grid:h.x})},U={name:"Sparse cells, disabled rows and focus",render:()=>(0,o.jsx)(l.W,{controls:i.x,grid:h.x})};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Selecting rows in a pinned grid',
  render: (args) => (
    <Example title="Team roster">
      <div style={{ width: '100%', maxWidth: 600 }}>
        <SelectionTemplate
          {...args}
          aria-label="Team roster"
          columnPinning={{ name: 'left' }}
          scrollable={{ x: true, y: true, maxBodyHeight: 350 }}
        />
      </div>
    </Example>
  ),
}`,...k.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: (args) => <Grid {...args} columns={sampleColumns} rows={makeSampleRows()} />,
}`,...f.parameters?.docs?.source},description:{story:"Styled grid with design tokens applied (colors, spacing, borders, focus ring).",...f.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Y-axis scroll',
  render: (args) => (
    <Grid
      {...args}
      columns={[
        gridColumn({ key: 'name', header: () => 'Name', width: '65%' }),
        gridColumn({ key: 'status', header: () => 'Status', width: '35%' }),
      ]}
      rows={makeSampleRows(20)}
      scrollable={{ y: true, maxBodyHeight: 200 }}
    />
  ),
}`,...C.parameters?.docs?.source},description:{story:"Vertical scrolling with styled scrollbar and row hover effects.",...C.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
        <Grid {...args} columns={wideColumns} rows={rows} scrollable={{ x: true, y: true, maxBodyHeight: 300 }} />
      </div>
    );
  },
}`,...b.parameters?.docs?.source},description:{story:"Both axes scrollable with wide columns and synchronized header/body scroll.",...b.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Overlay scrollbars',
  render: (args) => (
    <Grid
      {...args}
      columns={sampleColumns}
      rows={makeSampleRows(30)}
      scrollable={{ x: true, y: true, maxBodyHeight: 250 }}
    />
  ),
}`,...v.parameters?.docs?.source},description:{story:"Overlay scrollbar styling with thin scrollbar and styled thumb.",...v.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'Large row count (1000)',
  render: (args) => <LargeRowCountTemplate {...args} />,
}`,...$.parameters?.docs?.source},description:{story:"Large row count demonstrating viability with design styling at scale.",...$.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Expandable rows',
  render: (args) => <ExpandableRowsTemplate {...args} />,
}`,...R.parameters?.docs?.source},description:{story:"Expandable rows. Press Enter from a parent row to toggle its children.",...R.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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

    return <Grid {...args} columns={columns} rows={rows} />;
  },
}`,...j.parameters?.docs?.source},description:{story:"Custom cell renderer showing styled numeric formatting.",...j.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Column pinning',
  render: (args) => <ColumnPinningTemplate {...args} />,
}`,...G.parameters?.docs?.source},description:{story:`Column pinning with interactive header controls.
Click \xb7/◀/▶ in any column header to cycle: unpin → pin left → pin right → unpin.
ID starts on the left and Actions on the right when both fit.
Pins take effect in request order. Waiting pins return when the viewport has room.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Row pinning',
  render: (args) => {
    const columns: GridLeafColumn[] = [
      gridColumn({ key: 'name', header: () => 'Name', width: 180 }),
      gridColumn({ key: 'region', header: () => 'Region', width: 130 }),
      gridColumn({ key: 'sales', header: () => 'Sales', width: 110, alignment: 'right' }),
      gridColumn({ key: 'status', header: () => 'Status', width: 100 }),
    ];

    const regions = ['North', 'South', 'East', 'West'];
    const statuses = ['Active', 'Inactive', 'Active', 'Active', 'Inactive'];

    const records = Array.from({ length: 18 }, (_, i) => ({
      name: \`Sales Rep $\{i + 1}\`,
      region: regions[i % regions.length],
      sales: (i + 1) * 4250,
      status: statuses[i % statuses.length],
    }));
    const topRep = records.reduce((best, rep) => (rep.sales > best.sales ? rep : best));
    const totalSales = records.reduce((total, rep) => total + rep.sales, 0);

    const dataRows: GridRowModel[] = records.map((rep, i) =>
      gridRow({
        key: \`row-$\{i}\`,
        cells: [
          gridCell({ columnKey: 'name', content: () => rep.name }),
          gridCell({ columnKey: 'region', content: () => rep.region }),
          gridCell({ columnKey: 'sales', content: () => \`$$\{rep.sales.toLocaleString()}\` }),
          gridCell({ columnKey: 'status', content: () => rep.status }),
        ],
      }),
    );

    const pinnedTopRow = gridRow({
      key: 'row-pinned-top',
      pinned: 'top',
      cells: [
        gridCell({ columnKey: 'name', content: () => <strong>⭐ Top Rep: {topRep.name}</strong> }),
        gridCell({ columnKey: 'region', content: () => topRep.region }),
        gridCell({ columnKey: 'sales', content: () => <strong>{\`$$\{topRep.sales.toLocaleString()}\`}</strong> }),
        gridCell({ columnKey: 'status', content: () => topRep.status }),
      ],
    });

    const pinnedBottomRow = gridRow({
      key: 'row-totals',
      pinned: 'bottom',
      cells: [
        gridCell({ columnKey: 'name', content: () => <strong>Total</strong> }),
        gridCell({ columnKey: 'region', content: () => '' }),
        gridCell({ columnKey: 'sales', content: () => <strong>{\`$$\{totalSales.toLocaleString()}\`}</strong> }),
        gridCell({ columnKey: 'status', content: () => '' }),
      ],
    });

    const rows = [pinnedTopRow, ...dataRows, pinnedBottomRow];

    return <Grid {...args} columns={columns} rows={rows} scrollable={{ x: true, y: true, maxBodyHeight: 280 }} />;
  },
}`,...K.parameters?.docs?.source},description:{story:"Row pinning — top summary row and bottom totals row stay fixed while the\nbody scrolls. Pinning is set directly on the row model via `row.pinned`.",...K.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Column sizing',
  render: (args) => <ColumnSizingTemplate {...args} />,
}`,...T.parameters?.docs?.source},description:{story:`Drag a header edge or click or tap a width slider below the grid to resize a column or group.
Left and Right move the focused edge by 10 pixels. Plain Home and End apply the 40–600 pixel
limits per column. Keyboard resizing keeps the focused edge visible.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Column order',
  render: (args) => <ColumnOrderTemplate {...args} />,
}`,...E.parameters?.docs?.source},description:{story:`Column order — click ← / → in any column header to move it left or right.
Keyboard moves keep the focused button visible. The preset button swaps between arrangements.`,...E.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Sorting state',
  render: (args) => <SortingStateTemplate {...args} />,
}`,...A.parameters?.docs?.source},description:{story:`The example sorts employees by the ordered keys. Only the primary header has aria-sort.
Secondary headers describe priority and direction. Clearing the sort restores source order.`,...A.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Grouping',
  render: (args) => <GroupedTemplate {...args} />,
}`,...z.parameters?.docs?.source},description:{story:`Grouping with per-group aggregation — shows how to build grouped rows externally
and pass them to Grid. Column headers show a group-by control (⊞); an active
group shows a clear button. The grid holds active grouping as passthrough state.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: { scrollable: { x: true, y: true, maxBodyHeight: 350 } },
  render: (args) => <SelectionTemplate {...args} />,
}`,...B.parameters?.docs?.source},description:{story:"Row selection — click a row to select it, Ctrl/Cmd+Click to toggle, Shift+Up or Shift+Down\nto extend selection, Ctrl/Cmd+A to select all enabled rows. The grid tracks `selectedRows`\nand fires `onSelectionChange` on user interactions.",...B.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: Default.render,
  globals: { theme: 'light' },
  decorators: [
    (Story: StoryFn) => (
      <div
        data-theme="light"
        style={{ padding: '1.5rem', background: 'var(--ui-color-background)', borderRadius: '0.5rem' }}
      >
        <Story />
      </div>
    ),
  ],
}`,...D.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: Default.render,
  globals: { theme: 'dark' },
  decorators: [
    (Story: StoryFn) => (
      <div
        data-theme="dark"
        style={{ padding: '1.5rem', background: 'var(--ui-color-background)', borderRadius: '0.5rem' }}
      >
        <Story />
      </div>
    ),
  ],
}`,...P.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: (args) => <GroupedHeadersTemplate {...args} />,
}`,...M.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Server page',
  render: (args) => (
    <Grid {...args} columns={sampleColumns} rows={makeSampleRows()} rowOffset={10} aria-rowcount={101} />
  ),
}`,...L.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Controlled filters, visibility and saved views',
  render: () => <SavedViewExample controls={styledGridControls} grid={Grid} />,
}`,...F.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Uncontrolled sorting, filters and visibility',
  render: () => <SavedViewExample controls={styledGridControls} controlled={false} grid={Grid} />,
}`,...H.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Row virtualization',
  render: () => <VirtualGridExample controls={styledGridControls} axis="rows" grid={Grid} />,
}`,...I.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Column virtualization',
  render: () => <VirtualGridExample controls={styledGridControls} axis="columns" grid={Grid} />,
}`,...O.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Row and column virtualization',
  render: () => <VirtualGridExample controls={styledGridControls} axis="both" grid={Grid} />,
}`,...V.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Row pinning controls and copies',
  render: () => <RowPinningExample controls={styledGridControls} grid={Grid} />,
}`,...N.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Loading, refresh and append',
  render: () => <LoadingExample controls={styledGridControls} grid={Grid} />,
}`,...W.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Sparse cells, disabled rows and focus',
  render: () => <SparseRowsExample controls={styledGridControls} grid={Grid} />,
}`,...U.parameters?.docs?.source}}},t.d(r,{},{ColumnOrderStory:E,ColumnPinningStory:G,ColumnSizingStory:T,CustomRenderers:j,DarkMode:P,Default:f,ExpandableRows:R,GroupedHeaders:M,GroupingStory:z,HorizontalSync:b,InteractiveRowPinning:N,LargeRowCount:$,LightMode:D,Loading:W,OverlayScrollbars:v,RowPinningStory:K,SavedView:F,Selection:B,ServerWindow:L,Showcase:k,SortingState:A,SparseRows:U,UncontrolledState:H,VerticalScroll:C,VirtualizedColumns:O,VirtualizedRows:I,VirtualizedRowsAndColumns:V,__namedExportsOrder:["Showcase","Default","VerticalScroll","HorizontalSync","OverlayScrollbars","LargeRowCount","ExpandableRows","CustomRenderers","ColumnPinningStory","RowPinningStory","ColumnSizingStory","ColumnOrderStory","SortingState","GroupingStory","Selection","LightMode","DarkMode","GroupedHeaders","ServerWindow","SavedView","UncontrolledState","VirtualizedRows","VirtualizedColumns","VirtualizedRowsAndColumns","InteractiveRowPinning","Loading","SparseRows"]})},"../ui-base/src/components/BaseTreeGrid/strategies/composeTreeGridStrategies.ts"(e,r,t){var o=t("../ui-base/src/utilities/mergeProps/index.ts");function composeTreeGridStrategies(...e){let r=e.find(e=>e.selectionTarget)?.selectionTarget,t=e.some(e=>"multiple"===e.rowSelectionMode)?"multiple":e.find(e=>"single"===e.rowSelectionMode)?.rowSelectionMode??"none";return{selectionTarget:r,rowSelectionMode:"cell"===r||"range"===r?"none":t,getTreeGridProps:r=>o.v(...e.map(e=>e.getTreeGridProps?.(r)??{})),getRowProps:r=>o.v(...e.map(e=>e.getRowProps?.(r)??{})),getCellProps:r=>o.v(...e.map(e=>e.getCellProps?.(r)??{})),getHeaderCellProps:r=>o.v(...e.map(e=>e.getHeaderCellProps?.(r)??{}))}}t.d(r,{},{e:composeTreeGridStrategies})},"../ui-base/src/components/BaseTreeGrid/strategies/keyboardStrategy.ts"(e,r,t){var o=t("../ui-base/src/internal/dom/resolveKeyboardCommand.ts"),n=t("../ui-base/src/components/BaseGrid/gridFactories.ts"),a=t("../ui-base/src/components/BaseGrid/internal/gridNavigation.ts"),s=t("../ui-base/src/components/BaseGrid/internal/gridKeyboardBindings.ts");function keyboardStrategy({wrapNavigation:e=!1,allowMultiRowSelection:r=!0}={}){let t=s.w(r);return{rowSelectionMode:r?"multiple":"single",getCellProps(s){let l={rowKey:s.flatRow.row.key,columnKey:s.column.key};return{onKeyDown(i){if(i.target!==i.currentTarget)return;let d="range"===s.getSelectionTarget();if(d&&"command"===o.L(i,o.m).kind){if(!s.treeGridRef.current?.isConnected)return;s.setSelectedCellRange(null)&&i.preventDefault();return}let c=o.L(i,t);if("command"!==c.kind)return;let{command:m}=c,u=r&&!d&&"cell"!==s.getSelectionTarget();if("selectAll"===m&&!u)return;if("Enter"===m||" "===m||"selectAll"===m){i.preventDefault();let e="Enter"===m?"activate":"toggleSelection";s.handleKeyboardAction("selectAll"===m?"selectAll":e,l,r);return}if("ArrowLeft"===m||"ArrowRight"===m){i.preventDefault(),s.handleHorizontalKey(m,l,{wrapNavigation:e,shiftKey:i.shiftKey});return}let{rowIndex:p,colIndex:g,flatRows:y,columns:h,navigationRows:w}=s,x=y.map(e=>e.row),S=x[p];if(!S||!h[g])return;let k=w.indexOf(p);if(k<0)return;let hasCell=(e,r)=>x[e]?.cells.some(e=>e.columnKey===h[r]?.key&&n.b(e)),{shiftKey:f}=i,C=u&&f&&("ArrowUp"===m||"ArrowDown"===m)?S.key:void 0,requestMove=e=>{if(!e)return!1;let{rowPosition:r,column:t}=e,o=w[r];return void 0!==o&&!!hasCell(o,t)&&(s.focusCell({row:o,col:t},({position:e,updateKeyboardSelection:r})=>{(s.setKeyboardIntent(e),d&&f&&m.startsWith("Arrow"))?s.extendCellRange({rowKey:S.key,columnKey:h[g].key},{rowKey:x[o].key,columnKey:h[t].key}):f&&(void 0===C||"cell"===s.getSelectionTarget()||"range"===s.getSelectionTarget())||r(C)}),!0)},boundaryColumn=(e,r)=>a.G(h.length,"start"===r?1:-1,r=>hasCell(e,r)),moveBoundary=(e,r,t)=>{requestMove(a.W(w,e,t,e=>boundaryColumn(e,r)))},moveVertical=(e,r)=>{let t=!f&&("ArrowUp"===m||"ArrowDown"===m);requestMove(a.o(w,e,r,g,hasCell,t?boundaryColumn:void 0))};switch(m){case"ArrowUp":i.preventDefault(),moveVertical(k-1,-1);break;case"ArrowDown":i.preventDefault(),moveVertical(k+1,1);break;case"Home":i.preventDefault(),moveBoundary(k,"start",1);break;case"End":i.preventDefault(),moveBoundary(k,"end",-1);break;case"firstRow":i.preventDefault(),moveVertical(0,1);break;case"lastRow":i.preventDefault(),moveVertical(w.length-1,-1);break;case"PageUp":case"PageDown":{i.preventDefault();let e="PageDown"===m?1:-1,r=a.r(s.bodyRef.current?.clientHeight);requestMove(a.z(w,k,r,e,r=>hasCell(r,g)?g:boundaryColumn(r,e>0?"start":"end")))}}}}}}}t.d(r,{},{L:keyboardStrategy})},"../ui-base/src/components/BaseTreeGrid/strategies/mouseStrategy.ts"(e,r,t){var o=t("../ui-base/src/internal/grid/pointerSelection.ts"),n=t("../ui-base/src/components/BaseGrid/internal/isGridCellEventOwner.ts");function mouseStrategy({hoverHighlight:e=!0}={}){return{rowSelectionMode:"multiple",getRowProps:()=>({"data-hover-highlight":e}),getCellProps:e=>({onClick(r){!(e.flatRow.row.disabled||o.S(r))&&!(e.rowIndex<0)&&n.A(r)&&o.G(r,e,e.colIndex,{rowKey:e.flatRow.row.key,columnKey:e.column.key})}})}}t.d(r,{},{r:mouseStrategy})}}]);
//# sourceMappingURL=components-Grid-stories-Grid-stories.806c4835.iframe.bundle.js.map