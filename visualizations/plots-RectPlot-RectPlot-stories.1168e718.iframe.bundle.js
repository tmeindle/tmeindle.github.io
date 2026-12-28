"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["7o"],{"./src/plots/RectPlot/RectPlot.stories.tsx"(e,t,o){o.r(t),o.d(t,{AdvancedHeatmap:()=>v,AllEventHandlers:()=>j,BasicRectangles:()=>g,ComparisonWithAndWithoutInversion:()=>k,ConfigVsIndividualStyling:()=>$,CustomStyling:()=>O,GridOfRectangles:()=>p,Heatmap:()=>x,HorizontalBarChart:()=>u,InteractiveRectangles:()=>P,LogarithmicScale:()=>R,PowerScale:()=>T,RadialScale:()=>_,TimeScale:()=>A,TimeSeriesHeatmap:()=>S,VerticalBarChart:()=>y,VerticalBarChartWithInvertedYAxis:()=>w,VerticalBarChartWithNoDomainInScales:()=>C,WithBorderRadius:()=>m,WithInvertedYAxisNoScale:()=>b,WithLabelLayer:()=>E,WithOpacity:()=>L,WithPadding:()=>W,WithScaleOverrides:()=>M,__namedExportsOrder:()=>N,default:()=>c});var r=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),l=o("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs"),a=o("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),i=o("storybook/actions"),s=o("./src/plots/RectPlot/index.ts");o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js");var d=o("./src/stories/index.ts");function Template(e){let{data:t,width:o,height:l,config:a}=e;return(0,r.jsxs)("div",{children:[(0,r.jsx)("svg",{role:"img","aria-label":`Bounds diagram with ${t.length} rectangles`,width:(o??500)+20,height:(l??300)+20,children:(0,r.jsx)(s.A,{...e})}),a?.onClick&&(0,r.jsx)(d.r,{label:"Select a rectangle",items:t.map((e,t)=>`Rectangle ${t+1}: x ${e.left}, y ${e.top}, width ${e.width}, height ${e.height}`),onSelect:(e,t)=>a?.onClick?.({index:e,event:t})}),a?.onContextMenu&&(0,r.jsx)(d.r,{label:"Rectangle context actions",items:["Open rectangle context menu"],onSelect:(e,t)=>a?.onContextMenu?.({index:0,event:t})}),a?.onDoubleClick&&(0,r.jsx)(d.r,{label:"Rectangle double click action",items:["Run rectangle double click action"],onSelect:(e,t)=>a?.onDoubleClick?.({index:0,event:t})})]})}var h=o("./src/shapes/Label/index.ts");function LabeledRectPlot(e){let{data:t,width:o,height:l}=e,a=s.B(e);return(0,r.jsxs)("figure",{children:[(0,r.jsxs)("svg",{width:o,height:l,role:"img","aria-label":"Room areas",children:[(0,r.jsx)(s.A,{...e}),(0,r.jsx)("g",{pointerEvents:"none","aria-hidden":"true",children:a.map(({index:e,labelProps:t})=>(0,r.jsx)(h.A,{...t,text:`Room ${e+1}`,fillColor:"#fff",fontSize:13,ellipsis:!0},e))})]}),(0,r.jsxs)("figcaption",{children:["Room areas — ",t.map((e,t)=>`Room ${t+1} (${e.width*e.height} m\xb2)`).join(", ")]})]})}var n={interactive:"interactive-JlQRl20tPw",dropShadow:"dropShadow-tlOolkgVas",dashed:"dashed-H8Z7ayYTnl",radial:"radial-Wzv4oxjjd2",radial0:"radial0-Q5sA9F3QNE",radial1:"radial1-_Sz9phM5F4",radial2:"radial2-phyHQvcYUo",radial3:"radial3-oI31AHwbRX",radial4:"radial4-v5MOL808Nr",radial5:"radial5-EpBLvLyZLR",radial6:"radial6-U0AGN7axQM",radial7:"radial7-XdMzmSzySk",radial8:"radial8-mBzxR9XUtT",radial9:"radial9-eydLj_Xx_z",radial10:"radial10-cCkA39zFvA",radial11:"radial11-sWaA_9pXbe"};let f=(0,i.action)("Rectangle context menu opened");var c={title:"Plots/RectPlot",component:s.A,parameters:{layout:"centered"},tags:["autodocs"]};let g={render:Template,args:{width:500,height:300,padding:20,data:[{top:20,left:40,width:80,height:60,style:{fillColor:"#3a86ff",strokeColor:"#0d47a1",strokeWidth:2,borderRadius:8}},{top:100,left:150,width:120,height:80,style:{fillColor:"#ff006e",strokeColor:"#d00000",strokeWidth:2,borderRadius:[15,5,10,0]}},{top:200,left:300,width:100,height:70,style:{fillColor:"#80b918",strokeColor:"#55a630",strokeWidth:2,opacity:.8}}]}},p={render:Template,args:{width:500,height:300,padding:20,data:Array.from({length:20},(e,t)=>({top:60*Math.floor(t/5)+10,left:t%5*100+10,width:80,height:40,style:{fillColor:`hsl(${20*t%360}, 70%, 60%)`,strokeColor:"white",strokeWidth:2,borderRadius:5}}))}},m={render:Template,args:{width:500,height:300,padding:20,data:[{top:20,left:40,width:120,height:80,style:{fillColor:"#3a86ff",strokeColor:"#0d47a1",strokeWidth:2,borderRadius:20}},{top:120,left:40,width:120,height:80,style:{fillColor:"#ff006e",strokeColor:"#d00000",strokeWidth:2,borderRadius:[20,10,5,0]}},{top:220,left:40,width:120,height:60,style:{fillColor:"#80b918",strokeColor:"#55a630",strokeWidth:2,borderRadius:[0,30,0,30]}},{top:20,left:200,width:120,height:80,style:{fillColor:"#8338ec",strokeColor:"#3a0ca3",strokeWidth:2,borderRadius:[40,40,0,0]}},{top:120,left:200,width:120,height:80,style:{fillColor:"#fb5607",strokeColor:"#d00000",strokeWidth:2,borderRadius:[0,0,40,40]}},{top:220,left:200,width:120,height:60,style:{fillColor:"#ffbe0b",strokeColor:"#e85d04",strokeWidth:2,borderRadius:[0,40,40,0]}}]}},y={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{left:0,top:0,width:.7,height:120,style:{fillColor:"#3a86ff"}},{left:1,top:0,width:.7,height:85,style:{fillColor:"#ff006e"}},{left:2,top:0,width:.7,height:150,style:{fillColor:"#fb5607"}},{left:3,top:0,width:.7,height:65,style:{fillColor:"#80b918"}},{left:4,top:0,width:.7,height:110,style:{fillColor:"#8338ec"}},{left:5,top:0,width:.7,height:95,style:{fillColor:"#ffbe0b"}}],xScale:l.m().domain([0,6]),yScale:l.m().domain([0,200]),config:{strokeColor:"#333",strokeWidth:1}}},w={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{left:0,top:0,width:.7,height:120,style:{fillColor:"#3a86ff"}},{left:1,top:0,width:.7,height:85,style:{fillColor:"#ff006e"}},{left:2,top:0,width:.7,height:150,style:{fillColor:"#fb5607"}},{left:3,top:0,width:.7,height:65,style:{fillColor:"#80b918"}},{left:4,top:0,width:.7,height:110,style:{fillColor:"#8338ec"}},{left:5,top:0,width:.7,height:95,style:{fillColor:"#ffbe0b"}}],xScale:l.m().domain([0,6]),yScale:l.m().domain([0,200]),invertYAxis:!0,config:{strokeColor:"#333",strokeWidth:1}}},C={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{left:0,top:0,width:.7,height:120,style:{fillColor:"#3a86ff"}},{left:1,top:0,width:.7,height:85,style:{fillColor:"#ff006e"}},{left:2,top:0,width:.7,height:150,style:{fillColor:"#fb5607"}},{left:3,top:0,width:.7,height:65,style:{fillColor:"#80b918"}},{left:4,top:0,width:.7,height:110,style:{fillColor:"#8338ec"}},{left:5,top:0,width:.7,height:95,style:{fillColor:"#ffbe0b"}}],xScale:l.m(),yScale:l.m(),config:{strokeColor:"#333",strokeWidth:1}}},u={render:Template,args:{width:500,height:300,padding:[20,20,20,100],data:[{left:0,top:0,width:120,height:.8,style:{fillColor:"#3a86ff"}},{left:0,top:1,width:85,height:.8,style:{fillColor:"#ff006e"}},{left:0,top:2,width:150,height:.8,style:{fillColor:"#fb5607"}},{left:0,top:3,width:65,height:.8,style:{fillColor:"#80b918"}},{left:0,top:4,width:110,height:.8,style:{fillColor:"#8338ec"}}],xScale:l.m().domain([0,200]),yScale:l.m().domain([0,5]),config:{strokeColor:"#333",strokeWidth:1}}},k={render:e=>(0,r.jsxs)("div",{children:[(0,r.jsx)("h3",{children:"Normal scaled Y (increases bottom to top)"}),(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(s.A,{...e,invertYAxis:!1})}),(0,r.jsx)("h3",{children:"Inverted scaled Y (increases top to bottom)"}),(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(s.A,{...e,invertYAxis:!0})})]}),args:{width:500,height:300,padding:[30,20,20,40],data:[{left:0,top:0,width:.7,height:120,style:{fillColor:"#3a86ff"}},{left:1,top:0,width:.7,height:85,style:{fillColor:"#ff006e"}},{left:2,top:0,width:.7,height:150,style:{fillColor:"#fb5607"}},{left:3,top:0,width:.7,height:65,style:{fillColor:"#80b918"}},{left:4,top:0,width:.7,height:110,style:{fillColor:"#8338ec"}},{left:5,top:0,width:.7,height:95,style:{fillColor:"#ffbe0b"}}],xScale:l.m().domain([0,6]),yScale:l.m().domain([0,200]),config:{strokeColor:"#333",strokeWidth:1}}},b={render:Template,args:{width:500,height:300,padding:20,data:[{top:20,left:40,width:80,height:60,style:{fillColor:"#3a86ff"}},{top:100,left:150,width:120,height:80,style:{fillColor:"#ff006e"}},{top:200,left:300,width:100,height:70,style:{fillColor:"#80b918"}}],invertYAxis:!0}},x={render:Template,args:{width:500,height:300,padding:20,data:Array.from({length:35},(e,t)=>{let o=Math.random();return{top:Math.floor(t/7),left:t%7,width:.9,height:.9,style:{fillColor:`rgba(62, 142, 222, ${o.toFixed(2)})`,strokeColor:"white",strokeWidth:1}}}),xScale:l.m().domain([0,7]),yScale:l.m().domain([0,5])}},v={render:Template,args:{width:500,height:300,padding:20,data:Array.from({length:35},(e,t)=>{let o=Math.max(0,Math.min(240-240*Math.random(),240));return{top:Math.floor(t/7),left:t%7,width:.9,height:.9,style:{fillColor:`hsl(${o}, 100%, 50%)`,strokeColor:"white",strokeWidth:1}}}),xScale:l.m().domain([0,7]),yScale:l.m().domain([0,5])}},S={render:Template,args:{width:500,height:300,padding:[40,20,20,60],data:Array.from({length:84},(e,t)=>{let o=Math.floor(t/12),r=.1+.8*Math.random();return{top:t%12,left:o,width:.9,height:.9,style:{fillColor:`rgba(62, 142, 222, ${r.toFixed(2)})`,strokeColor:"white",strokeWidth:.5}}}),xScale:l.m().domain([0,7]),yScale:l.m().domain([0,12])}},W={render:Template,args:{width:500,height:300,padding:[40,30,20,50],data:[{top:20,left:20,width:140,height:100,style:{fillColor:"#3a86ff",strokeColor:"#0d47a1",strokeWidth:2}},{top:140,left:200,width:140,height:100,style:{fillColor:"#ff006e",strokeColor:"#d00000",strokeWidth:2}}]}},M={render:Template,args:{width:500,height:300,padding:20,data:[{left:10,top:10,width:40,height:40,style:{fillColor:"#3a86ff"}},{left:60,top:60,width:40,height:40,style:{fillColor:"#ff006e"}},{left:110,top:110,width:40,height:40,style:{fillColor:"#fb5607"}},{left:160,top:160,width:40,height:40,style:{fillColor:"#80b918"}}],xScale:l.m().domain([0,200]),yScale:l.m().domain([0,200]),xMin:0,xMax:250,yMin:0,yMax:250}},R={render:Template,args:{width:500,height:300,padding:20,data:[{left:1,top:1,width:9,height:9,style:{fillColor:"#3a86ff"}},{left:10,top:10,width:90,height:90,style:{fillColor:"#ff006e"}},{left:100,top:100,width:900,height:900,style:{fillColor:"#fb5607"}}],xScale:l.Z().domain([1,1e3]),yScale:l.Z().domain([1,1e3]),config:{strokeColor:"#333",strokeWidth:1}}},T={render:Template,args:{width:500,height:300,padding:20,data:Array.from({length:10},(e,t)=>({left:t,top:0,width:.7,height:t**2*2,style:{fillColor:`hsl(${36*t%360}, 70%, 60%)`}})),xScale:l.m().domain([0,10]),yScale:l.R().exponent(2),config:{strokeColor:"#333",strokeWidth:1}}},A={render:Template,args:{width:500,height:300,padding:[20,20,20,60],data:Array.from({length:12},(e,t)=>({left:new Date(2023,t,1).getTime(),top:0,width:24192e5,height:50+150*Math.random(),style:{fillColor:`hsl(${30*t%360}, 70%, 60%)`,strokeColor:"#333",strokeWidth:1}})),xScale:l.w().domain([new Date(2023,0,1),new Date(2023,11,31)]),yScale:l.m().domain([0,250])}},L={render:Template,args:{width:500,height:300,padding:20,data:[{top:50,left:50,width:150,height:100,style:{fillColor:"#3a86ff",strokeColor:"#0d47a1",strokeWidth:2,opacity:.8}},{top:100,left:100,width:150,height:100,style:{fillColor:"#ff006e",strokeColor:"#d00000",strokeWidth:2,fillOpacity:.5,strokeOpacity:1}},{top:150,left:150,width:150,height:100,style:{fillColor:"#fb5607",strokeColor:"#d00000",strokeWidth:2,fillOpacity:.3,strokeOpacity:.7}}]}},P={render:Template,args:{width:500,height:300,padding:20,data:Array.from({length:9},(e,t)=>({top:90*Math.floor(t/3)+15,left:t%3*160+15,width:130,height:60,style:{fillColor:["#3a86ff","#ff006e","#fb5607","#80b918","#8338ec","#ffbe0b","#3a0ca3","#f72585","#4cc9f0"][t],strokeColor:"#333",strokeWidth:2,borderRadius:8,className:n.interactive}})),config:{onMouseEnter:({event:e})=>{let t=e.target;t.style.transform="scale(1.05)",t.style.filter="brightness(1.1)"},onMouseLeave:({event:e})=>{let t=e.target;t.style.transform="scale(1)",t.style.filter="none"},onClick:(0,i.action)("Rectangle clicked")}}},j={render:Template,args:{width:500,height:300,padding:20,data:[{top:40,left:40,width:180,height:100,style:{fillColor:"#3a86ff",strokeColor:"#0d47a1",strokeWidth:2,borderRadius:8}},{top:160,left:280,width:180,height:100,style:{fillColor:"#ff006e",strokeColor:"#d00000",strokeWidth:2,borderRadius:8}}],config:{onClick:(0,i.action)("Rectangle clicked"),onContextMenu:e=>{e.event.preventDefault(),f(e)},onDoubleClick:(0,i.action)("Rectangle double-clicked"),onMouseDown:({event:e})=>{e.target.style.transform="scale(0.95)"},onMouseUp:({event:e})=>{e.target.style.transform="scale(1)"},onMouseEnter:({event:e})=>{e.target.style.filter="brightness(1.2)"},onMouseLeave:({event:e})=>{let t=e.target;t.style.filter="none",t.style.transform="scale(1)"},onMouseMove:({event:e})=>{e.target.style.cursor="pointer"},onFocus:({event:e})=>{e.target.style.strokeWidth="4"},onBlur:({event:e})=>{e.target.style.strokeWidth=""}}}},O={render:Template,args:{width:500,height:300,padding:20,data:[{top:40,left:40,width:180,height:100,style:{fillColor:"#3a86ff",strokeColor:"#0d47a1",strokeWidth:3,borderRadius:15,className:n.dropShadow}},{top:160,left:280,width:180,height:100,style:{fillColor:"#ff006e",strokeColor:"#d00000",strokeWidth:3,borderRadius:15,className:n.dropShadow,strokeDasharray:"5 2"}}]}},$={render:Template,args:{width:500,height:300,padding:20,data:[{top:40,left:40,width:120,height:80},{top:40,left:200,width:120,height:80,style:{fillColor:"#ff006e",borderRadius:15}},{top:140,left:40,width:120,height:80,style:{fillColor:"#80b918",strokeColor:"#55a630",strokeWidth:3,borderRadius:[20,5,5,20],opacity:.8}},{top:140,left:200,width:120,height:80,style:{fillColor:"#8338ec",strokeColor:"#3a0ca3",strokeWidth:2,fillOpacity:.5,strokeOpacity:1}}],config:{fillColor:"#3a86ff",strokeColor:"#0d47a1",strokeWidth:2,borderRadius:5}}},_={render:e=>(0,r.jsx)("svg",{width:e.width,height:e.height,role:"img","aria-label":"Twelve colored bars arranged radially, with varying lengths",children:(0,r.jsx)(s.A,{...e,data:e.data.map((t,o)=>({...t,style:{...t.style,className:a.A(t.style?.className??e.config?.className,n.radial,n[`radial${o%12}`])}}))})}),args:{width:500,height:500,padding:50,data:Array.from({length:12},(e,t)=>{let o=30*t*(Math.PI/180),r=30+70*Math.random();return{left:200+150*Math.cos(o)-15,top:200+150*Math.sin(o)-r/2,width:30,height:r,style:{fillColor:`hsl(${30*t%360}, 70%, 60%)`,strokeColor:"#333",strokeWidth:1}}}),config:{onMouseEnter:({event:e})=>{e.target.style.filter="brightness(1.2)"},onMouseLeave:({event:e})=>{e.target.style.filter="none"}}}},E={render:LabeledRectPlot,args:{width:440,height:240,padding:[12,14,10,22],xMin:0,yMin:0,xMax:7,yMax:5,data:[{left:0,top:0,width:4,height:2},{left:4.2,top:0,width:2.8,height:5},{left:0,top:2.2,width:4,height:2.8}],config:{strokeWidth:0,fillColor:"#176579"}}},N=["BasicRectangles","GridOfRectangles","WithBorderRadius","VerticalBarChart","VerticalBarChartWithInvertedYAxis","VerticalBarChartWithNoDomainInScales","HorizontalBarChart","ComparisonWithAndWithoutInversion","WithInvertedYAxisNoScale","Heatmap","AdvancedHeatmap","TimeSeriesHeatmap","WithPadding","WithScaleOverrides","LogarithmicScale","PowerScale","TimeScale","WithOpacity","InteractiveRectangles","AllEventHandlers","CustomStyling","ConfigVsIndividualStyling","RadialScale","WithLabelLayer"];g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: [
      {
        top: 20,
        left: 40,
        width: 80,
        height: 60,
        style: {
          fillColor: '#3a86ff',
          strokeColor: '#0d47a1',
          strokeWidth: 2,
          borderRadius: 8,
        },
      },
      {
        top: 100,
        left: 150,
        width: 120,
        height: 80,
        style: {
          fillColor: '#ff006e',
          strokeColor: '#d00000',
          strokeWidth: 2,
          borderRadius: [15, 5, 10, 0], // top-left, top-right, bottom-right, bottom-left
        },
      },
      {
        top: 200,
        left: 300,
        width: 100,
        height: 70,
        style: {
          fillColor: '#80b918',
          strokeColor: '#55a630',
          strokeWidth: 2,
          opacity: 0.8,
        },
      },
    ],
  },
}`,...g.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: Array.from({ length: 20 }, (_, i) => {
      const row = Math.floor(i / 5);
      const col = i % 5;
      return {
        top: row * 60 + 10,
        left: col * 100 + 10,
        width: 80,
        height: 40,
        style: {
          fillColor: \`hsl($\{(i * 20) % 360}, 70%, 60%)\`,
          strokeColor: 'white',
          strokeWidth: 2,
          borderRadius: 5,
        },
      };
    }),
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: [
      {
        top: 20,
        left: 40,
        width: 120,
        height: 80,
        style: {
          fillColor: '#3a86ff',
          strokeColor: '#0d47a1',
          strokeWidth: 2,
          borderRadius: 20, // Same radius for all corners
        },
      },
      {
        top: 120,
        left: 40,
        width: 120,
        height: 80,
        style: {
          fillColor: '#ff006e',
          strokeColor: '#d00000',
          strokeWidth: 2,
          borderRadius: [20, 10, 5, 0], // top-left, top-right, bottom-right, bottom-left
        },
      },
      {
        top: 220,
        left: 40,
        width: 120,
        height: 60,
        style: {
          fillColor: '#80b918',
          strokeColor: '#55a630',
          strokeWidth: 2,
          borderRadius: [0, 30, 0, 30], // Alternating corners
        },
      },
      {
        top: 20,
        left: 200,
        width: 120,
        height: 80,
        style: {
          fillColor: '#8338ec',
          strokeColor: '#3a0ca3',
          strokeWidth: 2,
          borderRadius: [40, 40, 0, 0], // Pill-shaped top
        },
      },
      {
        top: 120,
        left: 200,
        width: 120,
        height: 80,
        style: {
          fillColor: '#fb5607',
          strokeColor: '#d00000',
          strokeWidth: 2,
          borderRadius: [0, 0, 40, 40], // Pill-shaped bottom
        },
      },
      {
        top: 220,
        left: 200,
        width: 120,
        height: 60,
        style: {
          fillColor: '#ffbe0b',
          strokeColor: '#e85d04',
          strokeWidth: 2,
          borderRadius: [0, 40, 40, 0], // Pill-shaped right
        },
      },
    ],
  },
}`,...m.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40], // top, right, bottom, left
    data: [
      { left: 0, top: 0, width: 0.7, height: 120, style: { fillColor: '#3a86ff' } },
      { left: 1, top: 0, width: 0.7, height: 85, style: { fillColor: '#ff006e' } },
      { left: 2, top: 0, width: 0.7, height: 150, style: { fillColor: '#fb5607' } },
      { left: 3, top: 0, width: 0.7, height: 65, style: { fillColor: '#80b918' } },
      { left: 4, top: 0, width: 0.7, height: 110, style: { fillColor: '#8338ec' } },
      { left: 5, top: 0, width: 0.7, height: 95, style: { fillColor: '#ffbe0b' } },
    ],
    xScale: scaleLinear().domain([0, 6]),
    yScale: scaleLinear().domain([0, 200]),
    config: {
      strokeColor: '#333',
      strokeWidth: 1,
    },
  },
}`,...y.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40], // top, right, bottom, left
    data: [
      { left: 0, top: 0, width: 0.7, height: 120, style: { fillColor: '#3a86ff' } },
      { left: 1, top: 0, width: 0.7, height: 85, style: { fillColor: '#ff006e' } },
      { left: 2, top: 0, width: 0.7, height: 150, style: { fillColor: '#fb5607' } },
      { left: 3, top: 0, width: 0.7, height: 65, style: { fillColor: '#80b918' } },
      { left: 4, top: 0, width: 0.7, height: 110, style: { fillColor: '#8338ec' } },
      { left: 5, top: 0, width: 0.7, height: 95, style: { fillColor: '#ffbe0b' } },
    ],
    xScale: scaleLinear().domain([0, 6]),
    yScale: scaleLinear().domain([0, 200]),
    invertYAxis: true,
    config: {
      strokeColor: '#333',
      strokeWidth: 1,
    },
  },
}`,...w.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40], // top, right, bottom, left
    data: [
      { left: 0, top: 0, width: 0.7, height: 120, style: { fillColor: '#3a86ff' } },
      { left: 1, top: 0, width: 0.7, height: 85, style: { fillColor: '#ff006e' } },
      { left: 2, top: 0, width: 0.7, height: 150, style: { fillColor: '#fb5607' } },
      { left: 3, top: 0, width: 0.7, height: 65, style: { fillColor: '#80b918' } },
      { left: 4, top: 0, width: 0.7, height: 110, style: { fillColor: '#8338ec' } },
      { left: 5, top: 0, width: 0.7, height: 95, style: { fillColor: '#ffbe0b' } },
    ],
    xScale: scaleLinear(), // No domain provided, component will calculate it
    yScale: scaleLinear(), // No domain provided, component will calculate it
    config: {
      strokeColor: '#333',
      strokeWidth: 1,
    },
  },
}`,...C.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [20, 20, 20, 100], // top, right, bottom, left
    data: [
      { left: 0, top: 0, width: 120, height: 0.8, style: { fillColor: '#3a86ff' } },
      { left: 0, top: 1, width: 85, height: 0.8, style: { fillColor: '#ff006e' } },
      { left: 0, top: 2, width: 150, height: 0.8, style: { fillColor: '#fb5607' } },
      { left: 0, top: 3, width: 65, height: 0.8, style: { fillColor: '#80b918' } },
      { left: 0, top: 4, width: 110, height: 0.8, style: { fillColor: '#8338ec' } },
    ],
    xScale: scaleLinear().domain([0, 200]),
    yScale: scaleLinear().domain([0, 5]),
    config: {
      strokeColor: '#333',
      strokeWidth: 1,
    },
  },
}`,...u.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div>
      <h3>Normal scaled Y (increases bottom to top)</h3>
      <svg width={(args.width ?? 500) + 20} height={(args.height ?? 300) + 20}>
        <RectPlot {...args} invertYAxis={false} />
      </svg>

      <h3>Inverted scaled Y (increases top to bottom)</h3>
      <svg width={(args.width ?? 500) + 20} height={(args.height ?? 300) + 20}>
        <RectPlot {...args} invertYAxis />
      </svg>
    </div>
  ),
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40], // top, right, bottom, left
    data: [
      { left: 0, top: 0, width: 0.7, height: 120, style: { fillColor: '#3a86ff' } },
      { left: 1, top: 0, width: 0.7, height: 85, style: { fillColor: '#ff006e' } },
      { left: 2, top: 0, width: 0.7, height: 150, style: { fillColor: '#fb5607' } },
      { left: 3, top: 0, width: 0.7, height: 65, style: { fillColor: '#80b918' } },
      { left: 4, top: 0, width: 0.7, height: 110, style: { fillColor: '#8338ec' } },
      { left: 5, top: 0, width: 0.7, height: 95, style: { fillColor: '#ffbe0b' } },
    ],
    xScale: scaleLinear().domain([0, 6]),
    yScale: scaleLinear().domain([0, 200]),
    config: {
      strokeColor: '#333',
      strokeWidth: 1,
    },
  },
}`,...k.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: [
      {
        top: 20,
        left: 40,
        width: 80,
        height: 60,
        style: { fillColor: '#3a86ff' },
      },
      {
        top: 100,
        left: 150,
        width: 120,
        height: 80,
        style: { fillColor: '#ff006e' },
      },
      {
        top: 200,
        left: 300,
        width: 100,
        height: 70,
        style: { fillColor: '#80b918' },
      },
    ],
    invertYAxis: true,
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: Array.from({ length: 35 }, (_, i) => {
      const row = Math.floor(i / 7);
      const col = i % 7;
      const value = Math.random();
      return {
        top: row,
        left: col,
        width: 0.9,
        height: 0.9,
        style: {
          fillColor: \`rgba(62, 142, 222, $\{value.toFixed(2)})\`,
          strokeColor: 'white',
          strokeWidth: 1,
        },
      };
    }),
    xScale: scaleLinear().domain([0, 7]),
    yScale: scaleLinear().domain([0, 5]),
  },
}`,...x.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: Array.from({ length: 35 }, (_, i) => {
      const row = Math.floor(i / 7);
      const col = i % 7;
      const value = Math.random();
      // Create a color gradient from blue (cold) to red (hot)
      const hue = Math.max(0, Math.min(240 - value * 240, 240));
      return {
        top: row,
        left: col,
        width: 0.9,
        height: 0.9,
        style: {
          fillColor: \`hsl($\{hue}, 100%, 50%)\`,
          strokeColor: 'white',
          strokeWidth: 1,
        },
      };
    }),
    xScale: scaleLinear().domain([0, 7]),
    yScale: scaleLinear().domain([0, 5]),
  },
}`,...v.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [40, 20, 20, 60], // top, right, bottom, left
    data: Array.from({ length: 84 }, (_, i) => {
      const day = Math.floor(i / 12);
      const hour = i % 12;
      const value = 0.1 + Math.random() * 0.8; // Random value between 0.1 and 0.9
      return {
        top: hour,
        left: day,
        width: 0.9,
        height: 0.9,
        style: {
          fillColor: \`rgba(62, 142, 222, $\{value.toFixed(2)})\`,
          strokeColor: 'white',
          strokeWidth: 0.5,
        },
      };
    }),
    xScale: scaleLinear().domain([0, 7]),
    yScale: scaleLinear().domain([0, 12]),
  },
}`,...S.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [40, 30, 20, 50], // top, right, bottom, left
    data: [
      {
        top: 20,
        left: 20,
        width: 140,
        height: 100,
        style: {
          fillColor: '#3a86ff',
          strokeColor: '#0d47a1',
          strokeWidth: 2,
        },
      },
      {
        top: 140,
        left: 200,
        width: 140,
        height: 100,
        style: {
          fillColor: '#ff006e',
          strokeColor: '#d00000',
          strokeWidth: 2,
        },
      },
    ],
  },
}`,...W.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: [
      { left: 10, top: 10, width: 40, height: 40, style: { fillColor: '#3a86ff' } },
      { left: 60, top: 60, width: 40, height: 40, style: { fillColor: '#ff006e' } },
      { left: 110, top: 110, width: 40, height: 40, style: { fillColor: '#fb5607' } },
      { left: 160, top: 160, width: 40, height: 40, style: { fillColor: '#80b918' } },
    ],
    xScale: scaleLinear().domain([0, 200]),
    yScale: scaleLinear().domain([0, 200]),
    xMin: 0, // Override the domain minimum
    xMax: 250, // Override the domain maximum
    yMin: 0, // Override the domain minimum
    yMax: 250, // Override the domain maximum
  },
}`,...M.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: [
      { left: 1, top: 1, width: 9, height: 9, style: { fillColor: '#3a86ff' } },
      { left: 10, top: 10, width: 90, height: 90, style: { fillColor: '#ff006e' } },
      { left: 100, top: 100, width: 900, height: 900, style: { fillColor: '#fb5607' } },
    ],
    xScale: scaleLog().domain([1, 1000]),
    yScale: scaleLog().domain([1, 1000]),
    config: {
      strokeColor: '#333',
      strokeWidth: 1,
    },
  },
}`,...R.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: Array.from({ length: 10 }, (_, i) => ({
      left: i,
      top: 0,
      width: 0.7,
      height: i ** 2 * 2,
      style: {
        fillColor: \`hsl($\{(i * 36) % 360}, 70%, 60%)\`,
      },
    })),
    xScale: scaleLinear().domain([0, 10]),
    yScale: scalePow().exponent(2),
    config: {
      strokeColor: '#333',
      strokeWidth: 1,
    },
  },
}`,...T.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [20, 20, 20, 60],
    data: Array.from({ length: 12 }, (_, i) => ({
      left: new Date(2023, i, 1).getTime(),
      top: 0,
      width: 28 * 24 * 60 * 60 * 1000, // Roughly a month width in milliseconds
      height: 50 + Math.random() * 150,
      style: {
        fillColor: \`hsl($\{(i * 30) % 360}, 70%, 60%)\`,
        strokeColor: '#333',
        strokeWidth: 1,
      },
    })),
    xScale: scaleTime().domain([new Date(2023, 0, 1), new Date(2023, 11, 31)]),
    yScale: scaleLinear().domain([0, 250]),
  },
}`,...A.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: [
      {
        top: 50,
        left: 50,
        width: 150,
        height: 100,
        style: {
          fillColor: '#3a86ff',
          strokeColor: '#0d47a1',
          strokeWidth: 2,
          opacity: 0.8, // Overall opacity
        },
      },
      {
        top: 100,
        left: 100,
        width: 150,
        height: 100,
        style: {
          fillColor: '#ff006e',
          strokeColor: '#d00000',
          strokeWidth: 2,
          fillOpacity: 0.5, // Fill-specific opacity
          strokeOpacity: 1, // Stroke-specific opacity
        },
      },
      {
        top: 150,
        left: 150,
        width: 150,
        height: 100,
        style: {
          fillColor: '#fb5607',
          strokeColor: '#d00000',
          strokeWidth: 2,
          fillOpacity: 0.3,
          strokeOpacity: 0.7,
        },
      },
    ],
  },
}`,...L.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: Array.from({ length: 9 }, (_, i) => {
      const row = Math.floor(i / 3);
      const col = i % 3;
      return {
        top: row * 90 + 15,
        left: col * 160 + 15,
        width: 130,
        height: 60,
        style: {
          fillColor: [
            '#3a86ff',
            '#ff006e',
            '#fb5607',
            '#80b918',
            '#8338ec',
            '#ffbe0b',
            '#3a0ca3',
            '#f72585',
            '#4cc9f0',
          ][i],
          strokeColor: '#333',
          strokeWidth: 2,
          borderRadius: 8,
          className: styles.interactive,
        },
      };
    }),
    config: {
      onMouseEnter: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.transform = 'scale(1.05)';
        target.style.filter = 'brightness(1.1)';
      },
      onMouseLeave: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.transform = 'scale(1)';
        target.style.filter = 'none';
      },
      onClick: action('Rectangle clicked'),
    },
  },
}`,...P.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: [
      {
        top: 40,
        left: 40,
        width: 180,
        height: 100,
        style: {
          fillColor: '#3a86ff',
          strokeColor: '#0d47a1',
          strokeWidth: 2,
          borderRadius: 8,
        },
      },
      {
        top: 160,
        left: 280,
        width: 180,
        height: 100,
        style: {
          fillColor: '#ff006e',
          strokeColor: '#d00000',
          strokeWidth: 2,
          borderRadius: 8,
        },
      },
    ],
    config: {
      onClick: action('Rectangle clicked'),
      onContextMenu: (payload) => {
        payload.event.preventDefault();
        logRectContextMenu(payload);
      },
      onDoubleClick: action('Rectangle double-clicked'),
      onMouseDown: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.transform = 'scale(0.95)';
      },
      onMouseUp: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.transform = 'scale(1)';
      },
      onMouseEnter: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.filter = 'brightness(1.2)';
      },
      onMouseLeave: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.filter = 'none';
        target.style.transform = 'scale(1)';
      },
      onMouseMove: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.cursor = 'pointer';
      },
      onFocus: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.strokeWidth = '4';
      },
      onBlur: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.strokeWidth = '';
      },
    },
  },
}`,...j.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: [
      {
        top: 40,
        left: 40,
        width: 180,
        height: 100,
        style: {
          fillColor: '#3a86ff',
          strokeColor: '#0d47a1',
          strokeWidth: 3,
          borderRadius: 15,
          className: styles.dropShadow,
        },
      },
      {
        top: 160,
        left: 280,
        width: 180,
        height: 100,
        style: {
          fillColor: '#ff006e',
          strokeColor: '#d00000',
          strokeWidth: 3,
          borderRadius: 15,
          className: styles.dropShadow,
          strokeDasharray: '5 2',
        },
      },
    ],
  },
}`,...O.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: [
      {
        // This rectangle uses the default config styling
        top: 40,
        left: 40,
        width: 120,
        height: 80,
      },
      {
        // This rectangle overrides some config properties
        top: 40,
        left: 200,
        width: 120,
        height: 80,
        style: {
          fillColor: '#ff006e',
          borderRadius: 15,
        },
      },
      {
        // This rectangle completely overrides the config styling
        top: 140,
        left: 40,
        width: 120,
        height: 80,
        style: {
          fillColor: '#80b918',
          strokeColor: '#55a630',
          strokeWidth: 3,
          borderRadius: [20, 5, 5, 20],
          opacity: 0.8,
        },
      },
      {
        // This rectangle uses different overrides
        top: 140,
        left: 200,
        width: 120,
        height: 80,
        style: {
          fillColor: '#8338ec',
          strokeColor: '#3a0ca3',
          strokeWidth: 2,
          fillOpacity: 0.5,
          strokeOpacity: 1,
        },
      },
    ],
    config: {
      fillColor: '#3a86ff',
      strokeColor: '#0d47a1',
      strokeWidth: 2,
      borderRadius: 5,
    },
  },
}`,...$.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <svg
      width={args.width}
      height={args.height}
      role="img"
      aria-label="Twelve colored bars arranged radially, with varying lengths"
    >
      <RectPlot
        {...args}
        data={args.data.map((item, index) => ({
          ...item,
          style: {
            ...item.style,
            className: clsx(
              item.style?.className ?? args.config?.className,
              styles.radial,
              styles[\`radial$\{index % 12}\`],
            ),
          },
        }))}
      />
    </svg>
  ),
  args: {
    width: 500,
    height: 500,
    padding: 50,
    data: Array.from({ length: 12 }, (_, i) => {
      const angle = i * 30 * (Math.PI / 180); // Convert to radians (30 degrees per segment)
      const radius = 150; // Radius for positioning

      // Convert polar coordinates to cartesian
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;

      // Calculate the height of the bar based on a value
      const value = 30 + Math.random() * 70; // Random height between 30 and 100

      return {
        // Center the rectangles in the available space
        left: 200 + x - 15, // Center x coordinate + offset - half width
        top: 200 + y - value / 2, // Center y coordinate + offset - half height
        width: 30,
        height: value,
        style: {
          fillColor: \`hsl($\{(i * 30) % 360}, 70%, 60%)\`,
          strokeColor: '#333',
          strokeWidth: 1,
        },
      };
    }),
    config: {
      onMouseEnter: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.filter = 'brightness(1.2)';
      },
      onMouseLeave: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.filter = 'none';
      },
    },
  },
}`,..._.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: LabeledRectPlot,
  args: {
    width: 440,
    height: 240,
    padding: [12, 14, 10, 22],
    xMin: 0,
    yMin: 0,
    xMax: 7,
    yMax: 5,
    data: [
      { left: 0, top: 0, width: 4, height: 2 },
      { left: 4.2, top: 0, width: 2.8, height: 5 },
      { left: 0, top: 2.2, width: 4, height: 2.8 },
    ],
    config: { strokeWidth: 0, fillColor: '#176579' },
  },
}`,...E.parameters?.docs?.source}}}},"./src/helpers/transformPoints/transformPoints.ts"(e,t,o){var r=o("./src/helpers/scales/scales.ts");function getCategoryCenters(e,{xScale:t,yScale:o}){let l=r.$(t)?r.w(t,e.x,"x"):null,a=r.$(o)?r.w(o,e.y,"y"):null;return void 0===l||void 0===a?void 0:{x:l,y:a}}function transformCoordinate(e,t,o){let{xScale:l,yScale:a,contentLeft:i,contentTop:s,invertYAxis:d,contentHeight:h}=o,n="x"===e?r.w(l,t,e):r.w(a,t,e);if(void 0!==n)return"x"===e?i+n:s+(!a&&d?h-n:n)}function transformPoint(e,t){let o=getCategoryCenters(e,t);if(!o)return;let r=null===o.x?transformCoordinate("x",e.x,t):t.contentLeft+o.x,l=null===o.y?transformCoordinate("y",e.y,t):t.contentTop+o.y;return void 0===r||void 0===l?void 0:{x:r,y:l}}function transformPoints(e,t){return e.map(e=>transformPoint(e,t))}function getSeriesDomains(e,t={x:!0,y:!0},o){let r=1/0,l=-1/0,a=1/0,i=-1/0;for(let s of e)for(let e of s){let s=!o||void 0!==getCategoryCenters(e,o);s&&t.x&&"number"==typeof e.x&&(r=Math.min(r,e.x),l=Math.max(l,e.x)),s&&t.y&&"number"==typeof e.y&&(a=Math.min(a,e.y),i=Math.max(i,e.y))}return{xDomain:1/0===r?[0,1]:[r,l],yDomain:1/0===a?[0,1]:[a,i]}}o.d(t,{},{_:transformPoints,b:getSeriesDomains,r:transformCoordinate,v:transformPoint})}}]);