"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["f8"],{"./src/plots/TreeMap/TreeMap.stories.tsx"(e,a,l){l.r(a),l.d(a,{CustomPaddingTreeMap:()=>k,DifferentTilingMethods:()=>C,HierarchicalTreeMap:()=>g,InteractiveTreeMap:()=>y,IrregularDepthHierarchy:()=>x,LargeDatasetTreeMap:()=>M,ParentLeafStyling:()=>b,ParentNodeStyling:()=>S,SimpleTreeMap:()=>f,StockPortfolioTreeMap:()=>v,__namedExportsOrder:()=>T,default:()=>h});var t=l("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),r=l("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),o=l("./node_modules/.pnpm/d3-hierarchy@3.1.3/node_modules/d3-hierarchy/dist/d3-hierarchy.mjs"),i=l("./src/plots/RectPlot/index.ts"),n=l("./src/helpers/propertyUtils/propertyUtils.ts");let s={strokeColor:"white",strokeWidth:2,fillColor:"#3a86ff",padding:1,parentNodeStyle:{fillOpacity:.3,strokeWidth:3},leafNodeStyle:{fillOpacity:1,strokeWidth:2}};var TreeMap_TreeMap=({data:e,config:a,width:l=400,height:r=300,padding:d=[0,0,0,0],...c})=>{let m={...s,...a},[p,u,h,f]=n.f(d),g=m.paddingOuter||0,v=o.S({name:"root",children:e}).sum(e=>e.value||0).sort((e,a)=>(a.value||0)-(e.value||0)),y=o.h().size([l-f-u+2*g,r-p-h+2*g]).padding(m.padding||0);void 0!==m.paddingInner&&y.paddingInner(m.paddingInner),void 0!==m.paddingOuter&&y.paddingOuter(m.paddingOuter),void 0!==m.paddingTop&&y.paddingTop(m.paddingTop),void 0!==m.paddingRight&&y.paddingRight(m.paddingRight),void 0!==m.paddingBottom&&y.paddingBottom(m.paddingBottom),void 0!==m.paddingLeft&&y.paddingLeft(m.paddingLeft),m.tile&&y.tile(m.tile);let C=y(v).descendants().filter(e=>e.depth>0),k=C.map(e=>{let l=e.data,t=!!e.children,r=l.style||{},o=t?a?.parentNodeStyle:a?.leafNodeStyle,i=t?s.parentNodeStyle:s.leafNodeStyle,resolve=e=>r[e]??o?.[e]??a?.[e]??i?.[e]??s[e];return{left:e.x0+f-g,top:e.y0+p-g,width:e.x1-e.x0,height:e.y1-e.y0,style:{fillColor:resolve("fillColor"),fillOpacity:resolve("fillOpacity"),strokeColor:resolve("strokeColor"),strokeWidth:resolve("strokeWidth"),strokeOpacity:resolve("strokeOpacity"),strokeDasharray:resolve("strokeDasharray"),opacity:resolve("opacity"),borderRadius:resolve("borderRadius"),className:resolve("className")},data:l}}),M={};for(let e of["onClick","onContextMenu","onDoubleClick","onMouseDown","onMouseUp","onMouseEnter","onMouseLeave","onMouseMove","onMouseOver","onMouseOut"]){let l=a?.[e];l&&(M[e]=({index:e,event:a})=>l({index:e,event:a,datum:C[e].data}))}for(let e of["onFocus","onBlur"]){let l=a?.[e];l&&(M[e]=({index:e,event:a})=>l({index:e,event:a,datum:C[e].data}))}return(0,t.jsx)(i.A,{data:k,config:M,width:l,height:r,...c})};let Template=e=>(0,t.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,t.jsx)(TreeMap_TreeMap,{...e})});var d=l("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),c=l("./src/components/Tooltip/index.ts"),m=l("./src/stories/index.ts");function InteractiveTreeMapExample(e){let[a,l]=(0,r.useState)(null),i=(0,r.useId)();(0,r.useEffect)(()=>l(null),[e.data]);let n=o.S({name:"root",children:e.data}).sum(e=>e.value??0).sort((e,a)=>(a.value??0)-(e.value??0)).descendants().slice(1);return(0,t.jsxs)("div",{children:[(0,t.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,role:"img","aria-label":"Treemap comparing named values by rectangle area. Values and selection actions follow.",children:(0,t.jsx)(TreeMap_TreeMap,{...e,config:{...e.config,className:d.A(e.config?.className,"interactive-HPs2q1nQHE"),onMouseEnter:a=>{l({datum:a.datum,anchor:a.event.currentTarget}),e.config?.onMouseEnter?.(a)},onMouseLeave:a=>{l(null),e.config?.onMouseLeave?.(a)}}})}),(0,t.jsx)(m.r,{label:"Treemap node actions",items:n.map(e=>`Select ${e.data.name}: value ${e.value??0}`),onSelect:(a,l)=>e.config?.onClick?.({index:a,event:l,datum:n[a].data})}),a&&(0,t.jsxs)(c.m,{anchor:a.anchor,active:!0,overlayId:`treemap-${i}`,tooltipStyle:{placement:"right",fadeIn:!1,fadeOut:!1},children:[a.datum.name,": ",a.datum.value??n.find(e=>e.data===a.datum)?.value??0]})]})}let p=[{name:"A",value:30,style:{fillColor:"#3a86ff"}},{name:"B",value:20,style:{fillColor:"#ff006e"}},{name:"C",value:25,style:{fillColor:"#fb5607"}},{name:"D",value:15,style:{fillColor:"#80b918"}},{name:"E",value:10,style:{fillColor:"#8338ec"}}],u=[{name:"Engineering",children:[{name:"Frontend",value:40,style:{fillColor:"#3a86ff"}},{name:"Backend",value:35,style:{fillColor:"#1e40af"}},{name:"DevOps",value:15,style:{fillColor:"#1e3a8a"}}]},{name:"Sales",children:[{name:"Enterprise",value:30,style:{fillColor:"#ff006e"}},{name:"SMB",value:20,style:{fillColor:"#be185d"}},{name:"Support",value:10,style:{fillColor:"#9f1239"}}]},{name:"Marketing",children:[{name:"Digital",value:25,style:{fillColor:"#fb5607"}},{name:"Content",value:15,style:{fillColor:"#ea580c"}},{name:"Events",value:10,style:{fillColor:"#c2410c"}}]}];var h={title:"Plots/TreeMap",component:TreeMap_TreeMap,parameters:{layout:"centered"},tags:["autodocs"]};let f={render:Template,args:{width:500,height:300,padding:[20,20,20,20],data:p,config:{strokeColor:"white",strokeWidth:2,padding:2}}},g={render:Template,args:{width:600,height:400,padding:[20,20,20,20],data:u,config:{strokeColor:"white",strokeWidth:3,padding:1,paddingInner:5,paddingOuter:2}}},v={render:Template,args:{width:700,height:500,padding:[30,30,30,30],data:[{name:"Technology",children:[{name:"AAPL",value:2500,style:{fillColor:"#3a86ff"}},{name:"MSFT",value:2200,style:{fillColor:"#1e40af"}},{name:"GOOGL",value:1800,style:{fillColor:"#1e3a8a"}},{name:"AMZN",value:1500,style:{fillColor:"#1e293b"}}]},{name:"Finance",children:[{name:"JPM",value:1200,style:{fillColor:"#22c55e"}},{name:"BAC",value:900,style:{fillColor:"#16a34a"}},{name:"WFC",value:800,style:{fillColor:"#15803d"}}]},{name:"Healthcare",children:[{name:"JNJ",value:1e3,style:{fillColor:"#ef4444"}},{name:"PFE",value:850,style:{fillColor:"#dc2626"}},{name:"UNH",value:750,style:{fillColor:"#b91c1c"}}]},{name:"Energy",children:[{name:"XOM",value:600,style:{fillColor:"#f59e0b"}},{name:"CVX",value:550,style:{fillColor:"#d97706"}}]}],config:{strokeColor:"white",strokeWidth:2,padding:1,paddingInner:3,paddingOuter:1,borderRadius:4}}},y={render:InteractiveTreeMapExample,args:{width:500,height:300,padding:[20,20,20,20],data:p,config:{strokeColor:"white",strokeWidth:2,padding:2,borderRadius:6,onClick:({datum:e})=>{alert(`Clicked on ${e.name} with value ${e.value}`)}}}},C={render:e=>(0,t.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, 1fr)",gap:"20px"},children:[(0,t.jsxs)("div",{children:[(0,t.jsx)("h3",{style:{margin:"0 0 10px 0",fontSize:"14px"},children:"Squarify (Default)"}),(0,t.jsx)("svg",{width:300,height:200,children:(0,t.jsx)(TreeMap_TreeMap,{...e,config:{...e.config,tile:o.N}})})]}),(0,t.jsxs)("div",{children:[(0,t.jsx)("h3",{style:{margin:"0 0 10px 0",fontSize:"14px"},children:"Binary"}),(0,t.jsx)("svg",{width:300,height:200,children:(0,t.jsx)(TreeMap_TreeMap,{...e,config:{...e.config,tile:o.G}})})]}),(0,t.jsxs)("div",{children:[(0,t.jsx)("h3",{style:{margin:"0 0 10px 0",fontSize:"14px"},children:"Slice"}),(0,t.jsx)("svg",{width:300,height:200,children:(0,t.jsx)(TreeMap_TreeMap,{...e,config:{...e.config,tile:o.X}})})]}),(0,t.jsxs)("div",{children:[(0,t.jsx)("h3",{style:{margin:"0 0 10px 0",fontSize:"14px"},children:"Dice"}),(0,t.jsx)("svg",{width:300,height:200,children:(0,t.jsx)(TreeMap_TreeMap,{...e,config:{...e.config,tile:o.i}})})]})]}),args:{width:280,height:180,padding:[10,10,10,10],data:p,config:{strokeColor:"white",strokeWidth:1,padding:1}}},k={render:Template,args:{width:500,height:300,padding:[20,20,20,20],data:u,config:{strokeColor:"white",strokeWidth:2,paddingTop:20,paddingRight:5,paddingBottom:5,paddingLeft:5,paddingInner:8}}},M={render:Template,args:{width:800,height:600,padding:[30,30,30,30],data:[{name:"Asia",children:[{name:"China",value:1440,style:{fillColor:"#dc2626"}},{name:"India",value:1380,style:{fillColor:"#f97316"}},{name:"Indonesia",value:273,style:{fillColor:"#eab308"}},{name:"Pakistan",value:220,style:{fillColor:"#84cc16"}},{name:"Bangladesh",value:164,style:{fillColor:"#22c55e"}},{name:"Japan",value:125,style:{fillColor:"#06b6d4"}}]},{name:"Africa",children:[{name:"Nigeria",value:206,style:{fillColor:"#8b5cf6"}},{name:"Ethiopia",value:115,style:{fillColor:"#a855f7"}},{name:"Egypt",value:102,style:{fillColor:"#c084fc"}},{name:"South Africa",value:59,style:{fillColor:"#d8b4fe"}}]},{name:"Europe",children:[{name:"Russia",value:146,style:{fillColor:"#3b82f6"}},{name:"Germany",value:83,style:{fillColor:"#60a5fa"}},{name:"UK",value:67,style:{fillColor:"#93c5fd"}},{name:"France",value:65,style:{fillColor:"#bfdbfe"}}]},{name:"Americas",children:[{name:"USA",value:331,style:{fillColor:"#ef4444"}},{name:"Brazil",value:212,style:{fillColor:"#f87171"}},{name:"Mexico",value:128,style:{fillColor:"#fca5a5"}},{name:"Canada",value:38,style:{fillColor:"#fecaca"}}]}],config:{strokeColor:"white",strokeWidth:2,padding:1,paddingInner:4,paddingOuter:2,borderRadius:3}}},x={render:Template,args:{width:800,height:600,padding:[30,30,30,30],data:[{name:"Product Development",children:[{name:"Research",children:[{name:"Market Analysis",children:[{name:"Surveys",value:8,style:{fillColor:"#e3f2fd"}},{name:"Focus Groups",value:6,style:{fillColor:"#bbdefb"}}],style:{fillColor:"#90caf9"}},{name:"Competitive Analysis",value:12,style:{fillColor:"#64b5f6"}}],style:{fillColor:"#42a5f5"}},{name:"Design",children:[{name:"UI/UX",value:15,style:{fillColor:"#2196f3"}},{name:"Prototyping",value:10,style:{fillColor:"#1976d2"}}],style:{fillColor:"#1565c0"}},{name:"Quality Assurance",value:20,style:{fillColor:"#0d47a1"}}],style:{fillColor:"#1e88e5"}},{name:"Marketing",children:[{name:"Digital Marketing",children:[{name:"Social Media",children:[{name:"Content Creation",children:[{name:"Video",value:5,style:{fillColor:"#f3e5f5"}},{name:"Graphics",value:4,style:{fillColor:"#e1bee7"}}],style:{fillColor:"#ce93d8"}},{name:"Community Management",value:7,style:{fillColor:"#ba68c8"}}],style:{fillColor:"#ab47bc"}},{name:"Email Marketing",value:8,style:{fillColor:"#9c27b0"}}],style:{fillColor:"#8e24aa"}},{name:"Traditional Marketing",value:12,style:{fillColor:"#7b1fa2"}}],style:{fillColor:"#6a1b9a"}},{name:"Support",value:25,style:{fillColor:"#4a148c"}}],config:{strokeColor:"white",strokeWidth:2,padding:1,paddingInner:3,paddingOuter:1,borderRadius:2}}},S={render:Template,args:{width:700,height:500,padding:[30,30,30,30],data:[{name:"Product Development",style:{fillColor:"#3b82f6",fillOpacity:.4,strokeColor:"#1e40af",strokeWidth:4},children:[{name:"Research",style:{fillColor:"#8b5cf6",fillOpacity:.5,strokeColor:"#7c3aed",strokeWidth:3},children:[{name:"Market Analysis",value:15,style:{fillColor:"#a78bfa"}},{name:"User Research",value:12,style:{fillColor:"#c4b5fd"}}]},{name:"Design",style:{fillColor:"#10b981",fillOpacity:.5,strokeColor:"#059669",strokeWidth:3},children:[{name:"UI Design",value:18,style:{fillColor:"#34d399"}},{name:"UX Design",value:14,style:{fillColor:"#6ee7b7"}}]},{name:"Quality Assurance",value:20,style:{fillColor:"#60a5fa"}}]},{name:"Marketing",style:{fillColor:"#f59e0b",fillOpacity:.4,strokeColor:"#d97706",strokeWidth:4},children:[{name:"Digital",style:{fillColor:"#ef4444",fillOpacity:.5,strokeColor:"#dc2626",strokeWidth:3},children:[{name:"Social Media",value:12,style:{fillColor:"#f87171"}},{name:"Email Marketing",value:8,style:{fillColor:"#fca5a5"}}]},{name:"Traditional",style:{fillColor:"#8b5cf6",fillOpacity:.5,strokeColor:"#7c3aed",strokeWidth:3},children:[{name:"Print Ads",value:6,style:{fillColor:"#a78bfa"}},{name:"Radio",value:4,style:{fillColor:"#c4b5fd"}}]},{name:"Events",value:15,style:{fillColor:"#fbbf24"}}]},{name:"Sales",style:{fillColor:"#06b6d4",fillOpacity:.4,strokeColor:"#0891b2",strokeWidth:4},children:[{name:"Enterprise",value:25,style:{fillColor:"#22d3ee"}},{name:"SMB",value:18,style:{fillColor:"#67e8f9"}},{name:"Retail",value:12,style:{fillColor:"#a5f3fc"}}]}],config:{strokeColor:"white",strokeWidth:2,padding:1,paddingInner:4,paddingOuter:2,borderRadius:3}}},b={render:Template,args:{width:700,height:500,padding:[30,30,30,30],data:[{name:"Engineering",children:[{name:"Frontend",children:[{name:"React",value:20},{name:"Vue",value:15},{name:"Angular",value:10}]},{name:"Backend",children:[{name:"Node.js",value:18},{name:"Python",value:16},{name:"Java",value:12}]},{name:"DevOps",value:25}]},{name:"Sales",children:[{name:"Enterprise",children:[{name:"Fortune 500",value:22},{name:"Mid-Market",value:18}]},{name:"SMB",value:20},{name:"Support",value:15}]},{name:"Marketing",children:[{name:"Digital",value:25},{name:"Content",value:15},{name:"Events",value:12}]}],config:{strokeColor:"#374151",strokeWidth:1,fillColor:"#6b7280",padding:2,paddingInner:4,paddingOuter:2,parentNodeStyle:{fillColor:"#3b82f6",fillOpacity:.2,strokeColor:"#1d4ed8",strokeWidth:3,borderRadius:8},leafNodeStyle:{fillColor:"#10b981",fillOpacity:.9,strokeColor:"#047857",strokeWidth:1,borderRadius:4}}}},T=["SimpleTreeMap","HierarchicalTreeMap","StockPortfolioTreeMap","InteractiveTreeMap","DifferentTilingMethods","CustomPaddingTreeMap","LargeDatasetTreeMap","IrregularDepthHierarchy","ParentNodeStyling","ParentLeafStyling"];f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [20, 20, 20, 20],
    data: simpleData,
    config: {
      strokeColor: "white",
      strokeWidth: 2,
      padding: 2,
    },
  },
}`,...f.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 600,
    height: 400,
    padding: [20, 20, 20, 20],
    data: hierarchicalData,
    config: {
      strokeColor: "white",
      strokeWidth: 3,
      padding: 1,
      paddingInner: 5,
      paddingOuter: 2,
    },
  },
}`,...g.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 700,
    height: 500,
    padding: [30, 30, 30, 30],
    data: stockMarketData,
    config: {
      strokeColor: "white",
      strokeWidth: 2,
      padding: 1,
      paddingInner: 3,
      paddingOuter: 1,
      borderRadius: 4,
    },
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: InteractiveTreeMapExample,
  args: {
    width: 500,
    height: 300,
    padding: [20, 20, 20, 20],
    data: simpleData,
    config: {
      strokeColor: "white",
      strokeWidth: 2,
      padding: 2,
      borderRadius: 6,
      onClick: ({ datum }) => {
        alert(\`Clicked on $\{datum.name} with value $\{datum.value}\`);
      },
    },
  },
}`,...y.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
      strokeColor: "white",
      strokeWidth: 1,
      padding: 1,
    },
  },
}`,...C.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [20, 20, 20, 20],
    data: hierarchicalData,
    config: {
      strokeColor: "white",
      strokeWidth: 2,
      paddingTop: 20,
      paddingRight: 5,
      paddingBottom: 5,
      paddingLeft: 5,
      paddingInner: 8,
    },
  },
}`,...k.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 800,
    height: 600,
    padding: [30, 30, 30, 30],
    data: [
      {
        name: "Asia",
        children: [
          { name: "China", value: 1440, style: { fillColor: "#dc2626" } },
          { name: "India", value: 1380, style: { fillColor: "#f97316" } },
          { name: "Indonesia", value: 273, style: { fillColor: "#eab308" } },
          { name: "Pakistan", value: 220, style: { fillColor: "#84cc16" } },
          { name: "Bangladesh", value: 164, style: { fillColor: "#22c55e" } },
          { name: "Japan", value: 125, style: { fillColor: "#06b6d4" } },
        ]
      },
      {
        name: "Africa",
        children: [
          { name: "Nigeria", value: 206, style: { fillColor: "#8b5cf6" } },
          { name: "Ethiopia", value: 115, style: { fillColor: "#a855f7" } },
          { name: "Egypt", value: 102, style: { fillColor: "#c084fc" } },
          { name: "South Africa", value: 59, style: { fillColor: "#d8b4fe" } },
        ]
      },
      {
        name: "Europe",
        children: [
          { name: "Russia", value: 146, style: { fillColor: "#3b82f6" } },
          { name: "Germany", value: 83, style: { fillColor: "#60a5fa" } },
          { name: "UK", value: 67, style: { fillColor: "#93c5fd" } },
          { name: "France", value: 65, style: { fillColor: "#bfdbfe" } },
        ]
      },
      {
        name: "Americas",
        children: [
          { name: "USA", value: 331, style: { fillColor: "#ef4444" } },
          { name: "Brazil", value: 212, style: { fillColor: "#f87171" } },
          { name: "Mexico", value: 128, style: { fillColor: "#fca5a5" } },
          { name: "Canada", value: 38, style: { fillColor: "#fecaca" } },
        ]
      }
    ],
    config: {
      strokeColor: "white",
      strokeWidth: 2,
      padding: 1,
      paddingInner: 4,
      paddingOuter: 2,
      borderRadius: 3,
    },
  },
}`,...M.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 800,
    height: 600,
    padding: [30, 30, 30, 30],
    data: irregularDepthData,
    config: {
      strokeColor: "white",
      strokeWidth: 2,
      padding: 1,
      paddingInner: 3,
      paddingOuter: 1,
      borderRadius: 2,
    },
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 700,
    height: 500,
    padding: [30, 30, 30, 30],
    data: parentStyledData,
    config: {
      strokeColor: "white",
      strokeWidth: 2,
      padding: 1,
      paddingInner: 4,
      paddingOuter: 2,
      borderRadius: 3,
    },
  },
}`,...S.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 700,
    height: 500,
    padding: [30, 30, 30, 30],
    data: [
      {
        name: "Engineering",
        children: [
          {
            name: "Frontend",
            children: [
              { name: "React", value: 20 },
              { name: "Vue", value: 15 },
              { name: "Angular", value: 10 },
            ]
          },
          {
            name: "Backend", 
            children: [
              { name: "Node.js", value: 18 },
              { name: "Python", value: 16 },
              { name: "Java", value: 12 },
            ]
          },
          { name: "DevOps", value: 25 },
        ]
      },
      {
        name: "Sales",
        children: [
          {
            name: "Enterprise",
            children: [
              { name: "Fortune 500", value: 22 },
              { name: "Mid-Market", value: 18 },
            ]
          },
          { name: "SMB", value: 20 },
          { name: "Support", value: 15 },
        ]
      },
      {
        name: "Marketing",
        children: [
          { name: "Digital", value: 25 },
          { name: "Content", value: 15 },
          { name: "Events", value: 12 },
        ]
      }
    ],
    config: {
      strokeColor: "#374151",
      strokeWidth: 1,
      fillColor: "#6b7280",
      padding: 2,
      paddingInner: 4,
      paddingOuter: 2,
      parentNodeStyle: {
        fillColor: "#3b82f6",
        fillOpacity: 0.2,
        strokeColor: "#1d4ed8",
        strokeWidth: 3,
        borderRadius: 8,
      },
      leafNodeStyle: {
        fillColor: "#10b981",
        fillOpacity: 0.9,
        strokeColor: "#047857",
        strokeWidth: 1,
        borderRadius: 4,
      },
    },
  },
}`,...b.parameters?.docs?.source}}}},"./src/plots/CartesianPlot/index.ts"(e,a,l){l.d(a,{A:()=>CartesianPlot_CartesianPlot});var t=l("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),r=l("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),o=l("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs");function generateScale({userScale:e,min:a,max:l,dataExtent:t,range:r,invert:i=!1}){if(e){let o=e.copy(),n=e.domain();if((0===n.length||2===n.length&&0===n[0]&&1===n[1])&&(o=o.domain(t)),void 0!==a||void 0!==l){let e=o.domain(),t=[void 0!==a?a:e[0],void 0!==l?l:e[e.length-1]];o=o.domain(t)}let s=i?[r[1],r[0]]:r,d=o.domain();if(d.length>2){let e=o.copy();return e.domain([d[0],d[d.length-1]]),e.range(s),o.range(d.map(a=>e(a)))}return o.range(s)}if(void 0!==a||void 0!==l){let e=void 0!==a?a:t[0],n=void 0!==l?l:t[1],s=i?[r[1],r[0]]:r;return o.m().domain([e,n]).range(s)}return null}function generateScales(e,a,l,t,r,o,i=[0,1],n=[0,1],s=100,d=100,c=!1){return{xScale:generateScale({userScale:e,min:l,max:t,dataExtent:i,range:[0,s]}),yScale:generateScale({userScale:a,min:r,max:o,dataExtent:n,range:[0,d],invert:!c})}}var i=l("./src/plots/Plot/index.ts");function CartesianContent({bounds:e,xScale:a,yScale:l,xMin:t,xMax:o,yMin:i,yMax:n,invertYAxis:s=!1,data:d,calculateDomains:c,renderContent:m}){let{contentWidth:p,contentHeight:u}=e,h=(0,r.useMemo)(()=>{let{xDomain:e,yDomain:r}=c(d);return generateScales(a,l,t,o,i,n,e,r,p,u,s)},[c,d,a,l,t,o,i,n,p,u,s]);return m({...e,...h,invertYAxis:s})}var CartesianPlot_CartesianPlot=function CartesianPlot({data:e,calculateDomains:a,renderContent:l,xScale:r,yScale:o,xMin:n,xMax:s,yMin:d,yMax:c,invertYAxis:m,...p}){return(0,t.jsx)(i.A,{...p,renderContent:i=>(0,t.jsx)(CartesianContent,{bounds:i,data:e,calculateDomains:a,renderContent:l,xScale:r,yScale:o,xMin:n,xMax:s,yMin:d,yMax:c,invertYAxis:m})})}},"./src/plots/RectPlot/index.ts"(e,a,l){l.d(a,{A:()=>RectPlot_RectPlot});var t=l("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");l("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js");var r=l("./src/shapes/Rect/index.ts"),o=l("./src/types/events/events.ts"),i=l("./src/plots/CartesianPlot/index.ts");let n={strokeColor:"black",strokeWidth:1,fillColor:"red"},calculateRectDomains=e=>{if(0===e.length)return{xDomain:[0,1],yDomain:[0,1]};let a=1/0,l=-1/0,t=1/0,r=-1/0;for(let o of e)a=Math.min(a,o.left),l=Math.max(l,o.left+o.width),t=Math.min(t,o.top),r=Math.max(r,o.top+o.height);return{xDomain:[a,l],yDomain:[t,r]}};var RectPlot_RectPlot=({data:e,config:a,...l})=>(0,t.jsx)(i.A,{...l,data:e,calculateDomains:calculateRectDomains,renderContent:l=>((e,a,l)=>{let{contentTop:i,contentLeft:s,xScale:d,yScale:c,invertYAxis:m,contentHeight:p}=e;return a.map((e,a)=>{let u=e.top,h=e.left,f=e.width,g=e.height;if(d&&(h=d(e.left),e.width>0)){let a=d(e.left+e.width);f=Math.abs(a-h),h=Math.min(h,a)}if(c){let a=c(e.top),l=c(e.top+e.height);u=Math.min(l,a),g=Math.abs(a-l)}else m&&(u=p-(e.top+e.height));return(0,t.jsx)(r.A,{x:s+h,y:i+u,width:f,height:g,fillColor:e.style?.fillColor??l?.fillColor??n.fillColor,strokeColor:e.style?.strokeColor??l?.strokeColor??n.strokeColor,strokeWidth:e.style?.strokeWidth??l?.strokeWidth??n.strokeWidth,strokeDasharray:e.style?.strokeDasharray??l?.strokeDasharray,borderRadius:e.style?.borderRadius??l?.borderRadius??n.borderRadius,opacity:e.style?.opacity??l?.opacity,fillOpacity:e.style?.fillOpacity??l?.fillOpacity,strokeOpacity:e.style?.strokeOpacity??l?.strokeOpacity,className:e.style?.className??l?.className,...o.h(l,a)},`rect-${a}`)})})(l,e,a)})},"./src/shapes/Rect/index.ts"(e,a,l){l.d(a,{A:()=>Rect_Rect});var t=l("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),r=l("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),o=l("./src/helpers/propertyUtils/propertyUtils.ts"),i=l("./src/components/SvgShape/index.ts"),n=l("./src/components/Tooltip/index.ts"),Rect_Rect=({id:e,x:a=0,y:l=0,width:s=0,height:d=0,borderRadius:c=0,fillColor:m,fillOpacity:p,strokeColor:u="black",strokeWidth:h=0,strokeOpacity:f,strokeDasharray:g,opacity:v,className:y,tooltipContent:C,isTooltipActive:k,tooltipStyle:M={},onClick:x,onContextMenu:S,onDoubleClick:b,onMouseDown:T,onMouseUp:w,onMouseEnter:j,onMouseLeave:D,onMouseMove:O,onMouseOver:R,onMouseOut:W,onFocus:_,onBlur:$})=>{let[A,P]=(0,r.useState)(null),E=h;2*h>Math.min(s,d)&&(E=Math.min(s,d)/2);let I={left:a+E/2,top:l+E/2,width:s-E,height:d-E},{borderRadiusTopLeft:N,borderRadiusTopRight:B,borderRadiusBottomLeft:U,borderRadiusBottomRight:F}=o.S(c);return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(i.A,{id:e,ref:P,className:y,d:(({left:e,top:a,width:l,height:t,borderRadiusTopLeft:r,borderRadiusTopRight:o,borderRadiusBottomLeft:i,borderRadiusBottomRight:n})=>{let s=Math.min(.5*l,.5*t),d=Math.min(o,s),c=Math.min(n,s),m=Math.min(i,s),p=Math.min(r,s),u=Math.max(l-d-p,0),h=Math.max(l-m-c,0),f=Math.max(t-p-m,0),g=Math.max(t-d-c,0),v=`M ${e+p} ${a} h ${u} `,y=d?`a${d} ${d} 0 0 1 ${d} ${d} `:"",C=`v ${g} `,k=c?`a${c} ${c} 0 0 1 -${c} ${c} `:"",M=`h -${h} `,x=m?`a${m} ${m} 0 0 1 -${m} -${m} `:"",S=`v -${f} `,b=p?`a${p} ${p} 0 0 1 ${p} -${p} `:"";return`${v}${y}${C}${k}${M}${x}${S}${b} Z`})({...I,borderRadiusTopLeft:N,borderRadiusTopRight:B,borderRadiusBottomLeft:U,borderRadiusBottomRight:F}),fill:m,fillOpacity:p,stroke:u,strokeWidth:E,strokeOpacity:f,strokeDasharray:g?.toString(),opacity:v,onClick:x,onContextMenu:S,onDoubleClick:b,onMouseDown:T,onMouseUp:w,onMouseEnter:j,onMouseLeave:D,onMouseMove:O,onMouseOver:R,onMouseOut:W,onFocus:_,onBlur:$}),null!=C&&!1!==C&&(0,t.jsx)(n.m,{active:k,anchor:A,tooltipStyle:M,children:C})]})}},"./src/stories/index.ts"(e,a,l){l.d(a,{r:()=>StoryActions});var t=l("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");function StoryActions({label:e,items:a,onSelect:l}){return(0,t.jsxs)("fieldset",{children:[(0,t.jsx)("legend",{children:e}),a.map((e,a)=>(0,t.jsx)("button",{type:"button",onClick:e=>l(a,e),children:e},a))]})}}}]);