"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["n"],{"./src/plots/RangeBarGraph/RangeBarGraph.stories.tsx"(e,t,a){a.r(t),a.d(t,{HorizontalRangeBars:()=>h,HorizontalRangeBarsWithSpacedIntervals:()=>x,RangeBarsWithNegativeValues:()=>u,VerticalRangeBars:()=>f,VerticalRangeBarsWithSpacedIntervals:()=>p,WithLabelLayer:()=>g,__namedExportsOrder:()=>m,default:()=>y});var r=a("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs"),l=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=a("./src/plots/RectPlot/index.ts"),s=a("./src/hooks/useBarIntervals/index.ts");function getRangeBarLayout(e){return s.Y(e,getRangeBarIntervals(e))}function getRangeBarIntervals(e){let t=e.config?.barWidth;return!1===e.vertical?e.data.map((e,a)=>({datum:e,index:a,category:e.y1,barWidth:t,start:e.x1,end:e.x2??0})):e.data.map((e,a)=>({datum:e,index:a,category:e.x1,barWidth:t,start:e.y1,end:e.y2??0}))}var i=a("./src/types/events/events.ts");let n={strokeColor:"black",strokeWidth:1,fillColor:"#3a86ff"};var RangeBarGraph_RangeBarGraph=function RangeBarGraph(e){let{config:t}=e,a=getRangeBarIntervals(e),r=s.L(e,a).map(e=>({...e,style:e.datum.style})),c=i.G(t,e=>{let{datum:t,start:r,end:l}=a[e];return{datum:t,index:e,start:r,end:l}}),d={...n,...t};return(0,l.jsx)(o._,{...e,data:r,config:{...d,...c}})},c=a("./src/helpers/getRectLabel/getRectLabel.ts");function useRangeBarLabels(e){return s.L(e,getRangeBarIntervals(e)).filter(({width:e,height:t})=>e>0&&t>0).map(t=>c.j(t,e))}function Template(e){let{vertical:t,width:a,height:r}=e,o=!1!==t,s=new Map;return(0,l.jsxs)("figure",{children:[(0,l.jsxs)("svg",{role:"img","aria-label":o?"Vertical interval chart by X position":"Horizontal interval chart by Y position",width:(a??500)+20,height:(r??300)+20,children:[(0,l.jsx)("desc",{children:"Each bar joins two interval endpoints. Positions and endpoint values are listed in the caption."}),(0,l.jsx)(RangeBarGraph_RangeBarGraph,{...e})]}),(0,l.jsxs)("figcaption",{children:[(0,l.jsx)("p",{children:"Interval values"}),(0,l.jsx)("ol",{children:getRangeBarLayout(e).map(({datum:e,start:t,end:a})=>{let r=o?`At X position ${e.x1}, Y runs from ${t} to ${a}.`:`At Y position ${e.y1}, X runs from ${t} to ${a}.`,i=s.get(r)??0;return s.set(r,i+1),(0,l.jsx)("li",{children:r},`${r}-${i}`)})})]})]})}a("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js");var d=a("./src/shapes/Label/index.ts");function LabeledRangeBarGraph(e){let{data:t,width:a,height:r,vertical:o}=e,s=useRangeBarLabels(e),range=e=>!1===o?`${e.x1}–${e.x2??0}`:`${e.y1}–${e.y2??0}`;return(0,l.jsxs)("figure",{children:[(0,l.jsxs)("svg",{width:a,height:r,role:"img","aria-label":"Daily temperature ranges (°C)",children:[(0,l.jsx)(RangeBarGraph_RangeBarGraph,{...e}),(0,l.jsx)("g",{pointerEvents:"none","aria-hidden":"true",children:s.map(({index:e,labelProps:t,datum:a})=>(0,l.jsx)(d.A,{...t,text:range(a),fillColor:"#fff",fontSize:13,ellipsis:!0},e))})]}),(0,l.jsxs)("figcaption",{children:["Daily temperature ranges (°C) —"," ",t.map(e=>`${!1===o?e.y1:e.x1} (${range(e)})`).join(", ")]})]})}var y={title:"Plots/RangeBarGraph",component:RangeBarGraph_RangeBarGraph,parameters:{layout:"centered"},tags:["autodocs"]};let f={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x1:0,y1:20,y2:120,style:{fillColor:"#3a86ff"}},{x1:1,y1:85,y2:150,style:{fillColor:"#ff006e"}},{x1:2,y1:50,y2:200,style:{fillColor:"#fb5607"}},{x1:3,y1:65,y2:100,style:{fillColor:"#80b918"}},{x1:4,y1:110,y2:180,style:{fillColor:"#8338ec"}},{x1:5,y1:95,y2:95,style:{fillColor:"#ffbe0b"}},{x1:6,y1:150,style:{fillColor:"#f72585"}}],xScale:r.m().domain([-.5,6.5]),yScale:r.m().domain([0,220]),config:{strokeColor:"#333",strokeWidth:1,barWidth:.8},vertical:!0}},h={render:Template,args:{width:500,height:300,padding:[20,20,20,100],data:[{y1:0,x1:20,x2:120,style:{fillColor:"#3a86ff"}},{y1:1,x1:85,x2:150,style:{fillColor:"#ff006e"}},{y1:2,x1:50,x2:200,style:{fillColor:"#fb5607"}},{y1:3,x1:65,x2:100,style:{fillColor:"#80b918"}},{y1:4,x1:110,x2:180,style:{fillColor:"#8338ec"}},{y1:5,x1:95,x2:95,style:{fillColor:"#ffbe0b"}},{y1:6,x1:150,style:{fillColor:"#f72585"}}],xScale:r.m().domain([0,220]),yScale:r.m().domain([-.5,6.5]),config:{strokeColor:"#333",strokeWidth:1,barWidth:.8},vertical:!1}},p={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x1:0,y1:20,y2:120,style:{fillColor:"#3a86ff"}},{x1:1,y1:85,y2:150,style:{fillColor:"#ff006e"}},{x1:2,y1:50,y2:200,style:{fillColor:"#fb5607"}},{x1:3,y1:65,y2:100,style:{fillColor:"#80b918"}},{x1:4,y1:110,y2:180,style:{fillColor:"#8338ec"}}],xScale:r.m().domain([0,5]),yScale:r.m().domain([0,220]),config:{strokeColor:"#333",strokeWidth:1,barWidth:.8},vertical:!0}},x={render:Template,args:{width:500,height:300,padding:[20,20,20,40],data:[{y1:0,x1:20,x2:120,style:{fillColor:"#3a86ff"}},{y1:1,x1:85,x2:150,style:{fillColor:"#ff006e"}},{y1:2,x1:50,x2:200,style:{fillColor:"#fb5607"}},{y1:3,x1:65,x2:100,style:{fillColor:"#80b918"}},{y1:4,x1:110,x2:180,style:{fillColor:"#8338ec"}}],xScale:r.m().domain([0,220]),yScale:r.m().domain([0,5]),config:{strokeColor:"#333",strokeWidth:1,barWidth:.8},vertical:!1}},u={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x1:0,y1:120,y2:20,style:{fillColor:"#3a86ff"}},{x1:1,y1:85,y2:-50,style:{fillColor:"#ff006e"}},{x1:2,y1:0,y2:150,style:{fillColor:"#fb5607"}},{x1:3,y1:-65,y2:65,style:{fillColor:"#80b918"}},{x1:4,y1:110,y2:80,style:{fillColor:"#8338ec"}}],xScale:r.m().domain([-.5,4.5]),yScale:r.m().domain([-100,200]),config:{strokeColor:"#333",strokeWidth:1,barWidth:.8},vertical:!0}},g={render:LabeledRangeBarGraph,args:{width:440,height:240,padding:[12,14,10,22],xScale:r.W().domain(["Mon","Tue","Wed"]).padding(.12),yMin:0,yMax:25,data:[{x1:"Mon",y1:7,y2:15},{x1:"Tue",y1:5,y2:16},{x1:"Wed",y1:8,y2:22}],config:{strokeWidth:0,fillColor:"#375aa1",barWidth:90}}},m=["VerticalRangeBars","HorizontalRangeBars","VerticalRangeBarsWithSpacedIntervals","HorizontalRangeBarsWithSpacedIntervals","RangeBarsWithNegativeValues","WithLabelLayer"];f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: LabeledRangeBarGraph,
  args: {
    width: 440,
    height: 240,
    padding: [12, 14, 10, 22],
    xScale: scaleBand<CategoryKey>().domain(['Mon', 'Tue', 'Wed']).padding(0.12),
    yMin: 0,
    yMax: 25,
    data: [
      { x1: 'Mon', y1: 7, y2: 15 },
      { x1: 'Tue', y1: 5, y2: 16 },
      { x1: 'Wed', y1: 8, y2: 22 },
    ],
    config: { strokeWidth: 0, fillColor: '#375aa1', barWidth: 90 },
  },
}`,...g.parameters?.docs?.source}}}},"./src/helpers/getBarBounds/getBarBounds.ts"(e,t,a){function getBarBounds(e,t,a,r,l){let o=Math.min(r,l),s=Math.abs(l-r);return e?{left:t,top:o,width:a,height:s}:{left:o,top:t,width:s,height:a}}a.d(t,{},{h:getBarBounds})},"./src/helpers/getRectLabel/getRectLabel.ts"(e,t,a){function getRectLabel(e,{left:t=0,top:a=0}){let{datum:r,index:l,width:o,height:s}=e;return{datum:r,index:l,labelProps:{x:t+e.left,y:a+e.top,width:o,height:s,anchor:"center"}}}a.d(t,{},{j:getRectLabel})},"./src/hooks/useBarIntervals/index.ts"(e,t,a){a.d(t,{Y:()=>getBarIntervalBounds,n:()=>getSlotSpan,L:()=>useBarIntervals});var r=a("./src/frames/CartesianPlot/index.ts"),l=a("./src/helpers/getBarBounds/getBarBounds.ts"),o=a("./src/helpers/scales/scales.ts");function getBarSpan(e,t,a,r){if(o.$(e)&&!o.O(e))throw TypeError(`Bars require a band scale on the ${r} axis instead of a point scale`);if(void 0!==a&&(!Number.isFinite(a)||a<0))throw RangeError("barWidth must be finite and nonnegative");let l=o.a(e,t,r);if(void 0===l)return;if(o.O(e)){let t=e.bandwidth(),r=Math.min(a??t,t);return{start:l+(t-r)/2,width:r}}if("number"!=typeof t)throw TypeError(`The ${r} axis requires a numeric bar position`);let s=o.a(e,t+(a??1),r);return{start:Math.min(l,s),width:Math.abs(s-l)}}function getSlotSpan(e,t,{index:a,count:r,gap:l}){let o=r>1?Math.min(l,t/(r-1)):0,s=Math.max(0,(t-(r-1)*o)/r);return{start:e+a*(s+o),width:s}}function extent(e,t,a){if(!e.length)return[0,1];let r=1/0,l=-1/0;for(let o of e){let e=t?getBarSpan(null,o.category,o.barWidth,a):void 0,s=e?e.start:o.start,i=e?e.start+e.width:o.end;r=Math.min(r,s,i),l=Math.max(l,s,i)}return[r,l]}function useBarIntervals(e,t){let a,s,i=!1!==e.vertical,n=i?"x":"y",c=i?"y":"x",d=i?e.xScale:e.yScale,{xScale:y,yScale:f,contentHeight:h,contentLeft:p,contentTop:x,invertYAxis:u}=r.j({...e,data:t,categorical:n,calculateDomains:(e,t)=>{let a=o.O(d)?e.filter(e=>void 0!==o.a(d,e.category,n)):e;return{xDomain:t.x?extent(a,i,"x"):void 0,yDomain:t.y?extent(a,!i,"y"):void 0}}}),g=i?y:f,m=i?f:y;if(o.$(m))throw TypeError("Bars require a numeric value axis");if(o.$(g)&&!o.O(g))throw TypeError(`Bars require a band scale on the ${n} axis instead of a point scale`);let b=!f&&u,project=e=>{let t=o.a(m,e,c);return i&&b?h-t:t},C=o.O(g)&&0===g.bandwidth(),v=[];for(let e of t)if(a&&e.category===a.category&&e.barWidth===a.barWidth||(s=getBarSpan(g,e.category,e.barWidth,n),a=e),s&&!C){let t=e.slot?getSlotSpan(s.start,s.width,e.slot):s,a=!i&&b?h-t.start-t.width:t.start,r=project(e.start),o=project(e.end),n=l.h(i,a,t.width,r,o);v.push({...e,...n,left:n.left+p,top:n.top+x,endPosition:o+(i?x:p)})}return v}function getBarIntervalBounds(e,t){let a=!1!==e.vertical,r=a?e.xScale:e.yScale;return t.map(e=>{if(o.$(r))return e;let t=getBarSpan(null,e.category,e.barWidth,a?"x":"y");return{...e,...l.h(a,t.start,t.width,e.start,e.end)}})}},"./src/plots/RectPlot/index.ts"(e,t,a){a.d(t,{_:()=>ProjectedRects,A:()=>RectPlot_RectPlot,B:()=>useRectLabels});var r=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),l=a("./src/frames/CartesianPlot/index.ts"),o=a("./src/shapes/Rect/index.ts"),s=a("./src/types/events/events.ts");function ProjectedRects({data:e,config:t,left:a,top:i,className:n}){return(0,r.jsx)(l.A,{left:a,top:i,className:n,children:e.map(({index:e,left:a,top:l,width:i,height:n,style:c})=>(0,r.jsx)(o.A,{x:a,y:l,width:i,height:n,fillColor:c?.fillColor??t?.fillColor??"red",strokeColor:c?.strokeColor??t?.strokeColor??"black",strokeWidth:c?.strokeWidth??t?.strokeWidth??1,strokeDasharray:c?.strokeDasharray??t?.strokeDasharray,borderRadius:c?.borderRadius??t?.borderRadius,opacity:c?.opacity??t?.opacity,fillOpacity:c?.fillOpacity??t?.fillOpacity,strokeOpacity:c?.strokeOpacity??t?.strokeOpacity,className:c?.className??t?.className,...s.h(t,e)},`rect-${e}`))})}var i=a("./src/helpers/scales/scales.ts");let calculateRectDomains=e=>{if(0===e.length)return{xDomain:[0,1],yDomain:[0,1]};let t=1/0,a=-1/0,r=1/0,l=-1/0;for(let o of e)t=Math.min(t,o.left),a=Math.max(a,o.left+o.width),r=Math.min(r,o.top),l=Math.max(l,o.top+o.height);return{xDomain:[t,a],yDomain:[r,l]}};function getRectBounds(e,t){let{contentTop:a,contentLeft:r,xScale:l,yScale:o,invertYAxis:s,contentHeight:n}=t,{top:c,left:d,width:y,height:f}=e;if(l&&(d=i.a(l,e.left,"x"),y>0)){let t=i.a(l,e.left+y,"x");y=Math.abs(t-d),d=Math.min(d,t)}if(o){let t=i.a(o,e.top,"y"),a=i.a(o,e.top+f,"y");c=Math.min(t,a),f=Math.abs(a-t)}else s&&(c=n-(e.top+f));return{left:r+d,top:a+c,width:y,height:f}}function useRectLayout(e){let t=l.j({...e,calculateDomains:calculateRectDomains});return e.data.map((e,a)=>({datum:e,index:a,...getRectBounds(e,t)}))}var RectPlot_RectPlot=function RectPlot(e){let t=useRectLayout(e).map(e=>({...e,style:e.datum.style}));return(0,r.jsx)(ProjectedRects,{...e,data:t})},n=a("./src/helpers/getRectLabel/getRectLabel.ts");function useRectLabels(e){return useRectLayout(e).filter(({width:e,height:t})=>e>0&&t>0).map(t=>n.j(t,e))}},"./src/shapes/Rect/index.ts"(e,t,a){a.d(t,{A:()=>Rect_Rect});var r=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),l=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),o=a("./src/helpers/propertyUtils/propertyUtils.ts"),s=a("./src/components/SvgShape/index.ts"),i=a("./src/components/Tooltip/index.ts"),Rect_Rect=function Rect({id:e,x:t=0,y:a=0,width:n=0,height:c=0,borderRadius:d=0,fillColor:y,fillOpacity:f,strokeColor:h="black",strokeWidth:p=0,strokeOpacity:x,strokeDasharray:u,opacity:g,className:m,tooltipContent:b,isTooltipActive:C,tooltipStyle:v={},onClick:R,onContextMenu:B,onDoubleClick:S,onMouseDown:$,onMouseUp:k,onMouseEnter:W,onMouseLeave:M,onMouseMove:j,onMouseOver:L,onMouseOut:w,onFocus:_,onBlur:T}){let[D,G]=(0,l.useState)(null),O=p;2*p>Math.min(n,c)&&(O=Math.min(n,c)/2);let P={left:t+O/2,top:a+O/2,width:n-O,height:c-O},{borderRadiusTopLeft:I,borderRadiusTopRight:z,borderRadiusBottomLeft:E,borderRadiusBottomRight:A}=o.S(d);return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(s.A,{id:e,ref:G,className:m,d:(({left:e,top:t,width:a,height:r,borderRadiusTopLeft:l,borderRadiusTopRight:o,borderRadiusBottomLeft:s,borderRadiusBottomRight:i})=>{let n=Math.min(.5*a,.5*r),c=Math.min(o,n),d=Math.min(i,n),y=Math.min(s,n),f=Math.min(l,n),h=Math.max(a-c-f,0),p=Math.max(a-y-d,0),x=Math.max(r-f-y,0),u=Math.max(r-c-d,0),g=`M ${e+f} ${t} h ${h} `,m=c?`a${c} ${c} 0 0 1 ${c} ${c} `:"",b=`v ${u} `,C=d?`a${d} ${d} 0 0 1 -${d} ${d} `:"",v=`h -${p} `,R=y?`a${y} ${y} 0 0 1 -${y} -${y} `:"",B=`v -${x} `,S=f?`a${f} ${f} 0 0 1 ${f} -${f} `:"";return`${g}${m}${b}${C}${v}${R}${B}${S} Z`})({...P,borderRadiusTopLeft:I,borderRadiusTopRight:z,borderRadiusBottomLeft:E,borderRadiusBottomRight:A}),fill:y,fillOpacity:f,stroke:h,strokeWidth:O,strokeOpacity:x,strokeDasharray:u?.toString(),opacity:g,onClick:R,onContextMenu:B,onDoubleClick:S,onMouseDown:$,onMouseUp:k,onMouseEnter:W,onMouseLeave:M,onMouseMove:j,onMouseOver:L,onMouseOut:w,onFocus:_,onBlur:T}),null!=b&&!1!==b&&(0,r.jsx)(i.m,{active:C,anchor:D,tooltipStyle:v,children:b})]})}}}]);