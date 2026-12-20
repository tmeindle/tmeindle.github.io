"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["d"],{"./src/plots/LinePlot/LinePlot.stories.tsx"(e,t,a){a.r(t),a.d(t,{BasicLinePlot:()=>c,ComparisonWithAndWithoutInversion:()=>k,CurveTypes:()=>y,CustomStyling:()=>w,InteractiveLine:()=>v,LogarithmicScale:()=>M,MultipleLines:()=>p,PowerScale:()=>W,ScaleOverrideWithMinMax:()=>f,SymmetricLogScale:()=>C,TimeSeriesData:()=>S,WithEvents:()=>D,WithInvertedYAxis:()=>g,WithInvertedYAxisNoScale:()=>u,WithMinMaxValues:()=>m,WithNoDomainsInScales:()=>h,WithOpacity:()=>L,WithPadding:()=>T,WithScales:()=>x,__namedExportsOrder:()=>j,default:()=>l});var r=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");a("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js");var o=a("./src/shapes/Line/index.ts"),s=a("./src/types/events/events.ts"),n=a("./src/plots/CartesianPlot/index.ts");let calculateLineDomains=e=>{let t=1/0,a=-1/0,r=1/0,o=-1/0,s=!1;for(let{points:n}of e)for(let e of n)s=!0,t=Math.min(t,e.x),a=Math.max(a,e.x),r=Math.min(r,e.y),o=Math.max(o,e.y);return s?{xDomain:[t,a],yDomain:[r,o]}:{xDomain:[0,1],yDomain:[0,1]}};var LinePlot_LinePlot=({data:e,config:t,...a})=>(0,r.jsx)(n.A,{...a,data:e,calculateDomains:calculateLineDomains,renderContent:a=>((e,t,a)=>{let{contentTop:n,contentLeft:i,xScale:d,yScale:l,invertYAxis:c,contentHeight:p}=e;return t.map((e,t)=>{let y=e.points.map(e=>({x:i+(d?d(e.x):e.x),y:n+(l?l(e.y):c?p-e.y:e.y)}));return(0,r.jsx)(o.A,{points:y,strokeColor:e.style?.strokeColor??a?.strokeColor??"black",strokeWidth:e.style?.strokeWidth??a?.strokeWidth??2,strokeOpacity:e.style?.strokeOpacity??a?.strokeOpacity,opacity:e.style?.opacity??a?.opacity,curveType:e.style?.curveType??a?.curveType??"linear",className:e.style?.className??a?.className,...s.h(a,t)},`line-${t}`)})})(a,e,t)}),i=a("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs");let Template=e=>(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(LinePlot_LinePlot,{...e})});var d=a("./src/stories/index.ts");function InteractiveTemplate(e){let t=e.data.map((e,t)=>`Select line ${t+1}`);return(0,r.jsxs)("figure",{children:[(0,r.jsxs)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,role:"img","aria-label":`Line plot with ${e.data.length} series of X and Y samples`,children:[(0,r.jsx)("desc",{children:"Each line connects its samples in order. Read each series below or select it with its button."}),(0,r.jsx)(LinePlot_LinePlot,{...e})]}),e.config?.onClick&&(0,r.jsx)(d.r,{label:"Line selection",items:t,onSelect:(t,a)=>e.config?.onClick?.({index:t,event:a})}),e.config?.onDoubleClick&&(0,r.jsx)(d.r,{label:"Inspect lines",items:e.data.map((e,t)=>`Inspect line ${t+1}`),onSelect:(t,a)=>e.config?.onDoubleClick?.({index:t,event:a})}),e.config?.onContextMenu&&(0,r.jsx)(d.r,{label:"Line menus",items:e.data.map((e,t)=>`Open line ${t+1} menu`),onSelect:(t,a)=>e.config?.onContextMenu?.({index:t,event:a})}),(0,r.jsx)("figcaption",{children:e.data.map((e,t)=>(0,r.jsxs)("details",{children:[(0,r.jsxs)("summary",{children:["Line ",t+1,": ",e.points.length," sample values"]}),(0,r.jsxs)("table",{children:[(0,r.jsx)("thead",{children:(0,r.jsxs)("tr",{children:[(0,r.jsx)("th",{scope:"col",children:"X"}),(0,r.jsx)("th",{scope:"col",children:"Y"})]})}),(0,r.jsx)("tbody",{children:e.points.map((e,t)=>(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{children:e.x}),(0,r.jsx)("td",{children:e.y})]},t))})]})]},t))})]})}let generateSineWaveData=(e=50,t=40,a=.1)=>{let r=[];for(let o=0;o<e;o++)r.push({x:10*o,y:100+t*Math.sin(a*o)});return[{points:r,style:{strokeColor:"#0066ff",strokeWidth:2}}]};var l={title:"Plots/LinePlot",component:LinePlot_LinePlot,parameters:{layout:"centered"},tags:["autodocs"]};let c={render:Template,args:{width:500,height:300,padding:20,data:[{points:[{x:20,y:20},{x:100,y:60},{x:180,y:40},{x:240,y:120},{x:300,y:80},{x:400,y:160},{x:480,y:100}],style:{strokeColor:"#3a86ff",strokeWidth:3}}]}},p={render:Template,args:{width:500,height:300,padding:20,data:[{points:[{x:20,y:20},{x:100,y:60},{x:180,y:40},{x:240,y:120},{x:300,y:80},{x:400,y:160},{x:480,y:100}],style:{strokeColor:"#3a86ff",strokeWidth:3}},{points:[{x:20,y:100},{x:100,y:140},{x:180,y:80},{x:240,y:180},{x:300,y:120},{x:400,y:200},{x:480,y:160}],style:{strokeColor:"#ff006e",strokeWidth:3,strokeOpacity:.8}}]}},y={render:Template,args:{width:500,height:300,padding:20,data:[{points:[{x:20,y:40},{x:100,y:80},{x:180,y:40},{x:240,y:120},{x:300,y:80},{x:400,y:160},{x:480,y:100}],style:{strokeColor:"#3a86ff",strokeWidth:3,curveType:"linear"}},{points:[{x:20,y:60},{x:100,y:100},{x:180,y:60},{x:240,y:140},{x:300,y:100},{x:400,y:180},{x:480,y:120}],style:{strokeColor:"#ff006e",strokeWidth:3,curveType:"basis"}},{points:[{x:20,y:80},{x:100,y:120},{x:180,y:80},{x:240,y:160},{x:300,y:120},{x:400,y:200},{x:480,y:140}],style:{strokeColor:"#fb5607",strokeWidth:3,curveType:"step"}},{points:[{x:20,y:100},{x:100,y:140},{x:180,y:100},{x:240,y:180},{x:300,y:140},{x:400,y:220},{x:480,y:160}],style:{strokeColor:"#80b918",strokeWidth:3,curveType:"monotoneX"}}]}},x={render:Template,args:{width:500,height:300,padding:30,data:generateSineWaveData(),xScale:i.m().domain([0,500]),yScale:i.m().domain([0,200]),config:{strokeColor:"#0066ff",strokeWidth:2,curveType:"monotoneX"}}},h={render:Template,args:{width:500,height:300,padding:30,data:generateSineWaveData(),xScale:i.m(),yScale:i.m(),config:{strokeColor:"#0066ff",strokeWidth:2,curveType:"monotoneX"}}},m={render:Template,args:{width:500,height:300,padding:30,data:generateSineWaveData(),xMin:0,xMax:500,yMin:0,yMax:200,config:{strokeColor:"#ff006e",strokeWidth:2,curveType:"monotoneX"}}},g={render:Template,args:{width:500,height:300,padding:30,data:generateSineWaveData(),xMin:0,xMax:500,yMin:0,yMax:200,invertYAxis:!0,config:{strokeColor:"#fb5607",strokeWidth:2,curveType:"monotoneX"}}},u={render:Template,args:{width:500,height:300,padding:30,data:[{points:[{x:50,y:50},{x:150,y:100},{x:250,y:50},{x:350,y:150},{x:450,y:100}],style:{strokeColor:"#3a86ff",strokeWidth:3}}],invertYAxis:!0}},k={render:e=>(0,r.jsxs)("div",{children:[(0,r.jsx)("h3",{children:"Scaled Y values increase bottom to top (invertYAxis=false)"}),(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(LinePlot_LinePlot,{...e,invertYAxis:!1})}),(0,r.jsx)("h3",{children:"Scaled Y values increase top to bottom (invertYAxis=true)"}),(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(LinePlot_LinePlot,{...e,invertYAxis:!0})})]}),args:{width:500,height:300,padding:30,data:generateSineWaveData(),xMin:0,xMax:500,yMin:0,yMax:200,config:{strokeColor:"#80b918",strokeWidth:2,curveType:"monotoneX"}}},f={render:Template,args:{width:500,height:300,padding:30,data:generateSineWaveData(),xScale:i.m().domain([0,800]),yScale:i.m().domain([0,300]),xMin:0,xMax:500,yMin:0,yMax:200,config:{strokeColor:"#ff006e",strokeWidth:2}}},v={render:InteractiveTemplate,args:{width:500,height:300,padding:30,data:generateSineWaveData(),xMin:0,xMax:500,yMin:0,yMax:200,config:{strokeColor:"#3a86ff",strokeWidth:2,curveType:"monotoneX",className:"transitionStroke-wYy1iKackb",onMouseEnter:({event:e})=>{let t=e.target;t.style.strokeWidth="5",t.style.stroke="#ff006e"},onMouseLeave:({event:e})=>{let t=e.target;t.style.strokeWidth="",t.style.stroke=""},onClick:({index:e})=>{alert(`Line ${e+1} clicked!`)}}}},S={render:Template,args:{width:500,height:300,padding:30,data:[{points:Array.from({length:12},(e,t)=>({x:new Date(2023,t,1).getTime(),y:50+100*Math.random()})),style:{strokeColor:"#3a86ff",strokeWidth:2,curveType:"monotoneX"}}],xScale:i.w().domain([new Date(2023,0,1),new Date(2023,11,1)]),yScale:i.m().domain([0,200])}},M={render:Template,args:{width:500,height:300,padding:30,data:[{points:[{x:1,y:10},{x:10,y:100},{x:100,y:200},{x:1e3,y:1e3},{x:1e4,y:5e3}],style:{strokeColor:"#3a86ff",strokeWidth:2}}],xScale:i.Z().domain([1,1e4]),yScale:i.Z().domain([10,1e4])}},W={render:Template,args:{width:500,height:300,padding:30,data:[{points:Array.from({length:20},(e,t)=>({x:25*t,y:2*Math.pow(t,2)})),style:{strokeColor:"#ff006e",strokeWidth:2}}],xScale:i.m(),yScale:i.R().exponent(2)}},C={render:Template,args:{width:500,height:300,padding:30,data:[{points:Array.from({length:21},(e,t)=>({x:25*t-250,y:Math.pow(t-10,3)})),style:{strokeColor:"#fb5607",strokeWidth:2}}],xScale:i.m(),yScale:i.J()}},w={render:Template,args:{width:500,height:300,padding:30,data:[{points:generateSineWaveData(25,40,.2)[0].points,style:{strokeColor:"#3a86ff",strokeWidth:3,className:"dashed-rsYt5_7syc"}},{points:generateSineWaveData(25,40,.2)[0].points.map(e=>({x:e.x,y:e.y+50})),style:{strokeColor:"#ff006e",strokeWidth:3,className:"dropShadow-u3Qlb23JSd"}}],xMin:0,xMax:250,yMin:0,yMax:200}},T={render:Template,args:{width:500,height:300,padding:[40,20,30,50],data:generateSineWaveData(),xMin:0,xMax:500,yMin:0,yMax:200,config:{strokeColor:"#3a86ff",strokeWidth:2}}},L={render:Template,args:{width:500,height:300,padding:30,data:[{points:generateSineWaveData(25,40,.2)[0].points,style:{strokeColor:"#3a86ff",strokeWidth:5,strokeOpacity:.3,opacity:.7}},{points:generateSineWaveData(25,40,.2)[0].points.map(e=>({x:e.x,y:e.y+50})),style:{strokeColor:"#ff006e",strokeWidth:5,strokeOpacity:.8}}],xMin:0,xMax:250,yMin:0,yMax:200}},D={render:InteractiveTemplate,args:{width:500,height:300,padding:30,data:[{points:[{x:20,y:40},{x:100,y:80},{x:180,y:40},{x:240,y:120},{x:300,y:80},{x:400,y:160},{x:480,y:100}],style:{strokeColor:"#3a86ff",strokeWidth:3,curveType:"linear"}}],config:{onClick:({index:e})=>alert(`Clicked line ${e}`),onMouseEnter:({event:e})=>e.target.style.stroke="#ff006e",onMouseLeave:({event:e})=>e.target.style.stroke="",onMouseDown:({event:e})=>e.target.style.strokeWidth="6",onMouseUp:({event:e})=>e.target.style.strokeWidth="3",onDoubleClick:()=>alert("Double clicked!"),onContextMenu:()=>alert("Context menu opened!"),onFocus:({event:e})=>e.target.style.stroke="#80b918",onBlur:({event:e})=>e.target.style.stroke=""}}},j=["BasicLinePlot","MultipleLines","CurveTypes","WithScales","WithNoDomainsInScales","WithMinMaxValues","WithInvertedYAxis","WithInvertedYAxisNoScale","ComparisonWithAndWithoutInversion","ScaleOverrideWithMinMax","InteractiveLine","TimeSeriesData","LogarithmicScale","PowerScale","SymmetricLogScale","CustomStyling","WithPadding","WithOpacity","WithEvents"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
          strokeColor: "#3a86ff",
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
          strokeColor: "#3a86ff",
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
          strokeColor: "#ff006e",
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
          strokeColor: "#3a86ff",
          strokeWidth: 3,
          curveType: "linear",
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
          strokeColor: "#ff006e",
          strokeWidth: 3,
          curveType: "basis",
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
          strokeColor: "#fb5607",
          strokeWidth: 3,
          curveType: "step",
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
          strokeColor: "#80b918",
          strokeWidth: 3,
          curveType: "monotoneX",
        },
      },
    ],
  },
}`,...y.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 30,
    data: generateSineWaveData(),
    xScale: scaleLinear().domain([0, 500]),
    yScale: scaleLinear().domain([0, 200]),
    config: {
      strokeColor: "#0066ff",
      strokeWidth: 2,
      curveType: "monotoneX",
    },
  },
}`,...x.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 30,
    data: generateSineWaveData(),
    xScale: scaleLinear(), // No domain provided, component will calculate it
    yScale: scaleLinear(), // No domain provided, component will calculate it
    config: {
      strokeColor: "#0066ff",
      strokeWidth: 2,
      curveType: "monotoneX",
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
    config: {
      strokeColor: "#ff006e",
      strokeWidth: 2,
      curveType: "monotoneX",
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
      strokeColor: "#fb5607",
      strokeWidth: 2,
      curveType: "monotoneX",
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
          strokeColor: "#3a86ff",
          strokeWidth: 3,
        },
      },
    ],
    invertYAxis: true,
  },
}`,...u.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div>
      <h3>Scaled Y values increase bottom to top (invertYAxis=false)</h3>
      <svg width={(args.width ?? 500) + 20} height={(args.height ?? 300) + 20}>
        <LinePlot {...args} invertYAxis={false} />
      </svg>
      
      <h3>Scaled Y values increase top to bottom (invertYAxis=true)</h3>
      <svg width={(args.width ?? 500) + 20} height={(args.height ?? 300) + 20}>
        <LinePlot {...args} invertYAxis={true} />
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
      strokeColor: "#80b918",
      strokeWidth: 2,
      curveType: "monotoneX",
    },
  },
}`,...k.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
      strokeColor: "#ff006e",
      strokeWidth: 2,
    },
  },
}`,...f.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
      strokeColor: "#3a86ff",
      strokeWidth: 2,
      curveType: "monotoneX",
      className: styles.transitionStroke,
      onMouseEnter: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.strokeWidth = "5";
        target.style.stroke = "#ff006e";
      },
      onMouseLeave: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.strokeWidth = "";
        target.style.stroke = "";
      },
      onClick: ({ index }) => {
        alert(\`Line $\{index + 1} clicked!\`);
      },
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
          strokeColor: "#3a86ff",
          strokeWidth: 2,
          curveType: "monotoneX",
        },
      },
    ],
    xScale: scaleTime()
      .domain([new Date(2023, 0, 1), new Date(2023, 11, 1)]),
    yScale: scaleLinear().domain([0, 200]),
  },
}`,...S.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
          strokeColor: "#3a86ff",
          strokeWidth: 2,
        },
      },
    ],
    xScale: scaleLog().domain([1, 10000]),
    yScale: scaleLog().domain([10, 10000]),
  },
}`,...M.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 30,
    data: [
      {
        points: Array.from({ length: 20 }, (_, i) => ({
          x: i * 25,
          y: Math.pow(i, 2) * 2,
        })),
        style: {
          strokeColor: "#ff006e",
          strokeWidth: 2,
        },
      },
    ],
    xScale: scaleLinear(),
    yScale: scalePow().exponent(2),
  },
}`,...W.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 30,
    data: [
      {
        points: Array.from({ length: 21 }, (_, i) => ({
          x: i * 25 - 250,
          y: Math.pow(i - 10, 3),
        })),
        style: {
          strokeColor: "#fb5607",
          strokeWidth: 2,
        },
      },
    ],
    xScale: scaleLinear(),
    yScale: scaleSymlog(),
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 30,
    data: [
      {
        points: generateSineWaveData(25, 40, 0.2)[0].points,
        style: {
          strokeColor: "#3a86ff",
          strokeWidth: 3,
          className: styles.dashed,
        },
      },
      {
        points: generateSineWaveData(25, 40, 0.2)[0].points.map(pt => ({ 
          x: pt.x, 
          y: pt.y + 50 
        })),
        style: {
          strokeColor: "#ff006e",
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
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
      strokeColor: "#3a86ff",
      strokeWidth: 2,
    },
  },
}`,...T.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 30,
    data: [
      {
        points: generateSineWaveData(25, 40, 0.2)[0].points,
        style: {
          strokeColor: "#3a86ff",
          strokeWidth: 5,
          strokeOpacity: 0.3,
          opacity: 0.7,
        },
      },
      {
        points: generateSineWaveData(25, 40, 0.2)[0].points.map(pt => ({ 
          x: pt.x, 
          y: pt.y + 50 
        })),
        style: {
          strokeColor: "#ff006e",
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
}`,...L.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
          strokeColor: "#3a86ff",
          strokeWidth: 3,
          curveType: "linear",
        },
      },
    ],
    config: {
      onClick: ({ index }) => alert(\`Clicked line $\{index}\`),
      onMouseEnter: ({ event }) => (event.target as SVGPathElement).style.stroke = "#ff006e",
      onMouseLeave: ({ event }) => (event.target as SVGPathElement).style.stroke = "",
      onMouseDown: ({ event }) => (event.target as SVGPathElement).style.strokeWidth = "6",
      onMouseUp: ({ event }) => (event.target as SVGPathElement).style.strokeWidth = "3",
      onDoubleClick: () => alert("Double clicked!"),
      onContextMenu: () => alert("Context menu opened!"),
      onFocus: ({ event }) => (event.target as SVGPathElement).style.stroke = "#80b918",
      onBlur: ({ event }) => (event.target as SVGPathElement).style.stroke = "",
    }
  },
}`,...D.parameters?.docs?.source}}}},"./src/plots/CartesianPlot/index.ts"(e,t,a){a.d(t,{A:()=>CartesianPlot_CartesianPlot});var r=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=a("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs");function generateScale({userScale:e,min:t,max:a,dataExtent:r,range:o,invert:n=!1}){if(e){let s=e.copy(),i=e.domain();if((0===i.length||2===i.length&&0===i[0]&&1===i[1])&&(s=s.domain(r)),void 0!==t||void 0!==a){let e=s.domain(),r=[void 0!==t?t:e[0],void 0!==a?a:e[e.length-1]];s=s.domain(r)}let d=n?[o[1],o[0]]:o,l=s.domain();if(l.length>2){let e=s.copy();return e.domain([l[0],l[l.length-1]]),e.range(d),s.range(l.map(t=>e(t)))}return s.range(d)}if(void 0!==t||void 0!==a){let e=void 0!==t?t:r[0],i=void 0!==a?a:r[1],d=n?[o[1],o[0]]:o;return s.m().domain([e,i]).range(d)}return null}function generateScales(e,t,a,r,o,s,n=[0,1],i=[0,1],d=100,l=100,c=!1){return{xScale:generateScale({userScale:e,min:a,max:r,dataExtent:n,range:[0,d]}),yScale:generateScale({userScale:t,min:o,max:s,dataExtent:i,range:[0,l],invert:!c})}}var n=a("./src/plots/Plot/index.ts");function CartesianContent({bounds:e,xScale:t,yScale:a,xMin:r,xMax:s,yMin:n,yMax:i,invertYAxis:d=!1,data:l,calculateDomains:c,renderContent:p}){let{contentWidth:y,contentHeight:x}=e,h=(0,o.useMemo)(()=>{let{xDomain:e,yDomain:o}=c(l);return generateScales(t,a,r,s,n,i,e,o,y,x,d)},[c,l,t,a,r,s,n,i,y,x,d]);return p({...e,...h,invertYAxis:d})}var CartesianPlot_CartesianPlot=function CartesianPlot({data:e,calculateDomains:t,renderContent:a,xScale:o,yScale:s,xMin:i,xMax:d,yMin:l,yMax:c,invertYAxis:p,...y}){return(0,r.jsx)(n.A,{...y,renderContent:n=>(0,r.jsx)(CartesianContent,{bounds:n,data:e,calculateDomains:t,renderContent:a,xScale:o,yScale:s,xMin:i,xMax:d,yMin:l,yMax:c,invertYAxis:p})})}},"./src/shapes/Line/index.ts"(e,t,a){a.d(t,{A:()=>Line_Line});var r=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=a("./node_modules/.pnpm/d3-shape@3.2.1/node_modules/d3-shape/dist/d3-shape.mjs"),n=a("./src/components/Tooltip/index.ts"),i=a("./src/components/SvgShape/index.ts");let d={linear:s.l,basis:s.q,step:s.G,cardinal:s.y,catmullRom:s.X,monotoneX:s.n,natural:s.E};function pointsToPath(e,t){if(!e.length)return"";let a=t?d[t]:s.l;return s.Z().x(e=>e.x).y(e=>e.y).curve(a)(e)||""}var Line_Line=({id:e,points:t,strokeColor:a="black",strokeWidth:s=1,strokeOpacity:d,opacity:l,css:c,className:p,curveType:y="linear",tooltipContent:x,isTooltipActive:h,tooltipStyle:m={},onClick:g,onContextMenu:u,onDoubleClick:k,onMouseDown:f,onMouseUp:v,onMouseEnter:S,onMouseLeave:M,onMouseMove:W,onMouseOver:C,onMouseOut:w,onFocus:T,onBlur:L})=>{let[D,j]=(0,o.useState)(null);return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(i.A,{as:"path",id:e,ref:j,className:p,d:pointsToPath(t,y),fill:"none",stroke:a,strokeWidth:s,strokeOpacity:d,opacity:l,onClick:g,onContextMenu:u,onDoubleClick:k,onMouseDown:f,onMouseUp:v,onMouseEnter:S,onMouseLeave:M,onMouseMove:W,onMouseOver:C,onMouseOut:w,onFocus:T,onBlur:L}),null!=x&&!1!==x&&(0,r.jsx)(n.m,{active:h,anchor:D,tooltipStyle:m,children:x})]})}},"./src/stories/index.ts"(e,t,a){a.d(t,{r:()=>StoryActions});var r=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");function StoryActions({label:e,items:t,onSelect:a}){return(0,r.jsxs)("fieldset",{children:[(0,r.jsx)("legend",{children:e}),t.map((e,t)=>(0,r.jsx)("button",{type:"button",onClick:e=>a(t,e),children:e},t))]})}}}]);