"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["3x"],{"./src/plots/AreaPlot/AreaPlot.stories.tsx"(e,t,a){a.r(t),a.d(t,{BasicAreaPlot:()=>x,ComparisonWithAndWithoutInversion:()=>P,CurveTypes:()=>g,CustomStyling:()=>O,InteractiveArea:()=>j,LogarithmicScales:()=>S,MultipleAreas:()=>p,PowerScale:()=>w,ScaleOverrideWithMinMax:()=>A,StackedAreas:()=>M,TimeSeriesData:()=>k,WithBorderAndCurve:()=>h,WithEvents:()=>D,WithInvertedYAxis:()=>v,WithInvertedYAxisNoScale:()=>C,WithMinMaxValues:()=>u,WithNoDomainsInScales:()=>f,WithOpacity:()=>W,WithPadding:()=>b,WithScales:()=>m,__namedExportsOrder:()=>T,default:()=>y});var r=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");a("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js");var o=a("./src/shapes/Area/index.ts"),i=a("./node_modules/.pnpm/d3-shape@3.2.1/node_modules/d3-shape/dist/d3-shape.mjs"),s=a("./src/types/events/events.ts"),l=a("./src/plots/CartesianPlot/index.ts");let n={fillColor:"steelblue",fillOpacity:.7,strokeColor:"none",strokeWidth:0,curve:i.l},calculateAreaDomains=e=>{let t=1/0,a=-1/0,r=1/0,o=-1/0,i=!1;for(let s of e)for(let e of[s.topPoints,s.bottomPoints])for(let s of e)i=!0,t=Math.min(t,s.x),a=Math.max(a,s.x),r=Math.min(r,s.y),o=Math.max(o,s.y);return i?{xDomain:[t,a],yDomain:[r,o]}:{xDomain:[0,1],yDomain:[0,1]}};var AreaPlot_AreaPlot=({data:e,config:t,...a})=>(0,r.jsx)(l.A,{...a,data:e,calculateDomains:calculateAreaDomains,renderContent:a=>((e,t,a)=>{let{contentTop:i,contentLeft:l,xScale:d,yScale:c,invertYAxis:y,contentHeight:x}=e;return t.map((e,t)=>{let h=e.topPoints.map(e=>({x:l+(d?d(e.x):e.x),y:i+(c?c(e.y):y?x-e.y:e.y)})),p=e.bottomPoints.map(e=>({x:l+(d?d(e.x):e.x),y:i+(c?c(e.y):y?x-e.y:e.y)}));return(0,r.jsx)(o.A,{topLinePoints:h,bottomLinePoints:p,fillColor:e.style?.fillColor??a?.fillColor??n.fillColor,fillOpacity:e.style?.fillOpacity??a?.fillOpacity??n.fillOpacity,strokeColor:e.style?.strokeColor??a?.strokeColor??n.strokeColor,strokeWidth:e.style?.strokeWidth??a?.strokeWidth??n.strokeWidth,strokeOpacity:e.style?.strokeOpacity??a?.strokeOpacity,opacity:e.style?.opacity??a?.opacity,curve:e.style?.curve??a?.curve??n.curve,className:e.style?.className??a?.className,...s.h(a,t)},`area-${t}`)})})(a,e,t)}),d=a("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs");let Template=e=>(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(AreaPlot_AreaPlot,{...e})});var c=a("./src/stories/index.ts");function InteractiveTemplate(e){let t=e.data.map((e,t)=>`Select area ${t+1}`);return(0,r.jsxs)("figure",{children:[(0,r.jsxs)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,role:"img","aria-label":`Area plot with ${e.data.length} regions between sampled boundaries`,children:[(0,r.jsx)("desc",{children:"Each filled region joins two boundaries. Read its samples below or select it with its button."}),(0,r.jsx)(AreaPlot_AreaPlot,{...e})]}),e.config?.onClick&&(0,r.jsx)(c.r,{label:"Area selection",items:t,onSelect:(t,a)=>e.config?.onClick?.({index:t,event:a})}),e.config?.onDoubleClick&&(0,r.jsx)(c.r,{label:"Inspect areas",items:e.data.map((e,t)=>`Inspect area ${t+1}`),onSelect:(t,a)=>e.config?.onDoubleClick?.({index:t,event:a})}),e.config?.onContextMenu&&(0,r.jsx)(c.r,{label:"Area menus",items:e.data.map((e,t)=>`Open area ${t+1} menu`),onSelect:(t,a)=>e.config?.onContextMenu?.({index:t,event:a})}),(0,r.jsx)("figcaption",{children:e.data.map((e,t)=>(0,r.jsxs)("details",{children:[(0,r.jsxs)("summary",{children:["Area ",t+1,": ",e.topPoints.length," paired sample values"]}),(0,r.jsxs)("table",{children:[(0,r.jsx)("thead",{children:(0,r.jsxs)("tr",{children:[(0,r.jsx)("th",{scope:"col",children:"X"}),(0,r.jsx)("th",{scope:"col",children:"First boundary Y"}),(0,r.jsx)("th",{scope:"col",children:"Second boundary Y"})]})}),(0,r.jsx)("tbody",{children:e.topPoints.map((t,a)=>(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:t.x}),(0,r.jsx)("td",{children:t.y}),(0,r.jsx)("td",{children:e.bottomPoints[a]?.y??0})]},a))})]})]},t))})]})}let generateAreaData=(e=20,t=500,a=100,r=200,o=30,i=20,s=.2)=>{let l=[],n=[];for(let d=0;d<=e;d++){let c=d/e*t,y=a+o*Math.sin(s*d),x=r+i*Math.cos(s*d);l.push({x:c,y:y}),n.push({x:c,y:x})}return[{topPoints:l,bottomPoints:n}]};var y={title:"Plots/AreaPlot",component:AreaPlot_AreaPlot,parameters:{layout:"centered"},tags:["autodocs"]};let x={render:Template,args:{width:500,height:300,padding:20,data:generateAreaData(),config:{fillColor:"steelblue",fillOpacity:.6}}},h={render:Template,args:{width:500,height:300,padding:20,data:generateAreaData(),config:{fillColor:"#3a86ff",fillOpacity:.5,strokeColor:"#0d47a1",strokeWidth:2,curve:i.y}}},p={render:Template,args:{width:500,height:300,padding:20,data:[{topPoints:[{x:0,y:50},{x:100,y:70},{x:200,y:40},{x:300,y:80},{x:400,y:30},{x:500,y:60}],bottomPoints:[{x:0,y:150},{x:100,y:180},{x:200,y:140},{x:300,y:190},{x:400,y:130},{x:500,y:170}],style:{fillColor:"#3a86ff",fillOpacity:.5,curve:i.q}},{topPoints:[{x:0,y:160},{x:100,y:190},{x:200,y:150},{x:300,y:200},{x:400,y:140},{x:500,y:180}],bottomPoints:[{x:0,y:220},{x:100,y:250},{x:200,y:210},{x:300,y:260},{x:400,y:200},{x:500,y:240}],style:{fillColor:"#ff006e",fillOpacity:.5,curve:i.y}}]}},g={render:e=>(0,r.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"20px"},children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("h3",{children:"Linear (default)"}),(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(AreaPlot_AreaPlot,{...e,data:[{...e.data[0],style:{...e.data[0].style,curve:i.l}}]})})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("h3",{children:"Basis"}),(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(AreaPlot_AreaPlot,{...e,data:[{...e.data[0],style:{...e.data[0].style,curve:i.q}}]})})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("h3",{children:"Cardinal"}),(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(AreaPlot_AreaPlot,{...e,data:[{...e.data[0],style:{...e.data[0].style,curve:i.y}}]})})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("h3",{children:"Monotone X"}),(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(AreaPlot_AreaPlot,{...e,data:[{...e.data[0],style:{...e.data[0].style,curve:i.n}}]})})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("h3",{children:"Step"}),(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(AreaPlot_AreaPlot,{...e,data:[{...e.data[0],style:{...e.data[0].style,curve:i.G}}]})})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("h3",{children:"Step After"}),(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(AreaPlot_AreaPlot,{...e,data:[{...e.data[0],style:{...e.data[0].style,curve:i.U}}]})})]})]}),args:{width:500,height:150,padding:20,data:[{topPoints:[{x:0,y:50},{x:100,y:30},{x:200,y:70},{x:300,y:40},{x:400,y:80},{x:500,y:50}],bottomPoints:[{x:0,y:120},{x:100,y:120},{x:200,y:120},{x:300,y:120},{x:400,y:120},{x:500,y:120}],style:{fillColor:"#3a86ff",fillOpacity:.6,strokeColor:"#0d47a1",strokeWidth:2}}]}},m={render:Template,args:{width:500,height:300,padding:20,data:generateAreaData(10,100,30,70,10,10),xScale:d.m().domain([0,100]),yScale:d.m().domain([0,100]),config:{fillColor:"#8338ec",fillOpacity:.6,strokeColor:"#3a0ca3",strokeWidth:2}}},f={render:Template,args:{width:500,height:300,padding:20,data:generateAreaData(),xScale:d.m(),yScale:d.m(),config:{fillColor:"#8338ec",fillOpacity:.6,strokeColor:"#3a0ca3",strokeWidth:2}}},u={render:Template,args:{width:500,height:300,padding:20,data:generateAreaData(),xMin:0,xMax:500,yMin:0,yMax:300,config:{fillColor:"#ff006e",fillOpacity:.6,strokeColor:"#d00000",strokeWidth:2}}},v={render:Template,args:{width:500,height:300,padding:20,data:generateAreaData(),xMin:0,xMax:500,yMin:0,yMax:300,invertYAxis:!0,config:{fillColor:"#80b918",fillOpacity:.6,strokeColor:"#55a630",strokeWidth:2}}},C={render:Template,args:{width:500,height:300,padding:20,data:[{topPoints:[{x:50,y:50},{x:150,y:30},{x:250,y:60},{x:350,y:40},{x:450,y:70}],bottomPoints:[{x:50,y:150},{x:150,y:130},{x:250,y:160},{x:350,y:140},{x:450,y:170}],style:{fillColor:"#3a86ff",fillOpacity:.7}}],invertYAxis:!0}},P={render:e=>(0,r.jsxs)("div",{children:[(0,r.jsx)("h3",{children:"Scaled Y values increase bottom to top (invertYAxis=false)"}),(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(AreaPlot_AreaPlot,{...e,invertYAxis:!1})}),(0,r.jsx)("h3",{children:"Scaled Y values increase top to bottom (invertYAxis=true)"}),(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(AreaPlot_AreaPlot,{...e,invertYAxis:!0})})]}),args:{width:500,height:300,padding:20,data:generateAreaData(),xMin:0,xMax:500,yMin:0,yMax:300,config:{fillColor:"#3a86ff",fillOpacity:.6,strokeColor:"#0d47a1",strokeWidth:2}}},A={render:Template,args:{width:500,height:300,padding:20,data:generateAreaData(),xScale:d.m().domain([0,800]),yScale:d.m().domain([0,400]),xMin:0,xMax:500,yMin:50,yMax:300,config:{fillColor:"#ff006e",fillOpacity:.6,strokeColor:"#d00000",strokeWidth:2}}},M={render:Template,args:{width:500,height:300,padding:20,data:[{topPoints:[{x:0,y:150},{x:100,y:170},{x:200,y:140},{x:300,y:180},{x:400,y:130},{x:500,y:160}],bottomPoints:[{x:0,y:280},{x:100,y:280},{x:200,y:280},{x:300,y:280},{x:400,y:280},{x:500,y:280}],style:{fillColor:"#3a86ff",fillOpacity:.7,curve:i.n}},{topPoints:[{x:0,y:100},{x:100,y:80},{x:200,y:120},{x:300,y:70},{x:400,y:110},{x:500,y:90}],bottomPoints:[{x:0,y:150},{x:100,y:170},{x:200,y:140},{x:300,y:180},{x:400,y:130},{x:500,y:160}],style:{fillColor:"#ff006e",fillOpacity:.7,curve:i.n}},{topPoints:[{x:0,y:50},{x:100,y:50},{x:200,y:50},{x:300,y:50},{x:400,y:50},{x:500,y:50}],bottomPoints:[{x:0,y:100},{x:100,y:80},{x:200,y:120},{x:300,y:70},{x:400,y:110},{x:500,y:90}],style:{fillColor:"#80b918",fillOpacity:.7,curve:i.n}}]}},k={render:Template,args:{width:500,height:300,padding:20,data:[{topPoints:Array.from({length:12},(e,t)=>({x:new Date(2023,t,1).getTime(),y:50+30*Math.random()})),bottomPoints:Array.from({length:12},(e,t)=>({x:new Date(2023,t,1).getTime(),y:150+30*Math.random()})),style:{fillColor:"#3a86ff",fillOpacity:.6,strokeColor:"#0d47a1",strokeWidth:2,curve:i.n}}],xScale:d.w().domain([new Date(2023,0,1),new Date(2023,11,1)]),yScale:d.m().domain([0,200])}},S={render:Template,args:{width:500,height:300,padding:20,data:[{topPoints:[{x:1,y:100},{x:10,y:200},{x:100,y:400},{x:1e3,y:800}],bottomPoints:[{x:1,y:50},{x:10,y:100},{x:100,y:200},{x:1e3,y:400}],style:{fillColor:"#3a86ff",fillOpacity:.6,strokeColor:"#0d47a1",strokeWidth:2}}],xScale:d.Z(),yScale:d.Z()}},w={render:Template,args:{width:500,height:300,padding:20,data:[{topPoints:Array.from({length:10},(e,t)=>({x:50*t,y:50+2*Math.pow(t,2)})),bottomPoints:Array.from({length:10},(e,t)=>({x:50*t,y:10+ +Math.pow(t,2)})),style:{fillColor:"#ff006e",fillOpacity:.6,strokeColor:"#d00000",strokeWidth:2}}],xScale:d.m(),yScale:d.R().exponent(2)}},j={render:InteractiveTemplate,args:{width:500,height:300,padding:20,data:generateAreaData(),xMin:0,xMax:500,yMin:0,yMax:300,config:{fillColor:"#3a86ff",fillOpacity:.6,strokeColor:"#0d47a1",strokeWidth:2,className:"fadeTransition-y0yR8oXHGn",onMouseEnter:({event:e})=>{let t=e.target;t.style.fillOpacity="0.8",t.style.fill="#ff006e"},onMouseLeave:({event:e})=>{let t=e.target;t.style.fillOpacity="",t.style.fill=""},onClick:({index:e})=>{alert(`Area ${e+1} clicked!`)}}}},O={render:Template,args:{width:500,height:300,padding:20,data:[{topPoints:[{x:0,y:50},{x:100,y:70},{x:200,y:40},{x:300,y:80},{x:400,y:30},{x:500,y:60}],bottomPoints:[{x:0,y:150},{x:100,y:180},{x:200,y:140},{x:300,y:190},{x:400,y:130},{x:500,y:170}],style:{fillColor:"#3a86ff",fillOpacity:.6,strokeColor:"#0d47a1",strokeWidth:2,className:"dropShadow-KoLehAkGSv"}}]}},b={render:Template,args:{width:500,height:300,padding:[40,20,30,50],data:generateAreaData(),xMin:0,xMax:500,yMin:0,yMax:300,config:{fillColor:"#3a86ff",fillOpacity:.6,strokeColor:"#0d47a1",strokeWidth:2}}},W={render:Template,args:{width:500,height:300,padding:20,data:[{topPoints:[{x:0,y:50},{x:100,y:70},{x:200,y:40},{x:300,y:80},{x:400,y:30},{x:500,y:60}],bottomPoints:[{x:0,y:150},{x:100,y:180},{x:200,y:140},{x:300,y:190},{x:400,y:130},{x:500,y:170}],style:{fillColor:"#3a86ff",fillOpacity:.4,strokeColor:"#0d47a1",strokeWidth:2,strokeOpacity:.7,opacity:.8}}]}},D={render:InteractiveTemplate,args:{width:500,height:300,padding:20,data:[{topPoints:[{x:0,y:50},{x:100,y:70},{x:200,y:40},{x:300,y:80},{x:400,y:30},{x:500,y:60}],bottomPoints:[{x:0,y:150},{x:100,y:180},{x:200,y:140},{x:300,y:190},{x:400,y:130},{x:500,y:170}]}],config:{fillColor:"#3a86ff",fillOpacity:.6,strokeColor:"#0d47a1",strokeWidth:2,onClick:({index:e})=>alert(`Clicked area ${e}.`),onMouseEnter:({event:e})=>e.target.style.fill="#ff006e",onMouseLeave:({event:e})=>e.target.style.fill="",onMouseDown:({event:e})=>e.target.style.fillOpacity="0.8",onMouseUp:({event:e})=>e.target.style.fillOpacity="0.6",onDoubleClick:()=>alert("Double clicked!"),onContextMenu:()=>alert("Context menu opened!"),onFocus:({event:e})=>e.target.style.fill="#80b918",onBlur:({event:e})=>e.target.style.fill=""}}},T=["BasicAreaPlot","WithBorderAndCurve","MultipleAreas","CurveTypes","WithScales","WithNoDomainsInScales","WithMinMaxValues","WithInvertedYAxis","WithInvertedYAxisNoScale","ComparisonWithAndWithoutInversion","ScaleOverrideWithMinMax","StackedAreas","TimeSeriesData","LogarithmicScales","PowerScale","InteractiveArea","CustomStyling","WithPadding","WithOpacity","WithEvents"];x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: generateAreaData(),
    config: {
      fillColor: "steelblue",
      fillOpacity: 0.6,
    },
  },
}`,...x.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: generateAreaData(),
    config: {
      fillColor: "#3a86ff",
      fillOpacity: 0.5,
      strokeColor: "#0d47a1",
      strokeWidth: 2,
      curve: curveCardinal,
    },
  },
}`,...h.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: [
      {
        topPoints: [
          { x: 0, y: 50 },
          { x: 100, y: 70 },
          { x: 200, y: 40 },
          { x: 300, y: 80 },
          { x: 400, y: 30 },
          { x: 500, y: 60 },
        ],
        bottomPoints: [
          { x: 0, y: 150 },
          { x: 100, y: 180 },
          { x: 200, y: 140 },
          { x: 300, y: 190 },
          { x: 400, y: 130 },
          { x: 500, y: 170 },
        ],
        style: {
          fillColor: "#3a86ff",
          fillOpacity: 0.5,
          curve: curveBasis,
        },
      },
      {
        topPoints: [
          { x: 0, y: 160 },
          { x: 100, y: 190 },
          { x: 200, y: 150 },
          { x: 300, y: 200 },
          { x: 400, y: 140 },
          { x: 500, y: 180 },
        ],
        bottomPoints: [
          { x: 0, y: 220 },
          { x: 100, y: 250 },
          { x: 200, y: 210 },
          { x: 300, y: 260 },
          { x: 400, y: 200 },
          { x: 500, y: 240 },
        ],
        style: {
          fillColor: "#ff006e",
          fillOpacity: 0.5,
          curve: curveCardinal,
        },
      },
    ],
  },
}`,...p.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div>
        <h3>Linear (default)</h3>
        <svg width={(args.width ?? 500) + 20} height={(args.height ?? 300) + 20}>
          <AreaPlot {...args} data={[{...args.data[0], style: { ...args.data[0].style, curve: curveLinear }}]} />
        </svg>
      </div>
      <div>
        <h3>Basis</h3>
        <svg width={(args.width ?? 500) + 20} height={(args.height ?? 300) + 20}>
          <AreaPlot {...args} data={[{...args.data[0], style: { ...args.data[0].style, curve: curveBasis }}]} />
        </svg>
      </div>
      <div>
        <h3>Cardinal</h3>
        <svg width={(args.width ?? 500) + 20} height={(args.height ?? 300) + 20}>
          <AreaPlot {...args} data={[{...args.data[0], style: { ...args.data[0].style, curve: curveCardinal }}]} />
        </svg>
      </div>
      <div>
        <h3>Monotone X</h3>
        <svg width={(args.width ?? 500) + 20} height={(args.height ?? 300) + 20}>
          <AreaPlot {...args} data={[{...args.data[0], style: { ...args.data[0].style, curve: curveMonotoneX }}]} />
        </svg>
      </div>
      <div>
        <h3>Step</h3>
        <svg width={(args.width ?? 500) + 20} height={(args.height ?? 300) + 20}>
          <AreaPlot {...args} data={[{...args.data[0], style: { ...args.data[0].style, curve: curveStep }}]} />
        </svg>
      </div>
      <div>
        <h3>Step After</h3>
        <svg width={(args.width ?? 500) + 20} height={(args.height ?? 300) + 20}>
          <AreaPlot {...args} data={[{...args.data[0], style: { ...args.data[0].style, curve: curveStepAfter }}]} />
        </svg>
      </div>
    </div>
  ),
  args: {
    width: 500,
    height: 150,
    padding: 20,
    data: [
      {
        topPoints: [
          { x: 0, y: 50 },
          { x: 100, y: 30 },
          { x: 200, y: 70 },
          { x: 300, y: 40 },
          { x: 400, y: 80 },
          { x: 500, y: 50 },
        ],
        bottomPoints: [
          { x: 0, y: 120 },
          { x: 100, y: 120 },
          { x: 200, y: 120 },
          { x: 300, y: 120 },
          { x: 400, y: 120 },
          { x: 500, y: 120 },
        ],
        style: {
          fillColor: "#3a86ff",
          fillOpacity: 0.6,
          strokeColor: "#0d47a1",
          strokeWidth: 2,
        },
      },
    ],
  },
}`,...g.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: generateAreaData(10, 100, 30, 70, 10, 10),
    xScale: scaleLinear().domain([0, 100]),
    yScale: scaleLinear().domain([0, 100]),
    config: {
      fillColor: "#8338ec",
      fillOpacity: 0.6,
      strokeColor: "#3a0ca3",
      strokeWidth: 2,
    },
  },
}`,...m.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: generateAreaData(),
    xScale: scaleLinear(), // No domain provided, component will calculate it
    yScale: scaleLinear(), // No domain provided, component will calculate it
    config: {
      fillColor: "#8338ec",
      fillOpacity: 0.6,
      strokeColor: "#3a0ca3",
      strokeWidth: 2,
    },
  },
}`,...f.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: generateAreaData(),
    xMin: 0,
    xMax: 500,
    yMin: 0,
    yMax: 300,
    config: {
      fillColor: "#ff006e",
      fillOpacity: 0.6,
      strokeColor: "#d00000",
      strokeWidth: 2,
    },
  },
}`,...u.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: generateAreaData(),
    xMin: 0,
    xMax: 500,
    yMin: 0,
    yMax: 300,
    invertYAxis: true,
    config: {
      fillColor: "#80b918",
      fillOpacity: 0.6,
      strokeColor: "#55a630",
      strokeWidth: 2,
    },
  },
}`,...v.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: [
      {
        topPoints: [
          { x: 50, y: 50 },
          { x: 150, y: 30 },
          { x: 250, y: 60 },
          { x: 350, y: 40 },
          { x: 450, y: 70 },
        ],
        bottomPoints: [
          { x: 50, y: 150 },
          { x: 150, y: 130 },
          { x: 250, y: 160 },
          { x: 350, y: 140 },
          { x: 450, y: 170 },
        ],
        style: {
          fillColor: "#3a86ff",
          fillOpacity: 0.7,
        }
      }
    ],
    invertYAxis: true,
  },
}`,...C.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div>
      <h3>Scaled Y values increase bottom to top (invertYAxis=false)</h3>
      <svg width={(args.width ?? 500) + 20} height={(args.height ?? 300) + 20}>
        <AreaPlot {...args} invertYAxis={false} />
      </svg>
      
      <h3>Scaled Y values increase top to bottom (invertYAxis=true)</h3>
      <svg width={(args.width ?? 500) + 20} height={(args.height ?? 300) + 20}>
        <AreaPlot {...args} invertYAxis={true} />
      </svg>
    </div>
  ),
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: generateAreaData(),
    xMin: 0,
    xMax: 500,
    yMin: 0,
    yMax: 300,
    config: {
      fillColor: "#3a86ff",
      fillOpacity: 0.6,
      strokeColor: "#0d47a1",
      strokeWidth: 2,
    },
  },
}`,...P.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: generateAreaData(),
    xScale: scaleLinear().domain([0, 800]), // Domain will be overridden by xMin, xMax
    yScale: scaleLinear().domain([0, 400]), // Domain will be overridden by yMin, yMax
    xMin: 0,
    xMax: 500,
    yMin: 50,
    yMax: 300,
    config: {
      fillColor: "#ff006e",
      fillOpacity: 0.6,
      strokeColor: "#d00000",
      strokeWidth: 2,
    },
  },
}`,...A.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: [
      // Bottom area
      {
        topPoints: [
          { x: 0, y: 150 },
          { x: 100, y: 170 },
          { x: 200, y: 140 },
          { x: 300, y: 180 },
          { x: 400, y: 130 },
          { x: 500, y: 160 },
        ],
        bottomPoints: [
          { x: 0, y: 280 },
          { x: 100, y: 280 },
          { x: 200, y: 280 },
          { x: 300, y: 280 },
          { x: 400, y: 280 },
          { x: 500, y: 280 },
        ],
        style: {
          fillColor: "#3a86ff",
          fillOpacity: 0.7,
          curve: curveMonotoneX,
        },
      },
      // Middle area
      {
        topPoints: [
          { x: 0, y: 100 },
          { x: 100, y: 80 },
          { x: 200, y: 120 },
          { x: 300, y: 70 },
          { x: 400, y: 110 },
          { x: 500, y: 90 },
        ],
        bottomPoints: [
          { x: 0, y: 150 },
          { x: 100, y: 170 },
          { x: 200, y: 140 },
          { x: 300, y: 180 },
          { x: 400, y: 130 },
          { x: 500, y: 160 },
        ],
        style: {
          fillColor: "#ff006e",
          fillOpacity: 0.7,
          curve: curveMonotoneX,
        },
      },
      // Top area
      {
        topPoints: [
          { x: 0, y: 50 },
          { x: 100, y: 50 },
          { x: 200, y: 50 },
          { x: 300, y: 50 },
          { x: 400, y: 50 },
          { x: 500, y: 50 },
        ],
        bottomPoints: [
          { x: 0, y: 100 },
          { x: 100, y: 80 },
          { x: 200, y: 120 },
          { x: 300, y: 70 },
          { x: 400, y: 110 },
          { x: 500, y: 90 },
        ],
        style: {
          fillColor: "#80b918",
          fillOpacity: 0.7,
          curve: curveMonotoneX,
        },
      },
    ],
  },
}`,...M.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: [
      {
        topPoints: Array.from({ length: 12 }, (_, i) => ({
          x: new Date(2023, i, 1).getTime(),
          y: 50 + Math.random() * 30,
        })),
        bottomPoints: Array.from({ length: 12 }, (_, i) => ({
          x: new Date(2023, i, 1).getTime(),
          y: 150 + Math.random() * 30,
        })),
        style: {
          fillColor: "#3a86ff",
          fillOpacity: 0.6,
          strokeColor: "#0d47a1",
          strokeWidth: 2,
          curve: curveMonotoneX,
        },
      },
    ],
    xScale: scaleTime()
      .domain([new Date(2023, 0, 1), new Date(2023, 11, 1)]),
    yScale: scaleLinear().domain([0, 200]),
  },
}`,...k.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: [
      {
        topPoints: [
          { x: 1, y: 100 },
          { x: 10, y: 200 },
          { x: 100, y: 400 },
          { x: 1000, y: 800 },
        ],
        bottomPoints: [
          { x: 1, y: 50 },
          { x: 10, y: 100 },
          { x: 100, y: 200 },
          { x: 1000, y: 400 },
        ],
        style: {
          fillColor: "#3a86ff",
          fillOpacity: 0.6,
          strokeColor: "#0d47a1",
          strokeWidth: 2,
        },
      },
    ],
    xScale: scaleLog(),
    yScale: scaleLog(),
  },
}`,...S.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: [
      {
        topPoints: Array.from({ length: 10 }, (_, i) => ({
          x: i * 50,
          y: 50 + Math.pow(i, 2) * 2,
        })),
        bottomPoints: Array.from({ length: 10 }, (_, i) => ({
          x: i * 50,
          y: 10 + Math.pow(i, 2) * 1,
        })),
        style: {
          fillColor: "#ff006e",
          fillOpacity: 0.6,
          strokeColor: "#d00000",
          strokeWidth: 2,
        },
      },
    ],
    xScale: scaleLinear(),
    yScale: scalePow().exponent(2),
  },
}`,...w.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: InteractiveTemplate,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: generateAreaData(),
    xMin: 0,
    xMax: 500,
    yMin: 0,
    yMax: 300,
    config: {
      fillColor: "#3a86ff",
      fillOpacity: 0.6,
      strokeColor: "#0d47a1",
      strokeWidth: 2,
      className: styles.fadeTransition,
      onMouseEnter: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.fillOpacity = "0.8";
        target.style.fill = "#ff006e";
      },
      onMouseLeave: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.fillOpacity = "";
        target.style.fill = "";
      },
      onClick: ({ index }) => {
        alert(\`Area $\{index + 1} clicked!\`);
      },
    },
  },
}`,...j.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: [
      {
        topPoints: [
          { x: 0, y: 50 },
          { x: 100, y: 70 },
          { x: 200, y: 40 },
          { x: 300, y: 80 },
          { x: 400, y: 30 },
          { x: 500, y: 60 },
        ],
        bottomPoints: [
          { x: 0, y: 150 },
          { x: 100, y: 180 },
          { x: 200, y: 140 },
          { x: 300, y: 190 },
          { x: 400, y: 130 },
          { x: 500, y: 170 },
        ],
        style: {
          fillColor: "#3a86ff",
          fillOpacity: 0.6,
          strokeColor: "#0d47a1",
          strokeWidth: 2,
          className: styles.dropShadow,
        },
      },
    ],
  },
}`,...O.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [40, 20, 30, 50], // top, right, bottom, left
    data: generateAreaData(),
    xMin: 0,
    xMax: 500,
    yMin: 0,
    yMax: 300,
    config: {
      fillColor: "#3a86ff",
      fillOpacity: 0.6,
      strokeColor: "#0d47a1", 
      strokeWidth: 2,
    },
  },
}`,...b.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: [
      {
        topPoints: [
          { x: 0, y: 50 },
          { x: 100, y: 70 },
          { x: 200, y: 40 },
          { x: 300, y: 80 },
          { x: 400, y: 30 },
          { x: 500, y: 60 },
        ],
        bottomPoints: [
          { x: 0, y: 150 },
          { x: 100, y: 180 },
          { x: 200, y: 140 },
          { x: 300, y: 190 },
          { x: 400, y: 130 },
          { x: 500, y: 170 },
        ],
        style: {
          fillColor: "#3a86ff",
          fillOpacity: 0.4,
          strokeColor: "#0d47a1",
          strokeWidth: 2,
          strokeOpacity: 0.7,
          opacity: 0.8,
        },
      },
    ],
  },
}`,...W.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: InteractiveTemplate,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: [
      {
        topPoints: [
          { x: 0, y: 50 },
          { x: 100, y: 70 },
          { x: 200, y: 40 },
          { x: 300, y: 80 },
          { x: 400, y: 30 },
          { x: 500, y: 60 },
        ],
        bottomPoints: [
          { x: 0, y: 150 },
          { x: 100, y: 180 },
          { x: 200, y: 140 },
          { x: 300, y: 190 },
          { x: 400, y: 130 },
          { x: 500, y: 170 },
        ],
      },
    ],
    config: {
      fillColor: "#3a86ff",
      fillOpacity: 0.6,
      strokeColor: "#0d47a1",
      strokeWidth: 2,
      onClick: ({ index }) => 
        alert(\`Clicked area $\{index}.\`),
      onMouseEnter: ({ event }) => (event.target as SVGPathElement).style.fill = "#ff006e",
      onMouseLeave: ({ event }) => (event.target as SVGPathElement).style.fill = "",
      onMouseDown: ({ event }) => (event.target as SVGPathElement).style.fillOpacity = "0.8",
      onMouseUp: ({ event }) => (event.target as SVGPathElement).style.fillOpacity = "0.6",
      onDoubleClick: () => alert("Double clicked!"),
      onContextMenu: () => alert("Context menu opened!"),
      onFocus: ({ event }) => (event.target as SVGPathElement).style.fill = "#80b918",
      onBlur: ({ event }) => (event.target as SVGPathElement).style.fill = "",
    }
  },
}`,...D.parameters?.docs?.source}}}},"./src/plots/CartesianPlot/index.ts"(e,t,a){a.d(t,{A:()=>CartesianPlot_CartesianPlot});var r=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),i=a("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs");function generateScale({userScale:e,min:t,max:a,dataExtent:r,range:o,invert:s=!1}){if(e){let i=e.copy(),l=e.domain();if((0===l.length||2===l.length&&0===l[0]&&1===l[1])&&(i=i.domain(r)),void 0!==t||void 0!==a){let e=i.domain(),r=[void 0!==t?t:e[0],void 0!==a?a:e[e.length-1]];i=i.domain(r)}let n=s?[o[1],o[0]]:o,d=i.domain();if(d.length>2){let e=i.copy();return e.domain([d[0],d[d.length-1]]),e.range(n),i.range(d.map(t=>e(t)))}return i.range(n)}if(void 0!==t||void 0!==a){let e=void 0!==t?t:r[0],l=void 0!==a?a:r[1],n=s?[o[1],o[0]]:o;return i.m().domain([e,l]).range(n)}return null}function generateScales(e,t,a,r,o,i,s=[0,1],l=[0,1],n=100,d=100,c=!1){return{xScale:generateScale({userScale:e,min:a,max:r,dataExtent:s,range:[0,n]}),yScale:generateScale({userScale:t,min:o,max:i,dataExtent:l,range:[0,d],invert:!c})}}var s=a("./src/plots/Plot/index.ts");function CartesianContent({bounds:e,xScale:t,yScale:a,xMin:r,xMax:i,yMin:s,yMax:l,invertYAxis:n=!1,data:d,calculateDomains:c,renderContent:y}){let{contentWidth:x,contentHeight:h}=e,p=(0,o.useMemo)(()=>{let{xDomain:e,yDomain:o}=c(d);return generateScales(t,a,r,i,s,l,e,o,x,h,n)},[c,d,t,a,r,i,s,l,x,h,n]);return y({...e,...p,invertYAxis:n})}var CartesianPlot_CartesianPlot=function CartesianPlot({data:e,calculateDomains:t,renderContent:a,xScale:o,yScale:i,xMin:l,xMax:n,yMin:d,yMax:c,invertYAxis:y,...x}){return(0,r.jsx)(s.A,{...x,renderContent:s=>(0,r.jsx)(CartesianContent,{bounds:s,data:e,calculateDomains:t,renderContent:a,xScale:o,yScale:i,xMin:l,xMax:n,yMin:d,yMax:c,invertYAxis:y})})}},"./src/shapes/Area/index.ts"(e,t,a){a.d(t,{A:()=>Area_Area});var r=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),i=a("./node_modules/.pnpm/d3-shape@3.2.1/node_modules/d3-shape/dist/d3-shape.mjs");function createAreaPath(e,t,a=i.l){return e.length&&t.length&&i.W().x(e=>e.x).y0((e,a)=>t[a]?.y??0).y1(e=>e.y).curve(a)(e)||""}var s=a("./src/components/SvgShape/index.ts"),l=a("./src/components/Tooltip/index.ts"),Area_Area=({id:e,topLinePoints:t=[],bottomLinePoints:a=[],curve:n=i.l,fillColor:d="steelblue",fillOpacity:c=1,strokeColor:y="none",strokeWidth:x=0,strokeOpacity:h=1,opacity:p=1,className:g,tooltipContent:m,isTooltipActive:f,tooltipStyle:u={},onClick:v,onContextMenu:C,onDoubleClick:P,onMouseDown:A,onMouseUp:M,onMouseEnter:k,onMouseLeave:S,onMouseMove:w,onMouseOver:j,onMouseOut:O,onFocus:b,onBlur:W})=>{let[D,T]=(0,o.useState)(null),_=createAreaPath(t,a,n);return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(s.A,{id:e,ref:T,className:g,d:_,fill:d,fillOpacity:c,stroke:y,strokeWidth:x,strokeOpacity:h,opacity:p,onClick:v,onContextMenu:C,onDoubleClick:P,onMouseDown:A,onMouseUp:M,onMouseEnter:k,onMouseLeave:S,onMouseMove:w,onMouseOver:j,onMouseOut:O,onFocus:b,onBlur:W}),null!=m&&!1!==m&&(0,r.jsx)(l.m,{active:f,anchor:D,tooltipStyle:u,children:m})]})}},"./src/stories/index.ts"(e,t,a){a.d(t,{r:()=>StoryActions});var r=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");function StoryActions({label:e,items:t,onSelect:a}){return(0,r.jsxs)("fieldset",{children:[(0,r.jsx)("legend",{children:e}),t.map((e,t)=>(0,r.jsx)("button",{type:"button",onClick:e=>a(t,e),children:e},t))]})}}}]);