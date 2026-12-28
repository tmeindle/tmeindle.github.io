"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["f"],{"./src/plots/BarGraph/BarGraph.stories.tsx"(e,l,r){r.r(l),r.d(l,{BarGraphWithBorderRadius:()=>g,CustomDomainBarGraph:()=>W,HorizontalBarGraphWithCustomWidths:()=>x,InteractiveBarGraph:()=>C,NegativeValuesBarGraph:()=>u,NegativeValuesHorizontalBarGraph:()=>b,SimpleHorizontalBarGraph:()=>m,SimpleVerticalBarGraph:()=>h,VerticalBarGraphWithCustomWidths:()=>p,VerticalBarGraphWithDescendingYDomain:()=>B,VerticalBarGraphWithSpacedIntervals:()=>S,WithLabelLayer:()=>k,__namedExportsOrder:()=>v,default:()=>c});var t=r("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs"),a=r("storybook/actions"),o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),i=r("./src/plots/RectPlot/index.ts"),s=r("./src/helpers/getBarBounds/getBarBounds.ts");function getBarLayout({data:e,config:l,vertical:r=!0}){return e.map((e,t)=>{let a=r?e.y:e.x,o=e.barWidth??l?.defaultBarWidth??1;return{datum:e,index:t,value:a,...s.h(r,r?e.x:e.y,o,0,a)}})}var d=r("./src/helpers/propertyUtils/propertyUtils.ts");let f={strokeColor:"black",strokeWidth:1,fillColor:"#3a86ff"},BarGraphComponent=function BarGraph(e){let{config:l,vertical:r=!0,data:t,...a}=e,s=getBarLayout(e).map(e=>{let{style:t}=e.datum,a=t?.borderRadius??l?.borderRadius;if(e.value>=0||void 0===a)return{...e,style:t};let o=d.J({borderRadius:d.S(a),invertY:r,invertX:!r});return{...e,style:{...t,borderRadius:o}}});return(0,o.jsx)(i.A,{...a,data:s,config:{...f,...l}})};function useBarLabels(e){return i.B({...e,data:getBarLayout(e)}).map(({datum:e,index:l,labelProps:r})=>({datum:e.datum,index:l,labelProps:r}))}r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js");var n=r("./src/stories/index.ts");function Template(e){let{data:l,config:r,width:t,height:a}=e;return(0,o.jsxs)("div",{children:[(0,o.jsx)("svg",{role:"img","aria-label":`Bar chart comparing ${l.length} values`,width:(t??500)+20,height:(a??300)+20,children:(0,o.jsx)(BarGraphComponent,{...e})}),r?.onClick&&(0,o.jsx)(n.r,{label:"Select a bar",items:getBarLayout(e).map(({value:e,index:l})=>`Bar ${l+1}: ${e}`),onSelect:(e,l)=>r.onClick?.({index:e,event:l})})]})}var y=r("./src/shapes/Label/index.ts");function LabeledBarGraph(e){let{data:l,width:r,height:t,vertical:a}=e,i=useBarLabels(e);return(0,o.jsxs)("figure",{children:[(0,o.jsxs)("svg",{width:r,height:t,role:"img","aria-label":"Net change by quarter",children:[(0,o.jsx)(BarGraphComponent,{...e}),(0,o.jsx)("g",{pointerEvents:"none","aria-hidden":"true",children:i.map(({index:e,labelProps:l,datum:r})=>(0,o.jsx)(y.A,{...l,text:String(!1===a?r.x:r.y),fillColor:"#fff",fontSize:13,ellipsis:!0},e))})]}),(0,o.jsxs)("figcaption",{children:["Net change by quarter —"," ",l.map((e,l)=>`Q${l+1} (${!1===a?e.x:e.y})`).join(", ")]})]})}var c={title:"Plots/BarGraph",component:BarGraphComponent,parameters:{layout:"centered"},tags:["autodocs"]};let h={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x:0,y:120,style:{fillColor:"#3a86ff"}},{x:1,y:85,style:{fillColor:"#ff006e"}},{x:2,y:150,style:{fillColor:"#fb5607"}},{x:3,y:65,style:{fillColor:"#80b918"}},{x:4,y:110,style:{fillColor:"#8338ec"}},{x:5,y:95,style:{fillColor:"#ffbe0b"}}],xScale:t.m().domain([-.5,5.5]),yScale:t.m().domain([0,200]),config:{strokeColor:"#333",strokeWidth:1,defaultBarWidth:.8},vertical:!0}},m={render:Template,args:{width:500,height:300,padding:[20,20,20,100],data:[{x:120,y:0,style:{fillColor:"#3a86ff"}},{x:85,y:1,style:{fillColor:"#ff006e"}},{x:150,y:2,style:{fillColor:"#fb5607"}},{x:65,y:3,style:{fillColor:"#80b918"}},{x:110,y:4,style:{fillColor:"#8338ec"}}],xScale:t.m().domain([0,200]),yScale:t.m().domain([-.5,4.5]),config:{strokeColor:"#333",strokeWidth:1,defaultBarWidth:.8},vertical:!1}},p={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x:1,y:120,barWidth:.5,style:{fillColor:"#3a86ff"}},{x:2,y:85,barWidth:.7,style:{fillColor:"#ff006e"}},{x:3,y:150,barWidth:.9,style:{fillColor:"#fb5607"}},{x:4,y:65,barWidth:.5,style:{fillColor:"#80b918"}},{x:5,y:110,barWidth:.7,style:{fillColor:"#8338ec"}},{x:6,y:95,barWidth:.9,style:{fillColor:"#ffbe0b"}}],xScale:t.m().domain([-.5,6.5]),yScale:t.m().domain([0,200]),config:{strokeColor:"#333",strokeWidth:1},vertical:!0}},x={render:Template,args:{width:500,height:300,padding:[20,20,20,40],data:[{x:120,y:1,barWidth:.4,style:{fillColor:"#3a86ff"}},{x:85,y:2,barWidth:.6,style:{fillColor:"#ff006e"}},{x:150,y:3,barWidth:.8,style:{fillColor:"#fb5607"}},{x:65,y:4,barWidth:.4,style:{fillColor:"#80b918"}},{x:110,y:5,barWidth:.6,style:{fillColor:"#8338ec"}}],xScale:t.m().domain([0,200]),yScale:t.m().domain([-.5,5.5]),config:{strokeColor:"#333",strokeWidth:1},vertical:!1}},g={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x:0,y:120,style:{fillColor:"#3a86ff"}},{x:1,y:85,style:{fillColor:"#ff006e"}},{x:2,y:150,style:{fillColor:"#fb5607"}},{x:3,y:65,style:{fillColor:"#80b918"}},{x:4,y:110,style:{fillColor:"#8338ec"}},{x:5,y:95,style:{fillColor:"#ffbe0b"}}],xScale:t.m().domain([-.5,5.5]),yScale:t.m().domain([0,200]),config:{strokeColor:"#333",strokeWidth:1,borderRadius:[5,5,0,0],defaultBarWidth:.8},vertical:!0}},C={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x:0,y:120,style:{fillColor:"#3a86ff"}},{x:1,y:85,style:{fillColor:"#ff006e"}},{x:2,y:150,style:{fillColor:"#fb5607"}},{x:3,y:65,style:{fillColor:"#80b918"}},{x:4,y:110,style:{fillColor:"#8338ec"}},{x:5,y:95,style:{fillColor:"#ffbe0b"}}],xScale:t.m().domain([-.5,5.5]),yScale:t.m().domain([0,200]),config:{strokeColor:"#333",strokeWidth:1,borderRadius:5,defaultBarWidth:.8,onMouseEnter:({event:e})=>{let l=e.target;l.style.filter="brightness(1.2)",l.style.transform="scaleY(1.05)",l.style.cursor="pointer"},onMouseLeave:({event:e})=>{let l=e.target;l.style.filter="none",l.style.transform="scaleY(1)"},onClick:(0,a.action)("Bar clicked")},vertical:!0}},u={render:Template,args:{width:500,height:400,padding:[30,20,20,40],data:[{x:0,y:120,style:{fillColor:"#3a86ff"}},{x:1,y:-85,style:{fillColor:"#ff006e"}},{x:2,y:150,style:{fillColor:"#fb5607"}},{x:3,y:-65,style:{fillColor:"#80b918"}},{x:4,y:110,style:{fillColor:"#8338ec"}},{x:5,y:-95,style:{fillColor:"#ffbe0b"}}],xScale:t.m().domain([-.5,5.5]),yScale:t.m().domain([-150,200]),config:{strokeColor:"#333",strokeWidth:1,borderRadius:[5,5,0,0],defaultBarWidth:.8},vertical:!0}},b={render:Template,args:{width:500,height:300,padding:[20,20,20,100],data:[{x:120,y:0,style:{fillColor:"#3a86ff"}},{x:-85,y:1,style:{fillColor:"#ff006e"}},{x:150,y:2,style:{fillColor:"#fb5607"}},{x:-65,y:3,style:{fillColor:"#80b918"}},{x:110,y:4,style:{fillColor:"#8338ec"}}],xScale:t.m().domain([-150,200]),yScale:t.m().domain([-.5,4.5]),config:{strokeColor:"#333",strokeWidth:1,borderRadius:[0,5,5,0],defaultBarWidth:.8},vertical:!1}},W={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x:0,y:120,style:{fillColor:"#3a86ff"}},{x:1,y:85,style:{fillColor:"#ff006e"}},{x:2,y:150,style:{fillColor:"#fb5607"}},{x:3,y:65,style:{fillColor:"#80b918"}},{x:4,y:110,style:{fillColor:"#8338ec"}},{x:5,y:95,style:{fillColor:"#ffbe0b"}}],xScale:t.m().domain([-.5,5.5]),yScale:t.m().domain([50,200]),config:{strokeColor:"#333",strokeWidth:1,borderRadius:5,defaultBarWidth:.8},vertical:!0}},B={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x:0,y:120,style:{fillColor:"#3a86ff"}},{x:1,y:85,style:{fillColor:"#ff006e"}},{x:2,y:150,style:{fillColor:"#fb5607"}}],xScale:t.m().domain([-.5,2.5]),yScale:t.m().domain([200,0]),config:{strokeColor:"#333",strokeWidth:1,defaultBarWidth:.8},vertical:!0}},S={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x:0,y:120,style:{fillColor:"#3a86ff"}},{x:1,y:85,style:{fillColor:"#ff006e"}},{x:2,y:150,style:{fillColor:"#fb5607"}},{x:3,y:65,style:{fillColor:"#80b918"}},{x:4,y:110,style:{fillColor:"#8338ec"}},{x:5,y:95,style:{fillColor:"#ffbe0b"}}],xScale:t.m().domain([0,6]),yScale:t.m().domain([0,200]),config:{strokeColor:"#333",strokeWidth:1,defaultBarWidth:.8},vertical:!0}},k={render:LabeledBarGraph,args:{width:440,height:240,padding:[12,14,10,22],xMin:0,xMax:4,yMin:-10,yMax:20,data:[{x:0,y:12},{x:1,y:-8},{x:2,y:17},{x:3,y:9}],config:{strokeWidth:0,fillColor:"#154d75",defaultBarWidth:.88}}},v=["SimpleVerticalBarGraph","SimpleHorizontalBarGraph","VerticalBarGraphWithCustomWidths","HorizontalBarGraphWithCustomWidths","BarGraphWithBorderRadius","InteractiveBarGraph","NegativeValuesBarGraph","NegativeValuesHorizontalBarGraph","CustomDomainBarGraph","VerticalBarGraphWithDescendingYDomain","VerticalBarGraphWithSpacedIntervals","WithLabelLayer"];h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source}}}},"./src/helpers/getBarBounds/getBarBounds.ts"(e,l,r){function getBarBounds(e,l,r,t,a){let o=Math.min(t,a),i=Math.abs(a-t);return e?{left:l,top:o,width:r,height:i}:{left:o,top:l,width:i,height:r}}r.d(l,{},{h:getBarBounds})},"./src/stories/index.ts"(e,l,r){r.d(l,{r:()=>StoryActions,E:()=>o});var t=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");function StoryActions({label:e,items:l,onSelect:r}){return(0,t.jsxs)("fieldset",{children:[(0,t.jsx)("legend",{children:e}),l.map((e,l)=>(0,t.jsx)("button",{type:"button",onClick:e=>r(l,e),children:e},l))]})}let a={control:"radio",options:["none","circle","arrow"]},o={curveType:{control:"select",options:["linear","basis","monotoneX","cardinal","catmullRom","natural","step"]},startCap:{...a,name:"Section cap"},endCap:{...a,name:"Label cap"},capSize:{control:{type:"range",min:0,max:12,step:1}}}}}]);