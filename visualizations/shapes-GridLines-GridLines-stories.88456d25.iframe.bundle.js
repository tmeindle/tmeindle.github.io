"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["mh"],{"./src/shapes/GridLines/GridLines.stories.tsx"(e,r,s){s.r(r),s.d(r,{AsymmetricGrid:()=>u,BasicGrid:()=>d,ColoredGrid:()=>n,DashedGrid:()=>l,FineGrid:()=>h,GridWithData:()=>m,HorizontalOnlyGrid:()=>p,InteractiveGrid:()=>y,LayeredGrid:()=>g,VerticalOnlyGrid:()=>k,WithTooltip:()=>x,__namedExportsOrder:()=>T,default:()=>c});var t=s("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=s("storybook/actions"),i=s("./src/shapes/GridLines/index.ts");function GridWithDataExample(){return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(i.A,{x:20,y:20,width:360,height:260,xTickValues:[0,60,120,180,240,300,360],yTickValues:[0,52,104,156,208,260],strokeColor:"#f3f4f6",strokeWidth:1}),(0,t.jsxs)("g",{transform:"translate(20, 20)",children:[(0,t.jsx)("circle",{cx:60,cy:208,r:4,fill:"#3b82f6"}),(0,t.jsx)("circle",{cx:120,cy:156,r:4,fill:"#3b82f6"}),(0,t.jsx)("circle",{cx:180,cy:104,r:4,fill:"#3b82f6"}),(0,t.jsx)("circle",{cx:240,cy:130,r:4,fill:"#3b82f6"}),(0,t.jsx)("circle",{cx:300,cy:78,r:4,fill:"#3b82f6"})]})]})}var a=s("./src/shapes/Axis/index.ts");function LayeredGridExample(){return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(i.A,{x:20,y:20,width:320,height:240,xTickValues:[0,80,160,240,320],yTickValues:[0,60,120,180,240],strokeColor:"#374151",strokeWidth:2}),(0,t.jsx)(i.A,{x:20,y:20,width:320,height:240,xTickValues:[40,120,200,280],yTickValues:[30,90,150,210],strokeColor:"#9ca3af",strokeWidth:1,strokeDasharray:"3,3",strokeOpacity:.7}),(0,t.jsx)(a.A,{x:20,y:20,tickSize:8,axisAnchor:"start",tickValues:[0,60,120,180,240],orientation:"vertical",tickAnchor:"end",showTicks:!0,strokeColor:"#1f2937",strokeWidth:2,tickStrokeColor:"#374151"}),(0,t.jsx)(a.A,{x:20,y:260,tickSize:8,axisAnchor:"start",tickValues:[0,80,160,240,320],orientation:"horizontal",tickAnchor:"start",showTicks:!0,strokeColor:"#1f2937",strokeWidth:2,tickStrokeColor:"#374151"})]})}var c={title:"Shapes/GridLines",component:i.A,parameters:{layout:"centered"},decorators:[e=>(0,t.jsx)("svg",{width:400,height:300,style:{border:"1px solid #ccc"},children:(0,t.jsx)(e,{})})],tags:["autodocs"],argTypes:{strokeColor:{control:"color"},width:{control:{type:"number",min:0}},height:{control:{type:"number",min:0}}}};let d={args:{x:20,y:20,width:360,height:260,xTickValues:[0,60,120,180,240,300,360],yTickValues:[0,52,104,156,208,260],strokeColor:"#e5e7eb",strokeWidth:1}},l={args:{x:20,y:20,width:360,height:260,xTickValues:[0,72,144,216,288,360],yTickValues:[0,65,130,195,260],strokeColor:"#9ca3af",strokeWidth:1,strokeDasharray:"5,5",strokeOpacity:.7}},n={args:{x:20,y:20,width:360,height:260,xTickValues:[0,90,180,270,360],yTickValues:[0,86.67,173.33,260],strokeColor:"#3b82f6",strokeWidth:2,strokeOpacity:.4}},h={args:{x:20,y:20,width:360,height:260,xTickValues:[0,30,60,90,120,150,180,210,240,270,300,330,360],yTickValues:[0,26,52,78,104,130,156,182,208,234,260],strokeColor:"#d1d5db",strokeWidth:.5,strokeOpacity:.8}},u={args:{x:20,y:20,width:360,height:260,xTickValues:[0,40,100,180,280,360],yTickValues:[0,30,80,140,200,260],strokeColor:"#10b981",strokeWidth:1.5,strokeOpacity:.6}},k={args:{x:20,y:20,width:360,height:260,xTickValues:[0,60,120,180,240,300,360],yTickValues:[],strokeColor:"#ef4444",strokeWidth:2}},p={args:{x:20,y:20,width:360,height:260,xTickValues:[],yTickValues:[0,52,104,156,208,260],strokeColor:"#8b5cf6",strokeWidth:2}},x={args:{x:20,y:20,width:360,height:260,xTickValues:[0,72,144,216,288,360],yTickValues:[0,65,130,195,260],strokeColor:"#6b7280",strokeWidth:1,isTooltipActive:!0,tooltipContent:(0,t.jsx)("span",{style:{color:"white",fontSize:"12px"},children:"Grid lines for data visualization"}),tooltipStyle:{backgroundColor:"#374151",padding:"8px",borderRadius:"4px"}}},y={args:{x:20,y:20,width:360,height:260,xTickValues:[0,60,120,180,240,300,360],yTickValues:[0,52,104,156,208,260],strokeColor:"#1f2937",strokeWidth:1,className:"interactive-grid",onClick:(0,o.action)("Grid clicked"),onMouseEnter:(0,o.action)("Mouse entered grid"),onMouseLeave:(0,o.action)("Mouse left grid")}},m={render:()=>(0,t.jsx)(GridWithDataExample,{}),parameters:{docs:{description:{story:"Grid lines used as a background for data visualization with sample data points."}}}},g={render:()=>(0,t.jsx)(LayeredGridExample,{}),parameters:{docs:{description:{story:"Two layered grids with axes: a main solid grid with 4x4 cells, a secondary dashed grid that bisects each main cell, and axes along the left and bottom edges."}}}},T=["BasicGrid","DashedGrid","ColoredGrid","FineGrid","AsymmetricGrid","VerticalOnlyGrid","HorizontalOnlyGrid","WithTooltip","InteractiveGrid","GridWithData","LayeredGrid"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    x: 20,
    y: 20,
    width: 360,
    height: 260,
    xTickValues: [0, 60, 120, 180, 240, 300, 360],
    yTickValues: [0, 52, 104, 156, 208, 260],
    strokeColor: '#e5e7eb',
    strokeWidth: 1,
  },
}`,...d.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    x: 20,
    y: 20,
    width: 360,
    height: 260,
    xTickValues: [0, 72, 144, 216, 288, 360],
    yTickValues: [0, 65, 130, 195, 260],
    strokeColor: '#9ca3af',
    strokeWidth: 1,
    strokeDasharray: '5,5',
    strokeOpacity: 0.7,
  },
}`,...l.parameters?.docs?.source}}},n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    x: 20,
    y: 20,
    width: 360,
    height: 260,
    xTickValues: [0, 90, 180, 270, 360],
    yTickValues: [0, 86.67, 173.33, 260],
    strokeColor: '#3b82f6',
    strokeWidth: 2,
    strokeOpacity: 0.4,
  },
}`,...n.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    x: 20,
    y: 20,
    width: 360,
    height: 260,
    xTickValues: [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330, 360],
    yTickValues: [0, 26, 52, 78, 104, 130, 156, 182, 208, 234, 260],
    strokeColor: '#d1d5db',
    strokeWidth: 0.5,
    strokeOpacity: 0.8,
  },
}`,...h.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    x: 20,
    y: 20,
    width: 360,
    height: 260,
    xTickValues: [0, 40, 100, 180, 280, 360],
    yTickValues: [0, 30, 80, 140, 200, 260],
    strokeColor: '#10b981',
    strokeWidth: 1.5,
    strokeOpacity: 0.6,
  },
}`,...u.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    x: 20,
    y: 20,
    width: 360,
    height: 260,
    xTickValues: [0, 60, 120, 180, 240, 300, 360],
    yTickValues: [],
    strokeColor: '#ef4444',
    strokeWidth: 2,
  },
}`,...k.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    x: 20,
    y: 20,
    width: 360,
    height: 260,
    xTickValues: [],
    yTickValues: [0, 52, 104, 156, 208, 260],
    strokeColor: '#8b5cf6',
    strokeWidth: 2,
  },
}`,...p.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    x: 20,
    y: 20,
    width: 360,
    height: 260,
    xTickValues: [0, 72, 144, 216, 288, 360],
    yTickValues: [0, 65, 130, 195, 260],
    strokeColor: '#6b7280',
    strokeWidth: 1,
    isTooltipActive: true,
    tooltipContent: <span style={{ color: 'white', fontSize: '12px' }}>Grid lines for data visualization</span>,
    tooltipStyle: {
      backgroundColor: '#374151',
      padding: '8px',
      borderRadius: '4px',
    },
  },
}`,...x.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    x: 20,
    y: 20,
    width: 360,
    height: 260,
    xTickValues: [0, 60, 120, 180, 240, 300, 360],
    yTickValues: [0, 52, 104, 156, 208, 260],
    strokeColor: '#1f2937',
    strokeWidth: 1,
    className: 'interactive-grid',
    onClick: action('Grid clicked'),
    onMouseEnter: action('Mouse entered grid'),
    onMouseLeave: action('Mouse left grid'),
  },
}`,...y.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <GridWithDataExample />,
  parameters: {
    docs: {
      description: {
        story: 'Grid lines used as a background for data visualization with sample data points.',
      },
    },
  },
}`,...m.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <LayeredGridExample />,
  parameters: {
    docs: {
      description: {
        story:
          'Two layered grids with axes: a main solid grid with 4x4 cells, a secondary dashed grid that bisects each main cell, and axes along the left and bottom edges.',
      },
    },
  },
}`,...g.parameters?.docs?.source}}}},"./src/shapes/GridLines/index.ts"(e,r,s){s.d(r,{A:()=>GridLines_GridLines});var t=s("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=s("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),i=s("./src/components/Tooltip/index.ts"),a=s("./src/shapes/withOccurrenceKeys/withOccurrenceKeys.ts"),GridLines_GridLines=function GridLines({id:e,x:r=0,y:s=0,width:c,height:d,xTickValues:l=[],yTickValues:n=[],strokeColor:h="#e5e7eb",strokeWidth:u=1,strokeOpacity:k,strokeDasharray:p,opacity:x,className:y,tooltipContent:m,isTooltipActive:g,tooltipStyle:T={},onClick:V,onContextMenu:f,onDoubleClick:G,onMouseDown:w,onMouseUp:C,onMouseEnter:b,onMouseLeave:W,onMouseMove:j,onMouseOver:v,onMouseOut:S,onFocus:O,onBlur:L}){let[M,A]=(0,o.useState)(null);return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)("g",{id:e,ref:A,className:y,opacity:x,onClick:V,onContextMenu:f,onDoubleClick:G,onMouseDown:w,onMouseUp:C,onMouseEnter:b,onMouseLeave:W,onMouseMove:j,onMouseOver:v,onMouseOut:S,onFocus:O,onBlur:L,children:[a.w(l,e=>`vertical:${e}`).map(({value:e,key:o})=>(0,t.jsx)("line",{x1:e+r,y1:s,x2:e+r,y2:(d??0)+s,stroke:h,strokeWidth:u,strokeOpacity:k,strokeDasharray:p?.toString()},o)),a.w(n,e=>`horizontal:${e}`).map(({value:e,key:o})=>(0,t.jsx)("line",{x1:r,y1:e+s,x2:(c??0)+r,y2:e+s,stroke:h,strokeWidth:u,strokeOpacity:k,strokeDasharray:p?.toString()},o))]}),null!=m&&!1!==m&&(0,t.jsx)(i.m,{active:g,anchor:M,tooltipStyle:T,children:m})]})}}}]);