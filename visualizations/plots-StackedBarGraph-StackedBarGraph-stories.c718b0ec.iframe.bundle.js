"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["3o"],{"./src/plots/StackedBarGraph/StackedBarGraph.stories.tsx"(e,a,t){t.r(a),t.d(a,{HorizontalStackedBarGraphWithGap:()=>S,HorizontalStackedBarGraphWithNegativeValues:()=>u,InteractiveStackedBarGraph:()=>x,ManySegmentsStackedBarGraph:()=>y,SimpleHorizontalStackedBarGraph:()=>h,SimpleVerticalStackedBarGraph:()=>n,StackedBarGraphWithBorderRadius:()=>m,StackedBarGraphWithCustomWidths:()=>p,StackedBarGraphWithGap:()=>g,StackedBarGraphWithLargeGap:()=>b,StackedBarGraphWithNegativeValues:()=>f,__namedExportsOrder:()=>k,default:()=>c});var r=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js");var o=t("./src/plots/RectPlot/index.ts"),i=t("./src/helpers/propertyUtils/propertyUtils.ts");let d={strokeColor:"black",strokeWidth:1,fillColor:"#3a86ff",defaultBarWidth:1,colorScale:["#3a86ff","#ff006e","#fb5607","#80b918","#8338ec","#ffbe0b"],gap:0};var StackedBarGraph_StackedBarGraph=e=>{let{config:a,vertical:t=!0,data:s,...l}=e,c=!1===e.vertical?e.data.map(e=>({...e,position:e.y,values:e.x})):e.data.map(e=>({...e,position:e.x,values:e.y})),n={...d,...a},h=n.defaultBarWidth??1,m=n.colorScale??d.colorScale,p=n.gap??0,f=c.flatMap(e=>{let a=e.barWidth??h,r=[];if(t){let t=e.values,o=0,d=(t.length-1)*p,s=t.reduce((e,a)=>e+Math.abs(a),0);t.forEach((l,c)=>{let h=l<0,f=Math.abs(l),u=Math.max(0,s>0?f*(s-d)/s:f),x=e.style,y=m[c%m.length];x={...x,fillColor:e.style?.fillColor??y??n.fillColor};let g=e.style?.borderRadius??n.borderRadius;if(void 0!==g){let e={...i.S(g)};if(c!==t.length-1&&(e.borderRadiusTopLeft=0,e.borderRadiusTopRight=0),0!==c&&(e.borderRadiusBottomLeft=0,e.borderRadiusBottomRight=0),h){let a=i.J({borderRadius:e,invertY:!0,invertX:!1});x={...x,borderRadius:a}}else x={...x,borderRadius:[e.borderRadiusTopLeft,e.borderRadiusTopRight,e.borderRadiusBottomRight,e.borderRadiusBottomLeft]}}let S=c>0?p:0,b=h?o-u-S:o+S;o+=h?-u-S:u+S,r.push({left:e.position,top:b,width:a,height:u,style:x})})}else{let t=e.values,o=0,d=(t.length-1)*p,s=t.reduce((e,a)=>e+Math.abs(a),0);t.forEach((l,c)=>{let h=l<0,f=Math.abs(l),u=Math.max(0,s>0?f*(s-d)/s:f),x=e.style,y=m[c%m.length];x={...x,fillColor:e.style?.fillColor??y??n.fillColor};let g=e.style?.borderRadius??n.borderRadius;if(void 0!==g){let e={...i.S(g)};if(c!==t.length-1&&(e.borderRadiusTopRight=0,e.borderRadiusBottomRight=0),0!==c&&(e.borderRadiusTopLeft=0,e.borderRadiusBottomLeft=0),h){let a=i.J({borderRadius:e,invertY:!1,invertX:!0});x={...x,borderRadius:a}}else x={...x,borderRadius:[e.borderRadiusTopLeft,e.borderRadiusTopRight,e.borderRadiusBottomRight,e.borderRadiusBottomLeft]}}let S=c>0?p:0,b=h?o-u-S:o+S;o+=h?-u-S:u+S,r.push({left:b,top:e.position,width:u,height:a,style:x})})}return r}),{...u}=l;return(0,r.jsx)(o.A,{data:f,config:n,...u})},s=t("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs"),l=t("./src/stories/index.ts");let Template=e=>{let a=!1===e.vertical?e.data.flatMap((e,a)=>e.x.map((e,t)=>`Bar ${a+1}, segment ${t+1}: ${e}`)):e.data.flatMap((e,a)=>e.y.map((e,t)=>`Bar ${a+1}, segment ${t+1}: ${e}`));return(0,r.jsxs)("div",{children:[(0,r.jsx)("svg",{role:"img","aria-label":"Stacked bar chart comparing component values by record",width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(StackedBarGraph_StackedBarGraph,{...e})}),e.config?.onClick&&(0,r.jsx)(l.r,{label:"Select a bar segment",items:a,onSelect:(a,t)=>e.config?.onClick?.({index:a,event:t})})]})};var c={title:"Plots/StackedBarGraph",component:StackedBarGraph_StackedBarGraph,parameters:{layout:"centered"},tags:["autodocs"]};let n={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x:0,y:[30,50,40]},{x:1,y:[25,45,30]},{x:2,y:[40,60,50]},{x:3,y:[20,40,25]},{x:4,y:[35,55,35]}],xScale:s.m().domain([-.5,4.5]),yScale:s.m().domain([0,200]),config:{strokeColor:"#333",strokeWidth:1,defaultBarWidth:.8,colorScale:["#3a86ff","#ff006e","#fb5607","#80b918","#8338ec"]},vertical:!0}},h={render:Template,args:{width:500,height:300,padding:[20,20,20,100],data:[{x:[30,50,40],y:0},{x:[25,45,30],y:1},{x:[40,60,50],y:2},{x:[20,40,25],y:3},{x:[35,55,35],y:4}],xScale:s.m().domain([0,200]),yScale:s.m().domain([-.5,4.5]),config:{strokeColor:"#333",strokeWidth:1,defaultBarWidth:.8,colorScale:["#3a86ff","#ff006e","#fb5607","#80b918","#8338ec"]},vertical:!1}},m={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x:0,y:[30,50,40]},{x:1,y:[25,45,30]},{x:2,y:[40,60,50]},{x:3,y:[20,40,25]},{x:4,y:[35,55,35]}],xScale:s.m().domain([-.5,4.5]),yScale:s.m().domain([0,200]),config:{strokeColor:"#333",strokeWidth:1,borderRadius:[5,5,0,0],defaultBarWidth:.8,colorScale:["#3a86ff","#ff006e","#fb5607","#80b918","#8338ec"]},vertical:!0}},p={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x:0,y:[30,50,40],barWidth:.5},{x:1,y:[25,45,30],barWidth:.7},{x:2,y:[40,60,50],barWidth:.9},{x:3,y:[20,40,25],barWidth:.6},{x:4,y:[35,55,35],barWidth:.8}],xScale:s.m().domain([-.5,4.5]),yScale:s.m().domain([0,200]),config:{strokeColor:"#333",strokeWidth:1,colorScale:["#e63946","#f77f00","#fcbf49","#06d6a0","#118ab2"]},vertical:!0}},f={render:Template,args:{width:500,height:400,padding:[30,20,20,40],data:[{x:0,y:[-30,-20,-40]},{x:1,y:[-25,-45,-15]},{x:2,y:[-10,-60,-30]},{x:3,y:[-20,-25,-35]},{x:4,y:[-15,-55,-25]}],xScale:s.m().domain([-.5,4.5]),yScale:s.m().domain([-150,50]),config:{strokeColor:"#333",strokeWidth:1,borderRadius:[5,5,0,0],defaultBarWidth:.8,colorScale:["#264653","#2a9d8f","#e9c46a","#f4a261","#e76f51"]},vertical:!0}},u={render:Template,args:{width:500,height:300,padding:[20,20,20,100],data:[{x:[-30,-20,-40],y:0},{x:[-25,-45,-15],y:1},{x:[-10,-60,-30],y:2},{x:[-20,-25,-35],y:3},{x:[-15,-55,-25],y:4}],xScale:s.m().domain([-150,50]),yScale:s.m().domain([-.5,4.5]),config:{strokeColor:"#333",strokeWidth:1,borderRadius:[0,5,5,0],defaultBarWidth:.8,colorScale:["#390099","#9e0059","#ff0054","#ff5400","#ffbd00"]},vertical:!1}},x={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x:0,y:[30,50,40]},{x:1,y:[25,45,30]},{x:2,y:[40,60,50]},{x:3,y:[20,40,25]},{x:4,y:[35,55,35]}],xScale:s.m().domain([-.5,4.5]),yScale:s.m().domain([0,200]),config:{strokeColor:"#333",strokeWidth:1,borderRadius:5,defaultBarWidth:.8,colorScale:["#3a86ff","#ff006e","#fb5607","#80b918","#8338ec"],onMouseEnter:({event:e,index:a})=>{let t=e.target;t.style.filter="brightness(1.2)",t.style.cursor="pointer"},onMouseLeave:({event:e})=>{e.target.style.filter="none"},onClick:({index:e})=>{alert(`Stacked bar segment ${e} clicked!`)}},vertical:!0}},y={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x:0,y:[10,15,20,12,8,25,18]},{x:1,y:[12,18,15,20,10,20,15]},{x:2,y:[8,25,18,15,12,22,20]}],xScale:s.m().domain([-.5,2.5]),yScale:s.m().domain([0,150]),config:{strokeColor:"#333",strokeWidth:.5,borderRadius:[3,3,0,0],defaultBarWidth:.6,colorScale:["#ff6b6b","#4ecdc4","#45b7d1","#f9ca24","#f0932b","#eb4d4b","#6c5ce7","#a29bfe"]},vertical:!0}},g={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x:0,y:[30,50,40]},{x:1,y:[25,45,30]},{x:2,y:[40,60,50]},{x:3,y:[20,40,25]},{x:4,y:[35,55,35]}],xScale:s.m().domain([-.5,4.5]),yScale:s.m().domain([0,220]),config:{strokeColor:"#333",strokeWidth:1,borderRadius:[5,5,0,0],defaultBarWidth:.8,gap:5,colorScale:["#3a86ff","#ff006e","#fb5607","#80b918","#8338ec"]},vertical:!0}},S={render:Template,args:{width:500,height:300,padding:[20,20,20,100],data:[{x:[30,50,40],y:0},{x:[25,45,30],y:1},{x:[40,60,50],y:2},{x:[20,40,25],y:3},{x:[35,55,35],y:4}],xScale:s.m().domain([0,220]),yScale:s.m().domain([-.5,4.5]),config:{strokeColor:"#333",strokeWidth:1,borderRadius:[0,5,5,0],defaultBarWidth:.8,gap:3,colorScale:["#3a86ff","#ff006e","#fb5607","#80b918","#8338ec"]},vertical:!1}},b={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x:0,y:[20,30,25]},{x:1,y:[15,35,20]},{x:2,y:[25,40,30]}],xScale:s.m().domain([-.5,2.5]),yScale:s.m().domain([0,140]),config:{strokeColor:"#333",strokeWidth:1,borderRadius:8,defaultBarWidth:.6,gap:10,colorScale:["#e63946","#f77f00","#fcbf49"]},vertical:!0}},k=["SimpleVerticalStackedBarGraph","SimpleHorizontalStackedBarGraph","StackedBarGraphWithBorderRadius","StackedBarGraphWithCustomWidths","StackedBarGraphWithNegativeValues","HorizontalStackedBarGraphWithNegativeValues","InteractiveStackedBarGraph","ManySegmentsStackedBarGraph","StackedBarGraphWithGap","HorizontalStackedBarGraphWithGap","StackedBarGraphWithLargeGap"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40],
    data: [
      { x: 0, y: [30, 50, 40] },
      { x: 1, y: [25, 45, 30] },
      { x: 2, y: [40, 60, 50] },
      { x: 3, y: [20, 40, 25] },
      { x: 4, y: [35, 55, 35] },
    ],
    xScale: scaleLinear().domain([-0.5, 4.5]),
    yScale: scaleLinear().domain([0, 200]),
    config: {
      strokeColor: "#333",
      strokeWidth: 1,
      defaultBarWidth: 0.8,
      colorScale: ['#3a86ff', '#ff006e', '#fb5607', '#80b918', '#8338ec']
    },
    vertical: true,
  },
}`,...n.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [20, 20, 20, 100],
    data: [
      { x: [30, 50, 40], y: 0 },
      { x: [25, 45, 30], y: 1 },
      { x: [40, 60, 50], y: 2 },
      { x: [20, 40, 25], y: 3 },
      { x: [35, 55, 35], y: 4 },
    ],
    xScale: scaleLinear().domain([0, 200]),
    yScale: scaleLinear().domain([-0.5, 4.5]),
    config: {
      strokeColor: "#333",
      strokeWidth: 1,
      defaultBarWidth: 0.8,
      colorScale: ['#3a86ff', '#ff006e', '#fb5607', '#80b918', '#8338ec']
    },
    vertical: false,
  },
}`,...h.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40],
    data: [
      { x: 0, y: [30, 50, 40] },
      { x: 1, y: [25, 45, 30] },
      { x: 2, y: [40, 60, 50] },
      { x: 3, y: [20, 40, 25] },
      { x: 4, y: [35, 55, 35] },
    ],
    xScale: scaleLinear().domain([-0.5, 4.5]),
    yScale: scaleLinear().domain([0, 200]),
    config: {
      strokeColor: "#333",
      strokeWidth: 1,
      borderRadius: [5, 5, 0, 0],
      defaultBarWidth: 0.8,
      colorScale: ['#3a86ff', '#ff006e', '#fb5607', '#80b918', '#8338ec']
    },
    vertical: true,
  },
}`,...m.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40],
    data: [
      { x: 0, y: [30, 50, 40], barWidth: 0.5 },
      { x: 1, y: [25, 45, 30], barWidth: 0.7 },
      { x: 2, y: [40, 60, 50], barWidth: 0.9 },
      { x: 3, y: [20, 40, 25], barWidth: 0.6 },
      { x: 4, y: [35, 55, 35], barWidth: 0.8 },
    ],
    xScale: scaleLinear().domain([-0.5, 4.5]),
    yScale: scaleLinear().domain([0, 200]),
    config: {
      strokeColor: "#333",
      strokeWidth: 1,
      colorScale: ['#e63946', '#f77f00', '#fcbf49', '#06d6a0', '#118ab2']
    },
    vertical: true,
  },
}`,...p.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 400,
    padding: [30, 20, 20, 40],
    data: [
      { x: 0, y: [-30, -20, -40] },
      { x: 1, y: [-25, -45, -15] },
      { x: 2, y: [-10, -60, -30] },
      { x: 3, y: [-20, -25, -35] },
      { x: 4, y: [-15, -55, -25] },
    ],
    xScale: scaleLinear().domain([-0.5, 4.5]),
    yScale: scaleLinear().domain([-150, 50]),
    config: {
      strokeColor: "#333",
      strokeWidth: 1,
      borderRadius: [5, 5, 0, 0],
      defaultBarWidth: 0.8,
      colorScale: ['#264653', '#2a9d8f', '#e9c46a', '#f4a261', '#e76f51']
    },
    vertical: true,
  },
}`,...f.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [20, 20, 20, 100],
    data: [
      { x: [-30, -20, -40], y: 0 },
      { x: [-25, -45, -15], y: 1 },
      { x: [-10, -60, -30], y: 2 },
      { x: [-20, -25, -35], y: 3 },
      { x: [-15, -55, -25], y: 4 },
    ],
    xScale: scaleLinear().domain([-150, 50]),
    yScale: scaleLinear().domain([-0.5, 4.5]),
    config: {
      strokeColor: "#333",
      strokeWidth: 1,
      borderRadius: [0, 5, 5, 0],
      defaultBarWidth: 0.8,
      colorScale: ['#390099', '#9e0059', '#ff0054', '#ff5400', '#ffbd00']
    },
    vertical: false,
  },
}`,...u.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40],
    data: [
      { x: 0, y: [30, 50, 40] },
      { x: 1, y: [25, 45, 30] },
      { x: 2, y: [40, 60, 50] },
      { x: 3, y: [20, 40, 25] },
      { x: 4, y: [35, 55, 35] },
    ],
    xScale: scaleLinear().domain([-0.5, 4.5]),
    yScale: scaleLinear().domain([0, 200]),
    config: {
      strokeColor: "#333",
      strokeWidth: 1,
      borderRadius: 5,
      defaultBarWidth: 0.8,
      colorScale: ['#3a86ff', '#ff006e', '#fb5607', '#80b918', '#8338ec'],
      onMouseEnter: ({ event, index }) => {
        const target = event.target as SVGPathElement;
        target.style.filter = "brightness(1.2)";
        target.style.cursor = "pointer";
      },
      onMouseLeave: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.filter = "none";
      },
      onClick: ({ index }) => {
        alert(\`Stacked bar segment $\{index} clicked!\`);
      },
    },
    vertical: true,
  },
}`,...x.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40],
    data: [
      { x: 0, y: [10, 15, 20, 12, 8, 25, 18] },
      { x: 1, y: [12, 18, 15, 20, 10, 20, 15] },
      { x: 2, y: [8, 25, 18, 15, 12, 22, 20] },
    ],
    xScale: scaleLinear().domain([-0.5, 2.5]),
    yScale: scaleLinear().domain([0, 150]),
    config: {
      strokeColor: "#333",
      strokeWidth: 0.5,
      borderRadius: [3, 3, 0, 0],
      defaultBarWidth: 0.6,
      colorScale: [
        '#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24',
        '#f0932b', '#eb4d4b', '#6c5ce7', '#a29bfe'
      ]
    },
    vertical: true,
  },
}`,...y.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40],
    data: [
      { x: 0, y: [30, 50, 40] },
      { x: 1, y: [25, 45, 30] },
      { x: 2, y: [40, 60, 50] },
      { x: 3, y: [20, 40, 25] },
      { x: 4, y: [35, 55, 35] },
    ],
    xScale: scaleLinear().domain([-0.5, 4.5]),
    yScale: scaleLinear().domain([0, 220]),
    config: {
      strokeColor: "#333",
      strokeWidth: 1,
      borderRadius: [5, 5, 0, 0],
      defaultBarWidth: 0.8,
      gap: 5,
      colorScale: ['#3a86ff', '#ff006e', '#fb5607', '#80b918', '#8338ec']
    },
    vertical: true,
  },
}`,...g.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [20, 20, 20, 100],
    data: [
      { x: [30, 50, 40], y: 0 },
      { x: [25, 45, 30], y: 1 },
      { x: [40, 60, 50], y: 2 },
      { x: [20, 40, 25], y: 3 },
      { x: [35, 55, 35], y: 4 },
    ],
    xScale: scaleLinear().domain([0, 220]),
    yScale: scaleLinear().domain([-0.5, 4.5]),
    config: {
      strokeColor: "#333",
      strokeWidth: 1,
      borderRadius: [0, 5, 5, 0],
      defaultBarWidth: 0.8,
      gap: 3,
      colorScale: ['#3a86ff', '#ff006e', '#fb5607', '#80b918', '#8338ec']
    },
    vertical: false,
  },
}`,...S.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40],
    data: [
      { x: 0, y: [20, 30, 25] },
      { x: 1, y: [15, 35, 20] },
      { x: 2, y: [25, 40, 30] },
    ],
    xScale: scaleLinear().domain([-0.5, 2.5]),
    yScale: scaleLinear().domain([0, 140]),
    config: {
      strokeColor: "#333",
      strokeWidth: 1,
      borderRadius: 8,
      defaultBarWidth: 0.6,
      gap: 10,
      colorScale: ['#e63946', '#f77f00', '#fcbf49']
    },
    vertical: true,
  },
}`,...b.parameters?.docs?.source}}}},"./src/plots/CartesianPlot/index.ts"(e,a,t){t.d(a,{A:()=>CartesianPlot_CartesianPlot});var r=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),i=t("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs");function generateScale({userScale:e,min:a,max:t,dataExtent:r,range:o,invert:d=!1}){if(e){let i=e.copy(),s=e.domain();if((0===s.length||2===s.length&&0===s[0]&&1===s[1])&&(i=i.domain(r)),void 0!==a||void 0!==t){let e=i.domain(),r=[void 0!==a?a:e[0],void 0!==t?t:e[e.length-1]];i=i.domain(r)}let l=d?[o[1],o[0]]:o,c=i.domain();if(c.length>2){let e=i.copy();return e.domain([c[0],c[c.length-1]]),e.range(l),i.range(c.map(a=>e(a)))}return i.range(l)}if(void 0!==a||void 0!==t){let e=void 0!==a?a:r[0],s=void 0!==t?t:r[1],l=d?[o[1],o[0]]:o;return i.m().domain([e,s]).range(l)}return null}function generateScales(e,a,t,r,o,i,d=[0,1],s=[0,1],l=100,c=100,n=!1){return{xScale:generateScale({userScale:e,min:t,max:r,dataExtent:d,range:[0,l]}),yScale:generateScale({userScale:a,min:o,max:i,dataExtent:s,range:[0,c],invert:!n})}}var d=t("./src/plots/Plot/index.ts");function CartesianContent({bounds:e,xScale:a,yScale:t,xMin:r,xMax:i,yMin:d,yMax:s,invertYAxis:l=!1,data:c,calculateDomains:n,renderContent:h}){let{contentWidth:m,contentHeight:p}=e,f=(0,o.useMemo)(()=>{let{xDomain:e,yDomain:o}=n(c);return generateScales(a,t,r,i,d,s,e,o,m,p,l)},[n,c,a,t,r,i,d,s,m,p,l]);return h({...e,...f,invertYAxis:l})}var CartesianPlot_CartesianPlot=function CartesianPlot({data:e,calculateDomains:a,renderContent:t,xScale:o,yScale:i,xMin:s,xMax:l,yMin:c,yMax:n,invertYAxis:h,...m}){return(0,r.jsx)(d.A,{...m,renderContent:d=>(0,r.jsx)(CartesianContent,{bounds:d,data:e,calculateDomains:a,renderContent:t,xScale:o,yScale:i,xMin:s,xMax:l,yMin:c,yMax:n,invertYAxis:h})})}},"./src/plots/RectPlot/index.ts"(e,a,t){t.d(a,{A:()=>RectPlot_RectPlot});var r=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js");var o=t("./src/shapes/Rect/index.ts"),i=t("./src/types/events/events.ts"),d=t("./src/plots/CartesianPlot/index.ts");let s={strokeColor:"black",strokeWidth:1,fillColor:"red"},calculateRectDomains=e=>{if(0===e.length)return{xDomain:[0,1],yDomain:[0,1]};let a=1/0,t=-1/0,r=1/0,o=-1/0;for(let i of e)a=Math.min(a,i.left),t=Math.max(t,i.left+i.width),r=Math.min(r,i.top),o=Math.max(o,i.top+i.height);return{xDomain:[a,t],yDomain:[r,o]}};var RectPlot_RectPlot=({data:e,config:a,...t})=>(0,r.jsx)(d.A,{...t,data:e,calculateDomains:calculateRectDomains,renderContent:t=>((e,a,t)=>{let{contentTop:d,contentLeft:l,xScale:c,yScale:n,invertYAxis:h,contentHeight:m}=e;return a.map((e,a)=>{let p=e.top,f=e.left,u=e.width,x=e.height;if(c&&(f=c(e.left),e.width>0)){let a=c(e.left+e.width);u=Math.abs(a-f),f=Math.min(f,a)}if(n){let a=n(e.top),t=n(e.top+e.height);p=Math.min(t,a),x=Math.abs(a-t)}else h&&(p=m-(e.top+e.height));return(0,r.jsx)(o.A,{x:l+f,y:d+p,width:u,height:x,fillColor:e.style?.fillColor??t?.fillColor??s.fillColor,strokeColor:e.style?.strokeColor??t?.strokeColor??s.strokeColor,strokeWidth:e.style?.strokeWidth??t?.strokeWidth??s.strokeWidth,strokeDasharray:e.style?.strokeDasharray??t?.strokeDasharray,borderRadius:e.style?.borderRadius??t?.borderRadius??s.borderRadius,opacity:e.style?.opacity??t?.opacity,fillOpacity:e.style?.fillOpacity??t?.fillOpacity,strokeOpacity:e.style?.strokeOpacity??t?.strokeOpacity,className:e.style?.className??t?.className,...i.h(t,a)},`rect-${a}`)})})(t,e,a)})},"./src/shapes/Rect/index.ts"(e,a,t){t.d(a,{A:()=>Rect_Rect});var r=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),i=t("./src/helpers/propertyUtils/propertyUtils.ts"),d=t("./src/components/SvgShape/index.ts"),s=t("./src/components/Tooltip/index.ts"),Rect_Rect=({id:e,x:a=0,y:t=0,width:l=0,height:c=0,borderRadius:n=0,fillColor:h,fillOpacity:m,strokeColor:p="black",strokeWidth:f=0,strokeOpacity:u,strokeDasharray:x,opacity:y,className:g,tooltipContent:S,isTooltipActive:b,tooltipStyle:k={},onClick:v,onContextMenu:W,onDoubleClick:R,onMouseDown:B,onMouseUp:C,onMouseEnter:M,onMouseLeave:G,onMouseMove:$,onMouseOver:L,onMouseOut:_,onFocus:w,onBlur:T})=>{let[j,P]=(0,o.useState)(null),D=f;2*f>Math.min(l,c)&&(D=Math.min(l,c)/2);let A={left:a+D/2,top:t+D/2,width:l-D,height:c-D},{borderRadiusTopLeft:O,borderRadiusTopRight:E,borderRadiusBottomLeft:z,borderRadiusBottomRight:N}=i.S(n);return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(d.A,{id:e,ref:P,className:g,d:(({left:e,top:a,width:t,height:r,borderRadiusTopLeft:o,borderRadiusTopRight:i,borderRadiusBottomLeft:d,borderRadiusBottomRight:s})=>{let l=Math.min(.5*t,.5*r),c=Math.min(i,l),n=Math.min(s,l),h=Math.min(d,l),m=Math.min(o,l),p=Math.max(t-c-m,0),f=Math.max(t-h-n,0),u=Math.max(r-m-h,0),x=Math.max(r-c-n,0),y=`M ${e+m} ${a} h ${p} `,g=c?`a${c} ${c} 0 0 1 ${c} ${c} `:"",S=`v ${x} `,b=n?`a${n} ${n} 0 0 1 -${n} ${n} `:"",k=`h -${f} `,v=h?`a${h} ${h} 0 0 1 -${h} -${h} `:"",W=`v -${u} `,R=m?`a${m} ${m} 0 0 1 ${m} -${m} `:"";return`${y}${g}${S}${b}${k}${v}${W}${R} Z`})({...A,borderRadiusTopLeft:O,borderRadiusTopRight:E,borderRadiusBottomLeft:z,borderRadiusBottomRight:N}),fill:h,fillOpacity:m,stroke:p,strokeWidth:D,strokeOpacity:u,strokeDasharray:x?.toString(),opacity:y,onClick:v,onContextMenu:W,onDoubleClick:R,onMouseDown:B,onMouseUp:C,onMouseEnter:M,onMouseLeave:G,onMouseMove:$,onMouseOver:L,onMouseOut:_,onFocus:w,onBlur:T}),null!=S&&!1!==S&&(0,r.jsx)(s.m,{active:b,anchor:j,tooltipStyle:k,children:S})]})}},"./src/stories/index.ts"(e,a,t){t.d(a,{r:()=>StoryActions});var r=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");function StoryActions({label:e,items:a,onSelect:t}){return(0,r.jsxs)("fieldset",{children:[(0,r.jsx)("legend",{children:e}),a.map((e,a)=>(0,r.jsx)("button",{type:"button",onClick:e=>t(a,e),children:e},a))]})}}}]);