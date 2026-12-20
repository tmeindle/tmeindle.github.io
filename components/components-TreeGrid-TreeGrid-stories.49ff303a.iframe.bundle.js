"use strict";(globalThis.rspackChunkui_components||=[]).push([[3],{"./src/components/TreeGrid/TreeGrid.stories.tsx"(e,r,t){t.r(r),t.d(r,{ColumnOrderStory:()=>B,ColumnPinningStory:()=>R,ColumnSizingStory:()=>E,ControlledExpansion:()=>x,CustomRenderers:()=>z,CustomStrategy:()=>S,DarkMode:()=>L,DeepExpansion:()=>C,DeepNesting:()=>f,Default:()=>h,DefaultExpanded:()=>w,FlatRows:()=>k,GroupingStory:()=>A,HorizontalSync:()=>K,LargeRowCount:()=>j,LightMode:()=>F,OverlayScrollbars:()=>T,Selection:()=>D,Showcase:()=>g,SortingState:()=>$,VerticalScroll:()=>b,WithActivation:()=>G,__namedExportsOrder:()=>P,default:()=>y});var n=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),l=t("../ui-base/src/base/BaseGrid/gridFactories.ts"),i=t("../ui-theme/dist/variables-js/colors.js"),a=t("./.storybook/Examples.tsx"),s=t("./src/components/TreeGrid/TreeGrid.tsx"),d=t("../ui-base/src/base/BaseTreeGrid/BaseTreeGrid.tsx");function treeGridRow(e){return{key:e.key,data:e.data,cells:e.cells,children:e.children,className:e.className,pinned:e.pinned,selected:e.selected,disabled:e.disabled}}function treeGridCell(e){return{columnKey:e.columnKey,content:e.content,className:e.className,cellRenderer:e.cellRenderer}}function treeGridColumn(e){return{key:e.key,header:e.header,width:e.width,minWidth:e.minWidth,maxWidth:e.maxWidth,pinned:e.pinned,className:e.className,headerClassName:e.headerClassName,alignment:e.alignment,cellRenderer:e.cellRenderer,headerRenderer:e.headerRenderer}}var c=t("../ui-base/src/base/BaseTreeGrid/composeTreeGridStrategies.ts"),m=t("../ui-base/src/base/BaseTreeGrid/keyboardStrategy.ts");let u=[treeGridColumn({key:"name",header:()=>"Name",width:250}),treeGridColumn({key:"size",header:()=>"Size",width:100}),treeGridColumn({key:"modified",header:()=>"Modified",width:150})],p=[{key:"documents",icon:"📁",name:"Documents",modified:"2026-03-15",children:[{key:"report",icon:"📄",name:"Report.docx",sizeKB:2400,modified:"2026-03-14"},{key:"budget",icon:"📊",name:"Budget.xlsx",sizeKB:1100,modified:"2026-03-10"},{key:"presentations",icon:"📁",name:"Presentations",modified:"2026-03-12",children:[{key:"q1-review",icon:"📄",name:"Q1 Review.pptx",sizeKB:5200,modified:"2026-03-12"},{key:"q2-plan",icon:"📄",name:"Q2 Plan.pptx",sizeKB:3800,modified:"2026-03-11"}]}]},{key:"images",icon:"📁",name:"Images",modified:"2026-03-08",children:[{key:"photo-1",icon:"🖼️",name:"vacation.jpg",sizeKB:4500,modified:"2026-03-08"},{key:"photo-2",icon:"🖼️",name:"family.png",sizeKB:2100,modified:"2026-03-07"}]},{key:"readme",icon:"📄",name:"README.md",sizeKB:4,modified:"2026-03-20"},{key:"license",icon:"📄",name:"LICENSE",sizeKB:1,modified:"2026-01-01"}];function formatSize(e){return void 0===e?"—":e<1e3?`${e} KB`:`${e/1e3} MB`}function createFileTreeRows(e=[],r=p){let t=[...r];return e.length&&t.sort((r,t)=>{for(let{columnKey:n,direction:o}of e){let e=0;if("name"===n&&(e=r.name.localeCompare(t.name)),"modified"===n&&(e=r.modified.localeCompare(t.modified)),"size"===n&&(e=(r.sizeKB??0)-(t.sizeKB??0)),e)return"asc"===o?e:-e}return 0}),t.map(r=>treeGridRow({key:r.key,data:{type:r.children?"folder":"file"},cells:[treeGridCell({columnKey:"name",content:()=>`${r.icon} ${r.name}`}),treeGridCell({columnKey:"size",content:()=>formatSize(r.sizeKB)}),treeGridCell({columnKey:"modified",content:()=>r.modified})],children:r.children&&createFileTreeRows(e,r.children)}))}var y={title:"Components/TreeGrid",component:s.T,tags:["autodocs"],args:{"aria-label":"File browser"}};let g={name:"Browse folders and select files",render:e=>(0,n.jsx)(a.R,{title:"Workspace files",children:(0,n.jsx)("div",{style:{width:"100%",maxWidth:420},children:(0,n.jsx)(SelectionTemplate,{...e,"aria-label":"Workspace files",columnPinning:{name:"left"},initialColumnSizing:{name:200},scrollable:{x:!0,y:!0,maxBodyHeight:350}})})})},h={render:e=>(0,n.jsx)(s.T,{...e,columns:u,rows:createFileTreeRows()})},w={name:"Default expanded",render:e=>(0,n.jsx)(s.T,{...e,columns:u,rows:createFileTreeRows(),defaultExpandedRows:new Set(["documents","images"])})},C={name:"Deep expansion",render:e=>(0,n.jsx)(s.T,{...e,columns:u,rows:createFileTreeRows(),defaultExpandedRows:new Set(["documents","images","presentations"])})},f={name:"Deep nesting",render:e=>{function nest(e,r){return[treeGridRow({key:`level-${e}`,data:{},cells:[treeGridCell({columnKey:"name",content:()=>`Level ${e}`}),treeGridCell({columnKey:"size",content:()=>"—"}),treeGridCell({columnKey:"modified",content:()=>"—"})],children:e<r?nest(e+1,r):void 0})]}let r=new Set;for(let e=1;e<=5;e+=1)r.add(`level-${e}`);return(0,n.jsx)(s.T,{...e,columns:u,rows:nest(1,5),defaultExpandedRows:r})}};function ControlledTemplate(e){let[r,t]=(0,o.useState)(()=>new Set(["documents"]));return(0,n.jsxs)("div",{children:[(0,n.jsxs)("div",{style:{marginBottom:12,display:"flex",gap:"0.5rem"},children:[(0,n.jsx)("button",{type:"button",onClick:()=>t(new Set(["documents","images","presentations"])),children:"Expand all"}),(0,n.jsx)("button",{type:"button",onClick:()=>t(new Set),children:"Collapse all"})]}),(0,n.jsx)(s.T,{...e,columns:u,rows:createFileTreeRows(),expandedRows:r,onToggleExpand:(e,r)=>{t(t=>{let n=new Set(t);return r?n.add(e):n.delete(e),n})}})]})}let x={name:"Controlled expansion",render:e=>(0,n.jsx)(ControlledTemplate,{...e})};function ActivationTemplate(e){let[r,t]=(0,o.useState)(null);return(0,n.jsxs)("div",{children:[(0,n.jsx)(s.T,{...e,columns:u,rows:createFileTreeRows(),defaultExpandedRows:new Set(["documents"]),onRowActivate:t}),(0,n.jsxs)("p",{style:{marginTop:12},children:["Last activated: ",(0,n.jsx)("strong",{children:r??"(none)"})]})]})}let G={name:"With activation callback",render:e=>(0,n.jsx)(ActivationTemplate,{...e})},S={name:"Custom strategy (keyboard only)",render:e=>{let r=c.e(m.L({wrapNavigation:!0}));return(0,n.jsx)(s.T,{...e,columns:u,rows:createFileTreeRows(),defaultExpandedRows:new Set(["documents"]),strategy:r})}},k={name:"Flat rows (no hierarchy)",render:e=>{let r=[treeGridRow({key:"file-1",data:{},cells:[treeGridCell({columnKey:"name",content:()=>"README.md"}),treeGridCell({columnKey:"size",content:()=>"4 KB"}),treeGridCell({columnKey:"modified",content:()=>"2026-03-20"})]}),treeGridRow({key:"file-2",data:{},cells:[treeGridCell({columnKey:"name",content:()=>"package.json"}),treeGridCell({columnKey:"size",content:()=>"2 KB"}),treeGridCell({columnKey:"modified",content:()=>"2026-03-19"})]}),treeGridRow({key:"file-3",data:{},cells:[treeGridCell({columnKey:"name",content:()=>"tsconfig.json"}),treeGridCell({columnKey:"size",content:()=>"1 KB"}),treeGridCell({columnKey:"modified",content:()=>"2026-03-18"})]})];return(0,n.jsx)(s.T,{...e,columns:u,rows:r})}},b={name:"Y-axis scroll",render:e=>(0,n.jsx)(s.T,{...e,columns:u,rows:createFileTreeRows(),defaultExpandedRows:new Set(["documents","images","presentations"]),scrollable:{y:!0,maxBodyHeight:180}})},K={name:"XY scroll + horizontal sync",render:e=>{let r=[treeGridColumn({key:"name",header:()=>"Name",width:250}),treeGridColumn({key:"size",header:()=>"Size",width:120}),treeGridColumn({key:"modified",header:()=>"Modified",width:160}),treeGridColumn({key:"type",header:()=>"Type",width:120}),treeGridColumn({key:"owner",header:()=>"Owner",width:150}),treeGridColumn({key:"permissions",header:()=>"Permissions",width:140})],t=[treeGridRow({key:"src",data:{type:"folder"},cells:[treeGridCell({columnKey:"name",content:()=>"📁 src"}),treeGridCell({columnKey:"size",content:()=>"—"}),treeGridCell({columnKey:"modified",content:()=>"2026-03-15"}),treeGridCell({columnKey:"type",content:()=>"Directory"}),treeGridCell({columnKey:"owner",content:()=>"admin"}),treeGridCell({columnKey:"permissions",content:()=>"rwxr-xr-x"})],children:[treeGridRow({key:"app-tsx",data:{type:"file"},cells:[treeGridCell({columnKey:"name",content:()=>"📄 App.tsx"}),treeGridCell({columnKey:"size",content:()=>"3.2 KB"}),treeGridCell({columnKey:"modified",content:()=>"2026-03-14"}),treeGridCell({columnKey:"type",content:()=>"TypeScript"}),treeGridCell({columnKey:"owner",content:()=>"alice"}),treeGridCell({columnKey:"permissions",content:()=>"rw-r--r--"})]}),treeGridRow({key:"index-tsx",data:{type:"file"},cells:[treeGridCell({columnKey:"name",content:()=>"📄 index.tsx"}),treeGridCell({columnKey:"size",content:()=>"0.5 KB"}),treeGridCell({columnKey:"modified",content:()=>"2026-03-10"}),treeGridCell({columnKey:"type",content:()=>"TypeScript"}),treeGridCell({columnKey:"owner",content:()=>"alice"}),treeGridCell({columnKey:"permissions",content:()=>"rw-r--r--"})]})]}),treeGridRow({key:"readme-wide",data:{type:"file"},cells:[treeGridCell({columnKey:"name",content:()=>"📄 README.md"}),treeGridCell({columnKey:"size",content:()=>"4 KB"}),treeGridCell({columnKey:"modified",content:()=>"2026-03-20"}),treeGridCell({columnKey:"type",content:()=>"Markdown"}),treeGridCell({columnKey:"owner",content:()=>"admin"}),treeGridCell({columnKey:"permissions",content:()=>"rw-r--r--"})]})];return(0,n.jsx)("div",{style:{maxWidth:500},children:(0,n.jsx)(s.T,{...e,columns:r,rows:t,defaultExpandedRows:new Set(["src"]),scrollable:{x:!0,y:!0,maxBodyHeight:250}})})}},v={cursor:"pointer",fontSize:11,lineHeight:1,padding:"2px 4px",borderRadius:3,border:"1px solid transparent",color:"inherit",backgroundColor:"transparent",fontFamily:"inherit"};function columnLabel(e){let r=e.header();return"string"==typeof r?r:e.key}function renderPinHeader(e,r,t){let o=r[e.key],l="·";"left"===o&&(l="◀"),"right"===o&&(l="▶");let i=columnLabel(e),a="right"===o?`Unpin ${i}`:`Pin ${i} to the ${"left"===o?"right":"left"}`;return(0,n.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:4,width:"100%"},children:[(0,n.jsx)("span",{style:{flex:1},children:i}),(0,n.jsx)("button",{type:"button",onClick:()=>t(e.key),"aria-label":a,title:a,style:v,children:(0,n.jsx)("span",{"aria-hidden":"true",children:l})})]})}function ColumnPinningTemplate(e){let r=[treeGridColumn({key:"name",header:()=>"Name",width:"12rem"}),treeGridColumn({key:"size",header:()=>"Size",width:"100px"}),treeGridColumn({key:"modified",header:()=>"Modified",width:160}),treeGridColumn({key:"type",header:()=>"Type",width:120}),treeGridColumn({key:"owner",header:()=>"Owner",width:150}),treeGridColumn({key:"actions",header:()=>"Actions",width:90})],[t,i]=(0,o.useState)({name:"left",actions:"right"});function togglePin(e){i(r=>{let t=r[e];if(!t)return{...r,[e]:"left"};if("left"===t)return{...r,[e]:"right"};let n={...r};return delete n[e],n})}let a=r.map(e=>({...e,headerRenderer:e=>renderPinHeader(e,t,togglePin)})),d=[treeGridRow({key:"docs",data:{},cells:[treeGridCell({columnKey:"name",content:()=>"📁 Documents"}),treeGridCell({columnKey:"size",content:()=>"—"}),treeGridCell({columnKey:"modified",content:()=>"2026-03-15"}),treeGridCell({columnKey:"type",content:()=>"Directory"}),treeGridCell({columnKey:"owner",content:()=>"admin"}),l.d({columnKey:"actions",content:()=>"···"})],children:[treeGridRow({key:"report-pin",data:{},cells:[treeGridCell({columnKey:"name",content:()=>"📄 Report.docx"}),treeGridCell({columnKey:"size",content:()=>"2.4 MB"}),treeGridCell({columnKey:"modified",content:()=>"2026-03-14"}),treeGridCell({columnKey:"type",content:()=>"Word"}),treeGridCell({columnKey:"owner",content:()=>"alice"}),l.d({columnKey:"actions",content:()=>"···"})]}),treeGridRow({key:"budget-pin",data:{},cells:[treeGridCell({columnKey:"name",content:()=>"📊 Budget.xlsx"}),treeGridCell({columnKey:"size",content:()=>"1.1 MB"}),treeGridCell({columnKey:"modified",content:()=>"2026-03-10"}),treeGridCell({columnKey:"type",content:()=>"Excel"}),treeGridCell({columnKey:"owner",content:()=>"bob"}),l.d({columnKey:"actions",content:()=>"···"})]})]})];return(0,n.jsxs)("div",{style:{maxWidth:520},children:[(0,n.jsx)("p",{style:{fontSize:13,marginBottom:8},children:"Click ·/◀/▶ in any column header to cycle: unpin → pin left → pin right"}),(0,n.jsx)(s.T,{...e,columns:a,rows:d,defaultExpandedRows:new Set(["docs"]),columnPinning:t,onColumnPinningChange:i,scrollable:{x:!0,y:!0,maxBodyHeight:320}})]})}let R={name:"Column pinning",render:e=>(0,n.jsx)(ColumnPinningTemplate,{...e})},T={name:"Overlay scrollbars",render:e=>(0,n.jsx)(s.T,{...e,columns:u,rows:createFileTreeRows(),defaultExpandedRows:new Set(["documents","images","presentations"]),scrollable:{y:!0,maxBodyHeight:180}})};function createManyRows(e){let r=[],t=Math.ceil(e/10);for(let n=0;n<t;n+=1){let t=[],o=Math.min(10,e-10*n);for(let e=0;e<o;e+=1){let r=10*n+e;t.push(treeGridRow({key:`file-${r}`,data:{},cells:[treeGridCell({columnKey:"name",content:()=>`📄 file-${r}.ts`}),treeGridCell({columnKey:"size",content:()=>`${((r+1)*.3).toFixed(1)} KB`}),treeGridCell({columnKey:"modified",content:()=>"2026-03-20"})]}))}r.push(treeGridRow({key:`folder-${n}`,data:{},cells:[treeGridCell({columnKey:"name",content:()=>`📁 folder-${n}`}),treeGridCell({columnKey:"size",content:()=>"—"}),treeGridCell({columnKey:"modified",content:()=>"2026-03-15"})],children:t}))}return r}function LargeRowCountTemplate(e){let r=(0,o.useMemo)(()=>createManyRows(1e3),[]),t=(0,o.useMemo)(()=>{let e=new Set;for(let r=0;r<100;r+=1)e.add(`folder-${r}`);return e},[]);return(0,n.jsx)(s.T,{...e,columns:u,rows:r,defaultExpandedRows:t,scrollable:{y:!0,maxBodyHeight:400},"aria-rowcount":1101})}let j={name:"Large row count (1000)",render:e=>(0,n.jsx)(LargeRowCountTemplate,{...e})},z={name:"Custom cell renderers",render:e=>{let r=[treeGridColumn({key:"name",header:()=>"Name",width:180}),treeGridColumn({key:"salary",header:()=>"Salary",width:120,alignment:"right",cellRenderer:e=>`$${Number(e()).toLocaleString()}`}),treeGridColumn({key:"status",header:()=>"Status",width:100})],t=[treeGridRow({key:"eng",data:{},cells:[treeGridCell({columnKey:"name",content:()=>"📁 Engineering"}),treeGridCell({columnKey:"salary",content:()=>""}),treeGridCell({columnKey:"status",content:()=>""})],children:[treeGridRow({key:"alice",data:{},cells:[treeGridCell({columnKey:"name",content:()=>"Alice"}),treeGridCell({columnKey:"salary",content:()=>95e3}),treeGridCell({columnKey:"status",content:()=>"Active"})]}),treeGridRow({key:"bob",data:{},cells:[treeGridCell({columnKey:"name",content:()=>"Bob"}),treeGridCell({columnKey:"salary",content:()=>72e3}),treeGridCell({columnKey:"status",content:()=>"Inactive"})]})]})];return(0,n.jsx)(s.T,{...e,columns:r,rows:t,defaultExpandedRows:new Set(["eng"])})}};function renderSizingHeader(e,r,t){return(0,n.jsxs)("div",{style:{display:"flex",flexDirection:"column",width:"100%"},children:[(0,n.jsx)("span",{children:e.header()}),(0,n.jsx)("input",{type:"range",min:40,max:600,step:10,value:r,"aria-label":`Resize ${e.key}`,"aria-valuetext":`${r} pixels`,onChange:r=>t(e.key,r.currentTarget.valueAsNumber),style:{width:"100%",margin:0}})]})}function ColumnSizingTemplate(e){let[r,t]=(0,o.useState)({name:250,size:100,modified:150}),l=(0,o.useCallback)((e,r)=>{t(t=>({...t,[e]:r}))},[]),i=u.map(e=>({...e,headerRenderer:e=>renderSizingHeader(e,Number(r[e.key]),l)})),a=Object.entries(r).map(([e,r])=>`${e}: ${r}px`).join(" · ");return(0,n.jsxs)("div",{children:[(0,n.jsx)("p",{style:{marginBottom:8,fontSize:13,fontFamily:"monospace"},children:a}),(0,n.jsx)(s.T,{...e,columns:i,rows:createFileTreeRows(),defaultExpandedRows:new Set(["documents","images"]),columnSizing:r,onColumnSizingChange:t})]})}let E={name:"Column sizing",render:e=>(0,n.jsx)(ColumnSizingTemplate,{...e})};function renderOrderHeader(e,r){let t=columnLabel(e),moveButton=o=>{let l=`Move ${t} ${o}`;return(0,n.jsx)("button",{type:"button",onClick:()=>r(e.key,o),"aria-label":l,title:l,style:v,children:(0,n.jsx)("span",{"aria-hidden":"true",children:"left"===o?"←":"→"})})};return(0,n.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:2,width:"100%"},children:[moveButton("left"),(0,n.jsx)("span",{style:{flex:1,textAlign:"center"},children:t}),moveButton("right")]})}function ColumnOrderTemplate(e){let r=["name","size","modified"],t=["modified","name","size"],[l,i]=(0,o.useState)(r),a="name"===l[0];function moveColumn(e,r){i(t=>{let n=t.indexOf(e);if("left"===r&&n<=0||"right"===r&&(n<0||n>=t.length-1))return t;let o=[...t],l="left"===r?n-1:n+1;return[o[n],o[l]]=[o[l],o[n]],o})}let d=u.map(e=>({...e,headerRenderer:e=>renderOrderHeader(e,moveColumn)}));return(0,n.jsxs)("div",{children:[(0,n.jsxs)("div",{style:{marginBottom:8,display:"flex",gap:8,alignItems:"center"},children:[(0,n.jsxs)("span",{style:{fontSize:13},children:["Order: ",l.join(" → ")]}),(0,n.jsx)("button",{type:"button",onClick:()=>i(a?t:r),style:{fontSize:13},children:a?"Switch to alternate order":"Reset to default order"})]}),(0,n.jsx)(s.T,{...e,columns:d,rows:createFileTreeRows(),defaultExpandedRows:new Set(["documents"]),columnOrder:l,onColumnOrderChange:i})]})}let B={name:"Column order",render:e=>(0,n.jsx)(ColumnOrderTemplate,{...e})};function renderSortHeader(e,r){let t=r.find(r=>r.columnKey===e.key),o="";return t&&(o="asc"===t.direction?" ↑":" ↓"),(0,n.jsxs)("button",{type:"button","aria-label":`Sort by ${String(e.key)}${t?`, currently ${t.direction}ending`:""}`,style:{background:"none",border:"none",cursor:"pointer",padding:0,font:"inherit",fontWeight:"inherit",color:"inherit",display:"flex",alignItems:"center",gap:4},children:[e.header(),o&&(0,n.jsx)("span",{"aria-hidden":"true",style:{opacity:.7,fontSize:"0.85em"},children:o})]})}function SortingStateTemplate({initialSorting:e,...r}){let[t,l]=(0,o.useState)(e??[{columnKey:"name",direction:"asc"}]),i=(0,o.useMemo)(()=>({...d.X,getHeaderCellProps:(e,r)=>({onClick(){let t=e.columns[r].key,n=e.sorting.find(e=>e.columnKey===t);n?"asc"===n.direction?e.setSorting([{columnKey:t,direction:"desc"}]):e.setSorting([]):e.setSorting([{columnKey:t,direction:"asc"}])}})}),[]),a=u.map(e=>({...e,headerRenderer:e=>renderSortHeader(e,t)})),c=t.length?`Sorted by ${t.map(({columnKey:e,direction:r})=>`"${e}" ${r}ending`).join(", then ")}`:"No sort active";return(0,n.jsxs)("div",{children:[(0,n.jsxs)("p",{style:{marginBottom:8,fontSize:13},children:[c," — click a header to change"]}),(0,n.jsx)(s.T,{...r,columns:a,rows:createFileTreeRows(t),defaultExpandedRows:new Set(["documents"]),strategy:i,initialSorting:t,onSortingChange:l})]})}let $={name:"Sorting state",render:e=>(0,n.jsx)(SortingStateTemplate,{...e})},M=["department","role"];function renderGroupHeader(e,r,t){let o=M.find(r=>r===e.key),l=r===o,i=l?"Clear grouping":`Group by ${e.key}`;return(0,n.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:4,width:"100%"},children:[(0,n.jsx)("span",{style:{flex:1},children:e.header()}),void 0!==o&&(0,n.jsx)("button",{type:"button",onClick:()=>t(l?null:o),"aria-label":i,title:i,style:v,children:l?"⊞ ×":"⊞"})]})}function GroupedTemplate({onGroupingChange:e,onToggleExpand:r,...t}){let l=(0,o.useMemo)(()=>[{id:1,name:"Alice Johnson",department:"Engineering",role:"Engineer",salary:95e3},{id:2,name:"Bob Smith",department:"Engineering",role:"Senior Engineer",salary:12e4},{id:3,name:"Eve Davis",department:"Engineering",role:"Engineer",salary:88e3},{id:4,name:"Carol Williams",department:"Design",role:"Designer",salary:85e3},{id:5,name:"Frank Wilson",department:"Design",role:"Senior Designer",salary:97e3},{id:6,name:"Dan Brown",department:"Marketing",role:"Manager",salary:92e3},{id:7,name:"Grace Lee",department:"Marketing",role:"Analyst",salary:76e3}],[]),i=(0,o.useCallback)(e=>new Set(e?l.map(r=>`group-${r[e]}`):[]),[l]),[a,d]=(0,o.useState)(()=>({groupBy:"department",expandedRows:i("department")})),{groupBy:c,expandedRows:m}=a,u=(0,o.useCallback)(r=>{d({groupBy:r,expandedRows:i(r)}),e?.(r?[r]:[])},[i,e]);function changeExpansion(e,t){d(r=>{let n=new Set(r.expandedRows);return t?n.add(e):n.delete(e),{...r,expandedRows:n}}),r?.(e,t)}let p=(0,o.useMemo)(()=>[treeGridColumn({key:"name",header:()=>"Name",width:200}),treeGridColumn({key:"department",header:()=>"Department",width:150}),treeGridColumn({key:"role",header:()=>"Role",width:160}),treeGridColumn({key:"salary",header:()=>"Salary",width:110})],[]),y=(0,o.useMemo)(()=>p.map(e=>({...e,headerRenderer:e=>renderGroupHeader(e,c,u)})),[c,p,u]),g=(0,o.useMemo)(()=>{if(!c)return l.map(e=>treeGridRow({key:`emp-${e.id}`,data:e,cells:[treeGridCell({columnKey:"name",content:()=>e.name}),treeGridCell({columnKey:"department",content:()=>e.department}),treeGridCell({columnKey:"role",content:()=>e.role}),treeGridCell({columnKey:"salary",content:()=>`$${e.salary.toLocaleString()}`})]}));let e=new Map;for(let r of l){let t=r[c],n=e.get(t);n?n.push(r):e.set(t,[r])}let r=[];for(let[t,o]of e){let e=o.reduce((e,r)=>e+r.salary,0),l=o.map(e=>treeGridRow({key:`emp-${e.id}`,data:e,cells:[treeGridCell({columnKey:"name",content:()=>e.name}),treeGridCell({columnKey:"department",content:()=>e.department}),treeGridCell({columnKey:"role",content:()=>e.role}),treeGridCell({columnKey:"salary",content:()=>`$${e.salary.toLocaleString()}`})]}));r.push(treeGridRow({key:`group-${t}`,data:{group:t},cells:[treeGridCell({columnKey:"name",content:()=>(0,n.jsxs)("span",{style:{fontWeight:700,color:"inherit"},children:[t,(0,n.jsxs)("span",{style:{fontWeight:400,fontSize:"0.85em",marginLeft:6},children:["(",o.length,")"]})]})}),treeGridCell({columnKey:"department",content:()=>"department"===c?(0,n.jsx)("strong",{style:{color:"inherit"},children:t}):""}),treeGridCell({columnKey:"role",content:()=>"role"===c?(0,n.jsx)("strong",{style:{color:"inherit"},children:t}):""}),treeGridCell({columnKey:"salary",content:()=>(0,n.jsx)("strong",{style:{color:"inherit"},children:`Σ $${e.toLocaleString()}`})})],children:l}))}return r},[c,l]),h=c?`Grouped by ${c}`:"No grouping — flat list";return(0,n.jsxs)("div",{children:[(0,n.jsxs)("p",{style:{marginBottom:8,fontSize:13},children:[h," — click ⊞ in a column header to group, ⊞× to clear"]}),(0,n.jsx)(s.T,{...t,columns:y,rows:g,expandedRows:m,onToggleExpand:changeExpansion,scrollable:{y:!0,maxBodyHeight:350}})]})}let A={name:"Grouping",render:e=>(0,n.jsx)(GroupedTemplate,{...e})};function SelectionTemplate(e){let[r,t]=(0,o.useState)(new Set);function handleSelectAll(){let e=new Set;function collectKeys(r){for(let t of r)e.add(t.key),t.children&&collectKeys(t.children)}collectKeys(createFileTreeRows()),t(e)}function handleClearAll(){t(new Set)}return(0,n.jsxs)("div",{children:[(0,n.jsxs)("div",{style:{marginBottom:12,display:"flex",flexWrap:"wrap",gap:"0.5rem"},children:[(0,n.jsx)("button",{type:"button",onClick:handleSelectAll,children:"Select all"}),(0,n.jsx)("button",{type:"button",onClick:handleClearAll,children:"Clear selection"}),(0,n.jsxs)("span",{style:{marginLeft:12,fontSize:13},children:["Selected: ",(0,n.jsx)("strong",{children:r.size})]})]}),(0,n.jsx)("p",{style:{marginBottom:12,fontSize:12,color:i.UQ},children:"Keyboard shortcuts: click to select one row • Ctrl+Click to toggle • Shift+Arrow to extend • Ctrl+A to select all"}),(0,n.jsx)(s.T,{...e,columns:u,rows:createFileTreeRows(),defaultExpandedRows:new Set(["documents","images"]),selectedRows:r,onSelectionChange:t}),r.size>0&&(0,n.jsxs)("div",{style:{marginTop:16,padding:8,background:i.IS,color:i._3,borderRadius:4},children:[(0,n.jsxs)("p",{style:{margin:"0 0 8px 0",fontSize:12,fontWeight:600},children:["Selected keys (",r.size,"):"]}),(0,n.jsx)("div",{style:{fontSize:12,fontFamily:"monospace",whiteSpace:"pre-wrap"},children:Array.from(r).sort((e,r)=>String(e).localeCompare(String(r))).map(e=>`  ${e}`).join(`
`)})]})]})}let D={render:e=>(0,n.jsx)(SelectionTemplate,{...e})},F={render:h.render,globals:{theme:"light"},decorators:[e=>(0,n.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,n.jsx)(e,{})})]},L={render:h.render,globals:{theme:"dark"},decorators:[e=>(0,n.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,n.jsx)(e,{})})]},P=["Showcase","Default","DefaultExpanded","DeepExpansion","DeepNesting","ControlledExpansion","WithActivation","CustomStrategy","FlatRows","VerticalScroll","HorizontalSync","ColumnPinningStory","OverlayScrollbars","LargeRowCount","CustomRenderers","ColumnSizingStory","ColumnOrderStory","SortingState","GroupingStory","Selection","LightMode","DarkMode"];g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Browse folders and select files',
  render: args => <Example title="Workspace files">\r
      <div style={{
      width: '100%',
      maxWidth: 420
    }}>\r
        <SelectionTemplate {...args} aria-label="Workspace files" columnPinning={{
        name: 'left'
      }} initialColumnSizing={{
        name: 200
      }} scrollable={{
        x: true,
        y: true,
        maxBodyHeight: 350
      }} />\r
      </div>\r
    </Example>
}`,...g.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: args => <TreeGrid {...args} columns={fileColumns} rows={createFileTreeRows()} />
}`,...h.parameters?.docs?.source},description:{story:"Styled treegrid with design-system tokens (colors, spacing, hover, focus ring).",...h.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Default expanded',
  render: args => <TreeGrid {...args} columns={fileColumns} rows={createFileTreeRows()} defaultExpandedRows={new Set(['documents', 'images'])} />
}`,...w.parameters?.docs?.source},description:{story:"With some branches pre-expanded.",...w.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Deep expansion',
  render: args => <TreeGrid {...args} columns={fileColumns} rows={createFileTreeRows()} defaultExpandedRows={new Set(['documents', 'images', 'presentations'])} />
}`,...C.parameters?.docs?.source},description:{story:"All hierarchy levels expanded so the deepest nodes are visible.",...C.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Deep nesting',
  render: args => {
    function nest(level: number, max: number): TreeGridRowModel[] {
      const row = treeGridRow<unknown>({
        key: \`level-$\{level}\`,
        data: {},
        cells: [treeGridCell({
          columnKey: 'name',
          content: () => \`Level $\{level}\`
        }), treeGridCell({
          columnKey: 'size',
          content: () => '—'
        }), treeGridCell({
          columnKey: 'modified',
          content: () => '—'
        })],
        children: level < max ? nest(level + 1, max) : undefined
      });
      return [row];
    }
    const expanded = new Set<string>();
    for (let i = 1; i <= 5; i += 1) {
      expanded.add(\`level-$\{i}\`);
    }
    return <TreeGrid {...args} columns={fileColumns} rows={nest(1, 5)} defaultExpandedRows={expanded} />;
  }
}`,...f.parameters?.docs?.source},description:{story:"Deep nesting (5 levels) to verify indentation scales.",...f.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Controlled expansion',
  render: args => <ControlledTemplate {...args} />
}`,...x.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'With activation callback',
  render: args => <ActivationTemplate {...args} />
}`,...G.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Custom strategy (keyboard only)',
  render: args => {
    const strategy = composeTreeGridStrategies(keyboardStrategy({
      wrapNavigation: true
    }));
    return <TreeGrid {...args} columns={fileColumns} rows={createFileTreeRows()} defaultExpandedRows={new Set(['documents'])} strategy={strategy} />;
  }
}`,...S.parameters?.docs?.source},description:{story:`Custom strategy: keyboard-only navigation with no click-to-expand.\r
Default CSS row hover styling still applies.`,...S.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Flat rows (no hierarchy)',
  render: args => {
    const rows: TreeGridRowModel[] = [treeGridRow<unknown>({
      key: 'file-1',
      data: {},
      cells: [treeGridCell({
        columnKey: 'name',
        content: () => 'README.md'
      }), treeGridCell({
        columnKey: 'size',
        content: () => '4 KB'
      }), treeGridCell({
        columnKey: 'modified',
        content: () => '2026-03-20'
      })]
    }), treeGridRow<unknown>({
      key: 'file-2',
      data: {},
      cells: [treeGridCell({
        columnKey: 'name',
        content: () => 'package.json'
      }), treeGridCell({
        columnKey: 'size',
        content: () => '2 KB'
      }), treeGridCell({
        columnKey: 'modified',
        content: () => '2026-03-19'
      })]
    }), treeGridRow<unknown>({
      key: 'file-3',
      data: {},
      cells: [treeGridCell({
        columnKey: 'name',
        content: () => 'tsconfig.json'
      }), treeGridCell({
        columnKey: 'size',
        content: () => '1 KB'
      }), treeGridCell({
        columnKey: 'modified',
        content: () => '2026-03-18'
      })]
    })];
    return <TreeGrid {...args} columns={fileColumns} rows={rows} />;
  }
}`,...k.parameters?.docs?.source},description:{story:"Flat rows (no hierarchy) — treegrid still renders correct ARIA semantics.",...k.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Y-axis scroll',
  render: args => <TreeGrid {...args} columns={fileColumns} rows={createFileTreeRows()} defaultExpandedRows={new Set(['documents', 'images', 'presentations'])} scrollable={{
    y: true,
    maxBodyHeight: 180
  }} />
}`,...b.parameters?.docs?.source},description:{story:"Vertical scrolling with maxBodyHeight — body scrolls while header stays fixed.",...b.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'XY scroll + horizontal sync',
  render: args => {
    const wideColumns: TreeGridColumnModel[] = [treeGridColumn({
      key: 'name',
      header: () => 'Name',
      width: 250
    }), treeGridColumn({
      key: 'size',
      header: () => 'Size',
      width: 120
    }), treeGridColumn({
      key: 'modified',
      header: () => 'Modified',
      width: 160
    }), treeGridColumn({
      key: 'type',
      header: () => 'Type',
      width: 120
    }), treeGridColumn({
      key: 'owner',
      header: () => 'Owner',
      width: 150
    }), treeGridColumn({
      key: 'permissions',
      header: () => 'Permissions',
      width: 140
    })];
    const wideRows: TreeGridRowModel[] = [treeGridRow<unknown>({
      key: 'src',
      data: {
        type: 'folder'
      },
      cells: [treeGridCell({
        columnKey: 'name',
        content: () => '📁 src'
      }), treeGridCell({
        columnKey: 'size',
        content: () => '—'
      }), treeGridCell({
        columnKey: 'modified',
        content: () => '2026-03-15'
      }), treeGridCell({
        columnKey: 'type',
        content: () => 'Directory'
      }), treeGridCell({
        columnKey: 'owner',
        content: () => 'admin'
      }), treeGridCell({
        columnKey: 'permissions',
        content: () => 'rwxr-xr-x'
      })],
      children: [treeGridRow<unknown>({
        key: 'app-tsx',
        data: {
          type: 'file'
        },
        cells: [treeGridCell({
          columnKey: 'name',
          content: () => '📄 App.tsx'
        }), treeGridCell({
          columnKey: 'size',
          content: () => '3.2 KB'
        }), treeGridCell({
          columnKey: 'modified',
          content: () => '2026-03-14'
        }), treeGridCell({
          columnKey: 'type',
          content: () => 'TypeScript'
        }), treeGridCell({
          columnKey: 'owner',
          content: () => 'alice'
        }), treeGridCell({
          columnKey: 'permissions',
          content: () => 'rw-r--r--'
        })]
      }), treeGridRow<unknown>({
        key: 'index-tsx',
        data: {
          type: 'file'
        },
        cells: [treeGridCell({
          columnKey: 'name',
          content: () => '📄 index.tsx'
        }), treeGridCell({
          columnKey: 'size',
          content: () => '0.5 KB'
        }), treeGridCell({
          columnKey: 'modified',
          content: () => '2026-03-10'
        }), treeGridCell({
          columnKey: 'type',
          content: () => 'TypeScript'
        }), treeGridCell({
          columnKey: 'owner',
          content: () => 'alice'
        }), treeGridCell({
          columnKey: 'permissions',
          content: () => 'rw-r--r--'
        })]
      })]
    }), treeGridRow<unknown>({
      key: 'readme-wide',
      data: {
        type: 'file'
      },
      cells: [treeGridCell({
        columnKey: 'name',
        content: () => '📄 README.md'
      }), treeGridCell({
        columnKey: 'size',
        content: () => '4 KB'
      }), treeGridCell({
        columnKey: 'modified',
        content: () => '2026-03-20'
      }), treeGridCell({
        columnKey: 'type',
        content: () => 'Markdown'
      }), treeGridCell({
        columnKey: 'owner',
        content: () => 'admin'
      }), treeGridCell({
        columnKey: 'permissions',
        content: () => 'rw-r--r--'
      })]
    })];
    return <div style={{
      maxWidth: 500
    }}>\r
        <TreeGrid {...args} columns={wideColumns} rows={wideRows} defaultExpandedRows={new Set(['src'])} scrollable={{
        x: true,
        y: true,
        maxBodyHeight: 250
      }} />\r
      </div>;
  }
}`,...K.parameters?.docs?.source},description:{story:"Both axes scrollable with wide columns and synchronized header/body scroll.",...K.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Column pinning',
  render: args => <ColumnPinningTemplate {...args} />
}`,...R.parameters?.docs?.source},description:{story:`Column pinning with interactive header controls.\r
Name is pinned left and Actions is pinned right initially.`,...R.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Overlay scrollbars',
  render: args => <TreeGrid {...args} columns={fileColumns} rows={createFileTreeRows()} defaultExpandedRows={new Set(['documents', 'images', 'presentations'])} scrollable={{
    y: true,
    maxBodyHeight: 180
  }} />
}`,...T.parameters?.docs?.source},description:{story:"Overlay scrollbar styling with thin scrollbar and styled thumb.",...T.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Large row count (1000)',
  render: args => <LargeRowCountTemplate {...args} />
}`,...j.parameters?.docs?.source},description:{story:"Large row count demonstrating viability with design styling at scale.",...j.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Custom cell renderers',
  render: args => {
    const columns: TreeGridColumnModel[] = [treeGridColumn({
      key: 'name',
      header: () => 'Name',
      width: 180
    }), treeGridColumn({
      key: 'salary',
      header: () => 'Salary',
      width: 120,
      alignment: 'right',
      cellRenderer: content => \`$$\{Number(content()).toLocaleString()}\`
    }), treeGridColumn({
      key: 'status',
      header: () => 'Status',
      width: 100
    })];
    const rows: TreeGridRowModel[] = [treeGridRow<unknown>({
      key: 'eng',
      data: {},
      cells: [treeGridCell({
        columnKey: 'name',
        content: () => '📁 Engineering'
      }), treeGridCell({
        columnKey: 'salary',
        content: () => ''
      }), treeGridCell({
        columnKey: 'status',
        content: () => ''
      })],
      children: [treeGridRow<unknown>({
        key: 'alice',
        data: {},
        cells: [treeGridCell({
          columnKey: 'name',
          content: () => 'Alice'
        }), treeGridCell({
          columnKey: 'salary',
          content: () => 95000
        }), treeGridCell({
          columnKey: 'status',
          content: () => 'Active'
        })]
      }), treeGridRow<unknown>({
        key: 'bob',
        data: {},
        cells: [treeGridCell({
          columnKey: 'name',
          content: () => 'Bob'
        }), treeGridCell({
          columnKey: 'salary',
          content: () => 72000
        }), treeGridCell({
          columnKey: 'status',
          content: () => 'Inactive'
        })]
      })]
    })];
    return <TreeGrid {...args} columns={columns} rows={rows} defaultExpandedRows={new Set(['eng'])} />;
  }
}`,...z.parameters?.docs?.source},description:{story:"Custom cell renderer showing styled numeric formatting.",...z.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Column sizing',
  render: args => <ColumnSizingTemplate {...args} />
}`,...E.parameters?.docs?.source},description:{story:`Column sizing — native header sliders adjust widths from 40 to 600 pixels\r
in 10-pixel steps with pointer or keyboard input. Current widths are shown above the grid.`,...E.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Column order',
  render: args => <ColumnOrderTemplate {...args} />
}`,...B.parameters?.docs?.source},description:{story:`Column order — click ← / → in any column header to move it left or right.\r
The preset buttons above the grid also swap between two arrangements.`,...B.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'Sorting state',
  render: args => <SortingStateTemplate {...args} />
}`,...$.parameters?.docs?.source},description:{story:`Header actions sort each set of siblings by name, numeric size (folders count as zero),\r
or ISO date. Clearing the sort restores source order at every level.`,...$.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Grouping',
  render: args => <GroupedTemplate {...args} />
}`,...A.parameters?.docs?.source},description:{story:`Grouping with per-group aggregation — shows how to build grouped rows\r
externally and pass them to TreeGrid. Column headers show a group-by\r
control (⊞); an active group shows a clear button.`,...A.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: args => <SelectionTemplate {...args} />
}`,...D.parameters?.docs?.source},description:{story:`Row selection with multi-select support — demonstrates the selection\r
handlers in context. Select buttons let you select/clear all rows, and\r
keyboard shortcuts work: Ctrl+Click to toggle, Shift+Arrow to extend,\r
Ctrl+A to select all. Selected keys are displayed below.`,...D.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
}`,...F.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
}`,...L.parameters?.docs?.source}}}},"../ui-base/src/hooks/bindDocumentPointerListeners.ts"(e,r,t){var n=t("../ui-base/src/utilities/composedTree.ts");function bindDocumentPointerListeners(e,r,t=!1){for(let[o,l]of r)n.L(e,"addEventListener",[o,l,t]);let o=!0;return()=>{if(o)for(let[l,i]of(o=!1,r))n.L(e,"removeEventListener",[l,i,t])}}t.d(r,{},{V:bindDocumentPointerListeners})},"../ui-base/src/hooks/useControlledValue/useControlledValue.ts"(e,r,t){var n=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=t("../ui-base/src/hooks/useCommittedRef.ts");function useControlledValue(e){let{value:r,defaultValue:t}=e,l=(0,n.useRef)(void 0!==r);(0,n.useLayoutEffect)(function warnOnControlledToUncontrolledTransition(){l.current=void 0!==r});let i=o.R(e),[a,s]=(0,n.useState)(()=>t),d=(0,n.useRef)(t);return{value:void 0!==r?r:a,onChange:(0,n.useCallback)(e=>{let r="function"==typeof e?e(void 0!==i.current.value?i.current.value:d.current):e;void 0===i.current.value&&(d.current=r,s(()=>r)),i.current.isDisabled||i.current.onChange?.(r)},[i]),reset:(0,n.useCallback)(e=>{let r=i.current;if(void 0!==r.value)return r.value;let t=e?e(d.current,r.defaultValue):r.defaultValue;return d.current=t,s(()=>t),t},[i])}}t.d(r,{},{j:useControlledValue})},"../ui-base/src/utilities/isComposingKeyboardEvent.ts"(e,r,t){function isComposingKeyboardEvent(e){let r="nativeEvent"in e?e.nativeEvent:e;return r.isComposing||229===r.keyCode}t.d(r,{},{f:isComposingKeyboardEvent})},"../ui-base/src/utilities/mergeProps/index.ts"(e,r,t){function mergeProps(...e){let r={};for(let t of e)for(let e of Object.keys(t)){let n=Object.hasOwn(r,e)?r[e]:void 0,o=t[e];"function"==typeof n&&"function"==typeof o&&e.startsWith("on")&&e.length>2&&e[2]===e[2].toUpperCase()&&e[2]!==e[2].toLowerCase()?Object.defineProperty(r,e,{value:(...e)=>{n(...e),o(...e)},writable:!0,enumerable:!0,configurable:!0}):void 0!==o&&Object.defineProperty(r,e,{value:o,writable:!0,enumerable:!0,configurable:!0})}return r}t.d(r,{},{v:mergeProps})},"../ui-base/src/utilities/resolveKeyboardCommand.ts"(e,r,t){var n=t("../ui-base/src/utilities/isComposingKeyboardEvent.ts");function keyboardBindings(e,r){return e.map(e=>({key:e,modifiers:r,command:e}))}function plainAndShiftBindings(e){return[...keyboardBindings(e),...keyboardBindings(e,["Shift"])]}let o=plainAndShiftBindings(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"]),l=plainAndShiftBindings(["Enter"," "]),i=keyboardBindings(["Escape"]);function matchKeyboardCommand(e,r){let t="nativeEvent"in e?e.nativeEvent:e;if(!t.getModifierState?.("AltGraph"))return r.find(({key:r,modifiers:t})=>r===e.key&&e.altKey===(t?.includes("Alt")??!1)&&e.ctrlKey===(t?.includes("Control")??!1)&&e.metaKey===(t?.includes("Meta")??!1)&&e.shiftKey===(t?.includes("Shift")??!1))?.command}function resolveKeyboardCommand(e,r){let t="nativeEvent"in e?e.nativeEvent:e;if(e.defaultPrevented||t.defaultPrevented||n.f(e))return{kind:"ignored"};let o=matchKeyboardCommand(e,r);return void 0===o?{kind:"unbound"}:{kind:"command",command:o}}t.d(r,{},{E:keyboardBindings,F:[{key:"ContextMenu",command:"openContextMenu"},{key:"F10",modifiers:["Shift"],command:"openContextMenu"}],L:resolveKeyboardCommand,W:matchKeyboardCommand,_:o,j:l,m:i,y:[{key:"Tab",command:"tabForward"},{key:"Tab",modifiers:["Shift"],command:"tabBackward"}]})}}]);
//# sourceMappingURL=components-TreeGrid-TreeGrid-stories.49ff303a.iframe.bundle.js.map