"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["vi"],{"./src/plots/RulePlot/RulePlot.stories.tsx"(e,a,s){s.r(a),s.d(a,{CampaignDates:()=>m,Targets:()=>u,WeeklyBenchmarks:()=>x,__namedExportsOrder:()=>h,default:()=>p});var r=s("./src/plots/RulePlot/index.ts"),t=s("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=s("./src/frames/CartesianPlot/index.ts"),i=s("./src/shapes/Label/index.ts"),l=s("./src/plots/LabelPlot/index.ts"),n=s("./src/plots/LinePlot/index.ts"),d=s("./src/plots/ScatterPlot/index.ts");let c=[28,35,31,45,41,57,66,62,73,81,77,87].map((e,a)=>({x:a+1,y:e})),g=[{axis:"x",value:6,name:"Launch",style:{strokeColor:"#9b4416"}},{axis:"y",value:50,name:"Goal · 50",style:{strokeColor:"#0b7763",strokeDasharray:[6,4]}}];function GuideLabels(e){let a=r.d({...e,labelSize:{width:80,height:20}});return(0,t.jsx)("g",{pointerEvents:"none","aria-hidden":"true",children:a.map(({datum:e,labelProps:a})=>(0,t.jsx)(i.A,{...a,text:e.name,fontSize:14,fontWeight:700,fillColor:e.style?.strokeColor},e.name))})}function WeeklySignups({width:e=680,guides:a=g,description:s="The first week above the goal of 50 was launch week."}){return(0,t.jsxs)("figure",{style:{margin:0,width:e,fontFamily:"Arial, sans-serif",color:"#182e47"},children:[(0,t.jsx)("figcaption",{style:{fontWeight:700,fontSize:21},children:"Weekly signups"}),(0,t.jsx)("p",{style:{margin:"6px 0 0",fontSize:14},children:s}),(0,t.jsx)("div",{role:"img","aria-label":`Weekly signups were ${c.map(({y:e})=>e).join(", ")}. ${s}`,children:(0,t.jsxs)(o.h,{width:e,height:286,padding:[20,26,32,40],xMin:1,xMax:12,yMin:0,yMax:100,axes:[{position:"left",renderAxis:!1,renderGridLines:!0,tickValues:[0,25,75,100],gridStyle:{strokeColor:"#dce4ec"}}],children:[(0,t.jsx)(l.A,{left:-40,top:-10,data:[0,25,50,75,100].map(e=>({x:1,y:e,label:String(e)})),config:{width:32,height:20,anchor:"centerRight"}}),(0,t.jsx)(l.A,{left:-22,top:6,data:c.map(({x:e})=>({x:e,y:0,label:String(e)})),config:{width:44,height:20}}),(0,t.jsx)(r.A,{data:a,className:"guides"}),(0,t.jsx)(n.A,{data:[{points:c}],config:{strokeColor:"#255c9c",strokeWidth:2.5}}),(0,t.jsx)(d.A,{data:c,config:{defaultSize:4,fillColor:"#255c9c"}}),(0,t.jsx)(GuideLabels,{data:a})]})})]})}var p={title:"Plots/RulePlot",component:r.A,parameters:{layout:"centered"},tags:["autodocs"]};let u={render:WeeklySignups,args:{width:680},argTypes:{width:{control:{type:"range",min:540,max:920,step:20}}}},m={...u,args:{...u.args,description:"The campaign ran from week 3 to week 8.",guides:[{axis:"x",value:3,name:"Start",style:{strokeColor:"#127466"}},{axis:"x",value:8,name:"End",style:{strokeColor:"#aa4b23",strokeDasharray:[4,3]}}]}},x={...u,args:{...u.args,description:"Weekly signups passed 40 in week 4 and 60 in week 7.",guides:[{axis:"y",value:40,name:"Base · 40",style:{strokeColor:"#6b4a99",strokeDasharray:[2,2]}},{axis:"y",value:60,name:"Goal · 60",style:{strokeColor:"#127466"}}]}},h=["Targets","CampaignDates","WeeklyBenchmarks"];u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: WeeklySignups,
  args: { width: 680 },
  argTypes: { width: { control: { type: 'range', min: 540, max: 920, step: 20 } } },
}`,...u.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  ...Targets,
  args: {
    ...Targets.args,
    description: 'The campaign ran from week 3 to week 8.',
    guides: [
      { axis: 'x', value: 3, name: 'Start', style: { strokeColor: '#127466' } },
      { axis: 'x', value: 8, name: 'End', style: { strokeColor: '#aa4b23', strokeDasharray: [4, 3] } },
    ],
  },
}`,...m.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  ...Targets,
  args: {
    ...Targets.args,
    description: 'Weekly signups passed 40 in week 4 and 60 in week 7.',
    guides: [
      { axis: 'y', value: 40, name: 'Base \xb7 40', style: { strokeColor: '#6b4a99', strokeDasharray: [2, 2] } },
      { axis: 'y', value: 60, name: 'Goal \xb7 60', style: { strokeColor: '#127466' } },
    ],
  },
}`,...x.parameters?.docs?.source}}}}}]);