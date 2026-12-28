"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["3x"],{"./src/plots/AreaPlot/AreaPlot.stories.tsx"(e,t,a){a.r(t),a.d(t,{BasicAreaPlot:()=>c,ComparisonWithAndWithoutInversion:()=>v,CurveTypes:()=>h,CustomStyling:()=>P,InteractiveArea:()=>w,LogarithmicScales:()=>S,MultipleAreas:()=>x,PowerScale:()=>b,ScaleOverrideWithMinMax:()=>C,StackedAreas:()=>A,TimeSeriesData:()=>k,WithBorderAndCurve:()=>y,WithEvents:()=>O,WithInvertedYAxis:()=>f,WithInvertedYAxisNoScale:()=>u,WithMinMaxValues:()=>m,WithNoDomainsInScales:()=>g,WithOpacity:()=>j,WithPadding:()=>M,WithScales:()=>p,__namedExportsOrder:()=>W,default:()=>d});var r=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=a("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs"),i=a("./node_modules/.pnpm/d3-shape@3.2.1/node_modules/d3-shape/dist/d3-shape.mjs"),s=a("storybook/actions"),l=a("./src/plots/AreaPlot/index.ts");function Template(e){let{width:t,height:a}=e;return(0,r.jsx)("svg",{width:(t??500)+20,height:(a??300)+20,children:(0,r.jsx)(l.A,{...e})})}var n=a("./src/stories/index.ts");function InteractiveTemplate(e){let{data:t,config:a,width:o,height:i}=e,s=t.map((e,t)=>`Select area ${t+1}`);return(0,r.jsxs)("figure",{children:[(0,r.jsxs)("svg",{width:(o??500)+20,height:(i??300)+20,role:"img","aria-label":`Area plot with ${t.length} regions between sampled boundaries`,children:[(0,r.jsx)("desc",{children:"Each filled region joins two boundaries. Read its samples below or select it with its button."}),(0,r.jsx)(l.A,{...e})]}),a?.onClick&&(0,r.jsx)(n.r,{label:"Area selection",items:s,onSelect:(e,t)=>a.onClick?.({index:e,event:t})}),a?.onDoubleClick&&(0,r.jsx)(n.r,{label:"Inspect areas",items:t.map((e,t)=>`Inspect area ${t+1}`),onSelect:(e,t)=>a.onDoubleClick?.({index:e,event:t})}),a?.onContextMenu&&(0,r.jsx)(n.r,{label:"Area menus",items:t.map((e,t)=>`Open area ${t+1} menu`),onSelect:(e,t)=>a.onContextMenu?.({index:e,event:t})}),(0,r.jsx)("figcaption",{children:t.map((e,t)=>(0,r.jsxs)("details",{children:[(0,r.jsxs)("summary",{children:["Area ",t+1,": ",e.topPoints.length," paired sample values"]}),(0,r.jsxs)("table",{children:[(0,r.jsx)("thead",{children:(0,r.jsxs)("tr",{children:[(0,r.jsx)("th",{scope:"col",children:"X"}),(0,r.jsx)("th",{scope:"col",children:"First boundary Y"}),(0,r.jsx)("th",{scope:"col",children:"Second boundary Y"})]})}),(0,r.jsx)("tbody",{children:e.topPoints.map((t,a)=>(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:t.x}),(0,r.jsx)("td",{children:t.y}),(0,r.jsx)("td",{children:e.bottomPoints[a]?.y??0})]},a))})]})]},t))})]})}let generateAreaData=(e=20,t=500,a=100,r=200,o=30,i=20,s=.2)=>{let l=[],n=[];for(let d=0;d<=e;d++){let c=d/e*t,y=a+o*Math.sin(s*d),x=r+i*Math.cos(s*d);l.push({x:c,y:y}),n.push({x:c,y:x})}return[{topPoints:l,bottomPoints:n}]};var d={title:"Plots/AreaPlot",component:l.A,parameters:{layout:"centered"},tags:["autodocs"]};let c={render:Template,args:{width:500,height:300,padding:20,data:generateAreaData(),config:{fillColor:"steelblue",fillOpacity:.6}}},y={render:Template,args:{width:500,height:300,padding:20,data:generateAreaData(),config:{fillColor:"#3a86ff",fillOpacity:.5,strokeColor:"#0d47a1",strokeWidth:2,curve:i.y}}},x={render:Template,args:{width:500,height:300,padding:20,data:[{topPoints:[{x:0,y:50},{x:100,y:70},{x:200,y:40},{x:300,y:80},{x:400,y:30},{x:500,y:60}],bottomPoints:[{x:0,y:150},{x:100,y:180},{x:200,y:140},{x:300,y:190},{x:400,y:130},{x:500,y:170}],style:{fillColor:"#3a86ff",fillOpacity:.5,curve:i.q}},{topPoints:[{x:0,y:160},{x:100,y:190},{x:200,y:150},{x:300,y:200},{x:400,y:140},{x:500,y:180}],bottomPoints:[{x:0,y:220},{x:100,y:250},{x:200,y:210},{x:300,y:260},{x:400,y:200},{x:500,y:240}],style:{fillColor:"#ff006e",fillOpacity:.5,curve:i.y}}]}},h={render:e=>(0,r.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"20px"},children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("h3",{children:"Linear (default)"}),(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(l.A,{...e,data:[{...e.data[0],style:{...e.data[0].style,curve:i.l}}]})})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("h3",{children:"Basis"}),(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(l.A,{...e,data:[{...e.data[0],style:{...e.data[0].style,curve:i.q}}]})})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("h3",{children:"Cardinal"}),(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(l.A,{...e,data:[{...e.data[0],style:{...e.data[0].style,curve:i.y}}]})})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("h3",{children:"Monotone X"}),(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(l.A,{...e,data:[{...e.data[0],style:{...e.data[0].style,curve:i.n}}]})})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("h3",{children:"Step"}),(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(l.A,{...e,data:[{...e.data[0],style:{...e.data[0].style,curve:i.G}}]})})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("h3",{children:"Step After"}),(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(l.A,{...e,data:[{...e.data[0],style:{...e.data[0].style,curve:i.U}}]})})]})]}),args:{width:500,height:150,padding:20,data:[{topPoints:[{x:0,y:50},{x:100,y:30},{x:200,y:70},{x:300,y:40},{x:400,y:80},{x:500,y:50}],bottomPoints:[{x:0,y:120},{x:100,y:120},{x:200,y:120},{x:300,y:120},{x:400,y:120},{x:500,y:120}],style:{fillColor:"#3a86ff",fillOpacity:.6,strokeColor:"#0d47a1",strokeWidth:2}}]}},p={render:Template,args:{width:500,height:300,padding:20,data:generateAreaData(10,100,30,70,10,10),xScale:o.m().domain([0,100]),yScale:o.m().domain([0,100]),config:{fillColor:"#8338ec",fillOpacity:.6,strokeColor:"#3a0ca3",strokeWidth:2}}},g={render:Template,args:{width:500,height:300,padding:20,data:generateAreaData(),xScale:o.m(),yScale:o.m(),config:{fillColor:"#8338ec",fillOpacity:.6,strokeColor:"#3a0ca3",strokeWidth:2}}},m={render:Template,args:{width:500,height:300,padding:20,data:generateAreaData(),xMin:0,xMax:500,yMin:0,yMax:300,config:{fillColor:"#ff006e",fillOpacity:.6,strokeColor:"#d00000",strokeWidth:2}}},f={render:Template,args:{width:500,height:300,padding:20,data:generateAreaData(),xMin:0,xMax:500,yMin:0,yMax:300,invertYAxis:!0,config:{fillColor:"#80b918",fillOpacity:.6,strokeColor:"#55a630",strokeWidth:2}}},u={render:Template,args:{width:500,height:300,padding:20,data:[{topPoints:[{x:50,y:50},{x:150,y:30},{x:250,y:60},{x:350,y:40},{x:450,y:70}],bottomPoints:[{x:50,y:150},{x:150,y:130},{x:250,y:160},{x:350,y:140},{x:450,y:170}],style:{fillColor:"#3a86ff",fillOpacity:.7}}],invertYAxis:!0}},v={render:e=>(0,r.jsxs)("div",{children:[(0,r.jsx)("h3",{children:"Scaled Y values increase bottom to top (invertYAxis=false)"}),(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(l.A,{...e,invertYAxis:!1})}),(0,r.jsx)("h3",{children:"Scaled Y values increase top to bottom (invertYAxis=true)"}),(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(l.A,{...e,invertYAxis:!0})})]}),args:{width:500,height:300,padding:20,data:generateAreaData(),xMin:0,xMax:500,yMin:0,yMax:300,config:{fillColor:"#3a86ff",fillOpacity:.6,strokeColor:"#0d47a1",strokeWidth:2}}},C={render:Template,args:{width:500,height:300,padding:20,data:generateAreaData(),xScale:o.m().domain([0,800]),yScale:o.m().domain([0,400]),xMin:0,xMax:500,yMin:50,yMax:300,config:{fillColor:"#ff006e",fillOpacity:.6,strokeColor:"#d00000",strokeWidth:2}}},A={render:Template,args:{width:500,height:300,padding:20,data:[{topPoints:[{x:0,y:150},{x:100,y:170},{x:200,y:140},{x:300,y:180},{x:400,y:130},{x:500,y:160}],bottomPoints:[{x:0,y:280},{x:100,y:280},{x:200,y:280},{x:300,y:280},{x:400,y:280},{x:500,y:280}],style:{fillColor:"#3a86ff",fillOpacity:.7,curve:i.n}},{topPoints:[{x:0,y:100},{x:100,y:80},{x:200,y:120},{x:300,y:70},{x:400,y:110},{x:500,y:90}],bottomPoints:[{x:0,y:150},{x:100,y:170},{x:200,y:140},{x:300,y:180},{x:400,y:130},{x:500,y:160}],style:{fillColor:"#ff006e",fillOpacity:.7,curve:i.n}},{topPoints:[{x:0,y:50},{x:100,y:50},{x:200,y:50},{x:300,y:50},{x:400,y:50},{x:500,y:50}],bottomPoints:[{x:0,y:100},{x:100,y:80},{x:200,y:120},{x:300,y:70},{x:400,y:110},{x:500,y:90}],style:{fillColor:"#80b918",fillOpacity:.7,curve:i.n}}]}},k={render:Template,args:{width:500,height:300,padding:20,data:[{topPoints:Array.from({length:12},(e,t)=>({x:new Date(2023,t,1).getTime(),y:50+30*Math.random()})),bottomPoints:Array.from({length:12},(e,t)=>({x:new Date(2023,t,1).getTime(),y:150+30*Math.random()})),style:{fillColor:"#3a86ff",fillOpacity:.6,strokeColor:"#0d47a1",strokeWidth:2,curve:i.n}}],xScale:o.w().domain([new Date(2023,0,1),new Date(2023,11,1)]),yScale:o.m().domain([0,200])}},S={render:Template,args:{width:500,height:300,padding:20,data:[{topPoints:[{x:1,y:100},{x:10,y:200},{x:100,y:400},{x:1e3,y:800}],bottomPoints:[{x:1,y:50},{x:10,y:100},{x:100,y:200},{x:1e3,y:400}],style:{fillColor:"#3a86ff",fillOpacity:.6,strokeColor:"#0d47a1",strokeWidth:2}}],xScale:o.Z(),yScale:o.Z()}},b={render:Template,args:{width:500,height:300,padding:20,data:[{topPoints:Array.from({length:10},(e,t)=>({x:50*t,y:50+t**2*2})),bottomPoints:Array.from({length:10},(e,t)=>({x:50*t,y:10+t**2*1})),style:{fillColor:"#ff006e",fillOpacity:.6,strokeColor:"#d00000",strokeWidth:2}}],xScale:o.m(),yScale:o.R().exponent(2)}},w={render:InteractiveTemplate,args:{width:500,height:300,padding:20,data:generateAreaData(),xMin:0,xMax:500,yMin:0,yMax:300,config:{fillColor:"#3a86ff",fillOpacity:.6,strokeColor:"#0d47a1",strokeWidth:2,className:"fadeTransition-y0yR8oXHGn",onMouseEnter:({event:e})=>{let t=e.target;t.style.fillOpacity="0.8",t.style.fill="#ff006e"},onMouseLeave:({event:e})=>{let t=e.target;t.style.fillOpacity="",t.style.fill=""},onClick:(0,s.action)("Area clicked")}}},P={render:Template,args:{width:500,height:300,padding:20,data:[{topPoints:[{x:0,y:50},{x:100,y:70},{x:200,y:40},{x:300,y:80},{x:400,y:30},{x:500,y:60}],bottomPoints:[{x:0,y:150},{x:100,y:180},{x:200,y:140},{x:300,y:190},{x:400,y:130},{x:500,y:170}],style:{fillColor:"#3a86ff",fillOpacity:.6,strokeColor:"#0d47a1",strokeWidth:2,className:"dropShadow-KoLehAkGSv"}}]}},M={render:Template,args:{width:500,height:300,padding:[40,20,30,50],data:generateAreaData(),xMin:0,xMax:500,yMin:0,yMax:300,config:{fillColor:"#3a86ff",fillOpacity:.6,strokeColor:"#0d47a1",strokeWidth:2}}},j={render:Template,args:{width:500,height:300,padding:20,data:[{topPoints:[{x:0,y:50},{x:100,y:70},{x:200,y:40},{x:300,y:80},{x:400,y:30},{x:500,y:60}],bottomPoints:[{x:0,y:150},{x:100,y:180},{x:200,y:140},{x:300,y:190},{x:400,y:130},{x:500,y:170}],style:{fillColor:"#3a86ff",fillOpacity:.4,strokeColor:"#0d47a1",strokeWidth:2,strokeOpacity:.7,opacity:.8}}]}};function setAreaStyle({target:e},t,a){if(e instanceof SVGElement){let{style:r}=e;r[t]=a}}let O={render:InteractiveTemplate,args:{width:500,height:300,padding:20,data:[{topPoints:[{x:0,y:50},{x:100,y:70},{x:200,y:40},{x:300,y:80},{x:400,y:30},{x:500,y:60}],bottomPoints:[{x:0,y:150},{x:100,y:180},{x:200,y:140},{x:300,y:190},{x:400,y:130},{x:500,y:170}]}],config:{fillColor:"#3a86ff",fillOpacity:.6,strokeColor:"#0d47a1",strokeWidth:2,onClick:(0,s.action)("Area clicked"),onMouseEnter:({event:e})=>setAreaStyle(e,"fill","#ff006e"),onMouseLeave:({event:e})=>setAreaStyle(e,"fill",""),onMouseDown:({event:e})=>setAreaStyle(e,"fillOpacity","0.8"),onMouseUp:({event:e})=>setAreaStyle(e,"fillOpacity","0.6"),onDoubleClick:(0,s.action)("Area double-clicked"),onContextMenu:(0,s.action)("Area context menu opened"),onFocus:({event:e})=>setAreaStyle(e,"fill","#80b918"),onBlur:({event:e})=>setAreaStyle(e,"fill","")}}},W=["BasicAreaPlot","WithBorderAndCurve","MultipleAreas","CurveTypes","WithScales","WithNoDomainsInScales","WithMinMaxValues","WithInvertedYAxis","WithInvertedYAxisNoScale","ComparisonWithAndWithoutInversion","ScaleOverrideWithMinMax","StackedAreas","TimeSeriesData","LogarithmicScales","PowerScale","InteractiveArea","CustomStyling","WithPadding","WithOpacity","WithEvents"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...P.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
}`,...M.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
}`,...O.parameters?.docs?.source}}}},"./src/helpers/transformPoints/transformPoints.ts"(e,t,a){var r=a("./src/helpers/scales/scales.ts");function getCategoryCenters(e,{xScale:t,yScale:a}){let o=r.$(t)?r.w(t,e.x,"x"):null,i=r.$(a)?r.w(a,e.y,"y"):null;return void 0===o||void 0===i?void 0:{x:o,y:i}}function transformCoordinate(e,t,a){let{xScale:o,yScale:i,contentLeft:s,contentTop:l,invertYAxis:n,contentHeight:d}=a,c="x"===e?r.w(o,t,e):r.w(i,t,e);if(void 0!==c)return"x"===e?s+c:l+(!i&&n?d-c:c)}function transformPoint(e,t){let a=getCategoryCenters(e,t);if(!a)return;let r=null===a.x?transformCoordinate("x",e.x,t):t.contentLeft+a.x,o=null===a.y?transformCoordinate("y",e.y,t):t.contentTop+a.y;return void 0===r||void 0===o?void 0:{x:r,y:o}}function transformPoints(e,t){return e.map(e=>transformPoint(e,t))}function getSeriesDomains(e,t={x:!0,y:!0},a){let r=1/0,o=-1/0,i=1/0,s=-1/0;for(let l of e)for(let e of l){let l=!a||void 0!==getCategoryCenters(e,a);l&&t.x&&"number"==typeof e.x&&(r=Math.min(r,e.x),o=Math.max(o,e.x)),l&&t.y&&"number"==typeof e.y&&(i=Math.min(i,e.y),s=Math.max(s,e.y))}return{xDomain:1/0===r?[0,1]:[r,o],yDomain:1/0===i?[0,1]:[i,s]}}a.d(t,{},{_:transformPoints,b:getSeriesDomains,r:transformCoordinate,v:transformPoint})},"./src/plots/AreaPlot/index.ts"(e,t,a){a.d(t,{f:()=>calculateAreaDomains,A:()=>AreaPlot_AreaPlot});var r=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=a("./node_modules/.pnpm/d3-shape@3.2.1/node_modules/d3-shape/dist/d3-shape.mjs"),i=a("./src/shapes/Area/index.ts"),s=a("./src/types/events/events.ts"),l=a("./src/frames/CartesianPlot/index.ts"),n=a("./src/helpers/transformPoints/transformPoints.ts");let d={fillColor:"steelblue",fillOpacity:.7,strokeColor:"none",strokeWidth:0,curve:o.l},calculateAreaDomains=e=>n.b(e.flatMap(e=>[e.topPoints,e.bottomPoints]));var AreaPlot_AreaPlot=function AreaPlot({data:e,config:t,...a}){let o=l.j({...a,data:e,calculateDomains:calculateAreaDomains});return(0,r.jsx)(l.A,{...a,children:e.map((e,a)=>(0,r.jsx)(i.A,{topLinePoints:n._(e.topPoints,o),bottomLinePoints:n._(e.bottomPoints,o),fillColor:e.style?.fillColor??t?.fillColor??d.fillColor,fillOpacity:e.style?.fillOpacity??t?.fillOpacity??d.fillOpacity,strokeColor:e.style?.strokeColor??t?.strokeColor??d.strokeColor,strokeWidth:e.style?.strokeWidth??t?.strokeWidth??d.strokeWidth,strokeOpacity:e.style?.strokeOpacity??t?.strokeOpacity,opacity:e.style?.opacity??t?.opacity,curve:e.style?.curve??t?.curve??d.curve,className:e.style?.className??t?.className,...s.h(t,a)},`area-${a}`))})}},"./src/plots/LabelPlot/index.ts"(e,t,a){a.d(t,{A:()=>LabelPlot,e:()=>resolveLabelMetrics,O:()=>resolveLabelStyle});var r=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),i=a("./src/shapes/Label/index.ts"),s=a("./src/types/events/events.ts"),l=a("./src/frames/CartesianPlot/index.ts"),n=a("./src/helpers/scales/scales.ts"),d=a("./src/helpers/transformPoints/transformPoints.ts");let c={fontSize:12,fontFamily:"Arial",fillColor:"#333333",anchor:"center"};function resolveLabelMetrics(e,t){return{width:e?.width??t?.width,height:e?.height??t?.height,padding:e?.padding??t?.padding,minWidth:e?.minWidth??t?.minWidth,maxWidth:e?.maxWidth??t?.maxWidth,minHeight:e?.minHeight??t?.minHeight,maxHeight:e?.maxHeight??t?.maxHeight,fontFamily:e?.fontFamily??t?.fontFamily??c.fontFamily,fontSize:e?.fontSize??t?.fontSize??c.fontSize,fontWeight:e?.fontWeight??t?.fontWeight??c.fontWeight,fontStyle:e?.fontStyle??t?.fontStyle,lineHeight:e?.lineHeight??t?.lineHeight,ellipsis:e?.truncate??t?.truncate}}function resolveLabelStyle(e,t){return{...resolveLabelMetrics(e,t),textDecoration:e?.textDecoration??t?.textDecoration,fillColor:e?.fillColor??t?.fillColor??c.fillColor,strokeColor:e?.strokeColor??t?.strokeColor,strokeWidth:e?.strokeWidth??t?.strokeWidth,anchor:e?.anchor??t?.anchor??c.anchor,backgroundColor:e?.backgroundColor??t?.backgroundColor,backgroundOpacity:e?.backgroundOpacity??t?.backgroundOpacity,borderColor:e?.borderColor??t?.borderColor,borderWidth:e?.borderWidth??t?.borderWidth,borderOpacity:e?.borderOpacity??t?.borderOpacity,borderRadius:e?.borderRadius??t?.borderRadius,opacity:e?.opacity??t?.opacity,fillOpacity:e?.fillOpacity??t?.fillOpacity,strokeOpacity:e?.strokeOpacity??t?.strokeOpacity,rotation:e?.rotation??t?.rotation,className:e?.className??t?.className}}function LabelPlot({data:e,config:t,...a}){let{xScale:c,yScale:y}=a,x=(0,o.useCallback)((e,t)=>d.b([e],t,{xScale:c,yScale:y}),[c,y]),h=l.j({...a,data:e,categorical:"both",calculateDomains:x}),p=i.u(),g=n.$(h.xScale),m=n.$(h.yScale);return(0,r.jsx)(l.A,{...a,children:e.map((e,a)=>{let o=d.v(e,h);if(!o)return null;let l=resolveLabelStyle(e.style,t);if(g||m){let{width:t,height:a}=p({text:e.label,...l}),r=i.v(l.anchor??"center",t,a);g&&(o.x-=r.x),m&&(o.y-=r.y)}return(0,r.jsx)(i.A,{text:e.label,...o,...l,...s.h(t,a)},`label-${a}`)})})}},"./src/shapes/Area/index.ts"(e,t,a){a.d(t,{A:()=>Area_Area});var r=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),i=a("./node_modules/.pnpm/d3-shape@3.2.1/node_modules/d3-shape/dist/d3-shape.mjs");function createAreaPath(e,t,a=i.l){return e.length&&t.length&&i.W().x(e=>e.x).y0((e,a)=>t[a]?.y??0).y1(e=>e.y).curve(a)(e)||""}var s=a("./src/components/SvgShape/index.ts"),l=a("./src/components/Tooltip/index.ts"),Area_Area=function Area({id:e,topLinePoints:t=[],bottomLinePoints:a=[],curve:n=i.l,fillColor:d="steelblue",fillOpacity:c=1,strokeColor:y="none",strokeWidth:x=0,strokeOpacity:h=1,opacity:p=1,className:g,tooltipContent:m,isTooltipActive:f,tooltipStyle:u={},onClick:v,onContextMenu:C,onDoubleClick:A,onMouseDown:k,onMouseUp:S,onMouseEnter:b,onMouseLeave:w,onMouseMove:P,onMouseOver:M,onMouseOut:j,onFocus:O,onBlur:W}){let[D,T]=(0,o.useState)(null),_=createAreaPath(t,a,n);return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(s.A,{id:e,ref:T,className:g,d:_,fill:d,fillOpacity:c,stroke:y,strokeWidth:x,strokeOpacity:h,opacity:p,onClick:v,onContextMenu:C,onDoubleClick:A,onMouseDown:k,onMouseUp:S,onMouseEnter:b,onMouseLeave:w,onMouseMove:P,onMouseOver:M,onMouseOut:j,onFocus:O,onBlur:W}),null!=m&&!1!==m&&(0,r.jsx)(l.m,{active:f,anchor:D,tooltipStyle:u,children:m})]})}},"./src/stories/index.ts"(e,t,a){a.d(t,{w:()=>PriceChart,r:()=>StoryActions,E:()=>c,v:()=>usePriceSelection,U:()=>weightedNode});var r=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=a("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs"),i=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=a("./src/frames/CartesianPlot/index.ts"),l=a("./src/plots/LabelPlot/index.ts");function usePriceSelection(e,t){let[a,r]=(0,i.useState)();return{current:e.find(e=>e.x===a)??e[e.length-1],onClick:e=>{r(e.datum.x),t?.(e)}}}function describe({x:e,open:t,high:a,low:r,close:o}){return`${e}   Open $${t}   High $${a}   Low $${r}   Close $${o}`}let n=[95,100,105,110,115];function PriceChart({data:e,width:t,height:a,current:i,onClick:d,children:c}){return(0,r.jsxs)("figure",{style:{margin:0,width:t,fontFamily:"Arial, sans-serif",color:"#192c40"},children:[(0,r.jsx)("figcaption",{style:{fontSize:22,fontWeight:700},children:"Daily prices"}),(0,r.jsx)("p",{style:{fontSize:14,margin:"6px 0 14px",color:"#425267"},children:"Labels show closing prices. Select a mark or date to inspect the session."}),(0,r.jsx)("output",{style:{fontVariantNumeric:"tabular-nums",whiteSpace:"pre-wrap",fontWeight:600},children:i&&describe(i)}),(0,r.jsx)("div",{role:"img","aria-label":"Example daily prices in dollars. The date buttons provide each session's open, high, low and close.",children:(0,r.jsxs)(s.h,{width:t,height:a,xScale:o.W().domain(e.map(({x:e})=>e)),yMin:95,yMax:115,padding:[32,12,14,48],axes:[{position:"left",tickValues:n,renderAxis:!1,renderGridLines:!0,gridStyle:{strokeColor:"#dbe3e9",strokeWidth:1}}],children:[(0,r.jsx)(l.A,{xScale:o.m(),left:-48,top:-10,data:n.map(e=>({x:0,y:e,label:`$${e}`})),config:{width:38,height:20,anchor:"centerRight",fillColor:"#526174",fontSize:13}}),c]})}),(0,r.jsx)("div",{style:{display:"flex",paddingLeft:48,paddingRight:12},children:e.map((e,t)=>(0,r.jsx)("button",{type:"button","aria-label":describe(e),"aria-pressed":e===i,onClick:a=>d({datum:e,index:t,event:a}),style:{flex:"1 1 0",padding:"8px 0",background:e===i?"#e0edf7":"transparent",border:0,borderRadius:4,color:"#192c40",fontWeight:e===i?700:400,cursor:"pointer"},children:e.x},e.x))})]})}function StoryActions({label:e,items:t,onSelect:a}){return(0,r.jsxs)("fieldset",{children:[(0,r.jsx)("legend",{children:e}),t.map((e,t)=>(0,r.jsx)("button",{type:"button",onClick:e=>a(t,e),children:e},t))]})}let d={control:"radio",options:["none","circle","arrow"]},c={curveType:{control:"select",options:["linear","basis","monotoneX","cardinal","catmullRom","natural","step"]},startCap:{...d,name:"Section cap"},endCap:{...d,name:"Label cap"},capSize:{control:{type:"range",min:0,max:12,step:1}}};function weightedNode(e,t,a){return{id:e,name:e,style:{fillColor:t},labelSize:{width:8*e.length+6,height:20},..."number"==typeof a?{value:a}:{children:a}}}}}]);