"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["m"],{"./src/shapes/StackedBar/StackedBar.stories.tsx"(e,t,a){a.r(t),a.d(t,{ComparingOrientations:()=>w,HorizontalBasic:()=>y,HorizontalWithNegativeValues:()=>p,InteractiveStackedBar:()=>C,LargeDataset:()=>k,MixedPositiveNegative:()=>j,MultipleStackedBars:()=>f,RealWorldExample:()=>A,StackedComparison:()=>b,VerticalBasic:()=>u,WithBorderRadius:()=>B,WithCustomColors:()=>v,WithCustomTotal:()=>S,WithGaps:()=>x,WithIndividualStyling:()=>m,WithNegativeValues:()=>g,WithTooltip:()=>F,__namedExportsOrder:()=>D,default:()=>h});var l=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),r=a("storybook/actions"),o=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=a("./src/components/Tooltip/index.ts"),i=a("./src/plots/RectPlot/index.ts");let n=["#3a86ff","#ff006e","#fb5607","#80b918","#8338ec","#ffbe0b"],cursorAnchor=(e,t)=>({getBoundingClientRect:()=>new DOMRect(e,t,0,0)});var StackedBar_StackedBar=function StackedBar({x:e,y:t,width:a,height:r,total:d,orientation:c="vertical",data:h,colorScale:u=n,gap:y=0,className:v,strokeColor:x="black",strokeWidth:g=1,fillColor:p="#3a86ff",borderRadius:m,fillOpacity:S,strokeOpacity:f,strokeDasharray:k,opacity:B,isTooltipActive:C,tooltipContent:F,tooltipStyle:w={},onClick:b,onContextMenu:j,onDoubleClick:A,onMouseDown:D,onMouseUp:M,onMouseEnter:R,onMouseLeave:W,onMouseMove:z,onMouseOver:T,onMouseOut:$,onFocus:_,onBlur:E}){let[O,L]=(0,o.useState)(()=>cursorAnchor(0,0));if(0===h.length)return null;let N=d??h.reduce((e,t)=>e+Math.abs(t.value),0),Q=Math.max(0,h.length-1)*y,P="horizontal"===c?Math.max(0,a-Q):a,V="vertical"===c?Math.max(0,r-Q):r,H="vertical"===c,G=H?V:P,I=0,U=0,X=[];for(let[e,t]of h.entries()){let l=t.value>=0,o=Math.abs(t.value),s=t.style?.fillColor??u[e%u.length]??p,i=N>0?o/N*G:0,n=0,d=0;H?d=l?r-i-I:U:n=l?I:a-i-U,l?I+=i+y:U+=i+y,X.push({left:n,top:d,width:H?a:i,height:H?i:r,style:{fillColor:s,strokeColor:t.style?.strokeColor??x,strokeWidth:t.style?.strokeWidth??g,borderRadius:t.style?.borderRadius??m,fillOpacity:t.style?.fillOpacity??S,strokeOpacity:t.style?.strokeOpacity??f,strokeDasharray:t.style?.strokeDasharray??k,opacity:t.style?.opacity??B,className:t.style?.className??v}})}return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("g",{transform:`translate(${e}, ${t})`,onClick:b,onContextMenu:j,onDoubleClick:A,onMouseDown:D,onMouseUp:M,onMouseEnter:R,onMouseLeave:W,onMouseMove:e=>{let{clientX:t,clientY:a}=e;L(cursorAnchor(t,a)),z?.(e)},onMouseOver:T,onMouseOut:$,onFocus:_,onBlur:E,children:(0,l.jsx)(i.A,{width:a,height:r,data:X,padding:0})}),C&&null!=F&&!1!==F&&(0,l.jsx)(s.m,{anchor:O,active:C,tooltipStyle:w,children:F})]})};function Template(e){return(0,l.jsx)("svg",{width:600,height:400,children:(0,l.jsx)(StackedBar_StackedBar,{...e})})}var d=a("./src/stories/index.ts");let c=(0,r.action)("Stacked bar clicked");var h={title:"Shapes/StackedBar",component:StackedBar_StackedBar,parameters:{layout:"centered"},tags:["autodocs"]};let u={render:Template,args:{x:50,y:50,width:100,height:250,orientation:"vertical",data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}},{value:40,style:{}}]}},y={render:Template,args:{x:50,y:100,width:450,height:100,orientation:"horizontal",data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}},{value:40,style:{}}]}},v={render:Template,args:{x:50,y:50,width:100,height:250,orientation:"vertical",colorScale:["#FF6B6B","#4ECDC4","#45B7D1","#96CEB4","#FFEAA7"],data:[{value:25,style:{}},{value:40,style:{}},{value:15,style:{}},{value:35,style:{}},{value:30,style:{}}]}},x={render:Template,args:{x:50,y:50,width:100,height:250,orientation:"vertical",gap:5,data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}},{value:40,style:{}}]}},g={render:Template,args:{x:50,y:50,width:100,height:250,orientation:"vertical",data:[{value:30,style:{}},{value:-20,style:{}},{value:40,style:{}},{value:-15,style:{}},{value:25,style:{}}]}},p={render:Template,args:{x:50,y:150,width:450,height:100,orientation:"horizontal",data:[{value:30,style:{}},{value:-20,style:{}},{value:40,style:{}},{value:-15,style:{}},{value:25,style:{}}]}},m={render:Template,args:{x:50,y:50,width:100,height:250,orientation:"vertical",data:[{value:30,style:{fillColor:"#FF6B6B",strokeColor:"#D63031",strokeWidth:2,borderRadius:5}},{value:50,style:{fillColor:"#4ECDC4",fillOpacity:.7,borderRadius:[10,10,0,0]}},{value:20,style:{fillColor:"#45B7D1",strokeDasharray:"5,3"}},{value:40,style:{fillColor:"#96CEB4",opacity:.8}}]}},S={render:Template,args:{x:50,y:50,width:100,height:250,orientation:"vertical",total:200,data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}},{value:40,style:{}}]}},f={render:()=>(0,l.jsxs)("svg",{width:600,height:400,children:[(0,l.jsx)(StackedBar_StackedBar,{x:50,y:50,width:80,height:250,orientation:"vertical",data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}}],colorScale:["#FF6B6B","#4ECDC4","#45B7D1"]}),(0,l.jsx)(StackedBar_StackedBar,{x:150,y:50,width:80,height:250,orientation:"vertical",data:[{value:25,style:{}},{value:40,style:{}},{value:35,style:{}}],colorScale:["#96CEB4","#FFEAA7","#DDA0DD"]}),(0,l.jsx)(StackedBar_StackedBar,{x:250,y:50,width:80,height:250,orientation:"vertical",data:[{value:45,style:{}},{value:30,style:{}},{value:25,style:{}}],colorScale:["#98D8C8","#F7DC6F","#BB8FCE"]})]})},k={render:Template,args:{x:50,y:50,width:450,height:100,orientation:"horizontal",gap:2,data:Array.from({length:20},()=>({value:50*Math.random()+10,style:{}})),colorScale:["#FF6B6B","#4ECDC4","#45B7D1","#96CEB4","#FFEAA7","#DDA0DD","#98D8C8","#F7DC6F"]}},B={render:Template,args:{x:50,y:50,width:100,height:250,orientation:"vertical",borderRadius:8,gap:3,data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}},{value:40,style:{}}]}},C={render:e=>(0,l.jsxs)("div",{children:[(0,l.jsx)("svg",{width:600,height:400,role:"img","aria-label":`Stacked bar with values ${e.data.map(e=>e.value).join(", ")}`,children:(0,l.jsx)(StackedBar_StackedBar,{...e})}),(0,l.jsx)(d.r,{label:"Stacked bar action",items:[`Select stacked bar: ${e.data.map(e=>e.value).join(", ")}`],onSelect:c})]}),args:{x:50,y:50,width:100,height:250,orientation:"vertical",data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}},{value:40,style:{}}],onClick:c,onMouseEnter:e=>{e.currentTarget.style.filter="brightness(1.1)"},onMouseLeave:e=>{e.currentTarget.style.filter="none"}}},F={render:Template,args:{x:50,y:50,width:100,height:250,orientation:"vertical",data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}},{value:40,style:{}}],isTooltipActive:!0,tooltipContent:(0,l.jsxs)("div",{children:[(0,l.jsx)("strong",{children:"Stacked bar data"}),(0,l.jsx)("br",{}),"Total: 140",(0,l.jsx)("br",{}),"Items: 4"]})}},w={render:()=>(0,l.jsxs)("svg",{width:600,height:400,children:[(0,l.jsx)("text",{x:100,y:30,textAnchor:"middle",fontSize:"14",fontWeight:"bold",children:"Vertical"}),(0,l.jsx)(StackedBar_StackedBar,{x:50,y:50,width:100,height:150,orientation:"vertical",data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}},{value:40,style:{}}]}),(0,l.jsx)("text",{x:350,y:30,textAnchor:"middle",fontSize:"14",fontWeight:"bold",children:"Horizontal"}),(0,l.jsx)(StackedBar_StackedBar,{x:250,y:100,width:200,height:50,orientation:"horizontal",data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}},{value:40,style:{}}]})]})},b={render:()=>(0,l.jsxs)("svg",{width:600,height:400,children:[(0,l.jsx)("text",{x:100,y:30,textAnchor:"middle",fontSize:"14",fontWeight:"bold",children:"With Gaps"}),(0,l.jsx)(StackedBar_StackedBar,{x:50,y:50,width:100,height:250,orientation:"vertical",gap:4,data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}},{value:40,style:{}}]}),(0,l.jsx)("text",{x:350,y:30,textAnchor:"middle",fontSize:"14",fontWeight:"bold",children:"No Gaps"}),(0,l.jsx)(StackedBar_StackedBar,{x:300,y:50,width:100,height:250,orientation:"vertical",gap:0,data:[{value:30,style:{}},{value:50,style:{}},{value:20,style:{}},{value:40,style:{}}]})]})},j={render:()=>(0,l.jsxs)("svg",{width:600,height:400,children:[(0,l.jsx)("text",{x:100,y:30,textAnchor:"middle",fontSize:"14",fontWeight:"bold",children:"Vertical Mixed"}),(0,l.jsx)(StackedBar_StackedBar,{x:50,y:50,width:100,height:250,orientation:"vertical",gap:2,data:[{value:40,style:{}},{value:30,style:{}},{value:-20,style:{}},{value:-15,style:{}},{value:25,style:{}}],colorScale:["#4CAF50","#8BC34A","#FF5722","#F44336","#2196F3"]}),(0,l.jsx)("text",{x:350,y:30,textAnchor:"middle",fontSize:"14",fontWeight:"bold",children:"Horizontal Mixed"}),(0,l.jsx)(StackedBar_StackedBar,{x:250,y:150,width:300,height:100,orientation:"horizontal",gap:2,data:[{value:40,style:{}},{value:30,style:{}},{value:-20,style:{}},{value:-15,style:{}},{value:25,style:{}}],colorScale:["#4CAF50","#8BC34A","#FF5722","#F44336","#2196F3"]})]})},A={render:()=>(0,l.jsxs)("svg",{width:600,height:400,children:[(0,l.jsx)("text",{x:300,y:25,textAnchor:"middle",fontSize:"16",fontWeight:"bold",children:"Quarterly Revenue Breakdown"}),(0,l.jsx)("text",{x:100,y:50,textAnchor:"middle",fontSize:"12",fontWeight:"bold",children:"Q1"}),(0,l.jsx)(StackedBar_StackedBar,{x:60,y:60,width:80,height:200,orientation:"vertical",gap:1,data:[{value:45,style:{}},{value:30,style:{}},{value:25,style:{}}],colorScale:["#4CAF50","#FF9800","#2196F3"]}),(0,l.jsx)("text",{x:200,y:50,textAnchor:"middle",fontSize:"12",fontWeight:"bold",children:"Q2"}),(0,l.jsx)(StackedBar_StackedBar,{x:160,y:60,width:80,height:200,orientation:"vertical",gap:1,data:[{value:50,style:{}},{value:35,style:{}},{value:30,style:{}}],colorScale:["#4CAF50","#FF9800","#2196F3"]}),(0,l.jsx)("text",{x:300,y:50,textAnchor:"middle",fontSize:"12",fontWeight:"bold",children:"Q3"}),(0,l.jsx)(StackedBar_StackedBar,{x:260,y:60,width:80,height:200,orientation:"vertical",gap:1,data:[{value:42,style:{}},{value:38,style:{}},{value:28,style:{}}],colorScale:["#4CAF50","#FF9800","#2196F3"]}),(0,l.jsx)("text",{x:400,y:50,textAnchor:"middle",fontSize:"12",fontWeight:"bold",children:"Q4"}),(0,l.jsx)(StackedBar_StackedBar,{x:360,y:60,width:80,height:200,orientation:"vertical",gap:1,data:[{value:55,style:{}},{value:32,style:{}},{value:35,style:{}}],colorScale:["#4CAF50","#FF9800","#2196F3"]}),(0,l.jsxs)("g",{transform:"translate(460, 80)",children:[(0,l.jsx)("rect",{x:0,y:0,width:12,height:12,fill:"#4CAF50"}),(0,l.jsx)("text",{x:18,y:10,fontSize:"10",children:"Sales"}),(0,l.jsx)("rect",{x:0,y:20,width:12,height:12,fill:"#FF9800"}),(0,l.jsx)("text",{x:18,y:30,fontSize:"10",children:"Marketing"}),(0,l.jsx)("rect",{x:0,y:40,width:12,height:12,fill:"#2196F3"}),(0,l.jsx)("text",{x:18,y:50,fontSize:"10",children:"R&D"})]})]})},D=["VerticalBasic","HorizontalBasic","WithCustomColors","WithGaps","WithNegativeValues","HorizontalWithNegativeValues","WithIndividualStyling","WithCustomTotal","MultipleStackedBars","LargeDataset","WithBorderRadius","InteractiveStackedBar","WithTooltip","ComparingOrientations","StackedComparison","MixedPositiveNegative","RealWorldExample"];u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
}`,...F.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source}}}},"./src/helpers/getRectLabel/getRectLabel.ts"(e,t,a){function getRectLabel(e,{left:t=0,top:a=0}){let{datum:l,index:r,width:o,height:s}=e;return{datum:l,index:r,labelProps:{x:t+e.left,y:a+e.top,width:o,height:s,anchor:"center"}}}a.d(t,{},{j:getRectLabel})},"./src/plots/RectPlot/index.ts"(e,t,a){a.d(t,{A:()=>RectPlot_RectPlot,B:()=>useRectLabels});var l=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),r=a("./src/shapes/Rect/index.ts"),o=a("./src/types/events/events.ts"),s=a("./src/frames/CartesianPlot/index.ts");let calculateRectDomains=e=>{if(0===e.length)return{xDomain:[0,1],yDomain:[0,1]};let t=1/0,a=-1/0,l=1/0,r=-1/0;for(let o of e)t=Math.min(t,o.left),a=Math.max(a,o.left+o.width),l=Math.min(l,o.top),r=Math.max(r,o.top+o.height);return{xDomain:[t,a],yDomain:[l,r]}};function getRectBounds(e,t){let{contentTop:a,contentLeft:l,xScale:r,yScale:o,invertYAxis:s,contentHeight:i}=t,{top:n,left:d,width:c,height:h}=e;if(r&&(d=r(e.left),c>0)){let t=r(e.left+c);c=Math.abs(t-d),d=Math.min(d,t)}if(o){let t=o(e.top),a=o(e.top+h);n=Math.min(t,a),h=Math.abs(a-t)}else s&&(n=i-(e.top+h));return{left:l+d,top:a+n,width:c,height:h}}function useRectLayout(e){let t=s.j({...e,calculateDomains:calculateRectDomains});return e.data.map((e,a)=>({datum:e,index:a,...getRectBounds(e,t)}))}let i={strokeColor:"black",strokeWidth:1,fillColor:"red"};var RectPlot_RectPlot=function RectPlot(e){let{config:t}=e,a=useRectLayout(e);return(0,l.jsx)(s.A,{...e,children:a.map(({datum:e,index:a,left:s,top:n,width:d,height:c})=>(0,l.jsx)(r.A,{x:s,y:n,width:d,height:c,fillColor:e.style?.fillColor??t?.fillColor??i.fillColor,strokeColor:e.style?.strokeColor??t?.strokeColor??i.strokeColor,strokeWidth:e.style?.strokeWidth??t?.strokeWidth??i.strokeWidth,strokeDasharray:e.style?.strokeDasharray??t?.strokeDasharray,borderRadius:e.style?.borderRadius??t?.borderRadius??i.borderRadius,opacity:e.style?.opacity??t?.opacity,fillOpacity:e.style?.fillOpacity??t?.fillOpacity,strokeOpacity:e.style?.strokeOpacity??t?.strokeOpacity,className:e.style?.className??t?.className,...o.h(t,a)},`rect-${a}`))})},n=a("./src/helpers/getRectLabel/getRectLabel.ts");function useRectLabels(e){return useRectLayout(e).filter(({width:e,height:t})=>e>0&&t>0).map(t=>n.j(t,e))}},"./src/shapes/Rect/index.ts"(e,t,a){a.d(t,{A:()=>Rect_Rect});var l=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),r=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),o=a("./src/helpers/propertyUtils/propertyUtils.ts"),s=a("./src/components/SvgShape/index.ts"),i=a("./src/components/Tooltip/index.ts"),Rect_Rect=function Rect({id:e,x:t=0,y:a=0,width:n=0,height:d=0,borderRadius:c=0,fillColor:h,fillOpacity:u,strokeColor:y="black",strokeWidth:v=0,strokeOpacity:x,strokeDasharray:g,opacity:p,className:m,tooltipContent:S,isTooltipActive:f,tooltipStyle:k={},onClick:B,onContextMenu:C,onDoubleClick:F,onMouseDown:w,onMouseUp:b,onMouseEnter:j,onMouseLeave:A,onMouseMove:D,onMouseOver:M,onMouseOut:R,onFocus:W,onBlur:z}){let[T,$]=(0,r.useState)(null),_=v;2*v>Math.min(n,d)&&(_=Math.min(n,d)/2);let E={left:t+_/2,top:a+_/2,width:n-_,height:d-_},{borderRadiusTopLeft:O,borderRadiusTopRight:L,borderRadiusBottomLeft:N,borderRadiusBottomRight:Q}=o.S(c);return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(s.A,{id:e,ref:$,className:m,d:(({left:e,top:t,width:a,height:l,borderRadiusTopLeft:r,borderRadiusTopRight:o,borderRadiusBottomLeft:s,borderRadiusBottomRight:i})=>{let n=Math.min(.5*a,.5*l),d=Math.min(o,n),c=Math.min(i,n),h=Math.min(s,n),u=Math.min(r,n),y=Math.max(a-d-u,0),v=Math.max(a-h-c,0),x=Math.max(l-u-h,0),g=Math.max(l-d-c,0),p=`M ${e+u} ${t} h ${y} `,m=d?`a${d} ${d} 0 0 1 ${d} ${d} `:"",S=`v ${g} `,f=c?`a${c} ${c} 0 0 1 -${c} ${c} `:"",k=`h -${v} `,B=h?`a${h} ${h} 0 0 1 -${h} -${h} `:"",C=`v -${x} `,F=u?`a${u} ${u} 0 0 1 ${u} -${u} `:"";return`${p}${m}${S}${f}${k}${B}${C}${F} Z`})({...E,borderRadiusTopLeft:O,borderRadiusTopRight:L,borderRadiusBottomLeft:N,borderRadiusBottomRight:Q}),fill:h,fillOpacity:u,stroke:y,strokeWidth:_,strokeOpacity:x,strokeDasharray:g?.toString(),opacity:p,onClick:B,onContextMenu:C,onDoubleClick:F,onMouseDown:w,onMouseUp:b,onMouseEnter:j,onMouseLeave:A,onMouseMove:D,onMouseOver:M,onMouseOut:R,onFocus:W,onBlur:z}),null!=S&&!1!==S&&(0,l.jsx)(i.m,{active:f,anchor:T,tooltipStyle:k,children:S})]})}},"./src/stories/index.ts"(e,t,a){a.d(t,{r:()=>StoryActions,E:()=>o});var l=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");function StoryActions({label:e,items:t,onSelect:a}){return(0,l.jsxs)("fieldset",{children:[(0,l.jsx)("legend",{children:e}),t.map((e,t)=>(0,l.jsx)("button",{type:"button",onClick:e=>a(t,e),children:e},t))]})}let r={control:"radio",options:["none","circle","arrow"]},o={curveType:{control:"select",options:["linear","basis","monotoneX","cardinal","catmullRom","natural","step"]},startCap:{...r,name:"Section cap"},endCap:{...r,name:"Label cap"},capSize:{control:{type:"range",min:0,max:12,step:1}}}}}]);