"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["d"],{"./src/plots/LinePlot/LinePlot.stories.tsx"(e,t,r){r.r(t),r.d(t,{BasicLinePlot:()=>c,ComparisonWithAndWithoutInversion:()=>f,CurveTypes:()=>y,CustomStyling:()=>b,InteractiveLine:()=>v,LogarithmicScale:()=>C,MultipleLines:()=>p,PowerScale:()=>W,QuarterlyOrders:()=>d,ScaleOverrideWithMinMax:()=>k,SymmetricLogScale:()=>M,TimeSeriesData:()=>S,WithEvents:()=>T,WithInvertedYAxis:()=>g,WithInvertedYAxisNoScale:()=>u,WithMinMaxValues:()=>m,WithNoDomainsInScales:()=>x,WithOpacity:()=>w,WithPadding:()=>L,WithScales:()=>h,__namedExportsOrder:()=>j,default:()=>l});var a=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=r("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs"),s=r("storybook/actions"),i=r("./src/plots/LinePlot/index.ts");function Template(e){let{width:t,height:r}=e;return(0,a.jsx)("svg",{width:(t??500)+20,height:(r??300)+20,children:(0,a.jsx)(i.A,{...e})})}var n=r("./src/stories/index.ts");function InteractiveTemplate(e){let{data:t,config:r,width:o,height:s}=e,l=t.map((e,t)=>`Select line ${t+1}`);return(0,a.jsxs)("figure",{children:[(0,a.jsxs)("svg",{width:(o??500)+20,height:(s??300)+20,role:"img","aria-label":`Line plot with ${t.length} series of X and Y samples`,children:[(0,a.jsx)("desc",{children:"Each line connects its samples in order. Read each series below or select it with its button."}),(0,a.jsx)(i.A,{...e})]}),r?.onClick&&(0,a.jsx)(n.r,{label:"Line selection",items:l,onSelect:(e,t)=>r.onClick?.({index:e,event:t})}),r?.onDoubleClick&&(0,a.jsx)(n.r,{label:"Inspect lines",items:t.map((e,t)=>`Inspect line ${t+1}`),onSelect:(e,t)=>r.onDoubleClick?.({index:e,event:t})}),r?.onContextMenu&&(0,a.jsx)(n.r,{label:"Line menus",items:t.map((e,t)=>`Open line ${t+1} menu`),onSelect:(e,t)=>r.onContextMenu?.({index:e,event:t})}),(0,a.jsx)("figcaption",{children:t.map((e,t)=>(0,a.jsxs)("details",{children:[(0,a.jsxs)("summary",{children:["Line ",t+1,": ",e.points.length," sample values"]}),(0,a.jsxs)("table",{children:[(0,a.jsx)("thead",{children:(0,a.jsxs)("tr",{children:[(0,a.jsx)("th",{scope:"col",children:"X"}),(0,a.jsx)("th",{scope:"col",children:"Y"})]})}),(0,a.jsx)("tbody",{children:e.points.map((e,t)=>(0,a.jsxs)("tr",{children:[(0,a.jsx)("td",{children:e.x}),(0,a.jsx)("td",{children:e.y})]},t))})]})]},t))})]})}let generateSineWaveData=(e=50,t=40,r=.1)=>{let a=[];for(let o=0;o<e;o++)a.push({x:10*o,y:100+t*Math.sin(r*o)});return[{points:a,style:{strokeColor:"#0066ff",strokeWidth:2}}]};var l={title:"Plots/LinePlot",component:i.A,parameters:{layout:"centered"},tags:["autodocs"]};let d={render:InteractiveTemplate,args:{width:480,height:200,padding:24,xScale:o.W().domain(["Q1","Q2","Q3","Q4"]),yMin:0,yMax:100,data:[{points:[{x:"Q1",y:45},{x:"Q2",y:65},{x:"Excluded",y:30},{x:"Q3",y:50},{x:"Q4",y:90}],style:{strokeColor:"#176c82",strokeWidth:3}}]}},c={render:Template,args:{width:500,height:300,padding:20,data:[{points:[{x:20,y:20},{x:100,y:60},{x:180,y:40},{x:240,y:120},{x:300,y:80},{x:400,y:160},{x:480,y:100}],style:{strokeColor:"#3a86ff",strokeWidth:3}}]}},p={render:Template,args:{width:500,height:300,padding:20,data:[{points:[{x:20,y:20},{x:100,y:60},{x:180,y:40},{x:240,y:120},{x:300,y:80},{x:400,y:160},{x:480,y:100}],style:{strokeColor:"#3a86ff",strokeWidth:3}},{points:[{x:20,y:100},{x:100,y:140},{x:180,y:80},{x:240,y:180},{x:300,y:120},{x:400,y:200},{x:480,y:160}],style:{strokeColor:"#ff006e",strokeWidth:3,strokeOpacity:.8}}]}},y={render:Template,args:{width:500,height:300,padding:20,data:[{points:[{x:20,y:40},{x:100,y:80},{x:180,y:40},{x:240,y:120},{x:300,y:80},{x:400,y:160},{x:480,y:100}],style:{strokeColor:"#3a86ff",strokeWidth:3,curveType:"linear"}},{points:[{x:20,y:60},{x:100,y:100},{x:180,y:60},{x:240,y:140},{x:300,y:100},{x:400,y:180},{x:480,y:120}],style:{strokeColor:"#ff006e",strokeWidth:3,curveType:"basis"}},{points:[{x:20,y:80},{x:100,y:120},{x:180,y:80},{x:240,y:160},{x:300,y:120},{x:400,y:200},{x:480,y:140}],style:{strokeColor:"#fb5607",strokeWidth:3,curveType:"step"}},{points:[{x:20,y:100},{x:100,y:140},{x:180,y:100},{x:240,y:180},{x:300,y:140},{x:400,y:220},{x:480,y:160}],style:{strokeColor:"#80b918",strokeWidth:3,curveType:"monotoneX"}}]}},h={render:Template,args:{width:500,height:300,padding:30,data:generateSineWaveData(),xScale:o.m().domain([0,500]),yScale:o.m().domain([0,200]),config:{strokeColor:"#0066ff",strokeWidth:2,curveType:"monotoneX"}}},x={render:Template,args:{width:500,height:300,padding:30,data:generateSineWaveData(),xScale:o.m(),yScale:o.m(),config:{strokeColor:"#0066ff",strokeWidth:2,curveType:"monotoneX"}}},m={render:Template,args:{width:500,height:300,padding:30,data:generateSineWaveData(),xMin:0,xMax:500,yMin:0,yMax:200,config:{strokeColor:"#ff006e",strokeWidth:2,curveType:"monotoneX"}}},g={render:Template,args:{width:500,height:300,padding:30,data:generateSineWaveData(),xMin:0,xMax:500,yMin:0,yMax:200,invertYAxis:!0,config:{strokeColor:"#fb5607",strokeWidth:2,curveType:"monotoneX"}}},u={render:Template,args:{width:500,height:300,padding:30,data:[{points:[{x:50,y:50},{x:150,y:100},{x:250,y:50},{x:350,y:150},{x:450,y:100}],style:{strokeColor:"#3a86ff",strokeWidth:3}}],invertYAxis:!0}},f={render:e=>(0,a.jsxs)("div",{children:[(0,a.jsx)("h3",{children:"Scaled Y values increase bottom to top (invertYAxis=false)"}),(0,a.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,a.jsx)(i.A,{...e,invertYAxis:!1})}),(0,a.jsx)("h3",{children:"Scaled Y values increase top to bottom (invertYAxis=true)"}),(0,a.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,a.jsx)(i.A,{...e,invertYAxis:!0})})]}),args:{width:500,height:300,padding:30,data:generateSineWaveData(),xMin:0,xMax:500,yMin:0,yMax:200,config:{strokeColor:"#80b918",strokeWidth:2,curveType:"monotoneX"}}},k={render:Template,args:{width:500,height:300,padding:30,data:generateSineWaveData(),xScale:o.m().domain([0,800]),yScale:o.m().domain([0,300]),xMin:0,xMax:500,yMin:0,yMax:200,config:{strokeColor:"#ff006e",strokeWidth:2}}},v={render:InteractiveTemplate,args:{width:500,height:300,padding:30,data:generateSineWaveData(),xMin:0,xMax:500,yMin:0,yMax:200,config:{strokeColor:"#3a86ff",strokeWidth:2,curveType:"monotoneX",className:"transitionStroke-wYy1iKackb",onMouseEnter:({event:e})=>{let t=e.target;t.style.strokeWidth="5",t.style.stroke="#ff006e"},onMouseLeave:({event:e})=>{let t=e.target;t.style.strokeWidth="",t.style.stroke=""},onClick:(0,s.action)("Line clicked")}}},S={render:Template,args:{width:500,height:300,padding:30,data:[{points:Array.from({length:12},(e,t)=>({x:new Date(2023,t,1).getTime(),y:50+100*Math.random()})),style:{strokeColor:"#3a86ff",strokeWidth:2,curveType:"monotoneX"}}],xScale:o.w().domain([new Date(2023,0,1),new Date(2023,11,1)]),yScale:o.m().domain([0,200])}},C={render:Template,args:{width:500,height:300,padding:30,data:[{points:[{x:1,y:10},{x:10,y:100},{x:100,y:200},{x:1e3,y:1e3},{x:1e4,y:5e3}],style:{strokeColor:"#3a86ff",strokeWidth:2}}],xScale:o.Z().domain([1,1e4]),yScale:o.Z().domain([10,1e4])}},W={render:Template,args:{width:500,height:300,padding:30,data:[{points:Array.from({length:20},(e,t)=>({x:25*t,y:t**2*2})),style:{strokeColor:"#ff006e",strokeWidth:2}}],xScale:o.m(),yScale:o.R().exponent(2)}},M={render:Template,args:{width:500,height:300,padding:30,data:[{points:Array.from({length:21},(e,t)=>({x:25*t-250,y:(t-10)**3})),style:{strokeColor:"#fb5607",strokeWidth:2}}],xScale:o.m(),yScale:o.J()}},b={render:Template,args:{width:500,height:300,padding:30,data:[{points:generateSineWaveData(25,40,.2)[0].points,style:{strokeColor:"#3a86ff",strokeWidth:3,className:"dashed-rsYt5_7syc"}},{points:generateSineWaveData(25,40,.2)[0].points.map(e=>({x:e.x,y:e.y+50})),style:{strokeColor:"#ff006e",strokeWidth:3,className:"dropShadow-u3Qlb23JSd"}}],xMin:0,xMax:250,yMin:0,yMax:200}},L={render:Template,args:{width:500,height:300,padding:[40,20,30,50],data:generateSineWaveData(),xMin:0,xMax:500,yMin:0,yMax:200,config:{strokeColor:"#3a86ff",strokeWidth:2}}},w={render:Template,args:{width:500,height:300,padding:30,data:[{points:generateSineWaveData(25,40,.2)[0].points,style:{strokeColor:"#3a86ff",strokeWidth:5,strokeOpacity:.3,opacity:.7}},{points:generateSineWaveData(25,40,.2)[0].points.map(e=>({x:e.x,y:e.y+50})),style:{strokeColor:"#ff006e",strokeWidth:5,strokeOpacity:.8}}],xMin:0,xMax:250,yMin:0,yMax:200}};function setLineStyle({target:e},t,r){if(e instanceof SVGElement){let{style:a}=e;a[t]=r}}let T={render:InteractiveTemplate,args:{width:500,height:300,padding:30,data:[{points:[{x:20,y:40},{x:100,y:80},{x:180,y:40},{x:240,y:120},{x:300,y:80},{x:400,y:160},{x:480,y:100}],style:{strokeColor:"#3a86ff",strokeWidth:3,curveType:"linear"}}],config:{onClick:(0,s.action)("Line clicked"),onMouseEnter:({event:e})=>setLineStyle(e,"stroke","#ff006e"),onMouseLeave:({event:e})=>setLineStyle(e,"stroke",""),onMouseDown:({event:e})=>setLineStyle(e,"strokeWidth","6"),onMouseUp:({event:e})=>setLineStyle(e,"strokeWidth","3"),onDoubleClick:(0,s.action)("Line double-clicked"),onContextMenu:(0,s.action)("Line context menu opened"),onFocus:({event:e})=>setLineStyle(e,"stroke","#80b918"),onBlur:({event:e})=>setLineStyle(e,"stroke","")}}},j=["QuarterlyOrders","BasicLinePlot","MultipleLines","CurveTypes","WithScales","WithNoDomainsInScales","WithMinMaxValues","WithInvertedYAxis","WithInvertedYAxisNoScale","ComparisonWithAndWithoutInversion","ScaleOverrideWithMinMax","InteractiveLine","TimeSeriesData","LogarithmicScale","PowerScale","SymmetricLogScale","CustomStyling","WithPadding","WithOpacity","WithEvents"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: InteractiveTemplate,
  args: {
    width: 480,
    height: 200,
    padding: 24,
    xScale: scaleBand<CategoryKey>().domain(['Q1', 'Q2', 'Q3', 'Q4']),
    yMin: 0,
    yMax: 100,
    data: [
      {
        points: [
          { x: 'Q1', y: 45 },
          { x: 'Q2', y: 65 },
          { x: 'Excluded', y: 30 },
          { x: 'Q3', y: 50 },
          { x: 'Q4', y: 90 },
        ],
        style: { strokeColor: '#176c82', strokeWidth: 3 },
      },
    ],
  },
}`,...d.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: [
      {
        points: [
          { x: 20, y: 20 },
          { x: 100, y: 60 },
          { x: 180, y: 40 },
          { x: 240, y: 120 },
          { x: 300, y: 80 },
          { x: 400, y: 160 },
          { x: 480, y: 100 },
        ],
        style: {
          strokeColor: '#3a86ff',
          strokeWidth: 3,
        },
      },
    ],
  },
}`,...c.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: [
      {
        points: [
          { x: 20, y: 20 },
          { x: 100, y: 60 },
          { x: 180, y: 40 },
          { x: 240, y: 120 },
          { x: 300, y: 80 },
          { x: 400, y: 160 },
          { x: 480, y: 100 },
        ],
        style: {
          strokeColor: '#3a86ff',
          strokeWidth: 3,
        },
      },
      {
        points: [
          { x: 20, y: 100 },
          { x: 100, y: 140 },
          { x: 180, y: 80 },
          { x: 240, y: 180 },
          { x: 300, y: 120 },
          { x: 400, y: 200 },
          { x: 480, y: 160 },
        ],
        style: {
          strokeColor: '#ff006e',
          strokeWidth: 3,
          strokeOpacity: 0.8,
        },
      },
    ],
  },
}`,...p.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: [
      {
        points: [
          { x: 20, y: 40 },
          { x: 100, y: 80 },
          { x: 180, y: 40 },
          { x: 240, y: 120 },
          { x: 300, y: 80 },
          { x: 400, y: 160 },
          { x: 480, y: 100 },
        ],
        style: {
          strokeColor: '#3a86ff',
          strokeWidth: 3,
          curveType: 'linear',
        },
      },
      {
        points: [
          { x: 20, y: 60 },
          { x: 100, y: 100 },
          { x: 180, y: 60 },
          { x: 240, y: 140 },
          { x: 300, y: 100 },
          { x: 400, y: 180 },
          { x: 480, y: 120 },
        ],
        style: {
          strokeColor: '#ff006e',
          strokeWidth: 3,
          curveType: 'basis',
        },
      },
      {
        points: [
          { x: 20, y: 80 },
          { x: 100, y: 120 },
          { x: 180, y: 80 },
          { x: 240, y: 160 },
          { x: 300, y: 120 },
          { x: 400, y: 200 },
          { x: 480, y: 140 },
        ],
        style: {
          strokeColor: '#fb5607',
          strokeWidth: 3,
          curveType: 'step',
        },
      },
      {
        points: [
          { x: 20, y: 100 },
          { x: 100, y: 140 },
          { x: 180, y: 100 },
          { x: 240, y: 180 },
          { x: 300, y: 140 },
          { x: 400, y: 220 },
          { x: 480, y: 160 },
        ],
        style: {
          strokeColor: '#80b918',
          strokeWidth: 3,
          curveType: 'monotoneX',
        },
      },
    ],
  },
}`,...y.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 30,
    data: generateSineWaveData(),
    xScale: scaleLinear().domain([0, 500]),
    yScale: scaleLinear().domain([0, 200]),
    config: {
      strokeColor: '#0066ff',
      strokeWidth: 2,
      curveType: 'monotoneX',
    },
  },
}`,...h.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 30,
    data: generateSineWaveData(),
    xScale: scaleLinear(), // No domain provided, component will calculate it
    yScale: scaleLinear(), // No domain provided, component will calculate it
    config: {
      strokeColor: '#0066ff',
      strokeWidth: 2,
      curveType: 'monotoneX',
    },
  },
}`,...x.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 30,
    data: generateSineWaveData(),
    xMin: 0,
    xMax: 500,
    yMin: 0,
    yMax: 200,
    config: {
      strokeColor: '#ff006e',
      strokeWidth: 2,
      curveType: 'monotoneX',
    },
  },
}`,...m.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 30,
    data: generateSineWaveData(),
    xMin: 0,
    xMax: 500,
    yMin: 0,
    yMax: 200,
    invertYAxis: true,
    config: {
      strokeColor: '#fb5607',
      strokeWidth: 2,
      curveType: 'monotoneX',
    },
  },
}`,...g.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 30,
    data: [
      {
        points: [
          { x: 50, y: 50 },
          { x: 150, y: 100 },
          { x: 250, y: 50 },
          { x: 350, y: 150 },
          { x: 450, y: 100 },
        ],
        style: {
          strokeColor: '#3a86ff',
          strokeWidth: 3,
        },
      },
    ],
    invertYAxis: true,
  },
}`,...u.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div>
      <h3>Scaled Y values increase bottom to top (invertYAxis=false)</h3>
      <svg width={(args.width ?? 500) + 20} height={(args.height ?? 300) + 20}>
        <LinePlot {...args} invertYAxis={false} />
      </svg>

      <h3>Scaled Y values increase top to bottom (invertYAxis=true)</h3>
      <svg width={(args.width ?? 500) + 20} height={(args.height ?? 300) + 20}>
        <LinePlot {...args} invertYAxis />
      </svg>
    </div>
  ),
  args: {
    width: 500,
    height: 300,
    padding: 30,
    data: generateSineWaveData(),
    xMin: 0,
    xMax: 500,
    yMin: 0,
    yMax: 200,
    config: {
      strokeColor: '#80b918',
      strokeWidth: 2,
      curveType: 'monotoneX',
    },
  },
}`,...f.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 30,
    data: generateSineWaveData(),
    xScale: scaleLinear().domain([0, 800]), // Domain will be overridden by xMin, xMax
    yScale: scaleLinear().domain([0, 300]), // Domain will be overridden by yMin, yMax
    xMin: 0,
    xMax: 500,
    yMin: 0,
    yMax: 200,
    config: {
      strokeColor: '#ff006e',
      strokeWidth: 2,
    },
  },
}`,...k.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: InteractiveTemplate,
  args: {
    width: 500,
    height: 300,
    padding: 30,
    data: generateSineWaveData(),
    xMin: 0,
    xMax: 500,
    yMin: 0,
    yMax: 200,
    config: {
      strokeColor: '#3a86ff',
      strokeWidth: 2,
      curveType: 'monotoneX',
      className: styles.transitionStroke,
      onMouseEnter: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.strokeWidth = '5';
        target.style.stroke = '#ff006e';
      },
      onMouseLeave: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.strokeWidth = '';
        target.style.stroke = '';
      },
      onClick: action('Line clicked'),
    },
  },
}`,...v.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 30,
    data: [
      {
        points: Array.from({ length: 12 }, (_, i) => ({
          x: new Date(2023, i, 1).getTime(),
          y: 50 + Math.random() * 100,
        })),
        style: {
          strokeColor: '#3a86ff',
          strokeWidth: 2,
          curveType: 'monotoneX',
        },
      },
    ],
    xScale: scaleTime().domain([new Date(2023, 0, 1), new Date(2023, 11, 1)]),
    yScale: scaleLinear().domain([0, 200]),
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 30,
    data: [
      {
        points: [
          { x: 1, y: 10 },
          { x: 10, y: 100 },
          { x: 100, y: 200 },
          { x: 1000, y: 1000 },
          { x: 10000, y: 5000 },
        ],
        style: {
          strokeColor: '#3a86ff',
          strokeWidth: 2,
        },
      },
    ],
    xScale: scaleLog().domain([1, 10000]),
    yScale: scaleLog().domain([10, 10000]),
  },
}`,...C.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 30,
    data: [
      {
        points: Array.from({ length: 20 }, (_, i) => ({
          x: i * 25,
          y: i ** 2 * 2,
        })),
        style: {
          strokeColor: '#ff006e',
          strokeWidth: 2,
        },
      },
    ],
    xScale: scaleLinear(),
    yScale: scalePow().exponent(2),
  },
}`,...W.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 30,
    data: [
      {
        points: Array.from({ length: 21 }, (_, i) => ({
          x: i * 25 - 250,
          y: (i - 10) ** 3,
        })),
        style: {
          strokeColor: '#fb5607',
          strokeWidth: 2,
        },
      },
    ],
    xScale: scaleLinear(),
    yScale: scaleSymlog(),
  },
}`,...M.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 30,
    data: [
      {
        points: generateSineWaveData(25, 40, 0.2)[0].points,
        style: {
          strokeColor: '#3a86ff',
          strokeWidth: 3,
          className: styles.dashed,
        },
      },
      {
        points: generateSineWaveData(25, 40, 0.2)[0].points.map((pt) => ({
          x: pt.x,
          y: pt.y + 50,
        })),
        style: {
          strokeColor: '#ff006e',
          strokeWidth: 3,
          className: styles.dropShadow,
        },
      },
    ],
    xMin: 0,
    xMax: 250,
    yMin: 0,
    yMax: 200,
  },
}`,...b.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [40, 20, 30, 50], // top, right, bottom, left
    data: generateSineWaveData(),
    xMin: 0,
    xMax: 500,
    yMin: 0,
    yMax: 200,
    config: {
      strokeColor: '#3a86ff',
      strokeWidth: 2,
    },
  },
}`,...L.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 30,
    data: [
      {
        points: generateSineWaveData(25, 40, 0.2)[0].points,
        style: {
          strokeColor: '#3a86ff',
          strokeWidth: 5,
          strokeOpacity: 0.3,
          opacity: 0.7,
        },
      },
      {
        points: generateSineWaveData(25, 40, 0.2)[0].points.map((pt) => ({
          x: pt.x,
          y: pt.y + 50,
        })),
        style: {
          strokeColor: '#ff006e',
          strokeWidth: 5,
          strokeOpacity: 0.8,
        },
      },
    ],
    xMin: 0,
    xMax: 250,
    yMin: 0,
    yMax: 200,
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: InteractiveTemplate,
  args: {
    width: 500,
    height: 300,
    padding: 30,
    data: [
      {
        points: [
          { x: 20, y: 40 },
          { x: 100, y: 80 },
          { x: 180, y: 40 },
          { x: 240, y: 120 },
          { x: 300, y: 80 },
          { x: 400, y: 160 },
          { x: 480, y: 100 },
        ],
        style: {
          strokeColor: '#3a86ff',
          strokeWidth: 3,
          curveType: 'linear',
        },
      },
    ],
    config: {
      onClick: action('Line clicked'),
      onMouseEnter: ({ event }) => setLineStyle(event, 'stroke', '#ff006e'),
      onMouseLeave: ({ event }) => setLineStyle(event, 'stroke', ''),
      onMouseDown: ({ event }) => setLineStyle(event, 'strokeWidth', '6'),
      onMouseUp: ({ event }) => setLineStyle(event, 'strokeWidth', '3'),
      onDoubleClick: action('Line double-clicked'),
      onContextMenu: action('Line context menu opened'),
      onFocus: ({ event }) => setLineStyle(event, 'stroke', '#80b918'),
      onBlur: ({ event }) => setLineStyle(event, 'stroke', ''),
    },
  },
}`,...T.parameters?.docs?.source}}}},"./src/helpers/getLineCapSize/getLineCapSize.ts"(e,t,r){function getLineCapSize(e,t){let{capSize:r=6,strokeWidth:a=1}=e,o=e[t];return o&&"none"!==o&&a>0&&Number.isFinite(r)&&r>0?r:0}r.d(t,{},{u:getLineCapSize})},"./src/helpers/transformPoints/transformPoints.ts"(e,t,r){var a=r("./src/helpers/scales/scales.ts");function getCategoryCenters(e,{xScale:t,yScale:r}){let o=a.$(t)?a.w(t,e.x,"x"):null,s=a.$(r)?a.w(r,e.y,"y"):null;return void 0===o||void 0===s?void 0:{x:o,y:s}}function transformCoordinate(e,t,r){let{xScale:o,yScale:s,contentLeft:i,contentTop:n,invertYAxis:l,contentHeight:d}=r,c="x"===e?a.w(o,t,e):a.w(s,t,e);if(void 0!==c)return"x"===e?i+c:n+(!s&&l?d-c:c)}function transformPoint(e,t){let r=getCategoryCenters(e,t);if(!r)return;let a=null===r.x?transformCoordinate("x",e.x,t):t.contentLeft+r.x,o=null===r.y?transformCoordinate("y",e.y,t):t.contentTop+r.y;return void 0===a||void 0===o?void 0:{x:a,y:o}}function transformPoints(e,t){return e.map(e=>transformPoint(e,t))}function getSeriesDomains(e,t={x:!0,y:!0},r){let a=1/0,o=-1/0,s=1/0,i=-1/0;for(let n of e)for(let e of n){let n=!r||void 0!==getCategoryCenters(e,r);n&&t.x&&"number"==typeof e.x&&(a=Math.min(a,e.x),o=Math.max(o,e.x)),n&&t.y&&"number"==typeof e.y&&(s=Math.min(s,e.y),i=Math.max(i,e.y))}return{xDomain:1/0===a?[0,1]:[a,o],yDomain:1/0===s?[0,1]:[s,i]}}r.d(t,{},{_:transformPoints,b:getSeriesDomains,r:transformCoordinate,v:transformPoint})},"./src/plots/LabelPlot/index.ts"(e,t,r){r.d(t,{A:()=>LabelPlot,e:()=>resolveLabelMetrics,O:()=>resolveLabelStyle});var a=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=r("./src/shapes/Label/index.ts"),i=r("./src/types/events/events.ts"),n=r("./src/frames/CartesianPlot/index.ts"),l=r("./src/helpers/scales/scales.ts"),d=r("./src/helpers/transformPoints/transformPoints.ts");let c={fontSize:12,fontFamily:"Arial",fillColor:"#333333",anchor:"center"};function resolveLabelMetrics(e,t){return{width:e?.width??t?.width,height:e?.height??t?.height,padding:e?.padding??t?.padding,minWidth:e?.minWidth??t?.minWidth,maxWidth:e?.maxWidth??t?.maxWidth,minHeight:e?.minHeight??t?.minHeight,maxHeight:e?.maxHeight??t?.maxHeight,fontFamily:e?.fontFamily??t?.fontFamily??c.fontFamily,fontSize:e?.fontSize??t?.fontSize??c.fontSize,fontWeight:e?.fontWeight??t?.fontWeight??c.fontWeight,fontStyle:e?.fontStyle??t?.fontStyle,lineHeight:e?.lineHeight??t?.lineHeight,ellipsis:e?.truncate??t?.truncate}}function resolveLabelStyle(e,t){return{...resolveLabelMetrics(e,t),textDecoration:e?.textDecoration??t?.textDecoration,fillColor:e?.fillColor??t?.fillColor??c.fillColor,strokeColor:e?.strokeColor??t?.strokeColor,strokeWidth:e?.strokeWidth??t?.strokeWidth,anchor:e?.anchor??t?.anchor??c.anchor,backgroundColor:e?.backgroundColor??t?.backgroundColor,backgroundOpacity:e?.backgroundOpacity??t?.backgroundOpacity,borderColor:e?.borderColor??t?.borderColor,borderWidth:e?.borderWidth??t?.borderWidth,borderOpacity:e?.borderOpacity??t?.borderOpacity,borderRadius:e?.borderRadius??t?.borderRadius,opacity:e?.opacity??t?.opacity,fillOpacity:e?.fillOpacity??t?.fillOpacity,strokeOpacity:e?.strokeOpacity??t?.strokeOpacity,rotation:e?.rotation??t?.rotation,className:e?.className??t?.className}}function LabelPlot({data:e,config:t,...r}){let{xScale:c,yScale:p}=r,y=(0,o.useCallback)((e,t)=>d.b([e],t,{xScale:c,yScale:p}),[c,p]),h=n.j({...r,data:e,categorical:"both",calculateDomains:y}),x=s.u(),m=l.$(h.xScale),g=l.$(h.yScale);return(0,a.jsx)(n.A,{...r,children:e.map((e,r)=>{let o=d.v(e,h);if(!o)return null;let n=resolveLabelStyle(e.style,t);if(m||g){let{width:t,height:r}=x({text:e.label,...n}),a=s.v(n.anchor??"center",t,r);m&&(o.x-=a.x),g&&(o.y-=a.y)}return(0,a.jsx)(s.A,{text:e.label,...o,...n,...i.h(t,r)},`label-${r}`)})})}},"./src/plots/LinePlot/index.ts"(e,t,r){r.d(t,{A:()=>LinePlot,M:()=>resolveLineStyle});var a=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js");function resolveLineStyle(e,t){return{strokeColor:e?.strokeColor??t?.strokeColor??"black",strokeWidth:e?.strokeWidth??t?.strokeWidth??2,strokeOpacity:e?.strokeOpacity??t?.strokeOpacity,strokeDasharray:e?.strokeDasharray??t?.strokeDasharray,opacity:e?.opacity??t?.opacity,curveType:e?.curveType??t?.curveType??"linear",startCap:e?.startCap??t?.startCap,endCap:e?.endCap??t?.endCap,capSize:e?.capSize??t?.capSize,className:e?.className??t?.className}}var s=r("./src/shapes/Line/index.ts"),i=r("./src/types/events/events.ts"),n=r("./src/frames/CartesianPlot/index.ts"),l=r("./src/helpers/transformPoints/transformPoints.ts");function projectRuns(e,t){let r,a=[];return e.length?(e.forEach((e,o)=>{let s=l.v(e,t);if(!s){r=void 0;return}r||(r=[],a.push({start:o,points:r})),r.push(s)}),a):[{start:0,points:[]}]}function LinePlot({data:e,config:t,...r}){let{xScale:d,yScale:c}=r,p=(0,o.useCallback)((e,t)=>l.b(e.map(e=>e.points),t,{xScale:d,yScale:c}),[d,c]),y=n.j({...r,data:e,categorical:"both",calculateDomains:p});return(0,a.jsx)(n.A,{...r,children:e.map((e,r)=>{let o=resolveLineStyle(e.style,t),n=i.h(t,r);return projectRuns(e.points,y).map(({start:e,points:t})=>(0,a.jsx)(s.A,{points:t,...o,...n},`line-${r}-${e}`))})})}},"./src/shapes/Line/index.ts"(e,t,r){r.d(t,{A:()=>Line_Line});var a=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=r("./node_modules/.pnpm/d3-shape@3.2.1/node_modules/d3-shape/dist/d3-shape.mjs"),i=r("./src/components/Tooltip/index.ts"),n=r("./src/components/SvgShape/index.ts"),l=r("./src/helpers/getLineCapSize/getLineCapSize.ts");function LineMarker({id:e,cap:t,size:r,color:o,opacity:s}){return(0,a.jsx)("marker",{id:e,viewBox:"0 0 10 10",markerUnits:"userSpaceOnUse",markerWidth:r,markerHeight:r,refX:"circle"===t?5:10,refY:5,orient:"auto-start-reverse",fill:o,fillOpacity:s,stroke:"none",children:"circle"===t?(0,a.jsx)("circle",{cx:5,cy:5,r:5}):(0,a.jsx)("polygon",{points:"0,0 10,5 0,10"})})}let d={linear:s.l,basis:s.q,step:s.G,cardinal:s.y,catmullRom:s.X,monotoneX:s.n,natural:s.E};function pointsToPath(e,t){if(!e.length)return"";let r=t?d[t]:s.l;return s.Z().x(e=>e.x).y(e=>e.y).curve(r)(e)||""}var Line_Line=function Line({id:e,points:t,strokeColor:r="black",strokeWidth:s=1,strokeOpacity:d,strokeDasharray:c,opacity:p,className:y,curveType:h="linear",startCap:x="none",endCap:m="none",capSize:g,tooltipContent:u,isTooltipActive:f,tooltipStyle:k={},onClick:v,onContextMenu:S,onDoubleClick:C,onMouseDown:W,onMouseUp:M,onMouseEnter:b,onMouseLeave:L,onMouseMove:w,onMouseOver:T,onMouseOut:j,onFocus:D,onBlur:A}){let[P,O]=(0,o.useState)(null),_=`line-${(0,o.useId)().replace(/:/g,"")}`,$={startCap:x,endCap:m,capSize:g,strokeWidth:s},Y=l.u($,"startCap"),z=l.u($,"endCap"),N=t.length>1&&Y?`${_}-${x}`:void 0,X=t.length>1&&z?`${_}-${m}`:void 0,I={color:r,opacity:d};return(0,a.jsxs)(a.Fragment,{children:[(N||X)&&(0,a.jsxs)("defs",{children:[N&&(0,a.jsx)(LineMarker,{id:N,cap:x,size:Y,...I}),X&&X!==N&&(0,a.jsx)(LineMarker,{id:X,cap:m,size:z,...I})]}),(0,a.jsx)(n.A,{as:"path",id:e,ref:O,className:y,d:pointsToPath(t,h),markerStart:N?`url(#${N})`:void 0,markerEnd:X?`url(#${X})`:void 0,fill:"none",stroke:r,strokeWidth:s,strokeOpacity:d,strokeDasharray:c?.toString(),opacity:p,onClick:v,onContextMenu:S,onDoubleClick:C,onMouseDown:W,onMouseUp:M,onMouseEnter:b,onMouseLeave:L,onMouseMove:w,onMouseOver:T,onMouseOut:j,onFocus:D,onBlur:A}),null!=u&&!1!==u&&(0,a.jsx)(i.m,{active:f,anchor:P,tooltipStyle:k,children:u})]})}},"./src/stories/index.ts"(e,t,r){r.d(t,{w:()=>PriceChart,r:()=>StoryActions,E:()=>c,v:()=>usePriceSelection,U:()=>weightedNode});var a=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=r("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs"),s=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),i=r("./src/frames/CartesianPlot/index.ts"),n=r("./src/plots/LabelPlot/index.ts");function usePriceSelection(e,t){let[r,a]=(0,s.useState)();return{current:e.find(e=>e.x===r)??e[e.length-1],onClick:e=>{a(e.datum.x),t?.(e)}}}function describe({x:e,open:t,high:r,low:a,close:o}){return`${e}   Open $${t}   High $${r}   Low $${a}   Close $${o}`}let l=[95,100,105,110,115];function PriceChart({data:e,width:t,height:r,current:s,onClick:d,children:c}){return(0,a.jsxs)("figure",{style:{margin:0,width:t,fontFamily:"Arial, sans-serif",color:"#192c40"},children:[(0,a.jsx)("figcaption",{style:{fontSize:22,fontWeight:700},children:"Daily prices"}),(0,a.jsx)("p",{style:{fontSize:14,margin:"6px 0 14px",color:"#425267"},children:"Labels show closing prices. Select a mark or date to inspect the session."}),(0,a.jsx)("output",{style:{fontVariantNumeric:"tabular-nums",whiteSpace:"pre-wrap",fontWeight:600},children:s&&describe(s)}),(0,a.jsx)("div",{role:"img","aria-label":"Example daily prices in dollars. The date buttons provide each session's open, high, low and close.",children:(0,a.jsxs)(i.h,{width:t,height:r,xScale:o.W().domain(e.map(({x:e})=>e)),yMin:95,yMax:115,padding:[32,12,14,48],axes:[{position:"left",tickValues:l,renderAxis:!1,renderGridLines:!0,gridStyle:{strokeColor:"#dbe3e9",strokeWidth:1}}],children:[(0,a.jsx)(n.A,{xScale:o.m(),left:-48,top:-10,data:l.map(e=>({x:0,y:e,label:`$${e}`})),config:{width:38,height:20,anchor:"centerRight",fillColor:"#526174",fontSize:13}}),c]})}),(0,a.jsx)("div",{style:{display:"flex",paddingLeft:48,paddingRight:12},children:e.map((e,t)=>(0,a.jsx)("button",{type:"button","aria-label":describe(e),"aria-pressed":e===s,onClick:r=>d({datum:e,index:t,event:r}),style:{flex:"1 1 0",padding:"8px 0",background:e===s?"#e0edf7":"transparent",border:0,borderRadius:4,color:"#192c40",fontWeight:e===s?700:400,cursor:"pointer"},children:e.x},e.x))})]})}function StoryActions({label:e,items:t,onSelect:r}){return(0,a.jsxs)("fieldset",{children:[(0,a.jsx)("legend",{children:e}),t.map((e,t)=>(0,a.jsx)("button",{type:"button",onClick:e=>r(t,e),children:e},t))]})}let d={control:"radio",options:["none","circle","arrow"]},c={curveType:{control:"select",options:["linear","basis","monotoneX","cardinal","catmullRom","natural","step"]},startCap:{...d,name:"Section cap"},endCap:{...d,name:"Label cap"},capSize:{control:{type:"range",min:0,max:12,step:1}}};function weightedNode(e,t,r){return{id:e,name:e,style:{fillColor:t},labelSize:{width:8*e.length+6,height:20},..."number"==typeof r?{value:r}:{children:r}}}}}]);