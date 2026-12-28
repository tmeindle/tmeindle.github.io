"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["3x"],{"./src/plots/AreaPlot/AreaPlot.stories.tsx"(e,t,a){a.r(t),a.d(t,{BasicAreaPlot:()=>p,ComparisonWithAndWithoutInversion:()=>P,CurveTypes:()=>f,CustomStyling:()=>W,InteractiveArea:()=>O,LogarithmicScales:()=>b,MultipleAreas:()=>m,PowerScale:()=>j,ScaleOverrideWithMinMax:()=>M,StackedAreas:()=>S,TimeSeriesData:()=>w,WithBorderAndCurve:()=>g,WithEvents:()=>_,WithInvertedYAxis:()=>A,WithInvertedYAxisNoScale:()=>k,WithMinMaxValues:()=>C,WithNoDomainsInScales:()=>v,WithOpacity:()=>T,WithPadding:()=>D,WithScales:()=>u,__namedExportsOrder:()=>L,default:()=>h});var r=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=a("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs"),i=a("./node_modules/.pnpm/d3-shape@3.2.1/node_modules/d3-shape/dist/d3-shape.mjs"),s=a("storybook/actions"),l=a("./src/shapes/Area/index.ts"),n=a("./src/types/events/events.ts"),d=a("./src/frames/CartesianPlot/index.ts"),c=a("./src/helpers/transformPoints/transformPoints.ts");let y={fillColor:"steelblue",fillOpacity:.7,strokeColor:"none",strokeWidth:0,curve:i.l},calculateAreaDomains=e=>c.b(e.flatMap(e=>[e.topPoints,e.bottomPoints])),AreaPlotComponent=function AreaPlot({data:e,config:t,...a}){let o=d.j({...a,data:e,calculateDomains:calculateAreaDomains});return(0,r.jsx)(d.A,{...a,children:e.map((e,a)=>(0,r.jsx)(l.A,{topLinePoints:c._(e.topPoints,o),bottomLinePoints:c._(e.bottomPoints,o),fillColor:e.style?.fillColor??t?.fillColor??y.fillColor,fillOpacity:e.style?.fillOpacity??t?.fillOpacity??y.fillOpacity,strokeColor:e.style?.strokeColor??t?.strokeColor??y.strokeColor,strokeWidth:e.style?.strokeWidth??t?.strokeWidth??y.strokeWidth,strokeOpacity:e.style?.strokeOpacity??t?.strokeOpacity,opacity:e.style?.opacity??t?.opacity,curve:e.style?.curve??t?.curve??y.curve,className:e.style?.className??t?.className,...n.h(t,a)},`area-${a}`))})};function Template(e){let{width:t,height:a}=e;return(0,r.jsx)("svg",{width:(t??500)+20,height:(a??300)+20,children:(0,r.jsx)(AreaPlotComponent,{...e})})}var x=a("./src/stories/index.ts");function InteractiveTemplate(e){let{data:t,config:a,width:o,height:i}=e,s=t.map((e,t)=>`Select area ${t+1}`);return(0,r.jsxs)("figure",{children:[(0,r.jsxs)("svg",{width:(o??500)+20,height:(i??300)+20,role:"img","aria-label":`Area plot with ${t.length} regions between sampled boundaries`,children:[(0,r.jsx)("desc",{children:"Each filled region joins two boundaries. Read its samples below or select it with its button."}),(0,r.jsx)(AreaPlotComponent,{...e})]}),a?.onClick&&(0,r.jsx)(x.r,{label:"Area selection",items:s,onSelect:(e,t)=>a.onClick?.({index:e,event:t})}),a?.onDoubleClick&&(0,r.jsx)(x.r,{label:"Inspect areas",items:t.map((e,t)=>`Inspect area ${t+1}`),onSelect:(e,t)=>a.onDoubleClick?.({index:e,event:t})}),a?.onContextMenu&&(0,r.jsx)(x.r,{label:"Area menus",items:t.map((e,t)=>`Open area ${t+1} menu`),onSelect:(e,t)=>a.onContextMenu?.({index:e,event:t})}),(0,r.jsx)("figcaption",{children:t.map((e,t)=>(0,r.jsxs)("details",{children:[(0,r.jsxs)("summary",{children:["Area ",t+1,": ",e.topPoints.length," paired sample values"]}),(0,r.jsxs)("table",{children:[(0,r.jsx)("thead",{children:(0,r.jsxs)("tr",{children:[(0,r.jsx)("th",{scope:"col",children:"X"}),(0,r.jsx)("th",{scope:"col",children:"First boundary Y"}),(0,r.jsx)("th",{scope:"col",children:"Second boundary Y"})]})}),(0,r.jsx)("tbody",{children:e.topPoints.map((t,a)=>(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:t.x}),(0,r.jsx)("td",{children:t.y}),(0,r.jsx)("td",{children:e.bottomPoints[a]?.y??0})]},a))})]})]},t))})]})}let generateAreaData=(e=20,t=500,a=100,r=200,o=30,i=20,s=.2)=>{let l=[],n=[];for(let d=0;d<=e;d++){let c=d/e*t,y=a+o*Math.sin(s*d),x=r+i*Math.cos(s*d);l.push({x:c,y:y}),n.push({x:c,y:x})}return[{topPoints:l,bottomPoints:n}]};var h={title:"Plots/AreaPlot",component:AreaPlotComponent,parameters:{layout:"centered"},tags:["autodocs"]};let p={render:Template,args:{width:500,height:300,padding:20,data:generateAreaData(),config:{fillColor:"steelblue",fillOpacity:.6}}},g={render:Template,args:{width:500,height:300,padding:20,data:generateAreaData(),config:{fillColor:"#3a86ff",fillOpacity:.5,strokeColor:"#0d47a1",strokeWidth:2,curve:i.y}}},m={render:Template,args:{width:500,height:300,padding:20,data:[{topPoints:[{x:0,y:50},{x:100,y:70},{x:200,y:40},{x:300,y:80},{x:400,y:30},{x:500,y:60}],bottomPoints:[{x:0,y:150},{x:100,y:180},{x:200,y:140},{x:300,y:190},{x:400,y:130},{x:500,y:170}],style:{fillColor:"#3a86ff",fillOpacity:.5,curve:i.q}},{topPoints:[{x:0,y:160},{x:100,y:190},{x:200,y:150},{x:300,y:200},{x:400,y:140},{x:500,y:180}],bottomPoints:[{x:0,y:220},{x:100,y:250},{x:200,y:210},{x:300,y:260},{x:400,y:200},{x:500,y:240}],style:{fillColor:"#ff006e",fillOpacity:.5,curve:i.y}}]}},f={render:e=>(0,r.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"20px"},children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("h3",{children:"Linear (default)"}),(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(AreaPlotComponent,{...e,data:[{...e.data[0],style:{...e.data[0].style,curve:i.l}}]})})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("h3",{children:"Basis"}),(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(AreaPlotComponent,{...e,data:[{...e.data[0],style:{...e.data[0].style,curve:i.q}}]})})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("h3",{children:"Cardinal"}),(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(AreaPlotComponent,{...e,data:[{...e.data[0],style:{...e.data[0].style,curve:i.y}}]})})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("h3",{children:"Monotone X"}),(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(AreaPlotComponent,{...e,data:[{...e.data[0],style:{...e.data[0].style,curve:i.n}}]})})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("h3",{children:"Step"}),(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(AreaPlotComponent,{...e,data:[{...e.data[0],style:{...e.data[0].style,curve:i.G}}]})})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("h3",{children:"Step After"}),(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(AreaPlotComponent,{...e,data:[{...e.data[0],style:{...e.data[0].style,curve:i.U}}]})})]})]}),args:{width:500,height:150,padding:20,data:[{topPoints:[{x:0,y:50},{x:100,y:30},{x:200,y:70},{x:300,y:40},{x:400,y:80},{x:500,y:50}],bottomPoints:[{x:0,y:120},{x:100,y:120},{x:200,y:120},{x:300,y:120},{x:400,y:120},{x:500,y:120}],style:{fillColor:"#3a86ff",fillOpacity:.6,strokeColor:"#0d47a1",strokeWidth:2}}]}},u={render:Template,args:{width:500,height:300,padding:20,data:generateAreaData(10,100,30,70,10,10),xScale:o.m().domain([0,100]),yScale:o.m().domain([0,100]),config:{fillColor:"#8338ec",fillOpacity:.6,strokeColor:"#3a0ca3",strokeWidth:2}}},v={render:Template,args:{width:500,height:300,padding:20,data:generateAreaData(),xScale:o.m(),yScale:o.m(),config:{fillColor:"#8338ec",fillOpacity:.6,strokeColor:"#3a0ca3",strokeWidth:2}}},C={render:Template,args:{width:500,height:300,padding:20,data:generateAreaData(),xMin:0,xMax:500,yMin:0,yMax:300,config:{fillColor:"#ff006e",fillOpacity:.6,strokeColor:"#d00000",strokeWidth:2}}},A={render:Template,args:{width:500,height:300,padding:20,data:generateAreaData(),xMin:0,xMax:500,yMin:0,yMax:300,invertYAxis:!0,config:{fillColor:"#80b918",fillOpacity:.6,strokeColor:"#55a630",strokeWidth:2}}},k={render:Template,args:{width:500,height:300,padding:20,data:[{topPoints:[{x:50,y:50},{x:150,y:30},{x:250,y:60},{x:350,y:40},{x:450,y:70}],bottomPoints:[{x:50,y:150},{x:150,y:130},{x:250,y:160},{x:350,y:140},{x:450,y:170}],style:{fillColor:"#3a86ff",fillOpacity:.7}}],invertYAxis:!0}},P={render:e=>(0,r.jsxs)("div",{children:[(0,r.jsx)("h3",{children:"Scaled Y values increase bottom to top (invertYAxis=false)"}),(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(AreaPlotComponent,{...e,invertYAxis:!1})}),(0,r.jsx)("h3",{children:"Scaled Y values increase top to bottom (invertYAxis=true)"}),(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(AreaPlotComponent,{...e,invertYAxis:!0})})]}),args:{width:500,height:300,padding:20,data:generateAreaData(),xMin:0,xMax:500,yMin:0,yMax:300,config:{fillColor:"#3a86ff",fillOpacity:.6,strokeColor:"#0d47a1",strokeWidth:2}}},M={render:Template,args:{width:500,height:300,padding:20,data:generateAreaData(),xScale:o.m().domain([0,800]),yScale:o.m().domain([0,400]),xMin:0,xMax:500,yMin:50,yMax:300,config:{fillColor:"#ff006e",fillOpacity:.6,strokeColor:"#d00000",strokeWidth:2}}},S={render:Template,args:{width:500,height:300,padding:20,data:[{topPoints:[{x:0,y:150},{x:100,y:170},{x:200,y:140},{x:300,y:180},{x:400,y:130},{x:500,y:160}],bottomPoints:[{x:0,y:280},{x:100,y:280},{x:200,y:280},{x:300,y:280},{x:400,y:280},{x:500,y:280}],style:{fillColor:"#3a86ff",fillOpacity:.7,curve:i.n}},{topPoints:[{x:0,y:100},{x:100,y:80},{x:200,y:120},{x:300,y:70},{x:400,y:110},{x:500,y:90}],bottomPoints:[{x:0,y:150},{x:100,y:170},{x:200,y:140},{x:300,y:180},{x:400,y:130},{x:500,y:160}],style:{fillColor:"#ff006e",fillOpacity:.7,curve:i.n}},{topPoints:[{x:0,y:50},{x:100,y:50},{x:200,y:50},{x:300,y:50},{x:400,y:50},{x:500,y:50}],bottomPoints:[{x:0,y:100},{x:100,y:80},{x:200,y:120},{x:300,y:70},{x:400,y:110},{x:500,y:90}],style:{fillColor:"#80b918",fillOpacity:.7,curve:i.n}}]}},w={render:Template,args:{width:500,height:300,padding:20,data:[{topPoints:Array.from({length:12},(e,t)=>({x:new Date(2023,t,1).getTime(),y:50+30*Math.random()})),bottomPoints:Array.from({length:12},(e,t)=>({x:new Date(2023,t,1).getTime(),y:150+30*Math.random()})),style:{fillColor:"#3a86ff",fillOpacity:.6,strokeColor:"#0d47a1",strokeWidth:2,curve:i.n}}],xScale:o.w().domain([new Date(2023,0,1),new Date(2023,11,1)]),yScale:o.m().domain([0,200])}},b={render:Template,args:{width:500,height:300,padding:20,data:[{topPoints:[{x:1,y:100},{x:10,y:200},{x:100,y:400},{x:1e3,y:800}],bottomPoints:[{x:1,y:50},{x:10,y:100},{x:100,y:200},{x:1e3,y:400}],style:{fillColor:"#3a86ff",fillOpacity:.6,strokeColor:"#0d47a1",strokeWidth:2}}],xScale:o.Z(),yScale:o.Z()}},j={render:Template,args:{width:500,height:300,padding:20,data:[{topPoints:Array.from({length:10},(e,t)=>({x:50*t,y:50+t**2*2})),bottomPoints:Array.from({length:10},(e,t)=>({x:50*t,y:10+t**2*1})),style:{fillColor:"#ff006e",fillOpacity:.6,strokeColor:"#d00000",strokeWidth:2}}],xScale:o.m(),yScale:o.R().exponent(2)}},O={render:InteractiveTemplate,args:{width:500,height:300,padding:20,data:generateAreaData(),xMin:0,xMax:500,yMin:0,yMax:300,config:{fillColor:"#3a86ff",fillOpacity:.6,strokeColor:"#0d47a1",strokeWidth:2,className:"fadeTransition-y0yR8oXHGn",onMouseEnter:({event:e})=>{let t=e.target;t.style.fillOpacity="0.8",t.style.fill="#ff006e"},onMouseLeave:({event:e})=>{let t=e.target;t.style.fillOpacity="",t.style.fill=""},onClick:(0,s.action)("Area clicked")}}},W={render:Template,args:{width:500,height:300,padding:20,data:[{topPoints:[{x:0,y:50},{x:100,y:70},{x:200,y:40},{x:300,y:80},{x:400,y:30},{x:500,y:60}],bottomPoints:[{x:0,y:150},{x:100,y:180},{x:200,y:140},{x:300,y:190},{x:400,y:130},{x:500,y:170}],style:{fillColor:"#3a86ff",fillOpacity:.6,strokeColor:"#0d47a1",strokeWidth:2,className:"dropShadow-KoLehAkGSv"}}]}},D={render:Template,args:{width:500,height:300,padding:[40,20,30,50],data:generateAreaData(),xMin:0,xMax:500,yMin:0,yMax:300,config:{fillColor:"#3a86ff",fillOpacity:.6,strokeColor:"#0d47a1",strokeWidth:2}}},T={render:Template,args:{width:500,height:300,padding:20,data:[{topPoints:[{x:0,y:50},{x:100,y:70},{x:200,y:40},{x:300,y:80},{x:400,y:30},{x:500,y:60}],bottomPoints:[{x:0,y:150},{x:100,y:180},{x:200,y:140},{x:300,y:190},{x:400,y:130},{x:500,y:170}],style:{fillColor:"#3a86ff",fillOpacity:.4,strokeColor:"#0d47a1",strokeWidth:2,strokeOpacity:.7,opacity:.8}}]}};function setAreaStyle({target:e},t,a){if(e instanceof SVGElement){let{style:r}=e;r[t]=a}}let _={render:InteractiveTemplate,args:{width:500,height:300,padding:20,data:[{topPoints:[{x:0,y:50},{x:100,y:70},{x:200,y:40},{x:300,y:80},{x:400,y:30},{x:500,y:60}],bottomPoints:[{x:0,y:150},{x:100,y:180},{x:200,y:140},{x:300,y:190},{x:400,y:130},{x:500,y:170}]}],config:{fillColor:"#3a86ff",fillOpacity:.6,strokeColor:"#0d47a1",strokeWidth:2,onClick:(0,s.action)("Area clicked"),onMouseEnter:({event:e})=>setAreaStyle(e,"fill","#ff006e"),onMouseLeave:({event:e})=>setAreaStyle(e,"fill",""),onMouseDown:({event:e})=>setAreaStyle(e,"fillOpacity","0.8"),onMouseUp:({event:e})=>setAreaStyle(e,"fillOpacity","0.6"),onDoubleClick:(0,s.action)("Area double-clicked"),onContextMenu:(0,s.action)("Area context menu opened"),onFocus:({event:e})=>setAreaStyle(e,"fill","#80b918"),onBlur:({event:e})=>setAreaStyle(e,"fill","")}}},L=["BasicAreaPlot","WithBorderAndCurve","MultipleAreas","CurveTypes","WithScales","WithNoDomainsInScales","WithMinMaxValues","WithInvertedYAxis","WithInvertedYAxisNoScale","ComparisonWithAndWithoutInversion","ScaleOverrideWithMinMax","StackedAreas","TimeSeriesData","LogarithmicScales","PowerScale","InteractiveArea","CustomStyling","WithPadding","WithOpacity","WithEvents"];p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: generateAreaData(),
    config: {
      fillColor: 'steelblue',
      fillOpacity: 0.6,
    },
  },
}`,...p.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: generateAreaData(),
    config: {
      fillColor: '#3a86ff',
      fillOpacity: 0.5,
      strokeColor: '#0d47a1',
      strokeWidth: 2,
      curve: curveCardinal,
    },
  },
}`,...g.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
          fillColor: '#3a86ff',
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
          fillColor: '#ff006e',
          fillOpacity: 0.5,
          curve: curveCardinal,
        },
      },
    ],
  },
}`,...m.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h3>Linear (default)</h3>
        <svg width={(args.width ?? 500) + 20} height={(args.height ?? 300) + 20}>
          <AreaPlot {...args} data={[{ ...args.data[0], style: { ...args.data[0].style, curve: curveLinear } }]} />
        </svg>
      </div>
      <div>
        <h3>Basis</h3>
        <svg width={(args.width ?? 500) + 20} height={(args.height ?? 300) + 20}>
          <AreaPlot {...args} data={[{ ...args.data[0], style: { ...args.data[0].style, curve: curveBasis } }]} />
        </svg>
      </div>
      <div>
        <h3>Cardinal</h3>
        <svg width={(args.width ?? 500) + 20} height={(args.height ?? 300) + 20}>
          <AreaPlot {...args} data={[{ ...args.data[0], style: { ...args.data[0].style, curve: curveCardinal } }]} />
        </svg>
      </div>
      <div>
        <h3>Monotone X</h3>
        <svg width={(args.width ?? 500) + 20} height={(args.height ?? 300) + 20}>
          <AreaPlot {...args} data={[{ ...args.data[0], style: { ...args.data[0].style, curve: curveMonotoneX } }]} />
        </svg>
      </div>
      <div>
        <h3>Step</h3>
        <svg width={(args.width ?? 500) + 20} height={(args.height ?? 300) + 20}>
          <AreaPlot {...args} data={[{ ...args.data[0], style: { ...args.data[0].style, curve: curveStep } }]} />
        </svg>
      </div>
      <div>
        <h3>Step After</h3>
        <svg width={(args.width ?? 500) + 20} height={(args.height ?? 300) + 20}>
          <AreaPlot {...args} data={[{ ...args.data[0], style: { ...args.data[0].style, curve: curveStepAfter } }]} />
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
          fillColor: '#3a86ff',
          fillOpacity: 0.6,
          strokeColor: '#0d47a1',
          strokeWidth: 2,
        },
      },
    ],
  },
}`,...f.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: generateAreaData(10, 100, 30, 70, 10, 10),
    xScale: scaleLinear().domain([0, 100]),
    yScale: scaleLinear().domain([0, 100]),
    config: {
      fillColor: '#8338ec',
      fillOpacity: 0.6,
      strokeColor: '#3a0ca3',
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
    xScale: scaleLinear(), // No domain provided, component will calculate it
    yScale: scaleLinear(), // No domain provided, component will calculate it
    config: {
      fillColor: '#8338ec',
      fillOpacity: 0.6,
      strokeColor: '#3a0ca3',
      strokeWidth: 2,
    },
  },
}`,...v.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
      fillColor: '#ff006e',
      fillOpacity: 0.6,
      strokeColor: '#d00000',
      strokeWidth: 2,
    },
  },
}`,...C.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
      fillColor: '#80b918',
      fillOpacity: 0.6,
      strokeColor: '#55a630',
      strokeWidth: 2,
    },
  },
}`,...A.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
          fillColor: '#3a86ff',
          fillOpacity: 0.7,
        },
      },
    ],
    invertYAxis: true,
  },
}`,...k.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div>
      <h3>Scaled Y values increase bottom to top (invertYAxis=false)</h3>
      <svg width={(args.width ?? 500) + 20} height={(args.height ?? 300) + 20}>
        <AreaPlot {...args} invertYAxis={false} />
      </svg>

      <h3>Scaled Y values increase top to bottom (invertYAxis=true)</h3>
      <svg width={(args.width ?? 500) + 20} height={(args.height ?? 300) + 20}>
        <AreaPlot {...args} invertYAxis />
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
      fillColor: '#3a86ff',
      fillOpacity: 0.6,
      strokeColor: '#0d47a1',
      strokeWidth: 2,
    },
  },
}`,...P.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
      fillColor: '#ff006e',
      fillOpacity: 0.6,
      strokeColor: '#d00000',
      strokeWidth: 2,
    },
  },
}`,...M.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
          fillColor: '#3a86ff',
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
          fillColor: '#ff006e',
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
          fillColor: '#80b918',
          fillOpacity: 0.7,
          curve: curveMonotoneX,
        },
      },
    ],
  },
}`,...S.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
          fillColor: '#3a86ff',
          fillOpacity: 0.6,
          strokeColor: '#0d47a1',
          strokeWidth: 2,
          curve: curveMonotoneX,
        },
      },
    ],
    xScale: scaleTime().domain([new Date(2023, 0, 1), new Date(2023, 11, 1)]),
    yScale: scaleLinear().domain([0, 200]),
  },
}`,...w.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
          fillColor: '#3a86ff',
          fillOpacity: 0.6,
          strokeColor: '#0d47a1',
          strokeWidth: 2,
        },
      },
    ],
    xScale: scaleLog(),
    yScale: scaleLog(),
  },
}`,...b.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: [
      {
        topPoints: Array.from({ length: 10 }, (_, i) => ({
          x: i * 50,
          y: 50 + i ** 2 * 2,
        })),
        bottomPoints: Array.from({ length: 10 }, (_, i) => ({
          x: i * 50,
          y: 10 + i ** 2 * 1,
        })),
        style: {
          fillColor: '#ff006e',
          fillOpacity: 0.6,
          strokeColor: '#d00000',
          strokeWidth: 2,
        },
      },
    ],
    xScale: scaleLinear(),
    yScale: scalePow().exponent(2),
  },
}`,...j.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
      fillColor: '#3a86ff',
      fillOpacity: 0.6,
      strokeColor: '#0d47a1',
      strokeWidth: 2,
      className: styles.fadeTransition,
      onMouseEnter: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.fillOpacity = '0.8';
        target.style.fill = '#ff006e';
      },
      onMouseLeave: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.fillOpacity = '';
        target.style.fill = '';
      },
      onClick: action('Area clicked'),
    },
  },
}`,...O.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
          fillColor: '#3a86ff',
          fillOpacity: 0.6,
          strokeColor: '#0d47a1',
          strokeWidth: 2,
          className: styles.dropShadow,
        },
      },
    ],
  },
}`,...W.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
      fillColor: '#3a86ff',
      fillOpacity: 0.6,
      strokeColor: '#0d47a1',
      strokeWidth: 2,
    },
  },
}`,...D.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
          fillColor: '#3a86ff',
          fillOpacity: 0.4,
          strokeColor: '#0d47a1',
          strokeWidth: 2,
          strokeOpacity: 0.7,
          opacity: 0.8,
        },
      },
    ],
  },
}`,...T.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
      fillColor: '#3a86ff',
      fillOpacity: 0.6,
      strokeColor: '#0d47a1',
      strokeWidth: 2,
      onClick: action('Area clicked'),
      onMouseEnter: ({ event }) => setAreaStyle(event, 'fill', '#ff006e'),
      onMouseLeave: ({ event }) => setAreaStyle(event, 'fill', ''),
      onMouseDown: ({ event }) => setAreaStyle(event, 'fillOpacity', '0.8'),
      onMouseUp: ({ event }) => setAreaStyle(event, 'fillOpacity', '0.6'),
      onDoubleClick: action('Area double-clicked'),
      onContextMenu: action('Area context menu opened'),
      onFocus: ({ event }) => setAreaStyle(event, 'fill', '#80b918'),
      onBlur: ({ event }) => setAreaStyle(event, 'fill', ''),
    },
  },
}`,..._.parameters?.docs?.source}}}},"./src/helpers/transformPoints/transformPoints.ts"(e,t,a){function transformPoint({x:e,y:t},a){let{xScale:r,yScale:o,contentLeft:i,contentTop:s,invertYAxis:l,contentHeight:n}=a,d=t;return o?d=o(t):l&&(d=n-t),{x:i+(r?r(e):e),y:s+d}}function transformPoints(e,t){return e.map(e=>transformPoint(e,t))}function getSeriesDomains(e){let t=1/0,a=-1/0,r=1/0,o=-1/0,i=!1;for(let s of e)for(let e of s)i=!0,t=Math.min(t,e.x),a=Math.max(a,e.x),r=Math.min(r,e.y),o=Math.max(o,e.y);return i?{xDomain:[t,a],yDomain:[r,o]}:{xDomain:[0,1],yDomain:[0,1]}}a.d(t,{},{_:transformPoints,b:getSeriesDomains,v:transformPoint})},"./src/shapes/Area/index.ts"(e,t,a){a.d(t,{A:()=>Area_Area});var r=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),i=a("./node_modules/.pnpm/d3-shape@3.2.1/node_modules/d3-shape/dist/d3-shape.mjs");function createAreaPath(e,t,a=i.l){return e.length&&t.length&&i.W().x(e=>e.x).y0((e,a)=>t[a]?.y??0).y1(e=>e.y).curve(a)(e)||""}var s=a("./src/components/SvgShape/index.ts"),l=a("./src/components/Tooltip/index.ts"),Area_Area=function Area({id:e,topLinePoints:t=[],bottomLinePoints:a=[],curve:n=i.l,fillColor:d="steelblue",fillOpacity:c=1,strokeColor:y="none",strokeWidth:x=0,strokeOpacity:h=1,opacity:p=1,className:g,tooltipContent:m,isTooltipActive:f,tooltipStyle:u={},onClick:v,onContextMenu:C,onDoubleClick:A,onMouseDown:k,onMouseUp:P,onMouseEnter:M,onMouseLeave:S,onMouseMove:w,onMouseOver:b,onMouseOut:j,onFocus:O,onBlur:W}){let[D,T]=(0,o.useState)(null),_=createAreaPath(t,a,n);return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(s.A,{id:e,ref:T,className:g,d:_,fill:d,fillOpacity:c,stroke:y,strokeWidth:x,strokeOpacity:h,opacity:p,onClick:v,onContextMenu:C,onDoubleClick:A,onMouseDown:k,onMouseUp:P,onMouseEnter:M,onMouseLeave:S,onMouseMove:w,onMouseOver:b,onMouseOut:j,onFocus:O,onBlur:W}),null!=m&&!1!==m&&(0,r.jsx)(l.m,{active:f,anchor:D,tooltipStyle:u,children:m})]})}},"./src/stories/index.ts"(e,t,a){a.d(t,{r:()=>StoryActions,E:()=>i});var r=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");function StoryActions({label:e,items:t,onSelect:a}){return(0,r.jsxs)("fieldset",{children:[(0,r.jsx)("legend",{children:e}),t.map((e,t)=>(0,r.jsx)("button",{type:"button",onClick:e=>a(t,e),children:e},t))]})}let o={control:"radio",options:["none","circle","arrow"]},i={curveType:{control:"select",options:["linear","basis","monotoneX","cardinal","catmullRom","natural","step"]},startCap:{...o,name:"Section cap"},endCap:{...o,name:"Label cap"},capSize:{control:{type:"range",min:0,max:12,step:1}}}}}]);