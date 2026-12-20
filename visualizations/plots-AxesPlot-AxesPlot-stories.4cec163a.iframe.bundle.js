"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["i"],{"./src/plots/AxesPlot/AxesPlot.stories.tsx"(e,t,o){o.r(t),o.d(t,{AllAxes:()=>x,DataDrivenAxes:()=>u,DynamicDataDrivenAxes:()=>y,SelectiveAxes:()=>g,WithGridLines:()=>k,WithTooltips:()=>m,__namedExportsOrder:()=>f,default:()=>h});var i=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),r=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=o("./src/components/Tooltip/index.ts"),l=o("./src/shapes/Axis/index.ts"),d=o("./src/shapes/GridLines/index.ts"),n=o("./src/plots/Plot/index.ts");function resolveStyle(e,t){let o={...t};for(let i of Object.keys(e??{}))o[i]=e?.[i]??t?.[i];return o}var AxesPlot_AxesPlot=({id:e,top:t=0,left:o=0,width:a,height:c,padding:p,data:h=[],config:x={},tooltipContent:k,isTooltipActive:g,tooltipStyle:u={},onClick:y,onContextMenu:m,onDoubleClick:f,onMouseDown:S,onMouseUp:A,onMouseEnter:v,onMouseLeave:C,onMouseMove:b,onMouseOver:j,onMouseOut:w,onFocus:z,onBlur:P})=>{let[V,D]=(0,r.useState)(null),shouldRenderAxis=e=>{if(!e)return!1;if(void 0!==e.renderAxis)return e.renderAxis;let{renderAxes:t=!0}=x;return"boolean"==typeof t?t:t[e.position]??!0},getAxisStyle=e=>resolveStyle(e.style,x[`${e.position}AxisStyle`]),L={left:[],right:[],top:[],bottom:[]};h.forEach(e=>{L[e.position]||(L[e.position]=[]),L[e.position].push(e)});let calculateAxisSpace=e=>L[e].reduce((e,t)=>shouldRenderAxis(t)?Math.max(e,Math.abs(getAxisStyle(t)?.tickSize??10)):e,0),W=calculateAxisSpace("left"),T=calculateAxisSpace("right"),R=calculateAxisSpace("top"),G=calculateAxisSpace("bottom");return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n.A,{left:o,top:t,width:a,height:c,padding:p,renderContent:t=>{let o=t.contentLeft+W,r=t.contentTop+R,s=Math.max(0,t.contentWidth-W-T),n=Math.max(0,t.contentHeight-R-G);return(0,i.jsxs)("g",{id:e??"AxesPlot",ref:D,onClick:y,onContextMenu:m,onDoubleClick:f,onMouseDown:S,onMouseUp:A,onMouseEnter:v,onMouseLeave:C,onMouseMove:b,onMouseOver:j,onMouseOut:w,onFocus:z,onBlur:P,children:[L.left.map((e,t)=>shouldRenderAxis(e)&&(0,i.jsx)(l.A,{x:o,y:r,length:n,orientation:"vertical",axisAnchor:"start",tickValues:e.tickValues,tickAnchor:"end",...getAxisStyle(e)},`left-axis-${t}`)),L.right.map((e,t)=>shouldRenderAxis(e)&&(0,i.jsx)(l.A,{x:o+s,y:r,length:n,orientation:"vertical",axisAnchor:"start",tickValues:e.tickValues,tickAnchor:"start",...getAxisStyle(e)},`right-axis-${t}`)),L.top.map((e,t)=>shouldRenderAxis(e)&&(0,i.jsx)(l.A,{x:o,y:r,length:s,orientation:"horizontal",axisAnchor:"start",tickValues:e.tickValues,tickAnchor:"end",...getAxisStyle(e)},`top-axis-${t}`)),L.bottom.map((e,t)=>shouldRenderAxis(e)&&(0,i.jsx)(l.A,{x:o,y:r+n,length:s,orientation:"horizontal",axisAnchor:"start",tickValues:e.tickValues,tickAnchor:"start",...getAxisStyle(e)},`bottom-axis-${t}`)),h.map((e,t)=>(e=>{if(!e)return!1;if(void 0!==e.renderGridLines)return e.renderGridLines;let{renderGridLines:t=!1}=x;return"boolean"==typeof t?t:t[e.position]??!1})(e)&&e.tickValues&&(0,i.jsx)(d.A,{x:o,y:r,width:s,height:n,xTickValues:"top"===e.position||"bottom"===e.position?e.tickValues:void 0,yTickValues:"left"===e.position||"right"===e.position?e.tickValues:void 0,...resolveStyle(e.gridStyle,x[`${e.position}GridLinesStyle`])},`grid-${e.position}-${t}`))]})}}),null!=k&&!1!==k&&(0,i.jsx)(s.A,{anchor:V,active:g,tooltipStyle:u,children:k})]})},a=o("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs"),c=o("./node_modules/.pnpm/d3-array@3.2.5/node_modules/d3-array/dist/d3-array.mjs"),p=o("./src/helpers/propertyUtils/propertyUtils.ts");let DynamicDataDrivenAxesExample=e=>{let t=e.padding??20,[o,r,s,l]=p.f(t),d=e.left??0,n=e.top??0,h=Math.max(0,(e.width??0)-l-r-8),x=Math.max(0,(e.height??0)-o-s-8),k=a.m().domain([0,100]).range([0,h]),g=a.m().domain([0,50]).range([x,0]),u=c.Ce(0,100,10),y=[{position:"left",tickValues:c.Ce(0,50,5).map(e=>g(e)),style:{strokeColor:"#444",tickStrokeColor:"#666",tickSize:8,strokeWidth:1.5},renderAxis:!0,renderGridLines:!0,gridStyle:{strokeColor:"#e0e0e0",strokeWidth:1}},{position:"bottom",tickValues:u.map(e=>k(e)),style:{strokeColor:"#444",tickStrokeColor:"#666",tickSize:8,strokeWidth:1.5},renderAxis:!0,renderGridLines:!0,gridStyle:{strokeColor:"#e0e0e0",strokeWidth:1}}];return(0,i.jsxs)("div",{style:{padding:"20px",backgroundColor:"#f8f9fa"},children:[(0,i.jsx)("h3",{style:{marginBottom:"10px",color:"#333"},children:"Dynamic Data-Driven Axes with D3 Scales"}),(0,i.jsxs)("svg",{width:e.width,height:e.height,children:[(0,i.jsx)(AxesPlot_AxesPlot,{...e,padding:t,left:d,top:n,data:y}),(0,i.jsx)("rect",{x:d+l+8,y:n+o,width:h,height:x,fill:"none",stroke:"#bbb",strokeDasharray:"4,4",strokeWidth:1})]}),(0,i.jsxs)("div",{style:{marginTop:"15px",fontSize:"12px",color:"#666"},children:[(0,i.jsx)("p",{children:"This example dynamically generates data-driven axes using D3 scales."}),(0,i.jsx)("p",{children:"Each axis is completely configurable including ticks, styling, and grid lines."})]})]})};var h={title:"Plots/AxesPlot",component:AxesPlot_AxesPlot,parameters:{layout:"centered",docs:{description:{component:"A plot component that renders axes with configurable ticks and styling as a standalone element."}}},args:{width:400,height:300,padding:20}};let x={args:{width:400,height:300,padding:20,data:[{position:"left",tickValues:[0,25,50,75,100],style:{strokeColor:"#333",tickStrokeColor:"#666"}},{position:"right",tickValues:[0,25,50,75,100],style:{strokeColor:"#333",tickStrokeColor:"#666"}},{position:"top",tickValues:[0,25,50,75,100],style:{strokeColor:"#333",tickStrokeColor:"#666"}},{position:"bottom",tickValues:[0,25,50,75,100],style:{strokeColor:"#333",tickStrokeColor:"#666"}}]},render:e=>(0,i.jsx)("div",{style:{padding:"20px",backgroundColor:"#f5f5f5"},children:(0,i.jsx)("svg",{width:450,height:350,children:(0,i.jsx)(AxesPlot_AxesPlot,{...e,left:25,top:25})})})},k={args:{width:500,height:350,padding:30,data:[{position:"left",tickValues:[0,20,40,60,80,100],style:{strokeColor:"#333",tickStrokeColor:"#666",tickSize:8},renderGridLines:!0,gridStyle:{strokeColor:"#e0e0e0",strokeWidth:1}},{position:"bottom",tickValues:[0,20,40,60,80,100],style:{strokeColor:"#333",tickStrokeColor:"#666",tickSize:8},renderGridLines:!0,gridStyle:{strokeColor:"#e0e0e0",strokeWidth:1}}]},render:e=>(0,i.jsxs)("div",{style:{padding:"20px",backgroundColor:"#f8f9fa"},children:[(0,i.jsx)("h3",{style:{marginBottom:"10px",color:"#333"},children:"AxesPlot with Grid Lines"}),(0,i.jsx)("svg",{width:550,height:400,children:(0,i.jsx)(AxesPlot_AxesPlot,{...e,left:25,top:25})}),(0,i.jsx)("div",{style:{marginTop:"15px",fontSize:"12px",color:"#666"},children:(0,i.jsx)("p",{children:"This AxesPlot shows left and bottom axes with grid lines enabled."})})]})},g={args:{width:400,height:300,padding:25,data:[{position:"left",tickValues:[0,25,50,75,100],style:{strokeColor:"#e74c3c",tickStrokeColor:"#c0392b",tickSize:6},renderAxis:!0},{position:"top",tickValues:[0,25,50,75,100],style:{strokeColor:"#3498db",tickStrokeColor:"#2980b9",tickSize:6},renderAxis:!0}]},render:e=>(0,i.jsxs)("div",{style:{padding:"20px",backgroundColor:"#f5f5f5"},children:[(0,i.jsx)("h3",{style:{marginBottom:"10px",color:"#333"},children:"Selective Axes Rendering"}),(0,i.jsx)("svg",{width:450,height:350,children:(0,i.jsx)(AxesPlot_AxesPlot,{...e,left:25,top:25})}),(0,i.jsx)("div",{style:{marginTop:"15px",fontSize:"12px",color:"#666"},children:(0,i.jsx)("p",{children:"Only left (red) and top (blue) axes are rendered using selective configuration."})})]})},u={args:{width:500,height:400,padding:30,data:[{position:"left",tickValues:[0,10,20,30,40,50],style:{strokeColor:"#e74c3c",tickStrokeColor:"#c0392b",tickSize:6,strokeWidth:2},renderAxis:!0,renderGridLines:!0,gridStyle:{strokeColor:"#f5b7b1",strokeWidth:1,strokeOpacity:.5}},{position:"bottom",tickValues:[0,20,40,60,80,100],style:{strokeColor:"#3498db",tickStrokeColor:"#2980b9",tickSize:6,strokeWidth:2},renderAxis:!0,renderGridLines:!0,gridStyle:{strokeColor:"#aed6f1",strokeWidth:1,strokeOpacity:.5}},{position:"right",tickValues:[0,25,50],style:{strokeColor:"#2ecc71",tickStrokeColor:"#27ae60",tickSize:6,strokeWidth:1},renderAxis:!0,renderGridLines:!1}]},render:e=>(0,i.jsxs)("div",{style:{padding:"20px",backgroundColor:"#f8f9fa"},children:[(0,i.jsx)("h3",{style:{marginBottom:"10px",color:"#333"},children:"Data-Driven Axes"}),(0,i.jsx)("svg",{width:550,height:450,children:(0,i.jsx)(AxesPlot_AxesPlot,{...e,left:25,top:25})}),(0,i.jsxs)("div",{style:{marginTop:"15px",fontSize:"12px",color:"#666"},children:[(0,i.jsx)("p",{children:"This example uses the data property to define multiple axes with different styles."}),(0,i.jsx)("p",{children:"Each axis is configured individually with its own tick values, styles, and grid lines."})]})]})},y={args:{width:600,height:400,padding:[40,60,60,80]},render:e=>(0,i.jsx)(DynamicDataDrivenAxesExample,{...e})},m={args:{width:450,height:350,padding:40,data:[{position:"left",tickValues:[0,25,50,75,100],style:{strokeColor:"#333",tickStrokeColor:"#666",tickSize:6},renderGridLines:!0,gridStyle:{strokeColor:"#e0e0e0",strokeWidth:1,strokeOpacity:.7}},{position:"bottom",tickValues:[0,25,50,75,100],style:{strokeColor:"#333",tickStrokeColor:"#666",tickSize:6},renderGridLines:!0,gridStyle:{strokeColor:"#e0e0e0",strokeWidth:1,strokeOpacity:.7}}],isTooltipActive:!0,tooltipContent:(0,i.jsxs)("div",{style:{padding:"8px 12px",backgroundColor:"white",border:"1px solid #ddd",borderRadius:"4px",boxShadow:"0 2px 4px rgba(0,0,0,0.1)"},children:[(0,i.jsx)("p",{style:{margin:"0",fontSize:"14px"},children:(0,i.jsx)("strong",{children:"AxesPlot Example"})}),(0,i.jsx)("p",{style:{margin:"4px 0 0",fontSize:"12px"},children:"With tooltip support"})]})},render:e=>(0,i.jsxs)("div",{style:{padding:"20px",backgroundColor:"#f8f9fa"},children:[(0,i.jsx)("h3",{style:{marginBottom:"10px",color:"#333"},children:"AxesPlot with Tooltips"}),(0,i.jsx)("svg",{width:500,height:400,children:(0,i.jsx)(AxesPlot_AxesPlot,{...e,left:25,top:25})}),(0,i.jsx)("div",{style:{marginTop:"15px",fontSize:"12px",color:"#666"},children:(0,i.jsx)("p",{children:"Hover over the plot to see the tooltip in action."})})]})},f=["AllAxes","WithGridLines","SelectiveAxes","DataDrivenAxes","DynamicDataDrivenAxes","WithTooltips"];x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    width: 400,
    height: 300,
    padding: 20,
    data: [
      {
        position: 'left',
        tickValues: [0, 25, 50, 75, 100],
        style: { strokeColor: '#333', tickStrokeColor: '#666' }
      },
      {
        position: 'right',
        tickValues: [0, 25, 50, 75, 100],
        style: { strokeColor: '#333', tickStrokeColor: '#666' }
      },
      {
        position: 'top',
        tickValues: [0, 25, 50, 75, 100],
        style: { strokeColor: '#333', tickStrokeColor: '#666' }
      },
      {
        position: 'bottom',
        tickValues: [0, 25, 50, 75, 100],
        style: { strokeColor: '#333', tickStrokeColor: '#666' }
      }
    ]
  },
  render: (args) => (
    <div style={{ padding: '20px', backgroundColor: '#f5f5f5' }}>
      <svg width={450} height={350}>
        <AxesPlot {...args} left={25} top={25} />
      </svg>
    </div>
  ),
}`,...x.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
        gridStyle: { strokeColor: '#e0e0e0', strokeWidth: 1 }
      },
      {
        position: 'bottom',
        tickValues: [0, 20, 40, 60, 80, 100],
        style: { strokeColor: '#333', tickStrokeColor: '#666', tickSize: 8 },
        renderGridLines: true,
        gridStyle: { strokeColor: '#e0e0e0', strokeWidth: 1 }
      }
    ]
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
}`,...k.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    width: 400,
    height: 300,
    padding: 25,
    data: [
      {
        position: 'left',
        tickValues: [0, 25, 50, 75, 100],
        style: { strokeColor: '#e74c3c', tickStrokeColor: '#c0392b', tickSize: 6 },
        renderAxis: true
      },
      {
        position: 'top',
        tickValues: [0, 25, 50, 75, 100],
        style: { strokeColor: '#3498db', tickStrokeColor: '#2980b9', tickSize: 6 },
        renderAxis: true
      }
    ]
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
}`,...g.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
          strokeWidth: 2
        },
        renderAxis: true,
        renderGridLines: true,
        gridStyle: {
          strokeColor: '#f5b7b1',
          strokeWidth: 1,
          strokeOpacity: 0.5
        }
      },
      {
        position: 'bottom',
        tickValues: [0, 20, 40, 60, 80, 100],
        style: {
          strokeColor: '#3498db',
          tickStrokeColor: '#2980b9',
          tickSize: 6,
          strokeWidth: 2
        },
        renderAxis: true,
        renderGridLines: true,
        gridStyle: {
          strokeColor: '#aed6f1',
          strokeWidth: 1,
          strokeOpacity: 0.5
        }
      },
      {
        position: 'right',
        tickValues: [0, 25, 50],
        style: {
          strokeColor: '#2ecc71',
          tickStrokeColor: '#27ae60',
          tickSize: 6,
          strokeWidth: 1
        },
        renderAxis: true,
        renderGridLines: false
      }
    ]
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
}`,...u.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    width: 600,
    height: 400,
    padding: [40, 60, 60, 80],
  },
  render: (args) => <DynamicDataDrivenAxesExample {...args} />,
}`,...y.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
        gridStyle: { strokeColor: '#e0e0e0', strokeWidth: 1, strokeOpacity: 0.7 }
      },
      {
        position: 'bottom',
        tickValues: [0, 25, 50, 75, 100],
        style: { strokeColor: '#333', tickStrokeColor: '#666', tickSize: 6 },
        renderGridLines: true,
        gridStyle: { strokeColor: '#e0e0e0', strokeWidth: 1, strokeOpacity: 0.7 }
      }
    ],
    isTooltipActive: true,
    tooltipContent: (
      <div style={{ 
        padding: '8px 12px',
        backgroundColor: 'white', 
        border: '1px solid #ddd',
        borderRadius: '4px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <p style={{ margin: '0', fontSize: '14px' }}><strong>AxesPlot Example</strong></p>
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
}`,...m.parameters?.docs?.source}}}},"./src/helpers/propertyUtils/propertyUtils.ts"(e,t,o){function invertBorderRadius(e){let{borderRadius:t,invertY:o,invertX:i}=e,r=[t.borderRadiusTopLeft,t.borderRadiusTopRight,t.borderRadiusBottomRight,t.borderRadiusBottomLeft],s=o?[r[3],r[2],r[1],r[0]]:r;return i?[s[1],s[0],s[3],s[2]]:s}function normalizePadding(e){if("number"==typeof e)return[e,e,e,e];if(Array.isArray(e))switch(e.length){case 1:return[e[0],e[0],e[0],e[0]];case 2:return[e[0],e[1],e[0],e[1]];case 3:return[e[0],e[1],e[2],e[1]];case 4:return[e[0],e[1],e[2],e[3]]}return[0,0,0,0]}function normalizeBorderRadius(e){let t=0,o=0,i=0,r=0;if("number"==typeof e)t=o=i=r=e;else if(Array.isArray(e))switch(e.length){case 1:t=o=i=r=e[0];break;case 2:t=i=e[0],o=r=e[1];break;case 3:t=e[0],o=r=e[1],i=e[2];break;case 4:t=e[0],o=e[1],i=e[2],r=e[3]}return{borderRadiusTopLeft:t,borderRadiusTopRight:o,borderRadiusBottomRight:i,borderRadiusBottomLeft:r}}o.d(t,{},{J:invertBorderRadius,S:normalizeBorderRadius,f:normalizePadding})},"./src/plots/Plot/index.ts"(e,t,o){o.d(t,{A:()=>Plot_Plot});var i=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),r=o("./src/helpers/propertyUtils/propertyUtils.ts"),Plot_Plot=({left:e=0,top:t=0,width:o,height:s,padding:l,className:d,overflow:n="visible",renderContent:a})=>{let[c,p,h,x]=r.f(l),k=a({contentLeft:x,contentTop:c,contentWidth:(o??0)-x-p,contentHeight:(s??0)-c-h});return(0,i.jsx)("svg",{x:e,y:t,width:o,height:s,overflow:n,className:d,children:k})}}}]);