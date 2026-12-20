/*! LICENSE: components-Grid-Grid-stories.2b5bd27d.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["6w"],{"./src/components/Grid/Grid.stories.tsx"(e,t,n){n.r(t);var o=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),a=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=n("./.storybook/Examples.tsx"),l=n("./src/components/Grid/Grid.tsx"),i=n("../ui-base/src/base/BaseGrid/gridFactories.ts");let d=[{key:"name",header:()=>"Name",width:150},{key:"email",header:()=>"Email",width:250},{key:"role",header:()=>"Role",width:120},{key:"status",header:()=>"Status",width:100}],c=d.map(e=>i.F(e));function makeSampleRows(e=5,t=[]){let n=[{name:"Alice Johnson",email:"alice@example.com",role:"Engineer",status:"Active"},{name:"Bob Smith",email:"bob@example.com",role:"Designer",status:"Inactive"},{name:"Carol Williams",email:"carol@example.com",role:"Manager",status:"Active"},{name:"Dan Brown",email:"dan@example.com",role:"Engineer",status:"Active"},{name:"Eve Davis",email:"eve@example.com",role:"Analyst",status:"Inactive"}],o=Array.from({length:e},(e,t)=>({key:`row-${t}`,employee:n[t%n.length]})),a=t.filter(({columnKey:e})=>c.some(t=>t.key===e));return a.length&&o.sort((e,t)=>{for(let{columnKey:n,direction:o}of a){let a=e.employee[n].localeCompare(t.employee[n]);if(a)return"asc"===o?a:-a}return 0}),o.map(({key:e,employee:t})=>i.l({key:e,cells:c.map(({key:e})=>i.$({columnKey:e,content:()=>t[e]}))}))}t.default={title:"Components/Grid",component:l.x,tags:["autodocs"],args:{"aria-label":"Employees"}};let m={name:"Selecting rows in a pinned grid",render:e=>(0,o.jsx)(s.R,{title:"Team roster",children:(0,o.jsx)("div",{style:{width:"100%",maxWidth:600},children:(0,o.jsx)(SelectionTemplate,{...e,"aria-label":"Team roster",columnPinning:{name:"left"},scrollable:{x:!0,y:!0,maxBodyHeight:350}})})})},u={render:e=>(0,o.jsx)(l.x,{...e,columns:c,rows:makeSampleRows()})},p={name:"Y-axis scroll",render:e=>(0,o.jsx)(l.x,{...e,columns:c,rows:makeSampleRows(20),scrollable:{y:!0,maxBodyHeight:200}})},g={name:"XY scroll + horizontal sync",render:e=>{let t=Array.from({length:12},(e,t)=>i.F({key:`col-${t}`,header:()=>`Column ${t+1}`,width:180})),n=Array.from({length:30},(e,n)=>i.l({key:`row-${n}`,cells:t.map(e=>i.$({columnKey:e.key,content:()=>`R${n+1}C${e.key.split("-")[1]}`}))}));return(0,o.jsx)("div",{style:{maxWidth:600},children:(0,o.jsx)(l.x,{...e,columns:t,rows:n,scrollable:{x:!0,y:!0,maxBodyHeight:300}})})}},y={name:"Overlay scrollbars",render:e=>(0,o.jsx)(l.x,{...e,columns:c,rows:makeSampleRows(30),scrollable:{y:!0,maxBodyHeight:250}})};function LargeRowCountTemplate(e){let t=(0,a.useMemo)(()=>makeSampleRows(1e3),[]);return(0,o.jsx)(l.x,{...e,columns:c,rows:t,scrollable:{y:!0,maxBodyHeight:400},"aria-rowcount":1001})}let h={name:"Large row count (1000)",render:e=>(0,o.jsx)(LargeRowCountTemplate,{...e})};function ExpandableRowsTemplate({onRowActivate:e,...t}){let[n,s]=(0,a.useState)(new Set(["dept-eng"]));function toggle(e){s(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})}let d=[{key:"dept-eng",name:"Engineering",members:[{key:"emp-1",name:"Alice Johnson",role:"Engineer",status:"Active"},{key:"emp-2",name:"Bob Smith",role:"Engineer",status:"Active"}]},{key:"dept-design",name:"Design",members:[{key:"emp-3",name:"Carol Williams",role:"Designer",status:"Active"}]},{key:"dept-mktg",name:"Marketing",members:[{key:"emp-4",name:"Dan Brown",role:"Marketing Manager",status:"Inactive"}]}],c=[i.F({key:"name",header:()=>"Name",width:250}),i.F({key:"role",header:()=>"Role / Members",width:180}),i.F({key:"status",header:()=>"Status",width:100})],m=[];for(let e of d){let t=n.has(e.key);if(m.push(i.l({key:e.key,depth:0,expanded:t,cells:[i.$({columnKey:"name",content:()=>(0,o.jsxs)("button",{type:"button",tabIndex:-1,"aria-expanded":t,onClick:()=>toggle(e.key),style:{background:"none",border:"none",cursor:"pointer",padding:0,fontWeight:600},children:[t?"▼":"►"," ",e.name]})}),i.$({columnKey:"role",content:()=>`${e.members.length} member${1!==e.members.length?"s":""}`}),i.$({columnKey:"status",content:()=>""})]})),t)for(let t of e.members)m.push(i.l({key:t.key,depth:1,cells:[i.$({columnKey:"name",content:()=>(0,o.jsx)("span",{style:{paddingLeft:24},children:t.name})}),i.$({columnKey:"role",content:()=>t.role}),i.$({columnKey:"status",content:()=>t.status})]}))}return(0,o.jsx)(l.x,{...t,columns:c,rows:m,onRowActivate:t=>{let n=d.find(e=>e.key===t);n&&toggle(n.key),e?.(t)}})}let f={name:"Expandable rows",render:e=>(0,o.jsx)(ExpandableRowsTemplate,{...e})},w={name:"Custom cell renderers",render:e=>{let t=[i.F({key:"name",header:()=>"Name",width:150}),i.F({key:"salary",header:()=>"Salary",width:120,alignment:"right",cellRenderer:e=>`$${Number(e()).toLocaleString()}`}),i.F({key:"status",header:()=>"Status",width:100})],n=[i.l({key:"row-1",cells:[i.$({columnKey:"name",content:()=>"Alice"}),i.$({columnKey:"salary",content:()=>95e3}),i.$({columnKey:"status",content:()=>"Active"})]}),i.l({key:"row-2",cells:[i.$({columnKey:"name",content:()=>"Bob"}),i.$({columnKey:"salary",content:()=>72e3}),i.$({columnKey:"status",content:()=>"Inactive"})]})];return(0,o.jsx)(l.x,{...e,columns:t,rows:n})}};function renderSizingHeader(e,t,n){return(0,o.jsxs)("div",{style:{display:"flex",flexDirection:"column",width:"100%"},children:[(0,o.jsx)("span",{children:e.header()}),(0,o.jsx)("input",{type:"range",min:40,max:600,step:10,value:t,"aria-label":`Resize ${e.key}`,"aria-valuetext":`${t} pixels`,onChange:t=>n(e.key,t.currentTarget.valueAsNumber),style:{width:"100%",margin:0}})]})}let x={background:"none",border:"none",cursor:"pointer",padding:"0 3px",fontSize:"0.75em",lineHeight:1,opacity:.7};function ColumnPinningTemplate(e){let t=["Engineering","Design","Marketing","Operations","Finance"],n=["Engineer","Designer","Manager","Analyst","Director"],s=Array.from({length:12},(e,o)=>i.l({key:`row-${o}`,cells:[i.$({columnKey:"id",content:()=>String(o+1)}),i.$({columnKey:"name",content:()=>`Employee ${o+1}`}),i.$({columnKey:"email",content:()=>`emp${o+1}@example.com`}),i.$({columnKey:"role",content:()=>n[o%n.length]}),i.$({columnKey:"department",content:()=>t[o%t.length]}),i.d({columnKey:"actions",content:()=>"···"})]})),[d,c]=(0,a.useState)({id:"left",actions:"right"});function togglePin(e){c(t=>{let n=t[e];if(!n)return{...t,[e]:"left"};if("left"===n)return{...t,[e]:"right"};let o={...t};return delete o[e],o})}let m=[{key:"id",header:()=>"ID",width:"4rem"},{key:"name",header:()=>"Name",width:"150px"},{key:"email",header:()=>"Email",width:250},{key:"role",header:()=>"Role",width:120},{key:"department",header:()=>"Department",width:160},{key:"actions",header:()=>"Actions",width:90}].map(e=>i.F({...e,headerRenderer:()=>{let t=d[e.key],n=e.header(),a="·";"left"===t&&(a="◀"),"right"===t&&(a="▶");let s="right"===t?`Unpin ${n}`:`Pin ${n} to the ${"left"===t?"right":"left"}`;return(0,o.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:4,width:"100%"},children:[(0,o.jsx)("span",{style:{flex:1},children:n}),(0,o.jsx)("button",{type:"button",onClick:()=>togglePin(e.key),"aria-label":s,title:s,style:x,children:(0,o.jsx)("span",{"aria-hidden":"true",children:a})})]})}}));return(0,o.jsxs)("div",{style:{maxWidth:560},children:[(0,o.jsx)("p",{style:{fontSize:13,marginBottom:8},children:"Click ·/◀/▶ in any column header to cycle: unpin → pin left → pin right"}),(0,o.jsx)(l.x,{...e,columns:m,rows:s,columnPinning:d,onColumnPinningChange:c,scrollable:{x:!0,y:!0,maxBodyHeight:320}})]})}let b={name:"Column pinning",render:e=>(0,o.jsx)(ColumnPinningTemplate,{...e})},k={name:"Row pinning",render:e=>{let t=[i.F({key:"name",header:()=>"Name",width:180}),i.F({key:"region",header:()=>"Region",width:130}),i.F({key:"sales",header:()=>"Sales",width:110,alignment:"right"}),i.F({key:"status",header:()=>"Status",width:100})],n=["North","South","East","West"],a=["Active","Inactive","Active","Active","Inactive"],s=Array.from({length:18},(e,t)=>i.l({key:`row-${t}`,cells:[i.$({columnKey:"name",content:()=>`Sales Rep ${t+1}`}),i.$({columnKey:"region",content:()=>n[t%n.length]}),i.$({columnKey:"sales",content:()=>`$${((t+1)*4250).toLocaleString()}`}),i.$({columnKey:"status",content:()=>a[t%a.length]})]})),d=i.l({key:"row-pinned-top",pinned:"top",cells:[i.$({columnKey:"name",content:()=>(0,o.jsx)("strong",{children:"⭐ Top Rep: Sales Rep 18"})}),i.$({columnKey:"region",content:()=>"West"}),i.$({columnKey:"sales",content:()=>(0,o.jsx)("strong",{children:"$76,500"})}),i.$({columnKey:"status",content:()=>"Active"})]}),c=Array.from({length:18},(e,t)=>(t+1)*4250).reduce((e,t)=>e+t,0),m=i.l({key:"row-totals",pinned:"bottom",cells:[i.$({columnKey:"name",content:()=>(0,o.jsx)("strong",{children:"Total"})}),i.$({columnKey:"region",content:()=>""}),i.$({columnKey:"sales",content:()=>(0,o.jsx)("strong",{children:`$${c.toLocaleString()}`})}),i.$({columnKey:"status",content:()=>""})]}),u=[d,...s,m];return(0,o.jsx)(l.x,{...e,columns:t,rows:u,scrollable:{y:!0,maxBodyHeight:280}})}};function ColumnSizingTemplate(e){let[t,n]=(0,a.useState)({name:150,email:250,role:120,status:100}),s=(0,a.useCallback)((e,t)=>{n(n=>({...n,[e]:t}))},[]),i=c.map(e=>({...e,headerRenderer:e=>renderSizingHeader(e,Number(t[e.key]),s)})),d=Object.entries(t).map(([e,t])=>`${e}: ${t}px`).join(" · ");return(0,o.jsxs)("div",{children:[(0,o.jsx)("p",{style:{marginBottom:8,fontSize:13,fontFamily:"monospace"},children:d}),(0,o.jsx)(l.x,{...e,columns:i,rows:makeSampleRows(8),columnSizing:t,onColumnSizingChange:n})]})}let S={name:"Column sizing",render:e=>(0,o.jsx)(ColumnSizingTemplate,{...e})};function ColumnOrderTemplate(e){let t=["name","email","role","status"],n=["status","role","name","email"],[s,c]=(0,a.useState)(t),m="name"===s[0];function moveColumn(e,t){c(n=>{let o=n.indexOf(e);if("left"===t&&o<=0||"right"===t&&(o<0||o>=n.length-1))return n;let a=[...n],s="left"===t?o-1:o+1;return[a[o],a[s]]=[a[s],a[o]],a})}let u=d.map(e=>i.F({...e,headerRenderer:()=>{let t=e.header();return(0,o.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:2,width:"100%"},children:[(0,o.jsx)("button",{type:"button",onClick:()=>moveColumn(e.key,"left"),"aria-label":`Move ${t} left`,title:`Move ${t} left`,style:x,children:(0,o.jsx)("span",{"aria-hidden":"true",children:"←"})}),(0,o.jsx)("span",{style:{flex:1,textAlign:"center"},children:t}),(0,o.jsx)("button",{type:"button",onClick:()=>moveColumn(e.key,"right"),"aria-label":`Move ${t} right`,title:`Move ${t} right`,style:x,children:(0,o.jsx)("span",{"aria-hidden":"true",children:"→"})})]})}}));return(0,o.jsxs)("div",{children:[(0,o.jsxs)("div",{style:{marginBottom:8,display:"flex",gap:8,alignItems:"center"},children:[(0,o.jsxs)("span",{style:{fontSize:13},children:["Order: ",s.join(" → ")]}),(0,o.jsx)("button",{type:"button",onClick:()=>c(m?n:t),style:{fontSize:13},children:m?"Switch to alternate order":"Reset to default order"})]}),(0,o.jsx)(l.x,{...e,columns:u,rows:makeSampleRows(6),columnOrder:s,onColumnOrderChange:c})]})}let C={name:"Column order",render:e=>(0,o.jsx)(ColumnOrderTemplate,{...e})};function SortingStateTemplate({initialSorting:e,...t}){let[n,s]=(0,a.useState)(e??[{columnKey:"name",direction:"asc"},{columnKey:"role",direction:"desc"}]),i=(0,a.useMemo)(()=>({...l.D,getHeaderCellProps:(e,t)=>({onClick(){let n=e.columns[t].key,o=e.sorting.find(e=>e.columnKey===n);o?"asc"===o.direction?e.setSorting([{columnKey:n,direction:"desc"}]):e.setSorting([]):e.setSorting([{columnKey:n,direction:"asc"}])}})}),[]),d=c.map(e=>({...e,headerRenderer:e=>{let t=n.find(t=>t.columnKey===e.key),a=n.findIndex(t=>t.columnKey===e.key)+1,s="";return t&&(s="asc"===t.direction?" ↑":" ↓"),(0,o.jsxs)("button",{type:"button","aria-label":`Sort by ${String(e.key)}${t?`, priority ${a}, currently ${t.direction}ending`:""}`,style:{background:"none",border:"none",cursor:"pointer",padding:0,font:"inherit",fontWeight:"inherit",color:"inherit",display:"flex",alignItems:"center",gap:4},children:[e.header(),s&&(0,o.jsx)("span",{"aria-hidden":"true",style:{opacity:.7,fontSize:"0.85em"},children:s})]})}})),m=n.length?`Sorted by ${n.map(({columnKey:e,direction:t},n)=>`${0===n?'"':'then "'}${e}" ${t}ending`).join(", ")}`:"No sort active";return(0,o.jsxs)("div",{children:[(0,o.jsxs)("p",{style:{marginBottom:8,fontSize:13},children:[m," — click a header to change"]}),(0,o.jsx)(l.x,{...t,columns:d,rows:makeSampleRows(8,n),strategy:i,initialSorting:n,onSortingChange:s})]})}let v={name:"Sorting state",render:e=>(0,o.jsx)(SortingStateTemplate,{...e})};function GroupedTemplate({onRowActivate:e,...t}){let n=(0,a.useMemo)(()=>[{id:1,name:"Alice Johnson",department:"Engineering",role:"Engineer",salary:95e3},{id:2,name:"Bob Smith",department:"Engineering",role:"Senior Engineer",salary:12e4},{id:3,name:"Eve Davis",department:"Engineering",role:"Engineer",salary:88e3},{id:4,name:"Hank Martinez",department:"Engineering",role:"Staff Engineer",salary:145e3},{id:5,name:"Carol Williams",department:"Design",role:"Designer",salary:85e3},{id:6,name:"Frank Wilson",department:"Design",role:"Senior Designer",salary:97e3},{id:7,name:"Dan Brown",department:"Marketing",role:"Manager",salary:92e3},{id:8,name:"Grace Lee",department:"Marketing",role:"Analyst",salary:76e3}],[]),s=(0,a.useMemo)(()=>["department","role"],[]),[d,c]=(0,a.useState)("department"),[m,u]=(0,a.useState)(new Set(["Engineering","Design","Marketing"])),p=(0,a.useCallback)(e=>{u(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})},[]),g=(0,a.useMemo)(()=>d?[d]:[],[d]),y=(0,a.useMemo)(()=>[i.F({key:"name",header:()=>"Name",width:200}),i.F({key:"department",header:()=>"Department",width:150}),i.F({key:"role",header:()=>"Role",width:160}),i.F({key:"salary",header:()=>"Salary",width:110,alignment:"right"})],[]),h=(0,a.useMemo)(()=>y.map(e=>({...e,headerRenderer:e=>{let t=d===e.key,n=s.find(t=>t===e.key),a=t?"Clear grouping":`Group by ${e.key}`;return(0,o.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:4,width:"100%"},children:[(0,o.jsx)("span",{style:{flex:1},children:e.header()}),void 0!==n&&(0,o.jsx)("button",{type:"button",onClick:()=>c(t?null:n),"aria-label":a,title:a,style:x,children:(0,o.jsx)("span",{"aria-hidden":"true",children:t?"⊞ ×":"⊞"})})]})}})),[d,y,s]),f=(0,a.useMemo)(()=>{let e=[];if(d){let t=new Map;for(let e of n){let n=e[d],o=t.get(n);o?o.push(e):t.set(n,[e])}for(let[n,a]of t){let t=m.has(n),s=a.reduce((e,t)=>e+t.salary,0),l=t?"▼":"►";if(e.push(i.l({key:`group-${n}`,depth:0,expanded:t,cells:[i.$({columnKey:"name",content:()=>(0,o.jsxs)("button",{type:"button",tabIndex:-1,"aria-expanded":t,onClick:()=>p(n),style:{background:"none",border:"none",cursor:"pointer",padding:0,font:"inherit",fontWeight:700,display:"flex",alignItems:"center",gap:6},children:[(0,o.jsx)("span",{"aria-hidden":"true",children:l}),(0,o.jsx)("span",{children:n}),(0,o.jsxs)("span",{style:{fontWeight:400,opacity:.6,fontSize:"0.85em"},children:["(",a.length,")"]})]})}),i.$({columnKey:"department",content:()=>""}),i.$({columnKey:"role",content:()=>""}),i.$({columnKey:"salary",content:()=>(0,o.jsx)("strong",{children:`Σ $${s.toLocaleString()}`})})]})),t)for(let t of a)e.push(i.l({key:`emp-${t.id}`,depth:1,cells:[i.$({columnKey:"name",content:()=>(0,o.jsx)("span",{style:{paddingLeft:20},children:t.name})}),i.$({columnKey:"department",content:()=>t.department}),i.$({columnKey:"role",content:()=>t.role}),i.$({columnKey:"salary",content:()=>`$${t.salary.toLocaleString()}`})]}))}}else for(let t of n)e.push(i.l({key:`emp-${t.id}`,cells:[i.$({columnKey:"name",content:()=>t.name}),i.$({columnKey:"department",content:()=>t.department}),i.$({columnKey:"role",content:()=>t.role}),i.$({columnKey:"salary",content:()=>`$${t.salary.toLocaleString()}`})]}));return e},[d,m,n,p]),w=(0,a.useCallback)(e=>c(e[0]??null),[]),b=g.length?`Grouped by ${g.join(", ")}`:"No grouping — flat list";return(0,o.jsxs)("div",{children:[(0,o.jsxs)("p",{style:{marginBottom:8,fontSize:13},children:[b," — click ⊞ in a column header to group, ⊞× to clear"]}),(0,o.jsx)(l.x,{...t,columns:h,rows:f,initialGrouping:g,onGroupingChange:w,onRowActivate:t=>{"string"==typeof t&&t.startsWith("group-")&&p(t.slice(6)),e?.(t)},scrollable:{y:!0,maxBodyHeight:350}})]})}let $={name:"Grouping",render:e=>(0,o.jsx)(GroupedTemplate,{...e})};function SelectionTemplate({scrollable:e={y:!0,maxBodyHeight:350},...t}){let[n,s]=(0,a.useState)(new Set),d=[i.F({key:"name",header:()=>"Name",width:200}),i.F({key:"email",header:()=>"Email",width:250}),i.F({key:"role",header:()=>"Role",width:150}),i.F({key:"status",header:()=>"Status",width:120})],c=makeSampleRows(10),m=n.size,u=m===c.length?"✓ All selected":`Select all (${c.length})`,p=m>0?`Clear (${m} selected)`:"Clear selection";return(0,o.jsxs)("div",{children:[(0,o.jsxs)("div",{style:{marginBottom:12,display:"flex",flexWrap:"wrap",gap:8,alignItems:"center",fontSize:13},children:[(0,o.jsx)("span",{children:0===m?"No rows selected":`${m} row${1===m?"":"s"} selected`}),(0,o.jsx)("button",{type:"button",onClick:()=>s(new Set(c.map(e=>e.key))),style:{fontSize:13},children:u}),(0,o.jsx)("button",{type:"button",onClick:()=>s(new Set),style:{fontSize:13},children:p})]}),(0,o.jsx)("p",{style:{marginBottom:12,fontSize:12,opacity:.7},children:"Click to select one row, Ctrl+Click to toggle, Shift+Arrow to extend, Ctrl+A to select all"}),(0,o.jsx)(l.x,{...t,columns:d,rows:c,selectedRows:n,onSelectionChange:s,scrollable:e}),(0,o.jsxs)("div",{style:{marginTop:12,fontSize:12,opacity:.7},children:[(0,o.jsx)("strong",{children:"Selected keys:"})," ",Array.from(n).join(", ")||"(none)"]})]})}let j={render:e=>(0,o.jsx)(SelectionTemplate,{...e})},R={render:u.render,globals:{theme:"light"},decorators:[e=>(0,o.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,o.jsx)(e,{})})]},K={render:u.render,globals:{theme:"dark"},decorators:[e=>(0,o.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,o.jsx)(e,{})})]};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Selecting rows in a pinned grid',
  render: args => <Example title="Team roster">\r
      <div style={{
      width: '100%',
      maxWidth: 600
    }}>\r
        <SelectionTemplate {...args} aria-label="Team roster" columnPinning={{
        name: 'left'
      }} scrollable={{
        x: true,
        y: true,
        maxBodyHeight: 350
      }} />\r
      </div>\r
    </Example>
}`,...m.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: args => <Grid {...args} columns={sampleColumns} rows={makeSampleRows()} />
}`,...u.parameters?.docs?.source},description:{story:"Styled grid with design tokens applied (colors, spacing, borders, focus ring).",...u.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Y-axis scroll',
  render: args => <Grid {...args} columns={sampleColumns} rows={makeSampleRows(20)} scrollable={{
    y: true,
    maxBodyHeight: 200
  }} />
}`,...p.parameters?.docs?.source},description:{story:"Vertical scrolling with styled scrollbar and row hover effects.",...p.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'XY scroll + horizontal sync',
  render: args => {
    const wideColumns: GridColumnModel[] = Array.from({
      length: 12
    }, (_, i) => gridColumn({
      key: \`col-$\{i}\`,
      header: () => \`Column $\{i + 1}\`,
      width: 180
    }));
    const rows: GridRowModel[] = Array.from({
      length: 30
    }, (_, ri) => gridRow({
      key: \`row-$\{ri}\`,
      cells: wideColumns.map(col => gridCell({
        columnKey: col.key,
        content: () => \`R$\{ri + 1}C$\{col.key.split('-')[1]}\`
      }))
    }));
    return <div style={{
      maxWidth: 600
    }}>\r
        <Grid {...args} columns={wideColumns} rows={rows} scrollable={{
        x: true,
        y: true,
        maxBodyHeight: 300
      }} />\r
      </div>;
  }
}`,...g.parameters?.docs?.source},description:{story:"Both axes scrollable with wide columns and synchronized header/body scroll.",...g.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Overlay scrollbars',
  render: args => <Grid {...args} columns={sampleColumns} rows={makeSampleRows(30)} scrollable={{
    y: true,
    maxBodyHeight: 250
  }} />
}`,...y.parameters?.docs?.source},description:{story:"Overlay scrollbar styling with thin scrollbar and styled thumb.",...y.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Large row count (1000)',
  render: args => <LargeRowCountTemplate {...args} />
}`,...h.parameters?.docs?.source},description:{story:"Large row count demonstrating viability with design styling at scale.",...h.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Expandable rows',
  render: args => <ExpandableRowsTemplate {...args} />
}`,...f.parameters?.docs?.source},description:{story:"Expandable rows. Press Enter from a parent row to toggle its children.",...f.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Custom cell renderers',
  render: args => {
    const columns: GridColumnModel[] = [gridColumn({
      key: 'name',
      header: () => 'Name',
      width: 150
    }), gridColumn({
      key: 'salary',
      header: () => 'Salary',
      width: 120,
      alignment: 'right',
      cellRenderer: content => \`$$\{Number(content()).toLocaleString()}\`
    }), gridColumn({
      key: 'status',
      header: () => 'Status',
      width: 100
    })];
    const rows: GridRowModel[] = [gridRow({
      key: 'row-1',
      cells: [gridCell({
        columnKey: 'name',
        content: () => 'Alice'
      }), gridCell({
        columnKey: 'salary',
        content: () => 95000
      }), gridCell({
        columnKey: 'status',
        content: () => 'Active'
      })]
    }), gridRow({
      key: 'row-2',
      cells: [gridCell({
        columnKey: 'name',
        content: () => 'Bob'
      }), gridCell({
        columnKey: 'salary',
        content: () => 72000
      }), gridCell({
        columnKey: 'status',
        content: () => 'Inactive'
      })]
    })];
    return <Grid {...args} columns={columns} rows={rows} />;
  }
}`,...w.parameters?.docs?.source},description:{story:"Custom cell renderer showing styled numeric formatting.",...w.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Column pinning',
  render: args => <ColumnPinningTemplate {...args} />
}`,...b.parameters?.docs?.source},description:{story:`Column pinning with interactive header controls.\r
Click \xb7/◀/▶ in any column header to cycle: unpin → pin left → pin right → unpin.\r
ID is pinned left and Actions is pinned right initially.`,...b.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Row pinning',
  render: args => {
    const columns: GridColumnModel[] = [gridColumn({
      key: 'name',
      header: () => 'Name',
      width: 180
    }), gridColumn({
      key: 'region',
      header: () => 'Region',
      width: 130
    }), gridColumn({
      key: 'sales',
      header: () => 'Sales',
      width: 110,
      alignment: 'right'
    }), gridColumn({
      key: 'status',
      header: () => 'Status',
      width: 100
    })];
    const regions = ['North', 'South', 'East', 'West'];
    const statuses = ['Active', 'Inactive', 'Active', 'Active', 'Inactive'];
    const dataRows: GridRowModel[] = Array.from({
      length: 18
    }, (_, i) => gridRow({
      key: \`row-$\{i}\`,
      cells: [gridCell({
        columnKey: 'name',
        content: () => \`Sales Rep $\{i + 1}\`
      }), gridCell({
        columnKey: 'region',
        content: () => regions[i % regions.length]
      }), gridCell({
        columnKey: 'sales',
        content: () => \`$$\{((i + 1) * 4250).toLocaleString()}\`
      }), gridCell({
        columnKey: 'status',
        content: () => statuses[i % statuses.length]
      })]
    }));
    const pinnedTopRow = gridRow({
      key: 'row-pinned-top',
      pinned: 'top',
      cells: [gridCell({
        columnKey: 'name',
        content: () => <strong>⭐ Top Rep: Sales Rep 18</strong>
      }), gridCell({
        columnKey: 'region',
        content: () => 'West'
      }), gridCell({
        columnKey: 'sales',
        content: () => <strong>$76,500</strong>
      }), gridCell({
        columnKey: 'status',
        content: () => 'Active'
      })]
    });
    const totalSales = Array.from({
      length: 18
    }, (_, i) => (i + 1) * 4250).reduce((a, b) => a + b, 0);
    const pinnedBottomRow = gridRow({
      key: 'row-totals',
      pinned: 'bottom',
      cells: [gridCell({
        columnKey: 'name',
        content: () => <strong>Total</strong>
      }), gridCell({
        columnKey: 'region',
        content: () => ''
      }), gridCell({
        columnKey: 'sales',
        content: () => <strong>{\`$$\{totalSales.toLocaleString()}\`}</strong>
      }), gridCell({
        columnKey: 'status',
        content: () => ''
      })]
    });
    const rows = [pinnedTopRow, ...dataRows, pinnedBottomRow];
    return <Grid {...args} columns={columns} rows={rows} scrollable={{
      y: true,
      maxBodyHeight: 280
    }} />;
  }
}`,...k.parameters?.docs?.source},description:{story:"Row pinning — top summary row and bottom totals row stay fixed while the\r\nbody scrolls. Pinning is set directly on the row model via `row.pinned`.",...k.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Column sizing',
  render: args => <ColumnSizingTemplate {...args} />
}`,...S.parameters?.docs?.source},description:{story:`Column sizing — native header sliders adjust widths from 40 to 600 pixels\r
in 10-pixel steps with pointer or keyboard input. Current widths are shown above the grid.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Column order',
  render: args => <ColumnOrderTemplate {...args} />
}`,...C.parameters?.docs?.source},description:{story:`Column order — click ← / → in any column header to move it left or right.\r
The preset buttons above the grid also swap between two arrangements.`,...C.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Sorting state',
  render: args => <SortingStateTemplate {...args} />
}`,...v.parameters?.docs?.source},description:{story:`The example sorts employees by the ordered keys. Only the primary header has aria-sort.\r
Secondary headers describe priority and direction. Clearing the sort restores source order.`,...v.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: 'Grouping',
  render: args => <GroupedTemplate {...args} />
}`,...$.parameters?.docs?.source},description:{story:`Grouping with per-group aggregation — shows how to build grouped rows externally\r
and pass them to Grid. Column headers show a group-by control (⊞); an active\r
group shows a clear button. The grid holds active grouping as passthrough state.`,...$.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: args => <SelectionTemplate {...args} />
}`,...j.parameters?.docs?.source},description:{story:"Row selection — click a row to select it, Ctrl+Click to toggle, Shift+Arrow\r\nto extend selection, Ctrl+A to select all rows. The grid tracks `selectedRows`\r\nand fires `onSelectionChange` on user interactions.",...j.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}},n.d(t,{},{ColumnOrderStory:C,ColumnPinningStory:b,ColumnSizingStory:S,CustomRenderers:w,DarkMode:K,Default:u,ExpandableRows:f,GroupingStory:$,HorizontalSync:g,LargeRowCount:h,LightMode:R,OverlayScrollbars:y,RowPinningStory:k,Selection:j,Showcase:m,SortingState:v,VerticalScroll:p,__namedExportsOrder:["Showcase","Default","VerticalScroll","HorizontalSync","OverlayScrollbars","LargeRowCount","ExpandableRows","CustomRenderers","ColumnPinningStory","RowPinningStory","ColumnSizingStory","ColumnOrderStory","SortingState","GroupingStory","Selection","LightMode","DarkMode"]})},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,t){function r(e){var t,n,o="";if("string"==typeof e||"number"==typeof e)o+=e;else if("object"==typeof e)if(Array.isArray(e)){var a=e.length;for(t=0;t<a;t++)e[t]&&(n=r(e[t]))&&(o&&(o+=" "),o+=n)}else for(n in e)e[n]&&(o&&(o+=" "),o+=n);return o}t.A=function clsx(){for(var e,t,n=0,o="",a=arguments.length;n<a;n++)(e=arguments[n])&&(t=r(e))&&(o&&(o+=" "),o+=t);return o}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,t,n){var o=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),a=Symbol.for("react.element"),s=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,i=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,d={key:!0,ref:!0,__self:!0,__source:!0};function q(e,t,n){var o,s={},c=null,m=null;for(o in void 0!==n&&(c=""+n),void 0!==t.key&&(c=""+t.key),void 0!==t.ref&&(m=t.ref),t)l.call(t,o)&&!d.hasOwnProperty(o)&&(s[o]=t[o]);if(e&&e.defaultProps)for(o in t=e.defaultProps)void 0===s[o]&&(s[o]=t[o]);return{$$typeof:a,type:e,key:c,ref:m,props:s,_owner:i.current}}t.Fragment=s,t.jsx=q,t.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,t,n){e.exports=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/hooks/bindDocumentPointerListeners.ts"(e,t,n){var o=n("../ui-base/src/utilities/composedTree.ts");function bindDocumentPointerListeners(e,t,n=!1){for(let[a,s]of t)o.L(e,"addEventListener",[a,s,n]);let a=!0;return()=>{if(a)for(let[s,l]of(a=!1,t))o.L(e,"removeEventListener",[s,l,n])}}n.d(t,{},{V:bindDocumentPointerListeners})},"../ui-base/src/hooks/useControlledValue/useControlledValue.ts"(e,t,n){var o=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),a=n("../ui-base/src/hooks/useCommittedRef.ts");function useControlledValue(e){let{value:t,defaultValue:n}=e,s=(0,o.useRef)(void 0!==t);(0,o.useLayoutEffect)(function warnOnControlledToUncontrolledTransition(){s.current=void 0!==t});let l=a.R(e),[i,d]=(0,o.useState)(()=>n),c=(0,o.useRef)(n);return{value:void 0!==t?t:i,onChange:(0,o.useCallback)(e=>{let t="function"==typeof e?e(void 0!==l.current.value?l.current.value:c.current):e;void 0===l.current.value&&(c.current=t,d(()=>t)),l.current.isDisabled||l.current.onChange?.(t)},[l]),reset:(0,o.useCallback)(e=>{let t=l.current;if(void 0!==t.value)return t.value;let n=e?e(c.current,t.defaultValue):t.defaultValue;return c.current=n,d(()=>n),n},[l])}}n.d(t,{},{j:useControlledValue})},"../ui-base/src/utilities/encodeIdPart.ts"(e,t,n){function encodeIdPart(e){return e.replace(/[%\s\u0000\ud800-\udfff-]/g,e=>`%${e.charCodeAt(0).toString(16).padStart(4,"0")}`)}n.d(t,{},{h:encodeIdPart})},"../ui-base/src/utilities/isComposingKeyboardEvent.ts"(e,t,n){function isComposingKeyboardEvent(e){let t="nativeEvent"in e?e.nativeEvent:e;return t.isComposing||229===t.keyCode}n.d(t,{},{f:isComposingKeyboardEvent})},"../ui-base/src/utilities/mergeProps/index.ts"(e,t,n){function mergeProps(...e){let t={};for(let n of e)for(let e of Object.keys(n)){let o=Object.hasOwn(t,e)?t[e]:void 0,a=n[e];"function"==typeof o&&"function"==typeof a&&e.startsWith("on")&&e.length>2&&e[2]===e[2].toUpperCase()&&e[2]!==e[2].toLowerCase()?Object.defineProperty(t,e,{value:(...e)=>{o(...e),a(...e)},writable:!0,enumerable:!0,configurable:!0}):void 0!==a&&Object.defineProperty(t,e,{value:a,writable:!0,enumerable:!0,configurable:!0})}return t}n.d(t,{},{v:mergeProps})},"../ui-base/src/utilities/resolveKeyboardCommand.ts"(e,t,n){var o=n("../ui-base/src/utilities/isComposingKeyboardEvent.ts");function keyboardBindings(e,t){return e.map(e=>({key:e,modifiers:t,command:e}))}function plainAndShiftBindings(e){return[...keyboardBindings(e),...keyboardBindings(e,["Shift"])]}let a=plainAndShiftBindings(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"]),s=plainAndShiftBindings(["Enter"," "]),l=keyboardBindings(["Escape"]);function matchKeyboardCommand(e,t){let n="nativeEvent"in e?e.nativeEvent:e;if(!n.getModifierState?.("AltGraph"))return t.find(({key:t,modifiers:n})=>t===e.key&&e.altKey===(n?.includes("Alt")??!1)&&e.ctrlKey===(n?.includes("Control")??!1)&&e.metaKey===(n?.includes("Meta")??!1)&&e.shiftKey===(n?.includes("Shift")??!1))?.command}function resolveKeyboardCommand(e,t){let n="nativeEvent"in e?e.nativeEvent:e;if(e.defaultPrevented||n.defaultPrevented||o.f(e))return{kind:"ignored"};let a=matchKeyboardCommand(e,t);return void 0===a?{kind:"unbound"}:{kind:"command",command:a}}n.d(t,{},{E:keyboardBindings,F:[{key:"ContextMenu",command:"openContextMenu"},{key:"F10",modifiers:["Shift"],command:"openContextMenu"}],L:resolveKeyboardCommand,W:matchKeyboardCommand,_:a,j:s,m:l,y:[{key:"Tab",command:"tabForward"},{key:"Tab",modifiers:["Shift"],command:"tabBackward"}]})}}]);