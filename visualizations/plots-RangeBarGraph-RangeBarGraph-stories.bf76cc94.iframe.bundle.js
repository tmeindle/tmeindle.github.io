"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["n"],{"./src/plots/RangeBarGraph/RangeBarGraph.stories.tsx"(e,t,l){l.r(t),l.d(t,{HorizontalRangeBars:()=>d,HorizontalRangeBarsWithSpacedIntervals:()=>y,RangeBarsWithNegativeValues:()=>f,VerticalRangeBars:()=>n,VerticalRangeBarsWithSpacedIntervals:()=>c,__namedExportsOrder:()=>h,default:()=>i});var a=l("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");l("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js");var r=l("./src/plots/RectPlot/index.ts");let o={strokeColor:"black",strokeWidth:1,fillColor:"#3a86ff",barWidth:1};var RangeBarGraph_RangeBarGraph=({data:e,config:t,vertical:l=!0,...s})=>{let i={...o,...t},n=i.barWidth??1,d=e.map(e=>{if(l){let t=e.y1,l=e.y2??0,a=Math.min(t,l),r=Math.abs(l-t);return{left:e.x1,top:a,width:n,height:r,style:e.style}}{let t=e.x1,l=e.x2??0,a=Math.min(t,l),r=Math.abs(l-t);return{left:a,top:e.y1,width:r,height:n,style:e.style}}});return(0,a.jsx)(r.A,{data:d,config:i,...s})},s=l("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs");let Template=e=>{let t=!1!==e.vertical;return(0,a.jsxs)("figure",{children:[(0,a.jsxs)("svg",{role:"img","aria-label":t?"Vertical interval chart by X position":"Horizontal interval chart by Y position",width:(e.width??500)+20,height:(e.height??300)+20,children:[(0,a.jsx)("desc",{children:"Each bar joins two interval endpoints. Positions and endpoint values are listed in the caption."}),(0,a.jsx)(RangeBarGraph_RangeBarGraph,{...e})]}),(0,a.jsxs)("figcaption",{children:[(0,a.jsx)("p",{children:"Interval values"}),(0,a.jsx)("ol",{children:e.data.map((e,l)=>(0,a.jsx)("li",{children:t?`At X position ${e.x1}, Y runs from ${e.y1} to ${e.y2??0}.`:`At Y position ${e.y1}, X runs from ${e.x1} to ${e.x2??0}.`},l))})]})]})};var i={title:"Plots/RangeBarGraph",component:RangeBarGraph_RangeBarGraph,parameters:{layout:"centered"},tags:["autodocs"]};let n={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x1:0,y1:20,y2:120,style:{fillColor:"#3a86ff"}},{x1:1,y1:85,y2:150,style:{fillColor:"#ff006e"}},{x1:2,y1:50,y2:200,style:{fillColor:"#fb5607"}},{x1:3,y1:65,y2:100,style:{fillColor:"#80b918"}},{x1:4,y1:110,y2:180,style:{fillColor:"#8338ec"}},{x1:5,y1:95,y2:95,style:{fillColor:"#ffbe0b"}},{x1:6,y1:150,style:{fillColor:"#f72585"}}],xScale:s.m().domain([-.5,6.5]),yScale:s.m().domain([0,220]),config:{strokeColor:"#333",strokeWidth:1,barWidth:.8},vertical:!0}},d={render:Template,args:{width:500,height:300,padding:[20,20,20,100],data:[{y1:0,x1:20,x2:120,style:{fillColor:"#3a86ff"}},{y1:1,x1:85,x2:150,style:{fillColor:"#ff006e"}},{y1:2,x1:50,x2:200,style:{fillColor:"#fb5607"}},{y1:3,x1:65,x2:100,style:{fillColor:"#80b918"}},{y1:4,x1:110,x2:180,style:{fillColor:"#8338ec"}},{y1:5,x1:95,x2:95,style:{fillColor:"#ffbe0b"}},{y1:6,x1:150,style:{fillColor:"#f72585"}}],xScale:s.m().domain([0,220]),yScale:s.m().domain([-.5,6.5]),config:{strokeColor:"#333",strokeWidth:1,barWidth:.8},vertical:!1}},c={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x1:0,y1:20,y2:120,style:{fillColor:"#3a86ff"}},{x1:1,y1:85,y2:150,style:{fillColor:"#ff006e"}},{x1:2,y1:50,y2:200,style:{fillColor:"#fb5607"}},{x1:3,y1:65,y2:100,style:{fillColor:"#80b918"}},{x1:4,y1:110,y2:180,style:{fillColor:"#8338ec"}}],xScale:s.m().domain([0,5]),yScale:s.m().domain([0,220]),config:{strokeColor:"#333",strokeWidth:1,barWidth:.8},vertical:!0}},y={render:Template,args:{width:500,height:300,padding:[20,20,20,40],data:[{y1:0,x1:20,x2:120,style:{fillColor:"#3a86ff"}},{y1:1,x1:85,x2:150,style:{fillColor:"#ff006e"}},{y1:2,x1:50,x2:200,style:{fillColor:"#fb5607"}},{y1:3,x1:65,x2:100,style:{fillColor:"#80b918"}},{y1:4,x1:110,x2:180,style:{fillColor:"#8338ec"}}],xScale:s.m().domain([0,220]),yScale:s.m().domain([0,5]),config:{strokeColor:"#333",strokeWidth:1,barWidth:.8},vertical:!1}},f={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x1:0,y1:120,y2:20,style:{fillColor:"#3a86ff"}},{x1:1,y1:85,y2:-50,style:{fillColor:"#ff006e"}},{x1:2,y1:0,y2:150,style:{fillColor:"#fb5607"}},{x1:3,y1:-65,y2:65,style:{fillColor:"#80b918"}},{x1:4,y1:110,y2:80,style:{fillColor:"#8338ec"}}],xScale:s.m().domain([-.5,4.5]),yScale:s.m().domain([-100,200]),config:{strokeColor:"#333",strokeWidth:1,barWidth:.8},vertical:!0}},h=["VerticalRangeBars","HorizontalRangeBars","VerticalRangeBarsWithSpacedIntervals","HorizontalRangeBarsWithSpacedIntervals","RangeBarsWithNegativeValues"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40],
    data: [
      { x1: 0, y1: 20, y2: 120, style: { fillColor: "#3a86ff" } },
      { x1: 1, y1: 85, y2: 150, style: { fillColor: "#ff006e" } },
      { x1: 2, y1: 50, y2: 200, style: { fillColor: "#fb5607" } },
      { x1: 3, y1: 65, y2: 100, style: { fillColor: "#80b918" } },
      { x1: 4, y1: 110, y2: 180, style: { fillColor: "#8338ec" } },
      { x1: 5, y1: 95, y2: 95, style: { fillColor: "#ffbe0b" } }, // zero-length bar
      { x1: 6, y1: 150, style: { fillColor: "#f72585" } }, // y2 omitted, should go to 0
    ],
    xScale: scaleLinear().domain([-0.5, 6.5]),
    yScale: scaleLinear().domain([0, 220]),
    config: {
      strokeColor: "#333",
      strokeWidth: 1,
      barWidth: 0.8,
    },
    vertical: true,
  },
}`,...n.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [20, 20, 20, 100],
    data: [
      { y1: 0, x1: 20, x2: 120, style: { fillColor: "#3a86ff" } },
      { y1: 1, x1: 85, x2: 150, style: { fillColor: "#ff006e" } },
      { y1: 2, x1: 50, x2: 200, style: { fillColor: "#fb5607" } },
      { y1: 3, x1: 65, x2: 100, style: { fillColor: "#80b918" } },
      { y1: 4, x1: 110, x2: 180, style: { fillColor: "#8338ec" } },
      { y1: 5, x1: 95, x2: 95, style: { fillColor: "#ffbe0b" } }, // zero-length bar
      { y1: 6, x1: 150, style: { fillColor: "#f72585" } }, // x2 omitted, should go to 0
    ],
    xScale: scaleLinear().domain([0, 220]),
    yScale: scaleLinear().domain([-0.5, 6.5]),
    config: {
      strokeColor: "#333",
      strokeWidth: 1,
      barWidth: 0.8,
    },
    vertical: false,
  },
}`,...d.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40],
    data: [
      { x1: 0, y1: 20, y2: 120, style: { fillColor: "#3a86ff" } },
      { x1: 1, y1: 85, y2: 150, style: { fillColor: "#ff006e" } },
      { x1: 2, y1: 50, y2: 200, style: { fillColor: "#fb5607" } },
      { x1: 3, y1: 65, y2: 100, style: { fillColor: "#80b918" } },
      { x1: 4, y1: 110, y2: 180, style: { fillColor: "#8338ec" } },
    ],
    xScale: scaleLinear().domain([0, 5]),
    yScale: scaleLinear().domain([0, 220]),
    config: {
      strokeColor: "#333",
      strokeWidth: 1,
      barWidth: 0.8,
    },
    vertical: true,
  },
}`,...c.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [20, 20, 20, 40],
    data: [
      { y1: 0, x1: 20, x2: 120, style: { fillColor: "#3a86ff" } },
      { y1: 1, x1: 85, x2: 150, style: { fillColor: "#ff006e" } },
      { y1: 2, x1: 50, x2: 200, style: { fillColor: "#fb5607" } },
      { y1: 3, x1: 65, x2: 100, style: { fillColor: "#80b918" } },
      { y1: 4, x1: 110, x2: 180, style: { fillColor: "#8338ec" } },
    ],
    xScale: scaleLinear().domain([0, 220]),
    yScale: scaleLinear().domain([0, 5]),
    config: {
      strokeColor: "#333",
      strokeWidth: 1,
      barWidth: 0.8,
    },
    vertical: false,
  },
}`,...y.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40],
    data: [
      { x1: 0, y1: 120, y2: 20, style: { fillColor: "#3a86ff" } }, // reversed
      { x1: 1, y1: 85, y2: -50, style: { fillColor: "#ff006e" } }, // negative
      { x1: 2, y1: 0, y2: 150, style: { fillColor: "#fb5607" } },
      { x1: 3, y1: -65, y2: 65, style: { fillColor: "#80b918" } },
      { x1: 4, y1: 110, y2: 80, style: { fillColor: "#8338ec" } },
    ],
    xScale: scaleLinear().domain([-0.5, 4.5]),
    yScale: scaleLinear().domain([-100, 200]),
    config: {
      strokeColor: "#333",
      strokeWidth: 1,
      barWidth: 0.8,
    },
    vertical: true,
  },
}`,...f.parameters?.docs?.source}}}},"./src/plots/CartesianPlot/index.ts"(e,t,l){l.d(t,{A:()=>CartesianPlot_CartesianPlot});var a=l("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),r=l("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),o=l("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs");function generateScale({userScale:e,min:t,max:l,dataExtent:a,range:r,invert:s=!1}){if(e){let o=e.copy(),i=e.domain();if((0===i.length||2===i.length&&0===i[0]&&1===i[1])&&(o=o.domain(a)),void 0!==t||void 0!==l){let e=o.domain(),a=[void 0!==t?t:e[0],void 0!==l?l:e[e.length-1]];o=o.domain(a)}let n=s?[r[1],r[0]]:r,d=o.domain();if(d.length>2){let e=o.copy();return e.domain([d[0],d[d.length-1]]),e.range(n),o.range(d.map(t=>e(t)))}return o.range(n)}if(void 0!==t||void 0!==l){let e=void 0!==t?t:a[0],i=void 0!==l?l:a[1],n=s?[r[1],r[0]]:r;return o.m().domain([e,i]).range(n)}return null}function generateScales(e,t,l,a,r,o,s=[0,1],i=[0,1],n=100,d=100,c=!1){return{xScale:generateScale({userScale:e,min:l,max:a,dataExtent:s,range:[0,n]}),yScale:generateScale({userScale:t,min:r,max:o,dataExtent:i,range:[0,d],invert:!c})}}var s=l("./src/plots/Plot/index.ts");function CartesianContent({bounds:e,xScale:t,yScale:l,xMin:a,xMax:o,yMin:s,yMax:i,invertYAxis:n=!1,data:d,calculateDomains:c,renderContent:y}){let{contentWidth:f,contentHeight:h}=e,m=(0,r.useMemo)(()=>{let{xDomain:e,yDomain:r}=c(d);return generateScales(t,l,a,o,s,i,e,r,f,h,n)},[c,d,t,l,a,o,s,i,f,h,n]);return y({...e,...m,invertYAxis:n})}var CartesianPlot_CartesianPlot=function CartesianPlot({data:e,calculateDomains:t,renderContent:l,xScale:r,yScale:o,xMin:i,xMax:n,yMin:d,yMax:c,invertYAxis:y,...f}){return(0,a.jsx)(s.A,{...f,renderContent:s=>(0,a.jsx)(CartesianContent,{bounds:s,data:e,calculateDomains:t,renderContent:l,xScale:r,yScale:o,xMin:i,xMax:n,yMin:d,yMax:c,invertYAxis:y})})}},"./src/plots/RectPlot/index.ts"(e,t,l){l.d(t,{A:()=>RectPlot_RectPlot});var a=l("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");l("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js");var r=l("./src/shapes/Rect/index.ts"),o=l("./src/types/events/events.ts"),s=l("./src/plots/CartesianPlot/index.ts");let i={strokeColor:"black",strokeWidth:1,fillColor:"red"},calculateRectDomains=e=>{if(0===e.length)return{xDomain:[0,1],yDomain:[0,1]};let t=1/0,l=-1/0,a=1/0,r=-1/0;for(let o of e)t=Math.min(t,o.left),l=Math.max(l,o.left+o.width),a=Math.min(a,o.top),r=Math.max(r,o.top+o.height);return{xDomain:[t,l],yDomain:[a,r]}};var RectPlot_RectPlot=({data:e,config:t,...l})=>(0,a.jsx)(s.A,{...l,data:e,calculateDomains:calculateRectDomains,renderContent:l=>((e,t,l)=>{let{contentTop:s,contentLeft:n,xScale:d,yScale:c,invertYAxis:y,contentHeight:f}=e;return t.map((e,t)=>{let h=e.top,m=e.left,x=e.width,p=e.height;if(d&&(m=d(e.left),e.width>0)){let t=d(e.left+e.width);x=Math.abs(t-m),m=Math.min(m,t)}if(c){let t=c(e.top),l=c(e.top+e.height);h=Math.min(l,t),p=Math.abs(t-l)}else y&&(h=f-(e.top+e.height));return(0,a.jsx)(r.A,{x:n+m,y:s+h,width:x,height:p,fillColor:e.style?.fillColor??l?.fillColor??i.fillColor,strokeColor:e.style?.strokeColor??l?.strokeColor??i.strokeColor,strokeWidth:e.style?.strokeWidth??l?.strokeWidth??i.strokeWidth,strokeDasharray:e.style?.strokeDasharray??l?.strokeDasharray,borderRadius:e.style?.borderRadius??l?.borderRadius??i.borderRadius,opacity:e.style?.opacity??l?.opacity,fillOpacity:e.style?.fillOpacity??l?.fillOpacity,strokeOpacity:e.style?.strokeOpacity??l?.strokeOpacity,className:e.style?.className??l?.className,...o.h(l,t)},`rect-${t}`)})})(l,e,t)})},"./src/shapes/Rect/index.ts"(e,t,l){l.d(t,{A:()=>Rect_Rect});var a=l("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),r=l("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),o=l("./src/helpers/propertyUtils/propertyUtils.ts"),s=l("./src/components/SvgShape/index.ts"),i=l("./src/components/Tooltip/index.ts"),Rect_Rect=({id:e,x:t=0,y:l=0,width:n=0,height:d=0,borderRadius:c=0,fillColor:y,fillOpacity:f,strokeColor:h="black",strokeWidth:m=0,strokeOpacity:x,strokeDasharray:p,opacity:u,className:g,tooltipContent:C,isTooltipActive:b,tooltipStyle:v={},onClick:k,onContextMenu:S,onDoubleClick:M,onMouseDown:R,onMouseUp:$,onMouseEnter:W,onMouseLeave:_,onMouseMove:j,onMouseOver:w,onMouseOut:B,onFocus:P,onBlur:D})=>{let[T,A]=(0,r.useState)(null),L=m;2*m>Math.min(n,d)&&(L=Math.min(n,d)/2);let O={left:t+L/2,top:l+L/2,width:n-L,height:d-L},{borderRadiusTopLeft:z,borderRadiusTopRight:G,borderRadiusBottomLeft:V,borderRadiusBottomRight:N}=o.S(c);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(s.A,{id:e,ref:A,className:g,d:(({left:e,top:t,width:l,height:a,borderRadiusTopLeft:r,borderRadiusTopRight:o,borderRadiusBottomLeft:s,borderRadiusBottomRight:i})=>{let n=Math.min(.5*l,.5*a),d=Math.min(o,n),c=Math.min(i,n),y=Math.min(s,n),f=Math.min(r,n),h=Math.max(l-d-f,0),m=Math.max(l-y-c,0),x=Math.max(a-f-y,0),p=Math.max(a-d-c,0),u=`M ${e+f} ${t} h ${h} `,g=d?`a${d} ${d} 0 0 1 ${d} ${d} `:"",C=`v ${p} `,b=c?`a${c} ${c} 0 0 1 -${c} ${c} `:"",v=`h -${m} `,k=y?`a${y} ${y} 0 0 1 -${y} -${y} `:"",S=`v -${x} `,M=f?`a${f} ${f} 0 0 1 ${f} -${f} `:"";return`${u}${g}${C}${b}${v}${k}${S}${M} Z`})({...O,borderRadiusTopLeft:z,borderRadiusTopRight:G,borderRadiusBottomLeft:V,borderRadiusBottomRight:N}),fill:y,fillOpacity:f,stroke:h,strokeWidth:L,strokeOpacity:x,strokeDasharray:p?.toString(),opacity:u,onClick:k,onContextMenu:S,onDoubleClick:M,onMouseDown:R,onMouseUp:$,onMouseEnter:W,onMouseLeave:_,onMouseMove:j,onMouseOver:w,onMouseOut:B,onFocus:P,onBlur:D}),null!=C&&!1!==C&&(0,a.jsx)(i.m,{active:b,anchor:T,tooltipStyle:v,children:C})]})}}}]);