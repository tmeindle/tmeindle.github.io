"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([[1],{"./src/plots/SunburstPlot/SunburstPlot.stories.tsx"(e,t,r){r.r(t),r.d(t,{Basic:()=>g,ColorByDepth:()=>v,CustomAngles:()=>y,CustomRadiiDistribution:()=>k,Interactive:()=>A,WithPadding:()=>C,__namedExportsOrder:()=>b,default:()=>m});var a=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js");var o=r("./src/shapes/Arc/index.ts"),l=r("./src/helpers/resolveRadialPlotBox/resolveRadialPlotBox.ts"),s=r("./src/types/events/events.ts"),i=r("./src/plots/Plot/index.ts"),n=r("./node_modules/.pnpm/d3-hierarchy@3.1.3/node_modules/d3-hierarchy/dist/d3-hierarchy.mjs"),d=r("./node_modules/.pnpm/d3-shape@3.2.1/node_modules/d3-shape/dist/d3-shape.mjs"),c=r("./src/helpers/angles/angles.ts");function calculateRadiusDistribution(e,t){return Array.isArray(t)&&t.length>0?t.length>e+1?t.slice(0,e+1):[...t,...Array(e+1-t.length).fill(t[t.length-1])]:"number"==typeof t?Array(e+1).fill(t):Array(e+1).fill(1/(e+1))}function calculateRadiiForEachDepth({radius:e,maxDepth:t,radiusDistribution:r,radiusPadding:a=0}){let o=[],l=0,s=Array.isArray(a)?a:Array(t+1).fill(a),i=s.reduce((e,t)=>e+t,0);for(let a=0;a<=t;a++){a>0&&s[a-1]&&(l+=s[a-1]);let t=r[a]*(e-i);o[a]={innerRadius:l,outerRadius:l+t},l+=t}return o}function transformHierarchyToArcs({data:e,startAngle:t=0,angle:r=360,padAngle:a=0,radius:o=1,depthRadii:l=0,radiusPadding:s=0}){let i=n.S(e).sum(e=>e.value??0).sort((e,t)=>(t.value??0)-(e.value??0)),u=i.height,h=calculateRadiiForEachDepth({radius:o,maxDepth:u,radiusDistribution:calculateRadiusDistribution(u,l),radiusPadding:s});return i.childIndex=0,i.each(e=>{let{innerRadius:t,outerRadius:r}=h[e.depth];e.innerRadius=t,e.outerRadius=r,e.children?.forEach((e,t)=>{e.childIndex=t})}),d.r().value(e=>e.value??0).sort(null).startAngle(c.t(t)).endAngle(c.t(t+r)).padAngle(c.t(a))(i.leaves()).forEach(e=>{let{startAngle:t,endAngle:r,padAngle:a}=e,o=e.data;o.startAngle=t,o.endAngle=r,o.padAngle=a}),i.eachAfter(e=>{if(!e.children?.length)return;let t=e.children[0],r=e.children[e.children.length-1];e.startAngle=t.startAngle,e.endAngle=r.endAngle,e.padAngle=.5*(t.padAngle+r.padAngle)}),i}let u={strokeColor:"#fff",strokeWidth:1,fillColor:"#3a86ff",nodeDepthStyles:{}};var SunburstPlot_SunburstPlot=({cx:e,cy:t,radius:r,startAngle:n=0,angle:d=360,padAngle:c=0,depthRadii:h=0,radiusPadding:f=0,data:p,className:m,config:g,...v})=>{let C=l.a(v),A=e??C?.cx??250,y=t??C?.cy??250,k=r??C?.radius??250,b=k>0&&(!C||C.radius>0)?transformHierarchyToArcs({data:p,startAngle:n,angle:d,padAngle:c,radius:k,depthRadii:h,radiusPadding:f}):void 0,x={...u,...g},S={};return b?.descendants().forEach(e=>{0!==e.depth&&(S[e.depth]||(S[e.depth]=[]),S[e.depth].push(e))}),(0,a.jsx)(i.A,{left:C?.x,top:C?.y,width:C?.width??500,height:C?.height??500,overflow:C?"visible":"hidden",renderContent:()=>(0,a.jsx)("g",{className:m,transform:`translate(${A}, ${y})`,children:Object.entries(S).map(([e,t])=>{let r=parseInt(e,10),l=x.nodeDepthStyles?.[r]||{};return(0,a.jsx)("g",{className:`sunburst-depth-${e}`,children:t.map((t,r)=>{let i=t.data;return(0,a.jsx)(o.A,{cx:0,cy:0,innerRadius:t.innerRadius,outerRadius:t.outerRadius,startAngle:180*t.startAngle/Math.PI,endAngle:180*t.endAngle/Math.PI,padAngle:180*t.padAngle/Math.PI,fillColor:i.fillColor??l.fillColor??x.fillColor??u.fillColor,strokeColor:i.strokeColor??l.strokeColor??x.strokeColor??u.strokeColor,strokeWidth:i.strokeWidth??l.strokeWidth??x.strokeWidth??u.strokeWidth,cornerRadius:l.cornerRadius??x.cornerRadius,opacity:i.opacity??l.opacity??x.opacity,fillOpacity:i.fillOpacity??l.fillOpacity??x.fillOpacity,strokeOpacity:i.strokeOpacity??l.strokeOpacity??x.strokeOpacity,className:i.className??l.className??x.className,tooltipContent:i.tooltipContent,isTooltipActive:i.isTooltipActive,tooltipStyle:i.tooltipStyle,...s.h(x,r)},`arc-${e}-${r}`)})},`depth-${e}`)})})})};let Template=e=>(0,a.jsx)(SunburstPlot_SunburstPlot,{...e});var h=r("./src/stories/index.ts");function InteractiveSunburst(e){let t=transformHierarchyToArcs(e).descendants().filter(e=>e.depth>0),r=new Map,o=t.map(e=>{let t=r.get(e.depth)??0;return r.set(e.depth,t+1),t});return(0,a.jsxs)("div",{children:[(0,a.jsx)("div",{role:"img","aria-label":"Sunburst comparing category and child values. Each ring is one hierarchy depth; values and actions follow.",children:(0,a.jsx)(SunburstPlot_SunburstPlot,{...e})}),(0,a.jsx)(h.r,{label:"Sunburst node actions",items:t.map(e=>`Select ${e.data.name??"node"}: value ${e.data.value??e.value??0}, depth ${e.depth}`),onSelect:(t,r)=>e.config?.onClick?.({index:o[t],event:r})})]})}let f={name:"root",children:[{name:"Category A",value:30,fillColor:"#4cc9f0",children:[{name:"A1",value:15,fillColor:"#4cc9f0"},{name:"A2",value:10,fillColor:"#4cc9f0"},{name:"A3",value:5,fillColor:"#4cc9f0"}]},{name:"Category B",value:50,fillColor:"#f72585",children:[{name:"B1",value:20,fillColor:"#f72585"},{name:"B2",value:30,fillColor:"#f72585"}]},{name:"Category C",value:20,fillColor:"#ffd60a",children:[{name:"C1",value:10,fillColor:"#ffd60a"},{name:"C2",value:10,fillColor:"#ffd60a"}]}]},p={name:"root",children:[{name:"Category A",children:[{name:"A1",children:[{name:"A1-a",value:5},{name:"A1-b",value:7}]},{name:"A2",children:[{name:"A2-a",value:9},{name:"A2-b",value:3},{name:"A2-c",value:4}]}]},{name:"Category B",children:[{name:"B1",children:[{name:"B1-a",value:10},{name:"B1-b",value:6}]},{name:"B2",children:[{name:"B2-a",value:12}]}]},{name:"Category C",children:[{name:"C1",children:[{name:"C1-a",value:8},{name:"C1-b",value:4},{name:"C1-c",value:6}]}]}]};var m={title:"Plots/SunburstPlot",component:SunburstPlot_SunburstPlot};let g={render:Template,args:{width:400,height:400,radius:180,depthRadii:[0,.5,.5],data:f,config:{strokeWidth:2,strokeColor:"#ffffff"}}},v={render:Template,args:{width:500,height:500,radius:230,depthRadii:[0,.3,.3,.4],data:p,config:{strokeWidth:2,strokeColor:"#ffffff",nodeDepthStyles:{1:{fillColor:"#3a86ff"},2:{fillColor:"#ff006e"},3:{fillColor:"#ffbe0b"}}}}},C={render:Template,args:{width:450,height:450,radius:200,depthRadii:[0,.5,.5],data:f,padAngle:2,radiusPadding:5,config:{strokeWidth:2,strokeColor:"#333",cornerRadius:3}}},A={render:InteractiveSunburst,args:{width:450,height:450,radius:200,depthRadii:[0,.5,.5],data:f,config:{strokeWidth:2,strokeColor:"#ffffff",className:"interactive-UYXSXPsY_R",onClick:({index:e})=>{alert(`Arc ${e+1} clicked!`)},onMouseEnter:({event:e})=>{let t=e.target;t.style.transform="scale(1.05)",t.style.transformOrigin="center"},onMouseLeave:({event:e})=>{e.target.style.transform="scale(1)"}}}},y={render:Template,args:{width:450,height:450,radius:200,depthRadii:[0,.5,.5],startAngle:90,angle:270,data:f,config:{strokeWidth:2,strokeColor:"#ffffff"}}},k={render:Template,args:{width:450,height:450,radius:200,depthRadii:[0,.2,.3,.5],radiusPadding:2,data:p,config:{strokeWidth:1,strokeColor:"#333",nodeDepthStyles:{1:{fillColor:"#5a189a",fillOpacity:.7},2:{fillColor:"#7b2cbf",fillOpacity:.8},3:{fillColor:"#9d4edd",fillOpacity:.9}}}}},b=["Basic","ColorByDepth","WithPadding","Interactive","CustomAngles","CustomRadiiDistribution"];g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 400,
    height: 400,
    radius: 180,
    depthRadii: [0, 0.5, 0.5],
    data: basicData,
    config: {
      strokeWidth: 2,
      strokeColor: "#ffffff",
    }
  },
}`,...g.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 500,
    radius: 230,
    depthRadii: [0, 0.3, 0.3, 0.4],
    data: complexData,
    config: {
      strokeWidth: 2,
      strokeColor: "#ffffff",
      nodeDepthStyles: {
        1: { fillColor: "#3a86ff" },  // Level 1 nodes
        2: { fillColor: "#ff006e" },  // Level 2 nodes
        3: { fillColor: "#ffbe0b" },  // Level 3 nodes
      }
    }
  },
}`,...v.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 450,
    height: 450,
    radius: 200,
    depthRadii: [0, 0.5, 0.5],
    data: basicData,
    padAngle: 2,
    radiusPadding: 5,
    config: {
      strokeWidth: 2,
      strokeColor: "#333",
      cornerRadius: 3,
    }
  },
}`,...C.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: InteractiveSunburst,
  args: {
    width: 450,
    height: 450,
    radius: 200,
    depthRadii: [0, 0.5, 0.5],
    data: basicData,
    config: {
      strokeWidth: 2,
      strokeColor: "#ffffff",
      className: styles.interactive,
      onClick: ({index}) => {
        alert(\`Arc $\{index + 1} clicked!\`);
      },
      onMouseEnter: ({event}) => {
        const target = event.target as SVGPathElement;
        target.style.transform = 'scale(1.05)';
        target.style.transformOrigin = 'center';
      },
      onMouseLeave: ({event}) => {
        const target = event.target as SVGPathElement;
        target.style.transform = 'scale(1)';
      }
    }
  },
}`,...A.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 450,
    height: 450,
    radius: 200,
    depthRadii: [0, 0.5, 0.5],
    startAngle: 90,   // Start from the right
    angle: 270,       // 3/4 of a circle
    data: basicData,
    config: {
      strokeWidth: 2,
      strokeColor: "#ffffff",
    }
  },
}`,...y.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 450,
    height: 450,
    radius: 200,
    depthRadii: [0, 0.2, 0.3, 0.5], // One complete distribution for root and three visible depths
    radiusPadding: 2,
    data: complexData,
    config: {
      strokeWidth: 1,
      strokeColor: "#333",
      nodeDepthStyles: {
        1: { fillColor: "#5a189a", fillOpacity: 0.7 },
        2: { fillColor: "#7b2cbf", fillOpacity: 0.8 },
        3: { fillColor: "#9d4edd", fillOpacity: 0.9 },
      }
    }
  },
}`,...k.parameters?.docs?.source}}}},"./src/helpers/angles/angles.ts"(e,t,r){function degreesToRadians(e){return e*Math.PI/180}r.d(t,{},{t:degreesToRadians})},"./src/helpers/resolveRadialPlotBox/resolveRadialPlotBox.ts"(e,t,r){function resolveRadialPlotBox({left:e,top:t,width:r,height:a}){if(void 0===e&&void 0===t&&void 0===r&&void 0===a)return;let o=Math.max(0,r??0),l=Math.max(0,a??0);return{x:e??0,y:t??0,width:o,height:l,cx:o/2,cy:l/2,radius:Math.min(o,l)/2}}r.d(t,{},{a:resolveRadialPlotBox})},"./src/shapes/Arc/index.ts"(e,t,r){r.d(t,{A:()=>Arc_Arc});var a=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),l=r("./node_modules/.pnpm/d3-shape@3.2.1/node_modules/d3-shape/dist/d3-shape.mjs"),s=r("./src/helpers/angles/angles.ts");function createArcPath({startAngle:e,endAngle:t,innerRadius:r,outerRadius:a,cornerRadius:o=0,padAngle:i=0,cx:n=100,cy:d=100}){let c=s.t(e),u=s.t(t),h=s.t(i),f=l.J().cornerRadius(o)({startAngle:c,endAngle:u,innerRadius:r,outerRadius:a,padAngle:h});return f?(f.match(/([a-zA-Z])([^a-zA-Z]*)/g)?.map(e=>{let t=e.substring(0,1),r=e.substring(1).trim();return{command:t,values:r.length>0?r.split(/[\s,]+/).map(Number):void 0}})||[]).map(({command:e,values:t})=>t?"M"===e||"L"===e?{command:e,values:[t[0]+n,t[1]+d]}:"A"===e?{command:e,values:[t[0],t[1],t[2],t[3],t[4],t[5]+n,t[6]+d]}:{command:e,values:t}:{command:e}).map(({command:e,values:t})=>t?`${e} ${t.join(" ")}`:e).join(" ").trim():""}var i=r("./src/components/SvgShape/index.ts"),n=r("./src/components/Tooltip/index.ts"),Arc_Arc=({id:e,cx:t=0,cy:r=0,innerRadius:l,outerRadius:s,startAngle:d,endAngle:c,cornerRadius:u=0,padAngle:h=0,fillColor:f,fillOpacity:p,strokeColor:m="black",strokeWidth:g=0,strokeOpacity:v,strokeDasharray:C,opacity:A,className:y,tooltipContent:k,isTooltipActive:b,tooltipStyle:x={},onClick:S,onContextMenu:R,onDoubleClick:P,onMouseDown:j,onMouseUp:_,onMouseEnter:D,onMouseLeave:O,onMouseMove:M,onMouseOver:W,onMouseOut:B,onFocus:w,onBlur:T})=>{let[$,E]=(0,o.useState)(null),I=createArcPath({startAngle:d,endAngle:c,innerRadius:l,outerRadius:s,cornerRadius:u,padAngle:h,cx:t,cy:r});return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(i.A,{id:e,ref:E,className:y,d:I,fill:f,fillOpacity:p,stroke:m,strokeWidth:g,strokeOpacity:v,strokeDasharray:C,opacity:A,onClick:S,onContextMenu:R,onDoubleClick:P,onMouseDown:j,onMouseUp:_,onMouseEnter:D,onMouseLeave:O,onMouseMove:M,onMouseOver:W,onMouseOut:B,onFocus:w,onBlur:T}),null!=k&&!1!==k&&(0,a.jsx)(n.m,{active:b,anchor:$,tooltipStyle:x,children:k})]})}},"./src/stories/index.ts"(e,t,r){r.d(t,{r:()=>StoryActions});var a=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");function StoryActions({label:e,items:t,onSelect:r}){return(0,a.jsxs)("fieldset",{children:[(0,a.jsx)("legend",{children:e}),t.map((e,t)=>(0,a.jsx)("button",{type:"button",onClick:e=>r(t,e),children:e},t))]})}}}]);