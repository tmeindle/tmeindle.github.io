"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["zi"],{"./src/plots/ScatterPlot/ScatterPlot.stories.tsx"(e,t,a){a.r(t),a.d(t,{BasicScatter:()=>x,CustomShapesExample:()=>w,DifferentShapes:()=>C,InteractiveScatter:()=>v,LogScales:()=>z,Rings:()=>j,SalesAndTargets:()=>u,ShapeGroups:()=>k,SizeVariation:()=>S,TimeSeriesScatter:()=>M,WithLabelLayer:()=>W,WithScales:()=>b,__namedExportsOrder:()=>R,default:()=>g});var r=a("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs"),s=a("storybook/actions"),i=a("./src/plots/ScatterPlot/index.ts"),o=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),l=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js");function Template(e){let{width:t,height:a}=e;return(0,o.jsx)("svg",{width:(t??500)+20,height:(a??300)+20,children:(0,o.jsx)(i.A,{...e})})}var n=a("./src/stories/index.ts");function InteractiveScatterExample(e){let{width:t,height:a,data:r,config:s}=e;return(0,o.jsxs)("div",{children:[(0,o.jsx)("svg",{width:(t??500)+20,height:(a??300)+20,role:"img","aria-label":"Scatter points by X and Y. Point values and click actions are listed below.",children:(0,o.jsx)(i.A,{...e})}),(0,o.jsx)(n.r,{label:"Activate a scatter point",items:r.map((e,t)=>{let a=e.shape??s?.defaultShape??"circle";return`Point ${t}: X ${e.x}, Y ${e.y}, ${"string"==typeof a?a:"symbol"}`}),onSelect:(e,t)=>s?.onClick?.({index:e,event:t})})]})}var d=a("./src/shapes/Label/index.ts");function LabeledScatterPlot(e){let{data:t,width:a,height:r}=e,s=i.j({...e,labelSize:{width:60,height:18}});return(0,o.jsxs)("figure",{children:[(0,o.jsxs)("svg",{width:a,height:r,role:"img","aria-label":"Distance and time",children:[(0,o.jsx)(i.A,{...e}),(0,o.jsx)("g",{pointerEvents:"none","aria-hidden":"true",children:s.map(({index:e,labelProps:t,datum:a})=>(0,o.jsx)(d.A,{...t,text:`(${a.x}, ${a.y})`,fillColor:"#183a61",fontSize:13,ellipsis:!0},e))})]}),(0,o.jsxs)("figcaption",{children:["Distance and time — ",t.map((e,t)=>`Point ${t+1} (${e.x}, ${e.y})`).join(", ")]})]})}var c=a("./node_modules/.pnpm/d3-shape@3.2.1/node_modules/d3-shape/dist/d3-shape.mjs"),h=a("./src/frames/CartesianPlot/index.ts"),p=a("./src/plots/BarGraph/index.ts");let f=r.W().domain(["Jan","Feb","Mar"]),y=[{month:"Mar",actual:55,target:70,shape:c.k},{month:"Jan",actual:40,target:50,shape:c.j}];function SalesLabels(e){let{vertical:t}=e,a=p.y(e);return(0,o.jsx)("g",{pointerEvents:"none","aria-hidden":"true",children:a.map(({index:e,labelProps:a,datum:r})=>(0,o.jsx)(d.A,{...a,text:String(!1===t?r.x:r.y),className:"sales-label",fillColor:"white",fontWeight:700},e))})}function MonthlySales({span:e=300,horizontal:t=!1,invertYAxis:a=!1,onSelect:r}){let[s,d]=(0,l.useState)(0),onClick=e=>{d(e.index),r?.(e)},c=t?{vertical:!1,data:y.map(({month:e,actual:t})=>({y:e,x:t,barWidth:60}))}:{data:y.map(({month:e,actual:t})=>({x:e,y:t,barWidth:60}))},m=y.map(({month:e,target:a,shape:r})=>({...t?{x:a,y:e}:{x:e,y:a},shape:r,size:4})),g=(t?260:e)+28,u=(t?e:260)+24,{month:x,actual:C,target:S}=y[s];return(0,o.jsxs)("figure",{style:{margin:0,fontFamily:"Arial, sans-serif",color:"#183a61"},children:[(0,o.jsx)("figcaption",{children:"Monthly sales and targets, in units. February has no observations."}),(0,o.jsx)("svg",{width:g+14,height:u+18,role:"img","aria-label":"Bars show sales and markers show targets",children:(0,o.jsxs)(h.h,{left:7,top:9,width:g,height:u,padding:[10,12,14,16],invertYAxis:a,...t?{yScale:f,xMin:0,xMax:100}:{xScale:f,yMin:0,yMax:100},axes:[{position:t?"left":"bottom",tickLabelSpace:32,style:{className:"month-axis",tickSize:8}}],children:[(0,o.jsx)(p.A,{...c,className:"sales",config:{fillColor:"#176c82",strokeWidth:0,onClick}}),(0,o.jsx)(SalesLabels,{...c}),(0,o.jsx)(i.A,{data:m,className:"targets",config:{fillColor:"#af4819",onClick}})]})}),(0,o.jsxs)("table",{style:{textAlign:"center"},children:[(0,o.jsx)("thead",{children:(0,o.jsxs)("tr",{children:[(0,o.jsx)("th",{scope:"col",children:"Month"}),(0,o.jsx)("th",{scope:"col",children:"Sales"}),(0,o.jsx)("th",{scope:"col",children:"Target"})]})}),(0,o.jsx)("tbody",{children:f.domain().map(e=>{let t=y.find(t=>t.month===e);return(0,o.jsxs)("tr",{children:[(0,o.jsx)("th",{scope:"row",children:e}),(0,o.jsx)("td",{children:t?.actual??"No data"}),(0,o.jsx)("td",{children:t?.target??"No data"})]},e)})})]}),(0,o.jsxs)("output",{style:{display:"block"},children:[x," sold ",C," units against a target of ",S,"."]}),(0,o.jsx)(n.r,{label:"Select a month",items:y.map(e=>e.month),onSelect:(e,t)=>onClick({index:e,event:t})})]})}let m=(0,s.action)("Point hovered");var g={title:"Plots/ScatterPlot",component:i.A,parameters:{layout:"centered"},tags:["autodocs"]};let u={render:MonthlySales,args:{span:300,horizontal:!1,invertYAxis:!1,onSelect:(0,s.action)("Selected month")},argTypes:{span:{control:{type:"range",min:240,max:600,step:30}}}},x={render:Template,args:{width:500,height:300,padding:20,data:Array.from({length:30},()=>({x:6+448*Math.random(),y:6+248*Math.random()})),config:{defaultSize:6,fillColor:"#3a86ff",strokeColor:"#000",strokeWidth:1}}},C={render:Template,args:{width:500,height:300,padding:20,data:[...Array.from({length:5},(e,t)=>({x:100,y:50*(t+1),shape:"ring",size:8,style:{fillColor:"#3a86ff",innerRadius:t/8}})),...Array.from({length:5},(e,t)=>({x:200,y:50*(t+1),shape:"polygon",size:8,style:{fillColor:"#ff006e",sides:t+3}})),...Array.from({length:5},(e,t)=>({x:300,y:50*(t+1),shape:"star",size:10,style:{fillColor:"#fb5607",sides:t+4,innerRadius:.4}})),...Array.from({length:5},(e,t)=>({x:400,y:50*(t+1),shape:"asterisk",size:10,style:{fillColor:"#80b918",sides:t+3,armWidth:3}}))]}},S={render:Template,args:{width:500,height:300,padding:20,data:Array.from({length:20},()=>{let e=3+12*Math.random();return{x:e+Math.random()*(460-2*e),y:e+Math.random()*(260-2*e),size:e,style:{fillColor:`hsl(${360*Math.random()}, 70%, 60%)`}}})}},k={render:Template,args:{width:500,height:300,padding:20,data:Array.from({length:60},(e,t)=>{let a,r;switch(Math.floor(t/20)){case 0:a="circle",r="#3a86ff";break;case 1:a="star",r="#ff006e";break;default:a="polygon",r="#fb5607"}return{x:8+444*Math.random(),y:8+244*Math.random(),shape:a,style:{fillColor:r}}}),config:{defaultSize:8,strokeColor:"#000",strokeWidth:1}}},b={render:Template,args:{width:500,height:300,padding:[40,20,30,40],data:Array.from({length:50},()=>({x:100*Math.random(),y:100*Math.random(),shape:["circle","polygon","star","asterisk"][Math.floor(4*Math.random())],style:{fillColor:`hsl(${360*Math.random()}, 70%, 60%)`,fillOpacity:.7}})),xScale:r.m().domain([0,100]),yScale:r.m().domain([0,100]),invertYAxis:!0,config:{defaultSize:6,strokeColor:"#000",strokeWidth:1}}},z={render:Template,args:{width:500,height:300,padding:[40,20,30,40],data:Array.from({length:40},()=>({x:10**(3*Math.random()),y:10**(3*Math.random()),shape:["circle","polygon","star"][Math.floor(3*Math.random())],style:{fillColor:`hsl(${360*Math.random()}, 70%, 60%)`,fillOpacity:.7}})),xScale:r.Z().domain([1,1e3]),yScale:r.Z().domain([1,1e3]),invertYAxis:!0,config:{defaultSize:6,strokeColor:"#000",strokeWidth:1}}},M={render:Template,args:{width:500,height:300,padding:[40,20,30,40],data:Array.from({length:50},()=>{let e=new Date(2023,0,1+Math.floor(365*Math.random()));return{x:e.getTime(),y:20+60*Math.random(),shape:Math.random()>.5?"circle":"star",size:5+5*Math.random(),style:{fillColor:6>e.getMonth()?"#3a86ff":"#ff006e",strokeColor:"#000",strokeWidth:1}}}),xScale:r.w().domain([new Date(2023,0,1),new Date(2023,11,31)]),yScale:r.m().domain([0,100]),invertYAxis:!0}},v={render:InteractiveScatterExample,args:{width:500,height:300,padding:20,data:Array.from({length:8},(e,t)=>({x:30+55*t,y:40+t%3*80,shape:["circle","polygon","star","asterisk"][t%4],style:{fillColor:`hsl(${45*t}, 70%, 60%)`,fillOpacity:.6,className:"interactive-iY2eS7J3xd"}})),config:{defaultSize:8,strokeColor:"#000",strokeWidth:1,onMouseEnter:e=>{let{event:t}=e,a=t.target;a.style.transform="scale(1.3)",a.style.fillOpacity="1",m(e)},onMouseLeave:({event:e})=>{let t=e.target;t.style.transform="scale(1)",t.style.fillOpacity="0.6"},onClick:(0,s.action)("Point clicked")}}},w={render:Template,args:{width:500,height:300,padding:30,data:[{x:100,y:75,shape:"polygon",size:15,style:{sides:3,rotation:0,fillColor:"#3a86ff"}},{x:200,y:75,shape:"polygon",size:15,style:{sides:4,rotation:45,fillColor:"#ff006e"}},{x:300,y:75,shape:"polygon",size:15,style:{sides:6,rotation:0,fillColor:"#fb5607"}},{x:400,y:75,shape:"polygon",size:15,style:{sides:8,rotation:0,fillColor:"#80b918"}},{x:100,y:175,shape:"star",size:18,style:{sides:4,innerRadius:.5,fillColor:"#8338ec"}},{x:200,y:175,shape:"star",size:18,style:{sides:5,innerRadius:.4,fillColor:"#ffbe0b"}},{x:300,y:175,shape:"star",size:18,style:{sides:6,innerRadius:.3,fillColor:"#3a0ca3"}},{x:400,y:175,shape:"star",size:18,style:{sides:8,innerRadius:.2,fillColor:"#f72585"}},{x:100,y:275,shape:"asterisk",size:15,style:{sides:3,armWidth:4,fillColor:"#4cc9f0"}},{x:200,y:275,shape:"asterisk",size:15,style:{sides:4,armWidth:4,fillColor:"#f94144"}},{x:300,y:275,shape:"asterisk",size:15,style:{sides:5,armWidth:4,fillColor:"#90be6d"}},{x:400,y:275,shape:"asterisk",size:15,style:{sides:6,armWidth:4,fillColor:"#43aa8b"}}],config:{strokeColor:"#333",strokeWidth:1}}},j={render:Template,args:{width:500,height:300,padding:30,data:[{x:80,y:40,shape:"circle",size:20,style:{fillColor:"#3a86ff"}},{x:180,y:40,shape:"ring",size:20,style:{innerRadius:.3,fillColor:"#3a86ff"}},{x:280,y:40,shape:"ring",size:20,style:{innerRadius:.5,fillColor:"#3a86ff"}},{x:380,y:40,shape:"ring",size:20,style:{innerRadius:.7,fillColor:"#3a86ff"}},{x:80,y:120,shape:"ring",size:20,style:{innerRadius:.4,fillColor:"#ff006e",strokeColor:"#000",strokeWidth:2}},{x:180,y:120,shape:"ring",size:20,style:{innerRadius:.4,fillColor:"#fb5607",strokeColor:"#000",strokeWidth:2}},{x:280,y:120,shape:"ring",size:20,style:{innerRadius:.4,fillColor:"#ffbe0b",strokeColor:"#000",strokeWidth:2}},{x:380,y:120,shape:"ring",size:20,style:{innerRadius:.4,fillColor:"#8338ec",strokeColor:"#000",strokeWidth:2}},{x:80,y:200,shape:"ring",size:12,style:{innerRadius:.5,fillColor:"#06d6a0"}},{x:180,y:200,shape:"ring",size:16,style:{innerRadius:.5,fillColor:"#06d6a0"}},{x:280,y:200,shape:"ring",size:20,style:{innerRadius:.5,fillColor:"#06d6a0"}},{x:380,y:200,shape:"ring",size:24,style:{innerRadius:.5,fillColor:"#06d6a0"}}],config:{strokeColor:"#333",strokeWidth:1}}},W={render:LabeledScatterPlot,args:{width:440,height:240,padding:[12,14,10,22],xMin:0,yMin:0,xMax:10,yMax:10,data:[{x:2,y:3,size:7},{x:4,y:5,size:10},{x:6,y:2,size:12},{x:8,y:7,size:9}],config:{strokeWidth:0,fillColor:"#156e75"}}},R=["SalesAndTargets","BasicScatter","DifferentShapes","SizeVariation","ShapeGroups","WithScales","LogScales","TimeSeriesScatter","InteractiveScatter","CustomShapesExample","Rings","WithLabelLayer"];u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: MonthlySales,
  args: { span: 300, horizontal: false, invertYAxis: false, onSelect: action('Selected month') },
  argTypes: { span: { control: { type: 'range', min: 240, max: 600, step: 30 } } },
}`,...u.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: Array.from({ length: 30 }, () => ({
      x: 6 + Math.random() * (460 - 12),
      y: 6 + Math.random() * (260 - 12),
    })),
    config: {
      defaultSize: 6,
      fillColor: '#3a86ff',
      strokeColor: '#000',
      strokeWidth: 1,
    },
  },
}`,...x.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: [
      // Circles
      ...Array.from({ length: 5 }, (_, i) => ({
        x: 100,
        y: 50 * (i + 1),
        shape: 'ring' as const,
        size: 8,
        style: { fillColor: '#3a86ff', innerRadius: i / 8 },
      })),

      // Polygons
      ...Array.from({ length: 5 }, (_, i) => ({
        x: 200,
        y: 50 * (i + 1),
        shape: 'polygon' as const,
        size: 8,
        style: {
          fillColor: '#ff006e',
          sides: i + 3, // 3 to 7 sides
        },
      })),

      // Stars
      ...Array.from({ length: 5 }, (_, i) => ({
        x: 300,
        y: 50 * (i + 1),
        shape: 'star' as const,
        size: 10,
        style: {
          fillColor: '#fb5607',
          sides: i + 4, // 4 to 8 points
          innerRadius: 0.4,
        },
      })),

      // Asterisks
      ...Array.from({ length: 5 }, (_, i) => ({
        x: 400,
        y: 50 * (i + 1),
        shape: 'asterisk' as const,
        size: 10,
        style: {
          fillColor: '#80b918',
          sides: i + 3, // 3 to 7 sides
          armWidth: 3,
        },
      })),
    ],
  },
}`,...C.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: Array.from({ length: 20 }, () => {
      const size = 3 + Math.random() * 12;
      return {
        x: size + Math.random() * (460 - 2 * size),
        y: size + Math.random() * (260 - 2 * size),
        size,
        style: { fillColor: \`hsl($\{Math.random() * 360}, 70%, 60%)\` },
      };
    }),
  },
}`,...S.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: Array.from({ length: 60 }, (_, i) => {
      // Determine category (0-2)
      const category = Math.floor(i / 20);

      // Pick shape based on category
      let shape: 'circle' | 'star' | 'polygon';
      let fillColor: string;

      switch (category) {
        case 0:
          shape = 'circle';
          fillColor = '#3a86ff';
          break;
        case 1:
          shape = 'star';
          fillColor = '#ff006e';
          break;
        case 2:
        default:
          shape = 'polygon';
          fillColor = '#fb5607';
          break;
      }

      return {
        x: 8 + Math.random() * (460 - 16),
        y: 8 + Math.random() * (260 - 16),
        shape,
        style: { fillColor },
      };
    }),
    config: {
      defaultSize: 8,
      strokeColor: '#000',
      strokeWidth: 1,
    },
  },
}`,...k.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [40, 20, 30, 40], // top, right, bottom, left
    data: Array.from({ length: 50 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      shape: (['circle', 'polygon', 'star', 'asterisk'] as const)[Math.floor(Math.random() * 4)],
      style: {
        fillColor: \`hsl($\{Math.random() * 360}, 70%, 60%)\`,
        fillOpacity: 0.7,
      },
    })),
    xScale: scaleLinear().domain([0, 100]),
    yScale: scaleLinear().domain([0, 100]),
    invertYAxis: true,
    config: {
      defaultSize: 6,
      strokeColor: '#000',
      strokeWidth: 1,
    },
  },
}`,...b.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [40, 20, 30, 40], // top, right, bottom, left
    data: Array.from({ length: 40 }, () => ({
      x: 10 ** (Math.random() * 3), // Values between 1 and 1000
      y: 10 ** (Math.random() * 3),
      shape: (['circle', 'polygon', 'star'] as const)[Math.floor(Math.random() * 3)],
      style: {
        fillColor: \`hsl($\{Math.random() * 360}, 70%, 60%)\`,
        fillOpacity: 0.7,
      },
    })),
    xScale: scaleLog().domain([1, 1000]),
    yScale: scaleLog().domain([1, 1000]),
    invertYAxis: true,
    config: {
      defaultSize: 6,
      strokeColor: '#000',
      strokeWidth: 1,
    },
  },
}`,...z.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [40, 20, 30, 40], // top, right, bottom, left
    data: Array.from({ length: 50 }, () => {
      // Random date in 2023
      const date = new Date(2023, 0, 1 + Math.floor(Math.random() * 365));

      return {
        x: date.getTime(),
        y: 20 + Math.random() * 60, // Value between 20 and 80
        shape: Math.random() > 0.5 ? 'circle' : 'star',
        size: 5 + Math.random() * 5,
        style: {
          fillColor: date.getMonth() < 6 ? '#3a86ff' : '#ff006e', // Different colors for first and second half of year
          strokeColor: '#000',
          strokeWidth: 1,
        },
      };
    }),
    xScale: scaleTime().domain([new Date(2023, 0, 1), new Date(2023, 11, 31)]),
    yScale: scaleLinear().domain([0, 100]),
    invertYAxis: true,
  },
}`,...M.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: InteractiveScatterExample,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: Array.from({ length: 8 }, (_, i) => ({
      x: 30 + i * 55,
      y: 40 + (i % 3) * 80,
      shape: (['circle', 'polygon', 'star', 'asterisk'] as const)[i % 4],
      style: {
        fillColor: \`hsl($\{i * 45}, 70%, 60%)\`,
        fillOpacity: 0.6,
        className: styles.interactive,
      },
    })),
    config: {
      defaultSize: 8,
      strokeColor: '#000',
      strokeWidth: 1,
      onMouseEnter: (payload) => {
        const { event } = payload;
        const target = event.target as SVGElement;
        target.style.transform = 'scale(1.3)';
        target.style.fillOpacity = '1';
        logPointHover(payload);
      },
      onMouseLeave: ({ event }) => {
        const target = event.target as SVGElement;
        target.style.transform = 'scale(1)';
        target.style.fillOpacity = '0.6';
      },
      onClick: action('Point clicked'),
    },
  },
}`,...v.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 30,
    data: [
      // Custom polygon examples
      { x: 100, y: 75, shape: 'polygon', size: 15, style: { sides: 3, rotation: 0, fillColor: '#3a86ff' } }, // Triangle
      { x: 200, y: 75, shape: 'polygon', size: 15, style: { sides: 4, rotation: 45, fillColor: '#ff006e' } }, // Diamond
      { x: 300, y: 75, shape: 'polygon', size: 15, style: { sides: 6, rotation: 0, fillColor: '#fb5607' } }, // Hexagon
      { x: 400, y: 75, shape: 'polygon', size: 15, style: { sides: 8, rotation: 0, fillColor: '#80b918' } }, // Octagon

      // Custom star examples
      { x: 100, y: 175, shape: 'star', size: 18, style: { sides: 4, innerRadius: 0.5, fillColor: '#8338ec' } }, // 4-point star
      { x: 200, y: 175, shape: 'star', size: 18, style: { sides: 5, innerRadius: 0.4, fillColor: '#ffbe0b' } }, // 5-point star
      { x: 300, y: 175, shape: 'star', size: 18, style: { sides: 6, innerRadius: 0.3, fillColor: '#3a0ca3' } }, // 6-point star
      { x: 400, y: 175, shape: 'star', size: 18, style: { sides: 8, innerRadius: 0.2, fillColor: '#f72585' } }, // 8-point star

      // Custom asterisk examples
      { x: 100, y: 275, shape: 'asterisk', size: 15, style: { sides: 3, armWidth: 4, fillColor: '#4cc9f0' } },
      { x: 200, y: 275, shape: 'asterisk', size: 15, style: { sides: 4, armWidth: 4, fillColor: '#f94144' } },
      { x: 300, y: 275, shape: 'asterisk', size: 15, style: { sides: 5, armWidth: 4, fillColor: '#90be6d' } },
      { x: 400, y: 275, shape: 'asterisk', size: 15, style: { sides: 6, armWidth: 4, fillColor: '#43aa8b' } },
    ],
    config: {
      strokeColor: '#333',
      strokeWidth: 1,
    },
  },
}`,...w.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 30,
    data: [
      // Row 1: Solid circle and rings
      { x: 80, y: 40, shape: 'circle', size: 20, style: { fillColor: '#3a86ff' } }, // Regular circle
      { x: 180, y: 40, shape: 'ring', size: 20, style: { innerRadius: 0.3, fillColor: '#3a86ff' } },
      { x: 280, y: 40, shape: 'ring', size: 20, style: { innerRadius: 0.5, fillColor: '#3a86ff' } },
      { x: 380, y: 40, shape: 'ring', size: 20, style: { innerRadius: 0.7, fillColor: '#3a86ff' } },

      // Row 2: Different colors with strokes
      {
        x: 80,
        y: 120,
        shape: 'ring',
        size: 20,
        style: { innerRadius: 0.4, fillColor: '#ff006e', strokeColor: '#000', strokeWidth: 2 },
      },
      {
        x: 180,
        y: 120,
        shape: 'ring',
        size: 20,
        style: { innerRadius: 0.4, fillColor: '#fb5607', strokeColor: '#000', strokeWidth: 2 },
      },
      {
        x: 280,
        y: 120,
        shape: 'ring',
        size: 20,
        style: { innerRadius: 0.4, fillColor: '#ffbe0b', strokeColor: '#000', strokeWidth: 2 },
      },
      {
        x: 380,
        y: 120,
        shape: 'ring',
        size: 20,
        style: { innerRadius: 0.4, fillColor: '#8338ec', strokeColor: '#000', strokeWidth: 2 },
      },

      // Row 3: Varying sizes
      { x: 80, y: 200, shape: 'ring', size: 12, style: { innerRadius: 0.5, fillColor: '#06d6a0' } },
      { x: 180, y: 200, shape: 'ring', size: 16, style: { innerRadius: 0.5, fillColor: '#06d6a0' } },
      { x: 280, y: 200, shape: 'ring', size: 20, style: { innerRadius: 0.5, fillColor: '#06d6a0' } },
      { x: 380, y: 200, shape: 'ring', size: 24, style: { innerRadius: 0.5, fillColor: '#06d6a0' } },
    ],
    config: {
      strokeColor: '#333',
      strokeWidth: 1,
    },
  },
}`,...j.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: LabeledScatterPlot,
  args: {
    width: 440,
    height: 240,
    padding: [12, 14, 10, 22],
    xMin: 0,
    yMin: 0,
    xMax: 10,
    yMax: 10,
    data: [
      { x: 2, y: 3, size: 7 },
      { x: 4, y: 5, size: 10 },
      { x: 6, y: 2, size: 12 },
      { x: 8, y: 7, size: 9 },
    ],
    config: { strokeWidth: 0, fillColor: '#156e75' },
  },
}`,...W.parameters?.docs?.source}}}},"./src/helpers/getBarBounds/getBarBounds.ts"(e,t,a){function getBarBounds(e,t,a,r,s){let i=Math.min(r,s),o=Math.abs(s-r);return e?{left:t,top:i,width:a,height:o}:{left:i,top:t,width:o,height:a}}a.d(t,{},{h:getBarBounds})},"./src/helpers/getBarStyle/getBarStyle.ts"(e,t,a){var r=a("./src/helpers/propertyUtils/propertyUtils.ts");function getBarStyle(e,t,a,s){let i=e?.borderRadius??t?.borderRadius;return{fillColor:e?.fillColor??t?.fillColor,fillOpacity:e?.fillOpacity??t?.fillOpacity,strokeColor:e?.strokeColor??t?.strokeColor,strokeWidth:e?.strokeWidth??t?.strokeWidth,strokeOpacity:e?.strokeOpacity??t?.strokeOpacity,strokeDasharray:e?.strokeDasharray??t?.strokeDasharray,opacity:e?.opacity??t?.opacity,className:e?.className??t?.className,borderRadius:a<0&&void 0!==i?r.J({borderRadius:r.S(i),invertY:s,invertX:!s}):i}}a.d(t,{},{L:getBarStyle})},"./src/hooks/useBarIntervals/index.ts"(e,t,a){a.d(t,{Y:()=>getBarIntervalBounds,n:()=>getSlotSpan,L:()=>useBarIntervals});var r=a("./src/frames/CartesianPlot/index.ts"),s=a("./src/helpers/getBarBounds/getBarBounds.ts"),i=a("./src/helpers/scales/scales.ts");function getBarSpan(e,t,a,r){if(i.$(e)&&!i.O(e))throw TypeError(`Bars require a band scale on the ${r} axis instead of a point scale`);if(void 0!==a&&(!Number.isFinite(a)||a<0))throw RangeError("barWidth must be finite and nonnegative");let s=i.a(e,t,r);if(void 0===s)return;if(i.O(e)){let t=e.bandwidth(),r=Math.min(a??t,t);return{start:s+(t-r)/2,width:r}}if("number"!=typeof t)throw TypeError(`The ${r} axis requires a numeric bar position`);let o=i.a(e,t+(a??1),r);return{start:Math.min(s,o),width:Math.abs(o-s)}}function getSlotSpan(e,t,{index:a,count:r,gap:s}){let i=r>1?Math.min(s,t/(r-1)):0,o=Math.max(0,(t-(r-1)*i)/r);return{start:e+a*(o+i),width:o}}function extent(e,t,a){if(!e.length)return[0,1];let r=1/0,s=-1/0;for(let i of e){let e=t?getBarSpan(null,i.category,i.barWidth,a):void 0,o=e?e.start:i.start,l=e?e.start+e.width:i.end;r=Math.min(r,o,l),s=Math.max(s,o,l)}return[r,s]}function useBarIntervals(e,t){let a,o,l=!1!==e.vertical,n=l?"x":"y",d=l?"y":"x",c=l?e.xScale:e.yScale,{xScale:h,yScale:p,contentHeight:f,contentLeft:y,contentTop:m,invertYAxis:g}=r.j({...e,data:t,categorical:n,calculateDomains:(e,t)=>{let a=i.O(c)?e.filter(e=>void 0!==i.a(c,e.category,n)):e;return{xDomain:t.x?extent(a,l,"x"):void 0,yDomain:t.y?extent(a,!l,"y"):void 0}}}),u=l?h:p,x=l?p:h;if(i.$(x))throw TypeError("Bars require a numeric value axis");if(i.$(u)&&!i.O(u))throw TypeError(`Bars require a band scale on the ${n} axis instead of a point scale`);let C=!p&&g,project=e=>{let t=i.a(x,e,d);return l&&C?f-t:t},S=i.O(u)&&0===u.bandwidth(),k=[];for(let e of t)if(a&&e.category===a.category&&e.barWidth===a.barWidth||(o=getBarSpan(u,e.category,e.barWidth,n),a=e),o&&!S){let t=e.slot?getSlotSpan(o.start,o.width,e.slot):o,a=!l&&C?f-t.start-t.width:t.start,r=project(e.start),i=project(e.end),n=s.h(l,a,t.width,r,i);k.push({...e,...n,left:n.left+y,top:n.top+m,endPosition:i+(l?m:y)})}return k}function getBarIntervalBounds(e,t){let a=!1!==e.vertical,r=a?e.xScale:e.yScale;return t.map(e=>{if(i.$(r))return e;let t=getBarSpan(null,e.category,e.barWidth,a?"x":"y");return{...e,...s.h(a,t.start,t.width,e.start,e.end)}})}},"./src/plots/BarGraph/index.ts"(e,t,a){a.d(t,{A:()=>BarGraph,E:()=>getBarLayout,y:()=>useBarLabels});var r=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=a("./src/plots/RectPlot/index.ts"),i=a("./src/hooks/useBarIntervals/index.ts");function getBarIntervals(e){let t=!1!==e.vertical;return e.data.map((a,r)=>{let s=t?a.x:a.y,i=t?a.y:a.x;if("number"!=typeof i||!Number.isFinite(i))throw RangeError(`BarGraph requires a finite ${t?"y":"x"} value, received ${i}`);let o=a.barWidth??e.config?.defaultBarWidth;return{datum:a,index:r,category:s,barWidth:o,value:i,start:0,end:i}})}function getBarLayout(e){return i.Y(e,getBarIntervals(e))}var o=a("./src/helpers/getBarStyle/getBarStyle.ts");let l={strokeColor:"black",strokeWidth:1,fillColor:"#3a86ff"};function BarGraph(e){let{config:t,vertical:a=!0}=e,n=i.L(e,getBarIntervals(e)).map(e=>({...e,style:o.L(e.datum.style,t,e.value,a)}));return(0,r.jsx)(s._,{...e,data:n,config:{...l,...t}})}var n=a("./src/helpers/getRectLabel/getRectLabel.ts");function useBarLabels(e){return i.L(e,getBarIntervals(e)).filter(({width:e,height:t})=>e>0&&t>0).map(t=>n.j(t,e))}},"./src/plots/ScatterPlot/index.ts"(e,t,a){a.d(t,{A:()=>ScatterPlot_ScatterPlot,j:()=>useScatterLabels,C:()=>l.C});var r=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=a("./src/frames/CartesianPlot/index.ts"),i=a("./src/shapes/Symbol/index.ts"),o=a("./src/types/events/events.ts"),l=a("./src/plots/ScatterPlot/useScatterLayout/index.ts"),ScatterPlot_ScatterPlot=function ScatterPlot(e){let{config:t={}}=e,a=l.C(e);return(0,r.jsx)(s.A,{...e,children:a.map(({datum:e,index:a,x:s,y:l,radius:n})=>(0,r.jsx)(i.A,{cx:s,cy:l,radius:n,...i.R(e,t,"#3366CC"),...o.h(t,a)},a))})};function useScatterLabels(e){let{left:t=0,top:a=0,gap:r=4,labelSize:s}=e;return l.C(e).flatMap(e=>{let{datum:i,index:o,x:l,y:n,radius:d}=e;if(!(d>0))return[];let{width:c,height:h}="function"==typeof s?s(e):s;return c>0&&h>0?{datum:i,index:o,labelProps:{x:t+l-c/2,y:a+n-d-r-h,width:c,height:h,anchor:"center"}}:[]})}},"./src/plots/ScatterPlot/useScatterLayout/index.ts"(e,t,a){a.d(t,{y:()=>calculateScatterDomains,C:()=>useScatterLayout});var r=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=a("./src/frames/CartesianPlot/index.ts"),i=a("./src/helpers/transformPoints/transformPoints.ts");function calculateScatterDomains(e,t,a){return i.b([e],t,a)}function useScatterLayout(e){let{xScale:t,yScale:a}=e,o=(0,r.useCallback)((e,r)=>calculateScatterDomains(e,r,{xScale:t,yScale:a}),[t,a]),l=s.j({...e,categorical:"both",calculateDomains:o});return e.data.flatMap((t,a)=>{let r=i.v(t,l);if(!r)return[];let s=t.size??e.config?.defaultSize??10;if(!Number.isFinite(s)||s<0)throw RangeError("ScatterPlot size must be finite and nonnegative");return{datum:t,index:a,...r,radius:s}})}}}]);