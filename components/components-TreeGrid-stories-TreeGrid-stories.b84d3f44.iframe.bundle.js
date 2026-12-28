"use strict";(globalThis.rspackChunkui_components||=[]).push([["dc"],{"./src/components/TreeGrid/stories/TreeGrid.stories.tsx"(e,r,n){n.r(r);var t=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=n("../ui-base/src/components/BaseGrid/gridFactories.ts"),a=n("../ui-theme/dist/variables-js/colors.js"),i=n("../ui-base/stories/support/GridViews.tsx"),l=n("../ui-base/stories/support/VirtualGridExample.tsx"),d=n("../ui-base/stories/support/GridRowExamples.tsx"),c=n("./stories/support/GridStoryControls.tsx"),m=n("./src/components/Button/Button.tsx"),u=n("./src/components/ToggleButton/ToggleButton.tsx"),p=n("./stories/support/Examples.tsx"),y=n("./stories/support/useColumnOrder.ts"),g=n("./stories/support/useColumnPinning.ts"),w=n("./stories/support/useColumnSizing.tsx"),h=n("../ui-base/src/components/BaseTreeGrid/strategies/selectionStrategies.ts"),f=n("./src/components/TreeGrid/TreeGrid.tsx"),x=n("../ui-base/src/components/BaseTreeGrid/BaseTreeGrid.tsx"),S=n("../ui-base/src/components/BaseTreeGrid/treeGridFactories.ts");let C=[{key:"name",header:()=>"Name",width:250},{key:"size",header:()=>"Size",width:100},{key:"modified",header:()=>"Modified",width:150}],G=C.map(e=>S.b(e)),b=[{key:"documents",icon:"📁",name:"Documents",modified:"2026-03-15",children:[{key:"report",icon:"📄",name:"Report.docx",sizeKB:2400,modified:"2026-03-14"},{key:"budget",icon:"📊",name:"Budget.xlsx",sizeKB:1100,modified:"2026-03-10"},{key:"presentations",icon:"📁",name:"Presentations",modified:"2026-03-12",children:[{key:"q1-review",icon:"📄",name:"Q1 Review.pptx",sizeKB:5200,modified:"2026-03-12"},{key:"q2-plan",icon:"📄",name:"Q2 Plan.pptx",sizeKB:3800,modified:"2026-03-11"}]}]},{key:"images",icon:"📁",name:"Images",modified:"2026-03-08",children:[{key:"photo-1",icon:"🖼️",name:"vacation.jpg",sizeKB:4500,modified:"2026-03-08"},{key:"photo-2",icon:"🖼️",name:"family.png",sizeKB:2100,modified:"2026-03-07"}]},{key:"readme",icon:"📄",name:"README.md",sizeKB:4,modified:"2026-03-20"},{key:"license",icon:"📄",name:"LICENSE",sizeKB:1,modified:"2026-01-01"}];function formatSize(e){return void 0===e?"—":e<1e3?`${e} KB`:`${e/1e3} MB`}function createFileTreeRows(e=[],r=b){let n=[...r];return e.length&&n.sort((r,n)=>{for(let{columnKey:t,direction:o}of e){let e=0;if("name"===t&&(e=r.name.localeCompare(n.name)),"modified"===t&&(e=r.modified.localeCompare(n.modified)),"size"===t&&(e=(r.sizeKB??0)-(n.sizeKB??0)),e)return"asc"===o?e:-e}return 0}),n.map(r=>S.B({key:r.key,data:{type:r.children?"folder":"file"},cells:[S.H({columnKey:"name",content:()=>`${r.icon} ${r.name}`}),S.H({columnKey:"size",content:()=>formatSize(r.sizeKB)}),S.H({columnKey:"modified",content:()=>r.modified})],children:r.children&&createFileTreeRows(e,r.children)}))}r.default={title:"Components/TreeGrid",component:f.T,tags:["autodocs"],parameters:{docs:{description:{component:"Supply prepared hierarchical rows and column definitions. Your application owns fetching, sorting, filtering, grouping and pagination. TreeGrid handles layout, expansion, selection, focus and accessible navigation. Each state can be controlled independently. See `packages/ui-base/docs/grid-views.md` for the ownership table. [Try a saved view](?path=/story/components-treegrid--saved-view)."}}},args:{scrollable:{x:!0},"aria-label":"File browser"}};let k={name:"Browse folders and select files",render:e=>(0,t.jsx)(p.R,{title:"Workspace files",children:(0,t.jsx)("div",{style:{width:"100%",maxWidth:420},children:(0,t.jsx)(SelectionTemplate,{...e,"aria-label":"Workspace files",columnPinning:{name:"left"},initialColumnSizing:{name:200},scrollable:{x:!0,y:!0,maxBodyHeight:350}})})})},v={render:e=>(0,t.jsx)(f.T,{...e,columns:G,rows:createFileTreeRows()})},K={name:"Default expanded",render:e=>(0,t.jsx)(f.T,{...e,columns:G,rows:createFileTreeRows(),defaultExpandedRows:new Set(["documents","images"])})},T={name:"Deep expansion",render:e=>(0,t.jsx)(f.T,{...e,columns:G,rows:createFileTreeRows(),defaultExpandedRows:new Set(["documents","images","presentations"])})},R={name:"Deep nesting",render:e=>{function nest(e,r){return[S.B({key:`level-${e}`,data:{},cells:[S.H({columnKey:"name",content:()=>`Level ${e}`}),S.H({columnKey:"size",content:()=>"—"}),S.H({columnKey:"modified",content:()=>"—"})],children:e<r?nest(e+1,r):void 0})]}let r=new Set;for(let e=1;e<=5;e+=1)r.add(`level-${e}`);return(0,t.jsx)(f.T,{...e,columns:G,rows:nest(1,5),defaultExpandedRows:r})}};function ControlledTemplate(e){let[r,n]=(0,o.useState)(()=>new Set(["documents"]));return(0,t.jsxs)("div",{children:[(0,t.jsxs)("div",{style:{marginBottom:12,display:"flex",gap:"0.5rem"},children:[(0,t.jsx)(m.$,{size:"sm",variant:"outline",onClick:()=>n(new Set(["documents","images","presentations"])),children:"Expand all"}),(0,t.jsx)(m.$,{size:"sm",variant:"outline",onClick:()=>n(new Set),children:"Collapse all"})]}),(0,t.jsx)(f.T,{...e,columns:G,rows:createFileTreeRows(),expandedRows:r,onToggleExpand:(e,r)=>{n(n=>{let t=new Set(n);return r?t.add(e):t.delete(e),t})}})]})}let H={name:"Controlled expansion",render:e=>(0,t.jsx)(ControlledTemplate,{...e})};function ActivationTemplate(e){let[r,n]=(0,o.useState)(null);return(0,t.jsxs)("div",{children:[(0,t.jsx)(f.T,{...e,columns:G,rows:createFileTreeRows(),defaultExpandedRows:new Set(["documents"]),onRowActivate:n}),(0,t.jsxs)("p",{style:{marginTop:12},children:["Last activated: ",(0,t.jsx)("strong",{children:r??"(none)"})]})]})}let z={name:"With activation callback",render:e=>(0,t.jsx)(ActivationTemplate,{...e})},j={name:"Flat rows (no hierarchy)",render:e=>{let r=[S.B({key:"file-1",data:{},cells:[S.H({columnKey:"name",content:()=>"README.md"}),S.H({columnKey:"size",content:()=>"4 KB"}),S.H({columnKey:"modified",content:()=>"2026-03-20"})]}),S.B({key:"file-2",data:{},cells:[S.H({columnKey:"name",content:()=>"package.json"}),S.H({columnKey:"size",content:()=>"2 KB"}),S.H({columnKey:"modified",content:()=>"2026-03-19"})]}),S.B({key:"file-3",data:{},cells:[S.H({columnKey:"name",content:()=>"tsconfig.json"}),S.H({columnKey:"size",content:()=>"1 KB"}),S.H({columnKey:"modified",content:()=>"2026-03-18"})]})];return(0,t.jsx)(f.T,{...e,columns:G,rows:r})}},B={name:"Y-axis scroll",render:e=>(0,t.jsx)(f.T,{...e,columns:[S.b({key:"name",header:()=>"Name",width:"65%"}),S.b({key:"size",header:()=>"Size",width:"35%"})],rows:createFileTreeRows(),defaultExpandedRows:new Set(["documents","images","presentations"]),scrollable:{y:!0,maxBodyHeight:180}})},E={name:"XY scroll + horizontal sync",render:e=>{let r=[S.b({key:"name",header:()=>"Name",width:250}),S.b({key:"size",header:()=>"Size",width:120}),S.b({key:"modified",header:()=>"Modified",width:160}),S.b({key:"type",header:()=>"Type",width:120}),S.b({key:"owner",header:()=>"Owner",width:150}),S.b({key:"permissions",header:()=>"Permissions",width:140})],n=[S.B({key:"src",data:{type:"folder"},cells:[S.H({columnKey:"name",content:()=>"📁 src"}),S.H({columnKey:"size",content:()=>"—"}),S.H({columnKey:"modified",content:()=>"2026-03-15"}),S.H({columnKey:"type",content:()=>"Directory"}),S.H({columnKey:"owner",content:()=>"admin"}),S.H({columnKey:"permissions",content:()=>"rwxr-xr-x"})],children:[S.B({key:"app-tsx",data:{type:"file"},cells:[S.H({columnKey:"name",content:()=>"📄 App.tsx"}),S.H({columnKey:"size",content:()=>"3.2 KB"}),S.H({columnKey:"modified",content:()=>"2026-03-14"}),S.H({columnKey:"type",content:()=>"TypeScript"}),S.H({columnKey:"owner",content:()=>"alice"}),S.H({columnKey:"permissions",content:()=>"rw-r--r--"})]}),S.B({key:"index-tsx",data:{type:"file"},cells:[S.H({columnKey:"name",content:()=>"📄 index.tsx"}),S.H({columnKey:"size",content:()=>"0.5 KB"}),S.H({columnKey:"modified",content:()=>"2026-03-10"}),S.H({columnKey:"type",content:()=>"TypeScript"}),S.H({columnKey:"owner",content:()=>"alice"}),S.H({columnKey:"permissions",content:()=>"rw-r--r--"})]})]}),S.B({key:"readme-wide",data:{type:"file"},cells:[S.H({columnKey:"name",content:()=>"📄 README.md"}),S.H({columnKey:"size",content:()=>"4 KB"}),S.H({columnKey:"modified",content:()=>"2026-03-20"}),S.H({columnKey:"type",content:()=>"Markdown"}),S.H({columnKey:"owner",content:()=>"admin"}),S.H({columnKey:"permissions",content:()=>"rw-r--r--"})]})];return(0,t.jsx)("div",{style:{maxWidth:500},children:(0,t.jsx)(f.T,{...e,columns:r,rows:n,defaultExpandedRows:new Set(["src"]),scrollable:{x:!0,y:!0,maxBodyHeight:250}})})}};function columnLabel(e,r){let n=e.header(r);return"string"==typeof n?n:e.key}function renderPinHeader(e,r,n,o,s){let a=n[e.key],i="·";"left"===a&&(i="◀"),"right"===a&&(i="▶");let l=columnLabel(e,r),d="right"===a?`Unpin ${l}`:`Pin ${l} to the ${"left"===a?"right":"left"}`;return(0,t.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:4,width:"100%"},children:[(0,t.jsx)("span",{style:{flex:1},children:l}),(0,t.jsx)(c.u,{label:d,onFocus:s,onClick:r=>o(e.key,r.currentTarget),children:i})]})}function ColumnPinningTemplate(e){let r=[{key:"name",header:()=>"Name",width:192},{key:"size",header:()=>"Size",width:100},{key:"modified",header:()=>"Modified",width:160},{key:"type",header:()=>"Type",width:120},{key:"owner",header:()=>"Owner",width:150},{key:"actions",header:()=>"Actions",width:120}],{gridRef:n,requested:o,active:a,waiting:i,togglePin:l,setRequested:d,onHeaderFocus:c}=g.d(r,{name:"left",actions:"right"}),m=r.map(S.b).map(e=>({...e,header:r=>renderPinHeader(e,r,o,l,c)})),u=[S.B({key:"docs",data:{},cells:[S.H({columnKey:"name",content:()=>"📁 Documents"}),S.H({columnKey:"size",content:()=>"—"}),S.H({columnKey:"modified",content:()=>"2026-03-15"}),S.H({columnKey:"type",content:()=>"Directory"}),S.H({columnKey:"owner",content:()=>"admin"}),s.d({columnKey:"actions",content:()=>"···"})],children:[S.B({key:"report-pin",data:{},cells:[S.H({columnKey:"name",content:()=>"📄 Report.docx"}),S.H({columnKey:"size",content:()=>"2.4 MB"}),S.H({columnKey:"modified",content:()=>"2026-03-14"}),S.H({columnKey:"type",content:()=>"Word"}),S.H({columnKey:"owner",content:()=>"alice"}),s.d({columnKey:"actions",content:()=>"···"})]}),S.B({key:"budget-pin",data:{},cells:[S.H({columnKey:"name",content:()=>"📊 Budget.xlsx"}),S.H({columnKey:"size",content:()=>"1.1 MB"}),S.H({columnKey:"modified",content:()=>"2026-03-10"}),S.H({columnKey:"type",content:()=>"Excel"}),S.H({columnKey:"owner",content:()=>"bob"}),s.d({columnKey:"actions",content:()=>"···"})]})]})];return(0,t.jsxs)("div",{style:{maxWidth:520},children:[(0,t.jsx)("p",{style:{fontSize:13,marginBottom:8},children:"Cycle a header button through left, right and unpinned. Extra pins wait for space."}),(0,t.jsx)("div",{role:"status",children:i.length>0&&`Pins waiting for space: ${i.join(", ")}`}),(0,t.jsx)(f.T,{...e,ref:n,columns:m,rows:u,defaultExpandedRows:new Set(["docs"]),columnPinning:a,onColumnPinningChange:d,scrollable:{x:!0,y:!0,maxBodyHeight:320}})]})}let D={name:"Column pinning",render:e=>(0,t.jsx)(ColumnPinningTemplate,{...e})},$={name:"Overlay scrollbars",render:e=>(0,t.jsx)(f.T,{...e,columns:G,rows:createFileTreeRows(),defaultExpandedRows:new Set(["documents","images","presentations"]),scrollable:{x:!0,y:!0,maxBodyHeight:180}})};function createManyRows(e){let r=[],n=Math.ceil(e/10);for(let t=0;t<n;t+=1){let n=[],o=Math.min(10,e-10*t);for(let e=0;e<o;e+=1){let r=10*t+e;n.push(S.B({key:`file-${r}`,data:{},cells:[S.H({columnKey:"name",content:()=>`📄 file-${r}.ts`}),S.H({columnKey:"size",content:()=>`${((r+1)*.3).toFixed(1)} KB`}),S.H({columnKey:"modified",content:()=>"2026-03-20"})]}))}r.push(S.B({key:`folder-${t}`,data:{},cells:[S.H({columnKey:"name",content:()=>`📁 folder-${t}`}),S.H({columnKey:"size",content:()=>"—"}),S.H({columnKey:"modified",content:()=>"2026-03-15"})],children:n}))}return r}function LargeRowCountTemplate(e){let r=(0,o.useMemo)(()=>createManyRows(1e3),[]),n=(0,o.useMemo)(()=>{let e=new Set;for(let r=0;r<100;r+=1)e.add(`folder-${r}`);return e},[]);return(0,t.jsx)(f.T,{...e,columns:G,rows:r,defaultExpandedRows:n,scrollable:{x:!0,y:!0,maxBodyHeight:400},"aria-rowcount":1101})}let A={name:"Large row count (1000)",render:e=>(0,t.jsx)(LargeRowCountTemplate,{...e})},M={name:"Custom cell renderers",render:e=>{let r=[S.b({key:"name",header:()=>"Name",width:180}),S.b({key:"salary",header:()=>"Salary",width:120,alignment:"right",cellRenderer:e=>`$${Number(e()).toLocaleString()}`}),S.b({key:"status",header:()=>"Status",width:100})],n=[S.B({key:"eng",data:{},cells:[S.H({columnKey:"name",content:()=>"📁 Engineering"}),S.H({columnKey:"salary",content:()=>""}),S.H({columnKey:"status",content:()=>""})],children:[S.B({key:"alice",data:{},cells:[S.H({columnKey:"name",content:()=>"Alice"}),S.H({columnKey:"salary",content:()=>95e3}),S.H({columnKey:"status",content:()=>"Active"})]}),S.B({key:"bob",data:{},cells:[S.H({columnKey:"name",content:()=>"Bob"}),S.H({columnKey:"salary",content:()=>72e3}),S.H({columnKey:"status",content:()=>"Inactive"})]})]})];return(0,t.jsx)(f.T,{...e,columns:r,rows:n,defaultExpandedRows:new Set(["eng"])})}};function ColumnSizingTemplate(e){let{sizing:r,setSizing:n,controls:o}=w.M(C,{label:"File details",keys:C.slice(1).map(({key:e})=>e)}),s=C.map(e=>S.b({...e,resizeLabel:`Resize ${e.header()}`})),a=S.c({key:"details",header:()=>"File details",resizeLabel:"Resize File details",columns:s.slice(1)});return(0,t.jsxs)("div",{children:[(0,t.jsx)(f.T,{...e,columns:[s[0],a],rows:createFileTreeRows(),defaultExpandedRows:new Set(["documents","images"]),scrollable:{x:!0},columnSizing:r,onColumnSizingChange:n}),o]})}let P={name:"Column sizing",render:e=>(0,t.jsx)(ColumnSizingTemplate,{...e})};function renderOrderHeader(e,r,n){let o=columnLabel(e,r),moveButton=r=>{let s=`Move ${o} ${r}`;return(0,t.jsx)(c.u,{label:s,onClick:t=>n(e.key,r,t),children:"left"===r?"←":"→"})};return(0,t.jsxs)("div",{dir:"ltr",style:{display:"flex",alignItems:"center",gap:2,width:"100%"},children:[moveButton("left"),(0,t.jsx)("span",{style:{flex:1,textAlign:"center"},children:o}),moveButton("right")]})}function ColumnOrderTemplate(e){let r=["name","size","modified"],n=["modified","name","size"],{gridRef:o,order:s,setOrder:a,moveColumn:i}=y.m(r),l="name"===s[0],d=C.map(e=>{let r=S.b({...e,width:Math.max(e.width,150)});return{...r,header:e=>renderOrderHeader(r,e,i)}});return(0,t.jsxs)("div",{children:[(0,t.jsxs)("div",{style:{marginBottom:8,display:"flex",gap:8,alignItems:"center"},children:[(0,t.jsxs)("span",{style:{fontSize:13},children:["Order: ",s.join(" → ")]}),(0,t.jsx)(m.$,{size:"sm",variant:"outline",onClick:()=>a(l?n:r),children:l?"Switch to alternate order":"Reset to default order"})]}),(0,t.jsx)(f.T,{...e,ref:o,columns:d,rows:createFileTreeRows(),defaultExpandedRows:new Set(["documents"]),columnOrder:s,onColumnOrderChange:a})]})}let F={name:"Column order",render:e=>(0,t.jsx)(ColumnOrderTemplate,{...e})};function renderSortHeader(e,r,n){let o=n.find(r=>r.columnKey===e.key),s="";return o&&(s="asc"===o.direction?" ↑":" ↓"),(0,t.jsxs)(m.$,{size:"sm",variant:"ghost","aria-label":`Sort by ${String(e.key)}${o?`, currently ${o.direction}ending`:""}`,children:[e.header(r),s&&(0,t.jsx)("span",{"aria-hidden":"true",style:{opacity:.7,fontSize:"0.85em"},children:s})]})}function SortingStateTemplate({initialSorting:e,...r}){let[n,s]=(0,o.useState)(e??[{columnKey:"name",direction:"asc"}]),a=(0,o.useMemo)(()=>({...x.X,getHeaderCellProps:({grid:e,column:r})=>"leaf"!==r.kind?{}:{onClick(n){if(n.defaultPrevented||n.nativeEvent.defaultPrevented)return;let t=r.key,o=e.sorting.find(e=>e.columnKey===t);o?"asc"===o.direction?e.setSorting([{columnKey:t,direction:"desc"}]):e.setSorting([]):e.setSorting([{columnKey:t,direction:"asc"}])}}}),[]),i=G.map(e=>({...e,header:r=>renderSortHeader(e,r,n)})),l=n.length?`Sorted by ${n.map(({columnKey:e,direction:r})=>`"${e}" ${r}ending`).join(", then ")}`:"No sort active";return(0,t.jsxs)("div",{children:[(0,t.jsxs)("p",{style:{marginBottom:8,fontSize:13},children:[l," — click a header to change"]}),(0,t.jsx)(f.T,{...r,columns:i,rows:createFileTreeRows(n),defaultExpandedRows:new Set(["documents"]),strategy:a,sorting:n,onSortingChange:s})]})}let L={name:"Sorting state",render:e=>(0,t.jsx)(SortingStateTemplate,{...e})},O=["department","role"];function renderGroupHeader(e,r){let n=O.find(r=>r===e.key),o=r.grid.grouping.includes(e.key),s=o?"Clear grouping":`Group by ${e.key}`;return(0,t.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:4,width:"100%"},children:[(0,t.jsx)("span",{style:{flex:1},children:e.header(r)}),void 0!==n&&(0,t.jsx)(c.u,{label:s,onClick:()=>r.grid.setGrouping(o?[]:[n]),children:o?"⊞ ×":"⊞"})]})}function GroupedTemplate({onGroupingChange:e,onToggleExpand:r,...n}){let s=(0,o.useMemo)(()=>[{id:1,name:"Alice Johnson",department:"Engineering",role:"Engineer",salary:95e3},{id:2,name:"Bob Smith",department:"Engineering",role:"Senior Engineer",salary:12e4},{id:3,name:"Eve Davis",department:"Engineering",role:"Engineer",salary:88e3},{id:4,name:"Carol Williams",department:"Design",role:"Designer",salary:85e3},{id:5,name:"Frank Wilson",department:"Design",role:"Senior Designer",salary:97e3},{id:6,name:"Dan Brown",department:"Marketing",role:"Manager",salary:92e3},{id:7,name:"Grace Lee",department:"Marketing",role:"Analyst",salary:76e3}],[]),a=(0,o.useCallback)(e=>new Set(e?s.map(r=>`group-${r[e]}`):[]),[s]),[i,l]=(0,o.useState)(()=>({groupBy:"department",expandedRows:a("department")})),{groupBy:d,expandedRows:c}=i;function changeGrouping(r){let n=O.find(e=>e===r[0])??null;l({groupBy:n,expandedRows:a(n)}),e?.(r)}function changeExpansion(e,n){l(r=>{let t=new Set(r.expandedRows);return n?t.add(e):t.delete(e),{...r,expandedRows:t}}),r?.(e,n)}let m=(0,o.useMemo)(()=>[S.b({key:"name",header:()=>"Name",width:200}),S.b({key:"department",header:()=>"Department",width:150}),S.b({key:"role",header:()=>"Role",width:160}),S.b({key:"salary",header:()=>"Salary",width:110})],[]),u=(0,o.useMemo)(()=>m.map(e=>({...e,header:r=>renderGroupHeader(e,r)})),[m]),p=(0,o.useMemo)(()=>{if(!d)return s.map(e=>S.B({key:`emp-${e.id}`,data:e,cells:[S.H({columnKey:"name",content:()=>e.name}),S.H({columnKey:"department",content:()=>e.department}),S.H({columnKey:"role",content:()=>e.role}),S.H({columnKey:"salary",content:()=>`$${e.salary.toLocaleString()}`})]}));let e=new Map;for(let r of s){let n=r[d],t=e.get(n);t?t.push(r):e.set(n,[r])}let r=[];for(let[n,o]of e){let e=o.reduce((e,r)=>e+r.salary,0),s=o.map(e=>S.B({key:`emp-${e.id}`,data:e,cells:[S.H({columnKey:"name",content:()=>e.name}),S.H({columnKey:"department",content:()=>e.department}),S.H({columnKey:"role",content:()=>e.role}),S.H({columnKey:"salary",content:()=>`$${e.salary.toLocaleString()}`})]}));r.push(S.B({key:`group-${n}`,data:{group:n},cells:[S.H({columnKey:"name",content:()=>(0,t.jsxs)("span",{style:{fontWeight:700,color:"inherit"},children:[n,(0,t.jsxs)("span",{style:{fontWeight:400,fontSize:"0.85em",marginLeft:6},children:["(",o.length,")"]})]})}),S.H({columnKey:"department",content:()=>"department"===d?(0,t.jsx)("strong",{style:{color:"inherit"},children:n}):""}),S.H({columnKey:"role",content:()=>"role"===d?(0,t.jsx)("strong",{style:{color:"inherit"},children:n}):""}),S.H({columnKey:"salary",content:()=>(0,t.jsx)("strong",{style:{color:"inherit"},children:`Σ $${e.toLocaleString()}`})})],children:s}))}return r},[d,s]),y=d?`Grouped by ${d}`:"No grouping — flat list";return(0,t.jsxs)("div",{children:[(0,t.jsxs)("p",{style:{marginBottom:8,fontSize:13},children:[y," — click ⊞ in a column header to group, ⊞× to clear"]}),(0,t.jsx)(f.T,{...n,columns:u,rows:p,grouping:d?[d]:[],onGroupingChange:changeGrouping,expandedRows:c,onToggleExpand:changeExpansion,scrollable:{x:!0,y:!0,maxBodyHeight:350}})]})}let W={name:"Grouping",render:e=>(0,t.jsx)(GroupedTemplate,{...e})};function SelectionTemplate(e){let[r,n]=(0,o.useState)(new Set);function handleSelectAll(){let e=new Set;function collectKeys(r){for(let n of r)e.add(n.key),n.children&&collectKeys(n.children)}collectKeys(createFileTreeRows()),n(e)}function handleClearAll(){n(new Set)}return(0,t.jsxs)("div",{children:[(0,t.jsxs)("div",{style:{marginBottom:12,display:"flex",flexWrap:"wrap",gap:"0.5rem"},children:[(0,t.jsx)(m.$,{size:"sm",variant:"outline",onClick:handleSelectAll,children:"Select all"}),(0,t.jsx)(m.$,{size:"sm",variant:"outline",onClick:handleClearAll,children:"Clear selection"}),(0,t.jsxs)("span",{style:{marginLeft:12,fontSize:13},children:["Selected: ",(0,t.jsx)("strong",{children:r.size})]})]}),(0,t.jsx)("p",{style:{marginBottom:12,fontSize:12,color:a.UQ},children:"Keyboard shortcuts: Up and Down highlight a row. Enter or a click selects it. Space or Ctrl/Cmd+Click toggles it. Shift+Up or Shift+Down extends the selection. Ctrl/Cmd+A selects all visible enabled rows. Use Left and Right to collapse or expand branches."}),(0,t.jsx)(f.T,{...e,columns:G,rows:createFileTreeRows(),defaultExpandedRows:new Set(["documents","images"]),strategy:h.O(),selectedRows:r,onSelectionChange:n}),r.size>0&&(0,t.jsxs)("div",{style:{marginTop:16,padding:8,background:a.IS,color:a._3,borderRadius:4},children:[(0,t.jsxs)("p",{style:{margin:"0 0 8px 0",fontSize:12,fontWeight:600},children:["Selected keys (",r.size,"):"]}),(0,t.jsx)("div",{style:{fontSize:12,fontFamily:"monospace",whiteSpace:"pre-wrap"},children:Array.from(r).sort((e,r)=>String(e).localeCompare(String(r))).map(e=>`  ${e}`).join(`
`)})]})]})}let N={render:e=>(0,t.jsx)(SelectionTemplate,{...e})},V={render:v.render,globals:{theme:"light"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]},I={render:v.render,globals:{theme:"dark"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]};function GroupedHeadersTemplate(e){let[r,n]=(0,o.useState)(!0),[s,a]=(0,o.useState)("default"),i="pinned"===s,l="split"===s,d=S.c({key:"details",header:()=>"File details",className:"treegrid-details",headerClassName:"treegrid-details-heading",columns:G.slice(1)});return(0,t.jsxs)("div",{children:[(0,t.jsx)("style",{children:`
        .treegrid-details-heading { font-weight: 600; }
        .treegrid-details[role="gridcell"] { font-variant-numeric: tabular-nums; }
      `}),(0,t.jsxs)("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap",marginBottom:12},children:[(0,t.jsx)(c.Q,{byRow:r,onChange:n}),(0,t.jsx)(u.f,{size:"sm",variant:"outline",pressed:i,onPressedChange:e=>a(e?"pinned":"default"),children:"Pin size left"}),(0,t.jsx)(u.f,{size:"sm",variant:"outline",pressed:l,onPressedChange:e=>a(e?"split":"default"),children:"Move name between size and modified"})]}),(0,t.jsx)(f.T,{...e,strategy:r?h.O():h._(),columns:[G[0],d],rows:createFileTreeRows(),defaultExpandedRows:new Set(["documents"]),columnPinning:i?{size:"left"}:{},columnOrder:l?["size","name","modified"]:[],scrollable:{x:!0,y:!1}})]})}let U={render:e=>(0,t.jsx)(GroupedHeadersTemplate,{...e})},_={name:"Server page",render:e=>(0,t.jsx)(f.T,{...e,columns:G,rows:createFileTreeRows(),rowOffset:20,"aria-rowcount":-1})},Y={name:"Controlled filters, visibility and saved views",render:()=>(0,t.jsx)(i.j,{controls:c.x,treeGrid:f.T})},Q={name:"Uncontrolled sorting, filters and visibility",render:()=>(0,t.jsx)(i.j,{controls:c.x,controlled:!1,treeGrid:f.T})},q={name:"Row virtualization",render:()=>(0,t.jsx)(l.G,{controls:c.x,axis:"rows",treeGrid:f.T})},X={name:"Column virtualization",render:()=>(0,t.jsx)(l.G,{controls:c.x,axis:"columns",treeGrid:f.T})},J={name:"Row and column virtualization",render:()=>(0,t.jsx)(l.G,{controls:c.x,axis:"both",treeGrid:f.T})},Z={name:"Row pinning controls and copies",render:()=>(0,t.jsx)(d._,{controls:c.x,treeGrid:f.T})},ee={name:"Loading, refresh and append",render:()=>(0,t.jsx)(d.x,{controls:c.x,treeGrid:f.T})},er={name:"Sparse cells, disabled rows and focus",render:()=>(0,t.jsx)(d.W,{controls:c.x,treeGrid:f.T})};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Browse folders and select files',
  render: (args) => (
    <Example title="Workspace files">
      <div style={{ width: '100%', maxWidth: 420 }}>
        <SelectionTemplate
          {...args}
          aria-label="Workspace files"
          columnPinning={{ name: 'left' }}
          initialColumnSizing={{ name: 200 }}
          scrollable={{ x: true, y: true, maxBodyHeight: 350 }}
        />
      </div>
    </Example>
  ),
}`,...k.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: (args) => <TreeGrid {...args} columns={fileColumns} rows={createFileTreeRows()} />,
}`,...v.parameters?.docs?.source},description:{story:"Styled treegrid with design-system tokens (colors, spacing, hover, focus ring).",...v.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Default expanded',
  render: (args) => (
    <TreeGrid
      {...args}
      columns={fileColumns}
      rows={createFileTreeRows()}
      defaultExpandedRows={new Set(['documents', 'images'])}
    />
  ),
}`,...K.parameters?.docs?.source},description:{story:"With some branches pre-expanded.",...K.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Deep expansion',
  render: (args) => (
    <TreeGrid
      {...args}
      columns={fileColumns}
      rows={createFileTreeRows()}
      defaultExpandedRows={new Set(['documents', 'images', 'presentations'])}
    />
  ),
}`,...T.parameters?.docs?.source},description:{story:"All hierarchy levels expanded so the deepest nodes are visible.",...T.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Deep nesting',
  render: (args) => {
    function nest(level: number, max: number): TreeGridRowModel[] {
      const row = treeGridRow<unknown>({
        key: \`level-$\{level}\`,
        data: {},
        cells: [
          treeGridCell({ columnKey: 'name', content: () => \`Level $\{level}\` }),
          treeGridCell({ columnKey: 'size', content: () => '—' }),
          treeGridCell({ columnKey: 'modified', content: () => '—' }),
        ],
        children: level < max ? nest(level + 1, max) : undefined,
      });
      return [row];
    }

    const expanded = new Set<string>();
    for (let i = 1; i <= 5; i += 1) {
      expanded.add(\`level-$\{i}\`);
    }

    return <TreeGrid {...args} columns={fileColumns} rows={nest(1, 5)} defaultExpandedRows={expanded} />;
  },
}`,...R.parameters?.docs?.source},description:{story:"Deep nesting (5 levels) to verify indentation scales.",...R.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Controlled expansion',
  render: (args) => <ControlledTemplate {...args} />,
}`,...H.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'With activation callback',
  render: (args) => <ActivationTemplate {...args} />,
}`,...z.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Flat rows (no hierarchy)',
  render: (args) => {
    const rows: TreeGridRowModel[] = [
      treeGridRow<unknown>({
        key: 'file-1',
        data: {},
        cells: [
          treeGridCell({ columnKey: 'name', content: () => 'README.md' }),
          treeGridCell({ columnKey: 'size', content: () => '4 KB' }),
          treeGridCell({ columnKey: 'modified', content: () => '2026-03-20' }),
        ],
      }),
      treeGridRow<unknown>({
        key: 'file-2',
        data: {},
        cells: [
          treeGridCell({ columnKey: 'name', content: () => 'package.json' }),
          treeGridCell({ columnKey: 'size', content: () => '2 KB' }),
          treeGridCell({ columnKey: 'modified', content: () => '2026-03-19' }),
        ],
      }),
      treeGridRow<unknown>({
        key: 'file-3',
        data: {},
        cells: [
          treeGridCell({ columnKey: 'name', content: () => 'tsconfig.json' }),
          treeGridCell({ columnKey: 'size', content: () => '1 KB' }),
          treeGridCell({ columnKey: 'modified', content: () => '2026-03-18' }),
        ],
      }),
    ];

    return <TreeGrid {...args} columns={fileColumns} rows={rows} />;
  },
}`,...j.parameters?.docs?.source},description:{story:"Flat rows (no hierarchy) — treegrid still renders correct ARIA semantics.",...j.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Y-axis scroll',
  render: (args) => (
    <TreeGrid
      {...args}
      columns={[
        treeGridColumn({ key: 'name', header: () => 'Name', width: '65%' }),
        treeGridColumn({ key: 'size', header: () => 'Size', width: '35%' }),
      ]}
      rows={createFileTreeRows()}
      defaultExpandedRows={new Set(['documents', 'images', 'presentations'])}
      scrollable={{ y: true, maxBodyHeight: 180 }}
    />
  ),
}`,...B.parameters?.docs?.source},description:{story:"Vertical scrolling with maxBodyHeight — body scrolls while header stays fixed.",...B.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'XY scroll + horizontal sync',
  render: (args) => {
    const wideColumns: TreeGridLeafColumn[] = [
      treeGridColumn({ key: 'name', header: () => 'Name', width: 250 }),
      treeGridColumn({ key: 'size', header: () => 'Size', width: 120 }),
      treeGridColumn({ key: 'modified', header: () => 'Modified', width: 160 }),
      treeGridColumn({ key: 'type', header: () => 'Type', width: 120 }),
      treeGridColumn({ key: 'owner', header: () => 'Owner', width: 150 }),
      treeGridColumn({ key: 'permissions', header: () => 'Permissions', width: 140 }),
    ];

    const wideRows: TreeGridRowModel[] = [
      treeGridRow<unknown>({
        key: 'src',
        data: { type: 'folder' },
        cells: [
          treeGridCell({ columnKey: 'name', content: () => '📁 src' }),
          treeGridCell({ columnKey: 'size', content: () => '—' }),
          treeGridCell({ columnKey: 'modified', content: () => '2026-03-15' }),
          treeGridCell({ columnKey: 'type', content: () => 'Directory' }),
          treeGridCell({ columnKey: 'owner', content: () => 'admin' }),
          treeGridCell({ columnKey: 'permissions', content: () => 'rwxr-xr-x' }),
        ],
        children: [
          treeGridRow<unknown>({
            key: 'app-tsx',
            data: { type: 'file' },
            cells: [
              treeGridCell({ columnKey: 'name', content: () => '📄 App.tsx' }),
              treeGridCell({ columnKey: 'size', content: () => '3.2 KB' }),
              treeGridCell({ columnKey: 'modified', content: () => '2026-03-14' }),
              treeGridCell({ columnKey: 'type', content: () => 'TypeScript' }),
              treeGridCell({ columnKey: 'owner', content: () => 'alice' }),
              treeGridCell({ columnKey: 'permissions', content: () => 'rw-r--r--' }),
            ],
          }),
          treeGridRow<unknown>({
            key: 'index-tsx',
            data: { type: 'file' },
            cells: [
              treeGridCell({ columnKey: 'name', content: () => '📄 index.tsx' }),
              treeGridCell({ columnKey: 'size', content: () => '0.5 KB' }),
              treeGridCell({ columnKey: 'modified', content: () => '2026-03-10' }),
              treeGridCell({ columnKey: 'type', content: () => 'TypeScript' }),
              treeGridCell({ columnKey: 'owner', content: () => 'alice' }),
              treeGridCell({ columnKey: 'permissions', content: () => 'rw-r--r--' }),
            ],
          }),
        ],
      }),
      treeGridRow<unknown>({
        key: 'readme-wide',
        data: { type: 'file' },
        cells: [
          treeGridCell({ columnKey: 'name', content: () => '📄 README.md' }),
          treeGridCell({ columnKey: 'size', content: () => '4 KB' }),
          treeGridCell({ columnKey: 'modified', content: () => '2026-03-20' }),
          treeGridCell({ columnKey: 'type', content: () => 'Markdown' }),
          treeGridCell({ columnKey: 'owner', content: () => 'admin' }),
          treeGridCell({ columnKey: 'permissions', content: () => 'rw-r--r--' }),
        ],
      }),
    ];

    return (
      <div style={{ maxWidth: 500 }}>
        <TreeGrid
          {...args}
          columns={wideColumns}
          rows={wideRows}
          defaultExpandedRows={new Set(['src'])}
          scrollable={{ x: true, y: true, maxBodyHeight: 250 }}
        />
      </div>
    );
  },
}`,...E.parameters?.docs?.source},description:{story:"Both axes scrollable with wide columns and synchronized header/body scroll.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'Column pinning',
  render: (args) => <ColumnPinningTemplate {...args} />,
}`,...D.parameters?.docs?.source},description:{story:`Column pinning with interactive header controls.
Name starts on the left and Actions on the right when both fit.
Pins take effect in request order. Waiting pins return when the viewport has room.`,...D.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'Overlay scrollbars',
  render: (args) => (
    <TreeGrid
      {...args}
      columns={fileColumns}
      rows={createFileTreeRows()}
      defaultExpandedRows={new Set(['documents', 'images', 'presentations'])}
      scrollable={{ x: true, y: true, maxBodyHeight: 180 }}
    />
  ),
}`,...$.parameters?.docs?.source},description:{story:"Overlay scrollbar styling with thin scrollbar and styled thumb.",...$.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Large row count (1000)',
  render: (args) => <LargeRowCountTemplate {...args} />,
}`,...A.parameters?.docs?.source},description:{story:"Large row count demonstrating viability with design styling at scale.",...A.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Custom cell renderers',
  render: (args) => {
    const columns: TreeGridLeafColumn[] = [
      treeGridColumn({ key: 'name', header: () => 'Name', width: 180 }),
      treeGridColumn({
        key: 'salary',
        header: () => 'Salary',
        width: 120,
        alignment: 'right',
        cellRenderer: (content) => \`$$\{Number(content()).toLocaleString()}\`,
      }),
      treeGridColumn({ key: 'status', header: () => 'Status', width: 100 }),
    ];

    const rows: TreeGridRowModel[] = [
      treeGridRow<unknown>({
        key: 'eng',
        data: {},
        cells: [
          treeGridCell({ columnKey: 'name', content: () => '📁 Engineering' }),
          treeGridCell({ columnKey: 'salary', content: () => '' }),
          treeGridCell({ columnKey: 'status', content: () => '' }),
        ],
        children: [
          treeGridRow<unknown>({
            key: 'alice',
            data: {},
            cells: [
              treeGridCell({ columnKey: 'name', content: () => 'Alice' }),
              treeGridCell({ columnKey: 'salary', content: () => 95000 }),
              treeGridCell({ columnKey: 'status', content: () => 'Active' }),
            ],
          }),
          treeGridRow<unknown>({
            key: 'bob',
            data: {},
            cells: [
              treeGridCell({ columnKey: 'name', content: () => 'Bob' }),
              treeGridCell({ columnKey: 'salary', content: () => 72000 }),
              treeGridCell({ columnKey: 'status', content: () => 'Inactive' }),
            ],
          }),
        ],
      }),
    ];

    return <TreeGrid {...args} columns={columns} rows={rows} defaultExpandedRows={new Set(['eng'])} />;
  },
}`,...M.parameters?.docs?.source},description:{story:"Custom cell renderer showing styled numeric formatting.",...M.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Column sizing',
  render: (args) => <ColumnSizingTemplate {...args} />,
}`,...P.parameters?.docs?.source},description:{story:`Drag a header edge or click or tap a width slider below the grid to resize a column or group.
Left and Right move the focused edge by 10 pixels. Plain Home and End apply the 40–600 pixel
limits per column. Keyboard resizing keeps the focused edge visible.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Column order',
  render: (args) => <ColumnOrderTemplate {...args} />,
}`,...F.parameters?.docs?.source},description:{story:`Column order — click ← / → in any column header to move it left or right.
Keyboard moves keep the focused button visible. The preset button swaps between arrangements.`,...F.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Sorting state',
  render: (args) => <SortingStateTemplate {...args} />,
}`,...L.parameters?.docs?.source},description:{story:`Header actions sort each set of siblings by name, numeric size (folders count as zero),
or ISO date. Clearing the sort restores source order at every level.`,...L.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Grouping',
  render: (args) => <GroupedTemplate {...args} />,
}`,...W.parameters?.docs?.source},description:{story:`Grouping with per-group aggregation — shows how to build grouped rows
externally and pass them to TreeGrid. Column headers show a group-by
control (⊞); an active group shows a clear button.`,...W.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: (args) => <SelectionTemplate {...args} />,
}`,...N.parameters?.docs?.source},description:{story:`Row selection with multi-select support — demonstrates the selection
handlers in context. Select buttons let you select/clear all rows, and
keyboard shortcuts work: Ctrl/Cmd+Click to toggle, Shift+Up or Shift+Down to extend,
Ctrl/Cmd+A to select all visible enabled rows. Selected keys are displayed below.`,...N.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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
}`,...V.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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
}`,...I.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: (args) => <GroupedHeadersTemplate {...args} />,
}`,...U.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Server page',
  render: (args) => (
    <TreeGrid {...args} columns={fileColumns} rows={createFileTreeRows()} rowOffset={20} aria-rowcount={-1} />
  ),
}`,..._.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Controlled filters, visibility and saved views',
  render: () => <SavedViewExample controls={styledGridControls} treeGrid={TreeGrid} />,
}`,...Y.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: 'Uncontrolled sorting, filters and visibility',
  render: () => <SavedViewExample controls={styledGridControls} controlled={false} treeGrid={TreeGrid} />,
}`,...Q.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Row virtualization',
  render: () => <VirtualGridExample controls={styledGridControls} axis="rows" treeGrid={TreeGrid} />,
}`,...q.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Column virtualization',
  render: () => <VirtualGridExample controls={styledGridControls} axis="columns" treeGrid={TreeGrid} />,
}`,...X.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Row and column virtualization',
  render: () => <VirtualGridExample controls={styledGridControls} axis="both" treeGrid={TreeGrid} />,
}`,...J.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Row pinning controls and copies',
  render: () => <RowPinningExample controls={styledGridControls} treeGrid={TreeGrid} />,
}`,...Z.parameters?.docs?.source}}},ee.parameters={...ee.parameters,docs:{...ee.parameters?.docs,source:{originalSource:`{
  name: 'Loading, refresh and append',
  render: () => <LoadingExample controls={styledGridControls} treeGrid={TreeGrid} />,
}`,...ee.parameters?.docs?.source}}},er.parameters={...er.parameters,docs:{...er.parameters?.docs,source:{originalSource:`{
  name: 'Sparse cells, disabled rows and focus',
  render: () => <SparseRowsExample controls={styledGridControls} treeGrid={TreeGrid} />,
}`,...er.parameters?.docs?.source}}},n.d(r,{},{ColumnOrderStory:F,ColumnPinningStory:D,ColumnSizingStory:P,ControlledExpansion:H,CustomRenderers:M,DarkMode:I,DeepExpansion:T,DeepNesting:R,Default:v,DefaultExpanded:K,FlatRows:j,GroupedHeaders:U,GroupingStory:W,HorizontalSync:E,InteractiveRowPinning:Z,LargeRowCount:A,LightMode:V,Loading:ee,OverlayScrollbars:$,SavedView:Y,Selection:N,ServerWindow:_,Showcase:k,SortingState:L,SparseRows:er,UncontrolledState:Q,VerticalScroll:B,VirtualizedColumns:X,VirtualizedRows:q,VirtualizedRowsAndColumns:J,WithActivation:z,__namedExportsOrder:["Showcase","Default","DefaultExpanded","DeepExpansion","DeepNesting","ControlledExpansion","WithActivation","FlatRows","VerticalScroll","HorizontalSync","ColumnPinningStory","OverlayScrollbars","LargeRowCount","CustomRenderers","ColumnSizingStory","ColumnOrderStory","SortingState","GroupingStory","Selection","LightMode","DarkMode","GroupedHeaders","ServerWindow","SavedView","UncontrolledState","VirtualizedRows","VirtualizedColumns","VirtualizedRowsAndColumns","InteractiveRowPinning","Loading","SparseRows"]})},"../ui-base/src/components/BaseGrid/strategies/composeGridStrategies.ts"(e,r,n){var t=n("../ui-base/src/utilities/mergeProps/index.ts");function composeGridStrategies(...e){let r=e.find(e=>e.selectionTarget)?.selectionTarget,n=e.some(e=>"multiple"===e.rowSelectionMode)?"multiple":e.find(e=>"single"===e.rowSelectionMode)?.rowSelectionMode??"none";return{selectionTarget:r,rowSelectionMode:"cell"===r||"range"===r?"none":n,getGridProps:r=>t.v(...e.map(e=>e.getGridProps?.(r)??{})),getRowProps:r=>t.v(...e.map(e=>e.getRowProps?.(r)??{})),getCellProps:r=>t.v(...e.map(e=>e.getCellProps?.(r)??{})),getHeaderCellProps:r=>t.v(...e.map(e=>e.getHeaderCellProps?.(r)??{}))}}n.d(r,{},{K:composeGridStrategies})},"../ui-base/src/components/BaseGrid/strategies/keyboardStrategy.ts"(e,r,n){var t=n("../ui-base/src/internal/dom/resolveKeyboardCommand.ts"),o=n("../ui-base/src/components/BaseGrid/gridFactories.ts"),s=n("../ui-base/src/components/BaseGrid/internal/gridNavigation.ts"),a=n("../ui-base/src/components/BaseGrid/internal/gridKeyboardBindings.ts"),i=n("../ui-base/src/internal/dom/composedTree.ts");function keyboardStrategy({wrapNavigation:e=!1,allowMultiRowSelection:r=!0}={}){let n=a.w(r);return{rowSelectionMode:r?"multiple":"single",getCellProps:a=>({onKeyDown(l){if(l.target!==l.currentTarget)return;let d="range"===a.getSelectionTarget();if(d&&"command"===t.L(l,t.m).kind){if(!a.gridRef.current?.isConnected)return;a.setSelectedCellRange(null)&&l.preventDefault();return}let c=t.L(l,n);if("command"!==c.kind)return;let{command:m}=c,u=r&&!d&&"cell"!==a.getSelectionTarget();if("selectAll"===m&&!u)return;if("Enter"===m||" "===m||"selectAll"===m){l.preventDefault();let e="Enter"===m?"activate":"toggleSelection";a.handleKeyboardAction("selectAll"===m?"selectAll":e,{rowKey:a.row.key,columnKey:a.column.key},r);return}let{rowIndex:p,colIndex:y,rows:g,columns:w,navigationRows:h}=a,f=g[p];if(!f||!w[y])return;let x=h.indexOf(p);if(x<0)return;let hasCell=(e,r)=>g[e]?.cells.some(e=>e.columnKey===w[r]?.key&&o.b(e)),{shiftKey:S}=l,C=u&&S&&("ArrowUp"===m||"ArrowDown"===m)?f.key:void 0,move=e=>{if(!e)return;let{rowPosition:r,column:n}=e,t=h[r];a.focusCell({row:t,col:n},({position:e,updateKeyboardSelection:r})=>{(a.setKeyboardIntent(e),d&&S&&m.startsWith("Arrow"))?a.extendCellRange({rowKey:f.key,columnKey:w[y].key},{rowKey:g[t].key,columnKey:w[n].key}):S&&(void 0===C||"cell"===a.getSelectionTarget()||"range"===a.getSelectionTarget())||r(C)})},boundaryColumn=(e,r)=>s.G(w.length,"start"===r?1:-1,r=>hasCell(e,r)),moveBoundary=(e,r,n)=>{move(s.W(h,e,n,e=>boundaryColumn(e,r)))},moveVertical=e=>{move(s.o(h,x+e,e,y,hasCell,S?void 0:boundaryColumn))},moveHorizontal=r=>{let n=a.gridRef.current;if(!n)return;let t=i.j(n)?.getComputedStyle(n).direction,o=r;"rtl"===t&&(o=1===r?-1:1);let l=s.G(w.length,o,e=>hasCell(p,e),y+o);void 0!==l?move({rowPosition:x,column:l}):e&&moveBoundary(x+r,o>0?"start":"end",r)};switch(m){case"ArrowUp":l.preventDefault(),moveVertical(-1);break;case"ArrowDown":l.preventDefault(),moveVertical(1);break;case"ArrowLeft":l.preventDefault(),moveHorizontal(-1);break;case"ArrowRight":l.preventDefault(),moveHorizontal(1);break;case"Home":l.preventDefault(),moveBoundary(x,"start",1);break;case"End":l.preventDefault(),moveBoundary(x,"end",-1);break;case"firstRow":l.preventDefault(),moveBoundary(0,"start",1);break;case"lastRow":l.preventDefault(),moveBoundary(h.length-1,"end",-1);break;case"PageUp":case"PageDown":{l.preventDefault();let e="PageDown"===m?1:-1,r=s.r(a.bodyRef.current?.clientHeight);move(s.z(h,x,r,e,r=>hasCell(r,y)?y:boundaryColumn(r,e>0?"start":"end")))}}}})}}n.d(r,{},{L:keyboardStrategy})},"../ui-base/src/components/BaseGrid/strategies/mouseStrategy.ts"(e,r,n){var t=n("../ui-base/src/internal/grid/pointerSelection.ts"),o=n("../ui-base/src/components/BaseGrid/internal/isGridCellEventOwner.ts");function mouseStrategy({hoverHighlight:e=!0}={}){return{rowSelectionMode:"multiple",getRowProps:()=>({"data-hover-highlight":e}),getCellProps:e=>({onClick(r){!(e.row.disabled||t.S(r))&&o.A(r)&&t.G(r,e,e.colIndex,{rowKey:e.row.key,columnKey:e.column.key})}})}}n.d(r,{},{r:mouseStrategy})},"../ui-base/src/components/BaseTreeGrid/treeGridFactories.ts"(e,r,n){var t=n("../ui-base/src/internal/grid/columns.ts");function treeGridRow(e){return{key:e.key,data:e.data,cells:e.cells,children:e.children,className:e.className,pinned:e.pinned,selected:e.selected,disabled:e.disabled}}function treeGridCell(e){return{columnKey:e.columnKey,content:e.content,className:e.className,cellRenderer:e.cellRenderer}}function treeGridColumn(e){return t.n(e)}function treeGridColumnGroup(e){return t.O(e)}n.d(r,{},{B:treeGridRow,H:treeGridCell,b:treeGridColumn,c:treeGridColumnGroup})}}]);
//# sourceMappingURL=components-TreeGrid-stories-TreeGrid-stories.b84d3f44.iframe.bundle.js.map