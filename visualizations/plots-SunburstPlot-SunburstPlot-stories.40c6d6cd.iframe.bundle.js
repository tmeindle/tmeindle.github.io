"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([[1],{"./src/plots/SunburstPlot/SunburstPlot.stories.tsx"(e,t,a){a.r(t),a.d(t,{Basic:()=>x,ColorByDepth:()=>k,CustomAngles:()=>j,CustomRadiiDistribution:()=>W,Interactive:()=>P,SpendingLabels:()=>S,WithPadding:()=>R,__namedExportsOrder:()=>L,default:()=>A});var r=a("storybook/actions"),i=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),l=a("./src/shapes/Arc/index.ts"),s=a("./src/types/events/events.ts"),o=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),n=a("./src/helpers/resolveRadialPlotBox/resolveRadialPlotBox.ts"),d=a("./node_modules/.pnpm/d3-hierarchy@3.1.3/node_modules/d3-hierarchy/dist/d3-hierarchy.mjs"),c=a("./node_modules/.pnpm/d3-shape@3.2.1/node_modules/d3-shape/dist/d3-shape.mjs"),u=a("./src/helpers/angles/angles.ts");function calculateRadiusDistribution(e,t){return Array.isArray(t)&&t.length>0?t.length>e+1?t.slice(0,e+1):[...t,...Array(e+1-t.length).fill(t[t.length-1])]:"number"==typeof t?Array(e+1).fill(t):Array(e+1).fill(1/(e+1))}function calculateRadiiForEachDepth({radius:e,maxDepth:t,radiusDistribution:a,radiusPadding:r=0}){let i=[],l=0,s=Array.isArray(r)?r:Array(t+1).fill(r),o=s.reduce((e,t)=>e+t,0);for(let r=0;r<=t;r++){r>0&&s[r-1]&&(l+=s[r-1]);let t=a[r]*(e-o);i[r]={innerRadius:l,outerRadius:l+t},l+=t}return i}function transformHierarchyToArcs({data:e,startAngle:t=0,angle:a=360,padAngle:r=0,radius:i=1,depthRadii:l=0,radiusPadding:s=0}){let o=d.S(e).sum(e=>e.value??0).sort((e,t)=>(t.value??0)-(e.value??0)),n=o.height,h=calculateRadiiForEachDepth({radius:i,maxDepth:n,radiusDistribution:calculateRadiusDistribution(n,l),radiusPadding:s});return o.childIndex=0,o.each(e=>{Object.assign(e,h[e.depth]),e.children?.forEach((e,t)=>{Object.assign(e,{childIndex:t})})}),c.r().value(e=>e.value??0).sort(null).startAngle(u.t(t)).endAngle(u.t(t+a)).padAngle(u.t(r))(o.leaves()).forEach(e=>{let{startAngle:t,endAngle:a,padAngle:r}=e,i=e.data;i.startAngle=t,i.endAngle=a,i.padAngle=r}),o.eachAfter(e=>{if(!e.children?.length)return;let t=e.children[0],a=e.children[e.children.length-1];Object.assign(e,{startAngle:t.startAngle,endAngle:a.endAngle,padAngle:.5*(t.padAngle+a.padAngle)})}),o}function getSunburstLayout(e){let t=n.a(e),a=(t?.x??0)+(e.cx??t?.cx??250),r=(t?.y??0)+(e.cy??t?.cy??250),i=e.radius??t?.radius??250,l=[];return i>0&&(!t||t.radius>0)&&transformHierarchyToArcs({...e,radius:i}).each(e=>{if(0===e.depth)return;l[e.depth-1]??=[];let t=l[e.depth-1];t.push({datum:e.data,index:t.length,depth:e.depth,isLeaf:!e.children,value:e.value??0,startAngle:e.startAngle,endAngle:e.endAngle,padAngle:e.padAngle,innerRadius:e.innerRadius,outerRadius:e.outerRadius})}),{cx:a,cy:r,rings:l}}function useSunburstLayout({data:e,left:t,top:a,width:r,height:i,cx:l,cy:s,radius:n,startAngle:d,angle:c,padAngle:u,depthRadii:h,radiusPadding:f}){return(0,o.useMemo)(()=>getSunburstLayout({data:e,left:t,top:a,width:r,height:i,cx:l,cy:s,radius:n,startAngle:d,angle:c,padAngle:u,depthRadii:h,radiusPadding:f}),[e,t,a,r,i,l,s,n,d,c,u,h,f])}let h={strokeColor:"#fff",strokeWidth:1,fillColor:"#3a86ff",nodeDepthStyles:{}};var SunburstPlot_SunburstPlot=function SunburstPlot({className:e,config:t,...a}){let{cx:r,cy:o,rings:n}=useSunburstLayout(a),d={...h,...t};return(0,i.jsx)("g",{className:e,transform:`translate(${r}, ${o})`,children:n.map(e=>{let{depth:t}=e[0],a=d.nodeDepthStyles?.[t]??{};return(0,i.jsx)("g",{className:`sunburst-depth-${t}`,children:e.map(e=>{let{datum:r,index:o}=e;return(0,i.jsx)(l.A,{cx:0,cy:0,innerRadius:e.innerRadius,outerRadius:e.outerRadius,startAngle:180*e.startAngle/Math.PI,endAngle:180*e.endAngle/Math.PI,padAngle:180*e.padAngle/Math.PI,fillColor:r.fillColor??a.fillColor??d.fillColor??h.fillColor,strokeColor:r.strokeColor??a.strokeColor??d.strokeColor??h.strokeColor,strokeWidth:r.strokeWidth??a.strokeWidth??d.strokeWidth??h.strokeWidth,cornerRadius:a.cornerRadius??d.cornerRadius,opacity:r.opacity??a.opacity??d.opacity,fillOpacity:r.fillOpacity??a.fillOpacity??d.fillOpacity,strokeOpacity:r.strokeOpacity??a.strokeOpacity??d.strokeOpacity,className:r.className??a.className??d.className,tooltipContent:r.tooltipContent,isTooltipActive:r.isTooltipActive,tooltipStyle:r.tooltipStyle,...s.h(d,o)},`arc-${t}-${o}`)})},`depth-${t}`)})})},f=a("./src/helpers/layoutRadialLabels/layoutRadialLabels.ts");function useSunburstLabels(e){let t=useSunburstLayout(e),{labelSize:a,placement:r,insideRadius:i,outsideRadius:l,leaderLine:s,gap:n,height:d}=e;return(0,o.useMemo)(()=>f.T(t.rings.flat(),t.cx,t.cy,{labelSize:a,placement:r,insideRadius:i,outsideRadius:l,leaderLine:s,gap:n,height:d}),[t,a,r,i,l,s,n,d])}var p=a("./src/stories/index.ts"),g=a("./src/frames/Plot/index.ts");function Template(e){let{width:t,height:a}=e;return(0,i.jsx)(g.A,{width:t??500,height:a??500,children:(0,i.jsx)(SunburstPlot_SunburstPlot,{...e})})}function InteractiveSunburst(e){let{config:t,width:a=500,height:r=500}=e,{rings:l}=useSunburstLayout({...e,width:a,height:r}),s=l.flat();return(0,i.jsxs)("div",{children:[(0,i.jsx)("div",{role:"img","aria-label":"Sunburst comparing category and child values. Each ring is one hierarchy depth; values and actions follow.",children:(0,i.jsx)(Template,{...e})}),(0,i.jsx)(p.r,{label:"Sunburst node actions",items:s.map(e=>`Select ${e.datum.name??"node"}: value ${e.datum.value??e.value}, depth ${e.depth}`),onSelect:(e,a)=>t?.onClick?.({index:s[e].index,event:a})})]})}let m={name:"root",children:[{name:"Category A",value:30,fillColor:"#4cc9f0",children:[{name:"A1",value:15,fillColor:"#4cc9f0"},{name:"A2",value:10,fillColor:"#4cc9f0"},{name:"A3",value:5,fillColor:"#4cc9f0"}]},{name:"Category B",value:50,fillColor:"#f72585",children:[{name:"B1",value:20,fillColor:"#f72585"},{name:"B2",value:30,fillColor:"#f72585"}]},{name:"Category C",value:20,fillColor:"#ffd60a",children:[{name:"C1",value:10,fillColor:"#ffd60a"},{name:"C2",value:10,fillColor:"#ffd60a"}]}]},y={name:"root",children:[{name:"Category A",children:[{name:"A1",children:[{name:"A1-a",value:5},{name:"A1-b",value:7}]},{name:"A2",children:[{name:"A2-a",value:9},{name:"A2-b",value:3},{name:"A2-c",value:4}]}]},{name:"Category B",children:[{name:"B1",children:[{name:"B1-a",value:10},{name:"B1-b",value:6}]},{name:"B2",children:[{name:"B2-a",value:12}]}]},{name:"Category C",children:[{name:"C1",children:[{name:"C1-a",value:8},{name:"C1-b",value:4},{name:"C1-c",value:6}]}]}]};var C=a("./src/shapes/Label/index.ts"),b=a("./src/shapes/Line/index.ts");function category(e,t,a){return{name:e,fillColor:t,children:Object.entries(a).map(([e,a],r)=>({name:e,value:a,fillColor:t,fillOpacity:.8-.09*r}))}}let v={name:"Household spending",children:[category("Housing","#1666be",{"Rent / mortgage":18,Utilities:6,"Home maintenance":6}),category("Food","#4b8023",{Groceries:12,"Dining out":5,Beverages:2,Snacks:1}),category("Transit","#7951b7",{"Vehicle expenses":6,Fuel:5,"Public transit":4}),category("Health","#b64d09",{Insurance:4,"Medical services":4,Medication:2}),category("Other","#007e87",{Savings:5,Education:5,"Personal care":5,Entertainment:5,Miscellaneous:5})]};function labelFor({isLeaf:e,datum:t,value:a}){return{fontSize:e?13:14,fontWeight:700,fillColor:e?"#17263e":"#fff",text:[{text:t.name??"",lineHeight:1.3},{text:`
${a}%`,fontSize:e?14:15,fillColor:e?t.fillColor:void 0}]}}function Labels_placement({isLeaf:e}){return e?"outside":"inside"}function SpendingExample({curveType:e,startCap:t,endCap:a,capSize:r,outsideRadius:l,...s}){let o=C.u(),n=useSunburstLabels({...s,placement:Labels_placement,labelSize:e=>o(labelFor(e)),leaderLine:{curveType:e,startCap:t,endCap:a,capSize:r,strokeColor:"#475569",strokeWidth:1.2},outsideRadius:l,insideRadius:112,gap:5}),d=n.map(({datum:e,value:t})=>`${e.name} ${t}%`).join(", ");return(0,i.jsxs)("figure",{style:{margin:0,maxWidth:s.width,fontFamily:"Arial, sans-serif",color:"#17263e"},children:[(0,i.jsx)("figcaption",{style:{textAlign:"center",fontSize:21,fontWeight:700},children:"Household spending"}),(0,i.jsxs)("svg",{width:"100%",viewBox:`0 0 ${s.width} ${s.height}`,role:"img","aria-label":`Spending as a share of the total. ${d}`,children:[(0,i.jsx)(SunburstPlot_SunburstPlot,{...s}),(0,i.jsxs)("g",{pointerEvents:"none",children:[(0,i.jsx)(C.A,{x:(s.left??0)+(s.cx??(s.width??0)/2)-40,y:(s.top??0)+(s.cy??(s.height??0)/2)-30,width:80,height:60,anchor:"center",fillColor:"currentColor",fontWeight:700,text:[{text:"100%",fontSize:21},{text:`
Total`,fontSize:14}]}),n.map(e=>(0,i.jsxs)("g",{children:[e.leaderLine&&(0,i.jsx)(b.A,{...e.leaderLine}),(0,i.jsx)(C.A,{...labelFor(e),...e.labelProps})]},`${e.depth}-${e.index}`))]})]})]})}var A={title:"Plots/SunburstPlot",component:SunburstPlot_SunburstPlot};let S={render:SpendingExample,args:{width:864,height:540,radius:210,startAngle:18,depthRadii:[.2,.55,.25],data:v,config:{strokeWidth:2,strokeColor:"#fff"},curveType:"basis",startCap:"circle",endCap:"none",capSize:5,outsideRadius:264},argTypes:{...p.E,outsideRadius:{control:{type:"range",min:220,max:292}}}},x={render:Template,args:{width:400,height:400,radius:180,depthRadii:[0,.5,.5],data:m,config:{strokeWidth:2,strokeColor:"#ffffff"}}},k={render:Template,args:{width:500,height:500,radius:230,depthRadii:[0,.3,.3,.4],data:y,config:{strokeWidth:2,strokeColor:"#ffffff",nodeDepthStyles:{1:{fillColor:"#3a86ff"},2:{fillColor:"#ff006e"},3:{fillColor:"#ffbe0b"}}}}},R={render:Template,args:{width:450,height:450,radius:200,depthRadii:[0,.5,.5],data:m,padAngle:2,radiusPadding:5,config:{strokeWidth:2,strokeColor:"#333",cornerRadius:3}}},P={render:InteractiveSunburst,args:{width:450,height:450,radius:200,depthRadii:[0,.5,.5],data:m,config:{strokeWidth:2,strokeColor:"#ffffff",className:"interactive-UYXSXPsY_R",onClick:(0,r.action)("Arc clicked"),onMouseEnter:({event:e})=>{let t=e.target;t.style.transform="scale(1.05)",t.style.transformOrigin="center"},onMouseLeave:({event:e})=>{e.target.style.transform="scale(1)"}}}},j={render:Template,args:{width:450,height:450,radius:200,depthRadii:[0,.5,.5],startAngle:90,angle:270,data:m,config:{strokeWidth:2,strokeColor:"#ffffff"}}},W={render:Template,args:{width:450,height:450,radius:200,depthRadii:[0,.2,.3,.5],radiusPadding:2,data:y,config:{strokeWidth:1,strokeColor:"#333",nodeDepthStyles:{1:{fillColor:"#5a189a",fillOpacity:.7},2:{fillColor:"#7b2cbf",fillOpacity:.8},3:{fillColor:"#9d4edd",fillOpacity:.9}}}}},L=["SpendingLabels","Basic","ColorByDepth","WithPadding","Interactive","CustomAngles","CustomRadiiDistribution"];S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: SpendingExample,
  args: {
    width: 864,
    height: 540,
    radius: 210,
    startAngle: 18,
    depthRadii: [0.2, 0.55, 0.25],
    data: spending,
    config: { strokeWidth: 2, strokeColor: '#fff' },
    curveType: 'basis',
    startCap: 'circle',
    endCap: 'none',
    capSize: 5,
    outsideRadius: 264,
  },
  argTypes: {
    ...leaderControls,
    outsideRadius: { control: { type: 'range', min: 220, max: 292 } },
  },
}`,...S.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 400,
    height: 400,
    radius: 180,
    depthRadii: [0, 0.5, 0.5],
    data: basicData,
    config: {
      strokeWidth: 2,
      strokeColor: '#ffffff',
    },
  },
}`,...x.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 500,
    radius: 230,
    depthRadii: [0, 0.3, 0.3, 0.4],
    data: complexData,
    config: {
      strokeWidth: 2,
      strokeColor: '#ffffff',
      nodeDepthStyles: {
        1: { fillColor: '#3a86ff' }, // Level 1 nodes
        2: { fillColor: '#ff006e' }, // Level 2 nodes
        3: { fillColor: '#ffbe0b' }, // Level 3 nodes
      },
    },
  },
}`,...k.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
      strokeColor: '#333',
      cornerRadius: 3,
    },
  },
}`,...R.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: InteractiveSunburst,
  args: {
    width: 450,
    height: 450,
    radius: 200,
    depthRadii: [0, 0.5, 0.5],
    data: basicData,
    config: {
      strokeWidth: 2,
      strokeColor: '#ffffff',
      className: styles.interactive,
      onClick: action('Arc clicked'),
      onMouseEnter: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.transform = 'scale(1.05)';
        target.style.transformOrigin = 'center';
      },
      onMouseLeave: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.transform = 'scale(1)';
      },
    },
  },
}`,...P.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 450,
    height: 450,
    radius: 200,
    depthRadii: [0, 0.5, 0.5],
    startAngle: 90, // Start from the right
    angle: 270, // 3/4 of a circle
    data: basicData,
    config: {
      strokeWidth: 2,
      strokeColor: '#ffffff',
    },
  },
}`,...j.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
      strokeColor: '#333',
      nodeDepthStyles: {
        1: { fillColor: '#5a189a', fillOpacity: 0.7 },
        2: { fillColor: '#7b2cbf', fillOpacity: 0.8 },
        3: { fillColor: '#9d4edd', fillOpacity: 0.9 },
      },
    },
  },
}`,...W.parameters?.docs?.source}}}}}]);
//# sourceMappingURL=plots-SunburstPlot-SunburstPlot-stories.40c6d6cd.iframe.bundle.js.map