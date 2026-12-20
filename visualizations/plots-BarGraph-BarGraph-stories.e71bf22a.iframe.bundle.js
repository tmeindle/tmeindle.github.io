"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["f"],{"./src/plots/BarGraph/BarGraph.stories.tsx"(e,t,l){l.r(t),l.d(t,{BarGraphWithBorderRadius:()=>m,CustomDomainBarGraph:()=>C,HorizontalBarGraphWithCustomWidths:()=>h,InteractiveBarGraph:()=>p,NegativeValuesBarGraph:()=>x,NegativeValuesHorizontalBarGraph:()=>u,SimpleHorizontalBarGraph:()=>c,SimpleVerticalBarGraph:()=>f,VerticalBarGraphWithCustomWidths:()=>y,VerticalBarGraphWithDescendingYDomain:()=>g,VerticalBarGraphWithSpacedIntervals:()=>b,__namedExportsOrder:()=>S,default:()=>n});var r=l("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");l("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js");var a=l("./src/plots/RectPlot/index.ts"),o=l("./src/helpers/propertyUtils/propertyUtils.ts");let i={strokeColor:"black",strokeWidth:1,fillColor:"#3a86ff",defaultBarWidth:1};var BarGraph_BarGraph=({data:e,config:t,vertical:l=!0,...s})=>{let d={...i,...t},n=d.defaultBarWidth??1,f=e.map(e=>{let t=e.barWidth??n,r=e.style;if(l){if(e.y<0){let t=e.style?.borderRadius??d.borderRadius;if(void 0!==t){let l=o.S(t),a=o.J({borderRadius:l,invertY:!0,invertX:!1});r={...e.style,borderRadius:a}}}return{left:e.x,top:e.y<0?e.y:0,width:t,height:Math.abs(e.y),style:r}}if(e.x<0){let t=e.style?.borderRadius??d.borderRadius;if(void 0!==t){let l=o.S(t),a=o.J({borderRadius:l,invertY:!1,invertX:!0});r={...e.style,borderRadius:a}}}return{left:e.x<0?e.x:0,top:e.y,width:Math.abs(e.x),height:t,style:r}}),{...c}=s;return(0,r.jsx)(a.A,{data:f,config:d,...c})},s=l("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs"),d=l("./src/stories/index.ts");let Template=e=>(0,r.jsxs)("div",{children:[(0,r.jsx)("svg",{role:"img","aria-label":`Bar chart comparing ${e.data.length} values`,width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(BarGraph_BarGraph,{...e})}),e.config?.onClick&&(0,r.jsx)(d.r,{label:"Select a bar",items:e.data.map((t,l)=>`Bar ${l+1}: ${!1===e.vertical?t.x:t.y}`),onSelect:(t,l)=>e.config?.onClick?.({index:t,event:l})})]});var n={title:"Plots/BarGraph",component:BarGraph_BarGraph,parameters:{layout:"centered"},tags:["autodocs"]};let f={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x:0,y:120,style:{fillColor:"#3a86ff"}},{x:1,y:85,style:{fillColor:"#ff006e"}},{x:2,y:150,style:{fillColor:"#fb5607"}},{x:3,y:65,style:{fillColor:"#80b918"}},{x:4,y:110,style:{fillColor:"#8338ec"}},{x:5,y:95,style:{fillColor:"#ffbe0b"}}],xScale:s.m().domain([-.5,5.5]),yScale:s.m().domain([0,200]),config:{strokeColor:"#333",strokeWidth:1,defaultBarWidth:.8},vertical:!0}},c={render:Template,args:{width:500,height:300,padding:[20,20,20,100],data:[{x:120,y:0,style:{fillColor:"#3a86ff"}},{x:85,y:1,style:{fillColor:"#ff006e"}},{x:150,y:2,style:{fillColor:"#fb5607"}},{x:65,y:3,style:{fillColor:"#80b918"}},{x:110,y:4,style:{fillColor:"#8338ec"}}],xScale:s.m().domain([0,200]),yScale:s.m().domain([-.5,4.5]),config:{strokeColor:"#333",strokeWidth:1,defaultBarWidth:.8},vertical:!1}},y={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x:1,y:120,barWidth:.5,style:{fillColor:"#3a86ff"}},{x:2,y:85,barWidth:.7,style:{fillColor:"#ff006e"}},{x:3,y:150,barWidth:.9,style:{fillColor:"#fb5607"}},{x:4,y:65,barWidth:.5,style:{fillColor:"#80b918"}},{x:5,y:110,barWidth:.7,style:{fillColor:"#8338ec"}},{x:6,y:95,barWidth:.9,style:{fillColor:"#ffbe0b"}}],xScale:s.m().domain([-.5,6.5]),yScale:s.m().domain([0,200]),config:{strokeColor:"#333",strokeWidth:1},vertical:!0}},h={render:Template,args:{width:500,height:300,padding:[20,20,20,40],data:[{x:120,y:1,barWidth:.4,style:{fillColor:"#3a86ff"}},{x:85,y:2,barWidth:.6,style:{fillColor:"#ff006e"}},{x:150,y:3,barWidth:.8,style:{fillColor:"#fb5607"}},{x:65,y:4,barWidth:.4,style:{fillColor:"#80b918"}},{x:110,y:5,barWidth:.6,style:{fillColor:"#8338ec"}}],xScale:s.m().domain([0,200]),yScale:s.m().domain([-.5,5.5]),config:{strokeColor:"#333",strokeWidth:1},vertical:!1}},m={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x:0,y:120,style:{fillColor:"#3a86ff"}},{x:1,y:85,style:{fillColor:"#ff006e"}},{x:2,y:150,style:{fillColor:"#fb5607"}},{x:3,y:65,style:{fillColor:"#80b918"}},{x:4,y:110,style:{fillColor:"#8338ec"}},{x:5,y:95,style:{fillColor:"#ffbe0b"}}],xScale:s.m().domain([-.5,5.5]),yScale:s.m().domain([0,200]),config:{strokeColor:"#333",strokeWidth:1,borderRadius:[5,5,0,0],defaultBarWidth:.8},vertical:!0}},p={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x:0,y:120,style:{fillColor:"#3a86ff"}},{x:1,y:85,style:{fillColor:"#ff006e"}},{x:2,y:150,style:{fillColor:"#fb5607"}},{x:3,y:65,style:{fillColor:"#80b918"}},{x:4,y:110,style:{fillColor:"#8338ec"}},{x:5,y:95,style:{fillColor:"#ffbe0b"}}],xScale:s.m().domain([-.5,5.5]),yScale:s.m().domain([0,200]),config:{strokeColor:"#333",strokeWidth:1,borderRadius:5,defaultBarWidth:.8,onMouseEnter:({event:e})=>{let t=e.target;t.style.filter="brightness(1.2)",t.style.transform="scaleY(1.05)",t.style.cursor="pointer"},onMouseLeave:({event:e})=>{let t=e.target;t.style.filter="none",t.style.transform="scaleY(1)"},onClick:({index:e})=>{alert(`Bar ${e+1} clicked!`)}},vertical:!0}},x={render:Template,args:{width:500,height:400,padding:[30,20,20,40],data:[{x:0,y:120,style:{fillColor:"#3a86ff"}},{x:1,y:-85,style:{fillColor:"#ff006e"}},{x:2,y:150,style:{fillColor:"#fb5607"}},{x:3,y:-65,style:{fillColor:"#80b918"}},{x:4,y:110,style:{fillColor:"#8338ec"}},{x:5,y:-95,style:{fillColor:"#ffbe0b"}}],xScale:s.m().domain([-.5,5.5]),yScale:s.m().domain([-150,200]),config:{strokeColor:"#333",strokeWidth:1,borderRadius:[5,5,0,0],defaultBarWidth:.8},vertical:!0}},u={render:Template,args:{width:500,height:300,padding:[20,20,20,100],data:[{x:120,y:0,style:{fillColor:"#3a86ff"}},{x:-85,y:1,style:{fillColor:"#ff006e"}},{x:150,y:2,style:{fillColor:"#fb5607"}},{x:-65,y:3,style:{fillColor:"#80b918"}},{x:110,y:4,style:{fillColor:"#8338ec"}}],xScale:s.m().domain([-150,200]),yScale:s.m().domain([-.5,4.5]),config:{strokeColor:"#333",strokeWidth:1,borderRadius:[0,5,5,0],defaultBarWidth:.8},vertical:!1}},C={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x:0,y:120,style:{fillColor:"#3a86ff"}},{x:1,y:85,style:{fillColor:"#ff006e"}},{x:2,y:150,style:{fillColor:"#fb5607"}},{x:3,y:65,style:{fillColor:"#80b918"}},{x:4,y:110,style:{fillColor:"#8338ec"}},{x:5,y:95,style:{fillColor:"#ffbe0b"}}],xScale:s.m().domain([-.5,5.5]),yScale:s.m().domain([50,200]),config:{strokeColor:"#333",strokeWidth:1,borderRadius:5,defaultBarWidth:.8},vertical:!0}},g={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x:0,y:120,style:{fillColor:"#3a86ff"}},{x:1,y:85,style:{fillColor:"#ff006e"}},{x:2,y:150,style:{fillColor:"#fb5607"}}],xScale:s.m().domain([-.5,2.5]),yScale:s.m().domain([200,0]),config:{strokeColor:"#333",strokeWidth:1,defaultBarWidth:.8},vertical:!0}},b={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x:0,y:120,style:{fillColor:"#3a86ff"}},{x:1,y:85,style:{fillColor:"#ff006e"}},{x:2,y:150,style:{fillColor:"#fb5607"}},{x:3,y:65,style:{fillColor:"#80b918"}},{x:4,y:110,style:{fillColor:"#8338ec"}},{x:5,y:95,style:{fillColor:"#ffbe0b"}}],xScale:s.m().domain([0,6]),yScale:s.m().domain([0,200]),config:{strokeColor:"#333",strokeWidth:1,defaultBarWidth:.8},vertical:!0}},S=["SimpleVerticalBarGraph","SimpleHorizontalBarGraph","VerticalBarGraphWithCustomWidths","HorizontalBarGraphWithCustomWidths","BarGraphWithBorderRadius","InteractiveBarGraph","NegativeValuesBarGraph","NegativeValuesHorizontalBarGraph","CustomDomainBarGraph","VerticalBarGraphWithDescendingYDomain","VerticalBarGraphWithSpacedIntervals"];f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40], // top, right, bottom, left
    data: [
      { x: 0, y: 120, style: { fillColor: "#3a86ff" } },
      { x: 1, y: 85, style: { fillColor: "#ff006e" } },
      { x: 2, y: 150, style: { fillColor: "#fb5607" } },
      { x: 3, y: 65, style: { fillColor: "#80b918" } },
      { x: 4, y: 110, style: { fillColor: "#8338ec" } },
      { x: 5, y: 95, style: { fillColor: "#ffbe0b" } },
    ],
    xScale: scaleLinear().domain([-0.5, 5.5]),
    yScale: scaleLinear().domain([0, 200]),
    config: {
      strokeColor: "#333",
      strokeWidth: 1,
      defaultBarWidth: 0.8,
    },
    vertical: true,
  },
}`,...f.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [20, 20, 20, 100], // top, right, bottom, left
    data: [
      { x: 120, y: 0, style: { fillColor: "#3a86ff" } },
      { x: 85, y: 1, style: { fillColor: "#ff006e" } },
      { x: 150, y: 2, style: { fillColor: "#fb5607" } },
      { x: 65, y: 3, style: { fillColor: "#80b918" } },
      { x: 110, y: 4, style: { fillColor: "#8338ec" } },
    ],
    xScale: scaleLinear().domain([0, 200]),
    yScale: scaleLinear().domain([-0.5, 4.5]),
    config: {
      strokeColor: "#333",
      strokeWidth: 1,
      defaultBarWidth: 0.8,
    },
    vertical: false,
  },
}`,...c.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40], // top, right, bottom, left
    data: [
      { x: 1, y: 120, barWidth: 0.5, style: { fillColor: "#3a86ff" } },
      { x: 2, y: 85, barWidth: 0.7, style: { fillColor: "#ff006e" } },
      { x: 3, y: 150, barWidth: 0.9, style: { fillColor: "#fb5607" } },
      { x: 4, y: 65, barWidth: 0.5, style: { fillColor: "#80b918" } },
      { x: 5, y: 110, barWidth: 0.7, style: { fillColor: "#8338ec" } },
      { x: 6, y: 95, barWidth: 0.9, style: { fillColor: "#ffbe0b" } },
    ],
    xScale: scaleLinear().domain([-0.5, 6.5]),
    yScale: scaleLinear().domain([0, 200]),
    config: {
      strokeColor: "#333",
      strokeWidth: 1,
    },
    vertical: true,
  },
}`,...y.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [20, 20, 20, 40], // top, right, bottom, left
    data: [
      { x: 120, y: 1, barWidth: 0.4, style: { fillColor: "#3a86ff" } },
      { x: 85, y: 2, barWidth: 0.6, style: { fillColor: "#ff006e" } },
      { x: 150, y: 3, barWidth: 0.8, style: { fillColor: "#fb5607" } },
      { x: 65, y: 4, barWidth: 0.4, style: { fillColor: "#80b918" } },
      { x: 110, y: 5, barWidth: 0.6, style: { fillColor: "#8338ec" } },
    ],
    xScale: scaleLinear().domain([0, 200]),
    yScale: scaleLinear().domain([-0.5, 5.5]),
    config: {
      strokeColor: "#333",
      strokeWidth: 1,
    },
    vertical: false,
  },
}`,...h.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40], // top, right, bottom, left
    data: [
      { x: 0, y: 120, style: { fillColor: "#3a86ff" }},
      { x: 1, y: 85, style: { fillColor: "#ff006e" }},
      { x: 2, y: 150, style: { fillColor: "#fb5607" }},
      { x: 3, y: 65, style: { fillColor: "#80b918" }},
      { x: 4, y: 110, style: { fillColor: "#8338ec" }},
      { x: 5, y: 95, style: { fillColor: "#ffbe0b" }},
    ],
    xScale: scaleLinear().domain([-0.5, 5.5]),
    yScale: scaleLinear().domain([0, 200]),
    config: {
      strokeColor: "#333",
      strokeWidth: 1,
      borderRadius: [5,5,0,0],
      defaultBarWidth: 0.8,
    },
    vertical: true,
  },
}`,...m.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40], // top, right, bottom, left
    data: [
      { x: 0, y: 120, style: { fillColor: "#3a86ff" } },
      { x: 1, y: 85, style: { fillColor: "#ff006e" } },
      { x: 2, y: 150, style: { fillColor: "#fb5607" } },
      { x: 3, y: 65, style: { fillColor: "#80b918" } },
      { x: 4, y: 110, style: { fillColor: "#8338ec" } },
      { x: 5, y: 95, style: { fillColor: "#ffbe0b" } },
    ],
    xScale: scaleLinear().domain([-0.5, 5.5]),
    yScale: scaleLinear().domain([0, 200]),
    config: {
      strokeColor: "#333",
      strokeWidth: 1,
      borderRadius: 5,
      defaultBarWidth: 0.8,
      onMouseEnter: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.filter = "brightness(1.2)";
        target.style.transform = "scaleY(1.05)";
        target.style.cursor = "pointer";
      },
      onMouseLeave: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.filter = "none";
        target.style.transform = "scaleY(1)";
      },
      onClick: ({ index }) => {
        alert(\`Bar $\{index + 1} clicked!\`);
      },
    },
    vertical: true,
  },
}`,...p.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 400,
    padding: [30, 20, 20, 40], // top, right, bottom, left
    data: [
      { x: 0, y: 120, style: { fillColor: "#3a86ff" } },
      { x: 1, y: -85, style: { fillColor: "#ff006e" } },
      { x: 2, y: 150, style: { fillColor: "#fb5607" } },
      { x: 3, y: -65, style: { fillColor: "#80b918" } },
      { x: 4, y: 110, style: { fillColor: "#8338ec" } },
      { x: 5, y: -95, style: { fillColor: "#ffbe0b" } },
    ],
    xScale: scaleLinear().domain([-0.5, 5.5]),
    yScale: scaleLinear().domain([-150, 200]),
    config: {
      strokeColor: "#333",
      strokeWidth: 1,
      borderRadius: [5,5,0,0],
      defaultBarWidth: 0.8,
    },
    vertical: true,
  },
}`,...x.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [20, 20, 20, 100], // top, right, bottom, left
    data: [
      { x: 120, y: 0, style: { fillColor: "#3a86ff" } },
      { x: -85, y: 1, style: { fillColor: "#ff006e" } },
      { x: 150, y: 2, style: { fillColor: "#fb5607" } },
      { x: -65, y: 3, style: { fillColor: "#80b918" } },
      { x: 110, y: 4, style: { fillColor: "#8338ec" } },
    ],
    xScale: scaleLinear().domain([-150, 200]), // Ensure domain includes negative values
    yScale: scaleLinear().domain([-0.5, 4.5]),
    config: {
      strokeColor: "#333",
      strokeWidth: 1,
      borderRadius: [0,5,5,0],
      defaultBarWidth: 0.8,
    },
    vertical: false,
  },
}`,...u.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40], // top, right, bottom, left
    data: [
      { x: 0, y: 120, style: { fillColor: "#3a86ff" } },
      { x: 1, y: 85, style: { fillColor: "#ff006e" } },
      { x: 2, y: 150, style: { fillColor: "#fb5607" } },
      { x: 3, y: 65, style: { fillColor: "#80b918" } },
      { x: 4, y: 110, style: { fillColor: "#8338ec" } },
      { x: 5, y: 95, style: { fillColor: "#ffbe0b" } },
    ],
    xScale: scaleLinear().domain([-0.5, 5.5]),
    yScale: scaleLinear().domain([50, 200]), // Domain doesn't start at 0
    config: {
      strokeColor: "#333",
      strokeWidth: 1,
      borderRadius: 5,
      defaultBarWidth: 0.8,
    },
    vertical: true,
  },
}`,...C.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40], // top, right, bottom, left
    data: [
      { x: 0, y: 120, style: { fillColor: "#3a86ff" } },
      { x: 1, y: 85, style: { fillColor: "#ff006e" } },
      { x: 2, y: 150, style: { fillColor: "#fb5607" } },
    ],
    xScale: scaleLinear().domain([-0.5, 2.5]),
    yScale: scaleLinear().domain([200, 0]),
    config: {
      strokeColor: "#333",
      strokeWidth: 1,
      defaultBarWidth: 0.8,
    },
    vertical: true,
  },
}`,...g.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40], // top, right, bottom, left
    data: [
      { x: 0, y: 120, style: { fillColor: "#3a86ff" } },
      { x: 1, y: 85, style: { fillColor: "#ff006e" } },
      { x: 2, y: 150, style: { fillColor: "#fb5607" } },
      { x: 3, y: 65, style: { fillColor: "#80b918" } },
      { x: 4, y: 110, style: { fillColor: "#8338ec" } },
      { x: 5, y: 95, style: { fillColor: "#ffbe0b" } },
    ],
    xScale: scaleLinear().domain([0, 6]),
    yScale: scaleLinear().domain([0, 200]),
    config: {
      strokeColor: "#333",
      strokeWidth: 1,
      defaultBarWidth: 0.8, // Width is expressed in data units
    },
    vertical: true,
  },
}`,...b.parameters?.docs?.source}}}},"./src/plots/CartesianPlot/index.ts"(e,t,l){l.d(t,{A:()=>CartesianPlot_CartesianPlot});var r=l("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),a=l("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),o=l("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs");function generateScale({userScale:e,min:t,max:l,dataExtent:r,range:a,invert:i=!1}){if(e){let o=e.copy(),s=e.domain();if((0===s.length||2===s.length&&0===s[0]&&1===s[1])&&(o=o.domain(r)),void 0!==t||void 0!==l){let e=o.domain(),r=[void 0!==t?t:e[0],void 0!==l?l:e[e.length-1]];o=o.domain(r)}let d=i?[a[1],a[0]]:a,n=o.domain();if(n.length>2){let e=o.copy();return e.domain([n[0],n[n.length-1]]),e.range(d),o.range(n.map(t=>e(t)))}return o.range(d)}if(void 0!==t||void 0!==l){let e=void 0!==t?t:r[0],s=void 0!==l?l:r[1],d=i?[a[1],a[0]]:a;return o.m().domain([e,s]).range(d)}return null}function generateScales(e,t,l,r,a,o,i=[0,1],s=[0,1],d=100,n=100,f=!1){return{xScale:generateScale({userScale:e,min:l,max:r,dataExtent:i,range:[0,d]}),yScale:generateScale({userScale:t,min:a,max:o,dataExtent:s,range:[0,n],invert:!f})}}var i=l("./src/plots/Plot/index.ts");function CartesianContent({bounds:e,xScale:t,yScale:l,xMin:r,xMax:o,yMin:i,yMax:s,invertYAxis:d=!1,data:n,calculateDomains:f,renderContent:c}){let{contentWidth:y,contentHeight:h}=e,m=(0,a.useMemo)(()=>{let{xDomain:e,yDomain:a}=f(n);return generateScales(t,l,r,o,i,s,e,a,y,h,d)},[f,n,t,l,r,o,i,s,y,h,d]);return c({...e,...m,invertYAxis:d})}var CartesianPlot_CartesianPlot=function CartesianPlot({data:e,calculateDomains:t,renderContent:l,xScale:a,yScale:o,xMin:s,xMax:d,yMin:n,yMax:f,invertYAxis:c,...y}){return(0,r.jsx)(i.A,{...y,renderContent:i=>(0,r.jsx)(CartesianContent,{bounds:i,data:e,calculateDomains:t,renderContent:l,xScale:a,yScale:o,xMin:s,xMax:d,yMin:n,yMax:f,invertYAxis:c})})}},"./src/plots/RectPlot/index.ts"(e,t,l){l.d(t,{A:()=>RectPlot_RectPlot});var r=l("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");l("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js");var a=l("./src/shapes/Rect/index.ts"),o=l("./src/types/events/events.ts"),i=l("./src/plots/CartesianPlot/index.ts");let s={strokeColor:"black",strokeWidth:1,fillColor:"red"},calculateRectDomains=e=>{if(0===e.length)return{xDomain:[0,1],yDomain:[0,1]};let t=1/0,l=-1/0,r=1/0,a=-1/0;for(let o of e)t=Math.min(t,o.left),l=Math.max(l,o.left+o.width),r=Math.min(r,o.top),a=Math.max(a,o.top+o.height);return{xDomain:[t,l],yDomain:[r,a]}};var RectPlot_RectPlot=({data:e,config:t,...l})=>(0,r.jsx)(i.A,{...l,data:e,calculateDomains:calculateRectDomains,renderContent:l=>((e,t,l)=>{let{contentTop:i,contentLeft:d,xScale:n,yScale:f,invertYAxis:c,contentHeight:y}=e;return t.map((e,t)=>{let h=e.top,m=e.left,p=e.width,x=e.height;if(n&&(m=n(e.left),e.width>0)){let t=n(e.left+e.width);p=Math.abs(t-m),m=Math.min(m,t)}if(f){let t=f(e.top),l=f(e.top+e.height);h=Math.min(l,t),x=Math.abs(t-l)}else c&&(h=y-(e.top+e.height));return(0,r.jsx)(a.A,{x:d+m,y:i+h,width:p,height:x,fillColor:e.style?.fillColor??l?.fillColor??s.fillColor,strokeColor:e.style?.strokeColor??l?.strokeColor??s.strokeColor,strokeWidth:e.style?.strokeWidth??l?.strokeWidth??s.strokeWidth,strokeDasharray:e.style?.strokeDasharray??l?.strokeDasharray,borderRadius:e.style?.borderRadius??l?.borderRadius??s.borderRadius,opacity:e.style?.opacity??l?.opacity,fillOpacity:e.style?.fillOpacity??l?.fillOpacity,strokeOpacity:e.style?.strokeOpacity??l?.strokeOpacity,className:e.style?.className??l?.className,...o.h(l,t)},`rect-${t}`)})})(l,e,t)})},"./src/shapes/Rect/index.ts"(e,t,l){l.d(t,{A:()=>Rect_Rect});var r=l("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),a=l("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),o=l("./src/helpers/propertyUtils/propertyUtils.ts"),i=l("./src/components/SvgShape/index.ts"),s=l("./src/components/Tooltip/index.ts"),Rect_Rect=({id:e,x:t=0,y:l=0,width:d=0,height:n=0,borderRadius:f=0,fillColor:c,fillOpacity:y,strokeColor:h="black",strokeWidth:m=0,strokeOpacity:p,strokeDasharray:x,opacity:u,className:C,tooltipContent:g,isTooltipActive:b,tooltipStyle:S={},onClick:W,onContextMenu:k,onDoubleClick:v,onMouseDown:B,onMouseUp:M,onMouseEnter:R,onMouseLeave:$,onMouseMove:_,onMouseOver:w,onMouseOut:G,onFocus:j,onBlur:L})=>{let[T,D]=(0,a.useState)(null),P=m;2*m>Math.min(d,n)&&(P=Math.min(d,n)/2);let V={left:t+P/2,top:l+P/2,width:d-P,height:n-P},{borderRadiusTopLeft:A,borderRadiusTopRight:O,borderRadiusBottomLeft:E,borderRadiusBottomRight:Y}=o.S(f);return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(i.A,{id:e,ref:D,className:C,d:(({left:e,top:t,width:l,height:r,borderRadiusTopLeft:a,borderRadiusTopRight:o,borderRadiusBottomLeft:i,borderRadiusBottomRight:s})=>{let d=Math.min(.5*l,.5*r),n=Math.min(o,d),f=Math.min(s,d),c=Math.min(i,d),y=Math.min(a,d),h=Math.max(l-n-y,0),m=Math.max(l-c-f,0),p=Math.max(r-y-c,0),x=Math.max(r-n-f,0),u=`M ${e+y} ${t} h ${h} `,C=n?`a${n} ${n} 0 0 1 ${n} ${n} `:"",g=`v ${x} `,b=f?`a${f} ${f} 0 0 1 -${f} ${f} `:"",S=`h -${m} `,W=c?`a${c} ${c} 0 0 1 -${c} -${c} `:"",k=`v -${p} `,v=y?`a${y} ${y} 0 0 1 ${y} -${y} `:"";return`${u}${C}${g}${b}${S}${W}${k}${v} Z`})({...V,borderRadiusTopLeft:A,borderRadiusTopRight:O,borderRadiusBottomLeft:E,borderRadiusBottomRight:Y}),fill:c,fillOpacity:y,stroke:h,strokeWidth:P,strokeOpacity:p,strokeDasharray:x?.toString(),opacity:u,onClick:W,onContextMenu:k,onDoubleClick:v,onMouseDown:B,onMouseUp:M,onMouseEnter:R,onMouseLeave:$,onMouseMove:_,onMouseOver:w,onMouseOut:G,onFocus:j,onBlur:L}),null!=g&&!1!==g&&(0,r.jsx)(s.m,{active:b,anchor:T,tooltipStyle:S,children:g})]})}},"./src/stories/index.ts"(e,t,l){l.d(t,{r:()=>StoryActions});var r=l("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");function StoryActions({label:e,items:t,onSelect:l}){return(0,r.jsxs)("fieldset",{children:[(0,r.jsx)("legend",{children:e}),t.map((e,t)=>(0,r.jsx)("button",{type:"button",onClick:e=>l(t,e),children:e},t))]})}}}]);