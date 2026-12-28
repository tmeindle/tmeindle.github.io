"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["ih"],{"./src/plots/AxesPlot/AxesPlot.stories.tsx"(e,t,o){o.r(t),o.d(t,{AllAxes:()=>a,DataDrivenAxes:()=>h,DynamicDataDrivenAxes:()=>x,SelectiveAxes:()=>p,WithGridLines:()=>c,WithTooltips:()=>k,__namedExportsOrder:()=>g,default:()=>d});var i=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),r=o("./src/plots/AxesPlot/index.ts"),s=o("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs"),n=o("./node_modules/.pnpm/d3-array@3.2.5/node_modules/d3-array/dist/d3-array.mjs"),l=o("./src/helpers/propertyUtils/propertyUtils.ts");function DynamicDataDrivenAxesExample(e){let{padding:t,left:o,top:d,width:a,height:c}=e,p=t??20,[h,x,k,g]=l.f(p),u=o??0,m=d??0,y=Math.max(0,(a??0)-g-x-8),f=Math.max(0,(c??0)-h-k-8),S=s.m().domain([0,100]).range([0,y]),v=s.m().domain([0,50]).range([f,0]),C=n.Ce(0,100,10),A=[{position:"left",tickValues:n.Ce(0,50,5).map(e=>v(e)),style:{strokeColor:"#444",tickStrokeColor:"#666",tickSize:8,strokeWidth:1.5},renderAxis:!0,renderGridLines:!0,gridStyle:{strokeColor:"#e0e0e0",strokeWidth:1}},{position:"bottom",tickValues:C.map(e=>S(e)),style:{strokeColor:"#444",tickStrokeColor:"#666",tickSize:8,strokeWidth:1.5},renderAxis:!0,renderGridLines:!0,gridStyle:{strokeColor:"#e0e0e0",strokeWidth:1}}];return(0,i.jsxs)("div",{style:{padding:"20px",backgroundColor:"#f8f9fa"},children:[(0,i.jsx)("h3",{style:{marginBottom:"10px",color:"#333"},children:"Dynamic Data-Driven Axes with D3 Scales"}),(0,i.jsxs)("svg",{width:a,height:c,children:[(0,i.jsx)(r.A,{...e,padding:p,left:u,top:m,data:A}),(0,i.jsx)("rect",{x:u+g+8,y:m+h,width:y,height:f,fill:"none",stroke:"#bbb",strokeDasharray:"4,4",strokeWidth:1})]}),(0,i.jsxs)("div",{style:{marginTop:"15px",fontSize:"12px",color:"#666"},children:[(0,i.jsx)("p",{children:"This example dynamically generates data-driven axes using D3 scales."}),(0,i.jsx)("p",{children:"Each axis is completely configurable including ticks, styling, and grid lines."})]})]})}var d={title:"Plots/AxesPlot",component:r.A,parameters:{layout:"centered",docs:{description:{component:"An SVG group that renders axes and grid lines inside a Plot or an existing SVG."}}},args:{width:400,height:300,padding:20}};let a={args:{width:400,height:300,padding:20,data:[{position:"left",tickValues:[0,25,50,75,100],style:{strokeColor:"#333",tickStrokeColor:"#666"}},{position:"right",tickValues:[0,25,50,75,100],style:{strokeColor:"#333",tickStrokeColor:"#666"}},{position:"top",tickValues:[0,25,50,75,100],style:{strokeColor:"#333",tickStrokeColor:"#666"}},{position:"bottom",tickValues:[0,25,50,75,100],style:{strokeColor:"#333",tickStrokeColor:"#666"}}]},render:e=>(0,i.jsx)("div",{style:{padding:"20px",backgroundColor:"#f5f5f5"},children:(0,i.jsx)("svg",{width:450,height:350,children:(0,i.jsx)(r.A,{...e,left:25,top:25})})})},c={args:{width:500,height:350,padding:30,data:[{position:"left",tickValues:[0,20,40,60,80,100],style:{strokeColor:"#333",tickStrokeColor:"#666",tickSize:8},renderGridLines:!0,gridStyle:{strokeColor:"#e0e0e0",strokeWidth:1}},{position:"bottom",tickValues:[0,20,40,60,80,100],style:{strokeColor:"#333",tickStrokeColor:"#666",tickSize:8},renderGridLines:!0,gridStyle:{strokeColor:"#e0e0e0",strokeWidth:1}}]},render:e=>(0,i.jsxs)("div",{style:{padding:"20px",backgroundColor:"#f8f9fa"},children:[(0,i.jsx)("h3",{style:{marginBottom:"10px",color:"#333"},children:"AxesPlot with Grid Lines"}),(0,i.jsx)("svg",{width:550,height:400,children:(0,i.jsx)(r.A,{...e,left:25,top:25})}),(0,i.jsx)("div",{style:{marginTop:"15px",fontSize:"12px",color:"#666"},children:(0,i.jsx)("p",{children:"This AxesPlot shows left and bottom axes with grid lines enabled."})})]})},p={args:{width:400,height:300,padding:25,data:[{position:"left",tickValues:[0,25,50,75,100],style:{strokeColor:"#e74c3c",tickStrokeColor:"#c0392b",tickSize:6},renderAxis:!0},{position:"top",tickValues:[0,25,50,75,100],style:{strokeColor:"#3498db",tickStrokeColor:"#2980b9",tickSize:6},renderAxis:!0}]},render:e=>(0,i.jsxs)("div",{style:{padding:"20px",backgroundColor:"#f5f5f5"},children:[(0,i.jsx)("h3",{style:{marginBottom:"10px",color:"#333"},children:"Selective Axes Rendering"}),(0,i.jsx)("svg",{width:450,height:350,children:(0,i.jsx)(r.A,{...e,left:25,top:25})}),(0,i.jsx)("div",{style:{marginTop:"15px",fontSize:"12px",color:"#666"},children:(0,i.jsx)("p",{children:"Only left (red) and top (blue) axes are rendered using selective configuration."})})]})},h={args:{width:500,height:400,padding:30,data:[{position:"left",tickValues:[0,10,20,30,40,50],style:{strokeColor:"#e74c3c",tickStrokeColor:"#c0392b",tickSize:6,strokeWidth:2},renderAxis:!0,renderGridLines:!0,gridStyle:{strokeColor:"#f5b7b1",strokeWidth:1,strokeOpacity:.5}},{position:"bottom",tickValues:[0,20,40,60,80,100],style:{strokeColor:"#3498db",tickStrokeColor:"#2980b9",tickSize:6,strokeWidth:2},renderAxis:!0,renderGridLines:!0,gridStyle:{strokeColor:"#aed6f1",strokeWidth:1,strokeOpacity:.5}},{position:"right",tickValues:[0,25,50],style:{strokeColor:"#2ecc71",tickStrokeColor:"#27ae60",tickSize:6,strokeWidth:1},renderAxis:!0,renderGridLines:!1}]},render:e=>(0,i.jsxs)("div",{style:{padding:"20px",backgroundColor:"#f8f9fa"},children:[(0,i.jsx)("h3",{style:{marginBottom:"10px",color:"#333"},children:"Data-Driven Axes"}),(0,i.jsx)("svg",{width:550,height:450,children:(0,i.jsx)(r.A,{...e,left:25,top:25})}),(0,i.jsxs)("div",{style:{marginTop:"15px",fontSize:"12px",color:"#666"},children:[(0,i.jsx)("p",{children:"This example uses the data property to define multiple axes with different styles."}),(0,i.jsx)("p",{children:"Each axis is configured individually with its own tick values, styles, and grid lines."})]})]})},x={args:{width:600,height:400,padding:[40,60,60,80]},render:e=>(0,i.jsx)(DynamicDataDrivenAxesExample,{...e})},k={args:{width:450,height:350,padding:40,data:[{position:"left",tickValues:[0,25,50,75,100],style:{strokeColor:"#333",tickStrokeColor:"#666",tickSize:6},renderGridLines:!0,gridStyle:{strokeColor:"#e0e0e0",strokeWidth:1,strokeOpacity:.7}},{position:"bottom",tickValues:[0,25,50,75,100],style:{strokeColor:"#333",tickStrokeColor:"#666",tickSize:6},renderGridLines:!0,gridStyle:{strokeColor:"#e0e0e0",strokeWidth:1,strokeOpacity:.7}}],isTooltipActive:!0,tooltipContent:(0,i.jsxs)("div",{style:{padding:"8px 12px",backgroundColor:"white",border:"1px solid #ddd",borderRadius:"4px",boxShadow:"0 2px 4px rgba(0,0,0,0.1)"},children:[(0,i.jsx)("p",{style:{margin:"0",fontSize:"14px"},children:(0,i.jsx)("strong",{children:"AxesPlot Example"})}),(0,i.jsx)("p",{style:{margin:"4px 0 0",fontSize:"12px"},children:"With tooltip support"})]})},render:e=>(0,i.jsxs)("div",{style:{padding:"20px",backgroundColor:"#f8f9fa"},children:[(0,i.jsx)("h3",{style:{marginBottom:"10px",color:"#333"},children:"AxesPlot with Tooltips"}),(0,i.jsx)("svg",{width:500,height:400,children:(0,i.jsx)(r.A,{...e,left:25,top:25})}),(0,i.jsx)("div",{style:{marginTop:"15px",fontSize:"12px",color:"#666"},children:(0,i.jsx)("p",{children:"Hover over the plot to see the tooltip in action."})})]})},g=["AllAxes","WithGridLines","SelectiveAxes","DataDrivenAxes","DynamicDataDrivenAxes","WithTooltips"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    width: 400,
    height: 300,
    padding: 20,
    data: [
      {
        position: 'left',
        tickValues: [0, 25, 50, 75, 100],
        style: { strokeColor: '#333', tickStrokeColor: '#666' },
      },
      {
        position: 'right',
        tickValues: [0, 25, 50, 75, 100],
        style: { strokeColor: '#333', tickStrokeColor: '#666' },
      },
      {
        position: 'top',
        tickValues: [0, 25, 50, 75, 100],
        style: { strokeColor: '#333', tickStrokeColor: '#666' },
      },
      {
        position: 'bottom',
        tickValues: [0, 25, 50, 75, 100],
        style: { strokeColor: '#333', tickStrokeColor: '#666' },
      },
    ],
  },
  render: (args) => (
    <div style={{ padding: '20px', backgroundColor: '#f5f5f5' }}>
      <svg width={450} height={350}>
        <AxesPlot {...args} left={25} top={25} />
      </svg>
    </div>
  ),
}`,...a.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    width: 500,
    height: 350,
    padding: 30,
    data: [
      {
        position: 'left',
        tickValues: [0, 20, 40, 60, 80, 100],
        style: { strokeColor: '#333', tickStrokeColor: '#666', tickSize: 8 },
        renderGridLines: true,
        gridStyle: { strokeColor: '#e0e0e0', strokeWidth: 1 },
      },
      {
        position: 'bottom',
        tickValues: [0, 20, 40, 60, 80, 100],
        style: { strokeColor: '#333', tickStrokeColor: '#666', tickSize: 8 },
        renderGridLines: true,
        gridStyle: { strokeColor: '#e0e0e0', strokeWidth: 1 },
      },
    ],
  },
  render: (args) => (
    <div style={{ padding: '20px', backgroundColor: '#f8f9fa' }}>
      <h3 style={{ marginBottom: '10px', color: '#333' }}>AxesPlot with Grid Lines</h3>
      <svg width={550} height={400}>
        <AxesPlot {...args} left={25} top={25} />
      </svg>
      <div style={{ marginTop: '15px', fontSize: '12px', color: '#666' }}>
        <p>This AxesPlot shows left and bottom axes with grid lines enabled.</p>
      </div>
    </div>
  ),
}`,...c.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    width: 400,
    height: 300,
    padding: 25,
    data: [
      {
        position: 'left',
        tickValues: [0, 25, 50, 75, 100],
        style: { strokeColor: '#e74c3c', tickStrokeColor: '#c0392b', tickSize: 6 },
        renderAxis: true,
      },
      {
        position: 'top',
        tickValues: [0, 25, 50, 75, 100],
        style: { strokeColor: '#3498db', tickStrokeColor: '#2980b9', tickSize: 6 },
        renderAxis: true,
      },
    ],
  },
  render: (args) => (
    <div style={{ padding: '20px', backgroundColor: '#f5f5f5' }}>
      <h3 style={{ marginBottom: '10px', color: '#333' }}>Selective Axes Rendering</h3>
      <svg width={450} height={350}>
        <AxesPlot {...args} left={25} top={25} />
      </svg>
      <div style={{ marginTop: '15px', fontSize: '12px', color: '#666' }}>
        <p>Only left (red) and top (blue) axes are rendered using selective configuration.</p>
      </div>
    </div>
  ),
}`,...p.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    width: 500,
    height: 400,
    padding: 30,
    data: [
      {
        position: 'left',
        tickValues: [0, 10, 20, 30, 40, 50],
        style: {
          strokeColor: '#e74c3c',
          tickStrokeColor: '#c0392b',
          tickSize: 6,
          strokeWidth: 2,
        },
        renderAxis: true,
        renderGridLines: true,
        gridStyle: {
          strokeColor: '#f5b7b1',
          strokeWidth: 1,
          strokeOpacity: 0.5,
        },
      },
      {
        position: 'bottom',
        tickValues: [0, 20, 40, 60, 80, 100],
        style: {
          strokeColor: '#3498db',
          tickStrokeColor: '#2980b9',
          tickSize: 6,
          strokeWidth: 2,
        },
        renderAxis: true,
        renderGridLines: true,
        gridStyle: {
          strokeColor: '#aed6f1',
          strokeWidth: 1,
          strokeOpacity: 0.5,
        },
      },
      {
        position: 'right',
        tickValues: [0, 25, 50],
        style: {
          strokeColor: '#2ecc71',
          tickStrokeColor: '#27ae60',
          tickSize: 6,
          strokeWidth: 1,
        },
        renderAxis: true,
        renderGridLines: false,
      },
    ],
  },
  render: (args) => (
    <div style={{ padding: '20px', backgroundColor: '#f8f9fa' }}>
      <h3 style={{ marginBottom: '10px', color: '#333' }}>Data-Driven Axes</h3>
      <svg width={550} height={450}>
        <AxesPlot {...args} left={25} top={25} />
      </svg>
      <div style={{ marginTop: '15px', fontSize: '12px', color: '#666' }}>
        <p>This example uses the data property to define multiple axes with different styles.</p>
        <p>Each axis is configured individually with its own tick values, styles, and grid lines.</p>
      </div>
    </div>
  ),
}`,...h.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    width: 600,
    height: 400,
    padding: [40, 60, 60, 80],
  },
  render: (args) => <DynamicDataDrivenAxesExample {...args} />,
}`,...x.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    width: 450,
    height: 350,
    padding: 40,
    data: [
      {
        position: 'left',
        tickValues: [0, 25, 50, 75, 100],
        style: { strokeColor: '#333', tickStrokeColor: '#666', tickSize: 6 },
        renderGridLines: true,
        gridStyle: { strokeColor: '#e0e0e0', strokeWidth: 1, strokeOpacity: 0.7 },
      },
      {
        position: 'bottom',
        tickValues: [0, 25, 50, 75, 100],
        style: { strokeColor: '#333', tickStrokeColor: '#666', tickSize: 6 },
        renderGridLines: true,
        gridStyle: { strokeColor: '#e0e0e0', strokeWidth: 1, strokeOpacity: 0.7 },
      },
    ],
    isTooltipActive: true,
    tooltipContent: (
      <div
        style={{
          padding: '8px 12px',
          backgroundColor: 'white',
          border: '1px solid #ddd',
          borderRadius: '4px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        }}
      >
        <p style={{ margin: '0', fontSize: '14px' }}>
          <strong>AxesPlot Example</strong>
        </p>
        <p style={{ margin: '4px 0 0', fontSize: '12px' }}>With tooltip support</p>
      </div>
    ),
  },
  render: (args) => (
    <div style={{ padding: '20px', backgroundColor: '#f8f9fa' }}>
      <h3 style={{ marginBottom: '10px', color: '#333' }}>AxesPlot with Tooltips</h3>
      <svg width={500} height={400}>
        <AxesPlot {...args} left={25} top={25} />
      </svg>
      <div style={{ marginTop: '15px', fontSize: '12px', color: '#666' }}>
        <p>Hover over the plot to see the tooltip in action.</p>
      </div>
    </div>
  ),
}`,...k.parameters?.docs?.source}}}},"./src/frames/Plot/index.ts"(e,t,o){o.d(t,{A:()=>Plot_Plot,y:()=>getPlotContentBounds});var i=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),r=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=o("./src/components/Tooltip/index.ts"),n=o("./src/helpers/propertyUtils/propertyUtils.ts");function getPlotContentBounds({width:e=0,height:t=0,padding:o}){let[i,r,s,l]=n.f(o);return{contentLeft:l,contentTop:i,contentWidth:Math.max(0,e-l-r),contentHeight:Math.max(0,t-i-s)}}var Plot_Plot=function Plot({left:e=0,top:t=0,width:o,height:n,padding:l,className:d,zIndex:a,allowOverflow:c=!0,id:p,opacity:h,isTooltipActive:x,tooltipContent:k,tooltipStyle:g,children:u,...m}){let[y,f]=(0,r.useState)(null),S=getPlotContentBounds({width:o,height:n,padding:l}),v=r.Children.toArray(u).map(e=>(0,r.isValidElement)(e)&&"string"!=typeof e.type&&e.type!==r.Fragment?{z:e.props.zIndex??0,child:(0,r.cloneElement)(e,{left:S.contentLeft+(e.props.left??0),top:S.contentTop+(e.props.top??0),width:e.props.width??S.contentWidth,height:e.props.height??S.contentHeight})}:{z:0,child:e}).sort((e,t)=>e.z-t.z);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)("svg",{...m,ref:f,id:p,x:e,y:t,width:o,height:n,className:d,style:{opacity:h,overflow:c?"visible":"hidden"},children:v.map(e=>e.child)}),null!=k&&!1!==k&&(0,i.jsx)(s.A,{anchor:y,active:x,tooltipStyle:g,children:k})]})}},"./src/helpers/propertyUtils/propertyUtils.ts"(e,t,o){function invertBorderRadius(e){let{borderRadius:t,invertY:o,invertX:i}=e,r=[t.borderRadiusTopLeft,t.borderRadiusTopRight,t.borderRadiusBottomRight,t.borderRadiusBottomLeft],s=o?[r[3],r[2],r[1],r[0]]:r;return i?[s[1],s[0],s[3],s[2]]:s}function normalizePadding(e){if("number"==typeof e)return[e,e,e,e];if(Array.isArray(e))switch(e.length){case 1:return[e[0],e[0],e[0],e[0]];case 2:return[e[0],e[1],e[0],e[1]];case 3:return[e[0],e[1],e[2],e[1]];case 4:return[e[0],e[1],e[2],e[3]]}return[0,0,0,0]}function normalizeBorderRadius(e){let[t,o,i,r]=normalizePadding(e);return{borderRadiusTopLeft:t,borderRadiusTopRight:o,borderRadiusBottomRight:i,borderRadiusBottomLeft:r}}o.d(t,{},{J:invertBorderRadius,S:normalizeBorderRadius,f:normalizePadding})},"./src/plots/AxesPlot/index.ts"(e,t,o){o.d(t,{A:()=>AxesPlot_AxesPlot,G:()=>getAxisInsets});var i=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),r=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=o("./src/components/Tooltip/index.ts"),n=o("./src/shapes/Axis/index.ts"),l=o("./src/shapes/GridLines/index.ts"),d=o("./src/frames/Plot/index.ts");function resolveStyle(e,t){let o={...t};for(let i of Object.keys(e??{}))o[i]=e?.[i]??t?.[i];return o}function axisVisible(e,t){let o=t.renderAxes;return e.renderAxis??("boolean"==typeof o?o:o?.[e.position]??!0)}function getAxisInsets(e,t={}){let o={top:0,right:0,bottom:0,left:0};for(let i of e)if(axisVisible(i,t)){let e=i.style?.tickSize??t[`${i.position}AxisStyle`]?.tickSize??10;o[i.position]=Math.max(o[i.position],Math.abs(e))}return o}var AxesPlot_AxesPlot=function AxesPlot({id:e,top:t=0,left:o=0,width:a,height:c,padding:p,data:h=[],config:x={},tooltipContent:k,isTooltipActive:g,tooltipStyle:u={},onClick:m,onContextMenu:y,onDoubleClick:f,onMouseDown:S,onMouseUp:v,onMouseEnter:C,onMouseLeave:A,onMouseMove:b,onMouseOver:j,onMouseOut:w,onFocus:z,onBlur:V}){let[L,P]=(0,r.useState)(null),getAxisStyle=e=>resolveStyle(e.style,x[`${e.position}AxisStyle`]),D={left:[],right:[],top:[],bottom:[]};h.forEach(e=>{D[e.position]||(D[e.position]=[]),D[e.position].push(e)});let{left:W,right:G,top:T,bottom:_}=getAxisInsets(h,x),M=d.y({width:a,height:c,padding:p}),B=M.contentLeft+W,R=M.contentTop+T,O=Math.max(0,M.contentWidth-W-G),E=Math.max(0,M.contentHeight-T-_);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)("g",{id:e??"AxesPlot",transform:`translate(${o}, ${t})`,ref:P,onClick:m,onContextMenu:y,onDoubleClick:f,onMouseDown:S,onMouseUp:v,onMouseEnter:C,onMouseLeave:A,onMouseMove:b,onMouseOver:j,onMouseOut:w,onFocus:z,onBlur:V,children:[D.left.map((e,t)=>axisVisible(e,x)&&(0,i.jsx)(n.A,{x:B,y:R,length:E,orientation:"vertical",axisAnchor:"start",tickValues:e.tickValues,tickAnchor:"end",...getAxisStyle(e)},`left-axis-${t}`)),D.right.map((e,t)=>axisVisible(e,x)&&(0,i.jsx)(n.A,{x:B+O,y:R,length:E,orientation:"vertical",axisAnchor:"start",tickValues:e.tickValues,tickAnchor:"start",...getAxisStyle(e)},`right-axis-${t}`)),D.top.map((e,t)=>axisVisible(e,x)&&(0,i.jsx)(n.A,{x:B,y:R,length:O,orientation:"horizontal",axisAnchor:"start",tickValues:e.tickValues,tickAnchor:"end",...getAxisStyle(e)},`top-axis-${t}`)),D.bottom.map((e,t)=>axisVisible(e,x)&&(0,i.jsx)(n.A,{x:B,y:R+E,length:O,orientation:"horizontal",axisAnchor:"start",tickValues:e.tickValues,tickAnchor:"start",...getAxisStyle(e)},`bottom-axis-${t}`)),h.map((e,t)=>(e=>{if(!e)return!1;if(void 0!==e.renderGridLines)return e.renderGridLines;let{renderGridLines:t=!1}=x;return"boolean"==typeof t?t:t[e.position]??!1})(e)&&e.tickValues&&(0,i.jsx)(l.A,{x:B,y:R,width:O,height:E,xTickValues:"top"===e.position||"bottom"===e.position?e.tickValues:void 0,yTickValues:"left"===e.position||"right"===e.position?e.tickValues:void 0,...resolveStyle(e.gridStyle,x[`${e.position}GridLinesStyle`])},`grid-${e.position}-${t}`))]}),null!=k&&!1!==k&&(0,i.jsx)(s.A,{anchor:L,active:g,tooltipStyle:u,children:k})]})}},"./src/shapes/GridLines/index.ts"(e,t,o){o.d(t,{A:()=>GridLines_GridLines});var i=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),r=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=o("./src/components/Tooltip/index.ts"),n=o("./src/shapes/withOccurrenceKeys/withOccurrenceKeys.ts"),GridLines_GridLines=function GridLines({id:e,x:t=0,y:o=0,width:l,height:d,xTickValues:a=[],yTickValues:c=[],strokeColor:p="#e5e7eb",strokeWidth:h=1,strokeOpacity:x,strokeDasharray:k,opacity:g,className:u,tooltipContent:m,isTooltipActive:y,tooltipStyle:f={},onClick:S,onContextMenu:v,onDoubleClick:C,onMouseDown:A,onMouseUp:b,onMouseEnter:j,onMouseLeave:w,onMouseMove:z,onMouseOver:V,onMouseOut:L,onFocus:P,onBlur:D}){let[W,G]=(0,r.useState)(null);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)("g",{id:e,ref:G,className:u,opacity:g,onClick:S,onContextMenu:v,onDoubleClick:C,onMouseDown:A,onMouseUp:b,onMouseEnter:j,onMouseLeave:w,onMouseMove:z,onMouseOver:V,onMouseOut:L,onFocus:P,onBlur:D,children:[n.w(a,e=>`vertical:${e}`).map(({value:e,key:r})=>(0,i.jsx)("line",{x1:e+t,y1:o,x2:e+t,y2:(d??0)+o,stroke:p,strokeWidth:h,strokeOpacity:x,strokeDasharray:k?.toString()},r)),n.w(c,e=>`horizontal:${e}`).map(({value:e,key:r})=>(0,i.jsx)("line",{x1:t,y1:e+o,x2:(l??0)+t,y2:e+o,stroke:p,strokeWidth:h,strokeOpacity:x,strokeDasharray:k?.toString()},r))]}),null!=m&&!1!==m&&(0,i.jsx)(s.m,{active:y,anchor:W,tooltipStyle:f,children:m})]})}}}]);