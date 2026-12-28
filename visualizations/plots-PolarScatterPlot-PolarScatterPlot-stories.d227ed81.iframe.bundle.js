"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["oj"],{"./src/plots/PolarScatterPlot/PolarScatterPlot.stories.tsx"(e,a,r){r.r(a),r.d(a,{MidnightReadings:()=>g,PeakDemand:()=>u,ThreeHourReadings:()=>h,__namedExportsOrder:()=>p,default:()=>c});var t=r("storybook/actions"),i=r("./src/plots/PolarScatterPlot/index.ts"),s=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),n=r("./src/frames/PolarPlot/index.ts"),o=r("./src/shapes/Label/index.ts"),d=r("./src/stories/index.ts");let l=[{id:"start",angle:0,radius:30},{id:"morning",angle:6,radius:50,size:8},{id:"noon",angle:12,radius:75},{id:"evening",angle:18,radius:60},{id:"end",angle:24,radius:90}];function ReadingLayer(e){let a=i.N({...e,labelSize:{width:28,height:18}});return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i.A,{...e,className:"readings"}),(0,s.jsx)("g",{className:"reading-labels",pointerEvents:"none","aria-hidden":"true",children:a.map(({datum:e,labelProps:a})=>(0,s.jsx)(o.A,{...a,x:a.x-24*(24===e.angle),text:String(e.radius),backgroundColor:"white",fontSize:13,fillColor:"#153b60"},e.id))})]})}function HourlyReadings({data:e,width:a=360,height:r=320,config:t}){return(0,s.jsxs)("figure",{style:{margin:0,width:a,color:"#153b60",fontFamily:"Arial, sans-serif"},children:[(0,s.jsx)("figcaption",{children:"Electricity demand by hour (kW)"}),(0,s.jsx)("div",{role:"img","aria-label":"Power in kilowatts by hour, clockwise from midnight.",children:(0,s.jsx)(n.A,{width:a,height:r,padding:[12,12,8,20],angleDomain:[0,24],radiusDomain:[0,100],axes:{angleTicks:[0,6,12,18,24],radiusTicks:[25,50,75,100],formatRadius:()=>"",labelInset:30,formatAngle:e=>`${e}:00`},children:(0,s.jsx)(ReadingLayer,{data:e,config:{fillColor:"#036e91",...t}})})}),(0,s.jsxs)("table",{"aria-label":"Hourly demand",style:{width:"100%",textAlign:"right"},children:[(0,s.jsx)("thead",{children:(0,s.jsxs)("tr",{children:[(0,s.jsx)("th",{scope:"col",children:"Hour"}),(0,s.jsx)("th",{scope:"col",children:"Demand (kW)"})]})}),(0,s.jsx)("tbody",{children:e.map(({id:e,angle:a,radius:r})=>(0,s.jsxs)("tr",{children:[(0,s.jsxs)("th",{scope:"row",children:[a,":00"]}),(0,s.jsx)("td",{children:r})]},e))})]}),t?.onClick&&(0,s.jsx)(d.r,{label:"Select a reading",items:e.map(({angle:e,radius:a})=>`${e}:00, ${a} kW`),onSelect:(a,r)=>t.onClick?.({datum:e[a],index:a,event:r})})]})}var c={title:"Plots/PolarScatterPlot",component:i.A,parameters:{layout:"centered"},tags:["autodocs"]};let g={render:HourlyReadings,args:{data:l,width:360,height:320,config:{defaultSize:4,onClick:(0,t.action)("Select observation")}},argTypes:{width:{control:{type:"range",min:300,max:600,step:10}}}},u={...g,args:{...g.args,width:400,height:380,data:l.map(e=>e.radius>=75?{...e,shape:"star",size:10,style:{fillColor:"#bc4524"}}:e)}},h={...g,args:{...g.args,width:400,height:380,data:[45,27,54,80,69,55,84,58].map((e,a)=>({id:a,angle:3*a,radius:e})),config:{...g.args?.config,defaultShape:"ring",defaultSize:7}}},p=["MidnightReadings","PeakDemand","ThreeHourReadings"];g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: HourlyReadings,
  args: {
    data: observations,
    width: 360,
    height: 320,
    config: { defaultSize: 4, onClick: action('Select observation') },
  },
  argTypes: { width: { control: { type: 'range', min: 300, max: 600, step: 10 } } },
}`,...g.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  ...MidnightReadings,
  args: {
    ...MidnightReadings.args,
    width: 400,
    height: 380,
    data: observations.map((point) =>
      point.radius >= 75 ? { ...point, shape: 'star', size: 10, style: { fillColor: '#bc4524' } } : point,
    ),
  },
}`,...u.parameters?.docs?.source},description:{story:"Stars highlight readings at or above 75 kW.",...u.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  ...MidnightReadings,
  args: {
    ...MidnightReadings.args,
    width: 400,
    height: 380,
    data: [45, 27, 54, 80, 69, 55, 84, 58].map((radius, i) => ({ id: i, angle: i * 3, radius })),
    config: { ...MidnightReadings.args?.config, defaultShape: 'ring', defaultSize: 7 },
  },
}`,...h.parameters?.docs?.source},description:{story:"Eight evenly spaced readings start at midnight.",...h.parameters?.docs?.description}}}},"./src/plots/PolarScatterPlot/index.ts"(e,a,r){r.d(a,{A:()=>PolarScatterPlot,N:()=>usePolarScatterLabels});var t=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),i=r("./src/shapes/Symbol/index.ts"),s=r("./src/types/events/events.ts"),n=r("./src/frames/PolarPlot/index.ts");function usePolarScatterLayout(e){let{project:a}=n.b(e);return e.data.flatMap((r,t)=>{let i=a(r.angle,r.radius),s=r.size??e.config?.defaultSize??6;if(!Number.isFinite(s)||s<0)throw RangeError("PolarScatterPlot size must be finite and nonnegative");return i&&s>0?[{datum:r,index:t,...i,size:s}]:[]})}function PolarScatterPlot(e){let{config:a,className:r}=e,n=usePolarScatterLayout(e),o=s.G(a,e=>n[e]);return(0,t.jsx)("g",{className:r,children:n.map(({datum:e,x:r,y:n,size:d},l)=>(0,t.jsx)(i.A,{cx:r,cy:n,radius:d,...i.R(e,a,"#3366cc"),...s.h(o,l)},`${typeof e.id}:${e.id}`))})}function usePolarScatterLabels(e){let{labelSize:{width:a,height:r},gap:t=4}=e,i=usePolarScatterLayout(e);return![a,r,t].every(Number.isFinite)||a<=0||r<=0?[]:i.map(({datum:e,index:i,x:s,y:n,size:o})=>({datum:e,index:i,labelProps:{x:s-a/2,y:n-o-t-r,width:a,height:r,anchor:"center"}}))}}}]);