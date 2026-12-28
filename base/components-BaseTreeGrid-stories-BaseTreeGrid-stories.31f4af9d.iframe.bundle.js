"use strict";(globalThis.rspackChunkui_base||=[]).push([["3p"],{"./src/components/BaseTreeGrid/stories/BaseTreeGrid.stories.tsx"(e,r,t){t.r(r);var o=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),n=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),a=t("./stories/support/GridViews.tsx"),i=t("./stories/support/VirtualGridExample.tsx"),l=t("./stories/support/GridRowExamples.tsx"),c=t("./stories/support/GridExample.module.scss"),d=t("./src/components/BaseTreeGrid/strategies/selectionStrategies.ts"),m=t("./src/components/BaseTreeGrid/BaseTreeGrid.tsx"),u=t("./src/components/BaseTreeGrid/treeGridFactories.ts");let p=[u.b({key:"name",header:()=>"Name",width:250}),u.b({key:"size",header:()=>"Size",width:100}),u.b({key:"modified",header:()=>"Modified",width:150})];function createFileTreeRows(){return[u.B({key:"documents",data:{type:"folder"},cells:[u.H({columnKey:"name",content:()=>"📁 Documents"}),u.H({columnKey:"size",content:()=>"—"}),u.H({columnKey:"modified",content:()=>"2026-03-15"})],children:[u.B({key:"report",data:{type:"file"},cells:[u.H({columnKey:"name",content:()=>"📄 Report.docx"}),u.H({columnKey:"size",content:()=>"2.4 MB"}),u.H({columnKey:"modified",content:()=>"2026-03-14"})]}),u.B({key:"budget",data:{type:"file"},cells:[u.H({columnKey:"name",content:()=>"📊 Budget.xlsx"}),u.H({columnKey:"size",content:()=>"1.1 MB"}),u.H({columnKey:"modified",content:()=>"2026-03-10"})]}),u.B({key:"presentations",data:{type:"folder"},cells:[u.H({columnKey:"name",content:()=>"📁 Presentations"}),u.H({columnKey:"size",content:()=>"—"}),u.H({columnKey:"modified",content:()=>"2026-03-12"})],children:[u.B({key:"q1-review",data:{type:"file"},cells:[u.H({columnKey:"name",content:()=>"📄 Q1 Review.pptx"}),u.H({columnKey:"size",content:()=>"5.2 MB"}),u.H({columnKey:"modified",content:()=>"2026-03-12"})]}),u.B({key:"q2-plan",data:{type:"file"},cells:[u.H({columnKey:"name",content:()=>"📄 Q2 Plan.pptx"}),u.H({columnKey:"size",content:()=>"3.8 MB"}),u.H({columnKey:"modified",content:()=>"2026-03-11"})]})]})]}),u.B({key:"images",data:{type:"folder"},cells:[u.H({columnKey:"name",content:()=>"📁 Images"}),u.H({columnKey:"size",content:()=>"—"}),u.H({columnKey:"modified",content:()=>"2026-03-08"})],children:[u.B({key:"photo-1",data:{type:"file"},cells:[u.H({columnKey:"name",content:()=>"🖼️ vacation.jpg"}),u.H({columnKey:"size",content:()=>"4.5 MB"}),u.H({columnKey:"modified",content:()=>"2026-03-08"})]}),u.B({key:"photo-2",data:{type:"file"},cells:[u.H({columnKey:"name",content:()=>"🖼️ family.png"}),u.H({columnKey:"size",content:()=>"2.1 MB"}),u.H({columnKey:"modified",content:()=>"2026-03-07"})]})]}),u.B({key:"readme",data:{type:"file"},cells:[u.H({columnKey:"name",content:()=>"📄 README.md"}),u.H({columnKey:"size",content:()=>"4 KB"}),u.H({columnKey:"modified",content:()=>"2026-03-20"})]}),u.B({key:"license",data:{type:"file"},cells:[u.H({columnKey:"name",content:()=>"📄 LICENSE"}),u.H({columnKey:"size",content:()=>"1 KB"}),u.H({columnKey:"modified",content:()=>"2026-01-01"})]})]}r.default={title:"Base/BaseTreeGrid",component:m.q,tags:["autodocs"],parameters:{docs:{description:{component:"Supply prepared hierarchical rows and column definitions. Your application owns fetching, sorting, filtering, grouping and pagination. BaseTreeGrid handles layout, expansion, selection, focus and accessible navigation. Each state can be controlled independently. See `packages/ui-base/docs/grid-views.md` for the ownership table. [Try a saved view](?path=/story/base-basetreegrid--saved-view)."}}},args:{scrollable:{x:!0},"aria-label":"File browser"}};let g={render:e=>(0,o.jsx)(m.q,{...e,columns:p,rows:createFileTreeRows()})},y={name:"Default expanded",render:e=>(0,o.jsx)(m.q,{...e,columns:p,rows:createFileTreeRows(),defaultExpandedRows:new Set(["documents","images"])})},w={name:"Deep expansion",render:e=>(0,o.jsx)(m.q,{...e,columns:p,rows:createFileTreeRows(),defaultExpandedRows:new Set(["documents","images","presentations"])})};function ControlledTemplate(e){let[r,t]=(0,n.useState)(()=>new Set(["documents"]));return(0,o.jsxs)("div",{children:[(0,o.jsxs)("div",{style:{marginBottom:12,display:"flex",gap:"0.5rem"},children:[(0,o.jsx)("button",{type:"button",onClick:()=>t(new Set(["documents","images","presentations"])),children:"Expand all"}),(0,o.jsx)("button",{type:"button",onClick:()=>t(new Set),children:"Collapse all"})]}),(0,o.jsx)(m.q,{...e,columns:p,rows:createFileTreeRows(),expandedRows:r,onToggleExpand:(e,r)=>{t(t=>{let o=new Set(t);return r?o.add(e):o.delete(e),o})}})]})}let f={name:"Controlled expansion",render:e=>(0,o.jsx)(ControlledTemplate,{...e})};function ActivationTemplate(e){let[r,t]=(0,n.useState)(null);return(0,o.jsxs)("div",{children:[(0,o.jsx)(m.q,{...e,columns:p,rows:createFileTreeRows(),defaultExpandedRows:new Set(["documents"]),onRowActivate:t}),(0,o.jsxs)("p",{style:{marginTop:12},children:["Last activated: ",(0,o.jsx)("strong",{children:r??"(none)"})]})]})}let x={name:"With activation callback",render:e=>(0,o.jsx)(ActivationTemplate,{...e})},v={name:"Flat rows (no hierarchy)",render:e=>{let r=[u.B({key:"file-1",data:{},cells:[u.H({columnKey:"name",content:()=>"README.md"}),u.H({columnKey:"size",content:()=>"4 KB"}),u.H({columnKey:"modified",content:()=>"2026-03-20"})]}),u.B({key:"file-2",data:{},cells:[u.H({columnKey:"name",content:()=>"package.json"}),u.H({columnKey:"size",content:()=>"2 KB"}),u.H({columnKey:"modified",content:()=>"2026-03-19"})]}),u.B({key:"file-3",data:{},cells:[u.H({columnKey:"name",content:()=>"tsconfig.json"}),u.H({columnKey:"size",content:()=>"1 KB"}),u.H({columnKey:"modified",content:()=>"2026-03-18"})]})];return(0,o.jsx)(m.q,{...e,columns:p,rows:r})}};function GroupedHeadersTemplate({className:e,...r}){let[t,a]=(0,n.useState)(!0),[i,l]=(0,n.useState)("default"),g="pinned"===i,y="split"===i,w=u.c({key:"details",header:()=>"File details",className:"basetreegrid-details",headerClassName:"basetreegrid-details-heading",columns:p.slice(1)});return(0,o.jsxs)("div",{children:[(0,o.jsx)("style",{children:`
        .basetreegrid-details-heading { font-weight: 600; }
        .basetreegrid-details[role="gridcell"] { font-variant-numeric: tabular-nums; }
      `}),(0,o.jsxs)("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap",marginBottom:12},children:[(0,o.jsxs)("label",{children:["Selection"," ",(0,o.jsxs)("select",{value:t?"row":"cell",onChange:e=>a("row"===e.target.value),children:[(0,o.jsx)("option",{value:"row",children:"Row"}),(0,o.jsx)("option",{value:"cell",children:"Cell"})]})]}),(0,o.jsx)("button",{type:"button","aria-pressed":g,onClick:()=>l(g?"default":"pinned"),children:"Pin size left"}),(0,o.jsx)("button",{type:"button","aria-pressed":y,onClick:()=>l(y?"default":"split"),children:"Move name between size and modified"})]}),(0,o.jsx)(m.q,{...r,className:s.A(c.A.grid,e),strategy:t?d.O():d._(),columns:[p[0],w],rows:createFileTreeRows(),defaultExpandedRows:new Set(["documents"]),columnPinning:g?{size:"left"}:{},columnOrder:y?["size","name","modified"]:[],scrollable:{x:!0,y:!1}})]})}let S={render:e=>(0,o.jsx)(GroupedHeadersTemplate,{...e})},b={name:"Column sizing",render:e=>(0,o.jsx)(m.q,{...e,columns:p.map(e=>({...e,resizeLabel:`Resize ${e.key}`})),rows:createFileTreeRows(),scrollable:{x:!0}})},h={name:"Server page",render:e=>(0,o.jsx)(m.q,{...e,columns:p,rows:createFileTreeRows(),rowOffset:20,"aria-rowcount":-1})},G={name:"Controlled filters, visibility and saved views",render:()=>(0,o.jsx)(a.j,{treeGrid:m.q,base:!0})},K={name:"Uncontrolled sorting, filters and visibility",render:()=>(0,o.jsx)(a.j,{controlled:!1,treeGrid:m.q,base:!0})},B={name:"Row virtualization",render:()=>(0,o.jsx)(i.G,{axis:"rows",treeGrid:m.q,base:!0})},R={name:"Column virtualization",render:()=>(0,o.jsx)(i.G,{axis:"columns",treeGrid:m.q,base:!0})},C={name:"Row and column virtualization",render:()=>(0,o.jsx)(i.G,{axis:"both",treeGrid:m.q,base:!0})},k={name:"Row pinning controls and copies",render:()=>(0,o.jsx)(l._,{treeGrid:m.q,base:!0})},T={name:"Loading, refresh and append",render:()=>(0,o.jsx)(l.x,{treeGrid:m.q,base:!0})},H={name:"Sparse cells, disabled rows and focus",render:()=>(0,o.jsx)(l.W,{treeGrid:m.q,base:!0})};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: (args) => <BaseTreeGrid {...args} columns={fileColumns} rows={createFileTreeRows()} />,
}`,...g.parameters?.docs?.source},description:{story:"Default treegrid with all branches collapsed.",...g.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Default expanded',
  render: (args) => (
    <BaseTreeGrid
      {...args}
      columns={fileColumns}
      rows={createFileTreeRows()}
      defaultExpandedRows={new Set(['documents', 'images'])}
    />
  ),
}`,...y.parameters?.docs?.source},description:{story:"With some branches expanded by default.",...y.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Deep expansion',
  render: (args) => (
    <BaseTreeGrid
      {...args}
      columns={fileColumns}
      rows={createFileTreeRows()}
      defaultExpandedRows={new Set(['documents', 'images', 'presentations'])}
    />
  ),
}`,...w.parameters?.docs?.source},description:{story:"All branches expanded, including nested branches.",...w.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Controlled expansion',
  render: (args) => <ControlledTemplate {...args} />,
}`,...f.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'With activation callback',
  render: (args) => <ActivationTemplate {...args} />,
}`,...x.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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

    return <BaseTreeGrid {...args} columns={fileColumns} rows={rows} />;
  },
}`,...v.parameters?.docs?.source},description:{story:"Flat rows (no hierarchy).",...v.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: (args) => <GroupedHeadersTemplate {...args} />,
}`,...S.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Column sizing',
  render: (args) => (
    <BaseTreeGrid
      {...args}
      columns={fileColumns.map((column) => ({ ...column, resizeLabel: \`Resize $\{column.key}\` }))}
      rows={createFileTreeRows()}
      scrollable={{ x: true }}
    />
  ),
}`,...b.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Server page',
  render: (args) => (
    <BaseTreeGrid {...args} columns={fileColumns} rows={createFileTreeRows()} rowOffset={20} aria-rowcount={-1} />
  ),
}`,...h.parameters?.docs?.source},description:{story:"The server supplies a branch after 20 visible rows. Expanding it shifts the following rows.",...h.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Controlled filters, visibility and saved views',
  render: () => <SavedViewExample treeGrid={BaseTreeGrid} base />,
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Uncontrolled sorting, filters and visibility',
  render: () => <SavedViewExample controlled={false} treeGrid={BaseTreeGrid} base />,
}`,...K.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Row virtualization',
  render: () => <VirtualGridExample axis="rows" treeGrid={BaseTreeGrid} base />,
}`,...B.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Column virtualization',
  render: () => <VirtualGridExample axis="columns" treeGrid={BaseTreeGrid} base />,
}`,...R.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Row and column virtualization',
  render: () => <VirtualGridExample axis="both" treeGrid={BaseTreeGrid} base />,
}`,...C.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Row pinning controls and copies',
  render: () => <RowPinningExample treeGrid={BaseTreeGrid} base />,
}`,...k.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Loading, refresh and append',
  render: () => <LoadingExample treeGrid={BaseTreeGrid} base />,
}`,...T.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Sparse cells, disabled rows and focus',
  render: () => <SparseRowsExample treeGrid={BaseTreeGrid} base />,
}`,...H.parameters?.docs?.source}}},t.d(r,{},{ColumnSizingStory:b,ControlledExpansion:f,DeepExpansion:w,Default:g,DefaultExpanded:y,FlatRows:v,GroupedHeaders:S,InteractiveRowPinning:k,Loading:T,SavedView:G,ServerWindow:h,SparseRows:H,UncontrolledState:K,VirtualizedColumns:R,VirtualizedRows:B,VirtualizedRowsAndColumns:C,WithActivation:x,__namedExportsOrder:["Default","DefaultExpanded","DeepExpansion","ControlledExpansion","WithActivation","FlatRows","GroupedHeaders","ColumnSizingStory","ServerWindow","SavedView","UncontrolledState","VirtualizedRows","VirtualizedColumns","VirtualizedRowsAndColumns","InteractiveRowPinning","Loading","SparseRows"]})},"./src/components/BaseGrid/strategies/composeGridStrategies.ts"(e,r,t){var o=t("./src/utilities/mergeProps/index.ts");function composeGridStrategies(...e){let r=e.find(e=>e.selectionTarget)?.selectionTarget,t=e.some(e=>"multiple"===e.rowSelectionMode)?"multiple":e.find(e=>"single"===e.rowSelectionMode)?.rowSelectionMode??"none";return{selectionTarget:r,rowSelectionMode:"cell"===r||"range"===r?"none":t,getGridProps:r=>o.v(...e.map(e=>e.getGridProps?.(r)??{})),getRowProps:r=>o.v(...e.map(e=>e.getRowProps?.(r)??{})),getCellProps:r=>o.v(...e.map(e=>e.getCellProps?.(r)??{})),getHeaderCellProps:r=>o.v(...e.map(e=>e.getHeaderCellProps?.(r)??{}))}}t.d(r,{},{K:composeGridStrategies})},"./src/components/BaseGrid/strategies/keyboardStrategy.ts"(e,r,t){var o=t("./src/internal/dom/resolveKeyboardCommand.ts"),n=t("./src/components/BaseGrid/gridFactories.ts"),s=t("./src/components/BaseGrid/internal/gridNavigation.ts"),a=t("./src/components/BaseGrid/internal/gridKeyboardBindings.ts"),i=t("./src/internal/dom/composedTree.ts");function keyboardStrategy({wrapNavigation:e=!1,allowMultiRowSelection:r=!0}={}){let t=a.w(r);return{rowSelectionMode:r?"multiple":"single",getCellProps:a=>({onKeyDown(l){if(l.target!==l.currentTarget)return;let c="range"===a.getSelectionTarget();if(c&&"command"===o.L(l,o.m).kind){if(!a.gridRef.current?.isConnected)return;a.setSelectedCellRange(null)&&l.preventDefault();return}let d=o.L(l,t);if("command"!==d.kind)return;let{command:m}=d,u=r&&!c&&"cell"!==a.getSelectionTarget();if("selectAll"===m&&!u)return;if("Enter"===m||" "===m||"selectAll"===m){l.preventDefault();let e="Enter"===m?"activate":"toggleSelection";a.handleKeyboardAction("selectAll"===m?"selectAll":e,{rowKey:a.row.key,columnKey:a.column.key},r);return}let{rowIndex:p,colIndex:g,rows:y,columns:w,navigationRows:f}=a,x=y[p];if(!x||!w[g])return;let v=f.indexOf(p);if(v<0)return;let hasCell=(e,r)=>y[e]?.cells.some(e=>e.columnKey===w[r]?.key&&n.b(e)),{shiftKey:S}=l,b=u&&S&&("ArrowUp"===m||"ArrowDown"===m)?x.key:void 0,move=e=>{if(!e)return;let{rowPosition:r,column:t}=e,o=f[r];a.focusCell({row:o,col:t},({position:e,updateKeyboardSelection:r})=>{(a.setKeyboardIntent(e),c&&S&&m.startsWith("Arrow"))?a.extendCellRange({rowKey:x.key,columnKey:w[g].key},{rowKey:y[o].key,columnKey:w[t].key}):S&&(void 0===b||"cell"===a.getSelectionTarget()||"range"===a.getSelectionTarget())||r(b)})},boundaryColumn=(e,r)=>s.G(w.length,"start"===r?1:-1,r=>hasCell(e,r)),moveBoundary=(e,r,t)=>{move(s.W(f,e,t,e=>boundaryColumn(e,r)))},moveVertical=e=>{move(s.o(f,v+e,e,g,hasCell,S?void 0:boundaryColumn))},moveHorizontal=r=>{let t=a.gridRef.current;if(!t)return;let o=i.j(t)?.getComputedStyle(t).direction,n=r;"rtl"===o&&(n=1===r?-1:1);let l=s.G(w.length,n,e=>hasCell(p,e),g+n);void 0!==l?move({rowPosition:v,column:l}):e&&moveBoundary(v+r,n>0?"start":"end",r)};switch(m){case"ArrowUp":l.preventDefault(),moveVertical(-1);break;case"ArrowDown":l.preventDefault(),moveVertical(1);break;case"ArrowLeft":l.preventDefault(),moveHorizontal(-1);break;case"ArrowRight":l.preventDefault(),moveHorizontal(1);break;case"Home":l.preventDefault(),moveBoundary(v,"start",1);break;case"End":l.preventDefault(),moveBoundary(v,"end",-1);break;case"firstRow":l.preventDefault(),moveBoundary(0,"start",1);break;case"lastRow":l.preventDefault(),moveBoundary(f.length-1,"end",-1);break;case"PageUp":case"PageDown":{l.preventDefault();let e="PageDown"===m?1:-1,r=s.r(a.bodyRef.current?.clientHeight);move(s.z(f,v,r,e,r=>hasCell(r,g)?g:boundaryColumn(r,e>0?"start":"end")))}}}})}}t.d(r,{},{L:keyboardStrategy})},"./src/components/BaseGrid/strategies/mouseStrategy.ts"(e,r,t){var o=t("./src/internal/grid/pointerSelection.ts"),n=t("./src/components/BaseGrid/internal/isGridCellEventOwner.ts");function mouseStrategy({hoverHighlight:e=!0}={}){return{rowSelectionMode:"multiple",getRowProps:()=>({"data-hover-highlight":e}),getCellProps:e=>({onClick(r){!(e.row.disabled||o.S(r))&&n.A(r)&&o.G(r,e,e.colIndex,{rowKey:e.row.key,columnKey:e.column.key})}})}}t.d(r,{},{r:mouseStrategy})},"./src/components/BaseGrid/strategies/selectionStrategies.ts"(e,r,t){var o=t("./src/internal/grid/pointerSelection.ts"),n=t("./src/components/BaseGrid/strategies/composeGridStrategies.ts"),s=t("./src/components/BaseGrid/strategies/keyboardStrategy.ts"),a=t("./src/components/BaseGrid/strategies/mouseStrategy.ts");function rowSelectionStrategy(){return n.K(s.L(),a.r(),{selectionTarget:"row",getRowProps:e=>o.o(e,e.row)})}function cellSelectionStrategy(){return n.K(s.L({allowMultiRowSelection:!1}),a.r({hoverHighlight:!1}),{selectionTarget:"cell"})}function cellRangeSelectionStrategy(){return{...cellSelectionStrategy(),selectionTarget:"range"}}t.d(r,{},{O:rowSelectionStrategy,P:cellRangeSelectionStrategy,_:cellSelectionStrategy})}}]);
//# sourceMappingURL=components-BaseTreeGrid-stories-BaseTreeGrid-stories.31f4af9d.iframe.bundle.js.map