"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["m7"],{"./src/shapes/StackedBar/StackedBar.stories.tsx"(e,t,a){a.r(t),a.d(t,{ComparingOrientations:()=>w,HorizontalBasic:()=>y,HorizontalWithNegativeValues:()=>m,InteractiveStackedBar:()=>k,LargeDataset:()=>B,MixedPositiveNegative:()=>b,MultipleStackedBars:()=>f,RealWorldExample:()=>D,StackedComparison:()=>A,VerticalBasic:()=>u,WithBorderRadius:()=>F,WithCustomColors:()=>v,WithCustomTotal:()=>S,WithGaps:()=>g,WithIndividualStyling:()=>p,WithNegativeValues:()=>x,WithTooltip:()=>C,__namedExportsOrder:()=>j,default:()=>h});var l=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),r=a("storybook/actions"),o=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),i=a("./src/components/Tooltip/index.ts"),s=a("./src/plots/RectPlot/index.ts");let d=["#3a86ff","#ff006e","#fb5607","#80b918","#8338ec","#ffbe0b"],cursorAnchor=(e,t)=>({getBoundingClientRect:()=>new DOMRect(e,t,0,0)});var StackedBar_StackedBar=function StackedBar({x:e,y:t,width:a,height:r,total:n,orientation:c="vertical",data:h,colorScale:u=d,gap:y=0,className:v,strokeColor:g="black",strokeWidth:x=1,fillColor:m="#3a86ff",borderRadius:p,fillOpacity:S,strokeOpacity:f,strokeDasharray:B,opacity:F,isTooltipActive:k,tooltipContent:C,tooltipStyle:w={},onClick:A,onContextMenu:b,onDoubleClick:D,onMouseDown:j,onMouseUp:z,onMouseEnter:W,onMouseLeave:T,onMouseMove:M,onMouseOver:E,onMouseOut:_,onFocus:R,onBlur:Q}){let[O,N]=(0,o.useState)(()=>cursorAnchor(0,0));if(0===h.length)return null;let P=n??h.reduce((e,t)=>e+Math.abs(t.value),0),V=Math.max(0,h.length-1)*y,H="horizontal"===c?Math.max(0,a-V):a,$="vertical"===c?Math.max(0,r-V):r,L="vertical"===c,G=L?$:H,I=0,U=0,q=[];for(let[e,t]of h.entries()){let l=t.value>=0,o=Math.abs(t.value),i=t.style?.fillColor??u[e%u.length]??m,s=P>0?o/P*G:0,d=0,n=0;L?n=l?r-s-I:U:d=l?I:a-s-U,l?I+=s+y:U+=s+y,q.push({left:d,top:n,width:L?a:s,height:L?s:r,style:{fillColor:i,strokeColor:t.style?.strokeColor??g,strokeWidth:t.style?.strokeWidth??x,borderRadius:t.style?.borderRadius??p,fillOpacity:t.style?.fillOpacity??S,strokeOpacity:t.style?.strokeOpacity??f,strokeDasharray:t.style?.strokeDasharray??B,opacity:t.style?.opacity??F,className:t.style?.className??v}})}return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("g",{transform:`translate(${e}, ${t})`,onClick:A,onContextMenu:b,onDoubleClick:D,onMouseDown:j,onMouseUp:z,onMouseEnter:W,onMouseLeave:T,onMouseMove:e=>{let{clientX:t,clientY:a}=e;N(cursorAnchor(t,a)),M?.(e)},onMouseOver:E,onMouseOut:_,onFocus:R,onBlur:Q,children:(0,l.jsx)(s.A,{width:a,height:r,data:q,padding:0})}),k&&null!=C&&!1!==C&&(0,l.jsx)(i.m,{anchor:O,active:k,tooltipStyle:w,children:C})]})};function Template(e){return(0,l.jsx)("svg",{width:600,height:400,children:(0,l.jsx)(StackedBar_StackedBar,{...e})})}var n=a("./src/stories/index.ts");let c=(0,r.action)("Stacked bar clicked");var h={title:"Shapes/StackedBar",component:StackedBar_StackedBar,parameters:{layout:"centered"},tags:["autodocs"]};let u={render:Template,args:{x:50,y:50,width:100,height:250,orientation:"vertical",data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}},{value:40,style:{}}]}},y={render:Template,args:{x:50,y:100,width:450,height:100,orientation:"horizontal",data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}},{value:40,style:{}}]}},v={render:Template,args:{x:50,y:50,width:100,height:250,orientation:"vertical",colorScale:["#FF6B6B","#4ECDC4","#45B7D1","#96CEB4","#FFEAA7"],data:[{value:25,style:{}},{value:40,style:{}},{value:15,style:{}},{value:35,style:{}},{value:30,style:{}}]}},g={render:Template,args:{x:50,y:50,width:100,height:250,orientation:"vertical",gap:5,data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}},{value:40,style:{}}]}},x={render:Template,args:{x:50,y:50,width:100,height:250,orientation:"vertical",data:[{value:30,style:{}},{value:-20,style:{}},{value:40,style:{}},{value:-15,style:{}},{value:25,style:{}}]}},m={render:Template,args:{x:50,y:150,width:450,height:100,orientation:"horizontal",data:[{value:30,style:{}},{value:-20,style:{}},{value:40,style:{}},{value:-15,style:{}},{value:25,style:{}}]}},p={render:Template,args:{x:50,y:50,width:100,height:250,orientation:"vertical",data:[{value:30,style:{fillColor:"#FF6B6B",strokeColor:"#D63031",strokeWidth:2,borderRadius:5}},{value:50,style:{fillColor:"#4ECDC4",fillOpacity:.7,borderRadius:[10,10,0,0]}},{value:20,style:{fillColor:"#45B7D1",strokeDasharray:"5,3"}},{value:40,style:{fillColor:"#96CEB4",opacity:.8}}]}},S={render:Template,args:{x:50,y:50,width:100,height:250,orientation:"vertical",total:200,data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}},{value:40,style:{}}]}},f={render:()=>(0,l.jsxs)("svg",{width:600,height:400,children:[(0,l.jsx)(StackedBar_StackedBar,{x:50,y:50,width:80,height:250,orientation:"vertical",data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}}],colorScale:["#FF6B6B","#4ECDC4","#45B7D1"]}),(0,l.jsx)(StackedBar_StackedBar,{x:150,y:50,width:80,height:250,orientation:"vertical",data:[{value:25,style:{}},{value:40,style:{}},{value:35,style:{}}],colorScale:["#96CEB4","#FFEAA7","#DDA0DD"]}),(0,l.jsx)(StackedBar_StackedBar,{x:250,y:50,width:80,height:250,orientation:"vertical",data:[{value:45,style:{}},{value:30,style:{}},{value:25,style:{}}],colorScale:["#98D8C8","#F7DC6F","#BB8FCE"]})]})},B={render:Template,args:{x:50,y:50,width:450,height:100,orientation:"horizontal",gap:2,data:Array.from({length:20},()=>({value:50*Math.random()+10,style:{}})),colorScale:["#FF6B6B","#4ECDC4","#45B7D1","#96CEB4","#FFEAA7","#DDA0DD","#98D8C8","#F7DC6F"]}},F={render:Template,args:{x:50,y:50,width:100,height:250,orientation:"vertical",borderRadius:8,gap:3,data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}},{value:40,style:{}}]}},k={render:e=>(0,l.jsxs)("div",{children:[(0,l.jsx)("svg",{width:600,height:400,role:"img","aria-label":`Stacked bar with values ${e.data.map(e=>e.value).join(", ")}`,children:(0,l.jsx)(StackedBar_StackedBar,{...e})}),(0,l.jsx)(n.r,{label:"Stacked bar action",items:[`Select stacked bar: ${e.data.map(e=>e.value).join(", ")}`],onSelect:c})]}),args:{x:50,y:50,width:100,height:250,orientation:"vertical",data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}},{value:40,style:{}}],onClick:c,onMouseEnter:e=>{e.currentTarget.style.filter="brightness(1.1)"},onMouseLeave:e=>{e.currentTarget.style.filter="none"}}},C={render:Template,args:{x:50,y:50,width:100,height:250,orientation:"vertical",data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}},{value:40,style:{}}],isTooltipActive:!0,tooltipContent:(0,l.jsxs)("div",{children:[(0,l.jsx)("strong",{children:"Stacked bar data"}),(0,l.jsx)("br",{}),"Total: 140",(0,l.jsx)("br",{}),"Items: 4"]})}},w={render:()=>(0,l.jsxs)("svg",{width:600,height:400,children:[(0,l.jsx)("text",{x:100,y:30,textAnchor:"middle",fontSize:"14",fontWeight:"bold",children:"Vertical"}),(0,l.jsx)(StackedBar_StackedBar,{x:50,y:50,width:100,height:150,orientation:"vertical",data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}},{value:40,style:{}}]}),(0,l.jsx)("text",{x:350,y:30,textAnchor:"middle",fontSize:"14",fontWeight:"bold",children:"Horizontal"}),(0,l.jsx)(StackedBar_StackedBar,{x:250,y:100,width:200,height:50,orientation:"horizontal",data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}},{value:40,style:{}}]})]})},A={render:()=>(0,l.jsxs)("svg",{width:600,height:400,children:[(0,l.jsx)("text",{x:100,y:30,textAnchor:"middle",fontSize:"14",fontWeight:"bold",children:"With Gaps"}),(0,l.jsx)(StackedBar_StackedBar,{x:50,y:50,width:100,height:250,orientation:"vertical",gap:4,data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}},{value:40,style:{}}]}),(0,l.jsx)("text",{x:350,y:30,textAnchor:"middle",fontSize:"14",fontWeight:"bold",children:"No Gaps"}),(0,l.jsx)(StackedBar_StackedBar,{x:300,y:50,width:100,height:250,orientation:"vertical",gap:0,data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}},{value:40,style:{}}]})]})},b={render:()=>(0,l.jsxs)("svg",{width:600,height:400,children:[(0,l.jsx)("text",{x:100,y:30,textAnchor:"middle",fontSize:"14",fontWeight:"bold",children:"Vertical Mixed"}),(0,l.jsx)(StackedBar_StackedBar,{x:50,y:50,width:100,height:250,orientation:"vertical",gap:2,data:[{value:40,style:{}},{value:30,style:{}},{value:-20,style:{}},{value:-15,style:{}},{value:25,style:{}}],colorScale:["#4CAF50","#8BC34A","#FF5722","#F44336","#2196F3"]}),(0,l.jsx)("text",{x:350,y:30,textAnchor:"middle",fontSize:"14",fontWeight:"bold",children:"Horizontal Mixed"}),(0,l.jsx)(StackedBar_StackedBar,{x:250,y:150,width:300,height:100,orientation:"horizontal",gap:2,data:[{value:40,style:{}},{value:30,style:{}},{value:-20,style:{}},{value:-15,style:{}},{value:25,style:{}}],colorScale:["#4CAF50","#8BC34A","#FF5722","#F44336","#2196F3"]})]})},D={render:()=>(0,l.jsxs)("svg",{width:600,height:400,children:[(0,l.jsx)("text",{x:300,y:25,textAnchor:"middle",fontSize:"16",fontWeight:"bold",children:"Quarterly Revenue Breakdown"}),(0,l.jsx)("text",{x:100,y:50,textAnchor:"middle",fontSize:"12",fontWeight:"bold",children:"Q1"}),(0,l.jsx)(StackedBar_StackedBar,{x:60,y:60,width:80,height:200,orientation:"vertical",gap:1,data:[{value:45,style:{}},{value:30,style:{}},{value:25,style:{}}],colorScale:["#4CAF50","#FF9800","#2196F3"]}),(0,l.jsx)("text",{x:200,y:50,textAnchor:"middle",fontSize:"12",fontWeight:"bold",children:"Q2"}),(0,l.jsx)(StackedBar_StackedBar,{x:160,y:60,width:80,height:200,orientation:"vertical",gap:1,data:[{value:50,style:{}},{value:35,style:{}},{value:30,style:{}}],colorScale:["#4CAF50","#FF9800","#2196F3"]}),(0,l.jsx)("text",{x:300,y:50,textAnchor:"middle",fontSize:"12",fontWeight:"bold",children:"Q3"}),(0,l.jsx)(StackedBar_StackedBar,{x:260,y:60,width:80,height:200,orientation:"vertical",gap:1,data:[{value:42,style:{}},{value:38,style:{}},{value:28,style:{}}],colorScale:["#4CAF50","#FF9800","#2196F3"]}),(0,l.jsx)("text",{x:400,y:50,textAnchor:"middle",fontSize:"12",fontWeight:"bold",children:"Q4"}),(0,l.jsx)(StackedBar_StackedBar,{x:360,y:60,width:80,height:200,orientation:"vertical",gap:1,data:[{value:55,style:{}},{value:32,style:{}},{value:35,style:{}}],colorScale:["#4CAF50","#FF9800","#2196F3"]}),(0,l.jsxs)("g",{transform:"translate(460, 80)",children:[(0,l.jsx)("rect",{x:0,y:0,width:12,height:12,fill:"#4CAF50"}),(0,l.jsx)("text",{x:18,y:10,fontSize:"10",children:"Sales"}),(0,l.jsx)("rect",{x:0,y:20,width:12,height:12,fill:"#FF9800"}),(0,l.jsx)("text",{x:18,y:30,fontSize:"10",children:"Marketing"}),(0,l.jsx)("rect",{x:0,y:40,width:12,height:12,fill:"#2196F3"}),(0,l.jsx)("text",{x:18,y:50,fontSize:"10",children:"R&D"})]})]})},j=["VerticalBasic","HorizontalBasic","WithCustomColors","WithGaps","WithNegativeValues","HorizontalWithNegativeValues","WithIndividualStyling","WithCustomTotal","MultipleStackedBars","LargeDataset","WithBorderRadius","InteractiveStackedBar","WithTooltip","ComparingOrientations","StackedComparison","MixedPositiveNegative","RealWorldExample"];u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
          borderRadius: 5,
        },
      },
      {
        value: 50,
        style: {
          fillColor: '#4ECDC4',
          fillOpacity: 0.7,
          borderRadius: [10, 10, 0, 0],
        },
      },
      {
        value: 20,
        style: {
          fillColor: '#45B7D1',
          strokeDasharray: '5,3',
        },
      },
      {
        value: 40,
        style: {
          fillColor: '#96CEB4',
          opacity: 0.8,
        },
      },
    ],
  },
}`,...p.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    x: 50,
    y: 50,
    width: 450,
    height: 100,
    orientation: 'horizontal',
    gap: 2,
    data: Array.from({ length: 20 }, () => ({
      value: Math.random() * 50 + 10,
      style: {},
    })),
    colorScale: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F'],
  },
}`,...B.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
}`,...F.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div>
      <svg
        width={600}
        height={400}
        role="img"
        aria-label={\`Stacked bar with values $\{args.data.map((item) => item.value).join(', ')}\`}
      >
        <StackedBar {...args} />
      </svg>
      <StoryActions
        label="Stacked bar action"
        items={[\`Select stacked bar: $\{args.data.map((item) => item.value).join(', ')}\`]}
        onSelect={selectStackedBar}
      />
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
      const target = e.currentTarget;
      target.style.filter = 'brightness(1.1)';
    },
    onMouseLeave: (e) => {
      const target = e.currentTarget;
      target.style.filter = 'none';
    },
  },
}`,...k.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width={600} height={400}>
      <text x={100} y={30} textAnchor="middle" fontSize="14" fontWeight="bold">
        Vertical
      </text>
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

      <text x={350} y={30} textAnchor="middle" fontSize="14" fontWeight="bold">
        Horizontal
      </text>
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
}`,...w.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width={600} height={400}>
      <text x={100} y={30} textAnchor="middle" fontSize="14" fontWeight="bold">
        With Gaps
      </text>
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

      <text x={350} y={30} textAnchor="middle" fontSize="14" fontWeight="bold">
        No Gaps
      </text>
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
}`,...A.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width={600} height={400}>
      <text x={100} y={30} textAnchor="middle" fontSize="14" fontWeight="bold">
        Vertical Mixed
      </text>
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

      <text x={350} y={30} textAnchor="middle" fontSize="14" fontWeight="bold">
        Horizontal Mixed
      </text>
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
}`,...b.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width={600} height={400}>
      <text x={300} y={25} textAnchor="middle" fontSize="16" fontWeight="bold">
        Quarterly Revenue Breakdown
      </text>

      {/* Q1 */}
      <text x={100} y={50} textAnchor="middle" fontSize="12" fontWeight="bold">
        Q1
      </text>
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
      <text x={200} y={50} textAnchor="middle" fontSize="12" fontWeight="bold">
        Q2
      </text>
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
      <text x={300} y={50} textAnchor="middle" fontSize="12" fontWeight="bold">
        Q3
      </text>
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
      <text x={400} y={50} textAnchor="middle" fontSize="12" fontWeight="bold">
        Q4
      </text>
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
        <text x={18} y={10} fontSize="10">
          Sales
        </text>
        <rect x={0} y={20} width={12} height={12} fill="#FF9800" />
        <text x={18} y={30} fontSize="10">
          Marketing
        </text>
        <rect x={0} y={40} width={12} height={12} fill="#2196F3" />
        <text x={18} y={50} fontSize="10">
          R&D
        </text>
      </g>
    </svg>
  ),
}`,...D.parameters?.docs?.source}}}},"./src/helpers/transformPoints/transformPoints.ts"(e,t,a){var l=a("./src/helpers/scales/scales.ts");function getCategoryCenters(e,{xScale:t,yScale:a}){let r=l.$(t)?l.w(t,e.x,"x"):null,o=l.$(a)?l.w(a,e.y,"y"):null;return void 0===r||void 0===o?void 0:{x:r,y:o}}function transformCoordinate(e,t,a){let{xScale:r,yScale:o,contentLeft:i,contentTop:s,invertYAxis:d,contentHeight:n}=a,c="x"===e?l.w(r,t,e):l.w(o,t,e);if(void 0!==c)return"x"===e?i+c:s+(!o&&d?n-c:c)}function transformPoint(e,t){let a=getCategoryCenters(e,t);if(!a)return;let l=null===a.x?transformCoordinate("x",e.x,t):t.contentLeft+a.x,r=null===a.y?transformCoordinate("y",e.y,t):t.contentTop+a.y;return void 0===l||void 0===r?void 0:{x:l,y:r}}function transformPoints(e,t){return e.map(e=>transformPoint(e,t))}function getSeriesDomains(e,t={x:!0,y:!0},a){let l=1/0,r=-1/0,o=1/0,i=-1/0;for(let s of e)for(let e of s){let s=!a||void 0!==getCategoryCenters(e,a);s&&t.x&&"number"==typeof e.x&&(l=Math.min(l,e.x),r=Math.max(r,e.x)),s&&t.y&&"number"==typeof e.y&&(o=Math.min(o,e.y),i=Math.max(i,e.y))}return{xDomain:1/0===l?[0,1]:[l,r],yDomain:1/0===o?[0,1]:[o,i]}}a.d(t,{},{_:transformPoints,b:getSeriesDomains,r:transformCoordinate,v:transformPoint})}}]);