"use strict";(globalThis.rspackChunkui_components||=[]).push([["bw"],{"./src/collections/VirtualCollection.stories.tsx"(e,r,t){t.r(r);var a=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),l=t("../ui-base/src/base/BaseTable/BaseTable.tsx"),o=t("../ui-base/src/hooks/useBounds/useBounds.ts"),i=t("../ui-base/src/hooks/useVirtualCollection/useVirtualCollection.ts"),n=t("../ui-base/src/hooks/useVirtualCollection/segments.ts"),d=t("./.storybook/Examples.tsx"),c=t("./src/components/Listbox/Listbox.tsx"),u=t("./src/components/Tree/Tree.tsx"),m=t("./src/components/Grid/Grid.tsx"),x=t("./src/components/TreeGrid/TreeGrid.tsx"),b=t("./src/components/Combobox/Combobox.tsx"),p=t("./src/components/Table/Table.tsx"),h=t("./src/components/ScrollArea/ScrollArea.tsx");let g=Array.from({length:1e4},(e,r)=>({name:String(r),content:`Record ${r+1}`})),estimateTableRow=()=>44,f={estimateSize:()=>36,overscan:4},T=[{key:"name",header:()=>"Name",width:240}],v=g.map(e=>({key:e.name,data:void 0,cells:[{columnKey:"name",content:()=>e.content}]}));function VirtualTableExample(){let e=(0,s.useRef)(null),{ref:r,bounds:t}=o.J({box:"border-box"}),[d,c]=(0,s.useState)(null),u=null===d?[]:[d-1,d,d+1].filter(e=>e>=0&&e<g.length).map(String),m=(0,s.useCallback)(e=>g[e].name,[]),x=i.P({count:g.length,getItemKey:m,getScrollElement:()=>e.current,estimateSize:estimateTableRow,overscan:4,retainedKeys:u,scrollMargin:t?.height??0});return(0,a.jsx)(h.F,{maxHeight:300,viewportRef:e,children:(0,a.jsx)("div",{style:{height:(t?.height??0)+Math.max(x.totalSize+x.renderOffset,0),overflow:x.renderOffset<0?"clip":"visible"},children:(0,a.jsxs)(p.X,{"aria-label":"Editable records","aria-rowcount":g.length+1,"aria-colcount":2,style:{tableLayout:"fixed",width:"100%",borderCollapse:"collapse"},children:[(0,a.jsxs)("colgroup",{children:[(0,a.jsx)("col",{style:{width:"40%"}}),(0,a.jsx)("col",{style:{width:"60%"}})]}),(0,a.jsx)(l.n,{ref:r,children:(0,a.jsxs)(l.D,{"aria-rowindex":1,children:[(0,a.jsx)(l.B,{scope:"col",children:"Record"}),(0,a.jsx)(l.B,{scope:"col",children:"Note"})]})}),(0,a.jsx)(l.G,{style:{transform:0===x.renderOffset?void 0:`translateY(${x.renderOffset}px)`,clipPath:x.renderOffset<0?`inset(${-x.renderOffset}px 0 0 0)`:void 0},children:n.S(x.virtualItems,x.totalSize).map(r=>"gap"===r.kind?(0,a.jsx)(l.D,{role:"presentation","aria-hidden":!0,children:(0,a.jsx)(l.a,{colSpan:2,style:{height:r.size,padding:0,border:0}})},`gap:${r.start}`):(0,a.jsxs)(l.D,{"aria-rowindex":r.item.index+2,"data-index":r.item.index,ref:x.getMeasurementRef(r.item.key),onFocusCapture:()=>c(r.item.index),onBlurCapture:r=>{e.current?.contains(r.relatedTarget)||c(null)},children:[(0,a.jsx)(l.a,{children:g[r.item.index].content}),(0,a.jsx)(l.a,{children:(0,a.jsx)("input",{"aria-label":`Note for record ${r.item.index+1}`})})]},r.item.key))})]})})})}r.default={title:"Collections/Virtualization",component:function CollectionsExample(){return(0,a.jsxs)(d.J,{children:[(0,a.jsx)(d.R,{title:"Listbox",children:(0,a.jsx)(c.W,{"aria-label":"Records",items:g,virtualization:f,style:{height:240}})}),(0,a.jsx)(d.R,{title:"Tree",children:(0,a.jsx)(u.P,{"aria-label":"Hierarchy",items:[{name:"root",content:"Records",items:g}],defaultExpandedSections:{root:!0},virtualization:f,style:{height:240}})}),(0,a.jsx)(d.R,{title:"Grid",children:(0,a.jsx)(m.x,{"aria-label":"Grid records",rows:v,columns:T,virtualization:f,scrollable:{y:!0,maxBodyHeight:240}})}),(0,a.jsx)(d.R,{title:"Tree grid",children:(0,a.jsx)(x.T,{"aria-label":"TreeGrid records",rows:v,columns:T,virtualization:f,scrollable:{y:!0,maxBodyHeight:240}})}),(0,a.jsx)(d.R,{title:"Combobox",children:(0,a.jsx)(b.G,{"aria-label":"Choose a record",items:g,virtualization:f,placeholder:"Choose a record"})})]})}};let y={name:"10,000 records across widgets",parameters:{docs:{description:{story:"Scroll the lists and grids or open the combobox to browse the same collection."}}}},w={render:()=>(0,a.jsx)(VirtualTableExample,{})};VirtualTableExample.parameters={...VirtualTableExample.parameters,docs:{...VirtualTableExample.parameters?.docs,source:{originalSource:`function VirtualTableExample() {
  const viewport = useRef<HTMLDivElement>(null);
  const {
    ref: headerRef,
    bounds: headerBounds
  } = useBounds<HTMLTableSectionElement>({
    box: 'border-box'
  });
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const retainedKeys = focusedIndex === null ? [] : [focusedIndex - 1, focusedIndex, focusedIndex + 1].filter(index => index >= 0 && index < items.length).map(String);
  const getItemKey = useCallback((index: number) => items[index].name, []);
  const virtual = useVirtualCollection({
    count: items.length,
    getItemKey,
    getScrollElement: () => viewport.current,
    estimateSize: estimateTableRow,
    overscan: 4,
    retainedKeys,
    scrollMargin: headerBounds?.height ?? 0
  });
  return <ScrollArea maxHeight={300} viewportRef={viewport}>\r
      <div style={{
      height: (headerBounds?.height ?? 0) + Math.max(virtual.totalSize + virtual.renderOffset, 0),
      overflow: virtual.renderOffset < 0 ? 'clip' : 'visible'
    }}>\r
        <Table aria-label="Editable records" aria-rowcount={items.length + 1} aria-colcount={2} style={{
        tableLayout: 'fixed',
        width: '100%',
        borderCollapse: 'collapse'
      }}>\r
          <colgroup>\r
            <col style={{
            width: '40%'
          }} />\r
            <col style={{
            width: '60%'
          }} />\r
          </colgroup>\r
          <BaseTableHead ref={headerRef}>\r
            <BaseTableRow aria-rowindex={1}>\r
              <BaseTableHeaderCell scope="col">Record</BaseTableHeaderCell>\r
              <BaseTableHeaderCell scope="col">Note</BaseTableHeaderCell>\r
            </BaseTableRow>\r
          </BaseTableHead>\r
          <BaseTableBody style={{
          transform: virtual.renderOffset === 0 ? undefined : \`translateY($\{virtual.renderOffset}px)\`,
          clipPath: virtual.renderOffset < 0 ? \`inset($\{-virtual.renderOffset}px 0 0 0)\` : undefined
        }}>\r
            {getVirtualCollectionSegments(virtual.virtualItems, virtual.totalSize).map(segment => segment.kind === 'gap' ? <BaseTableRow key={\`gap:$\{segment.start}\`} role="presentation" aria-hidden>\r
                  <BaseTableCell colSpan={2} style={{
              height: segment.size,
              padding: 0,
              border: 0
            }} />\r
                </BaseTableRow> : <BaseTableRow key={segment.item.key} aria-rowindex={segment.item.index + 2} data-index={segment.item.index} ref={virtual.getMeasurementRef(segment.item.key)} onFocusCapture={() => setFocusedIndex(segment.item.index)} onBlurCapture={event => {
            if (!viewport.current?.contains(event.relatedTarget)) setFocusedIndex(null);
          }}>\r
                  <BaseTableCell>{items[segment.item.index].content}</BaseTableCell>\r
                  <BaseTableCell>\r
                    <input aria-label={\`Note for record $\{segment.item.index + 1}\`} />\r
                  </BaseTableCell>\r
                </BaseTableRow>)}\r
          </BaseTableBody>\r
        </Table>\r
      </div>\r
    </ScrollArea>;
}`,...VirtualTableExample.parameters?.docs?.source},description:{story:"Native Table composition retains focused rows and their neighbours for sequential Tab traversal.",...VirtualTableExample.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: '10,000 records across widgets',
  parameters: {
    docs: {
      description: {
        story: 'Scroll the lists and grids or open the combobox to browse the same collection.'
      }
    }
  }
}`,...y.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => <VirtualTableExample />
}`,...w.parameters?.docs?.source}}},t.d(r,{},{NativeTable:w,VirtualTableExample:VirtualTableExample,Widgets:y,__namedExportsOrder:["VirtualTableExample","Widgets","NativeTable"]})}}]);