"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["n"],{"./src/plots/RangeBarGraph/RangeBarGraph.stories.tsx"(e,a,l){l.r(a),l.d(a,{HorizontalRangeBars:()=>f,HorizontalRangeBarsWithSpacedIntervals:()=>x,RangeBarsWithNegativeValues:()=>h,VerticalRangeBars:()=>y,VerticalRangeBarsWithSpacedIntervals:()=>c,WithLabelLayer:()=>g,__namedExportsOrder:()=>p,default:()=>d});var r=l("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs"),t=l("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=l("./src/plots/RectPlot/index.ts"),i=l("./src/helpers/getBarBounds/getBarBounds.ts");function getRangeBarLayout({data:e,config:a,vertical:l=!0}){return e.map((e,r)=>{let t=l?e.y1:e.x1,o=l?e.y2??0:e.x2??0;return{datum:e,index:r,start:t,end:o,...i.h(l,l?e.x1:e.y1,a?.barWidth??1,t,o)}})}let s={strokeColor:"black",strokeWidth:1,fillColor:"#3a86ff"};var RangeBarGraph_RangeBarGraph=function RangeBarGraph(e){let{config:a,vertical:l,data:r,...i}=e,n=getRangeBarLayout(e).map(e=>({...e,style:e.datum.style}));return(0,t.jsx)(o.A,{...i,data:n,config:{...s,...a}})};function useRangeBarLabels(e){return o.B({...e,data:getRangeBarLayout(e)}).map(({datum:e,index:a,labelProps:l})=>({datum:e.datum,index:a,labelProps:l}))}function Template(e){let{vertical:a,width:l,height:r}=e,o=!1!==a,i=new Map;return(0,t.jsxs)("figure",{children:[(0,t.jsxs)("svg",{role:"img","aria-label":o?"Vertical interval chart by X position":"Horizontal interval chart by Y position",width:(l??500)+20,height:(r??300)+20,children:[(0,t.jsx)("desc",{children:"Each bar joins two interval endpoints. Positions and endpoint values are listed in the caption."}),(0,t.jsx)(RangeBarGraph_RangeBarGraph,{...e})]}),(0,t.jsxs)("figcaption",{children:[(0,t.jsx)("p",{children:"Interval values"}),(0,t.jsx)("ol",{children:getRangeBarLayout(e).map(({datum:e,start:a,end:l})=>{let r=o?`At X position ${e.x1}, Y runs from ${a} to ${l}.`:`At Y position ${e.y1}, X runs from ${a} to ${l}.`,s=i.get(r)??0;return i.set(r,s+1),(0,t.jsx)("li",{children:r},`${r}-${s}`)})})]})]})}l("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js");var n=l("./src/shapes/Label/index.ts");function LabeledRangeBarGraph(e){let{data:a,width:l,height:r,vertical:o}=e,i=useRangeBarLabels(e),range=e=>!1===o?`${e.x1}–${e.x2??0}`:`${e.y1}–${e.y2??0}`;return(0,t.jsxs)("figure",{children:[(0,t.jsxs)("svg",{width:l,height:r,role:"img","aria-label":"Daily temperature ranges (°C)",children:[(0,t.jsx)(RangeBarGraph_RangeBarGraph,{...e}),(0,t.jsx)("g",{pointerEvents:"none","aria-hidden":"true",children:i.map(({index:e,labelProps:a,datum:l})=>(0,t.jsx)(n.A,{...a,text:range(l),fillColor:"#fff",fontSize:13,ellipsis:!0},e))})]}),(0,t.jsxs)("figcaption",{children:["Daily temperature ranges (°C) — ",a.map((e,a)=>`Day ${a+1} (${range(e)})`).join(", ")]})]})}var d={title:"Plots/RangeBarGraph",component:RangeBarGraph_RangeBarGraph,parameters:{layout:"centered"},tags:["autodocs"]};let y={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x1:0,y1:20,y2:120,style:{fillColor:"#3a86ff"}},{x1:1,y1:85,y2:150,style:{fillColor:"#ff006e"}},{x1:2,y1:50,y2:200,style:{fillColor:"#fb5607"}},{x1:3,y1:65,y2:100,style:{fillColor:"#80b918"}},{x1:4,y1:110,y2:180,style:{fillColor:"#8338ec"}},{x1:5,y1:95,y2:95,style:{fillColor:"#ffbe0b"}},{x1:6,y1:150,style:{fillColor:"#f72585"}}],xScale:r.m().domain([-.5,6.5]),yScale:r.m().domain([0,220]),config:{strokeColor:"#333",strokeWidth:1,barWidth:.8},vertical:!0}},f={render:Template,args:{width:500,height:300,padding:[20,20,20,100],data:[{y1:0,x1:20,x2:120,style:{fillColor:"#3a86ff"}},{y1:1,x1:85,x2:150,style:{fillColor:"#ff006e"}},{y1:2,x1:50,x2:200,style:{fillColor:"#fb5607"}},{y1:3,x1:65,x2:100,style:{fillColor:"#80b918"}},{y1:4,x1:110,x2:180,style:{fillColor:"#8338ec"}},{y1:5,x1:95,x2:95,style:{fillColor:"#ffbe0b"}},{y1:6,x1:150,style:{fillColor:"#f72585"}}],xScale:r.m().domain([0,220]),yScale:r.m().domain([-.5,6.5]),config:{strokeColor:"#333",strokeWidth:1,barWidth:.8},vertical:!1}},c={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x1:0,y1:20,y2:120,style:{fillColor:"#3a86ff"}},{x1:1,y1:85,y2:150,style:{fillColor:"#ff006e"}},{x1:2,y1:50,y2:200,style:{fillColor:"#fb5607"}},{x1:3,y1:65,y2:100,style:{fillColor:"#80b918"}},{x1:4,y1:110,y2:180,style:{fillColor:"#8338ec"}}],xScale:r.m().domain([0,5]),yScale:r.m().domain([0,220]),config:{strokeColor:"#333",strokeWidth:1,barWidth:.8},vertical:!0}},x={render:Template,args:{width:500,height:300,padding:[20,20,20,40],data:[{y1:0,x1:20,x2:120,style:{fillColor:"#3a86ff"}},{y1:1,x1:85,x2:150,style:{fillColor:"#ff006e"}},{y1:2,x1:50,x2:200,style:{fillColor:"#fb5607"}},{y1:3,x1:65,x2:100,style:{fillColor:"#80b918"}},{y1:4,x1:110,x2:180,style:{fillColor:"#8338ec"}}],xScale:r.m().domain([0,220]),yScale:r.m().domain([0,5]),config:{strokeColor:"#333",strokeWidth:1,barWidth:.8},vertical:!1}},h={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x1:0,y1:120,y2:20,style:{fillColor:"#3a86ff"}},{x1:1,y1:85,y2:-50,style:{fillColor:"#ff006e"}},{x1:2,y1:0,y2:150,style:{fillColor:"#fb5607"}},{x1:3,y1:-65,y2:65,style:{fillColor:"#80b918"}},{x1:4,y1:110,y2:80,style:{fillColor:"#8338ec"}}],xScale:r.m().domain([-.5,4.5]),yScale:r.m().domain([-100,200]),config:{strokeColor:"#333",strokeWidth:1,barWidth:.8},vertical:!0}},g={render:LabeledRangeBarGraph,args:{width:440,height:240,padding:[12,14,10,22],xMin:0,yMin:0,xMax:3,yMax:25,data:[{x1:0,y1:7,y2:15},{x1:1,y1:5,y2:16},{x1:2,y1:8,y2:22}],config:{strokeWidth:0,fillColor:"#375aa1",barWidth:.86}}},p=["VerticalRangeBars","HorizontalRangeBars","VerticalRangeBarsWithSpacedIntervals","HorizontalRangeBarsWithSpacedIntervals","RangeBarsWithNegativeValues","WithLabelLayer"];y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40],
    data: [
      { x1: 0, y1: 20, y2: 120, style: { fillColor: '#3a86ff' } },
      { x1: 1, y1: 85, y2: 150, style: { fillColor: '#ff006e' } },
      { x1: 2, y1: 50, y2: 200, style: { fillColor: '#fb5607' } },
      { x1: 3, y1: 65, y2: 100, style: { fillColor: '#80b918' } },
      { x1: 4, y1: 110, y2: 180, style: { fillColor: '#8338ec' } },
      { x1: 5, y1: 95, y2: 95, style: { fillColor: '#ffbe0b' } }, // zero-length bar
      { x1: 6, y1: 150, style: { fillColor: '#f72585' } }, // y2 omitted, should go to 0
    ],
    xScale: scaleLinear().domain([-0.5, 6.5]),
    yScale: scaleLinear().domain([0, 220]),
    config: {
      strokeColor: '#333',
      strokeWidth: 1,
      barWidth: 0.8,
    },
    vertical: true,
  },
}`,...y.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [20, 20, 20, 100],
    data: [
      { y1: 0, x1: 20, x2: 120, style: { fillColor: '#3a86ff' } },
      { y1: 1, x1: 85, x2: 150, style: { fillColor: '#ff006e' } },
      { y1: 2, x1: 50, x2: 200, style: { fillColor: '#fb5607' } },
      { y1: 3, x1: 65, x2: 100, style: { fillColor: '#80b918' } },
      { y1: 4, x1: 110, x2: 180, style: { fillColor: '#8338ec' } },
      { y1: 5, x1: 95, x2: 95, style: { fillColor: '#ffbe0b' } }, // zero-length bar
      { y1: 6, x1: 150, style: { fillColor: '#f72585' } }, // x2 omitted, should go to 0
    ],
    xScale: scaleLinear().domain([0, 220]),
    yScale: scaleLinear().domain([-0.5, 6.5]),
    config: {
      strokeColor: '#333',
      strokeWidth: 1,
      barWidth: 0.8,
    },
    vertical: false,
  },
}`,...f.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40],
    data: [
      { x1: 0, y1: 20, y2: 120, style: { fillColor: '#3a86ff' } },
      { x1: 1, y1: 85, y2: 150, style: { fillColor: '#ff006e' } },
      { x1: 2, y1: 50, y2: 200, style: { fillColor: '#fb5607' } },
      { x1: 3, y1: 65, y2: 100, style: { fillColor: '#80b918' } },
      { x1: 4, y1: 110, y2: 180, style: { fillColor: '#8338ec' } },
    ],
    xScale: scaleLinear().domain([0, 5]),
    yScale: scaleLinear().domain([0, 220]),
    config: {
      strokeColor: '#333',
      strokeWidth: 1,
      barWidth: 0.8,
    },
    vertical: true,
  },
}`,...c.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [20, 20, 20, 40],
    data: [
      { y1: 0, x1: 20, x2: 120, style: { fillColor: '#3a86ff' } },
      { y1: 1, x1: 85, x2: 150, style: { fillColor: '#ff006e' } },
      { y1: 2, x1: 50, x2: 200, style: { fillColor: '#fb5607' } },
      { y1: 3, x1: 65, x2: 100, style: { fillColor: '#80b918' } },
      { y1: 4, x1: 110, x2: 180, style: { fillColor: '#8338ec' } },
    ],
    xScale: scaleLinear().domain([0, 220]),
    yScale: scaleLinear().domain([0, 5]),
    config: {
      strokeColor: '#333',
      strokeWidth: 1,
      barWidth: 0.8,
    },
    vertical: false,
  },
}`,...x.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40],
    data: [
      { x1: 0, y1: 120, y2: 20, style: { fillColor: '#3a86ff' } }, // reversed
      { x1: 1, y1: 85, y2: -50, style: { fillColor: '#ff006e' } }, // negative
      { x1: 2, y1: 0, y2: 150, style: { fillColor: '#fb5607' } },
      { x1: 3, y1: -65, y2: 65, style: { fillColor: '#80b918' } },
      { x1: 4, y1: 110, y2: 80, style: { fillColor: '#8338ec' } },
    ],
    xScale: scaleLinear().domain([-0.5, 4.5]),
    yScale: scaleLinear().domain([-100, 200]),
    config: {
      strokeColor: '#333',
      strokeWidth: 1,
      barWidth: 0.8,
    },
    vertical: true,
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: LabeledRangeBarGraph,
  args: {
    width: 440,
    height: 240,
    padding: [12, 14, 10, 22],
    xMin: 0,
    yMin: 0,
    xMax: 3,
    yMax: 25,
    data: [
      { x1: 0, y1: 7, y2: 15 },
      { x1: 1, y1: 5, y2: 16 },
      { x1: 2, y1: 8, y2: 22 },
    ],
    config: { strokeWidth: 0, fillColor: '#375aa1', barWidth: 0.86 },
  },
}`,...g.parameters?.docs?.source}}}},"./src/helpers/getBarBounds/getBarBounds.ts"(e,a,l){function getBarBounds(e,a,l,r,t){let o=Math.min(r,t),i=Math.abs(t-r);return e?{left:a,top:o,width:l,height:i}:{left:o,top:a,width:i,height:l}}l.d(a,{},{h:getBarBounds})}}]);