"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([[7],{"./src/plots/RectPlot/RectPlot.stories.tsx"(e,t,o){o.r(t),o.d(t,{AdvancedHeatmap:()=>k,AllEventHandlers:()=>A,BasicRectangles:()=>n,ComparisonWithAndWithoutInversion:()=>u,ConfigVsIndividualStyling:()=>_,CustomStyling:()=>$,GridOfRectangles:()=>c,Heatmap:()=>w,HorizontalBarChart:()=>y,InteractiveRectangles:()=>T,LogarithmicScale:()=>S,PowerScale:()=>M,RadialScale:()=>j,TimeScale:()=>W,TimeSeriesHeatmap:()=>b,VerticalBarChart:()=>g,VerticalBarChartWithInvertedYAxis:()=>p,VerticalBarChartWithNoDomainInScales:()=>m,WithBorderRadius:()=>f,WithInvertedYAxisNoScale:()=>C,WithOpacity:()=>R,WithPadding:()=>x,WithScaleOverrides:()=>v,__namedExportsOrder:()=>P,default:()=>h});var r=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),l=o("./src/plots/RectPlot/index.ts"),a=o("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs");o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js");var i=o("./src/stories/index.ts");let Template=e=>(0,r.jsxs)("div",{children:[(0,r.jsx)("svg",{role:"img","aria-label":`Bounds diagram with ${e.data.length} rectangles`,width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(l.A,{...e})}),e.config?.onClick&&(0,r.jsx)(i.r,{label:"Select a rectangle",items:e.data.map((e,t)=>`Rectangle ${t+1}: x ${e.left}, y ${e.top}, width ${e.width}, height ${e.height}`),onSelect:(t,o)=>e.config?.onClick?.({index:t,event:o})}),e.config?.onContextMenu&&(0,r.jsx)(i.r,{label:"Rectangle context actions",items:["Open rectangle context menu"],onSelect:(t,o)=>e.config?.onContextMenu?.({index:0,event:o})}),e.config?.onDoubleClick&&(0,r.jsx)(i.r,{label:"Rectangle double click action",items:["Run rectangle double click action"],onSelect:(t,o)=>e.config?.onDoubleClick?.({index:0,event:o})})]});var s={interactive:"interactive-JlQRl20tPw",dropShadow:"dropShadow-tlOolkgVas",dashed:"dashed-H8Z7ayYTnl",radial:"radial-Wzv4oxjjd2",radial0:"radial0-Q5sA9F3QNE",radial1:"radial1-_Sz9phM5F4",radial2:"radial2-phyHQvcYUo",radial3:"radial3-oI31AHwbRX",radial4:"radial4-v5MOL808Nr",radial5:"radial5-EpBLvLyZLR",radial6:"radial6-U0AGN7axQM",radial7:"radial7-XdMzmSzySk",radial8:"radial8-mBzxR9XUtT",radial9:"radial9-eydLj_Xx_z",radial10:"radial10-cCkA39zFvA",radial11:"radial11-sWaA_9pXbe"},d=o("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),h={title:"Plots/RectPlot",component:l.A,parameters:{layout:"centered"},tags:["autodocs"]};let n={render:Template,args:{width:500,height:300,padding:20,data:[{top:20,left:40,width:80,height:60,style:{fillColor:"#3a86ff",strokeColor:"#0d47a1",strokeWidth:2,borderRadius:8}},{top:100,left:150,width:120,height:80,style:{fillColor:"#ff006e",strokeColor:"#d00000",strokeWidth:2,borderRadius:[15,5,10,0]}},{top:200,left:300,width:100,height:70,style:{fillColor:"#80b918",strokeColor:"#55a630",strokeWidth:2,opacity:.8}}]}},c={render:Template,args:{width:500,height:300,padding:20,data:Array.from({length:20},(e,t)=>({top:60*Math.floor(t/5)+10,left:t%5*100+10,width:80,height:40,style:{fillColor:`hsl(${20*t%360}, 70%, 60%)`,strokeColor:"white",strokeWidth:2,borderRadius:5}}))}},f={render:Template,args:{width:500,height:300,padding:20,data:[{top:20,left:40,width:120,height:80,style:{fillColor:"#3a86ff",strokeColor:"#0d47a1",strokeWidth:2,borderRadius:20}},{top:120,left:40,width:120,height:80,style:{fillColor:"#ff006e",strokeColor:"#d00000",strokeWidth:2,borderRadius:[20,10,5,0]}},{top:220,left:40,width:120,height:60,style:{fillColor:"#80b918",strokeColor:"#55a630",strokeWidth:2,borderRadius:[0,30,0,30]}},{top:20,left:200,width:120,height:80,style:{fillColor:"#8338ec",strokeColor:"#3a0ca3",strokeWidth:2,borderRadius:[40,40,0,0]}},{top:120,left:200,width:120,height:80,style:{fillColor:"#fb5607",strokeColor:"#d00000",strokeWidth:2,borderRadius:[0,0,40,40]}},{top:220,left:200,width:120,height:60,style:{fillColor:"#ffbe0b",strokeColor:"#e85d04",strokeWidth:2,borderRadius:[0,40,40,0]}}]}},g={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{left:0,top:0,width:.7,height:120,style:{fillColor:"#3a86ff"}},{left:1,top:0,width:.7,height:85,style:{fillColor:"#ff006e"}},{left:2,top:0,width:.7,height:150,style:{fillColor:"#fb5607"}},{left:3,top:0,width:.7,height:65,style:{fillColor:"#80b918"}},{left:4,top:0,width:.7,height:110,style:{fillColor:"#8338ec"}},{left:5,top:0,width:.7,height:95,style:{fillColor:"#ffbe0b"}}],xScale:a.m().domain([0,6]),yScale:a.m().domain([0,200]),config:{strokeColor:"#333",strokeWidth:1}}},p={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{left:0,top:0,width:.7,height:120,style:{fillColor:"#3a86ff"}},{left:1,top:0,width:.7,height:85,style:{fillColor:"#ff006e"}},{left:2,top:0,width:.7,height:150,style:{fillColor:"#fb5607"}},{left:3,top:0,width:.7,height:65,style:{fillColor:"#80b918"}},{left:4,top:0,width:.7,height:110,style:{fillColor:"#8338ec"}},{left:5,top:0,width:.7,height:95,style:{fillColor:"#ffbe0b"}}],xScale:a.m().domain([0,6]),yScale:a.m().domain([0,200]),invertYAxis:!0,config:{strokeColor:"#333",strokeWidth:1}}},m={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{left:0,top:0,width:.7,height:120,style:{fillColor:"#3a86ff"}},{left:1,top:0,width:.7,height:85,style:{fillColor:"#ff006e"}},{left:2,top:0,width:.7,height:150,style:{fillColor:"#fb5607"}},{left:3,top:0,width:.7,height:65,style:{fillColor:"#80b918"}},{left:4,top:0,width:.7,height:110,style:{fillColor:"#8338ec"}},{left:5,top:0,width:.7,height:95,style:{fillColor:"#ffbe0b"}}],xScale:a.m(),yScale:a.m(),config:{strokeColor:"#333",strokeWidth:1}}},y={render:Template,args:{width:500,height:300,padding:[20,20,20,100],data:[{left:0,top:0,width:120,height:.8,style:{fillColor:"#3a86ff"}},{left:0,top:1,width:85,height:.8,style:{fillColor:"#ff006e"}},{left:0,top:2,width:150,height:.8,style:{fillColor:"#fb5607"}},{left:0,top:3,width:65,height:.8,style:{fillColor:"#80b918"}},{left:0,top:4,width:110,height:.8,style:{fillColor:"#8338ec"}}],xScale:a.m().domain([0,200]),yScale:a.m().domain([0,5]),config:{strokeColor:"#333",strokeWidth:1}}},u={render:e=>(0,r.jsxs)("div",{children:[(0,r.jsx)("h3",{children:"Normal scaled Y (increases bottom to top)"}),(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(l.A,{...e,invertYAxis:!1})}),(0,r.jsx)("h3",{children:"Inverted scaled Y (increases top to bottom)"}),(0,r.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,r.jsx)(l.A,{...e,invertYAxis:!0})})]}),args:{width:500,height:300,padding:[30,20,20,40],data:[{left:0,top:0,width:.7,height:120,style:{fillColor:"#3a86ff"}},{left:1,top:0,width:.7,height:85,style:{fillColor:"#ff006e"}},{left:2,top:0,width:.7,height:150,style:{fillColor:"#fb5607"}},{left:3,top:0,width:.7,height:65,style:{fillColor:"#80b918"}},{left:4,top:0,width:.7,height:110,style:{fillColor:"#8338ec"}},{left:5,top:0,width:.7,height:95,style:{fillColor:"#ffbe0b"}}],xScale:a.m().domain([0,6]),yScale:a.m().domain([0,200]),config:{strokeColor:"#333",strokeWidth:1}}},C={render:Template,args:{width:500,height:300,padding:20,data:[{top:20,left:40,width:80,height:60,style:{fillColor:"#3a86ff"}},{top:100,left:150,width:120,height:80,style:{fillColor:"#ff006e"}},{top:200,left:300,width:100,height:70,style:{fillColor:"#80b918"}}],invertYAxis:!0}},w={render:Template,args:{width:500,height:300,padding:20,data:Array.from({length:35},(e,t)=>{let o=Math.random();return{top:Math.floor(t/7),left:t%7,width:.9,height:.9,style:{fillColor:`rgba(62, 142, 222, ${o.toFixed(2)})`,strokeColor:"white",strokeWidth:1}}}),xScale:a.m().domain([0,7]),yScale:a.m().domain([0,5])}},k={render:Template,args:{width:500,height:300,padding:20,data:Array.from({length:35},(e,t)=>{let o=Math.max(0,Math.min(240-240*Math.random(),240));return{top:Math.floor(t/7),left:t%7,width:.9,height:.9,style:{fillColor:`hsl(${o}, 100%, 50%)`,strokeColor:"white",strokeWidth:1}}}),xScale:a.m().domain([0,7]),yScale:a.m().domain([0,5])}},b={render:Template,args:{width:500,height:300,padding:[40,20,20,60],data:Array.from({length:84},(e,t)=>{let o=Math.floor(t/12),r=.1+.8*Math.random();return{top:t%12,left:o,width:.9,height:.9,style:{fillColor:`rgba(62, 142, 222, ${r.toFixed(2)})`,strokeColor:"white",strokeWidth:.5}}}),xScale:a.m().domain([0,7]),yScale:a.m().domain([0,12])}},x={render:Template,args:{width:500,height:300,padding:[40,30,20,50],data:[{top:20,left:20,width:140,height:100,style:{fillColor:"#3a86ff",strokeColor:"#0d47a1",strokeWidth:2}},{top:140,left:200,width:140,height:100,style:{fillColor:"#ff006e",strokeColor:"#d00000",strokeWidth:2}}]}},v={render:Template,args:{width:500,height:300,padding:20,data:[{left:10,top:10,width:40,height:40,style:{fillColor:"#3a86ff"}},{left:60,top:60,width:40,height:40,style:{fillColor:"#ff006e"}},{left:110,top:110,width:40,height:40,style:{fillColor:"#fb5607"}},{left:160,top:160,width:40,height:40,style:{fillColor:"#80b918"}}],xScale:a.m().domain([0,200]),yScale:a.m().domain([0,200]),xMin:0,xMax:250,yMin:0,yMax:250}},S={render:Template,args:{width:500,height:300,padding:20,data:[{left:1,top:1,width:9,height:9,style:{fillColor:"#3a86ff"}},{left:10,top:10,width:90,height:90,style:{fillColor:"#ff006e"}},{left:100,top:100,width:900,height:900,style:{fillColor:"#fb5607"}}],xScale:a.Z().domain([1,1e3]),yScale:a.Z().domain([1,1e3]),config:{strokeColor:"#333",strokeWidth:1}}},M={render:Template,args:{width:500,height:300,padding:20,data:Array.from({length:10},(e,t)=>({left:t,top:0,width:.7,height:2*Math.pow(t,2),style:{fillColor:`hsl(${36*t%360}, 70%, 60%)`}})),xScale:a.m().domain([0,10]),yScale:a.R().exponent(2),config:{strokeColor:"#333",strokeWidth:1}}},W={render:Template,args:{width:500,height:300,padding:[20,20,20,60],data:Array.from({length:12},(e,t)=>({left:new Date(2023,t,1).getTime(),top:0,width:24192e5,height:50+150*Math.random(),style:{fillColor:`hsl(${30*t%360}, 70%, 60%)`,strokeColor:"#333",strokeWidth:1}})),xScale:a.w().domain([new Date(2023,0,1),new Date(2023,11,31)]),yScale:a.m().domain([0,250])}},R={render:Template,args:{width:500,height:300,padding:20,data:[{top:50,left:50,width:150,height:100,style:{fillColor:"#3a86ff",strokeColor:"#0d47a1",strokeWidth:2,opacity:.8}},{top:100,left:100,width:150,height:100,style:{fillColor:"#ff006e",strokeColor:"#d00000",strokeWidth:2,fillOpacity:.5,strokeOpacity:1}},{top:150,left:150,width:150,height:100,style:{fillColor:"#fb5607",strokeColor:"#d00000",strokeWidth:2,fillOpacity:.3,strokeOpacity:.7}}]}},T={render:Template,args:{width:500,height:300,padding:20,data:Array.from({length:9},(e,t)=>({top:90*Math.floor(t/3)+15,left:t%3*160+15,width:130,height:60,style:{fillColor:["#3a86ff","#ff006e","#fb5607","#80b918","#8338ec","#ffbe0b","#3a0ca3","#f72585","#4cc9f0"][t],strokeColor:"#333",strokeWidth:2,borderRadius:8,className:s.interactive}})),config:{onMouseEnter:({event:e})=>{let t=e.target;t.style.transform="scale(1.05)",t.style.filter="brightness(1.1)"},onMouseLeave:({event:e})=>{let t=e.target;t.style.transform="scale(1)",t.style.filter="none"},onClick:({index:e})=>{alert(`Rectangle ${e+1} clicked!`)}}}},A={render:Template,args:{width:500,height:300,padding:20,data:[{top:40,left:40,width:180,height:100,style:{fillColor:"#3a86ff",strokeColor:"#0d47a1",strokeWidth:2,borderRadius:8}},{top:160,left:280,width:180,height:100,style:{fillColor:"#ff006e",strokeColor:"#d00000",strokeWidth:2,borderRadius:8}}],config:{onClick:({index:e})=>alert(`Clicked rectangle ${e}`),onContextMenu:e=>{e.event.preventDefault(),alert("Context menu (right-click) opened!")},onDoubleClick:()=>alert("Double clicked!"),onMouseDown:({event:e})=>{e.target.style.transform="scale(0.95)"},onMouseUp:({event:e})=>{e.target.style.transform="scale(1)"},onMouseEnter:({event:e})=>{e.target.style.filter="brightness(1.2)"},onMouseLeave:({event:e})=>{let t=e.target;t.style.filter="none",t.style.transform="scale(1)"},onMouseMove:({event:e})=>{e.target.style.cursor="pointer"},onFocus:({event:e})=>{e.target.style.strokeWidth="4"},onBlur:({event:e})=>{e.target.style.strokeWidth=""}}}},$={render:Template,args:{width:500,height:300,padding:20,data:[{top:40,left:40,width:180,height:100,style:{fillColor:"#3a86ff",strokeColor:"#0d47a1",strokeWidth:3,borderRadius:15,className:s.dropShadow}},{top:160,left:280,width:180,height:100,style:{fillColor:"#ff006e",strokeColor:"#d00000",strokeWidth:3,borderRadius:15,className:s.dropShadow,strokeDasharray:"5 2"}}]}},_={render:Template,args:{width:500,height:300,padding:20,data:[{top:40,left:40,width:120,height:80},{top:40,left:200,width:120,height:80,style:{fillColor:"#ff006e",borderRadius:15}},{top:140,left:40,width:120,height:80,style:{fillColor:"#80b918",strokeColor:"#55a630",strokeWidth:3,borderRadius:[20,5,5,20],opacity:.8}},{top:140,left:200,width:120,height:80,style:{fillColor:"#8338ec",strokeColor:"#3a0ca3",strokeWidth:2,fillOpacity:.5,strokeOpacity:1}}],config:{fillColor:"#3a86ff",strokeColor:"#0d47a1",strokeWidth:2,borderRadius:5}}},j={render:e=>(0,r.jsx)("svg",{width:e.width,height:e.height,role:"img","aria-label":"Twelve colored bars arranged radially, with varying lengths",children:(0,r.jsx)(l.A,{...e,data:e.data.map((t,o)=>({...t,style:{...t.style,className:d.A(t.style?.className??e.config?.className,s.radial,s[`radial${o%12}`])}}))})}),args:{width:500,height:500,padding:50,data:Array.from({length:12},(e,t)=>{let o=30*t*(Math.PI/180),r=30+70*Math.random();return{left:200+150*Math.cos(o)-15,top:200+150*Math.sin(o)-r/2,width:30,height:r,style:{fillColor:`hsl(${30*t%360}, 70%, 60%)`,strokeColor:"#333",strokeWidth:1}}}),config:{onMouseEnter:({event:e,index:t})=>{e.target.style.filter="brightness(1.2)"},onMouseLeave:({event:e})=>{e.target.style.filter="none"}}}},P=["BasicRectangles","GridOfRectangles","WithBorderRadius","VerticalBarChart","VerticalBarChartWithInvertedYAxis","VerticalBarChartWithNoDomainInScales","HorizontalBarChart","ComparisonWithAndWithoutInversion","WithInvertedYAxisNoScale","Heatmap","AdvancedHeatmap","TimeSeriesHeatmap","WithPadding","WithScaleOverrides","LogarithmicScale","PowerScale","TimeScale","WithOpacity","InteractiveRectangles","AllEventHandlers","CustomStyling","ConfigVsIndividualStyling","RadialScale"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
          fillColor: "#3a86ff",
          strokeColor: "#0d47a1",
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
          fillColor: "#ff006e",
          strokeColor: "#d00000",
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
          fillColor: "#80b918",
          strokeColor: "#55a630",
          strokeWidth: 2,
          opacity: 0.8,
        },
      },
    ],
  },
}`,...n.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
          strokeColor: "white",
          strokeWidth: 2,
          borderRadius: 5,
        },
      };
    }),
  },
}`,...c.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
          fillColor: "#3a86ff",
          strokeColor: "#0d47a1",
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
          fillColor: "#ff006e",
          strokeColor: "#d00000",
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
          fillColor: "#80b918",
          strokeColor: "#55a630",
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
          fillColor: "#8338ec",
          strokeColor: "#3a0ca3",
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
          fillColor: "#fb5607",
          strokeColor: "#d00000",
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
          fillColor: "#ffbe0b",
          strokeColor: "#e85d04",
          strokeWidth: 2,
          borderRadius: [0, 40, 40, 0], // Pill-shaped right
        },
      },
    ],
  },
}`,...f.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40], // top, right, bottom, left
    data: [
      { left: 0, top: 0, width: 0.7, height: 120, style: { fillColor: "#3a86ff" } },
      { left: 1, top: 0, width: 0.7, height: 85, style: { fillColor: "#ff006e" } },
      { left: 2, top: 0, width: 0.7, height: 150, style: { fillColor: "#fb5607" } },
      { left: 3, top: 0, width: 0.7, height: 65, style: { fillColor: "#80b918" } },
      { left: 4, top: 0, width: 0.7, height: 110, style: { fillColor: "#8338ec" } },
      { left: 5, top: 0, width: 0.7, height: 95, style: { fillColor: "#ffbe0b" } },
    ],
    xScale: scaleLinear().domain([0, 6]),
    yScale: scaleLinear().domain([0, 200]),
    config: {
      strokeColor: "#333",
      strokeWidth: 1,
    },
  },
}`,...g.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40], // top, right, bottom, left
    data: [
      { left: 0, top: 0, width: 0.7, height: 120, style: { fillColor: "#3a86ff" } },
      { left: 1, top: 0, width: 0.7, height: 85, style: { fillColor: "#ff006e" } },
      { left: 2, top: 0, width: 0.7, height: 150, style: { fillColor: "#fb5607" } },
      { left: 3, top: 0, width: 0.7, height: 65, style: { fillColor: "#80b918" } },
      { left: 4, top: 0, width: 0.7, height: 110, style: { fillColor: "#8338ec" } },
      { left: 5, top: 0, width: 0.7, height: 95, style: { fillColor: "#ffbe0b" } },
    ],
    xScale: scaleLinear().domain([0, 6]),
    yScale: scaleLinear().domain([0, 200]),
    invertYAxis: true,
    config: {
      strokeColor: "#333",
      strokeWidth: 1,
    },
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40], // top, right, bottom, left
    data: [
      { left: 0, top: 0, width: 0.7, height: 120, style: { fillColor: "#3a86ff" } },
      { left: 1, top: 0, width: 0.7, height: 85, style: { fillColor: "#ff006e" } },
      { left: 2, top: 0, width: 0.7, height: 150, style: { fillColor: "#fb5607" } },
      { left: 3, top: 0, width: 0.7, height: 65, style: { fillColor: "#80b918" } },
      { left: 4, top: 0, width: 0.7, height: 110, style: { fillColor: "#8338ec" } },
      { left: 5, top: 0, width: 0.7, height: 95, style: { fillColor: "#ffbe0b" } },
    ],
    xScale: scaleLinear(), // No domain provided, component will calculate it
    yScale: scaleLinear(), // No domain provided, component will calculate it
    config: {
      strokeColor: "#333",
      strokeWidth: 1,
    },
  },
}`,...m.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [20, 20, 20, 100], // top, right, bottom, left
    data: [
      { left: 0, top: 0, width: 120, height: 0.8, style: { fillColor: "#3a86ff" } },
      { left: 0, top: 1, width: 85, height: 0.8, style: { fillColor: "#ff006e" } },
      { left: 0, top: 2, width: 150, height: 0.8, style: { fillColor: "#fb5607" } },
      { left: 0, top: 3, width: 65, height: 0.8, style: { fillColor: "#80b918" } },
      { left: 0, top: 4, width: 110, height: 0.8, style: { fillColor: "#8338ec" } },
    ],
    xScale: scaleLinear().domain([0, 200]),
    yScale: scaleLinear().domain([0, 5]),
    config: {
      strokeColor: "#333",
      strokeWidth: 1,
    },
  },
}`,...y.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div>
      <h3>Normal scaled Y (increases bottom to top)</h3>
      <svg width={(args.width ?? 500) + 20} height={(args.height ?? 300) + 20}>
        <RectPlot {...args} invertYAxis={false} />
      </svg>
      
      <h3>Inverted scaled Y (increases top to bottom)</h3>
      <svg width={(args.width ?? 500) + 20} height={(args.height ?? 300) + 20}>
        <RectPlot {...args} invertYAxis={true} />
      </svg>
    </div>
  ),
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40], // top, right, bottom, left
    data: [
      { left: 0, top: 0, width: 0.7, height: 120, style: { fillColor: "#3a86ff" } },
      { left: 1, top: 0, width: 0.7, height: 85, style: { fillColor: "#ff006e" } },
      { left: 2, top: 0, width: 0.7, height: 150, style: { fillColor: "#fb5607" } },
      { left: 3, top: 0, width: 0.7, height: 65, style: { fillColor: "#80b918" } },
      { left: 4, top: 0, width: 0.7, height: 110, style: { fillColor: "#8338ec" } },
      { left: 5, top: 0, width: 0.7, height: 95, style: { fillColor: "#ffbe0b" } },
    ],
    xScale: scaleLinear().domain([0, 6]),
    yScale: scaleLinear().domain([0, 200]),
    config: {
      strokeColor: "#333",
      strokeWidth: 1,
    },
  },
}`,...u.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
        style: { fillColor: "#3a86ff" },
      },
      {
        top: 100,
        left: 150,
        width: 120,
        height: 80,
        style: { fillColor: "#ff006e" },
      },
      {
        top: 200,
        left: 300,
        width: 100,
        height: 70,
        style: { fillColor: "#80b918" },
      },
    ],
    invertYAxis: true,
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
          strokeColor: "white",
          strokeWidth: 1,
        },
      };
    }),
    xScale: scaleLinear().domain([0, 7]),
    yScale: scaleLinear().domain([0, 5]),
  },
}`,...w.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
          strokeColor: "white",
          strokeWidth: 1,
        },
      };
    }),
    xScale: scaleLinear().domain([0, 7]),
    yScale: scaleLinear().domain([0, 5]),
  },
}`,...k.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
          strokeColor: "white",
          strokeWidth: 0.5,
        },
      };
    }),
    xScale: scaleLinear().domain([0, 7]),
    yScale: scaleLinear().domain([0, 12]),
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
          fillColor: "#3a86ff",
          strokeColor: "#0d47a1",
          strokeWidth: 2,
        },
      },
      {
        top: 140,
        left: 200,
        width: 140,
        height: 100,
        style: {
          fillColor: "#ff006e",
          strokeColor: "#d00000",
          strokeWidth: 2,
        },
      },
    ],
  },
}`,...x.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: [
      { left: 10, top: 10, width: 40, height: 40, style: { fillColor: "#3a86ff" } },
      { left: 60, top: 60, width: 40, height: 40, style: { fillColor: "#ff006e" } },
      { left: 110, top: 110, width: 40, height: 40, style: { fillColor: "#fb5607" } },
      { left: 160, top: 160, width: 40, height: 40, style: { fillColor: "#80b918" } },
    ],
    xScale: scaleLinear().domain([0, 200]),
    yScale: scaleLinear().domain([0, 200]),
    xMin: 0,    // Override the domain minimum
    xMax: 250,  // Override the domain maximum
    yMin: 0,    // Override the domain minimum
    yMax: 250,  // Override the domain maximum
  },
}`,...v.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: [
      { left: 1, top: 1, width: 9, height: 9, style: { fillColor: "#3a86ff" } },
      { left: 10, top: 10, width: 90, height: 90, style: { fillColor: "#ff006e" } },
      { left: 100, top: 100, width: 900, height: 900, style: { fillColor: "#fb5607" } },
    ],
    xScale: scaleLog().domain([1, 1000]),
    yScale: scaleLog().domain([1, 1000]),
    config: {
      strokeColor: "#333",
      strokeWidth: 1,
    },
  },
}`,...S.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: Array.from({ length: 10 }, (_, i) => ({
      left: i,
      top: 0,
      width: 0.7,
      height: Math.pow(i, 2) * 2,
      style: {
        fillColor: \`hsl($\{(i * 36) % 360}, 70%, 60%)\`,
      },
    })),
    xScale: scaleLinear().domain([0, 10]),
    yScale: scalePow().exponent(2),
    config: {
      strokeColor: "#333",
      strokeWidth: 1,
    },
  },
}`,...M.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
        strokeColor: "#333",
        strokeWidth: 1,
      },
    })),
    xScale: scaleTime()
      .domain([new Date(2023, 0, 1), new Date(2023, 11, 31)]),
    yScale: scaleLinear().domain([0, 250]),
  },
}`,...W.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
          fillColor: "#3a86ff",
          strokeColor: "#0d47a1",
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
          fillColor: "#ff006e",
          strokeColor: "#d00000",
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
          fillColor: "#fb5607",
          strokeColor: "#d00000",
          strokeWidth: 2,
          fillOpacity: 0.3,
          strokeOpacity: 0.7,
        },
      },
    ],
  },
}`,...R.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
          fillColor: ["#3a86ff", "#ff006e", "#fb5607", "#80b918", "#8338ec", "#ffbe0b", "#3a0ca3", "#f72585", "#4cc9f0"][i],
          strokeColor: "#333",
          strokeWidth: 2,
          borderRadius: 8,
          className: styles.interactive,
        },
      };
    }),
    config: {
      onMouseEnter: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.transform = "scale(1.05)";
        target.style.filter = "brightness(1.1)";
      },
      onMouseLeave: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.transform = "scale(1)";
        target.style.filter = "none";
      },
      onClick: ({ index }) => {
        alert(\`Rectangle $\{index + 1} clicked!\`);
      },
    },
  },
}`,...T.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
          fillColor: "#3a86ff",
          strokeColor: "#0d47a1",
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
          fillColor: "#ff006e",
          strokeColor: "#d00000",
          strokeWidth: 2,
          borderRadius: 8,
        },
      },
    ],
    config: {
      onClick: ({ index }) => alert(\`Clicked rectangle $\{index}\`),
      onContextMenu: (e) => {
        e.event.preventDefault();
        alert("Context menu (right-click) opened!");
      },
      onDoubleClick: () => alert("Double clicked!"),
      onMouseDown: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.transform = "scale(0.95)";
      },
      onMouseUp: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.transform = "scale(1)";
      },
      onMouseEnter: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.filter = "brightness(1.2)";
      },
      onMouseLeave: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.filter = "none";
        target.style.transform = "scale(1)";
      },
      onMouseMove: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.cursor = "pointer";
      },
      onFocus: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.strokeWidth = "4";
      },
      onBlur: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.strokeWidth = "";
      }
    }
  },
}`,...A.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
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
          fillColor: "#3a86ff",
          strokeColor: "#0d47a1",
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
          fillColor: "#ff006e",
          strokeColor: "#d00000",
          strokeWidth: 3,
          borderRadius: 15,
          className: styles.dropShadow,
          strokeDasharray: "5 2",
        },
      },
    ],
  },
}`,...$.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
          fillColor: "#ff006e",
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
          fillColor: "#80b918",
          strokeColor: "#55a630",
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
          fillColor: "#8338ec",
          strokeColor: "#3a0ca3",
          strokeWidth: 2,
          fillOpacity: 0.5,
          strokeOpacity: 1,
        },
      },
    ],
    config: {
      fillColor: "#3a86ff",
      strokeColor: "#0d47a1",
      strokeWidth: 2,
      borderRadius: 5,
    },
  },
}`,..._.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <svg width={args.width} height={args.height} role="img" aria-label="Twelve colored bars arranged radially, with varying lengths">
      <RectPlot
        {...args}
        data={args.data.map((item, index) => ({
          ...item,
          style: {
            ...item.style,
            className: clsx(item.style?.className ?? args.config?.className, styles.radial, styles[\`radial$\{index % 12}\`]),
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
      const angle = (i * 30) * (Math.PI / 180); // Convert to radians (30 degrees per segment)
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
          strokeColor: "#333",
          strokeWidth: 1,
        },
      };
    }),
    config: {
      onMouseEnter: ({ event, index }) => {
        const target = event.target as SVGPathElement;
        target.style.filter = "brightness(1.2)";
      },
      onMouseLeave: ({ event }) => {
        const target = event.target as SVGPathElement;
        target.style.filter = "none";
      },
    },
  },
}`,...j.parameters?.docs?.source}}}},"./src/plots/CartesianPlot/index.ts"(e,t,o){o.d(t,{A:()=>CartesianPlot_CartesianPlot});var r=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),l=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),a=o("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs");function generateScale({userScale:e,min:t,max:o,dataExtent:r,range:l,invert:i=!1}){if(e){let a=e.copy(),s=e.domain();if((0===s.length||2===s.length&&0===s[0]&&1===s[1])&&(a=a.domain(r)),void 0!==t||void 0!==o){let e=a.domain(),r=[void 0!==t?t:e[0],void 0!==o?o:e[e.length-1]];a=a.domain(r)}let d=i?[l[1],l[0]]:l,h=a.domain();if(h.length>2){let e=a.copy();return e.domain([h[0],h[h.length-1]]),e.range(d),a.range(h.map(t=>e(t)))}return a.range(d)}if(void 0!==t||void 0!==o){let e=void 0!==t?t:r[0],s=void 0!==o?o:r[1],d=i?[l[1],l[0]]:l;return a.m().domain([e,s]).range(d)}return null}function generateScales(e,t,o,r,l,a,i=[0,1],s=[0,1],d=100,h=100,n=!1){return{xScale:generateScale({userScale:e,min:o,max:r,dataExtent:i,range:[0,d]}),yScale:generateScale({userScale:t,min:l,max:a,dataExtent:s,range:[0,h],invert:!n})}}var i=o("./src/plots/Plot/index.ts");function CartesianContent({bounds:e,xScale:t,yScale:o,xMin:r,xMax:a,yMin:i,yMax:s,invertYAxis:d=!1,data:h,calculateDomains:n,renderContent:c}){let{contentWidth:f,contentHeight:g}=e,p=(0,l.useMemo)(()=>{let{xDomain:e,yDomain:l}=n(h);return generateScales(t,o,r,a,i,s,e,l,f,g,d)},[n,h,t,o,r,a,i,s,f,g,d]);return c({...e,...p,invertYAxis:d})}var CartesianPlot_CartesianPlot=function CartesianPlot({data:e,calculateDomains:t,renderContent:o,xScale:l,yScale:a,xMin:s,xMax:d,yMin:h,yMax:n,invertYAxis:c,...f}){return(0,r.jsx)(i.A,{...f,renderContent:i=>(0,r.jsx)(CartesianContent,{bounds:i,data:e,calculateDomains:t,renderContent:o,xScale:l,yScale:a,xMin:s,xMax:d,yMin:h,yMax:n,invertYAxis:c})})}},"./src/plots/RectPlot/index.ts"(e,t,o){o.d(t,{A:()=>RectPlot_RectPlot});var r=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js");var l=o("./src/shapes/Rect/index.ts"),a=o("./src/types/events/events.ts"),i=o("./src/plots/CartesianPlot/index.ts");let s={strokeColor:"black",strokeWidth:1,fillColor:"red"},calculateRectDomains=e=>{if(0===e.length)return{xDomain:[0,1],yDomain:[0,1]};let t=1/0,o=-1/0,r=1/0,l=-1/0;for(let a of e)t=Math.min(t,a.left),o=Math.max(o,a.left+a.width),r=Math.min(r,a.top),l=Math.max(l,a.top+a.height);return{xDomain:[t,o],yDomain:[r,l]}};var RectPlot_RectPlot=({data:e,config:t,...o})=>(0,r.jsx)(i.A,{...o,data:e,calculateDomains:calculateRectDomains,renderContent:o=>((e,t,o)=>{let{contentTop:i,contentLeft:d,xScale:h,yScale:n,invertYAxis:c,contentHeight:f}=e;return t.map((e,t)=>{let g=e.top,p=e.left,m=e.width,y=e.height;if(h&&(p=h(e.left),e.width>0)){let t=h(e.left+e.width);m=Math.abs(t-p),p=Math.min(p,t)}if(n){let t=n(e.top),o=n(e.top+e.height);g=Math.min(o,t),y=Math.abs(t-o)}else c&&(g=f-(e.top+e.height));return(0,r.jsx)(l.A,{x:d+p,y:i+g,width:m,height:y,fillColor:e.style?.fillColor??o?.fillColor??s.fillColor,strokeColor:e.style?.strokeColor??o?.strokeColor??s.strokeColor,strokeWidth:e.style?.strokeWidth??o?.strokeWidth??s.strokeWidth,strokeDasharray:e.style?.strokeDasharray??o?.strokeDasharray,borderRadius:e.style?.borderRadius??o?.borderRadius??s.borderRadius,opacity:e.style?.opacity??o?.opacity,fillOpacity:e.style?.fillOpacity??o?.fillOpacity,strokeOpacity:e.style?.strokeOpacity??o?.strokeOpacity,className:e.style?.className??o?.className,...a.h(o,t)},`rect-${t}`)})})(o,e,t)})},"./src/shapes/Rect/index.ts"(e,t,o){o.d(t,{A:()=>Rect_Rect});var r=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),l=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),a=o("./src/helpers/propertyUtils/propertyUtils.ts"),i=o("./src/components/SvgShape/index.ts"),s=o("./src/components/Tooltip/index.ts"),Rect_Rect=({id:e,x:t=0,y:o=0,width:d=0,height:h=0,borderRadius:n=0,fillColor:c,fillOpacity:f,strokeColor:g="black",strokeWidth:p=0,strokeOpacity:m,strokeDasharray:y,opacity:u,className:C,tooltipContent:w,isTooltipActive:k,tooltipStyle:b={},onClick:x,onContextMenu:v,onDoubleClick:S,onMouseDown:M,onMouseUp:W,onMouseEnter:R,onMouseLeave:T,onMouseMove:A,onMouseOver:$,onMouseOut:_,onFocus:j,onBlur:P})=>{let[O,L]=(0,l.useState)(null),D=p;2*p>Math.min(d,h)&&(D=Math.min(d,h)/2);let N={left:t+D/2,top:o+D/2,width:d-D,height:h-D},{borderRadiusTopLeft:E,borderRadiusTopRight:V,borderRadiusBottomLeft:Y,borderRadiusBottomRight:B}=a.S(n);return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(i.A,{id:e,ref:L,className:C,d:(({left:e,top:t,width:o,height:r,borderRadiusTopLeft:l,borderRadiusTopRight:a,borderRadiusBottomLeft:i,borderRadiusBottomRight:s})=>{let d=Math.min(.5*o,.5*r),h=Math.min(a,d),n=Math.min(s,d),c=Math.min(i,d),f=Math.min(l,d),g=Math.max(o-h-f,0),p=Math.max(o-c-n,0),m=Math.max(r-f-c,0),y=Math.max(r-h-n,0),u=`M ${e+f} ${t} h ${g} `,C=h?`a${h} ${h} 0 0 1 ${h} ${h} `:"",w=`v ${y} `,k=n?`a${n} ${n} 0 0 1 -${n} ${n} `:"",b=`h -${p} `,x=c?`a${c} ${c} 0 0 1 -${c} -${c} `:"",v=`v -${m} `,S=f?`a${f} ${f} 0 0 1 ${f} -${f} `:"";return`${u}${C}${w}${k}${b}${x}${v}${S} Z`})({...N,borderRadiusTopLeft:E,borderRadiusTopRight:V,borderRadiusBottomLeft:Y,borderRadiusBottomRight:B}),fill:c,fillOpacity:f,stroke:g,strokeWidth:D,strokeOpacity:m,strokeDasharray:y?.toString(),opacity:u,onClick:x,onContextMenu:v,onDoubleClick:S,onMouseDown:M,onMouseUp:W,onMouseEnter:R,onMouseLeave:T,onMouseMove:A,onMouseOver:$,onMouseOut:_,onFocus:j,onBlur:P}),null!=w&&!1!==w&&(0,r.jsx)(s.m,{active:k,anchor:O,tooltipStyle:b,children:w})]})}},"./src/stories/index.ts"(e,t,o){o.d(t,{r:()=>StoryActions});var r=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");function StoryActions({label:e,items:t,onSelect:o}){return(0,r.jsxs)("fieldset",{children:[(0,r.jsx)("legend",{children:e}),t.map((e,t)=>(0,r.jsx)("button",{type:"button",onClick:e=>o(t,e),children:e},t))]})}}}]);