"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["m"],{"./src/shapes/StackedBar/StackedBar.stories.tsx"(e,t,a){a.r(t),a.d(t,{ComparingOrientations:()=>B,HorizontalBasic:()=>h,HorizontalWithNegativeValues:()=>x,InteractiveStackedBar:()=>f,LargeDataset:()=>S,MixedPositiveNegative:()=>w,MultipleStackedBars:()=>p,RealWorldExample:()=>j,StackedComparison:()=>F,VerticalBasic:()=>c,WithBorderRadius:()=>k,WithCustomColors:()=>u,WithCustomTotal:()=>m,WithGaps:()=>y,WithIndividualStyling:()=>g,WithNegativeValues:()=>v,WithTooltip:()=>C,__namedExportsOrder:()=>A,default:()=>d});var l=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),r=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),o=a("./src/components/Tooltip/index.ts"),s=a("./src/plots/RectPlot/index.ts");let i={strokeColor:"black",strokeWidth:1,fillColor:"#3a86ff",colorScale:["#3a86ff","#ff006e","#fb5607","#80b918","#8338ec","#ffbe0b"],gap:0};var StackedBar_StackedBar=({x:e,y:t,width:a,height:n,total:d,orientation:c="vertical",data:h,colorScale:u=i.colorScale,gap:y=i.gap,className:v,strokeColor:x=i.strokeColor,strokeWidth:g=i.strokeWidth,fillColor:m=i.fillColor,borderRadius:p,fillOpacity:S,strokeOpacity:k,strokeDasharray:f,opacity:C,isTooltipActive:B,tooltipContent:F,tooltipStyle:w={},onClick:j,onContextMenu:A,onDoubleClick:b,onMouseDown:D,onMouseUp:M,onMouseEnter:W,onMouseLeave:z,onMouseMove:_,onMouseOver:R,onMouseOut:T,onFocus:$,onBlur:E})=>{let[O,N]=(0,r.useState)({x:0,y:0}),P=(0,r.useRef)({getBoundingClientRect:()=>new DOMRect(O.x,O.y,0,0)});if(0===h.length)return null;let Q=d??h.reduce((e,t)=>e+Math.abs(t.value),0),V=Math.max(0,h.length-1)*y,G="horizontal"===c?Math.max(0,a-V):a,H="vertical"===c?Math.max(0,n-V):n,L=0,I=0,U=h.map((e,t)=>{let l=e.value>=0,r=Math.abs(e.value),o=e.style?.fillColor??u[t%u.length]??m;if("vertical"===c){let t=Q>0?r/Q*H:0,s=l?n-t-L:I;return l?L+=t+y:I+=t+y,{left:0,top:s,width:a,height:t,style:{fillColor:o,strokeColor:e.style?.strokeColor??x,strokeWidth:e.style?.strokeWidth??g,borderRadius:e.style?.borderRadius??p,fillOpacity:e.style?.fillOpacity??S,strokeOpacity:e.style?.strokeOpacity??k,strokeDasharray:e.style?.strokeDasharray??f,opacity:e.style?.opacity??C,className:e.style?.className??v}}}{let t=Q>0?r/Q*G:0,s=l?L:a-t-I;return l?L+=t+y:I+=t+y,{left:s,top:0,width:t,height:n,style:{fillColor:o,strokeColor:e.style?.strokeColor??x,strokeWidth:e.style?.strokeWidth??g,borderRadius:e.style?.borderRadius??p,fillOpacity:e.style?.fillOpacity??S,strokeOpacity:e.style?.strokeOpacity??k,strokeDasharray:e.style?.strokeDasharray??f,opacity:e.style?.opacity??C,className:e.style?.className??v}}}});return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("g",{transform:`translate(${e}, ${t})`,onClick:j,onContextMenu:A,onDoubleClick:b,onMouseDown:D,onMouseUp:M,onMouseEnter:W,onMouseLeave:z,onMouseMove:e=>{let{clientX:t,clientY:a}=e;P.current.getBoundingClientRect=()=>new DOMRect(t,a,0,0),N({x:t,y:a}),_?.(e)},onMouseOver:R,onMouseOut:T,onFocus:$,onBlur:E,children:(0,l.jsx)(s.A,{width:a,height:n,data:U,padding:0})}),B&&null!=F&&!1!==F&&(0,l.jsx)(o.m,{anchor:P.current,active:B,tooltipStyle:w,children:(0,l.jsx)(l.Fragment,{children:F})})]})};let Template=e=>(0,l.jsx)("svg",{width:600,height:400,children:(0,l.jsx)(StackedBar_StackedBar,{...e})});var n=a("./src/stories/index.ts");let selectStackedBar=()=>alert("Stacked bar clicked!");var d={title:"Shapes/StackedBar",component:StackedBar_StackedBar,parameters:{layout:"centered"},tags:["autodocs"]};let c={render:Template,args:{x:50,y:50,width:100,height:250,orientation:"vertical",data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}},{value:40,style:{}}]}},h={render:Template,args:{x:50,y:100,width:450,height:100,orientation:"horizontal",data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}},{value:40,style:{}}]}},u={render:Template,args:{x:50,y:50,width:100,height:250,orientation:"vertical",colorScale:["#FF6B6B","#4ECDC4","#45B7D1","#96CEB4","#FFEAA7"],data:[{value:25,style:{}},{value:40,style:{}},{value:15,style:{}},{value:35,style:{}},{value:30,style:{}}]}},y={render:Template,args:{x:50,y:50,width:100,height:250,orientation:"vertical",gap:5,data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}},{value:40,style:{}}]}},v={render:Template,args:{x:50,y:50,width:100,height:250,orientation:"vertical",data:[{value:30,style:{}},{value:-20,style:{}},{value:40,style:{}},{value:-15,style:{}},{value:25,style:{}}]}},x={render:Template,args:{x:50,y:150,width:450,height:100,orientation:"horizontal",data:[{value:30,style:{}},{value:-20,style:{}},{value:40,style:{}},{value:-15,style:{}},{value:25,style:{}}]}},g={render:Template,args:{x:50,y:50,width:100,height:250,orientation:"vertical",data:[{value:30,style:{fillColor:"#FF6B6B",strokeColor:"#D63031",strokeWidth:2,borderRadius:5}},{value:50,style:{fillColor:"#4ECDC4",fillOpacity:.7,borderRadius:[10,10,0,0]}},{value:20,style:{fillColor:"#45B7D1",strokeDasharray:"5,3"}},{value:40,style:{fillColor:"#96CEB4",opacity:.8}}]}},m={render:Template,args:{x:50,y:50,width:100,height:250,orientation:"vertical",total:200,data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}},{value:40,style:{}}]}},p={render:()=>(0,l.jsxs)("svg",{width:600,height:400,children:[(0,l.jsx)(StackedBar_StackedBar,{x:50,y:50,width:80,height:250,orientation:"vertical",data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}}],colorScale:["#FF6B6B","#4ECDC4","#45B7D1"]}),(0,l.jsx)(StackedBar_StackedBar,{x:150,y:50,width:80,height:250,orientation:"vertical",data:[{value:25,style:{}},{value:40,style:{}},{value:35,style:{}}],colorScale:["#96CEB4","#FFEAA7","#DDA0DD"]}),(0,l.jsx)(StackedBar_StackedBar,{x:250,y:50,width:80,height:250,orientation:"vertical",data:[{value:45,style:{}},{value:30,style:{}},{value:25,style:{}}],colorScale:["#98D8C8","#F7DC6F","#BB8FCE"]})]})},S={render:Template,args:{x:50,y:50,width:450,height:100,orientation:"horizontal",gap:2,data:Array.from({length:20},(e,t)=>({value:50*Math.random()+10,style:{}})),colorScale:["#FF6B6B","#4ECDC4","#45B7D1","#96CEB4","#FFEAA7","#DDA0DD","#98D8C8","#F7DC6F"]}},k={render:Template,args:{x:50,y:50,width:100,height:250,orientation:"vertical",borderRadius:8,gap:3,data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}},{value:40,style:{}}]}},f={render:e=>(0,l.jsxs)("div",{children:[(0,l.jsx)("svg",{width:600,height:400,role:"img","aria-label":`Stacked bar with values ${e.data.map(e=>e.value).join(", ")}`,children:(0,l.jsx)(StackedBar_StackedBar,{...e})}),(0,l.jsx)(n.r,{label:"Stacked bar action",items:[`Select stacked bar: ${e.data.map(e=>e.value).join(", ")}`],onSelect:selectStackedBar})]}),args:{x:50,y:50,width:100,height:250,orientation:"vertical",data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}},{value:40,style:{}}],onClick:selectStackedBar,onMouseEnter:e=>{e.currentTarget.style.filter="brightness(1.1)"},onMouseLeave:e=>{e.currentTarget.style.filter="none"}}},C={render:Template,args:{x:50,y:50,width:100,height:250,orientation:"vertical",data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}},{value:40,style:{}}],isTooltipActive:!0,tooltipContent:(0,l.jsxs)("div",{children:[(0,l.jsx)("strong",{children:"Stacked bar data"}),(0,l.jsx)("br",{}),"Total: 140",(0,l.jsx)("br",{}),"Items: 4"]})}},B={render:()=>(0,l.jsxs)("svg",{width:600,height:400,children:[(0,l.jsx)("text",{x:100,y:30,textAnchor:"middle",fontSize:"14",fontWeight:"bold",children:"Vertical"}),(0,l.jsx)(StackedBar_StackedBar,{x:50,y:50,width:100,height:150,orientation:"vertical",data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}},{value:40,style:{}}]}),(0,l.jsx)("text",{x:350,y:30,textAnchor:"middle",fontSize:"14",fontWeight:"bold",children:"Horizontal"}),(0,l.jsx)(StackedBar_StackedBar,{x:250,y:100,width:200,height:50,orientation:"horizontal",data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}},{value:40,style:{}}]})]})},F={render:()=>(0,l.jsxs)("svg",{width:600,height:400,children:[(0,l.jsx)("text",{x:100,y:30,textAnchor:"middle",fontSize:"14",fontWeight:"bold",children:"With Gaps"}),(0,l.jsx)(StackedBar_StackedBar,{x:50,y:50,width:100,height:250,orientation:"vertical",gap:4,data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}},{value:40,style:{}}]}),(0,l.jsx)("text",{x:350,y:30,textAnchor:"middle",fontSize:"14",fontWeight:"bold",children:"No Gaps"}),(0,l.jsx)(StackedBar_StackedBar,{x:300,y:50,width:100,height:250,orientation:"vertical",gap:0,data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}},{value:40,style:{}}]})]})},w={render:()=>(0,l.jsxs)("svg",{width:600,height:400,children:[(0,l.jsx)("text",{x:100,y:30,textAnchor:"middle",fontSize:"14",fontWeight:"bold",children:"Vertical Mixed"}),(0,l.jsx)(StackedBar_StackedBar,{x:50,y:50,width:100,height:250,orientation:"vertical",gap:2,data:[{value:40,style:{}},{value:30,style:{}},{value:-20,style:{}},{value:-15,style:{}},{value:25,style:{}}],colorScale:["#4CAF50","#8BC34A","#FF5722","#F44336","#2196F3"]}),(0,l.jsx)("text",{x:350,y:30,textAnchor:"middle",fontSize:"14",fontWeight:"bold",children:"Horizontal Mixed"}),(0,l.jsx)(StackedBar_StackedBar,{x:250,y:150,width:300,height:100,orientation:"horizontal",gap:2,data:[{value:40,style:{}},{value:30,style:{}},{value:-20,style:{}},{value:-15,style:{}},{value:25,style:{}}],colorScale:["#4CAF50","#8BC34A","#FF5722","#F44336","#2196F3"]})]})},j={render:()=>(0,l.jsxs)("svg",{width:600,height:400,children:[(0,l.jsx)("text",{x:300,y:25,textAnchor:"middle",fontSize:"16",fontWeight:"bold",children:"Quarterly Revenue Breakdown"}),(0,l.jsx)("text",{x:100,y:50,textAnchor:"middle",fontSize:"12",fontWeight:"bold",children:"Q1"}),(0,l.jsx)(StackedBar_StackedBar,{x:60,y:60,width:80,height:200,orientation:"vertical",gap:1,data:[{value:45,style:{}},{value:30,style:{}},{value:25,style:{}}],colorScale:["#4CAF50","#FF9800","#2196F3"]}),(0,l.jsx)("text",{x:200,y:50,textAnchor:"middle",fontSize:"12",fontWeight:"bold",children:"Q2"}),(0,l.jsx)(StackedBar_StackedBar,{x:160,y:60,width:80,height:200,orientation:"vertical",gap:1,data:[{value:50,style:{}},{value:35,style:{}},{value:30,style:{}}],colorScale:["#4CAF50","#FF9800","#2196F3"]}),(0,l.jsx)("text",{x:300,y:50,textAnchor:"middle",fontSize:"12",fontWeight:"bold",children:"Q3"}),(0,l.jsx)(StackedBar_StackedBar,{x:260,y:60,width:80,height:200,orientation:"vertical",gap:1,data:[{value:42,style:{}},{value:38,style:{}},{value:28,style:{}}],colorScale:["#4CAF50","#FF9800","#2196F3"]}),(0,l.jsx)("text",{x:400,y:50,textAnchor:"middle",fontSize:"12",fontWeight:"bold",children:"Q4"}),(0,l.jsx)(StackedBar_StackedBar,{x:360,y:60,width:80,height:200,orientation:"vertical",gap:1,data:[{value:55,style:{}},{value:32,style:{}},{value:35,style:{}}],colorScale:["#4CAF50","#FF9800","#2196F3"]}),(0,l.jsxs)("g",{transform:"translate(460, 80)",children:[(0,l.jsx)("rect",{x:0,y:0,width:12,height:12,fill:"#4CAF50"}),(0,l.jsx)("text",{x:18,y:10,fontSize:"10",children:"Sales"}),(0,l.jsx)("rect",{x:0,y:20,width:12,height:12,fill:"#FF9800"}),(0,l.jsx)("text",{x:18,y:30,fontSize:"10",children:"Marketing"}),(0,l.jsx)("rect",{x:0,y:40,width:12,height:12,fill:"#2196F3"}),(0,l.jsx)("text",{x:18,y:50,fontSize:"10",children:"R&D"})]})]})},A=["VerticalBasic","HorizontalBasic","WithCustomColors","WithGaps","WithNegativeValues","HorizontalWithNegativeValues","WithIndividualStyling","WithCustomTotal","MultipleStackedBars","LargeDataset","WithBorderRadius","InteractiveStackedBar","WithTooltip","ComparingOrientations","StackedComparison","MixedPositiveNegative","RealWorldExample"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    x: 50,
    y: 50,
    width: 100,
    height: 250,
    orientation: 'vertical',
    data: [
      { value: 30, style: {} },
      { value: 50, style: {} },
      { value: 20, style: {} },
      { value: 40, style: {} },
    ],
  },
}`,...c.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    x: 50,
    y: 100,
    width: 450,
    height: 100,
    orientation: 'horizontal',
    data: [
      { value: 30, style: {} },
      { value: 50, style: {} },
      { value: 20, style: {} },
      { value: 40, style: {} },
    ],
  },
}`,...h.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    x: 50,
    y: 50,
    width: 100,
    height: 250,
    orientation: 'vertical',
    colorScale: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'],
    data: [
      { value: 25, style: {} },
      { value: 40, style: {} },
      { value: 15, style: {} },
      { value: 35, style: {} },
      { value: 30, style: {} },
    ],
  },
}`,...u.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    x: 50,
    y: 50,
    width: 100,
    height: 250,
    orientation: 'vertical',
    gap: 5,
    data: [
      { value: 30, style: {} },
      { value: 50, style: {} },
      { value: 20, style: {} },
      { value: 40, style: {} },
    ],
  },
}`,...y.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    x: 50,
    y: 50,
    width: 100,
    height: 250,
    orientation: 'vertical',
    data: [
      { value: 30, style: {} },
      { value: -20, style: {} },
      { value: 40, style: {} },
      { value: -15, style: {} },
      { value: 25, style: {} },
    ],
  },
}`,...v.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    x: 50,
    y: 150,
    width: 450,
    height: 100,
    orientation: 'horizontal',
    data: [
      { value: 30, style: {} },
      { value: -20, style: {} },
      { value: 40, style: {} },
      { value: -15, style: {} },
      { value: 25, style: {} },
    ],
  },
}`,...x.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    x: 50,
    y: 50,
    width: 100,
    height: 250,
    orientation: 'vertical',
    data: [
      {
        value: 30,
        style: {
          fillColor: '#FF6B6B',
          strokeColor: '#D63031',
          strokeWidth: 2,
          borderRadius: 5
        }
      },
      {
        value: 50,
        style: {
          fillColor: '#4ECDC4',
          fillOpacity: 0.7,
          borderRadius: [10, 10, 0, 0]
        }
      },
      {
        value: 20,
        style: {
          fillColor: '#45B7D1',
          strokeDasharray: '5,3'
        }
      },
      {
        value: 40,
        style: {
          fillColor: '#96CEB4',
          opacity: 0.8
        }
      },
    ],
  },
}`,...g.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    x: 50,
    y: 50,
    width: 100,
    height: 250,
    orientation: 'vertical',
    total: 200, // Custom total for proportional sizing
    data: [
      { value: 30, style: {} },
      { value: 50, style: {} },
      { value: 20, style: {} },
      { value: 40, style: {} },
    ],
  },
}`,...m.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width={600} height={400}>
      <StackedBar
        x={50}
        y={50}
        width={80}
        height={250}
        orientation="vertical"
        data={[
          { value: 30, style: {} },
          { value: 50, style: {} },
          { value: 20, style: {} },
        ]}
        colorScale={['#FF6B6B', '#4ECDC4', '#45B7D1']}
      />
      <StackedBar
        x={150}
        y={50}
        width={80}
        height={250}
        orientation="vertical"
        data={[
          { value: 25, style: {} },
          { value: 40, style: {} },
          { value: 35, style: {} },
        ]}
        colorScale={['#96CEB4', '#FFEAA7', '#DDA0DD']}
      />
      <StackedBar
        x={250}
        y={50}
        width={80}
        height={250}
        orientation="vertical"
        data={[
          { value: 45, style: {} },
          { value: 30, style: {} },
          { value: 25, style: {} },
        ]}
        colorScale={['#98D8C8', '#F7DC6F', '#BB8FCE']}
      />
    </svg>
  ),
}`,...p.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    x: 50,
    y: 50,
    width: 450,
    height: 100,
    orientation: 'horizontal',
    gap: 2,
    data: Array.from({ length: 20 }, (_, i) => ({
      value: Math.random() * 50 + 10,
      style: {}
    })),
    colorScale: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F'],
  },
}`,...S.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    x: 50,
    y: 50,
    width: 100,
    height: 250,
    orientation: 'vertical',
    borderRadius: 8,
    gap: 3,
    data: [
      { value: 30, style: {} },
      { value: 50, style: {} },
      { value: 20, style: {} },
      { value: 40, style: {} },
    ],
  },
}`,...k.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div>
      <svg width={600} height={400} role="img" aria-label={\`Stacked bar with values $\{args.data.map(item => item.value).join(', ')}\`}>
        <StackedBar {...args} />
      </svg>
      <StoryActions label="Stacked bar action" items={[\`Select stacked bar: $\{args.data.map(item => item.value).join(', ')}\`]} onSelect={selectStackedBar} />
    </div>
  ),
  args: {
    x: 50,
    y: 50,
    width: 100,
    height: 250,
    orientation: 'vertical',
    data: [
      { value: 30, style: {} },
      { value: 50, style: {} },
      { value: 20, style: {} },
      { value: 40, style: {} },
    ],
    onClick: selectStackedBar,
    onMouseEnter: (e) => {
      const target = e.currentTarget as SVGGElement;
      target.style.filter = 'brightness(1.1)';
    },
    onMouseLeave: (e) => {
      const target = e.currentTarget as SVGGElement;
      target.style.filter = 'none';
    },
  },
}`,...f.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    x: 50,
    y: 50,
    width: 100,
    height: 250,
    orientation: 'vertical',
    data: [
      { value: 30, style: {} },
      { value: 50, style: {} },
      { value: 20, style: {} },
      { value: 40, style: {} },
    ],
    isTooltipActive: true,
    tooltipContent: (
      <div>
        <strong>Stacked bar data</strong>
        <br />
        Total: 140
        <br />
        Items: 4
      </div>
    ),
  },
}`,...C.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width={600} height={400}>
      <text x={100} y={30} textAnchor="middle" fontSize="14" fontWeight="bold">Vertical</text>
      <StackedBar
        x={50}
        y={50}
        width={100}
        height={150}
        orientation="vertical"
        data={[
          { value: 30, style: {} },
          { value: 50, style: {} },
          { value: 20, style: {} },
          { value: 40, style: {} },
        ]}
      />

      <text x={350} y={30} textAnchor="middle" fontSize="14" fontWeight="bold">Horizontal</text>
      <StackedBar
        x={250}
        y={100}
        width={200}
        height={50}
        orientation="horizontal"
        data={[
          { value: 30, style: {} },
          { value: 50, style: {} },
          { value: 20, style: {} },
          { value: 40, style: {} },
        ]}
      />
    </svg>
  ),
}`,...B.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width={600} height={400}>
      <text x={100} y={30} textAnchor="middle" fontSize="14" fontWeight="bold">With Gaps</text>
      <StackedBar
        x={50}
        y={50}
        width={100}
        height={250}
        orientation="vertical"
        gap={4}
        data={[
          { value: 30, style: {} },
          { value: 50, style: {} },
          { value: 20, style: {} },
          { value: 40, style: {} },
        ]}
      />

      <text x={350} y={30} textAnchor="middle" fontSize="14" fontWeight="bold">No Gaps</text>
      <StackedBar
        x={300}
        y={50}
        width={100}
        height={250}
        orientation="vertical"
        gap={0}
        data={[
          { value: 30, style: {} },
          { value: 50, style: {} },
          { value: 20, style: {} },
          { value: 40, style: {} },
        ]}
      />
    </svg>
  ),
}`,...F.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width={600} height={400}>
      <text x={100} y={30} textAnchor="middle" fontSize="14" fontWeight="bold">Vertical Mixed</text>
      <StackedBar
        x={50}
        y={50}
        width={100}
        height={250}
        orientation="vertical"
        gap={2}
        data={[
          { value: 40, style: {} },
          { value: 30, style: {} },
          { value: -20, style: {} },
          { value: -15, style: {} },
          { value: 25, style: {} },
        ]}
        colorScale={['#4CAF50', '#8BC34A', '#FF5722', '#F44336', '#2196F3']}
      />

      <text x={350} y={30} textAnchor="middle" fontSize="14" fontWeight="bold">Horizontal Mixed</text>
      <StackedBar
        x={250}
        y={150}
        width={300}
        height={100}
        orientation="horizontal"
        gap={2}
        data={[
          { value: 40, style: {} },
          { value: 30, style: {} },
          { value: -20, style: {} },
          { value: -15, style: {} },
          { value: 25, style: {} },
        ]}
        colorScale={['#4CAF50', '#8BC34A', '#FF5722', '#F44336', '#2196F3']}
      />
    </svg>
  ),
}`,...w.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width={600} height={400}>
      <text x={300} y={25} textAnchor="middle" fontSize="16" fontWeight="bold">Quarterly Revenue Breakdown</text>

      {/* Q1 */}
      <text x={100} y={50} textAnchor="middle" fontSize="12" fontWeight="bold">Q1</text>
      <StackedBar
        x={60}
        y={60}
        width={80}
        height={200}
        orientation="vertical"
        gap={1}
        data={[
          { value: 45, style: {} }, // Sales
          { value: 30, style: {} }, // Marketing
          { value: 25, style: {} }, // R&D
        ]}
        colorScale={['#4CAF50', '#FF9800', '#2196F3']}
      />

      {/* Q2 */}
      <text x={200} y={50} textAnchor="middle" fontSize="12" fontWeight="bold">Q2</text>
      <StackedBar
        x={160}
        y={60}
        width={80}
        height={200}
        orientation="vertical"
        gap={1}
        data={[
          { value: 50, style: {} },
          { value: 35, style: {} },
          { value: 30, style: {} },
        ]}
        colorScale={['#4CAF50', '#FF9800', '#2196F3']}
      />

      {/* Q3 */}
      <text x={300} y={50} textAnchor="middle" fontSize="12" fontWeight="bold">Q3</text>
      <StackedBar
        x={260}
        y={60}
        width={80}
        height={200}
        orientation="vertical"
        gap={1}
        data={[
          { value: 42, style: {} },
          { value: 38, style: {} },
          { value: 28, style: {} },
        ]}
        colorScale={['#4CAF50', '#FF9800', '#2196F3']}
      />

      {/* Q4 */}
      <text x={400} y={50} textAnchor="middle" fontSize="12" fontWeight="bold">Q4</text>
      <StackedBar
        x={360}
        y={60}
        width={80}
        height={200}
        orientation="vertical"
        gap={1}
        data={[
          { value: 55, style: {} },
          { value: 32, style: {} },
          { value: 35, style: {} },
        ]}
        colorScale={['#4CAF50', '#FF9800', '#2196F3']}
      />

      {/* Legend */}
      <g transform="translate(460, 80)">
        <rect x={0} y={0} width={12} height={12} fill="#4CAF50" />
        <text x={18} y={10} fontSize="10">Sales</text>
        <rect x={0} y={20} width={12} height={12} fill="#FF9800" />
        <text x={18} y={30} fontSize="10">Marketing</text>
        <rect x={0} y={40} width={12} height={12} fill="#2196F3" />
        <text x={18} y={50} fontSize="10">R&D</text>
      </g>
    </svg>
  ),
}`,...j.parameters?.docs?.source}}}},"./src/plots/CartesianPlot/index.ts"(e,t,a){a.d(t,{A:()=>CartesianPlot_CartesianPlot});var l=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),r=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),o=a("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs");function generateScale({userScale:e,min:t,max:a,dataExtent:l,range:r,invert:s=!1}){if(e){let o=e.copy(),i=e.domain();if((0===i.length||2===i.length&&0===i[0]&&1===i[1])&&(o=o.domain(l)),void 0!==t||void 0!==a){let e=o.domain(),l=[void 0!==t?t:e[0],void 0!==a?a:e[e.length-1]];o=o.domain(l)}let n=s?[r[1],r[0]]:r,d=o.domain();if(d.length>2){let e=o.copy();return e.domain([d[0],d[d.length-1]]),e.range(n),o.range(d.map(t=>e(t)))}return o.range(n)}if(void 0!==t||void 0!==a){let e=void 0!==t?t:l[0],i=void 0!==a?a:l[1],n=s?[r[1],r[0]]:r;return o.m().domain([e,i]).range(n)}return null}function generateScales(e,t,a,l,r,o,s=[0,1],i=[0,1],n=100,d=100,c=!1){return{xScale:generateScale({userScale:e,min:a,max:l,dataExtent:s,range:[0,n]}),yScale:generateScale({userScale:t,min:r,max:o,dataExtent:i,range:[0,d],invert:!c})}}var s=a("./src/plots/Plot/index.ts");function CartesianContent({bounds:e,xScale:t,yScale:a,xMin:l,xMax:o,yMin:s,yMax:i,invertYAxis:n=!1,data:d,calculateDomains:c,renderContent:h}){let{contentWidth:u,contentHeight:y}=e,v=(0,r.useMemo)(()=>{let{xDomain:e,yDomain:r}=c(d);return generateScales(t,a,l,o,s,i,e,r,u,y,n)},[c,d,t,a,l,o,s,i,u,y,n]);return h({...e,...v,invertYAxis:n})}var CartesianPlot_CartesianPlot=function CartesianPlot({data:e,calculateDomains:t,renderContent:a,xScale:r,yScale:o,xMin:i,xMax:n,yMin:d,yMax:c,invertYAxis:h,...u}){return(0,l.jsx)(s.A,{...u,renderContent:s=>(0,l.jsx)(CartesianContent,{bounds:s,data:e,calculateDomains:t,renderContent:a,xScale:r,yScale:o,xMin:i,xMax:n,yMin:d,yMax:c,invertYAxis:h})})}},"./src/plots/RectPlot/index.ts"(e,t,a){a.d(t,{A:()=>RectPlot_RectPlot});var l=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");a("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js");var r=a("./src/shapes/Rect/index.ts"),o=a("./src/types/events/events.ts"),s=a("./src/plots/CartesianPlot/index.ts");let i={strokeColor:"black",strokeWidth:1,fillColor:"red"},calculateRectDomains=e=>{if(0===e.length)return{xDomain:[0,1],yDomain:[0,1]};let t=1/0,a=-1/0,l=1/0,r=-1/0;for(let o of e)t=Math.min(t,o.left),a=Math.max(a,o.left+o.width),l=Math.min(l,o.top),r=Math.max(r,o.top+o.height);return{xDomain:[t,a],yDomain:[l,r]}};var RectPlot_RectPlot=({data:e,config:t,...a})=>(0,l.jsx)(s.A,{...a,data:e,calculateDomains:calculateRectDomains,renderContent:a=>((e,t,a)=>{let{contentTop:s,contentLeft:n,xScale:d,yScale:c,invertYAxis:h,contentHeight:u}=e;return t.map((e,t)=>{let y=e.top,v=e.left,x=e.width,g=e.height;if(d&&(v=d(e.left),e.width>0)){let t=d(e.left+e.width);x=Math.abs(t-v),v=Math.min(v,t)}if(c){let t=c(e.top),a=c(e.top+e.height);y=Math.min(a,t),g=Math.abs(t-a)}else h&&(y=u-(e.top+e.height));return(0,l.jsx)(r.A,{x:n+v,y:s+y,width:x,height:g,fillColor:e.style?.fillColor??a?.fillColor??i.fillColor,strokeColor:e.style?.strokeColor??a?.strokeColor??i.strokeColor,strokeWidth:e.style?.strokeWidth??a?.strokeWidth??i.strokeWidth,strokeDasharray:e.style?.strokeDasharray??a?.strokeDasharray,borderRadius:e.style?.borderRadius??a?.borderRadius??i.borderRadius,opacity:e.style?.opacity??a?.opacity,fillOpacity:e.style?.fillOpacity??a?.fillOpacity,strokeOpacity:e.style?.strokeOpacity??a?.strokeOpacity,className:e.style?.className??a?.className,...o.h(a,t)},`rect-${t}`)})})(a,e,t)})},"./src/shapes/Rect/index.ts"(e,t,a){a.d(t,{A:()=>Rect_Rect});var l=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),r=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),o=a("./src/helpers/propertyUtils/propertyUtils.ts"),s=a("./src/components/SvgShape/index.ts"),i=a("./src/components/Tooltip/index.ts"),Rect_Rect=({id:e,x:t=0,y:a=0,width:n=0,height:d=0,borderRadius:c=0,fillColor:h,fillOpacity:u,strokeColor:y="black",strokeWidth:v=0,strokeOpacity:x,strokeDasharray:g,opacity:m,className:p,tooltipContent:S,isTooltipActive:k,tooltipStyle:f={},onClick:C,onContextMenu:B,onDoubleClick:F,onMouseDown:w,onMouseUp:j,onMouseEnter:A,onMouseLeave:b,onMouseMove:D,onMouseOver:M,onMouseOut:W,onFocus:z,onBlur:_})=>{let[R,T]=(0,r.useState)(null),$=v;2*v>Math.min(n,d)&&($=Math.min(n,d)/2);let E={left:t+$/2,top:a+$/2,width:n-$,height:d-$},{borderRadiusTopLeft:O,borderRadiusTopRight:N,borderRadiusBottomLeft:P,borderRadiusBottomRight:Q}=o.S(c);return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(s.A,{id:e,ref:T,className:p,d:(({left:e,top:t,width:a,height:l,borderRadiusTopLeft:r,borderRadiusTopRight:o,borderRadiusBottomLeft:s,borderRadiusBottomRight:i})=>{let n=Math.min(.5*a,.5*l),d=Math.min(o,n),c=Math.min(i,n),h=Math.min(s,n),u=Math.min(r,n),y=Math.max(a-d-u,0),v=Math.max(a-h-c,0),x=Math.max(l-u-h,0),g=Math.max(l-d-c,0),m=`M ${e+u} ${t} h ${y} `,p=d?`a${d} ${d} 0 0 1 ${d} ${d} `:"",S=`v ${g} `,k=c?`a${c} ${c} 0 0 1 -${c} ${c} `:"",f=`h -${v} `,C=h?`a${h} ${h} 0 0 1 -${h} -${h} `:"",B=`v -${x} `,F=u?`a${u} ${u} 0 0 1 ${u} -${u} `:"";return`${m}${p}${S}${k}${f}${C}${B}${F} Z`})({...E,borderRadiusTopLeft:O,borderRadiusTopRight:N,borderRadiusBottomLeft:P,borderRadiusBottomRight:Q}),fill:h,fillOpacity:u,stroke:y,strokeWidth:$,strokeOpacity:x,strokeDasharray:g?.toString(),opacity:m,onClick:C,onContextMenu:B,onDoubleClick:F,onMouseDown:w,onMouseUp:j,onMouseEnter:A,onMouseLeave:b,onMouseMove:D,onMouseOver:M,onMouseOut:W,onFocus:z,onBlur:_}),null!=S&&!1!==S&&(0,l.jsx)(i.m,{active:k,anchor:R,tooltipStyle:f,children:S})]})}},"./src/stories/index.ts"(e,t,a){a.d(t,{r:()=>StoryActions});var l=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");function StoryActions({label:e,items:t,onSelect:a}){return(0,l.jsxs)("fieldset",{children:[(0,l.jsx)("legend",{children:e}),t.map((e,t)=>(0,l.jsx)("button",{type:"button",onClick:e=>a(t,e),children:e},t))]})}}}]);