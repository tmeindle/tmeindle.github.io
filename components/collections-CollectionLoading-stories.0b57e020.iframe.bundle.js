"use strict";(globalThis.rspackChunkui_components||=[]).push([["9g"],{"./stories/collections/CollectionLoading.stories.tsx"(e,a,t){t.r(a);var n=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),r=t("../ui-base/src/components/BaseTable/BaseTable.tsx"),s=t("../ui-base/src/hooks/useCollectionLoading/useCollectionLoading.ts"),l=t("../ui-base/src/hooks/useBounds/useBounds.ts"),i=t("../ui-base/src/hooks/useVirtualCollection/useVirtualCollection.ts"),d=t("../ui-base/src/hooks/useVirtualCollection/segments.ts"),c=t("../ui-base/src/utilities/inertProps/index.ts"),m=t("./src/components/FlexLayout/FlexLayout.tsx"),u=t("./stories/support/Examples.tsx"),p=t("./src/components/Button/Button.tsx"),x=t("./src/components/Checkbox/Checkbox.tsx"),g=t("./src/components/Label/Label.tsx"),h=t("./src/components/Listbox/Listbox.tsx"),b=t("./src/components/Tree/Tree.tsx"),y=t("./src/components/Grid/Grid.tsx"),f=t("./src/components/TreeGrid/TreeGrid.tsx"),w=t("./src/components/Combobox/Combobox.tsx"),v=t("./src/components/Skeleton/Skeleton.tsx"),j=t("./src/components/Table/Table.tsx"),L=t("./src/components/ScrollArea/ScrollArea.tsx"),C=t("./src/components/TextInput/TextInput.tsx"),k=t("./stories/collections/useRecordNotes.ts");let T=Array.from({length:1e3},(e,a)=>({name:String(a),content:`Record ${a+1}`})),S=[{kind:"leaf",key:"name",header:()=>"Name",width:240}],E=T.map(e=>({key:e.name,data:void 0,cells:[{columnKey:"name",content:()=>e.content}]})),B={estimateSize:()=>40,overscan:4};function useLoadingExample(){let e,[a,t]=(0,o.useState)(0),[r,s]=(0,o.useState)("initial"),[l,i]=(0,o.useState)();function start(e){"initial"===e&&t(0),s(e),i(void 0)}"refresh"===r?e={mode:r,label:"Updating records"}:void 0!==r&&(e={mode:r,label:"initial"===r?"Loading records":"Loading more records",placeholderCount:8});let d=(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(m.A,{gap:"xs",wrap:!0,children:[(0,n.jsx)(p.$,{onClick:()=>start("initial"),children:"Initial"}),(0,n.jsx)(p.$,{disabled:void 0===r,onClick:()=>{t(e=>"append"===r?Math.min(e+20,T.length):Math.max(e,20)),s(void 0)},children:"Complete"}),(0,n.jsx)(p.$,{disabled:0===a,onClick:()=>start("refresh"),children:"Refresh"}),(0,n.jsx)(p.$,{disabled:0===a,onClick:()=>start("append"),children:"Append"}),(0,n.jsx)(p.$,{disabled:void 0===r,onClick:()=>{i(r),s(void 0)},children:"Fail"}),(0,n.jsx)(p.$,{disabled:void 0===l,onClick:()=>{void 0!==l&&start(l)},children:"Retry"})]}),void 0!==l&&(0,n.jsxs)("p",{role:"alert",children:["initial"===l?"No records loaded.":"The request failed. Loaded records remain available."," ","Retry when ready."]})]});return{count:a,loading:e,controls:d}}function CollectionLoadingExample(){let{count:e,loading:a,controls:t}=useLoadingExample(),o=T.slice(0,e),r=E.slice(0,e);return(0,n.jsxs)(n.Fragment,{children:[t,(0,n.jsxs)(u.J,{children:[(0,n.jsx)(u.R,{title:"Listbox",children:(0,n.jsx)(h.W,{items:o,loading:a,virtualization:B,style:{height:240},"aria-label":"Listbox records"})}),(0,n.jsx)(u.R,{title:"Tree",children:(0,n.jsx)(b.P,{items:o,loading:a,virtualization:B,style:{height:240},"aria-label":"Tree records"})}),(0,n.jsx)(u.R,{title:"Grid",children:(0,n.jsx)(y.x,{rows:r,columns:S,loading:a,virtualization:B,scrollable:{y:!0,maxBodyHeight:240},"aria-label":"Grid records"})}),(0,n.jsx)(u.R,{title:"Tree grid",children:(0,n.jsx)(f.T,{rows:r,columns:S,loading:a,virtualization:B,scrollable:{y:!0,maxBodyHeight:240},"aria-label":"TreeGrid records"})}),(0,n.jsx)(u.R,{title:"Combobox",children:(0,n.jsx)(w.G,{items:o,loading:a,virtualization:B,"aria-label":"Combobox records",defaultOpen:!0,placeholder:"Choose a record"})})]})]})}let z=[{kind:"leaf",key:"name",header:()=>"Name",width:144,pinned:"left"},{kind:"leaf",key:"owner",header:()=>"Owner",width:180},{kind:"leaf",key:"updated",header:()=>"Updated",width:160},{kind:"leaf",key:"status",header:()=>"Status",width:112,pinned:"right"}],R=E.slice(0,16).map((e,a)=>({...e,cells:[...e.cells,{columnKey:"owner",content:()=>a%2==0?"Finance":"Operations"},{columnKey:"updated",content:()=>"Today"},{columnKey:"status",content:()=>"Ready"}]}));function PinnedColumnsLoadingExample(){let e=(0,o.useId)(),[a,t]=(0,o.useState)(4),[r,s]=(0,o.useState)(!1),[l,i]=(0,o.useState)(!1),d=a<R.length,c={columns:z,columnOrder:r?["name","updated","owner","status"]:["name","owner","updated","status"],rows:(0,o.useMemo)(()=>R.slice(0,a),[a]),loading:d?{mode:"append",label:"Loading more records",placeholderCount:12}:void 0,virtualization:B,scrollable:{x:!0,y:!0,maxBodyHeight:180}};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(m.A,{align:"center",gap:"xs",wrap:!0,children:[(0,n.jsx)(p.$,{onClick:()=>s(!r),children:"Reverse center columns"}),(0,n.jsx)(x.S,{id:e,checked:l,onChange:e=>i(e.currentTarget.checked)}),(0,n.jsx)(g.J,{htmlFor:e,children:"Right-to-left layout"}),(0,n.jsx)(p.$,{disabled:!d,onClick:()=>t(R.length),children:"Complete append"})]}),(0,n.jsxs)("div",{dir:l?"rtl":"ltr",style:{display:"grid",gridTemplateColumns:"minmax(0, 1fr)",gap:24,maxWidth:480},children:[(0,n.jsx)(y.x,{...c,"aria-label":"Grid records with pinned columns"}),(0,n.jsx)(f.T,{...c,"aria-label":"TreeGrid records with pinned columns"})]})]})}function NativeLoadingExample({table:e=!1}){let a=k.y(),{count:t,loading:m,controls:u}=useLoadingExample(),p=s.M({loading:m,count:t}),x=(0,o.useRef)(null),{ref:g,bounds:h}=l.J({box:"border-box"}),[b,y]=(0,o.useState)(null),f=(0,o.useMemo)(()=>[...T.slice(0,t).map((e,a)=>({kind:"record",key:`record:${e.name}`,item:e,index:a})),...p.placeholders],[t,p.placeholders]),w=(0,o.useCallback)(e=>f[e].key,[f]),S=i.P({count:f.length,getItemKey:w,getScrollElement:()=>x.current,estimateSize:()=>40,scrollMargin:e?h?.height??0:0,retainedKeys:null===b?[]:[b-1,b,b+1].filter(e=>e>=0&&e<t).map(e=>`record:${T[e].name}`)}),E=d.S(S.virtualItems,S.totalSize),B=e?"Loading table":"Loading list";return(0,n.jsxs)(n.Fragment,{children:[u,(0,n.jsx)(L.F,{maxHeight:240,viewportRef:x,children:(0,n.jsx)("div",{style:{height:(e?h?.height??0:0)+Math.max(S.totalSize+S.renderOffset,0),overflow:S.renderOffset<0?"clip":"visible"},children:e?(0,n.jsxs)(j.X,{"aria-label":B,...p.busyProps,"aria-rowcount":t+1,"aria-colcount":2,style:{tableLayout:"fixed",width:"100%"},children:[(0,n.jsxs)("colgroup",{children:[(0,n.jsx)("col",{style:{width:"40%"}}),(0,n.jsx)("col",{style:{width:"60%"}})]}),(0,n.jsx)(r.n,{ref:g,children:(0,n.jsxs)(r.D,{"aria-rowindex":1,children:[(0,n.jsx)(r.B,{scope:"col",children:"Record"}),(0,n.jsx)(r.B,{scope:"col",children:"Note"})]})}),(0,n.jsx)(r.G,{style:{transform:0===S.renderOffset?void 0:`translateY(${S.renderOffset}px)`,clipPath:S.renderOffset<0?`inset(${-S.renderOffset}px 0 0 0)`:void 0},children:E.map(e=>{if("gap"===e.kind)return(0,n.jsx)(r.D,{role:"presentation","aria-hidden":!0,children:(0,n.jsx)(r.a,{colSpan:2,style:{height:e.size,padding:0,border:0}})},`gap:${e.start}`);let t=f[e.item.index];return"placeholder"===t.kind?(0,n.jsxs)("tr",{role:"presentation","aria-hidden":!0,...c.D(!0),"data-index":e.item.index,ref:S.getMeasurementRef(e.item.key),children:[(0,n.jsx)(r.a,{children:(0,n.jsx)(v.E,{})}),(0,n.jsx)(r.a,{children:(0,n.jsx)(v.E,{})})]},t.key):(0,n.jsxs)(r.D,{"data-index":e.item.index,"aria-rowindex":t.index+2,ref:S.getMeasurementRef(e.item.key),onFocusCapture:()=>y(t.index),onBlurCapture:e=>{x.current?.contains(e.relatedTarget)||y(null)},children:[(0,n.jsx)(r.a,{children:t.item.content}),(0,n.jsx)(r.a,{children:(0,n.jsx)(C.k,{...a(t.item.name,`Note ${t.index+1}`)})})]},t.key)})})]}):(0,n.jsx)("ul",{"aria-label":B,...p.busyProps,style:{transform:0===S.renderOffset?void 0:`translateY(${S.renderOffset}px)`,margin:0,padding:0,listStyle:"none"},children:E.map(e=>{if("gap"===e.kind)return(0,n.jsx)("li",{role:"presentation","aria-hidden":!0,style:{height:e.size}},`gap:${e.start}`);let o=f[e.item.index];return"placeholder"===o.kind?(0,n.jsx)("li",{role:"presentation","aria-hidden":!0,...c.D(!0),"data-index":e.item.index,ref:S.getMeasurementRef(e.item.key),style:{minHeight:40},children:(0,n.jsx)(v.E,{})},o.key):(0,n.jsxs)("li",{"data-index":e.item.index,"aria-posinset":o.index+1,"aria-setsize":t,ref:S.getMeasurementRef(e.item.key),style:{minHeight:40},onFocusCapture:()=>y(o.index),onBlurCapture:e=>{x.current?.contains(e.relatedTarget)||y(null)},children:[o.item.content," ",(0,n.jsx)(C.k,{...a(o.item.name,`Note ${o.index+1}`)})]},o.key)})})})}),(0,n.jsx)("span",{...p.statusProps,children:p.statusContent})]})}a.default={title:"Collections/Loading",component:CollectionLoadingExample};let G={name:"Loading across widgets",parameters:{docs:{description:{story:"Use the shared controls to compare the loading and loaded presentations."}}}},I={render:()=>(0,n.jsx)(PinnedColumnsLoadingExample,{})},O={render:()=>(0,n.jsx)(NativeLoadingExample,{table:!0})},N={render:()=>(0,n.jsx)(NativeLoadingExample,{})};CollectionLoadingExample.parameters={...CollectionLoadingExample.parameters,docs:{...CollectionLoadingExample.parameters?.docs,source:{originalSource:`function CollectionLoadingExample() {
  const { count, loading, controls } = useLoadingExample();
  const records = items.slice(0, count);
  const rows = allRows.slice(0, count);
  return (
    <>
      {controls}
      <ExampleGrid>
        <Example title="Listbox">
          <Listbox
            items={records}
            loading={loading}
            virtualization={virtualization}
            style={{ height: 240 }}
            aria-label="Listbox records"
          />
        </Example>
        <Example title="Tree">
          <Tree
            items={records}
            loading={loading}
            virtualization={virtualization}
            style={{ height: 240 }}
            aria-label="Tree records"
          />
        </Example>
        <Example title="Grid">
          <Grid
            rows={rows}
            columns={columns}
            loading={loading}
            virtualization={virtualization}
            scrollable={{ y: true, maxBodyHeight: 240 }}
            aria-label="Grid records"
          />
        </Example>
        <Example title="Tree grid">
          <TreeGrid
            rows={rows}
            columns={columns}
            loading={loading}
            virtualization={virtualization}
            scrollable={{ y: true, maxBodyHeight: 240 }}
            aria-label="TreeGrid records"
          />
        </Example>
        <Example title="Combobox">
          <Combobox
            items={records}
            loading={loading}
            virtualization={virtualization}
            aria-label="Combobox records"
            defaultOpen
            placeholder="Choose a record"
          />
        </Example>
      </ExampleGrid>
    </>
  );
}`,...CollectionLoadingExample.parameters?.docs?.source}}},NativeLoadingExample.parameters={...NativeLoadingExample.parameters,docs:{...NativeLoadingExample.parameters?.docs,source:{originalSource:`function NativeLoadingExample({ table = false }: { table?: boolean }) {
  const noteProps = useRecordNotes();
  const { count, loading, controls } = useLoadingExample();
  const loadingState = useCollectionLoading({ loading, count });
  const viewport = useRef<HTMLDivElement>(null);
  const { ref: headerRef, bounds: headerBounds } = useBounds<HTMLTableSectionElement>({ box: 'border-box' });
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const entries = useMemo(
    () => [
      ...items
        .slice(0, count)
        .map((item, index) => ({ kind: 'record' as const, key: \`record:$\{item.name}\`, item, index })),
      ...loadingState.placeholders,
    ],
    [count, loadingState.placeholders],
  );
  const getItemKey = useCallback((index: number) => entries[index].key, [entries]);
  const virtual = useVirtualCollection({
    count: entries.length,
    getItemKey,
    getScrollElement: () => viewport.current,
    estimateSize: () => 40,
    scrollMargin: table ? (headerBounds?.height ?? 0) : 0,
    retainedKeys:
      focusedIndex === null
        ? []
        : [focusedIndex - 1, focusedIndex, focusedIndex + 1]
            .filter((index) => index >= 0 && index < count)
            .map((index) => \`record:$\{items[index].name}\`),
  });
  const segments = getVirtualCollectionSegments(virtual.virtualItems, virtual.totalSize);
  const name = table ? 'Loading table' : 'Loading list';
  return (
    <>
      {controls}
      <ScrollArea maxHeight={240} viewportRef={viewport}>
        <div
          style={{
            height: (table ? (headerBounds?.height ?? 0) : 0) + Math.max(virtual.totalSize + virtual.renderOffset, 0),
            overflow: virtual.renderOffset < 0 ? 'clip' : 'visible',
          }}
        >
          {table ? (
            <Table
              aria-label={name}
              {...loadingState.busyProps}
              aria-rowcount={count + 1}
              aria-colcount={2}
              style={{ tableLayout: 'fixed', width: '100%' }}
            >
              <colgroup>
                <col style={{ width: '40%' }} />
                <col style={{ width: '60%' }} />
              </colgroup>
              <BaseTableHead ref={headerRef}>
                <BaseTableRow aria-rowindex={1}>
                  <BaseTableHeaderCell scope="col">Record</BaseTableHeaderCell>
                  <BaseTableHeaderCell scope="col">Note</BaseTableHeaderCell>
                </BaseTableRow>
              </BaseTableHead>
              <BaseTableBody
                style={{
                  transform: virtual.renderOffset === 0 ? undefined : \`translateY($\{virtual.renderOffset}px)\`,
                  clipPath: virtual.renderOffset < 0 ? \`inset($\{-virtual.renderOffset}px 0 0 0)\` : undefined,
                }}
              >
                {segments.map((segment) => {
                  if (segment.kind === 'gap')
                    return (
                      <BaseTableRow key={\`gap:$\{segment.start}\`} role="presentation" aria-hidden>
                        <BaseTableCell colSpan={2} style={{ height: segment.size, padding: 0, border: 0 }} />
                      </BaseTableRow>
                    );
                  const entry = entries[segment.item.index];
                  if (entry.kind === 'placeholder')
                    return (
                      <tr
                        key={entry.key}
                        role="presentation"
                        aria-hidden
                        {...inertProps(true)}
                        data-index={segment.item.index}
                        ref={virtual.getMeasurementRef(segment.item.key)}
                      >
                        <BaseTableCell>
                          <Skeleton />
                        </BaseTableCell>
                        <BaseTableCell>
                          <Skeleton />
                        </BaseTableCell>
                      </tr>
                    );
                  return (
                    <BaseTableRow
                      key={entry.key}
                      data-index={segment.item.index}
                      aria-rowindex={entry.index + 2}
                      ref={virtual.getMeasurementRef(segment.item.key)}
                      onFocusCapture={() => setFocusedIndex(entry.index)}
                      onBlurCapture={(event) => {
                        if (!viewport.current?.contains(event.relatedTarget)) setFocusedIndex(null);
                      }}
                    >
                      <BaseTableCell>{entry.item.content}</BaseTableCell>
                      <BaseTableCell>
                        <TextInput {...noteProps(entry.item.name, \`Note $\{entry.index + 1}\`)} />
                      </BaseTableCell>
                    </BaseTableRow>
                  );
                })}
              </BaseTableBody>
            </Table>
          ) : (
            <ul
              aria-label={name}
              {...loadingState.busyProps}
              style={{
                transform: virtual.renderOffset === 0 ? undefined : \`translateY($\{virtual.renderOffset}px)\`,
                margin: 0,
                padding: 0,
                listStyle: 'none',
              }}
            >
              {segments.map((segment) => {
                if (segment.kind === 'gap')
                  return (
                    <li key={\`gap:$\{segment.start}\`} role="presentation" aria-hidden style={{ height: segment.size }} />
                  );
                const entry = entries[segment.item.index];
                if (entry.kind === 'placeholder')
                  return (
                    <li
                      key={entry.key}
                      role="presentation"
                      aria-hidden
                      {...inertProps(true)}
                      data-index={segment.item.index}
                      ref={virtual.getMeasurementRef(segment.item.key)}
                      style={{ minHeight: 40 }}
                    >
                      <Skeleton />
                    </li>
                  );
                return (
                  <li
                    key={entry.key}
                    data-index={segment.item.index}
                    aria-posinset={entry.index + 1}
                    aria-setsize={count}
                    ref={virtual.getMeasurementRef(segment.item.key)}
                    style={{ minHeight: 40 }}
                    onFocusCapture={() => setFocusedIndex(entry.index)}
                    onBlurCapture={(event) => {
                      if (!viewport.current?.contains(event.relatedTarget)) setFocusedIndex(null);
                    }}
                  >
                    {entry.item.content} <TextInput {...noteProps(entry.item.name, \`Note $\{entry.index + 1}\`)} />
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </ScrollArea>
      <span {...loadingState.statusProps}>{loadingState.statusContent}</span>
    </>
  );
}`,...NativeLoadingExample.parameters?.docs?.source},description:{story:"Caller-owned semantic composition, with no fetching or fake records inside the data model.",...NativeLoadingExample.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Loading across widgets',
  parameters: {
    docs: { description: { story: 'Use the shared controls to compare the loading and loaded presentations.' } },
  },
}`,...G.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:"{ render: () => <PinnedColumnsLoadingExample /> }",...I.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:"{ render: () => <NativeLoadingExample table /> }",...O.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:"{ render: () => <NativeLoadingExample /> }",...N.parameters?.docs?.source}}},t.d(a,{},{CollectionLoadingExample:CollectionLoadingExample,NativeList:N,NativeLoadingExample:NativeLoadingExample,NativeTable:O,PinnedColumns:I,Widgets:G,__namedExportsOrder:["CollectionLoadingExample","NativeLoadingExample","Widgets","PinnedColumns","NativeTable","NativeList"]})},"./src/components/FlexLayout/FlexLayout.tsx"(e,a,t){t.d(a,{A:()=>i});var n=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),r=t("../ui-base/src/utilities/forwardRef/index.ts"),s=t("./src/components/FlexLayout/internal/layout.ts"),l={root:"root-voPzDou4dG",fullWidth:"fullWidth-i9yNiuqyVI","row-gap-none":"row-gap-none-sqpsaN943U",rowGapNone:"row-gap-none-sqpsaN943U","column-gap-none":"column-gap-none-HRmed2jZ_m",columnGapNone:"column-gap-none-HRmed2jZ_m","row-gap-5xs":"row-gap-5xs-Vj83v5zldc",rowGap5Xs:"row-gap-5xs-Vj83v5zldc","column-gap-5xs":"column-gap-5xs-T__4mu9DW0",columnGap5Xs:"column-gap-5xs-T__4mu9DW0","row-gap-4xs":"row-gap-4xs-YUaV4wNWVH",rowGap4Xs:"row-gap-4xs-YUaV4wNWVH","column-gap-4xs":"column-gap-4xs-vsfd3sMKkw",columnGap4Xs:"column-gap-4xs-vsfd3sMKkw","row-gap-3xs":"row-gap-3xs-uZvajOiX6Q",rowGap3Xs:"row-gap-3xs-uZvajOiX6Q","column-gap-3xs":"column-gap-3xs-wVnTfzp3qo",columnGap3Xs:"column-gap-3xs-wVnTfzp3qo","row-gap-2xs":"row-gap-2xs-K4IERvMOvc",rowGap2Xs:"row-gap-2xs-K4IERvMOvc","column-gap-2xs":"column-gap-2xs-o4IpnOeNdU",columnGap2Xs:"column-gap-2xs-o4IpnOeNdU","row-gap-xs":"row-gap-xs-uz7Ms8bxDo",rowGapXs:"row-gap-xs-uz7Ms8bxDo","column-gap-xs":"column-gap-xs-edQrL1zmgV",columnGapXs:"column-gap-xs-edQrL1zmgV","row-gap-sm":"row-gap-sm-CEagrpZIp6",rowGapSm:"row-gap-sm-CEagrpZIp6","column-gap-sm":"column-gap-sm-s7b1mK089w",columnGapSm:"column-gap-sm-s7b1mK089w","row-gap-md":"row-gap-md-Z7Y7Jm4cWo",rowGapMd:"row-gap-md-Z7Y7Jm4cWo","column-gap-md":"column-gap-md-qbCZocegb4",columnGapMd:"column-gap-md-qbCZocegb4","row-gap-lg":"row-gap-lg-IH99NBbaic",rowGapLg:"row-gap-lg-IH99NBbaic","column-gap-lg":"column-gap-lg-Z4A1PqEb05",columnGapLg:"column-gap-lg-Z4A1PqEb05","row-gap-xl":"row-gap-xl-X3DsR_6O8D",rowGapXl:"row-gap-xl-X3DsR_6O8D","column-gap-xl":"column-gap-xl-J0F1LWDJxa",columnGapXl:"column-gap-xl-J0F1LWDJxa","row-gap-2xl":"row-gap-2xl-GLraiV2495",rowGap2Xl:"row-gap-2xl-GLraiV2495","column-gap-2xl":"column-gap-2xl-KY2OUa48Wq",columnGap2Xl:"column-gap-2xl-KY2OUa48Wq","row-gap-3xl":"row-gap-3xl-oPeRvyS2i7",rowGap3Xl:"row-gap-3xl-oPeRvyS2i7","column-gap-3xl":"column-gap-3xl-xS7aHP_Xtq",columnGap3Xl:"column-gap-3xl-xS7aHP_Xtq","row-gap-4xl":"row-gap-4xl-iYkpKu8mww",rowGap4Xl:"row-gap-4xl-iYkpKu8mww","column-gap-4xl":"column-gap-4xl-B37cx4O01u",columnGap4Xl:"column-gap-4xl-B37cx4O01u","row-gap-5xl":"row-gap-5xl-Qh8dU5IE1I",rowGap5Xl:"row-gap-5xl-Qh8dU5IE1I","column-gap-5xl":"column-gap-5xl-tDrWlCWSDw",columnGap5Xl:"column-gap-5xl-tDrWlCWSDw","align-start":"align-start-XiDlhmpie8",alignStart:"align-start-XiDlhmpie8","align-center":"align-center-XsDQjgfxGi",alignCenter:"align-center-XsDQjgfxGi","align-end":"align-end-mIJYJpAImi",alignEnd:"align-end-mIJYJpAImi","align-stretch":"align-stretch-KKOmaplJA8",alignStretch:"align-stretch-KKOmaplJA8","align-baseline":"align-baseline-BgYO61HS7_",alignBaseline:"align-baseline-BgYO61HS7_","justify-start":"justify-start-V5hdoMAPKY",justifyStart:"justify-start-V5hdoMAPKY","justify-center":"justify-center-DZ7QvS_99z",justifyCenter:"justify-center-DZ7QvS_99z","justify-end":"justify-end-K9wdCu_4lo",justifyEnd:"justify-end-K9wdCu_4lo","justify-space-between":"justify-space-between-DCsIkaBLPA",justifySpaceBetween:"justify-space-between-DCsIkaBLPA","justify-space-around":"justify-space-around-OYkkD_Ak5a",justifySpaceAround:"justify-space-around-OYkkD_Ak5a","justify-space-evenly":"justify-space-evenly-pv_0P8_J4v",justifySpaceEvenly:"justify-space-evenly-pv_0P8_J4v",inline:"inline-JRaqdnI8Bc",column:"column-Jr1Fh_ERqZ",wrap:"wrap-xgSD2X5xru"};let i=r.R(function FlexLayoutRender({ref:e,direction:a="row",wrap:t,...r}){let i=o.A("column"===a&&l.column,t&&l.wrap);return(0,n.jsx)("div",{ref:e,...s.B(r,l,i)})})},"./src/components/Label/Label.tsx"(e,a,t){t.d(a,{J:()=>i});var n=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),r=t("../ui-base/src/utilities/forwardRef/index.ts"),s=t("../ui-base/src/components/BaseLabel/BaseLabel.tsx"),l={label:"label-TQerEk4veq","size-sm":"size-sm-WaPKIoLcic",sizeSm:"size-sm-WaPKIoLcic","size-md":"size-md-YWa23V4AXQ",sizeMd:"size-md-YWa23V4AXQ","size-lg":"size-lg-LQQu2O1vIo",sizeLg:"size-lg-LQQu2O1vIo",disabled:"disabled-LMn5zY1TLg",error:"error-na6UAiINQO"};let i=r.R(function LabelRender({ref:e,size:a="md",disabled:t=!1,error:r=!1,className:i,style:d,...c}){let m=o.A(l.label,l[`size-${a}`],t&&l.disabled,r&&l.error,i);return(0,n.jsx)(s.y,{...c,ref:e,className:m,style:d})})}}]);