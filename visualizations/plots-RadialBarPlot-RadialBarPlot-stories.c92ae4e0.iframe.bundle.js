"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["ub"],{"./src/plots/RadialBarPlot/RadialBarPlot.stories.tsx"(a,e,t){t.r(e),t.d(e,{CapacityWarnings:()=>g,DepotCapacity:()=>p,RegionalDepots:()=>u,__namedExportsOrder:()=>m,default:()=>c});var r=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=t("./src/frames/PolarPlot/index.ts"),i=t("./src/plots/RadialBarPlot/components/index.ts"),o=t("./src/plots/RadialBarPlot/getRadialBarLayout/getRadialBarLayout.ts");function RadialBarPlot(a){let{data:e,angularPadding:t=0,config:l,className:d}=a,n=o.b(s.b(a),e,t,"distance");return(0,r.jsx)(i.V,{sectors:n,config:l,className:d})}var l=t("./src/plots/RadialBarPlot/useRadialBarLabels/index.ts"),d=t("./src/shapes/Label/index.ts");let n=[{id:"North",value:25},{id:"East",value:100},{id:"South",value:0},{id:"West",value:50}];function CapacityLabels(a){let e=l.P({...a,labelSize:{width:48,height:20}});return(0,r.jsx)("g",{"aria-hidden":"true",pointerEvents:"none",className:"capacity-labels",children:e.map(({datum:a,index:e,labelProps:t})=>(0,r.jsx)(d.A,{...t,text:`${a.value}%`,fillColor:"#163b46",fontSize:14,fontWeight:700},e))})}function Capacity({width:a=380,angularPadding:e=0,data:t=n}){return(0,r.jsxs)("figure",{style:{margin:0,width:a,fontFamily:"Arial, sans-serif",color:"#163b46"},children:[(0,r.jsx)("figcaption",{style:{fontSize:18,fontWeight:700},children:"Storage capacity used by depot"}),(0,r.jsxs)(s.A,{width:a,height:300,role:"img","aria-label":"Storage used as a percentage of capacity. Distance from the inner ring represents the percentage.",innerRadius:20,outerRadius:100,angleDomain:{spokes:t.map(({id:a})=>a)},radiusDomain:[0,100],axes:{radiusTicks:[0,25,50,75,100],showTicks:!1,showLabels:!1},children:[(0,r.jsx)(RadialBarPlot,{data:t,angularPadding:e,className:"capacity-bars",config:{fillColor:"#09756f",strokeColor:"white",strokeWidth:1}}),(0,r.jsx)(CapacityLabels,{data:t,angularPadding:e})]}),(0,r.jsxs)("table",{style:{width:"100%",textAlign:"center"},children:[(0,r.jsx)("thead",{children:(0,r.jsx)("tr",{children:t.map(({id:a})=>(0,r.jsx)("th",{scope:"col",children:a},a))})}),(0,r.jsx)("tbody",{children:(0,r.jsx)("tr",{children:t.map(({id:a,value:e})=>(0,r.jsxs)("td",{children:[e,"%"]},a))})})]})]})}var c={title:"Plots/RadialBarPlot",component:RadialBarPlot,parameters:{layout:"centered"},tags:["autodocs"]};let p={render:Capacity,args:{width:380,angularPadding:0},argTypes:{width:{control:{type:"range",min:320,max:560,step:20}},angularPadding:{control:{type:"range",min:0,max:.5,step:.05}}}},u={...p,args:{...p.args,angularPadding:.16,data:["N","NE","SE","S","SW","NW"].map((a,e)=>({id:a,value:[65,45,98,84,55,72][e]}))}},g={...p,args:{...p.args,angularPadding:.06,data:[{id:"North",value:76},{id:"East",value:96,style:{fillColor:"#bc4524"}},{id:"South",value:58},{id:"West",value:92,style:{fillColor:"#bc4524"}}]}},m=["DepotCapacity","RegionalDepots","CapacityWarnings"];p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: Capacity,
  args: { width: 380, angularPadding: 0 },
  argTypes: {
    width: { control: { type: 'range', min: 320, max: 560, step: 20 } },
    angularPadding: { control: { type: 'range', min: 0, max: 0.5, step: 0.05 } },
  },
}`,...p.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  ...DepotCapacity,
  args: {
    ...DepotCapacity.args,
    angularPadding: 0.16,
    data: ['N', 'NE', 'SE', 'S', 'SW', 'NW'].map((id, i) => ({ id, value: [65, 45, 98, 84, 55, 72][i] })),
  },
}`,...u.parameters?.docs?.source},description:{story:"Compare six depots with space between the bars.",...u.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  ...DepotCapacity,
  args: {
    ...DepotCapacity.args,
    angularPadding: 0.06,
    data: [
      { id: 'North', value: 76 },
      { id: 'East', value: 96, style: { fillColor: '#bc4524' } },
      { id: 'South', value: 58 },
      { id: 'West', value: 92, style: { fillColor: '#bc4524' } },
    ],
  },
}`,...g.parameters?.docs?.source},description:{story:"Orange marks depots above 90% capacity.",...g.parameters?.docs?.description}}}}}]);