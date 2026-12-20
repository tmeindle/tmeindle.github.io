"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["cp"],{"./src/layouts/StackLayout/StackLayout.stories.tsx"(e,t,o){o.r(t),o.d(t,{Basic:()=>u,ComplexChart:()=>x,SimpleStack:()=>k,WithPadding:()=>m,__namedExportsOrder:()=>f,default:()=>p});var r=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=o("./src/layouts/StackLayout/index.ts"),i=o("./src/plots/ScatterPlot/index.ts"),a=o("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs"),n=o("./src/shapes/Axis/index.ts"),d=o("./src/components/withPositionProps/index.ts");let l=d.A(n.A);var c=o("./src/shapes/GridLines/index.ts");let h=d.A(c.A);o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js");let Template=e=>(0,r.jsx)("svg",{width:e.width,height:e.height,children:(0,r.jsx)(s.A,{...e})});function ContentViewport({left:e=0,top:t=0,...o}){return(0,r.jsx)("svg",{x:e,y:t,...o})}var p={title:"Layouts/StackLayout",component:s.A,parameters:{layout:"centered"},tags:["autodocs"]};let u={render:Template,args:{width:200,height:150,padding:10,children:(0,r.jsxs)(ContentViewport,{children:[(0,r.jsx)("rect",{width:"100%",height:"100%",fill:"#f0f0f0",stroke:"#ccc",strokeWidth:1}),(0,r.jsx)("rect",{width:"100%",height:"100%",fill:"#4285f4",opacity:.7}),(0,r.jsx)("circle",{cx:"50%",cy:"50%",r:"30",fill:"#ea4335",opacity:.8})]})}},m={render:Template,args:{width:250,height:180,padding:[20,15,25,30],children:(0,r.jsxs)(ContentViewport,{children:[(0,r.jsx)("rect",{width:"100%",height:"100%",fill:"#e3f2fd",stroke:"#1976d2",strokeWidth:2}),(0,r.jsx)("rect",{width:"100%",height:"100%",fill:"#bbdefb",opacity:.8}),(0,r.jsx)("text",{x:"50%",y:"50%",textAnchor:"middle",dominantBaseline:"middle",fill:"#0d47a1",fontSize:"16",children:"Padded Content"})]})}},x={render:Template,args:{width:640,height:490,padding:20,children:[(0,r.jsx)(h,{left:0,top:0,xTickValues:[0,100,200,300,400,500,600],yTickValues:[0,75,150,225,300,375,450],strokeColor:"#d1d5db",strokeWidth:1,strokeOpacity:.8},"major-grid"),(0,r.jsx)(l,{left:0,top:0,orientation:"vertical",axisAnchor:"start",tickValues:[0,75,150,225,300,375,450],tickSize:10,tickAnchor:"end",strokeColor:"#1f2937",strokeWidth:2},"y-axis"),(0,r.jsx)(l,{left:0,top:450,orientation:"horizontal",axisAnchor:"start",tickValues:[0,100,200,300,400,500,600],tickSize:10,tickAnchor:"start",strokeColor:"#1f2937",strokeWidth:2},"x-axis"),(0,r.jsx)(i.A,{padding:0,data:Array.from({length:80},(e,t)=>{let o=Math.floor(t/20);return{x:100*Math.random(),y:100*Math.random(),shape:["circle","star","polygon","asterisk"][o],size:5+4*Math.random(),style:{fillColor:["#3b82f6","#ef4444","#10b981","#f59e0b"][o],fillOpacity:.7,strokeColor:"#1f2937",strokeWidth:1}}}),xScale:a.m().domain([0,100]).range([0,480]),yScale:a.m().domain([0,100]).range([350,0]),config:{strokeColor:"#1f2937",strokeWidth:1}},"main-data")]}},k={render:Template,args:{width:300,height:200,padding:20,children:(0,r.jsxs)(ContentViewport,{children:[(0,r.jsx)("rect",{width:"100%",height:"100%",fill:"#fee2e2"}),(0,r.jsx)("rect",{width:"100%",height:"100%",fill:"#fbbf24",opacity:.7}),(0,r.jsx)("rect",{width:"100%",height:"100%",fill:"#34d399",opacity:.5})]})}},f=["Basic","WithPadding","ComplexChart","SimpleStack"];u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 200,
    height: 150,
    padding: 10,
    children: <ContentViewport>
      <rect width="100%" height="100%" fill="#f0f0f0" stroke="#ccc" strokeWidth={1} />
      <rect width="100%" height="100%" fill="#4285f4" opacity={0.7} />
      <circle cx="50%" cy="50%" r="30" fill="#ea4335" opacity={0.8} />
    </ContentViewport>,
  },
}`,...u.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 250,
    height: 180,
    padding: [20, 15, 25, 30],
    children: <ContentViewport>
      <rect width="100%" height="100%" fill="#e3f2fd" stroke="#1976d2" strokeWidth={2} />
      <rect width="100%" height="100%" fill="#bbdefb" opacity={0.8} />
      <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" fill="#0d47a1" fontSize="16">
        Padded Content
      </text>
    </ContentViewport>,
  },
}`,...m.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 640,
    height: 490,
    padding: 20,
    children: [
      <PositionalGridLines
        key="major-grid"
        left={0}
        top={0}
        xTickValues={[0, 100, 200, 300, 400,500,600]}
        yTickValues={[0, 75, 150, 225, 300, 375, 450]}
        strokeColor="#d1d5db"
        strokeWidth={1}
        strokeOpacity={0.8}
      />,
      // Axes
      <PositionalAxis
        key="y-axis"
        left={0}
        top={0}
        orientation="vertical"
        axisAnchor="start"
        tickValues={[0, 75, 150, 225, 300, 375, 450]}
        tickSize={10}
        tickAnchor="end"
        strokeColor="#1f2937"
        strokeWidth={2}
      />,
      
      <PositionalAxis
        key="x-axis"
        left={0}
        top={450}
        orientation="horizontal"
        axisAnchor="start"
        tickValues={[0, 100, 200, 300, 400,500,600]}
        tickSize={10}
        tickAnchor="start"
        strokeColor="#1f2937"
        strokeWidth={2}
      />,
      
      // Data visualization
      <ScatterPlot
        key="main-data"
        padding={0}
        data={Array.from({ length: 80 }, (_, i) => {
          const category = Math.floor(i / 20);
          const shapes = ['circle', 'star', 'polygon', 'asterisk'] as const;
          const colors = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b'];
          
          return {
            x: Math.random() * 100,
            y: Math.random() * 100,
            shape: shapes[category],
            size: 5 + Math.random() * 4,
            style: {
              fillColor: colors[category],
              fillOpacity: 0.7,
              strokeColor: "#1f2937",
              strokeWidth: 1,
            }
          };
        })}
        xScale={scaleLinear().domain([0, 100]).range([0, 480])}
        yScale={scaleLinear().domain([0, 100]).range([350, 0])}
        config={{
          strokeColor: "#1f2937",
          strokeWidth: 1,
        }}
      />,
    ],
  },
}`,...x.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 300,
    height: 200,
    padding: 20,
    children: <ContentViewport>
      <rect width="100%" height="100%" fill="#fee2e2" />
      <rect width="100%" height="100%" fill="#fbbf24" opacity={0.7} />
      <rect width="100%" height="100%" fill="#34d399" opacity={0.5} />
    </ContentViewport>,
  },
}`,...k.parameters?.docs?.source}}}},"./src/components/withPositionProps/index.ts"(e,t,o){o.d(t,{A:()=>withPositionProps_withPositionProps});var r=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),withPositionProps_withPositionProps=function withPositionProps(e){return r.forwardRef((t,o)=>{let{top:s,left:i,...a}=t,n={...a,x:i,y:s};return r.createElement(e,{...n,ref:o})})}},"./src/layouts/StackLayout/index.ts"(e,t,o){o.d(t,{A:()=>StackLayout_StackLayout});var r=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),i=o("./src/helpers/propertyUtils/propertyUtils.ts"),a=o("./src/components/Tooltip/index.ts"),StackLayout_StackLayout=({id:e,top:t=0,left:o=0,width:n=0,height:d=0,padding:l,allowOverflow:c=!0,opacity:h,tooltipContent:p,isTooltipActive:u,tooltipStyle:m={},onClick:x,onContextMenu:k,onDoubleClick:f,onMouseDown:y,onMouseUp:g,onMouseEnter:w,onMouseLeave:j,onMouseMove:C,onMouseOver:S,onMouseOut:M,onFocus:A,onBlur:_,children:b})=>{let[v,L]=(0,s.useState)(null),[P,W,z,V]=i.f(l),T=Math.max(0,n-V-W),O=Math.max(0,d-P-z),D=[...s.Children.toArray(b).filter(Boolean).map((e,t)=>s.cloneElement(e,{left:(e.props.left??0)+V,top:(e.props.top??0)+P,width:e.props.width??T,height:e.props.height??O}))].sort((e,t)=>{let o=e?.props?.zIndex??0,r=t?.props?.zIndex??0;return o<r?-1:+(o>r)});return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("svg",{id:e??"Layout",ref:L,x:o,y:t,width:n,height:d,style:{opacity:h,overflow:c?"visible":"hidden"},onClick:x,onContextMenu:k,onDoubleClick:f,onMouseDown:y,onMouseUp:g,onMouseEnter:w,onMouseLeave:j,onMouseMove:C,onMouseOver:S,onMouseOut:M,onFocus:A,onBlur:_,children:D}),(0,r.jsx)(a.A,{anchor:v,active:u,tooltipStyle:m,children:p},"tooltip")]})}},"./src/shapes/Axis/index.ts"(e,t,o){o.d(t,{A:()=>Axis_Axis});var r=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),i=o("./src/components/Tooltip/index.ts"),Axis_Axis=({id:e,x:t=0,y:o=0,length:a,tickSize:n=10,axisAnchor:d="start",tickValues:l=[],orientation:c="horizontal",tickAnchor:h="start",showTicks:p=!0,strokeColor:u="black",strokeWidth:m=1,strokeOpacity:x,strokeDasharray:k,tickStrokeColor:f,tickStrokeWidth:y,tickStrokeOpacity:g,tickStrokeDasharray:w,opacity:j,className:C,tooltipContent:S,isTooltipActive:M,tooltipStyle:A={},onClick:_,onContextMenu:b,onDoubleClick:v,onMouseDown:L,onMouseUp:P,onMouseEnter:W,onMouseLeave:z,onMouseMove:V,onMouseOver:T,onMouseOut:O,onFocus:D,onBlur:B})=>{let[G,E]=(0,s.useState)(null),F="horizontal"===c,U=a??l.reduce((e,t)=>Math.max(e,t),l[0]??0),$=t,I=o;if(F)switch(d){case"middle":$=t-U/2;break;case"end":$=t-U}else switch(d){case"middle":I=o-U/2;break;case"end":I=o-U}let[N,R]=[$,I],[q,H]=F?[$+U,I]:[$,I+U],J=f||u,K=y??m,Q=g??x;return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)("g",{id:e,ref:E,className:C,opacity:j,onClick:_,onContextMenu:b,onDoubleClick:v,onMouseDown:L,onMouseUp:P,onMouseEnter:W,onMouseLeave:z,onMouseMove:V,onMouseOver:T,onMouseOut:O,onFocus:D,onBlur:B,children:[(0,r.jsx)("line",{x1:N,y1:R,x2:q,y2:H,stroke:u,strokeWidth:m,strokeOpacity:x,strokeDasharray:k?.toString()}),p&&l.map((e,t)=>{let{tickX1:o,tickY1:s,tickX2:i,tickY2:a}=(e=>{let t,o,r,s;if(F){let i=$+e;switch(t=i,r=i,h){case"start":o=I,s=I+n;break;case"end":o=I-n,s=I;break;case"middle":o=I-n/2,s=I+n/2}}else{let i=I+e;switch(o=i,s=i,h){case"start":t=$,r=$+n;break;case"end":t=$-n,r=$;break;case"middle":t=$-n/2,r=$+n/2}}return{tickX1:t,tickY1:o,tickX2:r,tickY2:s}})(e);return(0,r.jsx)("line",{x1:o,y1:s,x2:i,y2:a,stroke:J,strokeWidth:K,strokeOpacity:Q,strokeDasharray:w?.toString()},`tick-${t}`)})]}),null!=S&&!1!==S&&(0,r.jsx)(i.m,{active:M,anchor:G,tooltipStyle:A,children:S})]})}},"./src/shapes/GridLines/index.ts"(e,t,o){o.d(t,{A:()=>GridLines_GridLines});var r=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),i=o("./src/components/Tooltip/index.ts"),GridLines_GridLines=({id:e,x:t=0,y:o=0,width:a,height:n,xTickValues:d=[],yTickValues:l=[],strokeColor:c="#e5e7eb",strokeWidth:h=1,strokeOpacity:p,strokeDasharray:u,opacity:m,className:x,tooltipContent:k,isTooltipActive:f,tooltipStyle:y={},onClick:g,onContextMenu:w,onDoubleClick:j,onMouseDown:C,onMouseUp:S,onMouseEnter:M,onMouseLeave:A,onMouseMove:_,onMouseOver:b,onMouseOut:v,onFocus:L,onBlur:P})=>{let[W,z]=(0,s.useState)(null);return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)("g",{id:e,ref:z,className:x,opacity:m,onClick:g,onContextMenu:w,onDoubleClick:j,onMouseDown:C,onMouseUp:S,onMouseEnter:M,onMouseLeave:A,onMouseMove:_,onMouseOver:b,onMouseOut:v,onFocus:L,onBlur:P,children:[d.map((e,s)=>(0,r.jsx)("line",{x1:e+t,y1:o,x2:e+t,y2:(n??0)+o,stroke:c,strokeWidth:h,strokeOpacity:p,strokeDasharray:u?.toString()},`vertical-${s}`)),l.map((e,s)=>(0,r.jsx)("line",{x1:t,y1:e+o,x2:(a??0)+t,y2:e+o,stroke:c,strokeWidth:h,strokeOpacity:p,strokeDasharray:u?.toString()},`horizontal-${s}`))]}),null!=k&&!1!==k&&(0,r.jsx)(i.m,{active:f,anchor:W,tooltipStyle:y,children:k})]})}}}]);