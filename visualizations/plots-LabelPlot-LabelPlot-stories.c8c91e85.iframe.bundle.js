"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["v"],{"./src/plots/LabelPlot/LabelPlot.stories.tsx"(e,t,r){r.r(t),r.d(t,{BasicLabels:()=>h,DataLabels:()=>y,GridOfLabels:()=>b,InteractiveLabels:()=>p,LabeledScatterPlot:()=>x,MultiLineLabels:()=>g,TimeSeriesLabels:()=>C,WithDifferentAnchors:()=>f,WithRotation:()=>m,WithScales:()=>u,__namedExportsOrder:()=>w,default:()=>c});var o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js");var l=r("./src/shapes/Label/index.ts"),a=r("./src/types/events/events.ts"),i=r("./src/plots/CartesianPlot/index.ts");let d={fontSize:12,fontFamily:"Arial",fillColor:"#333333",anchor:"center"},calculateLabelDomains=e=>{if(0===e.length)return{xDomain:[0,1],yDomain:[0,1]};let t=1/0,r=-1/0,o=1/0,l=-1/0;for(let a of e)t=Math.min(t,a.x),r=Math.max(r,a.x),o=Math.min(o,a.y),l=Math.max(l,a.y);return{xDomain:[t,r],yDomain:[o,l]}};var LabelPlot_LabelPlot=({data:e,config:t,...r})=>(0,o.jsx)(i.A,{...r,data:e,calculateDomains:calculateLabelDomains,renderContent:r=>((e,t,r)=>{let{contentTop:i,contentLeft:n,xScale:s,yScale:c,invertYAxis:h,contentHeight:b}=e;return t.map((e,t)=>{let f=e.x,g=e.y;s&&(f=s(e.x)),c?g=c(e.y):h&&(g=b-g);let m=e.style?.width??r?.width,u=e.style?.height??r?.height;return(0,o.jsx)(l.A,{text:e.label,x:n+f,y:i+g,width:m,height:u,fontFamily:e.style?.fontFamily??r?.fontFamily??d.fontFamily,fontSize:e.style?.fontSize??r?.fontSize??d.fontSize,fontWeight:e.style?.fontWeight??r?.fontWeight??d.fontWeight,fillColor:e.style?.fillColor??r?.fillColor??d.fillColor,strokeColor:e.style?.strokeColor??r?.strokeColor,strokeWidth:e.style?.strokeWidth??r?.strokeWidth,anchor:e.style?.anchor??r?.anchor??d.anchor,backgroundColor:e.style?.backgroundColor??r?.backgroundColor,backgroundOpacity:e.style?.backgroundOpacity??r?.backgroundOpacity,borderColor:e.style?.borderColor??r?.borderColor,borderWidth:e.style?.borderWidth??r?.borderWidth,borderOpacity:e.style?.borderOpacity??r?.borderOpacity,borderRadius:e.style?.borderRadius??r?.borderRadius,lineHeight:e.style?.lineHeight??r?.lineHeight,ellipsis:e.style?.truncate??r?.truncate,opacity:e.style?.opacity??r?.opacity,fillOpacity:e.style?.fillOpacity??r?.fillOpacity,strokeOpacity:e.style?.strokeOpacity??r?.strokeOpacity,rotation:e.style?.rotation??r?.rotation,className:e.style?.className??r?.className,...a.h(r,t)},`label-${t}`)})})(r,e,t)}),n=r("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs");let Template=e=>(0,o.jsx)("svg",{width:(e.width??500)+20,height:(e.height??300)+20,children:(0,o.jsx)(LabelPlot_LabelPlot,{...e})});var s=r("./src/stories/index.ts"),c={title:"Plots/LabelPlot",component:LabelPlot_LabelPlot,parameters:{layout:"centered"},tags:["autodocs"]};let h={render:Template,args:{width:500,height:300,padding:20,data:[{x:50,y:50,label:"Hello World",style:{fillColor:"#3a86ff",fontSize:16,width:100,height:30,backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1,borderRadius:4}},{x:200,y:100,label:"Positioned Label",style:{fillColor:"#ff006e",fontSize:14,width:120,height:40,backgroundColor:"#f8f9fa",borderColor:"#dee2e6",borderWidth:1,borderRadius:4}},{x:350,y:200,label:"Another Label",style:{fillColor:"#80b918",fontSize:18,fontWeight:"bold",width:130,height:50,backgroundColor:"#e9ecef",borderColor:"#adb5bd",borderWidth:2,borderRadius:8}}]}},b={render:Template,args:{width:500,height:300,padding:20,data:Array.from({length:12},(e,t)=>{let r=Math.floor(t/4);return{x:t%4*120+60,y:90*r+45,label:`Label ${t+1}`,style:{fillColor:`hsl(${30*t%360}, 70%, 60%)`,fontSize:12,width:80,height:30,backgroundColor:"#f8f9fa",borderColor:"#dee2e6",borderWidth:1,borderRadius:4}}})}},f={render:Template,args:{width:500,height:300,padding:20,config:{width:100,height:20},data:[{x:100,y:50,label:"Top Left",style:{anchor:"topLeft",fillColor:"#3a86ff",backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1}},{x:250,y:50,label:"Top Center",style:{anchor:"topCenter",fillColor:"#ff006e",backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1}},{x:400,y:50,label:"Top Right",style:{anchor:"topRight",fillColor:"#fb5607",backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1}},{x:100,y:150,label:"Center Left",style:{anchor:"centerLeft",fillColor:"#3a86ff",backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1}},{x:250,y:150,label:"Center",style:{anchor:"center",fillColor:"#ff006e",backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1}},{x:400,y:150,label:"Center Right",style:{anchor:"centerRight",fillColor:"#fb5607",backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1}},{x:100,y:250,label:"Bottom Left",style:{anchor:"bottomLeft",fillColor:"#3a86ff",backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1}},{x:250,y:250,label:"Bottom Center",style:{anchor:"bottomCenter",fillColor:"#ff006e",backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1}},{x:400,y:250,label:"Bottom Right",style:{anchor:"bottomRight",fillColor:"#fb5607",backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1}}]}},g={render:Template,args:{width:500,height:300,padding:20,data:[{x:120,y:80,label:"This is a multiline label that will wrap to fit the given width",style:{fillColor:"#3a86ff",width:150,height:80,backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1,borderRadius:4}},{x:350,y:80,label:"This label has a line height setting to adjust spacing between lines",style:{fillColor:"#ff006e",width:130,height:80,lineHeight:1.5,backgroundColor:"#f8f9fa",borderColor:"#dee2e6",borderWidth:1,borderRadius:4}},{x:120,y:200,label:"This label will be truncated if it doesn't fit the allocated space",style:{fillColor:"#80b918",width:150,height:40,truncate:!0,backgroundColor:"#e9ecef",borderColor:"#adb5bd",borderWidth:1,borderRadius:4}},{x:350,y:200,label:"This is a shorter label",style:{fillColor:"#8338ec",width:130,height:40,backgroundColor:"#f8f9fa",borderColor:"#dee2e6",borderWidth:1,borderRadius:4}}]}},m={render:Template,args:{width:500,height:300,padding:20,data:[{x:100,y:150,label:"Rotated 45°",style:{fillColor:"#3a86ff",anchor:"center",rotation:45,width:120,height:40,backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1,borderRadius:4}},{x:250,y:150,label:"Rotated 90°",style:{fillColor:"#ff006e",anchor:"center",rotation:90,width:120,height:40,backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1,borderRadius:4}},{x:400,y:150,label:"Rotated -30°",style:{fillColor:"#fb5607",anchor:"center",rotation:-30,width:120,height:40,backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1,borderRadius:4}}]}},u={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:Array.from({length:10},(e,t)=>({x:t,y:100*Math.random(),label:`Point ${t+1}`,style:{fillColor:`hsl(${36*t%360}, 70%, 60%)`,anchor:"centerLeft",width:80,height:30,backgroundColor:"white",borderColor:"#dee2e6",borderWidth:1,borderRadius:4}})),xScale:n.m().domain([0,9]),yScale:n.m().domain([0,100])}},y={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x:0,y:65,label:"65",style:{anchor:"bottomCenter",fillColor:"#3a86ff"}},{x:1,y:42,label:"42",style:{anchor:"bottomCenter",fillColor:"#ff006e"}},{x:2,y:78,label:"78",style:{anchor:"bottomCenter",fillColor:"#fb5607"}},{x:3,y:34,label:"34",style:{anchor:"bottomCenter",fillColor:"#80b918"}},{x:4,y:56,label:"56",style:{anchor:"bottomCenter",fillColor:"#8338ec"}},{x:5,y:89,label:"89",style:{anchor:"bottomCenter",fillColor:"#ffbe0b"}}],xScale:n.m().domain([0,6]),yScale:n.m().domain([0,100]),invertYAxis:!0}},C={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:Array.from({length:12},(e,t)=>{let r=new Date(2023,t,1),o=50+50*Math.random();return{x:r.getTime(),y:o,label:`${r.toLocaleString("default",{month:"short"})}: ${o.toFixed(1)}`,style:{anchor:"bottomCenter",fontSize:10,width:60,height:20}}}),xScale:n.w().domain([new Date(2023,0,1),new Date(2023,11,31)]),yScale:n.m().domain([0,100]),invertYAxis:!0}},p={render:e=>(0,o.jsxs)("div",{children:[(0,o.jsx)("svg",{width:e.width,height:e.height,role:"img","aria-label":"Nine colored labels. Use the label actions to activate each label.",children:(0,o.jsx)(LabelPlot_LabelPlot,{...e})}),(0,o.jsx)(s.r,{label:"Label actions",items:e.data.map(e=>e.label),onSelect:(t,r)=>e.config?.onClick?.({index:t,event:r})})]}),args:{width:500,height:300,padding:20,data:Array.from({length:9},(e,t)=>{let r=Math.floor(t/3);return{x:t%3*150+75,y:80*r+50,label:`Click me ${t+1}`,style:{fillColor:"#333",backgroundColor:["#3a86ff","#ff006e","#fb5607","#80b918","#8338ec","#ffbe0b","#3a0ca3","#f72585","#4cc9f0"][t],width:100,height:40,borderRadius:8,className:"interactive-CdIJeV6egX"}}}),config:{onMouseEnter:({event:e})=>{let t=e.target;t.style.transform="scale(1.05)",t.style.filter="brightness(1.1)"},onMouseLeave:({event:e})=>{let t=e.target;t.style.transform="scale(1)",t.style.filter="none"},onClick:({index:e})=>{alert(`Label ${e+1} clicked!`)}}}},x={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:Array.from({length:15},(e,t)=>{let r=100*Math.random(),o=100*Math.random();return{x:r,y:o,label:`(${r.toFixed(1)}, ${o.toFixed(1)})`,style:{fontSize:10,anchor:"topLeft",fillColor:"#333",backgroundColor:"rgba(255, 255, 255, 0.8)",borderColor:"#dee2e6",borderWidth:1,borderRadius:2,width:70,height:20}}}),xScale:n.m().domain([0,100]),yScale:n.m().domain([0,100]),invertYAxis:!0}},w=["BasicLabels","GridOfLabels","WithDifferentAnchors","MultiLineLabels","WithRotation","WithScales","DataLabels","TimeSeriesLabels","InteractiveLabels","LabeledScatterPlot"];h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: [
      {
        x: 50,
        y: 50,
        label: "Hello World",
        style: {
          fillColor: "#3a86ff",
          fontSize: 16,
          width: 100,
          height: 30,
          backgroundColor: "#e9ecef",
          borderColor: "#ced4da",
          borderWidth: 1,
          borderRadius: 4,
        },
      },
      {
        x: 200,
        y: 100,
        label: "Positioned Label",
        style: {
          fillColor: "#ff006e",
          fontSize: 14,
          width: 120,
          height: 40,
          backgroundColor: "#f8f9fa",
          borderColor: "#dee2e6",
          borderWidth: 1,
          borderRadius: 4,
        },
      },
      {
        x: 350,
        y: 200,
        label: "Another Label",
        style: {
          fillColor: "#80b918",
          fontSize: 18,
          fontWeight: "bold",
          width: 130,
          height: 50,
          backgroundColor: "#e9ecef",
          borderColor: "#adb5bd",
          borderWidth: 2,
          borderRadius: 8,
        },
      },
    ],
  },
}`,...h.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: Array.from({ length: 12 }, (_, i) => {
      const row = Math.floor(i / 4);
      const col = i % 4;
      return {
        x: col * 120 + 60,
        y: row * 90 + 45,
        label: \`Label $\{i + 1}\`,
        style: {
          fillColor: \`hsl($\{(i * 30) % 360}, 70%, 60%)\`,
          fontSize: 12,
          width: 80,
          height: 30,
          backgroundColor: "#f8f9fa",
          borderColor: "#dee2e6",
          borderWidth: 1,
          borderRadius: 4,
        },
      };
    }),
  },
}`,...b.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    config: { width: 100, height: 20 },
    data: [
      {
        x: 100,
        y: 50,
        label: "Top Left",
        style: {
          anchor: "topLeft",
          fillColor: "#3a86ff",
          backgroundColor: "#e9ecef",
          borderColor: "#ced4da",
          borderWidth: 1,
        },
      },
      {
        x: 250,
        y: 50,
        label: "Top Center",
        style: {
          anchor: "topCenter",
          fillColor: "#ff006e",
          backgroundColor: "#e9ecef",
          borderColor: "#ced4da",
          borderWidth: 1,
        },
      },
      {
        x: 400,
        y: 50,
        label: "Top Right",
        style: {
          anchor: "topRight",
          fillColor: "#fb5607",
          backgroundColor: "#e9ecef",
          borderColor: "#ced4da",
          borderWidth: 1,
        },
      },
      {
        x: 100,
        y: 150,
        label: "Center Left",
        style: {
          anchor: "centerLeft",
          fillColor: "#3a86ff",
          backgroundColor: "#e9ecef",
          borderColor: "#ced4da",
          borderWidth: 1,
        },
      },
      {
        x: 250,
        y: 150,
        label: "Center",
        style: {
          anchor: "center",
          fillColor: "#ff006e",
          backgroundColor: "#e9ecef",
          borderColor: "#ced4da",
          borderWidth: 1,
        },
      },
      {
        x: 400,
        y: 150,
        label: "Center Right",
        style: {
          anchor: "centerRight",
          fillColor: "#fb5607",
          backgroundColor: "#e9ecef",
          borderColor: "#ced4da",
          borderWidth: 1,
        },
      },
      {
        x: 100,
        y: 250,
        label: "Bottom Left",
        style: {
          anchor: "bottomLeft",
          fillColor: "#3a86ff",
          backgroundColor: "#e9ecef",
          borderColor: "#ced4da",
          borderWidth: 1,
        },
      },
      {
        x: 250,
        y: 250,
        label: "Bottom Center",
        style: {
          anchor: "bottomCenter",
          fillColor: "#ff006e",
          backgroundColor: "#e9ecef",
          borderColor: "#ced4da",
          borderWidth: 1,
        },
      },
      {
        x: 400,
        y: 250,
        label: "Bottom Right",
        style: {
          anchor: "bottomRight",
          fillColor: "#fb5607",
          backgroundColor: "#e9ecef",
          borderColor: "#ced4da",
          borderWidth: 1,
        },
      },
    ],
  },
}`,...f.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: [
      {
        x: 120,
        y: 80,
        label: "This is a multiline label that will wrap to fit the given width",
        style: {
          fillColor: "#3a86ff",
          width: 150,
          height: 80,
          backgroundColor: "#e9ecef",
          borderColor: "#ced4da",
          borderWidth: 1,
          borderRadius: 4,
        },
      },
      {
        x: 350,
        y: 80,
        label: "This label has a line height setting to adjust spacing between lines",
        style: {
          fillColor: "#ff006e",
          width: 130,
          height: 80,
          lineHeight: 1.5,
          backgroundColor: "#f8f9fa",
          borderColor: "#dee2e6",
          borderWidth: 1,
          borderRadius: 4,
        },
      },
      {
        x: 120,
        y: 200,
        label: "This label will be truncated if it doesn't fit the allocated space",
        style: {
          fillColor: "#80b918",
          width: 150,
          height: 40,
          truncate: true,
          backgroundColor: "#e9ecef",
          borderColor: "#adb5bd",
          borderWidth: 1,
          borderRadius: 4,
        },
      },
      {
        x: 350,
        y: 200,
        label: "This is a shorter label",
        style: {
          fillColor: "#8338ec",
          width: 130,
          height: 40,
          backgroundColor: "#f8f9fa",
          borderColor: "#dee2e6",
          borderWidth: 1,
          borderRadius: 4,
        },
      },
    ],
  },
}`,...g.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: [
      {
        x: 100,
        y: 150,
        label: "Rotated 45\xb0",
        style: {
          fillColor: "#3a86ff",
          anchor: "center",
          rotation: 45,
          width: 120,
          height: 40,
          backgroundColor: "#e9ecef",
          borderColor: "#ced4da",
          borderWidth: 1,
          borderRadius: 4,
        },
      },
      {
        x: 250,
        y: 150,
        label: "Rotated 90\xb0",
        style: {
          fillColor: "#ff006e",
          anchor: "center",
          rotation: 90,
          width: 120,
          height: 40,
          backgroundColor: "#e9ecef",
          borderColor: "#ced4da",
          borderWidth: 1,
          borderRadius: 4,
        },
      },
      {
        x: 400,
        y: 150,
        label: "Rotated -30\xb0",
        style: {
          fillColor: "#fb5607",
          anchor: "center",
          rotation: -30,
          width: 120,
          height: 40,
          backgroundColor: "#e9ecef",
          borderColor: "#ced4da",
          borderWidth: 1,
          borderRadius: 4,
        },
      },
    ],
  },
}`,...m.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40], // top, right, bottom, left
    data: Array.from({ length: 10 }, (_, i) => ({
      x: i,
      y: Math.random() * 100,
      label: \`Point $\{i + 1}\`,
      style: {
        fillColor: \`hsl($\{(i * 36) % 360}, 70%, 60%)\`,
        anchor: "centerLeft", 
        width: 80,
        height: 30,
        backgroundColor: "white",
        borderColor: "#dee2e6",
        borderWidth: 1,
        borderRadius: 4,
      },
    })),
    xScale: scaleLinear().domain([0, 9]),
    yScale: scaleLinear().domain([0, 100]),
  },
}`,...u.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40], // top, right, bottom, left
    data: [
      { x: 0, y: 65, label: "65", style: { anchor: "bottomCenter", fillColor: "#3a86ff" } },
      { x: 1, y: 42, label: "42", style: { anchor: "bottomCenter", fillColor: "#ff006e" } },
      { x: 2, y: 78, label: "78", style: { anchor: "bottomCenter", fillColor: "#fb5607" } },
      { x: 3, y: 34, label: "34", style: { anchor: "bottomCenter", fillColor: "#80b918" } },
      { x: 4, y: 56, label: "56", style: { anchor: "bottomCenter", fillColor: "#8338ec" } },
      { x: 5, y: 89, label: "89", style: { anchor: "bottomCenter", fillColor: "#ffbe0b" } },
    ],
    xScale: scaleLinear().domain([0, 6]),
    yScale: scaleLinear().domain([0, 100]),
    invertYAxis: true,
  },
}`,...y.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40], // top, right, bottom, left
    data: Array.from({ length: 12 }, (_, i) => {
      const date = new Date(2023, i, 1);
      const value = 50 + Math.random() * 50;
      return {
        x: date.getTime(),
        y: value,
        label: \`$\{date.toLocaleString('default', { month: 'short' })}: $\{value.toFixed(1)}\`,
        style: {
          anchor: "bottomCenter",
          fontSize: 10,
          width: 60,
          height: 20,
        },
      };
    }),
    xScale: scaleTime().domain([new Date(2023, 0, 1), new Date(2023, 11, 31)]),
    yScale: scaleLinear().domain([0, 100]),
    invertYAxis: true,
  },
}`,...C.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div>
      <svg width={args.width} height={args.height} role="img" aria-label="Nine colored labels. Use the label actions to activate each label.">
        <LabelPlot {...args} />
      </svg>
      <StoryActions label="Label actions" items={args.data.map(item => item.label)}
        onSelect={(index, event) => args.config?.onClick?.({ index, event })} />
    </div>
  ),
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: Array.from({ length: 9 }, (_, i) => {
      const row = Math.floor(i / 3);
      const col = i % 3;
      return {
        x: col * 150 + 75,
        y: row * 80 + 50,
        label: \`Click me $\{i + 1}\`,
        style: {
          fillColor: "#333",
          backgroundColor: ["#3a86ff", "#ff006e", "#fb5607", "#80b918", "#8338ec", "#ffbe0b", "#3a0ca3", "#f72585", "#4cc9f0"][i],
          width: 100,
          height: 40,
          borderRadius: 8,
          className: styles.interactive,
        },
      };
    }),
    config: {
      onMouseEnter: ({ event }) => {
        const target = event.target as SVGGElement;
        target.style.transform = "scale(1.05)";
        target.style.filter = "brightness(1.1)";
      },
      onMouseLeave: ({ event }) => {
        const target = event.target as SVGGElement;
        target.style.transform = "scale(1)";
        target.style.filter = "none";
      },
      onClick: ({ index }) => {
        alert(\`Label $\{index + 1} clicked!\`);
      },
    },
  },
}`,...p.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40], // top, right, bottom, left
    data: Array.from({ length: 15 }, (_, i) => {
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      return {
        x,
        y,
        label: \`($\{x.toFixed(1)}, $\{y.toFixed(1)})\`,
        style: {
          fontSize: 10,
          anchor: "topLeft",
          fillColor: "#333",
          backgroundColor: "rgba(255, 255, 255, 0.8)",
          borderColor: "#dee2e6",
          borderWidth: 1,
          borderRadius: 2,
          width: 70,
          height: 20,
        },
      };
    }),
    xScale: scaleLinear().domain([0, 100]),
    yScale: scaleLinear().domain([0, 100]),
    invertYAxis: true,
  },
}`,...x.parameters?.docs?.source}}}},"./src/plots/CartesianPlot/index.ts"(e,t,r){r.d(t,{A:()=>CartesianPlot_CartesianPlot});var o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),l=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),a=r("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs");function generateScale({userScale:e,min:t,max:r,dataExtent:o,range:l,invert:i=!1}){if(e){let a=e.copy(),d=e.domain();if((0===d.length||2===d.length&&0===d[0]&&1===d[1])&&(a=a.domain(o)),void 0!==t||void 0!==r){let e=a.domain(),o=[void 0!==t?t:e[0],void 0!==r?r:e[e.length-1]];a=a.domain(o)}let n=i?[l[1],l[0]]:l,s=a.domain();if(s.length>2){let e=a.copy();return e.domain([s[0],s[s.length-1]]),e.range(n),a.range(s.map(t=>e(t)))}return a.range(n)}if(void 0!==t||void 0!==r){let e=void 0!==t?t:o[0],d=void 0!==r?r:o[1],n=i?[l[1],l[0]]:l;return a.m().domain([e,d]).range(n)}return null}function generateScales(e,t,r,o,l,a,i=[0,1],d=[0,1],n=100,s=100,c=!1){return{xScale:generateScale({userScale:e,min:r,max:o,dataExtent:i,range:[0,n]}),yScale:generateScale({userScale:t,min:l,max:a,dataExtent:d,range:[0,s],invert:!c})}}var i=r("./src/plots/Plot/index.ts");function CartesianContent({bounds:e,xScale:t,yScale:r,xMin:o,xMax:a,yMin:i,yMax:d,invertYAxis:n=!1,data:s,calculateDomains:c,renderContent:h}){let{contentWidth:b,contentHeight:f}=e,g=(0,l.useMemo)(()=>{let{xDomain:e,yDomain:l}=c(s);return generateScales(t,r,o,a,i,d,e,l,b,f,n)},[c,s,t,r,o,a,i,d,b,f,n]);return h({...e,...g,invertYAxis:n})}var CartesianPlot_CartesianPlot=function CartesianPlot({data:e,calculateDomains:t,renderContent:r,xScale:l,yScale:a,xMin:d,xMax:n,yMin:s,yMax:c,invertYAxis:h,...b}){return(0,o.jsx)(i.A,{...b,renderContent:i=>(0,o.jsx)(CartesianContent,{bounds:i,data:e,calculateDomains:t,renderContent:r,xScale:l,yScale:a,xMin:d,xMax:n,yMin:s,yMax:c,invertYAxis:h})})}},"./src/shapes/Label/index.ts"(e,t,r){let o,l;r.d(t,{A:()=>Label_Label});var a=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),i=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),d=r("./src/components/Tooltip/index.ts"),n=r("./src/components/SvgShape/index.ts");let s=(o=null,l=null,(e,t,r,a)=>(!o&&"u">typeof document&&(l=(o=document.createElement("canvas")).getContext("2d")),l)?(l.font=`${a} ${r}px ${t}`,l.measureText(e).width):e.length*(.6*r)),normalizeLineBreaks=e=>e.replace(/\\n/g,`
`).replace(/\r\n?/g,`
`),getTextLines=(e,t,r,o,l,a,i,d=!1)=>{let measure=e=>s(e,o,l,a),n=l*i,c=r/n,h=n>0?Math.max(0,Math.floor(c+Number.EPSILON*Math.max(1,Math.abs(c)))):0;if(0===h||t<=0)return[];let b=[];for(let r of normalizeLineBreaks(e).split(`
`)){let e=r.trim().split(/\s+/).filter(Boolean),o="";for(let r of e){let e=o?o+" "+r:r;o&&measure(e)>t?(b.push(o),o=r):o=e}b.push(o)}let f=b.slice(0,h);return d?f.map((e,r)=>{if(!(r===f.length-1&&b.length>h)&&measure(e)<=t)return e;if(measure("…")>t)return"";let o=0,l=e.length;for(;o<l;){let r=Math.ceil((o+l)/2);measure(e.slice(0,r)+"…")<=t?o=r:l=r-1}return e.slice(0,o)+"…"}):f},clampDimensions=(e,t,r,o,l,a,i,d)=>{let n=r??e,s=o??t;return void 0!==l&&(n=Math.max(n,l)),void 0!==a&&(n=Math.min(n,a)),void 0!==i&&(s=Math.max(s,i)),void 0!==d&&(s=Math.min(s,d)),{width:n,height:s}};var Label_Label=({id:e,text:t="",x:r=0,y:o=0,width:l,height:c,minWidth:h,maxWidth:b,minHeight:f,maxHeight:g,fontFamily:m="Arial",fontSize:u=12,fontWeight:y="normal",lineHeight:C=1.2,anchor:p="topLeft",fillColor:x="#000",fillOpacity:w,strokeColor:k,strokeWidth:L=0,strokeOpacity:S,opacity:v,ellipsis:W=!1,rotation:R=0,backgroundColor:M="none",backgroundOpacity:T=1,borderOpacity:_=1,borderWidth:j=0,borderRadius:A,borderColor:P,padding:$,css:D,className:z,onClick:O,onContextMenu:B,onDoubleClick:F,onMouseDown:E,onMouseUp:N,onMouseEnter:H,onMouseLeave:Y,onMouseMove:G,onMouseOver:I,onMouseOut:U,onFocus:V,onBlur:J,tooltipContent:X,isTooltipActive:q,tooltipStyle:K={}})=>{let Q=(0,i.useRef)(null),[Z,ee]=(0,i.useState)([t]),[et,er]=(0,i.useState)(null),[eo,el]=(0,i.useState)({width:l??100,height:c??20}),[ea,ei,ed,en]=(e=>{if(void 0===e)return[0,0,0,0];if("number"==typeof e)return[e,e,e,e];let[t,r=t,o=t,l=r]=e;return[t,r,o,l]})($);(0,i.useEffect)(()=>{let e=((e,t,r,o,l)=>{let a=normalizeLineBreaks(e).split(`
`),i=0;for(let e of a)i=Math.max(i,s(e.trim(),t,r,o));return{width:i,height:a.length*r*l}})(t,m,u,y,C),{width:r,height:o}=clampDimensions(e.width+en+ei,e.height+ea+ed,l,c,h,b,f,g),a=Math.max(0,r-en-ei),i=getTextLines(t,a,1/0,m,u,y,C),d=Math.max(e.height,i.length*u*C),n=void 0===c?clampDimensions(r,d+ea+ed,r,void 0,void 0,void 0,f,g).height:o;el({width:r,height:n}),ee(getTextLines(t,a,Math.max(0,n-ea-ed),m,u,y,C,W))},[t,l,c,h,b,f,g,m,u,y,C,W,ea,ei,ed,en]);let es="start";p.includes("Center")||"center"===p?es="middle":p.includes("Right")&&(es="end");let ec=r+en;"middle"===es?ec=r+en+Math.max(0,eo.width-en-ei)/2:"end"===es&&(ec=r+eo.width-ei);let eh=u*C,eb=Z.length*eh,ef=o+ea;if(p.startsWith("center")){let e=Math.max(0,eo.height-ea-ed);ef=o+ea+(e-eb)/2}else p.startsWith("bottom")&&(ef=o+eo.height-eb-ed);let eg=r,em=o;p.includes("Center")||"center"===p?eg=r+eo.width/2:p.includes("Right")&&(eg=r+eo.width),p.startsWith("center")?em=o+eo.height/2:p.startsWith("bottom")&&(em=o+eo.height);let eu=0!==R?`rotate(${R} ${eg} ${em})`:"";return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)("g",{id:e,ref:er,transform:eu,className:z,onClick:O,onContextMenu:B,onDoubleClick:F,onMouseDown:E,onMouseUp:N,onMouseEnter:H,onMouseLeave:Y,onMouseMove:G,onMouseOver:I,onMouseOut:U,onFocus:V,onBlur:J,children:[(M||j>0)&&(0,a.jsx)("rect",{x:r,y:o,width:eo.width,height:eo.height,fill:M||"none",fillOpacity:T,stroke:P||"none",strokeWidth:j,strokeOpacity:_,rx:A,ry:A,opacity:v}),Z.map((e,t)=>(0,a.jsx)(n.A,{as:"text",ref:0===t?Q:void 0,x:ec,y:ef+t*eh,textAnchor:es,alignmentBaseline:"before-edge",fill:x,fillOpacity:w,stroke:k,strokeWidth:L,strokeOpacity:S,opacity:v,fontFamily:m,fontSize:`${u}px`,fontWeight:y,textDecoration:"none",children:e},t))]}),null!=X&&!1!==X&&(0,a.jsx)(d.m,{active:q,anchor:et,tooltipStyle:K,children:X})]})}},"./src/stories/index.ts"(e,t,r){r.d(t,{r:()=>StoryActions});var o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");function StoryActions({label:e,items:t,onSelect:r}){return(0,o.jsxs)("fieldset",{children:[(0,o.jsx)("legend",{children:e}),t.map((e,t)=>(0,o.jsx)("button",{type:"button",onClick:e=>r(t,e),children:e},t))]})}}}]);
//# sourceMappingURL=plots-LabelPlot-LabelPlot-stories.c8c91e85.iframe.bundle.js.map