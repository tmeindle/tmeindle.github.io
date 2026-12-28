"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["z"],{"./src/plots/ScatterPlot/ScatterPlot.stories.tsx"(e,r,a){a.r(r),a.d(r,{BasicScatter:()=>h,CirclesWithInnerRadius:()=>z,CustomShapesExample:()=>C,DifferentShapes:()=>f,InteractiveScatter:()=>x,LogScales:()=>g,ShapeGroups:()=>y,SizeVariation:()=>p,TimeSeriesScatter:()=>u,WithLabelLayer:()=>k,WithScales:()=>m,__namedExportsOrder:()=>S,default:()=>c});var t=a("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs"),s=a("storybook/actions"),i=a("./src/plots/ScatterPlot/index.ts"),o=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");function Template(e){let{width:r,height:a}=e;return(0,o.jsx)("svg",{width:(r??500)+20,height:(a??300)+20,children:(0,o.jsx)(i.A,{...e})})}a("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js");var l=a("./src/stories/index.ts");function InteractiveScatterExample(e){let{width:r,height:a,data:t,config:s}=e;return(0,o.jsxs)("div",{children:[(0,o.jsx)("svg",{width:(r??500)+20,height:(a??300)+20,role:"img","aria-label":"Scatter points by X and Y. Point values and click actions are listed below.",children:(0,o.jsx)(i.A,{...e})}),(0,o.jsx)(l.r,{label:"Activate a scatter point",items:t.map((e,r)=>`Point ${r}: X ${e.x}, Y ${e.y}, ${e.shape??s?.defaultShape??"circle"}`),onSelect:(e,r)=>s?.onClick?.({index:e,event:r})})]})}var n=a("./src/shapes/Label/index.ts");function LabeledScatterPlot(e){let{data:r,width:a,height:t}=e,s=i.j({...e,labelSize:{width:60,height:18}});return(0,o.jsxs)("figure",{children:[(0,o.jsxs)("svg",{width:a,height:t,role:"img","aria-label":"Distance and time",children:[(0,o.jsx)(i.A,{...e}),(0,o.jsx)("g",{pointerEvents:"none","aria-hidden":"true",children:s.map(({index:e,labelProps:r,datum:a})=>(0,o.jsx)(n.A,{...r,text:`(${a.x}, ${a.y})`,fillColor:"#183a61",fontSize:13,ellipsis:!0},e))})]}),(0,o.jsxs)("figcaption",{children:["Distance and time — ",r.map((e,r)=>`Point ${r+1} (${e.x}, ${e.y})`).join(", ")]})]})}let d=(0,s.action)("Point hovered");var c={title:"Plots/ScatterPlot",component:i.A,parameters:{layout:"centered"},tags:["autodocs"]};let h={render:Template,args:{width:500,height:300,padding:20,data:Array.from({length:30},()=>({x:6+448*Math.random(),y:6+248*Math.random()})),config:{defaultSize:6,fillColor:"#3a86ff",strokeColor:"#000",strokeWidth:1}}},f={render:Template,args:{width:500,height:300,padding:20,data:[...Array.from({length:5},(e,r)=>({x:100,y:50*(r+1),shape:"circle",size:8,style:{fillColor:"#3a86ff",innerRadius:r/8}})),...Array.from({length:5},(e,r)=>({x:200,y:50*(r+1),shape:"polygon",size:8,style:{fillColor:"#ff006e",sides:r+3}})),...Array.from({length:5},(e,r)=>({x:300,y:50*(r+1),shape:"star",size:10,style:{fillColor:"#fb5607",sides:r+4,innerRadius:.4}})),...Array.from({length:5},(e,r)=>({x:400,y:50*(r+1),shape:"asterisk",size:10,style:{fillColor:"#80b918",sides:r+3,armWidth:3}}))]}},p={render:Template,args:{width:500,height:300,padding:20,data:Array.from({length:20},()=>{let e=3+12*Math.random();return{x:e+Math.random()*(460-2*e),y:e+Math.random()*(260-2*e),size:e,style:{fillColor:`hsl(${360*Math.random()}, 70%, 60%)`}}})}},y={render:Template,args:{width:500,height:300,padding:20,data:Array.from({length:60},(e,r)=>{let a,t;switch(Math.floor(r/20)){case 0:a="circle",t="#3a86ff";break;case 1:a="star",t="#ff006e";break;default:a="polygon",t="#fb5607"}return{x:8+444*Math.random(),y:8+244*Math.random(),shape:a,style:{fillColor:t}}}),config:{defaultSize:8,strokeColor:"#000",strokeWidth:1}}},m={render:Template,args:{width:500,height:300,padding:[40,20,30,40],data:Array.from({length:50},()=>({x:100*Math.random(),y:100*Math.random(),shape:["circle","polygon","star","asterisk"][Math.floor(4*Math.random())],style:{fillColor:`hsl(${360*Math.random()}, 70%, 60%)`,fillOpacity:.7}})),xScale:t.m().domain([0,100]),yScale:t.m().domain([0,100]),invertYAxis:!0,config:{defaultSize:6,strokeColor:"#000",strokeWidth:1}}},g={render:Template,args:{width:500,height:300,padding:[40,20,30,40],data:Array.from({length:40},()=>({x:10**(3*Math.random()),y:10**(3*Math.random()),shape:["circle","polygon","star"][Math.floor(3*Math.random())],style:{fillColor:`hsl(${360*Math.random()}, 70%, 60%)`,fillOpacity:.7}})),xScale:t.Z().domain([1,1e3]),yScale:t.Z().domain([1,1e3]),invertYAxis:!0,config:{defaultSize:6,strokeColor:"#000",strokeWidth:1}}},u={render:Template,args:{width:500,height:300,padding:[40,20,30,40],data:Array.from({length:50},()=>{let e=new Date(2023,0,1+Math.floor(365*Math.random()));return{x:e.getTime(),y:20+60*Math.random(),shape:Math.random()>.5?"circle":"star",size:5+5*Math.random(),style:{fillColor:6>e.getMonth()?"#3a86ff":"#ff006e",strokeColor:"#000",strokeWidth:1}}}),xScale:t.w().domain([new Date(2023,0,1),new Date(2023,11,31)]),yScale:t.m().domain([0,100]),invertYAxis:!0}},x={render:InteractiveScatterExample,args:{width:500,height:300,padding:20,data:Array.from({length:8},(e,r)=>({x:30+55*r,y:40+r%3*80,shape:["circle","polygon","star","asterisk"][r%4],style:{fillColor:`hsl(${45*r}, 70%, 60%)`,fillOpacity:.6,className:"interactive-iY2eS7J3xd"}})),config:{defaultSize:8,strokeColor:"#000",strokeWidth:1,onMouseEnter:e=>{let{event:r}=e,a=r.target;a.style.transform="scale(1.3)",a.style.fillOpacity="1",d(e)},onMouseLeave:({event:e})=>{let r=e.target;r.style.transform="scale(1)",r.style.fillOpacity="0.6"},onClick:(0,s.action)("Point clicked")}}},C={render:Template,args:{width:500,height:300,padding:30,data:[{x:100,y:75,shape:"polygon",size:15,style:{sides:3,rotation:0,fillColor:"#3a86ff"}},{x:200,y:75,shape:"polygon",size:15,style:{sides:4,rotation:45,fillColor:"#ff006e"}},{x:300,y:75,shape:"polygon",size:15,style:{sides:6,rotation:0,fillColor:"#fb5607"}},{x:400,y:75,shape:"polygon",size:15,style:{sides:8,rotation:0,fillColor:"#80b918"}},{x:100,y:175,shape:"star",size:18,style:{sides:4,innerRadius:.5,fillColor:"#8338ec"}},{x:200,y:175,shape:"star",size:18,style:{sides:5,innerRadius:.4,fillColor:"#ffbe0b"}},{x:300,y:175,shape:"star",size:18,style:{sides:6,innerRadius:.3,fillColor:"#3a0ca3"}},{x:400,y:175,shape:"star",size:18,style:{sides:8,innerRadius:.2,fillColor:"#f72585"}},{x:100,y:275,shape:"asterisk",size:15,style:{sides:3,armWidth:4,fillColor:"#4cc9f0"}},{x:200,y:275,shape:"asterisk",size:15,style:{sides:4,armWidth:4,fillColor:"#f94144"}},{x:300,y:275,shape:"asterisk",size:15,style:{sides:5,armWidth:4,fillColor:"#90be6d"}},{x:400,y:275,shape:"asterisk",size:15,style:{sides:6,armWidth:4,fillColor:"#43aa8b"}}],config:{strokeColor:"#333",strokeWidth:1}}},z={render:Template,args:{width:500,height:300,padding:30,data:[{x:80,y:40,shape:"circle",size:20,style:{fillColor:"#3a86ff"}},{x:180,y:40,shape:"circle",size:20,style:{innerRadius:.3,fillColor:"#3a86ff"}},{x:280,y:40,shape:"circle",size:20,style:{innerRadius:.5,fillColor:"#3a86ff"}},{x:380,y:40,shape:"circle",size:20,style:{innerRadius:.7,fillColor:"#3a86ff"}},{x:80,y:120,shape:"circle",size:20,style:{innerRadius:.4,fillColor:"#ff006e",strokeColor:"#000",strokeWidth:2}},{x:180,y:120,shape:"circle",size:20,style:{innerRadius:.4,fillColor:"#fb5607",strokeColor:"#000",strokeWidth:2}},{x:280,y:120,shape:"circle",size:20,style:{innerRadius:.4,fillColor:"#ffbe0b",strokeColor:"#000",strokeWidth:2}},{x:380,y:120,shape:"circle",size:20,style:{innerRadius:.4,fillColor:"#8338ec",strokeColor:"#000",strokeWidth:2}},{x:80,y:200,shape:"circle",size:12,style:{innerRadius:.5,fillColor:"#06d6a0"}},{x:180,y:200,shape:"circle",size:16,style:{innerRadius:.5,fillColor:"#06d6a0"}},{x:280,y:200,shape:"circle",size:20,style:{innerRadius:.5,fillColor:"#06d6a0"}},{x:380,y:200,shape:"circle",size:24,style:{innerRadius:.5,fillColor:"#06d6a0"}}],config:{strokeColor:"#333",strokeWidth:1}}},k={render:LabeledScatterPlot,args:{width:440,height:240,padding:[12,14,10,22],xMin:0,yMin:0,xMax:10,yMax:10,data:[{x:2,y:3,size:7},{x:4,y:5,size:10},{x:6,y:2,size:12},{x:8,y:7,size:9}],config:{strokeWidth:0,fillColor:"#156e75"}}},S=["BasicScatter","DifferentShapes","SizeVariation","ShapeGroups","WithScales","LogScales","TimeSeriesScatter","InteractiveScatter","CustomShapesExample","CirclesWithInnerRadius","WithLabelLayer"];h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
        shape: 'circle' as const,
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
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 30,
    data: [
      // Row 1: Regular circles vs circles with innerRadius
      { x: 80, y: 40, shape: 'circle', size: 20, style: { fillColor: '#3a86ff' } }, // Regular circle
      { x: 180, y: 40, shape: 'circle', size: 20, style: { innerRadius: 0.3, fillColor: '#3a86ff' } }, // Circle with innerRadius=0.3
      { x: 280, y: 40, shape: 'circle', size: 20, style: { innerRadius: 0.5, fillColor: '#3a86ff' } }, // Circle with innerRadius=0.5
      { x: 380, y: 40, shape: 'circle', size: 20, style: { innerRadius: 0.7, fillColor: '#3a86ff' } }, // Circle with innerRadius=0.7

      // Row 2: Different colors with strokes
      {
        x: 80,
        y: 120,
        shape: 'circle',
        size: 20,
        style: { innerRadius: 0.4, fillColor: '#ff006e', strokeColor: '#000', strokeWidth: 2 },
      },
      {
        x: 180,
        y: 120,
        shape: 'circle',
        size: 20,
        style: { innerRadius: 0.4, fillColor: '#fb5607', strokeColor: '#000', strokeWidth: 2 },
      },
      {
        x: 280,
        y: 120,
        shape: 'circle',
        size: 20,
        style: { innerRadius: 0.4, fillColor: '#ffbe0b', strokeColor: '#000', strokeWidth: 2 },
      },
      {
        x: 380,
        y: 120,
        shape: 'circle',
        size: 20,
        style: { innerRadius: 0.4, fillColor: '#8338ec', strokeColor: '#000', strokeWidth: 2 },
      },

      // Row 3: Varying sizes
      { x: 80, y: 200, shape: 'circle', size: 12, style: { innerRadius: 0.5, fillColor: '#06d6a0' } },
      { x: 180, y: 200, shape: 'circle', size: 16, style: { innerRadius: 0.5, fillColor: '#06d6a0' } },
      { x: 280, y: 200, shape: 'circle', size: 20, style: { innerRadius: 0.5, fillColor: '#06d6a0' } },
      { x: 380, y: 200, shape: 'circle', size: 24, style: { innerRadius: 0.5, fillColor: '#06d6a0' } },
    ],
    config: {
      strokeColor: '#333',
      strokeWidth: 1,
    },
  },
}`,...z.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source}}}},"./src/helpers/transformPoints/transformPoints.ts"(e,r,a){function transformPoint({x:e,y:r},a){let{xScale:t,yScale:s,contentLeft:i,contentTop:o,invertYAxis:l,contentHeight:n}=a,d=r;return s?d=s(r):l&&(d=n-r),{x:i+(t?t(e):e),y:o+d}}function transformPoints(e,r){return e.map(e=>transformPoint(e,r))}function getSeriesDomains(e){let r=1/0,a=-1/0,t=1/0,s=-1/0,i=!1;for(let o of e)for(let e of o)i=!0,r=Math.min(r,e.x),a=Math.max(a,e.x),t=Math.min(t,e.y),s=Math.max(s,e.y);return i?{xDomain:[r,a],yDomain:[t,s]}:{xDomain:[0,1],yDomain:[0,1]}}a.d(r,{},{_:transformPoints,b:getSeriesDomains,v:transformPoint})},"./src/stories/index.ts"(e,r,a){a.d(r,{r:()=>StoryActions,E:()=>i});var t=a("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");function StoryActions({label:e,items:r,onSelect:a}){return(0,t.jsxs)("fieldset",{children:[(0,t.jsx)("legend",{children:e}),r.map((e,r)=>(0,t.jsx)("button",{type:"button",onClick:e=>a(r,e),children:e},r))]})}let s={control:"radio",options:["none","circle","arrow"]},i={curveType:{control:"select",options:["linear","basis","monotoneX","cardinal","catmullRom","natural","step"]},startCap:{...s,name:"Section cap"},endCap:{...s,name:"Label cap"},capSize:{control:{type:"range",min:0,max:12,step:1}}}}}]);