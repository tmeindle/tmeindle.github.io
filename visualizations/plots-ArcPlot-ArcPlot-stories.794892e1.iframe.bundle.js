"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["nx"],{"./src/plots/ArcPlot/ArcPlot.stories.tsx"(e,a,r){r.r(a),r.d(a,{AutomaticLabels:()=>y,Basic:()=>p,CurvedLeaders:()=>g,CustomAngles:()=>v,InPlot:()=>m,Interactive:()=>h,WithCornerRadius:()=>f,__namedExportsOrder:()=>A,default:()=>u});var s=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),t=r("storybook/actions"),l=r("./src/plots/ArcPlot/index.ts"),o="interactive-VjKYpP9ODA";function Template(e){return(0,s.jsx)("svg",{width:220,height:220,children:(0,s.jsx)(l.A,{...e})})}r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js");var i=r("./src/stories/index.ts");function InteractiveArcPlot(e){let{config:a}=e,{arcs:r}=l.Y(e);return(0,s.jsxs)("div",{children:[(0,s.jsx)("svg",{width:220,height:220,role:"img","aria-label":`Sectors compare values ${r.map(e=>e.datum.value).join(", ")}. Select a sector using the actions below.`,children:(0,s.jsx)(l.A,{...e})}),(0,s.jsx)(i.r,{label:"Sector actions",items:r.map(({datum:e,index:a})=>`Select sector ${a+1}: value ${e.value}`),onSelect:(e,s)=>a?.onClick?.({index:r[e].index,event:s})})]})}var n=r("./src/shapes/Label/index.ts"),c=r("./src/shapes/Line/index.ts");function labelFor({name:e,value:a}){return{fontSize:14,fontWeight:600,text:[{text:e??""},{text:`
${a}%`,fontSize:16,fontWeight:700}]}}function ArcLabelExample({placement:e,curveType:a,startCap:r,endCap:t,capSize:o,outsideRadius:i,...d}){let u=n.u(),p=l.L({...d,labelSize:({datum:e})=>u(labelFor(e)),placement:e,outsideRadius:i,gap:6,leaderLine:{curveType:a,startCap:r,endCap:t,capSize:o,strokeColor:"#475569",strokeWidth:1.4}}),m=d.data.map(({name:e,value:a})=>`${e} ${a}%`).join(", ");return(0,s.jsxs)("svg",{viewBox:`0 0 ${d.width} ${d.height}`,width:d.width,style:{maxWidth:"100%",fontFamily:"Arial, sans-serif"},role:"img","aria-label":`Household energy use. ${m}`,children:[(0,s.jsx)(l.A,{...d}),(0,s.jsx)("g",{pointerEvents:"none",children:p.map(({index:e,datum:a,labelProps:r,leaderLine:t})=>(0,s.jsxs)("g",{children:[t&&(0,s.jsx)(c.A,{...t}),(0,s.jsx)(n.A,{...labelFor(a),...r,fillColor:t?"#16243d":"#fff"})]},e))})]})}var d=r("./src/frames/Plot/index.ts"),u={title:"Plots/ArcPlot",component:l.A};let p={render:Template,args:{cx:110,cy:110,innerRadius:40,outerRadius:100,data:[{value:30,style:{fillColor:"#4cc9f0"}},{value:50,style:{fillColor:"#f72585"}},{value:20,style:{fillColor:"#ffd60a"}}]}},m={render:e=>(0,s.jsx)(d.A,{width:280,height:220,padding:[16,24,20,12],children:(0,s.jsx)(l.A,{...e})}),args:{innerRadius:40,data:p.args.data}},y={render:ArcLabelExample,args:{width:760,height:480,outerRadius:174,innerRadius:52,data:[{name:"Lighting",value:3,style:{fillColor:"#729bdd"}},{name:"Standby",value:2,style:{fillColor:"#496ec5"}},{name:"Cooking",value:5,style:{fillColor:"#6757b2"}},{name:"Heating",value:38,style:{fillColor:"#254378"}},{name:"Hot water",value:27,style:{fillColor:"#08776f"}},{name:"Cooling",value:16,style:{fillColor:"#227a99"}},{name:"Laundry",value:5,style:{fillColor:"#b6501c"}},{name:"Other",value:4,style:{fillColor:"#dd9232"}}],config:{strokeColor:"#fff",strokeWidth:2},placement:"auto",outsideRadius:240,curveType:"linear",startCap:"circle",endCap:"none",capSize:5},argTypes:{placement:{control:"radio",options:["inside","outside","auto"]},...i.E,outsideRadius:{control:{type:"range",min:190,max:288}}}},g={...y,args:{...y.args,curveType:"basis",startCap:"arrow",endCap:"circle",capSize:7,placement:"outside"}},f={render:Template,args:{cx:110,cy:110,innerRadius:50,outerRadius:100,padAngle:3,data:[{value:1,style:{fillColor:"#b5179e",cornerRadius:12}},{value:2,style:{fillColor:"#7209b7",cornerRadius:12}},{value:3,style:{fillColor:"#560bad",cornerRadius:12}}]}},v={render:Template,args:{cx:110,cy:110,innerRadius:60,outerRadius:100,startAngle:90,endAngle:270,data:[{value:1,style:{fillColor:"#b9fbc0"}},{value:2,style:{fillColor:"#2d6a4f"}},{value:1,style:{fillColor:"#40916c"}}]}},h={render:InteractiveArcPlot,args:{cx:110,cy:110,innerRadius:40,outerRadius:100,data:[{value:2,style:{fillColor:"#00b4d8",className:o}},{value:3,style:{fillColor:"#48cae4",className:o}},{value:1,style:{fillColor:"#90e0ef",className:o}}],config:{onClick:(0,t.action)("Arc clicked"),onMouseEnter:({event:e})=>{e.target.style.transform="scale(1.05)"},onMouseLeave:({event:e})=>{e.target.style.transform="scale(1)"}}}},A=["Basic","InPlot","AutomaticLabels","CurvedLeaders","WithCornerRadius","CustomAngles","Interactive"];p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    cx: 110,
    cy: 110,
    innerRadius: 40,
    outerRadius: 100,
    data: [
      { value: 30, style: { fillColor: '#4cc9f0' } },
      { value: 50, style: { fillColor: '#f72585' } },
      { value: 20, style: { fillColor: '#ffd60a' } },
    ],
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <Plot width={280} height={220} padding={[16, 24, 20, 12]}>
      <ArcPlot {...args} />
    </Plot>
  ),
  args: { innerRadius: 40, data: Basic.args!.data },
}`,...m.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: ArcLabelExample,
  args: {
    width: 760,
    height: 480,
    outerRadius: 174,
    innerRadius: 52,
    data: energy,
    config: { strokeColor: '#fff', strokeWidth: 2 },
    placement: 'auto',
    outsideRadius: 240,
    curveType: 'linear',
    startCap: 'circle',
    endCap: 'none',
    capSize: 5,
  },
  argTypes: {
    placement: { control: 'radio', options: ['inside', 'outside', 'auto'] },
    ...leaderControls,
    outsideRadius: { control: { type: 'range', min: 190, max: 288 } },
  },
}`,...y.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  ...AutomaticLabels,
  args: {
    ...AutomaticLabels.args,
    curveType: 'basis',
    startCap: 'arrow',
    endCap: 'circle',
    capSize: 7,
    placement: 'outside',
  },
}`,...g.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    cx: 110,
    cy: 110,
    innerRadius: 50,
    outerRadius: 100,
    padAngle: 3,
    data: [
      { value: 1, style: { fillColor: '#b5179e', cornerRadius: 12 } },
      { value: 2, style: { fillColor: '#7209b7', cornerRadius: 12 } },
      { value: 3, style: { fillColor: '#560bad', cornerRadius: 12 } },
    ],
  },
}`,...f.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    cx: 110,
    cy: 110,
    innerRadius: 60,
    outerRadius: 100,
    startAngle: 90,
    endAngle: 270,
    data: [
      { value: 1, style: { fillColor: '#b9fbc0' } },
      { value: 2, style: { fillColor: '#2d6a4f' } },
      { value: 1, style: { fillColor: '#40916c' } },
    ],
  },
}`,...v.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: InteractiveArcPlot,
  args: {
    cx: 110,
    cy: 110,
    innerRadius: 40,
    outerRadius: 100,
    data: [
      { value: 2, style: { fillColor: '#00b4d8', className: styles.interactive } },
      { value: 3, style: { fillColor: '#48cae4', className: styles.interactive } },
      { value: 1, style: { fillColor: '#90e0ef', className: styles.interactive } },
    ],
    config: {
      onClick: action('Arc clicked'),
      onMouseEnter: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.transform = 'scale(1.05)';
      },
      onMouseLeave: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.transform = 'scale(1)';
      },
    },
  },
}`,...h.parameters?.docs?.source}}}},"./src/plots/ArcPlot/index.ts"(e,a,r){r.d(a,{A:()=>ArcPlot_ArcPlot,L:()=>useArcLabels,Y:()=>useArcLayout});var s=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),t=r("./src/shapes/Arc/index.ts"),l=r("./src/helpers/angles/angles.ts"),o=r("./src/types/events/events.ts"),i=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),n=r("./node_modules/.pnpm/d3-shape@3.2.1/node_modules/d3-shape/dist/d3-shape.mjs"),c=r("./src/helpers/resolveRadialPlotBox/resolveRadialPlotBox.ts");function getArcLayout({cx:e,cy:a,innerRadius:r=0,outerRadius:s,startAngle:t=0,endAngle:o=360,padAngle:i=0,data:d,...u}){let p=c.a(u),m=s??p?.radius??0,y=n.r().value(e=>e.value).startAngle(l.t(t)).endAngle(l.t(o)).padAngle(l.t(i)).sort(null),g=Math.max(0,p?Math.min(r,m):r),f=m>0&&(!p||p.radius>0)?y([...d]):[];return{origin:p&&{x:p.x,y:p.y},cx:(p?.x??0)+(e??p?.cx??100),cy:(p?.y??0)+(a??p?.cy??100),innerRadius:g,outerRadius:m,arcs:f.map((e,a)=>({datum:e.data,index:a,depth:1,isLeaf:!0,value:e.value,startAngle:e.startAngle,endAngle:e.endAngle,padAngle:e.padAngle,innerRadius:g,outerRadius:m}))}}function useArcLayout({data:e,left:a,top:r,width:s,height:t,cx:l,cy:o,innerRadius:n,outerRadius:c,startAngle:d,endAngle:u,padAngle:p}){return(0,i.useMemo)(()=>getArcLayout({data:e,left:a,top:r,width:s,height:t,cx:l,cy:o,innerRadius:n,outerRadius:c,startAngle:d,endAngle:u,padAngle:p}),[e,a,r,s,t,l,o,n,c,d,u,p])}var ArcPlot_ArcPlot=function ArcPlot({className:e,config:a,...r}){let{origin:i,cx:n,cy:c,arcs:d}=useArcLayout(r),u=i?.x??0,p=i?.y??0,m=d.map(({datum:e,index:r,innerRadius:i,outerRadius:d,startAngle:m,endAngle:y,padAngle:g})=>(0,s.jsx)(t.A,{cx:n-u,cy:c-p,innerRadius:i,outerRadius:d,startAngle:l.n(m),endAngle:l.n(y),padAngle:l.n(g),fillColor:e.style?.fillColor??a?.fillColor??"red",strokeColor:e.style?.strokeColor??a?.strokeColor??"black",strokeWidth:e.style?.strokeWidth??a?.strokeWidth??1,cornerRadius:e.style?.cornerRadius??a?.cornerRadius,opacity:e.style?.opacity??a?.opacity,fillOpacity:e.style?.fillOpacity??a?.fillOpacity,strokeOpacity:e.style?.strokeOpacity??a?.strokeOpacity,strokeDasharray:e.style?.strokeDasharray??a?.strokeDasharray,className:e.style?.className??a?.className,...o.h(a,r)},`arc-${r}`));return(0,s.jsx)("g",{className:e,transform:i?`translate(${u}, ${p})`:void 0,children:m})},d=r("./src/helpers/layoutRadialLabels/layoutRadialLabels.ts");function useArcLabels(e){let a=useArcLayout(e),{labelSize:r,placement:s,insideRadius:t,outsideRadius:l,leaderLine:o,gap:n,height:c}=e;return(0,i.useMemo)(()=>d.T(a.arcs,a.cx,a.cy,{labelSize:r,placement:s,insideRadius:t,outsideRadius:l,leaderLine:o,gap:n,height:c}),[a,r,s,t,l,o,n,c])}}}]);
//# sourceMappingURL=plots-ArcPlot-ArcPlot-stories.794892e1.iframe.bundle.js.map