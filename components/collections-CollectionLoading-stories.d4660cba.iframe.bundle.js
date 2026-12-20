"use strict";(globalThis.rspackChunkui_components||=[]).push([[9],{"./src/collections/CollectionLoading.stories.tsx"(e,t,r){r.r(t);var a=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),n=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=r("../ui-base/src/base/BaseTable/BaseTable.tsx"),o=r("../ui-base/src/hooks/useCollectionLoading/useCollectionLoading.ts"),l=r("../ui-base/src/hooks/useBounds/useBounds.ts"),s=r("../ui-base/src/hooks/useVirtualCollection/useVirtualCollection.ts"),d=r("../ui-base/src/hooks/useVirtualCollection/segments.ts"),c=r("../ui-base/src/utilities/inertProps/index.ts"),u=r("./.storybook/Examples.tsx"),m=r("./src/components/Listbox/Listbox.tsx"),p=r("./src/components/Tree/Tree.tsx"),x=r("./src/components/Grid/Grid.tsx"),g=r("./src/components/TreeGrid/TreeGrid.tsx"),h=r("./src/components/Combobox/Combobox.tsx"),b=r("./src/components/Skeleton/Skeleton.tsx"),y=r("./src/components/Table/Table.tsx"),f=r("./src/components/ScrollArea/ScrollArea.tsx");let v=Array.from({length:1e3},(e,t)=>({name:String(t),content:`Record ${t+1}`})),C=[{key:"name",header:()=>"Name",width:240}],k=v.map(e=>({key:e.name,data:void 0,cells:[{columnKey:"name",content:()=>e.content}]})),j={estimateSize:()=>40,overscan:4};function useLoadingExample(){let e,[t,r]=(0,n.useState)(0),[i,o]=(0,n.useState)("initial"),[l,s]=(0,n.useState)(!1);"refresh"===i?e={mode:i,label:"Updating records"}:void 0!==i&&(e={mode:i,label:"initial"===i?"Loading records":"Loading more records",placeholderCount:8});let d=(0,a.jsxs)("div",{children:[(0,a.jsx)("button",{type:"button",onClick:()=>{r(0),o("initial"),s(!1)},children:"Initial"}),(0,a.jsx)("button",{type:"button",onClick:()=>{r(e=>"append"===i?Math.min(e+20,1e3):Math.max(e,20)),o(void 0),s(!1)},children:"Complete"}),(0,a.jsx)("button",{type:"button",disabled:0===t,onClick:()=>{o("refresh"),s(!1)},children:"Refresh"}),(0,a.jsx)("button",{type:"button",disabled:0===t,onClick:()=>{o("append"),s(!1)},children:"Append / retry"}),(0,a.jsx)("button",{type:"button",onClick:()=>{o(void 0),s(!0)},children:"Fail"}),l?(0,a.jsx)("p",{role:"alert",children:"The request failed. Loaded records remain available; retry when ready."}):null]});return{count:t,loading:e,controls:d}}function CollectionLoadingExample(){let{count:e,loading:t,controls:r}=useLoadingExample(),n=v.slice(0,e),i=k.slice(0,e);return(0,a.jsxs)(a.Fragment,{children:[r,(0,a.jsxs)(u.J,{children:[(0,a.jsx)(u.R,{title:"Listbox",children:(0,a.jsx)(m.W,{items:n,loading:t,virtualization:j,style:{height:240},"aria-label":"Listbox records"})}),(0,a.jsx)(u.R,{title:"Tree",children:(0,a.jsx)(p.P,{items:n,loading:t,virtualization:j,style:{height:240},"aria-label":"Tree records"})}),(0,a.jsx)(u.R,{title:"Grid",children:(0,a.jsx)(x.x,{rows:i,columns:C,loading:t,virtualization:j,scrollable:{y:!0,maxBodyHeight:240},"aria-label":"Grid records"})}),(0,a.jsx)(u.R,{title:"Tree grid",children:(0,a.jsx)(g.T,{rows:i,columns:C,loading:t,virtualization:j,scrollable:{y:!0,maxBodyHeight:240},"aria-label":"TreeGrid records"})}),(0,a.jsx)(u.R,{title:"Combobox",children:(0,a.jsx)(h.G,{items:n,loading:t,virtualization:j,"aria-label":"Combobox records",defaultOpen:!0,placeholder:"Choose a record"})})]})]})}let L=[{key:"name",header:()=>"Name",width:144,pinned:"left"},{key:"owner",header:()=>"Owner",width:180},{key:"updated",header:()=>"Updated",width:160},{key:"status",header:()=>"Status",width:112,pinned:"right"}],T=k.slice(0,16).map((e,t)=>({...e,cells:[...e.cells,{columnKey:"owner",content:()=>t%2==0?"Finance":"Operations"},{columnKey:"updated",content:()=>"Today"},{columnKey:"status",content:()=>"Ready"}]}));function PinnedColumnsLoadingExample(){let[e,t]=(0,n.useState)(4),[r,i]=(0,n.useState)(!1),[o,l]=(0,n.useState)(!1),s=e<T.length,d={columns:L,columnOrder:r?["name","updated","owner","status"]:["name","owner","updated","status"],rows:(0,n.useMemo)(()=>T.slice(0,e),[e]),loading:s?{mode:"append",label:"Loading more records",placeholderCount:12}:void 0,virtualization:j,scrollable:{x:!0,y:!0,maxBodyHeight:180}};return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("div",{children:[(0,a.jsx)("button",{type:"button",onClick:()=>i(!r),children:"Reverse center columns"}),(0,a.jsxs)("label",{children:[(0,a.jsx)("input",{type:"checkbox",checked:o,onChange:e=>l(e.currentTarget.checked)}),"Right-to-left layout"]}),(0,a.jsx)("button",{type:"button",disabled:!s,onClick:()=>t(T.length),children:"Complete append"})]}),(0,a.jsxs)("div",{dir:o?"rtl":"ltr",style:{display:"grid",gap:24,maxWidth:480},children:[(0,a.jsx)(x.x,{...d,"aria-label":"Grid records with pinned columns"}),(0,a.jsx)(g.T,{...d,"aria-label":"TreeGrid records with pinned columns"})]})]})}function NativeLoadingExample({table:e=!1}){let{count:t,loading:r,controls:u}=useLoadingExample(),m=o.M({loading:r,count:t}),p=(0,n.useRef)(null),{ref:x,bounds:g}=l.J({box:"border-box"}),[h,C]=(0,n.useState)(null),k=(0,n.useMemo)(()=>[...v.slice(0,t).map((e,t)=>({kind:"record",key:`record:${e.name}`,item:e,index:t})),...m.placeholders],[t,m.placeholders]),j=(0,n.useCallback)(e=>k[e].key,[k]),L=s.P({count:k.length,getItemKey:j,getScrollElement:()=>p.current,estimateSize:()=>40,scrollMargin:e?g?.height??0:0,retainedKeys:null===h?[]:[h-1,h,h+1].filter(e=>e>=0&&e<t).map(e=>`record:${v[e].name}`)}),T=d.S(L.virtualItems,L.totalSize),w=e?"Loading table":"Loading list";return(0,a.jsxs)(a.Fragment,{children:[u,(0,a.jsx)(f.F,{maxHeight:240,viewportRef:p,children:(0,a.jsx)("div",{style:{height:(e?g?.height??0:0)+Math.max(L.totalSize+L.renderOffset,0),overflow:L.renderOffset<0?"clip":"visible"},children:e?(0,a.jsxs)(y.X,{"aria-label":w,...m.busyProps,"aria-rowcount":t+1,"aria-colcount":2,style:{tableLayout:"fixed",width:"100%"},children:[(0,a.jsxs)("colgroup",{children:[(0,a.jsx)("col",{style:{width:"40%"}}),(0,a.jsx)("col",{style:{width:"60%"}})]}),(0,a.jsx)(i.n,{ref:x,children:(0,a.jsxs)(i.D,{"aria-rowindex":1,children:[(0,a.jsx)(i.B,{scope:"col",children:"Record"}),(0,a.jsx)(i.B,{scope:"col",children:"Note"})]})}),(0,a.jsx)(i.G,{style:{transform:0===L.renderOffset?void 0:`translateY(${L.renderOffset}px)`,clipPath:L.renderOffset<0?`inset(${-L.renderOffset}px 0 0 0)`:void 0},children:T.map(e=>{if("gap"===e.kind)return(0,a.jsx)(i.D,{role:"presentation","aria-hidden":!0,children:(0,a.jsx)(i.a,{colSpan:2,style:{height:e.size,padding:0,border:0}})},`gap:${e.start}`);let t=k[e.item.index];return"placeholder"===t.kind?(0,a.jsxs)("tr",{role:"presentation","aria-hidden":!0,...c.D(!0),"data-index":e.item.index,ref:L.getMeasurementRef(e.item.key),children:[(0,a.jsx)(i.a,{children:(0,a.jsx)(b.E,{})}),(0,a.jsx)(i.a,{children:(0,a.jsx)(b.E,{})})]},t.key):(0,a.jsxs)(i.D,{"data-index":e.item.index,"aria-rowindex":t.index+2,ref:L.getMeasurementRef(e.item.key),onFocusCapture:()=>C(t.index),onBlurCapture:e=>{p.current?.contains(e.relatedTarget)||C(null)},children:[(0,a.jsx)(i.a,{children:t.item.content}),(0,a.jsx)(i.a,{children:(0,a.jsx)("input",{"aria-label":`Note ${t.index+1}`})})]},t.key)})})]}):(0,a.jsx)("ul",{"aria-label":w,...m.busyProps,style:{transform:0===L.renderOffset?void 0:`translateY(${L.renderOffset}px)`,margin:0,padding:0,listStyle:"none"},children:T.map(e=>{if("gap"===e.kind)return(0,a.jsx)("li",{role:"presentation","aria-hidden":!0,style:{height:e.size}},`gap:${e.start}`);let r=k[e.item.index];return"placeholder"===r.kind?(0,a.jsx)("li",{role:"presentation","aria-hidden":!0,...c.D(!0),"data-index":e.item.index,ref:L.getMeasurementRef(e.item.key),style:{minHeight:40},children:(0,a.jsx)(b.E,{})},r.key):(0,a.jsxs)("li",{"data-index":e.item.index,"aria-posinset":r.index+1,"aria-setsize":t,ref:L.getMeasurementRef(e.item.key),style:{minHeight:40},onFocusCapture:()=>C(r.index),onBlurCapture:e=>{p.current?.contains(e.relatedTarget)||C(null)},children:[r.item.content," ",(0,a.jsx)("input",{"aria-label":`Note ${r.index+1}`})]},r.key)})})})}),(0,a.jsx)("span",{...m.statusProps,children:m.statusContent})]})}t.default={title:"Collections/Loading",component:CollectionLoadingExample};let w={name:"Loading across widgets",parameters:{docs:{description:{story:"Use the shared controls to compare the loading and loaded presentations."}}}},E={render:()=>(0,a.jsx)(PinnedColumnsLoadingExample,{})},S={render:()=>(0,a.jsx)(NativeLoadingExample,{table:!0})},B={render:()=>(0,a.jsx)(NativeLoadingExample,{})};CollectionLoadingExample.parameters={...CollectionLoadingExample.parameters,docs:{...CollectionLoadingExample.parameters?.docs,source:{originalSource:`function CollectionLoadingExample() {
  const {
    count,
    loading,
    controls
  } = useLoadingExample();
  const records = items.slice(0, count);
  const rows = allRows.slice(0, count);
  return <>\r
      {controls}\r
      <ExampleGrid>\r
        <Example title="Listbox">\r
          <Listbox items={records} loading={loading} virtualization={virtualization} style={{
          height: 240
        }} aria-label="Listbox records" />\r
        </Example>\r
        <Example title="Tree">\r
          <Tree items={records} loading={loading} virtualization={virtualization} style={{
          height: 240
        }} aria-label="Tree records" />\r
        </Example>\r
        <Example title="Grid">\r
          <Grid rows={rows} columns={columns} loading={loading} virtualization={virtualization} scrollable={{
          y: true,
          maxBodyHeight: 240
        }} aria-label="Grid records" />\r
        </Example>\r
        <Example title="Tree grid">\r
          <TreeGrid rows={rows} columns={columns} loading={loading} virtualization={virtualization} scrollable={{
          y: true,
          maxBodyHeight: 240
        }} aria-label="TreeGrid records" />\r
        </Example>\r
        <Example title="Combobox">\r
          <Combobox items={records} loading={loading} virtualization={virtualization} aria-label="Combobox records" defaultOpen placeholder="Choose a record" />\r
        </Example>\r
      </ExampleGrid>\r
    </>;
}`,...CollectionLoadingExample.parameters?.docs?.source}}},NativeLoadingExample.parameters={...NativeLoadingExample.parameters,docs:{...NativeLoadingExample.parameters?.docs,source:{originalSource:`function NativeLoadingExample({
  table = false
}: {
  table?: boolean;
}) {
  const {
    count,
    loading,
    controls
  } = useLoadingExample();
  const loadingState = useCollectionLoading({
    loading,
    count
  });
  const viewport = useRef<HTMLDivElement>(null);
  const {
    ref: headerRef,
    bounds: headerBounds
  } = useBounds<HTMLTableSectionElement>({
    box: 'border-box'
  });
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const entries = useMemo(() => [...items.slice(0, count).map((item, index) => ({
    kind: 'record' as const,
    key: \`record:$\{item.name}\`,
    item,
    index
  })), ...loadingState.placeholders], [count, loadingState.placeholders]);
  const getItemKey = useCallback((index: number) => entries[index].key, [entries]);
  const virtual = useVirtualCollection({
    count: entries.length,
    getItemKey,
    getScrollElement: () => viewport.current,
    estimateSize: () => 40,
    scrollMargin: table ? headerBounds?.height ?? 0 : 0,
    retainedKeys: focusedIndex === null ? [] : [focusedIndex - 1, focusedIndex, focusedIndex + 1].filter(index => index >= 0 && index < count).map(index => \`record:$\{items[index].name}\`)
  });
  const segments = getVirtualCollectionSegments(virtual.virtualItems, virtual.totalSize);
  const name = table ? 'Loading table' : 'Loading list';
  return <>\r
      {controls}\r
      <ScrollArea maxHeight={240} viewportRef={viewport}>\r
        <div style={{
        height: (table ? headerBounds?.height ?? 0 : 0) + Math.max(virtual.totalSize + virtual.renderOffset, 0),
        overflow: virtual.renderOffset < 0 ? 'clip' : 'visible'
      }}>\r
          {table ? <Table aria-label={name} {...loadingState.busyProps} aria-rowcount={count + 1} aria-colcount={2} style={{
          tableLayout: 'fixed',
          width: '100%'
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
                {segments.map(segment => {
              if (segment.kind === 'gap') return <BaseTableRow key={\`gap:$\{segment.start}\`} role="presentation" aria-hidden>\r
                        <BaseTableCell colSpan={2} style={{
                  height: segment.size,
                  padding: 0,
                  border: 0
                }} />\r
                      </BaseTableRow>;
              const entry = entries[segment.item.index];
              if (entry.kind === 'placeholder') return <tr key={entry.key} role="presentation" aria-hidden {...inertProps(true)} data-index={segment.item.index} ref={virtual.getMeasurementRef(segment.item.key)}>\r
                        <BaseTableCell>\r
                          <Skeleton />\r
                        </BaseTableCell>\r
                        <BaseTableCell>\r
                          <Skeleton />\r
                        </BaseTableCell>\r
                      </tr>;
              return <BaseTableRow key={entry.key} data-index={segment.item.index} aria-rowindex={entry.index + 2} ref={virtual.getMeasurementRef(segment.item.key)} onFocusCapture={() => setFocusedIndex(entry.index)} onBlurCapture={event => {
                if (!viewport.current?.contains(event.relatedTarget)) setFocusedIndex(null);
              }}>\r
                      <BaseTableCell>{entry.item.content}</BaseTableCell>\r
                      <BaseTableCell>\r
                        <input aria-label={\`Note $\{entry.index + 1}\`} />\r
                      </BaseTableCell>\r
                    </BaseTableRow>;
            })}\r
              </BaseTableBody>\r
            </Table> : <ul aria-label={name} {...loadingState.busyProps} style={{
          transform: virtual.renderOffset === 0 ? undefined : \`translateY($\{virtual.renderOffset}px)\`,
          margin: 0,
          padding: 0,
          listStyle: 'none'
        }}>\r
              {segments.map(segment => {
            if (segment.kind === 'gap') return <li key={\`gap:$\{segment.start}\`} role="presentation" aria-hidden style={{
              height: segment.size
            }} />;
            const entry = entries[segment.item.index];
            if (entry.kind === 'placeholder') return <li key={entry.key} role="presentation" aria-hidden {...inertProps(true)} data-index={segment.item.index} ref={virtual.getMeasurementRef(segment.item.key)} style={{
              minHeight: 40
            }}>\r
                      <Skeleton />\r
                    </li>;
            return <li key={entry.key} data-index={segment.item.index} aria-posinset={entry.index + 1} aria-setsize={count} ref={virtual.getMeasurementRef(segment.item.key)} style={{
              minHeight: 40
            }} onFocusCapture={() => setFocusedIndex(entry.index)} onBlurCapture={event => {
              if (!viewport.current?.contains(event.relatedTarget)) setFocusedIndex(null);
            }}>\r
                    {entry.item.content} <input aria-label={\`Note $\{entry.index + 1}\`} />\r
                  </li>;
          })}\r
            </ul>}\r
        </div>\r
      </ScrollArea>\r
      <span {...loadingState.statusProps}>{loadingState.statusContent}</span>\r
    </>;
}`,...NativeLoadingExample.parameters?.docs?.source},description:{story:"Caller-owned semantic composition, with no fetching or fake records inside the data model.",...NativeLoadingExample.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Loading across widgets',
  parameters: {
    docs: {
      description: {
        story: 'Use the shared controls to compare the loading and loaded presentations.'
      }
    }
  }
}`,...w.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => <PinnedColumnsLoadingExample />
}`,...E.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <NativeLoadingExample table />
}`,...S.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => <NativeLoadingExample />
}`,...B.parameters?.docs?.source}}},r.d(t,{},{CollectionLoadingExample:CollectionLoadingExample,NativeList:B,NativeLoadingExample:NativeLoadingExample,NativeTable:S,PinnedColumns:E,Widgets:w,__namedExportsOrder:["CollectionLoadingExample","NativeLoadingExample","Widgets","PinnedColumns","NativeTable","NativeList"]})}}]);