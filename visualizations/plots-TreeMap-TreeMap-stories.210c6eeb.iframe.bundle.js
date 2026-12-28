"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["f8"],{"./src/plots/TreeMap/TreeMap.stories.tsx"(e,a,l){l.r(a),l.d(a,{CustomPaddingTreeMap:()=>O,DifferentTilingMethods:()=>w,HierarchicalTreeMap:()=>x,InteractiveTreeMap:()=>S,IrregularDepthHierarchy:()=>D,LargeDatasetTreeMap:()=>j,ParentLeafStyling:()=>I,ParentNodeStyling:()=>W,SimpleTreeMap:()=>M,StockPortfolioTreeMap:()=>b,WithLabelLayer:()=>T,__namedExportsOrder:()=>L,default:()=>k});var r=l("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),t=l("./node_modules/.pnpm/d3-hierarchy@3.1.3/node_modules/d3-hierarchy/dist/d3-hierarchy.mjs"),i=l("storybook/actions"),o=l("./src/plots/RectPlot/index.ts"),n=l("./src/types/events/events.ts"),d=l("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=l("./src/helpers/propertyUtils/propertyUtils.ts");function useTreeMapLayout({data:e,config:a,width:l=400,height:r=300,padding:i,...o}){let n=(0,d.useMemo)(()=>{let[o,n,d,c]=s.f(i),p=a?.paddingOuter??0,m=t.S({name:"root",children:e}).sum(e=>e.value||0).sort((e,a)=>(a.value??0)-(e.value??0)),f=t.h().size([l-c-n+2*p,r-o-d+2*p]).padding(a?.padding??1);return a?.paddingInner!==void 0&&f.paddingInner(a.paddingInner),a?.paddingOuter!==void 0&&f.paddingOuter(a.paddingOuter),a?.paddingTop!==void 0&&f.paddingTop(a.paddingTop),a?.paddingRight!==void 0&&f.paddingRight(a.paddingRight),a?.paddingBottom!==void 0&&f.paddingBottom(a.paddingBottom),a?.paddingLeft!==void 0&&f.paddingLeft(a.paddingLeft),a?.tile&&f.tile(a.tile),f(m).descendants().slice(1).map((e,a)=>({datum:e.data,index:a,isLeaf:!e.children,value:e.value??0,left:e.x0+c-p,top:e.y0+o-p,width:e.x1-e.x0,height:e.y1-e.y0}))},[e,a,l,r,i]);return{...o,width:l,height:r,data:n}}let c={strokeColor:"white",strokeWidth:2,fillColor:"#3a86ff",parentNodeStyle:{fillOpacity:.3,strokeWidth:3},leafNodeStyle:{fillOpacity:1,strokeWidth:2}};var TreeMap_TreeMap=function TreeMap(e){let{config:a}=e,{data:l,...t}=useTreeMapLayout(e),i=l.map(({datum:e,isLeaf:l,left:r,top:t,width:i,height:o})=>{let n=l?a?.leafNodeStyle:a?.parentNodeStyle,d=l?c.leafNodeStyle:c.parentNodeStyle,resolve=l=>e.style?.[l]??n?.[l]??a?.[l]??d?.[l]??c[l];return{left:r,top:t,width:i,height:o,style:{fillColor:resolve("fillColor"),fillOpacity:resolve("fillOpacity"),strokeColor:resolve("strokeColor"),strokeWidth:resolve("strokeWidth"),strokeOpacity:resolve("strokeOpacity"),strokeDasharray:resolve("strokeDasharray"),opacity:resolve("opacity"),borderRadius:resolve("borderRadius"),className:resolve("className")}}}),d=n.G(a,e=>({index:e,datum:l[e].datum}));return(0,r.jsx)(o.A,{...t,data:i,config:d})};function useTreeMapLabels(e){let a=useTreeMapLayout(e);return o.B(a).filter(({datum:e})=>e.isLeaf&&e.value>0).map(({datum:e,index:a,labelProps:l})=>({datum:e.datum,index:a,labelProps:l}))}var p=l("./src/frames/Plot/index.ts"),m=l("./src/shapes/Label/index.ts");function LeafLabels(e){let a=useTreeMapLabels(e);return(0,r.jsx)("g",{pointerEvents:"none","aria-hidden":"true",children:a.map(({datum:e,index:a,labelProps:l})=>(0,r.jsx)(m.A,{...l,text:e.name,fontWeight:600,padding:4,ellipsis:!0},a))})}function LabeledTreeMap({width:e,height:a,...l}){return(0,r.jsxs)("figure",{children:[(0,r.jsxs)(p.A,{width:e,height:a,children:[(0,r.jsx)(TreeMap_TreeMap,{...l}),(0,r.jsx)(LeafLabels,{...l})]}),(0,r.jsxs)("figcaption",{children:["Team sizes by department",(0,r.jsx)("ul",{children:l.data.map(({name:e,children:a})=>(0,r.jsxs)("li",{children:[e,": ",a?.map(e=>`${e.name} (${e.value})`).join(", ")]},e))})]})]})}function Template(e){let{width:a,height:l}=e;return(0,r.jsx)("svg",{width:(a??500)+20,height:(l??300)+20,children:(0,r.jsx)(TreeMap_TreeMap,{...e})})}var f=l("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),u=l("./src/components/Tooltip/index.ts"),g=l("./src/stories/index.ts");function InteractiveTreeMapExample(e){let{data:a,width:l,height:t,config:i}=e,[o,n]=(0,d.useState)(a),[s,c]=(0,d.useState)(null),p=(0,d.useId)();a!==o&&(n(a),c(null));let{data:m}=useTreeMapLayout(e);return(0,r.jsxs)("div",{children:[(0,r.jsx)("svg",{width:(l??500)+20,height:(t??300)+20,role:"img","aria-label":"Treemap comparing named values by rectangle area. Values and selection actions follow.",children:(0,r.jsx)(TreeMap_TreeMap,{...e,config:{...i,className:f.A(i?.className,"interactive-HPs2q1nQHE"),onMouseEnter:e=>{c({datum:e.datum,anchor:e.event.currentTarget}),i?.onMouseEnter?.(e)},onMouseLeave:e=>{c(null),i?.onMouseLeave?.(e)}}})}),(0,r.jsx)(g.r,{label:"Treemap node actions",items:m.map(e=>`Select ${e.datum.name}: value ${e.value}`),onSelect:(e,a)=>i?.onClick?.({index:e,event:a,datum:m[e].datum})}),s&&(0,r.jsxs)(u.m,{anchor:s.anchor,active:!0,overlayId:`treemap-${p}`,tooltipStyle:{placement:"right",fadeIn:!1,fadeOut:!1},children:[s.datum.name,": ",s.datum.value??m.find(e=>e.datum===s.datum)?.value??0]})]})}let h=[{name:"A",value:30,style:{fillColor:"#3a86ff"}},{name:"B",value:20,style:{fillColor:"#ff006e"}},{name:"C",value:25,style:{fillColor:"#fb5607"}},{name:"D",value:15,style:{fillColor:"#80b918"}},{name:"E",value:10,style:{fillColor:"#8338ec"}}],v=[{name:"Engineering",children:[{name:"Frontend",value:40,style:{fillColor:"#3a86ff"}},{name:"Backend",value:35,style:{fillColor:"#1e40af"}},{name:"DevOps",value:15,style:{fillColor:"#1e3a8a"}}]},{name:"Sales",children:[{name:"Enterprise",value:30,style:{fillColor:"#ff006e"}},{name:"SMB",value:20,style:{fillColor:"#be185d"}},{name:"Support",value:10,style:{fillColor:"#9f1239"}}]},{name:"Marketing",children:[{name:"Digital",value:25,style:{fillColor:"#fb5607"}},{name:"Content",value:15,style:{fillColor:"#ea580c"}},{name:"Events",value:10,style:{fillColor:"#c2410c"}}]}],y=[{name:"Product Development",children:[{name:"Research",children:[{name:"Market Analysis",children:[{name:"Surveys",value:8,style:{fillColor:"#e3f2fd"}},{name:"Focus Groups",value:6,style:{fillColor:"#bbdefb"}}],style:{fillColor:"#90caf9"}},{name:"Competitive Analysis",value:12,style:{fillColor:"#64b5f6"}}],style:{fillColor:"#42a5f5"}},{name:"Design",children:[{name:"UI/UX",value:15,style:{fillColor:"#2196f3"}},{name:"Prototyping",value:10,style:{fillColor:"#1976d2"}}],style:{fillColor:"#1565c0"}},{name:"Quality Assurance",value:20,style:{fillColor:"#0d47a1"}}],style:{fillColor:"#1e88e5"}},{name:"Marketing",children:[{name:"Digital Marketing",children:[{name:"Social Media",children:[{name:"Content Creation",children:[{name:"Video",value:5,style:{fillColor:"#f3e5f5"}},{name:"Graphics",value:4,style:{fillColor:"#e1bee7"}}],style:{fillColor:"#ce93d8"}},{name:"Community Management",value:7,style:{fillColor:"#ba68c8"}}],style:{fillColor:"#ab47bc"}},{name:"Email Marketing",value:8,style:{fillColor:"#9c27b0"}}],style:{fillColor:"#8e24aa"}},{name:"Traditional Marketing",value:12,style:{fillColor:"#7b1fa2"}}],style:{fillColor:"#6a1b9a"}},{name:"Support",value:25,style:{fillColor:"#4a148c"}}],C=[{name:"Product Development",style:{fillColor:"#3b82f6",fillOpacity:.4,strokeColor:"#1e40af",strokeWidth:4},children:[{name:"Research",style:{fillColor:"#8b5cf6",fillOpacity:.5,strokeColor:"#7c3aed",strokeWidth:3},children:[{name:"Market Analysis",value:15,style:{fillColor:"#a78bfa"}},{name:"User Research",value:12,style:{fillColor:"#c4b5fd"}}]},{name:"Design",style:{fillColor:"#10b981",fillOpacity:.5,strokeColor:"#059669",strokeWidth:3},children:[{name:"UI Design",value:18,style:{fillColor:"#34d399"}},{name:"UX Design",value:14,style:{fillColor:"#6ee7b7"}}]},{name:"Quality Assurance",value:20,style:{fillColor:"#60a5fa"}}]},{name:"Marketing",style:{fillColor:"#f59e0b",fillOpacity:.4,strokeColor:"#d97706",strokeWidth:4},children:[{name:"Digital",style:{fillColor:"#ef4444",fillOpacity:.5,strokeColor:"#dc2626",strokeWidth:3},children:[{name:"Social Media",value:12,style:{fillColor:"#f87171"}},{name:"Email Marketing",value:8,style:{fillColor:"#fca5a5"}}]},{name:"Traditional",style:{fillColor:"#8b5cf6",fillOpacity:.5,strokeColor:"#7c3aed",strokeWidth:3},children:[{name:"Print Ads",value:6,style:{fillColor:"#a78bfa"}},{name:"Radio",value:4,style:{fillColor:"#c4b5fd"}}]},{name:"Events",value:15,style:{fillColor:"#fbbf24"}}]},{name:"Sales",style:{fillColor:"#06b6d4",fillOpacity:.4,strokeColor:"#0891b2",strokeWidth:4},children:[{name:"Enterprise",value:25,style:{fillColor:"#22d3ee"}},{name:"SMB",value:18,style:{fillColor:"#67e8f9"}},{name:"Retail",value:12,style:{fillColor:"#a5f3fc"}}]}];var k={title:"Plots/TreeMap",component:TreeMap_TreeMap,parameters:{layout:"centered"},tags:["autodocs"]};let M={render:Template,args:{width:500,height:300,padding:[20,20,20,20],data:h,config:{strokeColor:"white",strokeWidth:2,padding:2}}},x={render:Template,args:{width:600,height:400,padding:[20,20,20,20],data:v,config:{strokeColor:"white",strokeWidth:3,padding:1,paddingInner:5,paddingOuter:2}}},T={render:LabeledTreeMap,args:{width:600,height:340,padding:[12,24,18,8],data:v,config:{paddingInner:4,paddingOuter:6,fillOpacity:.35}}},b={render:Template,args:{width:700,height:500,padding:[30,30,30,30],data:[{name:"Technology",children:[{name:"AAPL",value:2500,style:{fillColor:"#3a86ff"}},{name:"MSFT",value:2200,style:{fillColor:"#1e40af"}},{name:"GOOGL",value:1800,style:{fillColor:"#1e3a8a"}},{name:"AMZN",value:1500,style:{fillColor:"#1e293b"}}]},{name:"Finance",children:[{name:"JPM",value:1200,style:{fillColor:"#22c55e"}},{name:"BAC",value:900,style:{fillColor:"#16a34a"}},{name:"WFC",value:800,style:{fillColor:"#15803d"}}]},{name:"Healthcare",children:[{name:"JNJ",value:1e3,style:{fillColor:"#ef4444"}},{name:"PFE",value:850,style:{fillColor:"#dc2626"}},{name:"UNH",value:750,style:{fillColor:"#b91c1c"}}]},{name:"Energy",children:[{name:"XOM",value:600,style:{fillColor:"#f59e0b"}},{name:"CVX",value:550,style:{fillColor:"#d97706"}}]}],config:{strokeColor:"white",strokeWidth:2,padding:1,paddingInner:3,paddingOuter:1,borderRadius:4}}},S={render:InteractiveTreeMapExample,args:{width:500,height:300,padding:[20,20,20,20],data:h,config:{strokeColor:"white",strokeWidth:2,padding:2,borderRadius:6,onClick:(0,i.action)("Treemap node clicked")}}},w={render:e=>(0,r.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, 1fr)",gap:"20px"},children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("h3",{style:{margin:"0 0 10px 0",fontSize:"14px"},children:"Squarify (Default)"}),(0,r.jsx)("svg",{width:300,height:200,children:(0,r.jsx)(TreeMap_TreeMap,{...e,config:{...e.config,tile:t.N}})})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("h3",{style:{margin:"0 0 10px 0",fontSize:"14px"},children:"Binary"}),(0,r.jsx)("svg",{width:300,height:200,children:(0,r.jsx)(TreeMap_TreeMap,{...e,config:{...e.config,tile:t.G}})})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("h3",{style:{margin:"0 0 10px 0",fontSize:"14px"},children:"Slice"}),(0,r.jsx)("svg",{width:300,height:200,children:(0,r.jsx)(TreeMap_TreeMap,{...e,config:{...e.config,tile:t.X}})})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("h3",{style:{margin:"0 0 10px 0",fontSize:"14px"},children:"Dice"}),(0,r.jsx)("svg",{width:300,height:200,children:(0,r.jsx)(TreeMap_TreeMap,{...e,config:{...e.config,tile:t.i}})})]})]}),args:{width:280,height:180,padding:[10,10,10,10],data:h,config:{strokeColor:"white",strokeWidth:1,padding:1}}},O={render:Template,args:{width:500,height:300,padding:[20,20,20,20],data:v,config:{strokeColor:"white",strokeWidth:2,paddingTop:20,paddingRight:5,paddingBottom:5,paddingLeft:5,paddingInner:8}}},j={render:Template,args:{width:800,height:600,padding:[30,30,30,30],data:[{name:"Asia",children:[{name:"China",value:1440,style:{fillColor:"#dc2626"}},{name:"India",value:1380,style:{fillColor:"#f97316"}},{name:"Indonesia",value:273,style:{fillColor:"#eab308"}},{name:"Pakistan",value:220,style:{fillColor:"#84cc16"}},{name:"Bangladesh",value:164,style:{fillColor:"#22c55e"}},{name:"Japan",value:125,style:{fillColor:"#06b6d4"}}]},{name:"Africa",children:[{name:"Nigeria",value:206,style:{fillColor:"#8b5cf6"}},{name:"Ethiopia",value:115,style:{fillColor:"#a855f7"}},{name:"Egypt",value:102,style:{fillColor:"#c084fc"}},{name:"South Africa",value:59,style:{fillColor:"#d8b4fe"}}]},{name:"Europe",children:[{name:"Russia",value:146,style:{fillColor:"#3b82f6"}},{name:"Germany",value:83,style:{fillColor:"#60a5fa"}},{name:"UK",value:67,style:{fillColor:"#93c5fd"}},{name:"France",value:65,style:{fillColor:"#bfdbfe"}}]},{name:"Americas",children:[{name:"USA",value:331,style:{fillColor:"#ef4444"}},{name:"Brazil",value:212,style:{fillColor:"#f87171"}},{name:"Mexico",value:128,style:{fillColor:"#fca5a5"}},{name:"Canada",value:38,style:{fillColor:"#fecaca"}}]}],config:{strokeColor:"white",strokeWidth:2,padding:1,paddingInner:4,paddingOuter:2,borderRadius:3}}},D={render:Template,args:{width:800,height:600,padding:[30,30,30,30],data:y,config:{strokeColor:"white",strokeWidth:2,padding:1,paddingInner:3,paddingOuter:1,borderRadius:2}}},W={render:Template,args:{width:700,height:500,padding:[30,30,30,30],data:C,config:{strokeColor:"white",strokeWidth:2,padding:1,paddingInner:4,paddingOuter:2,borderRadius:3}}},I={render:Template,args:{width:700,height:500,padding:[30,30,30,30],data:[{name:"Engineering",children:[{name:"Frontend",children:[{name:"React",value:20},{name:"Vue",value:15},{name:"Angular",value:10}]},{name:"Backend",children:[{name:"Node.js",value:18},{name:"Python",value:16},{name:"Java",value:12}]},{name:"DevOps",value:25}]},{name:"Sales",children:[{name:"Enterprise",children:[{name:"Fortune 500",value:22},{name:"Mid-Market",value:18}]},{name:"SMB",value:20},{name:"Support",value:15}]},{name:"Marketing",children:[{name:"Digital",value:25},{name:"Content",value:15},{name:"Events",value:12}]}],config:{strokeColor:"#374151",strokeWidth:1,fillColor:"#6b7280",padding:2,paddingInner:4,paddingOuter:2,parentNodeStyle:{fillColor:"#3b82f6",fillOpacity:.2,strokeColor:"#1d4ed8",strokeWidth:3,borderRadius:8},leafNodeStyle:{fillColor:"#10b981",fillOpacity:.9,strokeColor:"#047857",strokeWidth:1,borderRadius:4}}}},L=["SimpleTreeMap","HierarchicalTreeMap","WithLabelLayer","StockPortfolioTreeMap","InteractiveTreeMap","DifferentTilingMethods","CustomPaddingTreeMap","LargeDatasetTreeMap","IrregularDepthHierarchy","ParentNodeStyling","ParentLeafStyling"];M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [20, 20, 20, 20],
    data: simpleData,
    config: {
      strokeColor: 'white',
      strokeWidth: 2,
      padding: 2,
    },
  },
}`,...M.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 600,
    height: 400,
    padding: [20, 20, 20, 20],
    data: hierarchicalData,
    config: {
      strokeColor: 'white',
      strokeWidth: 3,
      padding: 1,
      paddingInner: 5,
      paddingOuter: 2,
    },
  },
}`,...x.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: LabeledTreeMap,
  args: {
    width: 600,
    height: 340,
    padding: [12, 24, 18, 8],
    data: hierarchicalData,
    config: { paddingInner: 4, paddingOuter: 6, fillOpacity: 0.35 },
  },
}`,...T.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 700,
    height: 500,
    padding: [30, 30, 30, 30],
    data: stockMarketData,
    config: {
      strokeColor: 'white',
      strokeWidth: 2,
      padding: 1,
      paddingInner: 3,
      paddingOuter: 1,
      borderRadius: 4,
    },
  },
}`,...b.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: InteractiveTreeMapExample,
  args: {
    width: 500,
    height: 300,
    padding: [20, 20, 20, 20],
    data: simpleData,
    config: {
      strokeColor: 'white',
      strokeWidth: 2,
      padding: 2,
      borderRadius: 6,
      onClick: action('Treemap node clicked'),
    },
  },
}`,...S.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
      <div>
        <h3 style={{ margin: '0 0 10px 0', fontSize: '14px' }}>Squarify (Default)</h3>
        <svg width={300} height={200}>
          <TreeMap {...args} config={{ ...args.config, tile: treemapSquarify }} />
        </svg>
      </div>
      <div>
        <h3 style={{ margin: '0 0 10px 0', fontSize: '14px' }}>Binary</h3>
        <svg width={300} height={200}>
          <TreeMap {...args} config={{ ...args.config, tile: treemapBinary }} />
        </svg>
      </div>
      <div>
        <h3 style={{ margin: '0 0 10px 0', fontSize: '14px' }}>Slice</h3>
        <svg width={300} height={200}>
          <TreeMap {...args} config={{ ...args.config, tile: treemapSlice }} />
        </svg>
      </div>
      <div>
        <h3 style={{ margin: '0 0 10px 0', fontSize: '14px' }}>Dice</h3>
        <svg width={300} height={200}>
          <TreeMap {...args} config={{ ...args.config, tile: treemapDice }} />
        </svg>
      </div>
    </div>
  ),
  args: {
    width: 280,
    height: 180,
    padding: [10, 10, 10, 10],
    data: simpleData,
    config: {
      strokeColor: 'white',
      strokeWidth: 1,
      padding: 1,
    },
  },
}`,...w.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [20, 20, 20, 20],
    data: hierarchicalData,
    config: {
      strokeColor: 'white',
      strokeWidth: 2,
      paddingTop: 20,
      paddingRight: 5,
      paddingBottom: 5,
      paddingLeft: 5,
      paddingInner: 8,
    },
  },
}`,...O.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 800,
    height: 600,
    padding: [30, 30, 30, 30],
    data: [
      {
        name: 'Asia',
        children: [
          { name: 'China', value: 1440, style: { fillColor: '#dc2626' } },
          { name: 'India', value: 1380, style: { fillColor: '#f97316' } },
          { name: 'Indonesia', value: 273, style: { fillColor: '#eab308' } },
          { name: 'Pakistan', value: 220, style: { fillColor: '#84cc16' } },
          { name: 'Bangladesh', value: 164, style: { fillColor: '#22c55e' } },
          { name: 'Japan', value: 125, style: { fillColor: '#06b6d4' } },
        ],
      },
      {
        name: 'Africa',
        children: [
          { name: 'Nigeria', value: 206, style: { fillColor: '#8b5cf6' } },
          { name: 'Ethiopia', value: 115, style: { fillColor: '#a855f7' } },
          { name: 'Egypt', value: 102, style: { fillColor: '#c084fc' } },
          { name: 'South Africa', value: 59, style: { fillColor: '#d8b4fe' } },
        ],
      },
      {
        name: 'Europe',
        children: [
          { name: 'Russia', value: 146, style: { fillColor: '#3b82f6' } },
          { name: 'Germany', value: 83, style: { fillColor: '#60a5fa' } },
          { name: 'UK', value: 67, style: { fillColor: '#93c5fd' } },
          { name: 'France', value: 65, style: { fillColor: '#bfdbfe' } },
        ],
      },
      {
        name: 'Americas',
        children: [
          { name: 'USA', value: 331, style: { fillColor: '#ef4444' } },
          { name: 'Brazil', value: 212, style: { fillColor: '#f87171' } },
          { name: 'Mexico', value: 128, style: { fillColor: '#fca5a5' } },
          { name: 'Canada', value: 38, style: { fillColor: '#fecaca' } },
        ],
      },
    ],
    config: {
      strokeColor: 'white',
      strokeWidth: 2,
      padding: 1,
      paddingInner: 4,
      paddingOuter: 2,
      borderRadius: 3,
    },
  },
}`,...j.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 800,
    height: 600,
    padding: [30, 30, 30, 30],
    data: irregularDepthData,
    config: {
      strokeColor: 'white',
      strokeWidth: 2,
      padding: 1,
      paddingInner: 3,
      paddingOuter: 1,
      borderRadius: 2,
    },
  },
}`,...D.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 700,
    height: 500,
    padding: [30, 30, 30, 30],
    data: parentStyledData,
    config: {
      strokeColor: 'white',
      strokeWidth: 2,
      padding: 1,
      paddingInner: 4,
      paddingOuter: 2,
      borderRadius: 3,
    },
  },
}`,...W.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 700,
    height: 500,
    padding: [30, 30, 30, 30],
    data: [
      {
        name: 'Engineering',
        children: [
          {
            name: 'Frontend',
            children: [
              { name: 'React', value: 20 },
              { name: 'Vue', value: 15 },
              { name: 'Angular', value: 10 },
            ],
          },
          {
            name: 'Backend',
            children: [
              { name: 'Node.js', value: 18 },
              { name: 'Python', value: 16 },
              { name: 'Java', value: 12 },
            ],
          },
          { name: 'DevOps', value: 25 },
        ],
      },
      {
        name: 'Sales',
        children: [
          {
            name: 'Enterprise',
            children: [
              { name: 'Fortune 500', value: 22 },
              { name: 'Mid-Market', value: 18 },
            ],
          },
          { name: 'SMB', value: 20 },
          { name: 'Support', value: 15 },
        ],
      },
      {
        name: 'Marketing',
        children: [
          { name: 'Digital', value: 25 },
          { name: 'Content', value: 15 },
          { name: 'Events', value: 12 },
        ],
      },
    ],
    config: {
      strokeColor: '#374151',
      strokeWidth: 1,
      fillColor: '#6b7280',
      padding: 2,
      paddingInner: 4,
      paddingOuter: 2,
      parentNodeStyle: {
        fillColor: '#3b82f6',
        fillOpacity: 0.2,
        strokeColor: '#1d4ed8',
        strokeWidth: 3,
        borderRadius: 8,
      },
      leafNodeStyle: {
        fillColor: '#10b981',
        fillOpacity: 0.9,
        strokeColor: '#047857',
        strokeWidth: 1,
        borderRadius: 4,
      },
    },
  },
}`,...I.parameters?.docs?.source}}}},"./src/helpers/transformPoints/transformPoints.ts"(e,a,l){var r=l("./src/helpers/scales/scales.ts");function getCategoryCenters(e,{xScale:a,yScale:l}){let t=r.$(a)?r.w(a,e.x,"x"):null,i=r.$(l)?r.w(l,e.y,"y"):null;return void 0===t||void 0===i?void 0:{x:t,y:i}}function transformCoordinate(e,a,l){let{xScale:t,yScale:i,contentLeft:o,contentTop:n,invertYAxis:d,contentHeight:s}=l,c="x"===e?r.w(t,a,e):r.w(i,a,e);if(void 0!==c)return"x"===e?o+c:n+(!i&&d?s-c:c)}function transformPoint(e,a){let l=getCategoryCenters(e,a);if(!l)return;let r=null===l.x?transformCoordinate("x",e.x,a):a.contentLeft+l.x,t=null===l.y?transformCoordinate("y",e.y,a):a.contentTop+l.y;return void 0===r||void 0===t?void 0:{x:r,y:t}}function transformPoints(e,a){return e.map(e=>transformPoint(e,a))}function getSeriesDomains(e,a={x:!0,y:!0},l){let r=1/0,t=-1/0,i=1/0,o=-1/0;for(let n of e)for(let e of n){let n=!l||void 0!==getCategoryCenters(e,l);n&&a.x&&"number"==typeof e.x&&(r=Math.min(r,e.x),t=Math.max(t,e.x)),n&&a.y&&"number"==typeof e.y&&(i=Math.min(i,e.y),o=Math.max(o,e.y))}return{xDomain:1/0===r?[0,1]:[r,t],yDomain:1/0===i?[0,1]:[i,o]}}l.d(a,{},{_:transformPoints,b:getSeriesDomains,r:transformCoordinate,v:transformPoint})}}]);