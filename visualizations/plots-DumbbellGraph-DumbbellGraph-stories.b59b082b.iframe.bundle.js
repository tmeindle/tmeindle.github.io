"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["u"],{"./src/plots/DumbbellGraph/DumbbellGraph.stories.tsx"(e,o,t){t.r(o),t.d(o,{HorizontalDumbbells:()=>d,VerticalDumbbells:()=>c,WithBoundsAndPadding:()=>y,__namedExportsOrder:()=>f,default:()=>n});var r=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),l=t("./src/shapes/Dumbbell/index.ts"),s=t("./src/helpers/transformPoints/transformPoints.ts"),a=t("./src/types/events/events.ts"),i=t("./src/frames/CartesianPlot/index.ts");function calculateDumbbellDomains(e){if(0===e.length)return{xDomain:[0,1],yDomain:[0,1]};let o=1/0,t=-1/0,r=1/0,l=-1/0;for(let{x1:s,y1:a,x2:i,y2:n}of e)o=Math.min(o,s,i),t=Math.max(t,s,i),r=Math.min(r,a,n),l=Math.max(l,a,n);return{xDomain:[o,t],yDomain:[r,l]}}let DumbbellGraphComponent=function DumbbellGraph({data:e,config:o,vertical:t=!0,...n}){let c=e.map(e=>({...e,x2:t?e.x1:e.x2??0,y2:t?e.y2??0:e.y1})),d=i.j({...n,data:c,calculateDomains:calculateDumbbellDomains});return(0,r.jsx)(i.A,{...n,children:c.map((e,t)=>{let[i,n]=s._([{x:e.x1,y:e.y1},{x:e.x2,y:e.y2}],d);return(0,r.jsx)(l.A,{cx1:i.x,cy1:i.y,cx2:n.x,cy2:n.y,style:{radius1:e.style?.radius1??o?.radius1,radius2:e.style?.radius2??o?.radius2,lineWidth:e.style?.lineWidth??o?.lineWidth,fillColor1:e.style?.fillColor1??o?.fillColor1,fillColor2:e.style?.fillColor2??o?.fillColor2,fillOpacity:e.style?.fillOpacity??o?.fillOpacity,strokeColor:e.style?.strokeColor??o?.strokeColor,strokeWidth:e.style?.strokeWidth??o?.strokeWidth,strokeOpacity:e.style?.strokeOpacity??o?.strokeOpacity,opacity:e.style?.opacity??o?.opacity,strokeDasharray:e.style?.strokeDasharray??o?.strokeDasharray},...a.h(o,t)},t)})})};function Template(e){let{width:o,height:t}=e;return(0,r.jsx)("svg",{width:(o??300)+20,height:(t??150)+20,children:(0,r.jsx)(DumbbellGraphComponent,{...e})})}t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js");var n={title:"Plots/DumbbellGraph",component:DumbbellGraphComponent,parameters:{layout:"centered"},tags:["autodocs"]};let c={render:Template,args:{width:300,height:200,data:[{x1:60,y1:40,y2:120,style:{fillColor1:"#00b894",fillColor2:"#00b894",radius1:14,radius2:10}},{x1:120,y1:60,y2:180,style:{fillColor1:"#fdcb6e",fillColor2:"#fdcb6e",radius1:10,radius2:16}},{x1:200,y1:100,y2:160,style:{fillColor1:"#e17055",fillColor2:"#e17055",lineWidth:6}},{x1:250,y1:80,style:{fillColor1:"#3a86ff",fillColor2:"#3a86ff"}}],config:{strokeColor:"#222",strokeWidth:1},vertical:!0}},d={render:Template,args:{width:300,height:200,data:[{y1:40,x1:40,x2:120,style:{fillColor1:"#3498db",fillColor2:"#e74c3c"}},{y1:80,x1:60,x2:200,style:{fillColor1:"#00b894",fillColor2:"#fdcb6e",radius1:12,radius2:16}},{y1:120,x1:120,x2:220,style:{fillColor1:"#fd79a8",fillColor2:"#fd79a8",lineWidth:8}},{y1:160,x1:180,style:{fillColor1:"#ffbe0b",fillColor2:"#ffbe0b"}}],config:{strokeColor:"#333",strokeWidth:1},vertical:!1}},y={render:Template,args:{left:10,top:15,width:300,height:200,padding:[20,30,10,40],xMin:0,xMax:10,yMin:0,yMax:100,invertYAxis:!0,data:[{x1:2,y1:20,y2:70},{x1:6,y1:90,y2:40,style:{fillColor1:"#3498db",fillColor2:"#e74c3c"}}]}},f=["VerticalDumbbells","HorizontalDumbbells","WithBoundsAndPadding"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 300,
    height: 200,
    data: [
      { x1: 60, y1: 40, y2: 120, style: { fillColor1: '#00b894', fillColor2: '#00b894', radius1: 14, radius2: 10 } },
      { x1: 120, y1: 60, y2: 180, style: { fillColor1: '#fdcb6e', fillColor2: '#fdcb6e', radius1: 10, radius2: 16 } },
      { x1: 200, y1: 100, y2: 160, style: { fillColor1: '#e17055', fillColor2: '#e17055', lineWidth: 6 } },
      { x1: 250, y1: 80, style: { fillColor1: '#3a86ff', fillColor2: '#3a86ff' } }, // y2 omitted, should go to 0
    ],
    config: {
      strokeColor: '#222',
      strokeWidth: 1,
    },
    vertical: true,
  },
}`,...c.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 300,
    height: 200,
    data: [
      { y1: 40, x1: 40, x2: 120, style: { fillColor1: '#3498db', fillColor2: '#e74c3c' } },
      { y1: 80, x1: 60, x2: 200, style: { fillColor1: '#00b894', fillColor2: '#fdcb6e', radius1: 12, radius2: 16 } },
      { y1: 120, x1: 120, x2: 220, style: { fillColor1: '#fd79a8', fillColor2: '#fd79a8', lineWidth: 8 } },
      { y1: 160, x1: 180, style: { fillColor1: '#ffbe0b', fillColor2: '#ffbe0b' } }, // x2 omitted, should go to 0
    ],
    config: {
      strokeColor: '#333',
      strokeWidth: 1,
    },
    vertical: false,
  },
}`,...d.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    left: 10,
    top: 15,
    width: 300,
    height: 200,
    padding: [20, 30, 10, 40],
    xMin: 0,
    xMax: 10,
    yMin: 0,
    yMax: 100,
    invertYAxis: true,
    data: [
      { x1: 2, y1: 20, y2: 70 },
      { x1: 6, y1: 90, y2: 40, style: { fillColor1: '#3498db', fillColor2: '#e74c3c' } },
    ],
  },
}`,...y.parameters?.docs?.source}}}},"./src/helpers/transformPoints/transformPoints.ts"(e,o,t){function transformPoint({x:e,y:o},t){let{xScale:r,yScale:l,contentLeft:s,contentTop:a,invertYAxis:i,contentHeight:n}=t,c=o;return l?c=l(o):i&&(c=n-o),{x:s+(r?r(e):e),y:a+c}}function transformPoints(e,o){return e.map(e=>transformPoint(e,o))}function getSeriesDomains(e){let o=1/0,t=-1/0,r=1/0,l=-1/0,s=!1;for(let a of e)for(let e of a)s=!0,o=Math.min(o,e.x),t=Math.max(t,e.x),r=Math.min(r,e.y),l=Math.max(l,e.y);return s?{xDomain:[o,t],yDomain:[r,l]}:{xDomain:[0,1],yDomain:[0,1]}}t.d(o,{},{_:transformPoints,b:getSeriesDomains,v:transformPoint})},"./src/shapes/Dumbbell/index.ts"(e,o,t){t.d(o,{A:()=>Dumbbell_Dumbbell});var r=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),l=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=t("./src/components/Tooltip/index.ts"),a=t("./src/components/SvgShape/index.ts");let createCirclePath=(e,o,t)=>`M ${e} ${o-t} A ${t} ${t} 0 1 0 ${e} ${o+t} A ${t} ${t} 0 1 0 ${e} ${o-t}`;var Dumbbell_Dumbbell=function Dumbbell({id:e,cx1:o,cy1:t,cx2:i,cy2:n,style:c={},className:d,tooltipContent:y,isTooltipActive:f,tooltipStyle:u={},onClick:h,onContextMenu:p,onDoubleClick:m,onMouseDown:x,onMouseUp:C,onMouseEnter:b,onMouseLeave:k,onMouseMove:M,onMouseOver:D,onMouseOut:g,onFocus:$,onBlur:O}){let v,W,j,P,A,_,S,w,G,T,F,B,I,U,z,E,L,N,R,H,V,Y,q,Z,J,K,Q,X,ee,eo,et,er,[el,es]=(0,l.useState)(null),ea=`dumbbell-gradient-${(0,l.useId)().replace(/:/g,"")}`,ei={radius1:c.radius1??10,radius2:c.radius2??10,lineWidth:c.lineWidth??5,fillColor1:c.fillColor1??"#000",fillColor2:c.fillColor2??"#000",fillOpacity:c.fillOpacity,strokeColor:c.strokeColor??"none",strokeWidth:c.strokeWidth??0,strokeOpacity:c.strokeOpacity,opacity:c.opacity,strokeDasharray:c.strokeDasharray},en=i-o,ec=n-t,ed=Math.sqrt(en*en+ec*ec),{strokeWidth:ey}=ei,ef=Math.max(0,ei.radius1-ey/2),eu=Math.max(0,ei.radius2-ey/2),eh=ed<ef+eu;if(0===ed)return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("g",{id:e,ref:es,className:d,onClick:h,onContextMenu:p,onDoubleClick:m,onMouseDown:x,onMouseUp:C,onMouseEnter:b,onMouseLeave:k,onMouseMove:M,onMouseOver:D,onMouseOut:g,onFocus:$,onBlur:O,children:(0,r.jsx)(a.A,{as:"path",d:createCirclePath(o,t,ef),fill:ei.fillColor1,fillOpacity:ei.fillOpacity,stroke:ei.strokeColor,strokeWidth:ei.strokeWidth,strokeOpacity:ei.strokeOpacity,strokeDasharray:ei.strokeDasharray?.toString(),opacity:ei.opacity})}),null!=y&&!1!==y&&(0,r.jsx)(s.m,{active:f,anchor:el,tooltipStyle:u,children:y})]});if(eh)return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)("g",{id:e,ref:es,className:d,onClick:h,onContextMenu:p,onDoubleClick:m,onMouseDown:x,onMouseUp:C,onMouseEnter:b,onMouseLeave:k,onMouseMove:M,onMouseOver:D,onMouseOut:g,onFocus:$,onBlur:O,children:[(0,r.jsx)(a.A,{as:"path",d:createCirclePath(o,t,ef),fill:ei.fillColor1,fillOpacity:ei.fillOpacity,stroke:ei.strokeColor,strokeWidth:ei.strokeWidth,strokeOpacity:ei.strokeOpacity,strokeDasharray:ei.strokeDasharray?.toString(),opacity:ei.opacity,shapeRendering:"geometricPrecision"}),(0,r.jsx)(a.A,{as:"path",d:createCirclePath(i,n,eu),fill:ei.fillColor2,fillOpacity:ei.fillOpacity,stroke:ei.strokeColor,strokeWidth:ei.strokeWidth,strokeOpacity:ei.strokeOpacity,strokeDasharray:ei.strokeDasharray?.toString(),opacity:ei.opacity,shapeRendering:"geometricPrecision"})]}),null!=y&&!1!==y&&(0,r.jsx)(s.m,{active:f,anchor:el,tooltipStyle:u,children:y})]});let ep=(()=>{if(0===ed)return{x1:0,y1:0,x2:0,y2:0};let e=en/ed,r=ec/ed;return{x1:o+.5*e*ef,y1:t+.5*r*ef,x2:i-.5*e*eu,y2:n-.5*r*eu}})(),em={start:{offset:"0%",color:ei.fillColor1},end:{offset:"100%",color:ei.fillColor2}};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("defs",{children:(0,r.jsxs)("linearGradient",{id:ea,gradientUnits:"userSpaceOnUse",x1:ep.x1,y1:ep.y1,x2:ep.x2,y2:ep.y2,children:[(0,r.jsx)("stop",{offset:em.start.offset,stopColor:em.start.color}),(0,r.jsx)("stop",{offset:em.end.offset,stopColor:em.end.color})]})}),(0,r.jsx)("g",{id:e,ref:es,className:d,onClick:h,onContextMenu:p,onDoubleClick:m,onMouseDown:x,onMouseUp:C,onMouseEnter:b,onMouseLeave:k,onMouseMove:M,onMouseOver:D,onMouseOut:g,onFocus:$,onBlur:O,children:(0,r.jsx)(a.A,{as:"path",d:((v=ei.lineWidth-ey)<0&&(v=0),j=Math.cos((W=Math.atan2(ec,en))+Math.PI/2),P=Math.sin(W+Math.PI/2),A=v/2,_=en/ed,S=ec/ed,w=o+_*ef,G=t+S*ef,T=i-_*eu,F=n-S*eu,B=G+P*A,I=w+j*A,U=w-j*A,z=G-P*A,E=T+j*A,L=F+P*A,N=T-j*A,R=F-P*A,H=Math.atan2(B-t,I-o),V=Math.atan2(z-t,U-o),Y=Math.atan2(R-n,N-i),q=Math.atan2(L-n,E-i),Z=(e,o,t,r)=>({x:e+t*Math.cos(r),y:o+t*Math.sin(r)}),(J=V-H)<=0&&(J+=2*Math.PI),Q=Z(o,t,ef,H+(K=J/3)),X=Z(o,t,ef,H+2*K),(ee=q-Y)<=0&&(ee+=2*Math.PI),et=Z(i,n,eu,Y+(eo=ee/3)),er=Z(i,n,eu,Y+2*eo),`M ${I} ${B} A ${ef} ${ef} 0 0 1 ${Q.x} ${Q.y} A ${ef} ${ef} 0 0 1 ${X.x} ${X.y} A ${ef} ${ef} 0 0 1 ${U} ${z} L ${N} ${R} A ${eu} ${eu} 0 0 1 ${et.x} ${et.y} A ${eu} ${eu} 0 0 1 ${er.x} ${er.y} A ${eu} ${eu} 0 0 1 ${E} ${L} Z`),fill:`url(#${ea})`,fillOpacity:ei.fillOpacity,stroke:ei.strokeColor,strokeWidth:ei.strokeWidth,strokeOpacity:ei.strokeOpacity,strokeDasharray:ei.strokeDasharray,opacity:ei.opacity,shapeRendering:"geometricPrecision"})}),null!=y&&!1!==y&&(0,r.jsx)(s.m,{active:f,anchor:el,tooltipStyle:u,children:y})]})}}}]);