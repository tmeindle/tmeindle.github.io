"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["d"],{"./src/plots/LinePlot/LinePlot.stories.tsx"(e,t,a){a.r(t),a.d(t,{BasicLinePlot:()=>l,ComparisonWithAndWithoutInversion:()=>u,CurveTypes:()=>p,CustomStyling:()=>C,InteractiveLine:()=>f,LogarithmicScale:()=>S,MultipleLines:()=>c,PowerScale:()=>M,ScaleOverrideWithMinMax:()=>k,SymmetricLogScale:()=>W,TimeSeriesData:()=>v,WithEvents:()=>w,WithInvertedYAxis:()=>m,WithInvertedYAxisNoScale:()=>g,WithMinMaxValues:()=>h,WithNoDomainsInScales:()=>x,WithOpacity:()=>T,WithPadding:()=>L,WithScales:()=>y,__namedExportsOrder:()=>j,default:()=>d});var r=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=a("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs"),s=a("storybook/actions"),i=a("./src/plots/LinePlot/index.ts");function Template(e){let{width:t,height:a}=e;return(0,r.jsx)("svg",{width:(t??500)+20,height:(a??300)+20,children:(0,r.jsx)(i.A,{...e})})}var n=a("./src/stories/index.ts");function InteractiveTemplate(e){let{data:t,config:a,width:o,height:s}=e,d=t.map((e,t)=>`Select line ${t+1}`);return(0,r.jsxs)("figure",{children:[(0,r.jsxs)("svg",{width:(o??500)+20,height:(s??300)+20,role:"img","aria-label":`Line plot with ${t.length} series of X and Y samples`,children:[(0,r.jsx)("desc",{children:"Each line connects its samples in order. Read each series below or select it with its button."}),(0,r.jsx)(i.A,{...e})]}),a?.onClick&&(0,r.jsx)(n.r,{label:"Line selection",items:d,onSelect:(e,t)=>a.onClick?.({index:e,event:t})}),a?.onDoubleClick&&(0,r.jsx)(n.r,{label:"Inspect lines",items:t.map((e,t)=>`Inspect line ${t+1}`),onSelect:(e,t)=>a.onDoubleClick?.({index:e,event:t})}),a?.onContextMenu&&(0,r.jsx)(n.r,{label:"Line menus",items:t.map((e,t)=>`Open line ${t+1} menu`),onSelect:(e,t)=>a.onContextMenu?.({index:e,event:t})}),(0,r.jsx)("figcaption",{children:t.map((e,t)=>(0,r.jsxs)("details",{children:[(0,r.jsxs)("summary",{children:["Line ",t+1,": ",e.points.length," sample values"]}),(0,r.jsxs)("table",{children:[(0,r.jsx)("thead",{children:(0,r.jsxs)("tr",{children:[(0,r.jsx)("th",{scope:"col",children:"X"}),(0,r.jsx)("th",{scope:"col",children:"Y"})]})}),(0,r.jsx)("tbody",{children:e.points.map((e,t)=>(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:e.x}),(0,r.jsx)("td",{children:e.y})]},t))})]})]},t))})]})}let generateSineWaveData=(e=50,t=40,a=.1)=>{let r=[];for(let o=0;o<e;o++)r.push({x:10*o,y:100+t*Math.sin(a*o)});return[{points:r,style:{strokeColor:"#0066ff",strokeWidth:2}}]};var d={title:"Plots/LinePlot",component:i.A,parameters:{layout:"centered"},tags:["autodocs"]};let l={render:Template,args:{width:500,height:300,padding:20,data:[{points:[{x:20,y:20},{x:100,y:60},{x:180,y:40},{x:240,y:120},{x:300,y:80},{x:400,y:160},{x:480,y:100}],style:{strokeColor:"#3a86ff",strokeWidth:3}}]}},c={render:Template,args:{width:500,height:300,padding:20,data:[{points:[{x:20,y:20},{x:100,y:60},{x:180,y:40},{x:240,y:120},{x:300,y:80},{x:400,y:160},{x:480,y:100}],style:{strokeColor:"#3a86ff",strokeWidth:3}},{points:[{x:20,y:100},{x:100,y:140},{x:180,y:80},{x:240,y:180},{x:300,y:120},{x:400,y:200},{x:480,y:160}],style:{strokeColor:"#ff006e",strokeWidth:3,strokeOpacity:.8}}]}},p={render:Template,args:{width:500,height:300,padding:20,data:[{points:[{x:20,y:40},{x:100,y:80},{x:180,y:40},{x:240,y:120},{x:300,y:80},{x:400,y:160},{x:480,y:100}],style:{strokeColor:"#3a86ff",strokeWidth:3,curveType:"linear"}},{points:[{x:20,y:60},{x:100,y:100},{x:180,y:60},{x:240,y:140},{x:300,y:100},{x:400,y:180},{x:480,y:120}],style:{strokeColor:"#ff006e",strokeWidth:3,curveType:"basis"}},{points:[{x:20,y:80},{x:100,y:120},{x:180,y:80},{x:240,y:160},{x:300,y:120},{x:400,y:200},{x:480,y:140}],style:{strokeColor:"#fb5607",strokeWidth:3,curveType:"step"}},{points:[{x:20,y:100},{x:100,y:140},{x:180,y:100},{x:240,y:180},{x:300,y:140},{x:400,y:220},{x:480,y:160}],style:{strokeColor:"#80b918",strokeWidth:3,curveType:"monotoneX"}}]}},y={render:Template,args:{width:500,height:300,padding:30,data:generateSineWaveData(),xScale:o.m().domain([0,500]),yScale:o.m().domain([0,200]),config:{strokeColor:"#0066ff",strokeWidth:2,curveType:"monotoneX"}}},x={render:Template,args:{width:500,height:300,padding:30,data:generateSineWaveData(),xScale:o.m(),yScale:o.m(),config:{strokeColor:"#0066ff",strokeWidth:2,curveType:"monotoneX"}}},h={render:Template,args:{width:500,height:300,padding:30,data:generateSineWaveData(),xMin:0,xMax:500,yMin:0,yMax:200,config:{strokeColor:"#ff006e",strokeWidth:2,curveType:"monotoneX"}}},m={render:Template,args:{width:500,height:300,padding:30,data:generateSineWaveData(),xMin:0,xMax:500,yMin:0,yMax:200,invertYAxis:!0,config:{strokeColor:"#fb5607",strokeWidth:2,curveType:"monotoneX"}}},g={render:Template,args:{width:500,height:300,padding:30,data:[{points:[{x:50,y:50},{x:150,y:100},{x:250,y:50},{x:350,y:150},{x:450,y:100}],style:{strokeColor:"#3a86ff",strokeWidth:3}}],invertYAxis:!0}},u={render:e=>(0,r.jsxs)("div",{children:[(0,r.jsx)("h3",{children:"Scaled Y values increase bottom to top (invertYAxis=false)"}),(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(i.A,{...e,invertYAxis:!1})}),(0,r.jsx)("h3",{children:"Scaled Y values increase top to bottom (invertYAxis=true)"}),(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(i.A,{...e,invertYAxis:!0})})]}),args:{width:500,height:300,padding:30,data:generateSineWaveData(),xMin:0,xMax:500,yMin:0,yMax:200,config:{strokeColor:"#80b918",strokeWidth:2,curveType:"monotoneX"}}},k={render:Template,args:{width:500,height:300,padding:30,data:generateSineWaveData(),xScale:o.m().domain([0,800]),yScale:o.m().domain([0,300]),xMin:0,xMax:500,yMin:0,yMax:200,config:{strokeColor:"#ff006e",strokeWidth:2}}},f={render:InteractiveTemplate,args:{width:500,height:300,padding:30,data:generateSineWaveData(),xMin:0,xMax:500,yMin:0,yMax:200,config:{strokeColor:"#3a86ff",strokeWidth:2,curveType:"monotoneX",className:"transitionStroke-wYy1iKackb",onMouseEnter:({event:e})=>{let t=e.target;t.style.strokeWidth="5",t.style.stroke="#ff006e"},onMouseLeave:({event:e})=>{let t=e.target;t.style.strokeWidth="",t.style.stroke=""},onClick:(0,s.action)("Line clicked")}}},v={render:Template,args:{width:500,height:300,padding:30,data:[{points:Array.from({length:12},(e,t)=>({x:new Date(2023,t,1).getTime(),y:50+100*Math.random()})),style:{strokeColor:"#3a86ff",strokeWidth:2,curveType:"monotoneX"}}],xScale:o.w().domain([new Date(2023,0,1),new Date(2023,11,1)]),yScale:o.m().domain([0,200])}},S={render:Template,args:{width:500,height:300,padding:30,data:[{points:[{x:1,y:10},{x:10,y:100},{x:100,y:200},{x:1e3,y:1e3},{x:1e4,y:5e3}],style:{strokeColor:"#3a86ff",strokeWidth:2}}],xScale:o.Z().domain([1,1e4]),yScale:o.Z().domain([10,1e4])}},M={render:Template,args:{width:500,height:300,padding:30,data:[{points:Array.from({length:20},(e,t)=>({x:25*t,y:t**2*2})),style:{strokeColor:"#ff006e",strokeWidth:2}}],xScale:o.m(),yScale:o.R().exponent(2)}},W={render:Template,args:{width:500,height:300,padding:30,data:[{points:Array.from({length:21},(e,t)=>({x:25*t-250,y:(t-10)**3})),style:{strokeColor:"#fb5607",strokeWidth:2}}],xScale:o.m(),yScale:o.J()}},C={render:Template,args:{width:500,height:300,padding:30,data:[{points:generateSineWaveData(25,40,.2)[0].points,style:{strokeColor:"#3a86ff",strokeWidth:3,className:"dashed-rsYt5_7syc"}},{points:generateSineWaveData(25,40,.2)[0].points.map(e=>({x:e.x,y:e.y+50})),style:{strokeColor:"#ff006e",strokeWidth:3,className:"dropShadow-u3Qlb23JSd"}}],xMin:0,xMax:250,yMin:0,yMax:200}},L={render:Template,args:{width:500,height:300,padding:[40,20,30,50],data:generateSineWaveData(),xMin:0,xMax:500,yMin:0,yMax:200,config:{strokeColor:"#3a86ff",strokeWidth:2}}},T={render:Template,args:{width:500,height:300,padding:30,data:[{points:generateSineWaveData(25,40,.2)[0].points,style:{strokeColor:"#3a86ff",strokeWidth:5,strokeOpacity:.3,opacity:.7}},{points:generateSineWaveData(25,40,.2)[0].points.map(e=>({x:e.x,y:e.y+50})),style:{strokeColor:"#ff006e",strokeWidth:5,strokeOpacity:.8}}],xMin:0,xMax:250,yMin:0,yMax:200}};function setLineStyle({target:e},t,a){if(e instanceof SVGElement){let{style:r}=e;r[t]=a}}let w={render:InteractiveTemplate,args:{width:500,height:300,padding:30,data:[{points:[{x:20,y:40},{x:100,y:80},{x:180,y:40},{x:240,y:120},{x:300,y:80},{x:400,y:160},{x:480,y:100}],style:{strokeColor:"#3a86ff",strokeWidth:3,curveType:"linear"}}],config:{onClick:(0,s.action)("Line clicked"),onMouseEnter:({event:e})=>setLineStyle(e,"stroke","#ff006e"),onMouseLeave:({event:e})=>setLineStyle(e,"stroke",""),onMouseDown:({event:e})=>setLineStyle(e,"strokeWidth","6"),onMouseUp:({event:e})=>setLineStyle(e,"strokeWidth","3"),onDoubleClick:(0,s.action)("Line double-clicked"),onContextMenu:(0,s.action)("Line context menu opened"),onFocus:({event:e})=>setLineStyle(e,"stroke","#80b918"),onBlur:({event:e})=>setLineStyle(e,"stroke","")}}},j=["BasicLinePlot","MultipleLines","CurveTypes","WithScales","WithNoDomainsInScales","WithMinMaxValues","WithInvertedYAxis","WithInvertedYAxisNoScale","ComparisonWithAndWithoutInversion","ScaleOverrideWithMinMax","InteractiveLine","TimeSeriesData","LogarithmicScale","PowerScale","SymmetricLogScale","CustomStyling","WithPadding","WithOpacity","WithEvents"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
}`,...M.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
}`,...L.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
}`,...T.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source}}}},"./src/helpers/getLineCapSize/getLineCapSize.ts"(e,t,a){function getLineCapSize(e,t){let{capSize:a=6,strokeWidth:r=1}=e,o=e[t];return o&&"none"!==o&&r>0&&Number.isFinite(a)&&a>0?a:0}a.d(t,{},{u:getLineCapSize})},"./src/helpers/transformPoints/transformPoints.ts"(e,t,a){function transformPoint({x:e,y:t},a){let{xScale:r,yScale:o,contentLeft:s,contentTop:i,invertYAxis:n,contentHeight:d}=a,l=t;return o?l=o(t):n&&(l=d-t),{x:s+(r?r(e):e),y:i+l}}function transformPoints(e,t){return e.map(e=>transformPoint(e,t))}function getSeriesDomains(e){let t=1/0,a=-1/0,r=1/0,o=-1/0,s=!1;for(let i of e)for(let e of i)s=!0,t=Math.min(t,e.x),a=Math.max(a,e.x),r=Math.min(r,e.y),o=Math.max(o,e.y);return s?{xDomain:[t,a],yDomain:[r,o]}:{xDomain:[0,1],yDomain:[0,1]}}a.d(t,{},{_:transformPoints,b:getSeriesDomains,v:transformPoint})},"./src/plots/LinePlot/index.ts"(e,t,a){a.d(t,{A:()=>LinePlot_LinePlot,M:()=>resolveLineStyle});var r=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");function resolveLineStyle(e,t){return{strokeColor:e?.strokeColor??t?.strokeColor??"black",strokeWidth:e?.strokeWidth??t?.strokeWidth??2,strokeOpacity:e?.strokeOpacity??t?.strokeOpacity,opacity:e?.opacity??t?.opacity,curveType:e?.curveType??t?.curveType??"linear",startCap:e?.startCap??t?.startCap,endCap:e?.endCap??t?.endCap,capSize:e?.capSize??t?.capSize,className:e?.className??t?.className}}var o=a("./src/shapes/Line/index.ts"),s=a("./src/types/events/events.ts"),i=a("./src/frames/CartesianPlot/index.ts"),n=a("./src/helpers/transformPoints/transformPoints.ts");let calculateLineDomains=e=>n.b(e.map(e=>e.points));var LinePlot_LinePlot=function LinePlot({data:e,config:t,...a}){let d=i.j({...a,data:e,calculateDomains:calculateLineDomains});return(0,r.jsx)(i.A,{...a,children:e.map((e,a)=>(0,r.jsx)(o.A,{points:n._(e.points,d),...resolveLineStyle(e.style,t),...s.h(t,a)},`line-${a}`))})}},"./src/shapes/Line/index.ts"(e,t,a){a.d(t,{A:()=>Line_Line});var r=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=a("./node_modules/.pnpm/d3-shape@3.2.1/node_modules/d3-shape/dist/d3-shape.mjs"),i=a("./src/components/Tooltip/index.ts"),n=a("./src/components/SvgShape/index.ts"),d=a("./src/helpers/getLineCapSize/getLineCapSize.ts");function LineMarker({id:e,cap:t,size:a,color:o,opacity:s}){return(0,r.jsx)("marker",{id:e,viewBox:"0 0 10 10",markerUnits:"userSpaceOnUse",markerWidth:a,markerHeight:a,refX:"circle"===t?5:10,refY:5,orient:"auto-start-reverse",fill:o,fillOpacity:s,stroke:"none",children:"circle"===t?(0,r.jsx)("circle",{cx:5,cy:5,r:5}):(0,r.jsx)("polygon",{points:"0,0 10,5 0,10"})})}let l={linear:s.l,basis:s.q,step:s.G,cardinal:s.y,catmullRom:s.X,monotoneX:s.n,natural:s.E};function pointsToPath(e,t){if(!e.length)return"";let a=t?l[t]:s.l;return s.Z().x(e=>e.x).y(e=>e.y).curve(a)(e)||""}var Line_Line=function Line({id:e,points:t,strokeColor:a="black",strokeWidth:s=1,strokeOpacity:l,opacity:c,className:p,curveType:y="linear",startCap:x="none",endCap:h="none",capSize:m,tooltipContent:g,isTooltipActive:u,tooltipStyle:k={},onClick:f,onContextMenu:v,onDoubleClick:S,onMouseDown:M,onMouseUp:W,onMouseEnter:C,onMouseLeave:L,onMouseMove:T,onMouseOver:w,onMouseOut:j,onFocus:D,onBlur:b}){let[A,P]=(0,o.useState)(null),_=`line-${(0,o.useId)().replace(/:/g,"")}`,Y={startCap:x,endCap:h,capSize:m,strokeWidth:s},X=d.u(Y,"startCap"),O=d.u(Y,"endCap"),I=t.length>1&&X?`${_}-${x}`:void 0,N=t.length>1&&O?`${_}-${h}`:void 0,E={color:a,opacity:l};return(0,r.jsxs)(r.Fragment,{children:[(I||N)&&(0,r.jsxs)("defs",{children:[I&&(0,r.jsx)(LineMarker,{id:I,cap:x,size:X,...E}),N&&N!==I&&(0,r.jsx)(LineMarker,{id:N,cap:h,size:O,...E})]}),(0,r.jsx)(n.A,{as:"path",id:e,ref:P,className:p,d:pointsToPath(t,y),markerStart:I?`url(#${I})`:void 0,markerEnd:N?`url(#${N})`:void 0,fill:"none",stroke:a,strokeWidth:s,strokeOpacity:l,opacity:c,onClick:f,onContextMenu:v,onDoubleClick:S,onMouseDown:M,onMouseUp:W,onMouseEnter:C,onMouseLeave:L,onMouseMove:T,onMouseOver:w,onMouseOut:j,onFocus:D,onBlur:b}),null!=g&&!1!==g&&(0,r.jsx)(i.m,{active:u,anchor:A,tooltipStyle:k,children:g})]})}},"./src/stories/index.ts"(e,t,a){a.d(t,{r:()=>StoryActions,E:()=>s});var r=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");function StoryActions({label:e,items:t,onSelect:a}){return(0,r.jsxs)("fieldset",{children:[(0,r.jsx)("legend",{children:e}),t.map((e,t)=>(0,r.jsx)("button",{type:"button",onClick:e=>a(t,e),children:e},t))]})}let o={control:"radio",options:["none","circle","arrow"]},s={curveType:{control:"select",options:["linear","basis","monotoneX","cardinal","catmullRom","natural","step"]},startCap:{...o,name:"Section cap"},endCap:{...o,name:"Label cap"},capSize:{control:{type:"range",min:0,max:12,step:1}}}}}]);