"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["ge"],{"./src/plots/DensityContourPlot/DensityContourPlot.stories.tsx"(e,t,r){r.r(t),r.d(t,{CentralCluster:()=>j,DiagonalTrend:()=>w,TwoClusters:()=>b,__namedExportsOrder:()=>v,default:()=>C});var s=r("storybook/actions"),o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),n=r("./src/components/ContourLevels/index.ts"),a=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),i=r("./node_modules/.pnpm/d3-contour@4.0.3/node_modules/d3-contour/dist/d3-contour.mjs"),l=r("./src/frames/CartesianPlot/index.ts"),d=r("./src/helpers/contourLayout/contourLayout.ts"),c=r("./src/helpers/transformPoints/transformPoints.ts"),u=r("./src/plots/ScatterPlot/useScatterLayout/index.ts");function useDensityContourLayout_useDensityContourLayout(e){let{data:t,bandwidth:r,thresholds:s}=e,{contentLeft:o,contentTop:n,contentWidth:y,contentHeight:x,xScale:h,yScale:m,invertYAxis:p}=l.j({...e,calculateDomains:u.y});return(0,a.useMemo)(()=>{let e={contentLeft:o,contentTop:n,contentWidth:y,contentHeight:x};if(!Number.isFinite(r)||r<=0)throw RangeError("DensityContourPlot bandwidth must be finite and positive");if(d.J(s,"DensityContourPlot"),s[0]<0)throw RangeError("DensityContourPlot thresholds must be nonnegative");if(!t.length||!s.length||y<=0||x<=0)return{bounds:e,levels:[]};let a={...e,xScale:h,yScale:m,invertYAxis:p},l=t.map(e=>c.v(e,a)),u=i.f().x(e=>e.x-o).y(e=>e.y-n).size([y,x]).bandwidth(r).thresholds([...s]);return d.j(u(l),e,(e,t)=>({x:e+o,y:t+n}))},[t,r,s,o,n,y,x,h,m,p])}function DensityContourPlot(e){let t=useDensityContourLayout_useDensityContourLayout(e);return(0,o.jsx)(n.A,{...e,layout:t})}var y=r("./src/components/Legend/index.ts"),x=r("./src/shapes/Label/index.ts"),h=r("./src/stories/index.ts"),m=r("./src/plots/ScatterPlot/index.ts");let p=[{x:23,y:48},{x:27,y:52},{x:25,y:50},{x:73,y:48},{x:77,y:52},{x:75,y:50},{x:50,y:90}],g=[3e-4,8e-4],f=["#a7dce6","#3186a3"],format=e=>`≥ ${e}`;function DensityLayer(e){let t=useDensityContourLayout_useDensityContourLayout(e),r=d.e(t,{...e,labelSize:{width:60,height:16}});return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n.A,{...e,layout:t}),(0,o.jsx)("g",{pointerEvents:"none","aria-hidden":"true",children:r.map(({index:e,datum:t,labelProps:r})=>(0,o.jsx)(x.A,{...r,text:String(t),fontSize:12,backgroundColor:"#fff",fillColor:"#17394b"},e))})]})}var C={title:"Plots/DensityContourPlot",component:DensityContourPlot,parameters:{layout:"centered"},tags:["autodocs"]};let b={render:function Clusters({width:e=300,data:t=p,bandwidth:r=14,invertYAxis:s=!1,config:n}){let a=n?.colorScale??((e,t)=>f[t]);return(0,o.jsxs)("figure",{style:{margin:0,fontFamily:"Arial, sans-serif",color:"#17394b"},children:[(0,o.jsx)("figcaption",{children:"Observations per square SVG unit"}),(0,o.jsx)("div",{role:"img","aria-label":t===p?"Two groups of three observations and one isolated point":`Density contours over ${t.length} observations`,children:(0,o.jsxs)(l.h,{width:e,height:260,padding:[12,18,16,10],xMin:0,xMax:100,yMin:0,yMax:100,invertYAxis:s,children:[(0,o.jsx)(DensityLayer,{data:t,bandwidth:r,thresholds:g,config:{...n,colorScale:a}}),(0,o.jsx)(m.A,{data:t,config:{defaultSize:3,fillColor:"#17394b",strokeColor:"#fff",strokeWidth:1}})]})}),(0,o.jsx)("svg",{width:e,height:60,children:(0,o.jsx)(y.A,{width:e,height:60,direction:"column","aria-label":"Observations per square SVG unit",items:g.map((e,t)=>({id:e,label:format(e),color:a(e,t)}))})}),(0,o.jsxs)("table",{children:[(0,o.jsx)("caption",{children:"Observation coordinates"}),(0,o.jsx)("thead",{children:(0,o.jsxs)("tr",{children:[(0,o.jsx)("th",{children:"X"}),(0,o.jsx)("th",{children:"Y"})]})}),(0,o.jsx)("tbody",{children:t.map(({x:e,y:t})=>(0,o.jsxs)("tr",{children:[(0,o.jsx)("td",{children:e}),(0,o.jsx)("td",{children:t})]},`${e}:${t}`))})]}),n?.onClick&&(0,o.jsx)(h.r,{label:"Select density",items:g.map(format),onSelect:(e,t)=>n.onClick?.({datum:g[e],index:e,event:t})})]})},args:{width:300,bandwidth:14,invertYAxis:!1,config:{onClick:(0,s.action)("Selected density")}},argTypes:{width:{control:{type:"range",min:260,max:520,step:10}},bandwidth:{control:{type:"range",min:6,max:24,step:1}}}},w={...b,args:{...b.args,bandwidth:17,data:Array.from({length:21},(e,t)=>({x:20+3*t,y:20+3*t+(t%3-1)*5}))}},j={...b,args:{...b.args,bandwidth:20,data:[{x:45,y:48},{x:51,y:47},{x:50,y:50},{x:53,y:55},{x:47,y:56},{x:48,y:44},{x:10,y:88},{x:92,y:12}]}},v=["TwoClusters","DiagonalTrend","CentralCluster"];b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: Clusters,
  args: { width: 300, bandwidth: 14, invertYAxis: false, config: { onClick: action('Selected density') } },
  argTypes: {
    width: { control: { type: 'range', min: 260, max: 520, step: 10 } },
    bandwidth: { control: { type: 'range', min: 6, max: 24, step: 1 } },
  },
}`,...b.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  ...TwoClusters,
  args: {
    ...TwoClusters.args,
    bandwidth: 17,
    data: Array.from({ length: 21 }, (_, i) => ({ x: 20 + i * 3, y: 20 + i * 3 + ((i % 3) - 1) * 5 })),
  },
}`,...w.parameters?.docs?.source},description:{story:"Nearby observations merge into a ridge running from low to high values.",...w.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  ...TwoClusters,
  args: {
    ...TwoClusters.args,
    bandwidth: 20,
    data: [
      { x: 45, y: 48 },
      { x: 51, y: 47 },
      { x: 50, y: 50 },
      { x: 53, y: 55 },
      { x: 47, y: 56 },
      { x: 48, y: 44 },
      { x: 10, y: 88 },
      { x: 92, y: 12 },
    ],
  },
}`,...j.parameters?.docs?.source},description:{story:"Six nearby observations form a peak between two outliers.",...j.parameters?.docs?.description}}}}}]);