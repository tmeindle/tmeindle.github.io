"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["3xs"],{"./src/layouts/AxesLayout/AxesLayout.stories.tsx"(e,t,o){o.r(t),o.d(t,{AllAxes:()=>p,SelectiveRendering:()=>u,WithGridLines:()=>y,WithScatterPlotAndScales:()=>k,__namedExportsOrder:()=>g,default:()=>h});var r=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),i=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=o("./src/helpers/propertyUtils/propertyUtils.ts"),l=o("./src/components/Tooltip/index.ts"),n=o("./src/shapes/Axis/index.ts"),a=o("./src/shapes/GridLines/index.ts"),AxesLayout_AxesLayout=({id:e,top:t=0,left:o=0,width:d=0,height:c=0,padding:x,allowOverflow:h=!0,opacity:p,leftAxisTicks:k,rightAxisTicks:u,topAxisTicks:y,bottomAxisTicks:g,config:m={},tooltipContent:A,isTooltipActive:f,tooltipStyle:S={},onClick:C,onContextMenu:b,onDoubleClick:j,onMouseDown:L,onMouseUp:v,onMouseEnter:M,onMouseLeave:G,onMouseMove:w,onMouseOver:z,onMouseOut:T,onFocus:_,onBlur:W,children:O})=>{let[V,R]=(0,i.useState)(null),[B,D,E,P]=s.f(x),shouldRenderAxis=e=>{let{renderAxes:t=!0}=m;return"boolean"==typeof t?t:t[e]??!0},shouldRenderGridLines=e=>{let{renderGridLines:t=!1}=m;return"boolean"==typeof t?t:t[e]??!1},F=k&&shouldRenderAxis("left")?Math.abs(m.leftAxisStyle?.tickSize??10):0,U=u&&shouldRenderAxis("right")?Math.abs(m.rightAxisStyle?.tickSize??10):0,$=y&&shouldRenderAxis("top")?Math.abs(m.topAxisStyle?.tickSize??10):0,I=g&&shouldRenderAxis("bottom")?Math.abs(m.bottomAxisStyle?.tickSize??10):0,N=P+F,Y=B+$,H=Math.max(0,d-P-D-F-U),X=Math.max(0,c-B-E-$-I),q=N+H,J=Y+X,K=[...i.Children.toArray(O).filter(Boolean).map(e=>i.cloneElement(e,{left:(e.props.left??0)+N,top:(e.props.top??0)+Y,width:e.props.width??H,height:e.props.height??X}))].sort((e,t)=>{let o=e?.props?.zIndex??0,r=t?.props?.zIndex??0;return o<r?-1:+(o>r)});return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)("svg",{id:e??"AxesLayout",ref:R,x:o,y:t,width:d,height:c,style:{opacity:p,overflow:h?"visible":"hidden"},onClick:C,onContextMenu:b,onDoubleClick:j,onMouseDown:L,onMouseUp:v,onMouseEnter:M,onMouseLeave:G,onMouseMove:w,onMouseOver:z,onMouseOut:T,onFocus:_,onBlur:W,children:[k&&shouldRenderAxis("left")&&(0,r.jsx)(n.A,{x:N,y:Y,length:X,orientation:"vertical",axisAnchor:"start",tickValues:k,tickAnchor:"end",...m.leftAxisStyle}),u&&shouldRenderAxis("right")&&(0,r.jsx)(n.A,{x:q,y:Y,length:X,orientation:"vertical",axisAnchor:"start",tickValues:u,tickAnchor:"start",...m.rightAxisStyle}),y&&shouldRenderAxis("top")&&(0,r.jsx)(n.A,{x:N,y:Y,length:H,orientation:"horizontal",axisAnchor:"start",tickValues:y,tickAnchor:"end",...m.topAxisStyle}),g&&shouldRenderAxis("bottom")&&(0,r.jsx)(n.A,{x:N,y:J,length:H,orientation:"horizontal",axisAnchor:"start",tickValues:g,tickAnchor:"start",...m.bottomAxisStyle}),y&&shouldRenderGridLines("top")&&(0,r.jsx)(a.A,{x:N,y:Y,width:H,height:X,xTickValues:y,...m.topGridLinesStyle}),u&&shouldRenderGridLines("right")&&(0,r.jsx)(a.A,{x:N,y:Y,width:H,height:X,yTickValues:u,...m.rightGridLinesStyle}),g&&shouldRenderGridLines("bottom")&&(0,r.jsx)(a.A,{x:N,y:Y,width:H,height:X,xTickValues:g,...m.bottomGridLinesStyle}),k&&shouldRenderGridLines("left")&&(0,r.jsx)(a.A,{x:N,y:Y,width:H,height:X,yTickValues:k,...m.leftGridLinesStyle}),K]}),(0,r.jsx)(l.A,{anchor:V,active:f,tooltipStyle:S,children:A},"tooltip")]})},d=o("./src/plots/ScatterPlot/index.ts"),c=o("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs"),x=o("./node_modules/.pnpm/d3-array@3.2.5/node_modules/d3-array/dist/d3-array.mjs");let WithScatterPlotAndScalesExample=e=>{let[t,o,i,l]=s.f(e.padding),n=Math.abs(e.config?.leftAxisStyle?.tickSize??0),a=Math.abs(e.config?.bottomAxisStyle?.tickSize??0),h=(e.width??0)-l-o-n,p=(e.height??0)-t-i-a,k=Array.from({length:40},(e,t)=>({x:Math.random()*h,y:Math.random()*p,shape:["circle","polygon","star","asterisk"][Math.floor(4*Math.random())],size:4+6*Math.random(),style:{fillColor:`hsl(${360*Math.random()}, 70%, 60%)`,fillOpacity:.8}})),u=c.m().domain([0,h]),y=c.m().domain([0,p]),g=x.C(0,h,6),m=x.C(0,p,6);u.domain([g[0],g[1]]).range([0,h]),y.domain([m[0],m[1]]).range([0,p]);let A=x.Ce(g[0],g[1],g.length).map(e=>u(e)),f=x.Ce(m[0],m[1],m.length).map(e=>y(e));return(0,r.jsxs)("div",{style:{padding:"20px",backgroundColor:"#f8f9fa"},children:[(0,r.jsx)("h3",{style:{marginBottom:"10px",color:"#333"},children:"AxesLayout with ScatterPlot using D3 Scales"}),(0,r.jsx)(AxesLayout_AxesLayout,{...e,leftAxisTicks:f,bottomAxisTicks:A,children:(0,r.jsx)(d.A,{data:k,xScale:u,yScale:y,invertYAxis:!0,config:{defaultSize:6,strokeColor:"#fff",strokeWidth:1,onMouseEnter:({event:e,index:t})=>{let o=e.target;o.style.transform="scale(1.3)",o.style.filter="drop-shadow(2px 2px 4px rgba(0,0,0,0.3))"},onMouseLeave:({event:e})=>{let t=e.target;t.style.transform="scale(1)",t.style.filter="none"}}})}),(0,r.jsxs)("div",{style:{marginTop:"15px",fontSize:"12px",color:"#666"},children:[(0,r.jsxs)("p",{children:[(0,r.jsx)("strong",{children:"Content area:"})," ",h,"×",p]}),(0,r.jsxs)("p",{children:[(0,r.jsx)("strong",{children:"X-axis ticks:"})," ",A.map(e=>Math.round(e)).join(", ")]}),(0,r.jsxs)("p",{children:[(0,r.jsx)("strong",{children:"Y-axis ticks:"})," ",f.map(e=>Math.round(e)).join(", ")]}),(0,r.jsx)("p",{children:"Hover over points for interaction effects. Axes and grid lines are generated using D3 scales."})]})]})};function ContentViewport({left:e=0,top:t=0,...o}){return(0,r.jsx)("svg",{x:e,y:t,...o})}var h={title:"Layouts/AxesLayout",component:AxesLayout_AxesLayout,parameters:{layout:"centered",docs:{description:{component:"A layout component that renders axes around content with configurable ticks and styling."}}},args:{width:400,height:300,padding:20}};let p={args:{leftAxisTicks:[0,25,50,75,100],rightAxisTicks:[0,25,50,75,100],topAxisTicks:[0,25,50,75,100],bottomAxisTicks:[0,25,50,75,100],config:{leftAxisStyle:{strokeColor:"#333",tickStrokeColor:"#666"},rightAxisStyle:{strokeColor:"#333",tickStrokeColor:"#666"},topAxisStyle:{strokeColor:"#333",tickStrokeColor:"#666"},bottomAxisStyle:{strokeColor:"#333",tickStrokeColor:"#666"}}},render:e=>(0,r.jsx)("div",{style:{padding:"20px",backgroundColor:"#f5f5f5"},children:(0,r.jsx)(AxesLayout_AxesLayout,{...e,children:(0,r.jsxs)(ContentViewport,{children:[(0,r.jsx)("rect",{x:0,y:0,width:"100%",height:"100%",fill:"rgba(100, 150, 200, 0.2)",stroke:"rgba(100, 150, 200, 0.5)",strokeWidth:1}),(0,r.jsx)("text",{x:"50%",y:"50%",textAnchor:"middle",dominantBaseline:"middle",fill:"#333",fontSize:"14",children:"Content Area"})]})})})},k={args:{width:600,height:400,padding:[0,0,20,20],config:{renderGridLines:{left:!0,bottom:!0},leftAxisStyle:{tickSize:8,strokeColor:"#333",tickStrokeColor:"#666"},bottomAxisStyle:{tickSize:8,strokeColor:"#333",tickStrokeColor:"#666"},leftGridLinesStyle:{strokeColor:"#e0e0e0",strokeWidth:1,strokeOpacity:.7},bottomGridLinesStyle:{strokeColor:"#e0e0e0",strokeWidth:1,strokeOpacity:.7}}},render:e=>(0,r.jsx)(WithScatterPlotAndScalesExample,{...e})},u={args:{width:500,height:350,padding:30,leftAxisTicks:[0,25,50,75,100],rightAxisTicks:[0,25,50,75,100],topAxisTicks:[0,25,50,75,100],bottomAxisTicks:[0,25,50,75,100],config:{renderAxes:{left:!0,bottom:!0,right:!1,top:!1},renderGridLines:{left:!0,bottom:!0,right:!1,top:!1},leftAxisStyle:{strokeColor:"#333",tickStrokeColor:"#666",tickSize:8},bottomAxisStyle:{strokeColor:"#333",tickStrokeColor:"#666",tickSize:8},leftGridLinesStyle:{strokeColor:"#ddd",strokeWidth:1},bottomGridLinesStyle:{strokeColor:"#ddd",strokeWidth:1}}},render:e=>(0,r.jsxs)("div",{style:{padding:"20px",backgroundColor:"#f8f9fa"},children:[(0,r.jsx)("h3",{style:{marginBottom:"10px",color:"#333"},children:"Selective Axes and Grid Lines"}),(0,r.jsx)(AxesLayout_AxesLayout,{...e,children:(0,r.jsxs)(ContentViewport,{children:[(0,r.jsx)("rect",{x:0,y:0,width:"100%",height:"100%",fill:"rgba(100, 150, 200, 0.1)",stroke:"rgba(100, 150, 200, 0.3)",strokeWidth:1}),(0,r.jsx)("text",{x:"50%",y:"50%",textAnchor:"middle",dominantBaseline:"middle",fill:"#333",fontSize:"14",children:"Only Left & Bottom Axes/Grid"})]})}),(0,r.jsxs)("div",{style:{marginTop:"15px",fontSize:"12px",color:"#666"},children:[(0,r.jsx)("p",{children:"This example shows only the left and bottom axes with their corresponding grid lines."}),(0,r.jsx)("p",{children:"The right and top axes are hidden using the renderAxes configuration."})]})]})},y={args:{width:500,height:350,padding:30,leftAxisTicks:[0,20,40,60,80,100],bottomAxisTicks:[0,20,40,60,80,100],config:{renderAxes:{left:!0,bottom:!0,right:!1,top:!1},renderGridLines:!0,leftAxisStyle:{strokeColor:"#333",tickStrokeColor:"#666",tickSize:8},bottomAxisStyle:{strokeColor:"#333",tickStrokeColor:"#666",tickSize:8},leftGridLinesStyle:{strokeColor:"#e0e0e0",strokeWidth:1},bottomGridLinesStyle:{strokeColor:"#e0e0e0",strokeWidth:1}}},render:e=>(0,r.jsxs)("div",{style:{padding:"20px",backgroundColor:"#f8f9fa"},children:[(0,r.jsx)("h3",{style:{marginBottom:"10px",color:"#333"},children:"Grid Lines Enabled"}),(0,r.jsx)(AxesLayout_AxesLayout,{...e,children:(0,r.jsxs)(ContentViewport,{children:[(0,r.jsx)("circle",{cx:"25%",cy:"25%",r:"15",fill:"rgba(255, 100, 100, 0.7)"}),(0,r.jsx)("circle",{cx:"75%",cy:"25%",r:"15",fill:"rgba(100, 255, 100, 0.7)"}),(0,r.jsx)("circle",{cx:"25%",cy:"75%",r:"15",fill:"rgba(100, 100, 255, 0.7)"}),(0,r.jsx)("circle",{cx:"75%",cy:"75%",r:"15",fill:"rgba(255, 255, 100, 0.7)"})]})}),(0,r.jsx)("div",{style:{marginTop:"15px",fontSize:"12px",color:"#666"},children:(0,r.jsx)("p",{children:"Grid lines are enabled globally (renderGridLines: true) to help visualize the coordinate system."})})]})},g=["AllAxes","WithScatterPlotAndScales","SelectiveRendering","WithGridLines"];p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    leftAxisTicks: [0, 25, 50, 75, 100],
    rightAxisTicks: [0, 25, 50, 75, 100],
    topAxisTicks: [0, 25, 50, 75, 100],
    bottomAxisTicks: [0, 25, 50, 75, 100],
    config: {
      leftAxisStyle: { strokeColor: '#333', tickStrokeColor: '#666' },
      rightAxisStyle: { strokeColor: '#333', tickStrokeColor: '#666' },
      topAxisStyle: { strokeColor: '#333', tickStrokeColor: '#666' },
      bottomAxisStyle: { strokeColor: '#333', tickStrokeColor: '#666' }
    }
  },
  render: (args) => (
    <div style={{ padding: '20px', backgroundColor: '#f5f5f5' }}>
      <AxesLayout {...args}>
        <ContentViewport>
          <rect
            x={0}
            y={0}
            width="100%"
            height="100%"
            fill="rgba(100, 150, 200, 0.2)"
            stroke="rgba(100, 150, 200, 0.5)"
            strokeWidth={1}
          />
          <text
            x="50%"
            y="50%"
            textAnchor="middle"
            dominantBaseline="middle"
            fill="#333"
            fontSize="14"
          >
            Content Area
          </text>
        </ContentViewport>
      </AxesLayout>
    </div>
  ),
}`,...p.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    width: 600,
    height: 400,
    padding: [0, 0, 20, 20],
    config: {
      renderGridLines: { left: true, bottom: true },
      leftAxisStyle: { tickSize: 8, strokeColor: '#333', tickStrokeColor: '#666' },
      bottomAxisStyle: { tickSize: 8, strokeColor: '#333', tickStrokeColor: '#666' },
      leftGridLinesStyle: { strokeColor: '#e0e0e0', strokeWidth: 1, strokeOpacity: 0.7 },
      bottomGridLinesStyle: { strokeColor: '#e0e0e0', strokeWidth: 1, strokeOpacity: 0.7 }
    }
  },
  render: (args) => <WithScatterPlotAndScalesExample {...args} />,
}`,...k.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    width: 500,
    height: 350,
    padding: 30,
    leftAxisTicks: [0, 25, 50, 75, 100],
    rightAxisTicks: [0, 25, 50, 75, 100],
    topAxisTicks: [0, 25, 50, 75, 100],
    bottomAxisTicks: [0, 25, 50, 75, 100],
    config: {
      renderAxes: { left: true, bottom: true, right: false, top: false },
      renderGridLines: { left: true, bottom: true, right: false, top: false },
      leftAxisStyle: { strokeColor: '#333', tickStrokeColor: '#666', tickSize: 8 },
      bottomAxisStyle: { strokeColor: '#333', tickStrokeColor: '#666', tickSize: 8 },
      leftGridLinesStyle: { strokeColor: '#ddd', strokeWidth: 1 },
      bottomGridLinesStyle: { strokeColor: '#ddd', strokeWidth: 1 }
    }
  },
  render: (args) => (
    <div style={{ padding: '20px', backgroundColor: '#f8f9fa' }}>
      <h3 style={{ marginBottom: '10px', color: '#333' }}>Selective Axes and Grid Lines</h3>
      <AxesLayout {...args}>
        <ContentViewport>
          <rect
            x={0}
            y={0}
            width="100%"
            height="100%"
            fill="rgba(100, 150, 200, 0.1)"
            stroke="rgba(100, 150, 200, 0.3)"
            strokeWidth={1}
          />
          <text
            x="50%"
            y="50%"
            textAnchor="middle"
            dominantBaseline="middle"
            fill="#333"
            fontSize="14"
          >
            Only Left & Bottom Axes/Grid
          </text>
        </ContentViewport>
      </AxesLayout>
      <div style={{ marginTop: '15px', fontSize: '12px', color: '#666' }}>
        <p>This example shows only the left and bottom axes with their corresponding grid lines.</p>
        <p>The right and top axes are hidden using the renderAxes configuration.</p>
      </div>
    </div>
  ),
}`,...u.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    width: 500,
    height: 350,
    padding: 30,
    leftAxisTicks: [0, 20, 40, 60, 80, 100],
    bottomAxisTicks: [0, 20, 40, 60, 80, 100],
    config: {
      renderAxes: { left: true, bottom: true, right: false, top: false },
      renderGridLines: true,
      leftAxisStyle: { strokeColor: '#333', tickStrokeColor: '#666', tickSize: 8 },
      bottomAxisStyle: { strokeColor: '#333', tickStrokeColor: '#666', tickSize: 8 },
      leftGridLinesStyle: { strokeColor: '#e0e0e0', strokeWidth: 1 },
      bottomGridLinesStyle: { strokeColor: '#e0e0e0', strokeWidth: 1 }
    }
  },
  render: (args) => (
    <div style={{ padding: '20px', backgroundColor: '#f8f9fa' }}>
      <h3 style={{ marginBottom: '10px', color: '#333' }}>Grid Lines Enabled</h3>
      <AxesLayout {...args}>
        <ContentViewport>
          <circle cx="25%" cy="25%" r="15" fill="rgba(255, 100, 100, 0.7)" />
          <circle cx="75%" cy="25%" r="15" fill="rgba(100, 255, 100, 0.7)" />
          <circle cx="25%" cy="75%" r="15" fill="rgba(100, 100, 255, 0.7)" />
          <circle cx="75%" cy="75%" r="15" fill="rgba(255, 255, 100, 0.7)" />
        </ContentViewport>
      </AxesLayout>
      <div style={{ marginTop: '15px', fontSize: '12px', color: '#666' }}>
        <p>Grid lines are enabled globally (renderGridLines: true) to help visualize the coordinate system.</p>
      </div>
    </div>
  ),
}`,...y.parameters?.docs?.source}}}},"./src/shapes/Axis/index.ts"(e,t,o){o.d(t,{A:()=>Axis_Axis});var r=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),i=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=o("./src/components/Tooltip/index.ts"),Axis_Axis=({id:e,x:t=0,y:o=0,length:l,tickSize:n=10,axisAnchor:a="start",tickValues:d=[],orientation:c="horizontal",tickAnchor:x="start",showTicks:h=!0,strokeColor:p="black",strokeWidth:k=1,strokeOpacity:u,strokeDasharray:y,tickStrokeColor:g,tickStrokeWidth:m,tickStrokeOpacity:A,tickStrokeDasharray:f,opacity:S,className:C,tooltipContent:b,isTooltipActive:j,tooltipStyle:L={},onClick:v,onContextMenu:M,onDoubleClick:G,onMouseDown:w,onMouseUp:z,onMouseEnter:T,onMouseLeave:_,onMouseMove:W,onMouseOver:O,onMouseOut:V,onFocus:R,onBlur:B})=>{let[D,E]=(0,i.useState)(null),P="horizontal"===c,F=l??d.reduce((e,t)=>Math.max(e,t),d[0]??0),U=t,$=o;if(P)switch(a){case"middle":U=t-F/2;break;case"end":U=t-F}else switch(a){case"middle":$=o-F/2;break;case"end":$=o-F}let[I,N]=[U,$],[Y,H]=P?[U+F,$]:[U,$+F],X=g||p,q=m??k,J=A??u;return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)("g",{id:e,ref:E,className:C,opacity:S,onClick:v,onContextMenu:M,onDoubleClick:G,onMouseDown:w,onMouseUp:z,onMouseEnter:T,onMouseLeave:_,onMouseMove:W,onMouseOver:O,onMouseOut:V,onFocus:R,onBlur:B,children:[(0,r.jsx)("line",{x1:I,y1:N,x2:Y,y2:H,stroke:p,strokeWidth:k,strokeOpacity:u,strokeDasharray:y?.toString()}),h&&d.map((e,t)=>{let{tickX1:o,tickY1:i,tickX2:s,tickY2:l}=(e=>{let t,o,r,i;if(P){let s=U+e;switch(t=s,r=s,x){case"start":o=$,i=$+n;break;case"end":o=$-n,i=$;break;case"middle":o=$-n/2,i=$+n/2}}else{let s=$+e;switch(o=s,i=s,x){case"start":t=U,r=U+n;break;case"end":t=U-n,r=U;break;case"middle":t=U-n/2,r=U+n/2}}return{tickX1:t,tickY1:o,tickX2:r,tickY2:i}})(e);return(0,r.jsx)("line",{x1:o,y1:i,x2:s,y2:l,stroke:X,strokeWidth:q,strokeOpacity:J,strokeDasharray:f?.toString()},`tick-${t}`)})]}),null!=b&&!1!==b&&(0,r.jsx)(s.m,{active:j,anchor:D,tooltipStyle:L,children:b})]})}},"./src/shapes/GridLines/index.ts"(e,t,o){o.d(t,{A:()=>GridLines_GridLines});var r=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),i=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=o("./src/components/Tooltip/index.ts"),GridLines_GridLines=({id:e,x:t=0,y:o=0,width:l,height:n,xTickValues:a=[],yTickValues:d=[],strokeColor:c="#e5e7eb",strokeWidth:x=1,strokeOpacity:h,strokeDasharray:p,opacity:k,className:u,tooltipContent:y,isTooltipActive:g,tooltipStyle:m={},onClick:A,onContextMenu:f,onDoubleClick:S,onMouseDown:C,onMouseUp:b,onMouseEnter:j,onMouseLeave:L,onMouseMove:v,onMouseOver:M,onMouseOut:G,onFocus:w,onBlur:z})=>{let[T,_]=(0,i.useState)(null);return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)("g",{id:e,ref:_,className:u,opacity:k,onClick:A,onContextMenu:f,onDoubleClick:S,onMouseDown:C,onMouseUp:b,onMouseEnter:j,onMouseLeave:L,onMouseMove:v,onMouseOver:M,onMouseOut:G,onFocus:w,onBlur:z,children:[a.map((e,i)=>(0,r.jsx)("line",{x1:e+t,y1:o,x2:e+t,y2:(n??0)+o,stroke:c,strokeWidth:x,strokeOpacity:h,strokeDasharray:p?.toString()},`vertical-${i}`)),d.map((e,i)=>(0,r.jsx)("line",{x1:t,y1:e+o,x2:(l??0)+t,y2:e+o,stroke:c,strokeWidth:x,strokeOpacity:h,strokeDasharray:p?.toString()},`horizontal-${i}`))]}),null!=y&&!1!==y&&(0,r.jsx)(s.m,{active:g,anchor:T,tooltipStyle:m,children:y})]})}}}]);