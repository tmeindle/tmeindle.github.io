"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["f"],{"./src/plots/BarGraph/BarGraph.stories.tsx"(e,t,r){r.r(t),r.d(t,{BarGraphWithBorderRadius:()=>b,CustomDomainBarGraph:()=>W,HorizontalBarGraphWithCustomWidths:()=>C,InteractiveBarGraph:()=>S,MonthlySalesByCategory:()=>x,NegativeValuesBarGraph:()=>B,NegativeValuesHorizontalBarGraph:()=>v,SimpleHorizontalBarGraph:()=>u,SimpleVerticalBarGraph:()=>p,VerticalBarGraphWithCustomWidths:()=>g,VerticalBarGraphWithDescendingYDomain:()=>k,VerticalBarGraphWithSpacedIntervals:()=>w,WithLabelLayer:()=>L,__namedExportsOrder:()=>j,default:()=>m});var a=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),l=r("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs"),o=r("storybook/actions"),i=r("./src/plots/BarGraph/index.ts"),s=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),n=r("./src/stories/index.ts");function Template(e){let{data:t,config:r,width:l,height:o}=e;return(0,a.jsxs)("div",{children:[(0,a.jsx)("svg",{role:"img","aria-label":`Bar chart comparing ${t.length} values`,width:(l??500)+20,height:(o??300)+20,children:(0,a.jsx)(i.A,{...e})}),r?.onClick&&(0,a.jsx)(n.r,{label:"Select a bar",items:i.E(e).map(({value:e,index:t})=>`Bar ${t+1}: ${e}`),onSelect:(e,t)=>r.onClick?.({index:e,event:t})})]})}var d=r("./src/shapes/Label/index.ts");function LabeledBarGraph(e){let{data:t,width:r,height:l,vertical:o}=e,s=i.y(e);return(0,a.jsxs)("figure",{children:[(0,a.jsxs)("svg",{width:r,height:l,role:"img","aria-label":"Net change by quarter",children:[(0,a.jsx)(i.A,{...e}),(0,a.jsx)("g",{pointerEvents:"none","aria-hidden":"true",children:s.map(({index:e,labelProps:t,datum:r})=>(0,a.jsx)(d.A,{...t,text:String(!1===o?r.x:r.y),fillColor:"#fff",fontSize:13,ellipsis:!0},e))})]}),(0,a.jsxs)("figcaption",{children:["Net change by quarter —"," ",t.map((e,t)=>`Q${t+1} (${!1===o?e.x:e.y})`).join(", ")]})]})}var f=r("./src/frames/CartesianPlot/index.ts");let c=["Jan","Feb","Mar"],y=l.W().domain(c),h=[{month:"Mar",value:55},{month:"Jan",value:40}];function SalesLabels(e){let{vertical:t}=e,r=i.y(e);return(0,a.jsx)("g",{className:"sales-labels","aria-hidden":"true",pointerEvents:"none",children:r.map(({datum:e,index:r,labelProps:l})=>(0,a.jsx)(d.A,{...l,text:String(!1===t?e.x:e.y),fillColor:"white",fontSize:14},r))})}function MonthlySales({width:e=420,vertical:t=!0}){let[r,l]=(0,s.useState)(),o=t?{data:h.map(({month:e,value:t})=>({x:e,y:t}))}:{vertical:!1,data:h.map(({month:e,value:t})=>({x:t,y:e}))};return(0,a.jsxs)("figure",{style:{margin:0,fontFamily:"Arial, sans-serif"},children:[(0,a.jsx)("figcaption",{children:"Monthly sales in units"}),(0,a.jsx)("div",{role:"img","aria-label":"Monthly sales in units from January through March",children:(0,a.jsxs)(f.h,{...t?{xScale:y,yMin:0,yMax:60}:{yScale:y,xMin:0,xMax:60},width:e,height:300,padding:[14,12,8,16],invertYAxis:!t,axes:[{position:t?"bottom":"left",tickLabelSpace:t?24:44}],children:[(0,a.jsx)(i.A,{...o,className:"sales-bars",config:{defaultBarWidth:60,fillColor:"#185b83",strokeWidth:0,onClick:({index:e})=>l(h[e].month)}}),(0,a.jsx)(SalesLabels,{...o,config:{defaultBarWidth:60}})]})}),(0,a.jsxs)("table",{style:{width:e,textAlign:"center"},children:[(0,a.jsx)("thead",{children:(0,a.jsx)("tr",{children:c.map(e=>(0,a.jsx)("th",{scope:"col",children:e},e))})}),(0,a.jsx)("tbody",{children:(0,a.jsx)("tr",{children:c.map(e=>{let t=h.find(t=>t.month===e);return(0,a.jsx)("td",{children:t?(0,a.jsx)("button",{type:"button","aria-pressed":r===e,onClick:()=>l(e),children:t.value}):"No data"},e)})})})]}),(0,a.jsx)("output",{children:r&&`Selected ${r}`})]})}var m={title:"Plots/BarGraph",component:i.A,parameters:{layout:"centered"},tags:["autodocs"]};let x={render:({width:e,vertical:t})=>(0,a.jsx)(MonthlySales,{width:e,vertical:t}),args:{width:420,vertical:!0,data:[]}},p={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x:0,y:120,style:{fillColor:"#3a86ff"}},{x:1,y:85,style:{fillColor:"#ff006e"}},{x:2,y:150,style:{fillColor:"#fb5607"}},{x:3,y:65,style:{fillColor:"#80b918"}},{x:4,y:110,style:{fillColor:"#8338ec"}},{x:5,y:95,style:{fillColor:"#ffbe0b"}}],xScale:l.m().domain([-.5,5.5]),yScale:l.m().domain([0,200]),config:{strokeColor:"#333",strokeWidth:1,defaultBarWidth:.8},vertical:!0}},u={render:Template,args:{width:500,height:300,padding:[20,20,20,100],data:[{x:120,y:0,style:{fillColor:"#3a86ff"}},{x:85,y:1,style:{fillColor:"#ff006e"}},{x:150,y:2,style:{fillColor:"#fb5607"}},{x:65,y:3,style:{fillColor:"#80b918"}},{x:110,y:4,style:{fillColor:"#8338ec"}}],xScale:l.m().domain([0,200]),yScale:l.m().domain([-.5,4.5]),config:{strokeColor:"#333",strokeWidth:1,defaultBarWidth:.8},vertical:!1}},g={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x:1,y:120,barWidth:.5,style:{fillColor:"#3a86ff"}},{x:2,y:85,barWidth:.7,style:{fillColor:"#ff006e"}},{x:3,y:150,barWidth:.9,style:{fillColor:"#fb5607"}},{x:4,y:65,barWidth:.5,style:{fillColor:"#80b918"}},{x:5,y:110,barWidth:.7,style:{fillColor:"#8338ec"}},{x:6,y:95,barWidth:.9,style:{fillColor:"#ffbe0b"}}],xScale:l.m().domain([-.5,6.5]),yScale:l.m().domain([0,200]),config:{strokeColor:"#333",strokeWidth:1},vertical:!0}},C={render:Template,args:{width:500,height:300,padding:[20,20,20,40],data:[{x:120,y:1,barWidth:.4,style:{fillColor:"#3a86ff"}},{x:85,y:2,barWidth:.6,style:{fillColor:"#ff006e"}},{x:150,y:3,barWidth:.8,style:{fillColor:"#fb5607"}},{x:65,y:4,barWidth:.4,style:{fillColor:"#80b918"}},{x:110,y:5,barWidth:.6,style:{fillColor:"#8338ec"}}],xScale:l.m().domain([0,200]),yScale:l.m().domain([-.5,5.5]),config:{strokeColor:"#333",strokeWidth:1},vertical:!1}},b={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x:0,y:120,style:{fillColor:"#3a86ff"}},{x:1,y:85,style:{fillColor:"#ff006e"}},{x:2,y:150,style:{fillColor:"#fb5607"}},{x:3,y:65,style:{fillColor:"#80b918"}},{x:4,y:110,style:{fillColor:"#8338ec"}},{x:5,y:95,style:{fillColor:"#ffbe0b"}}],xScale:l.m().domain([-.5,5.5]),yScale:l.m().domain([0,200]),config:{strokeColor:"#333",strokeWidth:1,borderRadius:[5,5,0,0],defaultBarWidth:.8},vertical:!0}},S={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x:0,y:120,style:{fillColor:"#3a86ff"}},{x:1,y:85,style:{fillColor:"#ff006e"}},{x:2,y:150,style:{fillColor:"#fb5607"}},{x:3,y:65,style:{fillColor:"#80b918"}},{x:4,y:110,style:{fillColor:"#8338ec"}},{x:5,y:95,style:{fillColor:"#ffbe0b"}}],xScale:l.m().domain([-.5,5.5]),yScale:l.m().domain([0,200]),config:{strokeColor:"#333",strokeWidth:1,borderRadius:5,defaultBarWidth:.8,onMouseEnter:({event:e})=>{let t=e.target;t.style.filter="brightness(1.2)",t.style.transform="scaleY(1.05)",t.style.cursor="pointer"},onMouseLeave:({event:e})=>{let t=e.target;t.style.filter="none",t.style.transform="scaleY(1)"},onClick:(0,o.action)("Bar clicked")},vertical:!0}},B={render:Template,args:{width:500,height:400,padding:[30,20,20,40],data:[{x:0,y:120,style:{fillColor:"#3a86ff"}},{x:1,y:-85,style:{fillColor:"#ff006e"}},{x:2,y:150,style:{fillColor:"#fb5607"}},{x:3,y:-65,style:{fillColor:"#80b918"}},{x:4,y:110,style:{fillColor:"#8338ec"}},{x:5,y:-95,style:{fillColor:"#ffbe0b"}}],xScale:l.m().domain([-.5,5.5]),yScale:l.m().domain([-150,200]),config:{strokeColor:"#333",strokeWidth:1,borderRadius:[5,5,0,0],defaultBarWidth:.8},vertical:!0}},v={render:Template,args:{width:500,height:300,padding:[20,20,20,100],data:[{x:120,y:0,style:{fillColor:"#3a86ff"}},{x:-85,y:1,style:{fillColor:"#ff006e"}},{x:150,y:2,style:{fillColor:"#fb5607"}},{x:-65,y:3,style:{fillColor:"#80b918"}},{x:110,y:4,style:{fillColor:"#8338ec"}}],xScale:l.m().domain([-150,200]),yScale:l.m().domain([-.5,4.5]),config:{strokeColor:"#333",strokeWidth:1,borderRadius:[0,5,5,0],defaultBarWidth:.8},vertical:!1}},W={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x:0,y:120,style:{fillColor:"#3a86ff"}},{x:1,y:85,style:{fillColor:"#ff006e"}},{x:2,y:150,style:{fillColor:"#fb5607"}},{x:3,y:65,style:{fillColor:"#80b918"}},{x:4,y:110,style:{fillColor:"#8338ec"}},{x:5,y:95,style:{fillColor:"#ffbe0b"}}],xScale:l.m().domain([-.5,5.5]),yScale:l.m().domain([50,200]),config:{strokeColor:"#333",strokeWidth:1,borderRadius:5,defaultBarWidth:.8},vertical:!0}},k={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x:0,y:120,style:{fillColor:"#3a86ff"}},{x:1,y:85,style:{fillColor:"#ff006e"}},{x:2,y:150,style:{fillColor:"#fb5607"}}],xScale:l.m().domain([-.5,2.5]),yScale:l.m().domain([200,0]),config:{strokeColor:"#333",strokeWidth:1,defaultBarWidth:.8},vertical:!0}},w={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x:0,y:120,style:{fillColor:"#3a86ff"}},{x:1,y:85,style:{fillColor:"#ff006e"}},{x:2,y:150,style:{fillColor:"#fb5607"}},{x:3,y:65,style:{fillColor:"#80b918"}},{x:4,y:110,style:{fillColor:"#8338ec"}},{x:5,y:95,style:{fillColor:"#ffbe0b"}}],xScale:l.m().domain([0,6]),yScale:l.m().domain([0,200]),config:{strokeColor:"#333",strokeWidth:1,defaultBarWidth:.8},vertical:!0}},L={render:LabeledBarGraph,args:{width:440,height:240,padding:[12,14,10,22],xMin:0,xMax:4,yMin:-10,yMax:20,data:[{x:0,y:12},{x:1,y:-8},{x:2,y:17},{x:3,y:9}],config:{strokeWidth:0,fillColor:"#154d75",defaultBarWidth:.88}}},j=["MonthlySalesByCategory","SimpleVerticalBarGraph","SimpleHorizontalBarGraph","VerticalBarGraphWithCustomWidths","HorizontalBarGraphWithCustomWidths","BarGraphWithBorderRadius","InteractiveBarGraph","NegativeValuesBarGraph","NegativeValuesHorizontalBarGraph","CustomDomainBarGraph","VerticalBarGraphWithDescendingYDomain","VerticalBarGraphWithSpacedIntervals","WithLabelLayer"];x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: ({ width, vertical }) => <MonthlySales width={width} vertical={vertical} />,
  args: { width: 420, vertical: true, data: [] },
}`,...x.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40], // top, right, bottom, left
    data: [
      { x: 0, y: 120, style: { fillColor: '#3a86ff' } },
      { x: 1, y: 85, style: { fillColor: '#ff006e' } },
      { x: 2, y: 150, style: { fillColor: '#fb5607' } },
      { x: 3, y: 65, style: { fillColor: '#80b918' } },
      { x: 4, y: 110, style: { fillColor: '#8338ec' } },
      { x: 5, y: 95, style: { fillColor: '#ffbe0b' } },
    ],
    xScale: scaleLinear().domain([-0.5, 5.5]),
    yScale: scaleLinear().domain([0, 200]),
    config: {
      strokeColor: '#333',
      strokeWidth: 1,
      defaultBarWidth: 0.8,
    },
    vertical: true,
  },
}`,...p.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [20, 20, 20, 100], // top, right, bottom, left
    data: [
      { x: 120, y: 0, style: { fillColor: '#3a86ff' } },
      { x: 85, y: 1, style: { fillColor: '#ff006e' } },
      { x: 150, y: 2, style: { fillColor: '#fb5607' } },
      { x: 65, y: 3, style: { fillColor: '#80b918' } },
      { x: 110, y: 4, style: { fillColor: '#8338ec' } },
    ],
    xScale: scaleLinear().domain([0, 200]),
    yScale: scaleLinear().domain([-0.5, 4.5]),
    config: {
      strokeColor: '#333',
      strokeWidth: 1,
      defaultBarWidth: 0.8,
    },
    vertical: false,
  },
}`,...u.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40], // top, right, bottom, left
    data: [
      { x: 1, y: 120, barWidth: 0.5, style: { fillColor: '#3a86ff' } },
      { x: 2, y: 85, barWidth: 0.7, style: { fillColor: '#ff006e' } },
      { x: 3, y: 150, barWidth: 0.9, style: { fillColor: '#fb5607' } },
      { x: 4, y: 65, barWidth: 0.5, style: { fillColor: '#80b918' } },
      { x: 5, y: 110, barWidth: 0.7, style: { fillColor: '#8338ec' } },
      { x: 6, y: 95, barWidth: 0.9, style: { fillColor: '#ffbe0b' } },
    ],
    xScale: scaleLinear().domain([-0.5, 6.5]),
    yScale: scaleLinear().domain([0, 200]),
    config: {
      strokeColor: '#333',
      strokeWidth: 1,
    },
    vertical: true,
  },
}`,...g.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [20, 20, 20, 40], // top, right, bottom, left
    data: [
      { x: 120, y: 1, barWidth: 0.4, style: { fillColor: '#3a86ff' } },
      { x: 85, y: 2, barWidth: 0.6, style: { fillColor: '#ff006e' } },
      { x: 150, y: 3, barWidth: 0.8, style: { fillColor: '#fb5607' } },
      { x: 65, y: 4, barWidth: 0.4, style: { fillColor: '#80b918' } },
      { x: 110, y: 5, barWidth: 0.6, style: { fillColor: '#8338ec' } },
    ],
    xScale: scaleLinear().domain([0, 200]),
    yScale: scaleLinear().domain([-0.5, 5.5]),
    config: {
      strokeColor: '#333',
      strokeWidth: 1,
    },
    vertical: false,
  },
}`,...C.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40], // top, right, bottom, left
    data: [
      { x: 0, y: 120, style: { fillColor: '#3a86ff' } },
      { x: 1, y: 85, style: { fillColor: '#ff006e' } },
      { x: 2, y: 150, style: { fillColor: '#fb5607' } },
      { x: 3, y: 65, style: { fillColor: '#80b918' } },
      { x: 4, y: 110, style: { fillColor: '#8338ec' } },
      { x: 5, y: 95, style: { fillColor: '#ffbe0b' } },
    ],
    xScale: scaleLinear().domain([-0.5, 5.5]),
    yScale: scaleLinear().domain([0, 200]),
    config: {
      strokeColor: '#333',
      strokeWidth: 1,
      borderRadius: [5, 5, 0, 0],
      defaultBarWidth: 0.8,
    },
    vertical: true,
  },
}`,...b.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40], // top, right, bottom, left
    data: [
      { x: 0, y: 120, style: { fillColor: '#3a86ff' } },
      { x: 1, y: 85, style: { fillColor: '#ff006e' } },
      { x: 2, y: 150, style: { fillColor: '#fb5607' } },
      { x: 3, y: 65, style: { fillColor: '#80b918' } },
      { x: 4, y: 110, style: { fillColor: '#8338ec' } },
      { x: 5, y: 95, style: { fillColor: '#ffbe0b' } },
    ],
    xScale: scaleLinear().domain([-0.5, 5.5]),
    yScale: scaleLinear().domain([0, 200]),
    config: {
      strokeColor: '#333',
      strokeWidth: 1,
      borderRadius: 5,
      defaultBarWidth: 0.8,
      onMouseEnter: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.filter = 'brightness(1.2)';
        target.style.transform = 'scaleY(1.05)';
        target.style.cursor = 'pointer';
      },
      onMouseLeave: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.filter = 'none';
        target.style.transform = 'scaleY(1)';
      },
      onClick: action('Bar clicked'),
    },
    vertical: true,
  },
}`,...S.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 400,
    padding: [30, 20, 20, 40], // top, right, bottom, left
    data: [
      { x: 0, y: 120, style: { fillColor: '#3a86ff' } },
      { x: 1, y: -85, style: { fillColor: '#ff006e' } },
      { x: 2, y: 150, style: { fillColor: '#fb5607' } },
      { x: 3, y: -65, style: { fillColor: '#80b918' } },
      { x: 4, y: 110, style: { fillColor: '#8338ec' } },
      { x: 5, y: -95, style: { fillColor: '#ffbe0b' } },
    ],
    xScale: scaleLinear().domain([-0.5, 5.5]),
    yScale: scaleLinear().domain([-150, 200]),
    config: {
      strokeColor: '#333',
      strokeWidth: 1,
      borderRadius: [5, 5, 0, 0],
      defaultBarWidth: 0.8,
    },
    vertical: true,
  },
}`,...B.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [20, 20, 20, 100], // top, right, bottom, left
    data: [
      { x: 120, y: 0, style: { fillColor: '#3a86ff' } },
      { x: -85, y: 1, style: { fillColor: '#ff006e' } },
      { x: 150, y: 2, style: { fillColor: '#fb5607' } },
      { x: -65, y: 3, style: { fillColor: '#80b918' } },
      { x: 110, y: 4, style: { fillColor: '#8338ec' } },
    ],
    xScale: scaleLinear().domain([-150, 200]), // Ensure domain includes negative values
    yScale: scaleLinear().domain([-0.5, 4.5]),
    config: {
      strokeColor: '#333',
      strokeWidth: 1,
      borderRadius: [0, 5, 5, 0],
      defaultBarWidth: 0.8,
    },
    vertical: false,
  },
}`,...v.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40], // top, right, bottom, left
    data: [
      { x: 0, y: 120, style: { fillColor: '#3a86ff' } },
      { x: 1, y: 85, style: { fillColor: '#ff006e' } },
      { x: 2, y: 150, style: { fillColor: '#fb5607' } },
      { x: 3, y: 65, style: { fillColor: '#80b918' } },
      { x: 4, y: 110, style: { fillColor: '#8338ec' } },
      { x: 5, y: 95, style: { fillColor: '#ffbe0b' } },
    ],
    xScale: scaleLinear().domain([-0.5, 5.5]),
    yScale: scaleLinear().domain([50, 200]), // Domain doesn't start at 0
    config: {
      strokeColor: '#333',
      strokeWidth: 1,
      borderRadius: 5,
      defaultBarWidth: 0.8,
    },
    vertical: true,
  },
}`,...W.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40], // top, right, bottom, left
    data: [
      { x: 0, y: 120, style: { fillColor: '#3a86ff' } },
      { x: 1, y: 85, style: { fillColor: '#ff006e' } },
      { x: 2, y: 150, style: { fillColor: '#fb5607' } },
    ],
    xScale: scaleLinear().domain([-0.5, 2.5]),
    yScale: scaleLinear().domain([200, 0]),
    config: {
      strokeColor: '#333',
      strokeWidth: 1,
      defaultBarWidth: 0.8,
    },
    vertical: true,
  },
}`,...k.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40], // top, right, bottom, left
    data: [
      { x: 0, y: 120, style: { fillColor: '#3a86ff' } },
      { x: 1, y: 85, style: { fillColor: '#ff006e' } },
      { x: 2, y: 150, style: { fillColor: '#fb5607' } },
      { x: 3, y: 65, style: { fillColor: '#80b918' } },
      { x: 4, y: 110, style: { fillColor: '#8338ec' } },
      { x: 5, y: 95, style: { fillColor: '#ffbe0b' } },
    ],
    xScale: scaleLinear().domain([0, 6]),
    yScale: scaleLinear().domain([0, 200]),
    config: {
      strokeColor: '#333',
      strokeWidth: 1,
      defaultBarWidth: 0.8, // Width is expressed in data units
    },
    vertical: true,
  },
}`,...w.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: LabeledBarGraph,
  args: {
    width: 440,
    height: 240,
    padding: [12, 14, 10, 22],
    xMin: 0,
    xMax: 4,
    yMin: -10,
    yMax: 20,
    data: [
      { x: 0, y: 12 },
      { x: 1, y: -8 },
      { x: 2, y: 17 },
      { x: 3, y: 9 },
    ],
    config: { strokeWidth: 0, fillColor: '#154d75', defaultBarWidth: 0.88 },
  },
}`,...L.parameters?.docs?.source}}}},"./src/helpers/getBarBounds/getBarBounds.ts"(e,t,r){function getBarBounds(e,t,r,a,l){let o=Math.min(a,l),i=Math.abs(l-a);return e?{left:t,top:o,width:r,height:i}:{left:o,top:t,width:i,height:r}}r.d(t,{},{h:getBarBounds})},"./src/helpers/getBarStyle/getBarStyle.ts"(e,t,r){var a=r("./src/helpers/propertyUtils/propertyUtils.ts");function getBarStyle(e,t,r,l){let o=e?.borderRadius??t?.borderRadius;return{fillColor:e?.fillColor??t?.fillColor,fillOpacity:e?.fillOpacity??t?.fillOpacity,strokeColor:e?.strokeColor??t?.strokeColor,strokeWidth:e?.strokeWidth??t?.strokeWidth,strokeOpacity:e?.strokeOpacity??t?.strokeOpacity,strokeDasharray:e?.strokeDasharray??t?.strokeDasharray,opacity:e?.opacity??t?.opacity,className:e?.className??t?.className,borderRadius:r<0&&void 0!==o?a.J({borderRadius:a.S(o),invertY:l,invertX:!l}):o}}r.d(t,{},{L:getBarStyle})},"./src/helpers/transformPoints/transformPoints.ts"(e,t,r){var a=r("./src/helpers/scales/scales.ts");function getCategoryCenters(e,{xScale:t,yScale:r}){let l=a.$(t)?a.w(t,e.x,"x"):null,o=a.$(r)?a.w(r,e.y,"y"):null;return void 0===l||void 0===o?void 0:{x:l,y:o}}function transformCoordinate(e,t,r){let{xScale:l,yScale:o,contentLeft:i,contentTop:s,invertYAxis:n,contentHeight:d}=r,f="x"===e?a.w(l,t,e):a.w(o,t,e);if(void 0!==f)return"x"===e?i+f:s+(!o&&n?d-f:f)}function transformPoint(e,t){let r=getCategoryCenters(e,t);if(!r)return;let a=null===r.x?transformCoordinate("x",e.x,t):t.contentLeft+r.x,l=null===r.y?transformCoordinate("y",e.y,t):t.contentTop+r.y;return void 0===a||void 0===l?void 0:{x:a,y:l}}function transformPoints(e,t){return e.map(e=>transformPoint(e,t))}function getSeriesDomains(e,t={x:!0,y:!0},r){let a=1/0,l=-1/0,o=1/0,i=-1/0;for(let s of e)for(let e of s){let s=!r||void 0!==getCategoryCenters(e,r);s&&t.x&&"number"==typeof e.x&&(a=Math.min(a,e.x),l=Math.max(l,e.x)),s&&t.y&&"number"==typeof e.y&&(o=Math.min(o,e.y),i=Math.max(i,e.y))}return{xDomain:1/0===a?[0,1]:[a,l],yDomain:1/0===o?[0,1]:[o,i]}}r.d(t,{},{_:transformPoints,b:getSeriesDomains,r:transformCoordinate,v:transformPoint})},"./src/hooks/useBarIntervals/index.ts"(e,t,r){r.d(t,{Y:()=>getBarIntervalBounds,n:()=>getSlotSpan,L:()=>useBarIntervals});var a=r("./src/frames/CartesianPlot/index.ts"),l=r("./src/helpers/getBarBounds/getBarBounds.ts"),o=r("./src/helpers/scales/scales.ts");function getBarSpan(e,t,r,a){if(o.$(e)&&!o.O(e))throw TypeError(`Bars require a band scale on the ${a} axis instead of a point scale`);if(void 0!==r&&(!Number.isFinite(r)||r<0))throw RangeError("barWidth must be finite and nonnegative");let l=o.a(e,t,a);if(void 0===l)return;if(o.O(e)){let t=e.bandwidth(),a=Math.min(r??t,t);return{start:l+(t-a)/2,width:a}}if("number"!=typeof t)throw TypeError(`The ${a} axis requires a numeric bar position`);let i=o.a(e,t+(r??1),a);return{start:Math.min(l,i),width:Math.abs(i-l)}}function getSlotSpan(e,t,{index:r,count:a,gap:l}){let o=a>1?Math.min(l,t/(a-1)):0,i=Math.max(0,(t-(a-1)*o)/a);return{start:e+r*(i+o),width:i}}function extent(e,t,r){if(!e.length)return[0,1];let a=1/0,l=-1/0;for(let o of e){let e=t?getBarSpan(null,o.category,o.barWidth,r):void 0,i=e?e.start:o.start,s=e?e.start+e.width:o.end;a=Math.min(a,i,s),l=Math.max(l,i,s)}return[a,l]}function useBarIntervals(e,t){let r,i,s=!1!==e.vertical,n=s?"x":"y",d=s?"y":"x",f=s?e.xScale:e.yScale,{xScale:c,yScale:y,contentHeight:h,contentLeft:m,contentTop:x,invertYAxis:p}=a.j({...e,data:t,categorical:n,calculateDomains:(e,t)=>{let r=o.O(f)?e.filter(e=>void 0!==o.a(f,e.category,n)):e;return{xDomain:t.x?extent(r,s,"x"):void 0,yDomain:t.y?extent(r,!s,"y"):void 0}}}),u=s?c:y,g=s?y:c;if(o.$(g))throw TypeError("Bars require a numeric value axis");if(o.$(u)&&!o.O(u))throw TypeError(`Bars require a band scale on the ${n} axis instead of a point scale`);let C=!y&&p,project=e=>{let t=o.a(g,e,d);return s&&C?h-t:t},b=o.O(u)&&0===u.bandwidth(),S=[];for(let e of t)if(r&&e.category===r.category&&e.barWidth===r.barWidth||(i=getBarSpan(u,e.category,e.barWidth,n),r=e),i&&!b){let t=e.slot?getSlotSpan(i.start,i.width,e.slot):i,r=!s&&C?h-t.start-t.width:t.start,a=project(e.start),o=project(e.end),n=l.h(s,r,t.width,a,o);S.push({...e,...n,left:n.left+m,top:n.top+x,endPosition:o+(s?x:m)})}return S}function getBarIntervalBounds(e,t){let r=!1!==e.vertical,a=r?e.xScale:e.yScale;return t.map(e=>{if(o.$(a))return e;let t=getBarSpan(null,e.category,e.barWidth,r?"x":"y");return{...e,...l.h(r,t.start,t.width,e.start,e.end)}})}},"./src/plots/BarGraph/index.ts"(e,t,r){r.d(t,{A:()=>BarGraph,E:()=>getBarLayout,y:()=>useBarLabels});var a=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),l=r("./src/plots/RectPlot/index.ts"),o=r("./src/hooks/useBarIntervals/index.ts");function getBarIntervals(e){let t=!1!==e.vertical;return e.data.map((r,a)=>{let l=t?r.x:r.y,o=t?r.y:r.x;if("number"!=typeof o||!Number.isFinite(o))throw RangeError(`BarGraph requires a finite ${t?"y":"x"} value, received ${o}`);let i=r.barWidth??e.config?.defaultBarWidth;return{datum:r,index:a,category:l,barWidth:i,value:o,start:0,end:o}})}function getBarLayout(e){return o.Y(e,getBarIntervals(e))}var i=r("./src/helpers/getBarStyle/getBarStyle.ts");let s={strokeColor:"black",strokeWidth:1,fillColor:"#3a86ff"};function BarGraph(e){let{config:t,vertical:r=!0}=e,n=o.L(e,getBarIntervals(e)).map(e=>({...e,style:i.L(e.datum.style,t,e.value,r)}));return(0,a.jsx)(l._,{...e,data:n,config:{...s,...t}})}var n=r("./src/helpers/getRectLabel/getRectLabel.ts");function useBarLabels(e){return o.L(e,getBarIntervals(e)).filter(({width:e,height:t})=>e>0&&t>0).map(t=>n.j(t,e))}}}]);