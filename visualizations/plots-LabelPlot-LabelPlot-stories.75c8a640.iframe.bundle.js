"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["v4"],{"./src/plots/LabelPlot/LabelPlot.stories.tsx"(e,r,o){o.r(r),o.d(r,{BasicLabels:()=>c,DataLabels:()=>u,GridOfLabels:()=>h,InteractiveLabels:()=>C,LabeledScatterPlot:()=>p,MeetingSchedule:()=>s,MultiLineLabels:()=>f,TimeSeriesLabels:()=>y,WithDifferentAnchors:()=>b,WithRotation:()=>g,WithScales:()=>m,__namedExportsOrder:()=>x,default:()=>n});var t=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),a=o("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs"),l=o("storybook/actions"),i=o("./src/plots/LabelPlot/index.ts");function Template(e){let{width:r,height:o}=e;return(0,t.jsx)("svg",{width:(r??500)+20,height:(o??300)+20,children:(0,t.jsx)(i.A,{...e})})}o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js");var d=o("./src/stories/index.ts"),n={title:"Plots/LabelPlot",component:i.A,parameters:{layout:"centered"},tags:["autodocs"]};let s={render:Template,args:{width:380,height:150,padding:24,xScale:a.W().domain(["Mon","Tue","Wed"]),yScale:a.h().domain(["Morning","Afternoon"]),invertYAxis:!0,data:[{x:"Mon",y:"Morning",label:"Planning"},{x:"Tue",y:"Afternoon",label:"Review"},{x:"Wed",y:"Morning",label:"Workshop"}],config:{backgroundColor:"#e3eff5",padding:8,borderRadius:4}}},c={render:Template,args:{width:500,height:300,padding:20,data:[{x:50,y:50,label:"Hello World",style:{fillColor:"#3a86ff",fontSize:16,width:100,height:30,backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1,borderRadius:4}},{x:200,y:100,label:"Positioned Label",style:{fillColor:"#ff006e",fontSize:14,width:120,height:40,backgroundColor:"#f8f9fa",borderColor:"#dee2e6",borderWidth:1,borderRadius:4}},{x:350,y:200,label:"Another Label",style:{fillColor:"#80b918",fontSize:18,fontWeight:"bold",width:130,height:50,backgroundColor:"#e9ecef",borderColor:"#adb5bd",borderWidth:2,borderRadius:8}}]}},h={render:Template,args:{width:500,height:300,padding:20,data:Array.from({length:12},(e,r)=>{let o=Math.floor(r/4);return{x:r%4*120+60,y:90*o+45,label:`Label ${r+1}`,style:{fillColor:`hsl(${30*r%360}, 70%, 60%)`,fontSize:12,width:80,height:30,backgroundColor:"#f8f9fa",borderColor:"#dee2e6",borderWidth:1,borderRadius:4}}})}},b={render:Template,args:{width:500,height:300,padding:20,config:{width:100,height:20},data:[{x:100,y:50,label:"Top Left",style:{anchor:"topLeft",fillColor:"#3a86ff",backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1}},{x:250,y:50,label:"Top Center",style:{anchor:"topCenter",fillColor:"#ff006e",backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1}},{x:400,y:50,label:"Top Right",style:{anchor:"topRight",fillColor:"#fb5607",backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1}},{x:100,y:150,label:"Center Left",style:{anchor:"centerLeft",fillColor:"#3a86ff",backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1}},{x:250,y:150,label:"Center",style:{anchor:"center",fillColor:"#ff006e",backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1}},{x:400,y:150,label:"Center Right",style:{anchor:"centerRight",fillColor:"#fb5607",backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1}},{x:100,y:250,label:"Bottom Left",style:{anchor:"bottomLeft",fillColor:"#3a86ff",backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1}},{x:250,y:250,label:"Bottom Center",style:{anchor:"bottomCenter",fillColor:"#ff006e",backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1}},{x:400,y:250,label:"Bottom Right",style:{anchor:"bottomRight",fillColor:"#fb5607",backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1}}]}},f={render:Template,args:{width:500,height:300,padding:20,data:[{x:120,y:80,label:"This is a multiline label that will wrap to fit the given width",style:{fillColor:"#3a86ff",width:150,height:80,backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1,borderRadius:4}},{x:350,y:80,label:"This label has a line height setting to adjust spacing between lines",style:{fillColor:"#ff006e",width:130,height:80,lineHeight:1.5,backgroundColor:"#f8f9fa",borderColor:"#dee2e6",borderWidth:1,borderRadius:4}},{x:120,y:200,label:"This label will be truncated if it doesn't fit the allocated space",style:{fillColor:"#80b918",width:150,height:40,truncate:!0,backgroundColor:"#e9ecef",borderColor:"#adb5bd",borderWidth:1,borderRadius:4}},{x:350,y:200,label:[{text:"Sales ",fontWeight:700},{text:"this month"},{text:`
+14%`,fillColor:"#08776f"}],style:{fillColor:"#8338ec",width:130,height:40,backgroundColor:"#f8f9fa",borderColor:"#dee2e6",borderWidth:1,borderRadius:4}}]}},g={render:Template,args:{width:500,height:300,padding:20,data:[{x:100,y:150,label:"Rotated 45°",style:{fillColor:"#3a86ff",anchor:"center",rotation:45,width:120,height:40,backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1,borderRadius:4}},{x:250,y:150,label:"Rotated 90°",style:{fillColor:"#ff006e",anchor:"center",rotation:90,width:120,height:40,backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1,borderRadius:4}},{x:400,y:150,label:"Rotated -30°",style:{fillColor:"#fb5607",anchor:"center",rotation:-30,width:120,height:40,backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1,borderRadius:4}}]}},m={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:Array.from({length:10},(e,r)=>({x:r,y:100*Math.random(),label:`Point ${r+1}`,style:{fillColor:`hsl(${36*r%360}, 70%, 60%)`,anchor:"centerLeft",width:80,height:30,backgroundColor:"white",borderColor:"#dee2e6",borderWidth:1,borderRadius:4}})),xScale:a.m().domain([0,9]),yScale:a.m().domain([0,100])}},u={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x:0,y:65,label:"65",style:{anchor:"bottomCenter",fillColor:"#3a86ff"}},{x:1,y:42,label:"42",style:{anchor:"bottomCenter",fillColor:"#ff006e"}},{x:2,y:78,label:"78",style:{anchor:"bottomCenter",fillColor:"#fb5607"}},{x:3,y:34,label:"34",style:{anchor:"bottomCenter",fillColor:"#80b918"}},{x:4,y:56,label:"56",style:{anchor:"bottomCenter",fillColor:"#8338ec"}},{x:5,y:89,label:"89",style:{anchor:"bottomCenter",fillColor:"#ffbe0b"}}],xScale:a.m().domain([0,6]),yScale:a.m().domain([0,100]),invertYAxis:!0}},y={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:Array.from({length:12},(e,r)=>{let o=new Date(2023,r,1),t=50+50*Math.random();return{x:o.getTime(),y:t,label:`${o.toLocaleString("default",{month:"short"})}: ${t.toFixed(1)}`,style:{anchor:"bottomCenter",fontSize:10,width:60,height:20}}}),xScale:a.w().domain([new Date(2023,0,1),new Date(2023,11,31)]),yScale:a.m().domain([0,100]),invertYAxis:!0}},C={render:e=>(0,t.jsxs)("div",{children:[(0,t.jsx)("svg",{width:e.width,height:e.height,role:"img","aria-label":"Nine colored labels. Use the label actions to activate each label.",children:(0,t.jsx)(i.A,{...e})}),(0,t.jsx)(d.r,{label:"Label actions",items:e.data.map(({label:e})=>"string"==typeof e?e:e.map(e=>e.text).join("")),onSelect:(r,o)=>e.config?.onClick?.({index:r,event:o})})]}),args:{width:500,height:300,padding:20,data:Array.from({length:9},(e,r)=>{let o=Math.floor(r/3);return{x:r%3*150+75,y:80*o+50,label:`Click me ${r+1}`,style:{fillColor:"#333",backgroundColor:["#3a86ff","#ff006e","#fb5607","#80b918","#8338ec","#ffbe0b","#3a0ca3","#f72585","#4cc9f0"][r],width:100,height:40,borderRadius:8,className:"interactive-CdIJeV6egX"}}}),config:{onMouseEnter:({event:e})=>{let r=e.target;r.style.transform="scale(1.05)",r.style.filter="brightness(1.1)"},onMouseLeave:({event:e})=>{let r=e.target;r.style.transform="scale(1)",r.style.filter="none"},onClick:(0,l.action)("Label clicked")}}},p={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:Array.from({length:15},()=>{let e=100*Math.random(),r=100*Math.random();return{x:e,y:r,label:`(${e.toFixed(1)}, ${r.toFixed(1)})`,style:{fontSize:10,anchor:"topLeft",fillColor:"#333",backgroundColor:"rgba(255, 255, 255, 0.8)",borderColor:"#dee2e6",borderWidth:1,borderRadius:2,width:70,height:20}}}),xScale:a.m().domain([0,100]),yScale:a.m().domain([0,100]),invertYAxis:!0}},x=["MeetingSchedule","BasicLabels","GridOfLabels","WithDifferentAnchors","MultiLineLabels","WithRotation","WithScales","DataLabels","TimeSeriesLabels","InteractiveLabels","LabeledScatterPlot"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 380,
    height: 150,
    padding: 24,
    xScale: scaleBand<CategoryKey>().domain(['Mon', 'Tue', 'Wed']),
    yScale: scalePoint<CategoryKey>().domain(['Morning', 'Afternoon']),
    invertYAxis: true,
    data: [
      { x: 'Mon', y: 'Morning', label: 'Planning' },
      { x: 'Tue', y: 'Afternoon', label: 'Review' },
      { x: 'Wed', y: 'Morning', label: 'Workshop' },
    ],
    config: { backgroundColor: '#e3eff5', padding: 8, borderRadius: 4 },
  },
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: [
      {
        x: 50,
        y: 50,
        label: 'Hello World',
        style: {
          fillColor: '#3a86ff',
          fontSize: 16,
          width: 100,
          height: 30,
          backgroundColor: '#e9ecef',
          borderColor: '#ced4da',
          borderWidth: 1,
          borderRadius: 4,
        },
      },
      {
        x: 200,
        y: 100,
        label: 'Positioned Label',
        style: {
          fillColor: '#ff006e',
          fontSize: 14,
          width: 120,
          height: 40,
          backgroundColor: '#f8f9fa',
          borderColor: '#dee2e6',
          borderWidth: 1,
          borderRadius: 4,
        },
      },
      {
        x: 350,
        y: 200,
        label: 'Another Label',
        style: {
          fillColor: '#80b918',
          fontSize: 18,
          fontWeight: 'bold',
          width: 130,
          height: 50,
          backgroundColor: '#e9ecef',
          borderColor: '#adb5bd',
          borderWidth: 2,
          borderRadius: 8,
        },
      },
    ],
  },
}`,...c.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
          backgroundColor: '#f8f9fa',
          borderColor: '#dee2e6',
          borderWidth: 1,
          borderRadius: 4,
        },
      };
    }),
  },
}`,...h.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
        label: 'Top Left',
        style: {
          anchor: 'topLeft',
          fillColor: '#3a86ff',
          backgroundColor: '#e9ecef',
          borderColor: '#ced4da',
          borderWidth: 1,
        },
      },
      {
        x: 250,
        y: 50,
        label: 'Top Center',
        style: {
          anchor: 'topCenter',
          fillColor: '#ff006e',
          backgroundColor: '#e9ecef',
          borderColor: '#ced4da',
          borderWidth: 1,
        },
      },
      {
        x: 400,
        y: 50,
        label: 'Top Right',
        style: {
          anchor: 'topRight',
          fillColor: '#fb5607',
          backgroundColor: '#e9ecef',
          borderColor: '#ced4da',
          borderWidth: 1,
        },
      },
      {
        x: 100,
        y: 150,
        label: 'Center Left',
        style: {
          anchor: 'centerLeft',
          fillColor: '#3a86ff',
          backgroundColor: '#e9ecef',
          borderColor: '#ced4da',
          borderWidth: 1,
        },
      },
      {
        x: 250,
        y: 150,
        label: 'Center',
        style: {
          anchor: 'center',
          fillColor: '#ff006e',
          backgroundColor: '#e9ecef',
          borderColor: '#ced4da',
          borderWidth: 1,
        },
      },
      {
        x: 400,
        y: 150,
        label: 'Center Right',
        style: {
          anchor: 'centerRight',
          fillColor: '#fb5607',
          backgroundColor: '#e9ecef',
          borderColor: '#ced4da',
          borderWidth: 1,
        },
      },
      {
        x: 100,
        y: 250,
        label: 'Bottom Left',
        style: {
          anchor: 'bottomLeft',
          fillColor: '#3a86ff',
          backgroundColor: '#e9ecef',
          borderColor: '#ced4da',
          borderWidth: 1,
        },
      },
      {
        x: 250,
        y: 250,
        label: 'Bottom Center',
        style: {
          anchor: 'bottomCenter',
          fillColor: '#ff006e',
          backgroundColor: '#e9ecef',
          borderColor: '#ced4da',
          borderWidth: 1,
        },
      },
      {
        x: 400,
        y: 250,
        label: 'Bottom Right',
        style: {
          anchor: 'bottomRight',
          fillColor: '#fb5607',
          backgroundColor: '#e9ecef',
          borderColor: '#ced4da',
          borderWidth: 1,
        },
      },
    ],
  },
}`,...b.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: 20,
    data: [
      {
        x: 120,
        y: 80,
        label: 'This is a multiline label that will wrap to fit the given width',
        style: {
          fillColor: '#3a86ff',
          width: 150,
          height: 80,
          backgroundColor: '#e9ecef',
          borderColor: '#ced4da',
          borderWidth: 1,
          borderRadius: 4,
        },
      },
      {
        x: 350,
        y: 80,
        label: 'This label has a line height setting to adjust spacing between lines',
        style: {
          fillColor: '#ff006e',
          width: 130,
          height: 80,
          lineHeight: 1.5,
          backgroundColor: '#f8f9fa',
          borderColor: '#dee2e6',
          borderWidth: 1,
          borderRadius: 4,
        },
      },
      {
        x: 120,
        y: 200,
        label: "This label will be truncated if it doesn't fit the allocated space",
        style: {
          fillColor: '#80b918',
          width: 150,
          height: 40,
          truncate: true,
          backgroundColor: '#e9ecef',
          borderColor: '#adb5bd',
          borderWidth: 1,
          borderRadius: 4,
        },
      },
      {
        x: 350,
        y: 200,
        label: [{ text: 'Sales ', fontWeight: 700 }, { text: 'this month' }, { text: '\\n+14%', fillColor: '#08776f' }],
        style: {
          fillColor: '#8338ec',
          width: 130,
          height: 40,
          backgroundColor: '#f8f9fa',
          borderColor: '#dee2e6',
          borderWidth: 1,
          borderRadius: 4,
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
        x: 100,
        y: 150,
        label: 'Rotated 45\xb0',
        style: {
          fillColor: '#3a86ff',
          anchor: 'center',
          rotation: 45,
          width: 120,
          height: 40,
          backgroundColor: '#e9ecef',
          borderColor: '#ced4da',
          borderWidth: 1,
          borderRadius: 4,
        },
      },
      {
        x: 250,
        y: 150,
        label: 'Rotated 90\xb0',
        style: {
          fillColor: '#ff006e',
          anchor: 'center',
          rotation: 90,
          width: 120,
          height: 40,
          backgroundColor: '#e9ecef',
          borderColor: '#ced4da',
          borderWidth: 1,
          borderRadius: 4,
        },
      },
      {
        x: 400,
        y: 150,
        label: 'Rotated -30\xb0',
        style: {
          fillColor: '#fb5607',
          anchor: 'center',
          rotation: -30,
          width: 120,
          height: 40,
          backgroundColor: '#e9ecef',
          borderColor: '#ced4da',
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
    padding: [30, 20, 20, 40], // top, right, bottom, left
    data: Array.from({ length: 10 }, (_, i) => ({
      x: i,
      y: Math.random() * 100,
      label: \`Point $\{i + 1}\`,
      style: {
        fillColor: \`hsl($\{(i * 36) % 360}, 70%, 60%)\`,
        anchor: 'centerLeft',
        width: 80,
        height: 30,
        backgroundColor: 'white',
        borderColor: '#dee2e6',
        borderWidth: 1,
        borderRadius: 4,
      },
    })),
    xScale: scaleLinear().domain([0, 9]),
    yScale: scaleLinear().domain([0, 100]),
  },
}`,...m.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40], // top, right, bottom, left
    data: [
      { x: 0, y: 65, label: '65', style: { anchor: 'bottomCenter', fillColor: '#3a86ff' } },
      { x: 1, y: 42, label: '42', style: { anchor: 'bottomCenter', fillColor: '#ff006e' } },
      { x: 2, y: 78, label: '78', style: { anchor: 'bottomCenter', fillColor: '#fb5607' } },
      { x: 3, y: 34, label: '34', style: { anchor: 'bottomCenter', fillColor: '#80b918' } },
      { x: 4, y: 56, label: '56', style: { anchor: 'bottomCenter', fillColor: '#8338ec' } },
      { x: 5, y: 89, label: '89', style: { anchor: 'bottomCenter', fillColor: '#ffbe0b' } },
    ],
    xScale: scaleLinear().domain([0, 6]),
    yScale: scaleLinear().domain([0, 100]),
    invertYAxis: true,
  },
}`,...u.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
          anchor: 'bottomCenter',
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
}`,...y.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div>
      <svg
        width={args.width}
        height={args.height}
        role="img"
        aria-label="Nine colored labels. Use the label actions to activate each label."
      >
        <LabelPlot {...args} />
      </svg>
      <StoryActions
        label="Label actions"
        items={args.data.map(({ label }) =>
          typeof label === 'string' ? label : label.map((section) => section.text).join(''),
        )}
        onSelect={(index, event) => args.config?.onClick?.({ index, event })}
      />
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
          fillColor: '#333',
          backgroundColor: [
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
        target.style.transform = 'scale(1.05)';
        target.style.filter = 'brightness(1.1)';
      },
      onMouseLeave: ({ event }) => {
        const target = event.target as SVGGElement;
        target.style.transform = 'scale(1)';
        target.style.filter = 'none';
      },
      onClick: action('Label clicked'),
    },
  },
}`,...C.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 500,
    height: 300,
    padding: [30, 20, 20, 40], // top, right, bottom, left
    data: Array.from({ length: 15 }, () => {
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      return {
        x,
        y,
        label: \`($\{x.toFixed(1)}, $\{y.toFixed(1)})\`,
        style: {
          fontSize: 10,
          anchor: 'topLeft',
          fillColor: '#333',
          backgroundColor: 'rgba(255, 255, 255, 0.8)',
          borderColor: '#dee2e6',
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
}`,...p.parameters?.docs?.source}}}},"./src/helpers/transformPoints/transformPoints.ts"(e,r,o){var t=o("./src/helpers/scales/scales.ts");function getCategoryCenters(e,{xScale:r,yScale:o}){let a=t.$(r)?t.w(r,e.x,"x"):null,l=t.$(o)?t.w(o,e.y,"y"):null;return void 0===a||void 0===l?void 0:{x:a,y:l}}function transformCoordinate(e,r,o){let{xScale:a,yScale:l,contentLeft:i,contentTop:d,invertYAxis:n,contentHeight:s}=o,c="x"===e?t.w(a,r,e):t.w(l,r,e);if(void 0!==c)return"x"===e?i+c:d+(!l&&n?s-c:c)}function transformPoint(e,r){let o=getCategoryCenters(e,r);if(!o)return;let t=null===o.x?transformCoordinate("x",e.x,r):r.contentLeft+o.x,a=null===o.y?transformCoordinate("y",e.y,r):r.contentTop+o.y;return void 0===t||void 0===a?void 0:{x:t,y:a}}function transformPoints(e,r){return e.map(e=>transformPoint(e,r))}function getSeriesDomains(e,r={x:!0,y:!0},o){let t=1/0,a=-1/0,l=1/0,i=-1/0;for(let d of e)for(let e of d){let d=!o||void 0!==getCategoryCenters(e,o);d&&r.x&&"number"==typeof e.x&&(t=Math.min(t,e.x),a=Math.max(a,e.x)),d&&r.y&&"number"==typeof e.y&&(l=Math.min(l,e.y),i=Math.max(i,e.y))}return{xDomain:1/0===t?[0,1]:[t,a],yDomain:1/0===l?[0,1]:[l,i]}}o.d(r,{},{_:transformPoints,b:getSeriesDomains,r:transformCoordinate,v:transformPoint})},"./src/plots/LabelPlot/index.ts"(e,r,o){o.d(r,{A:()=>LabelPlot,e:()=>resolveLabelMetrics,O:()=>resolveLabelStyle});var t=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),a=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),l=o("./src/shapes/Label/index.ts"),i=o("./src/types/events/events.ts"),d=o("./src/frames/CartesianPlot/index.ts"),n=o("./src/helpers/scales/scales.ts"),s=o("./src/helpers/transformPoints/transformPoints.ts");let c={fontSize:12,fontFamily:"Arial",fillColor:"#333333",anchor:"center"};function resolveLabelMetrics(e,r){return{width:e?.width??r?.width,height:e?.height??r?.height,padding:e?.padding??r?.padding,minWidth:e?.minWidth??r?.minWidth,maxWidth:e?.maxWidth??r?.maxWidth,minHeight:e?.minHeight??r?.minHeight,maxHeight:e?.maxHeight??r?.maxHeight,fontFamily:e?.fontFamily??r?.fontFamily??c.fontFamily,fontSize:e?.fontSize??r?.fontSize??c.fontSize,fontWeight:e?.fontWeight??r?.fontWeight??c.fontWeight,fontStyle:e?.fontStyle??r?.fontStyle,lineHeight:e?.lineHeight??r?.lineHeight,ellipsis:e?.truncate??r?.truncate}}function resolveLabelStyle(e,r){return{...resolveLabelMetrics(e,r),textDecoration:e?.textDecoration??r?.textDecoration,fillColor:e?.fillColor??r?.fillColor??c.fillColor,strokeColor:e?.strokeColor??r?.strokeColor,strokeWidth:e?.strokeWidth??r?.strokeWidth,anchor:e?.anchor??r?.anchor??c.anchor,backgroundColor:e?.backgroundColor??r?.backgroundColor,backgroundOpacity:e?.backgroundOpacity??r?.backgroundOpacity,borderColor:e?.borderColor??r?.borderColor,borderWidth:e?.borderWidth??r?.borderWidth,borderOpacity:e?.borderOpacity??r?.borderOpacity,borderRadius:e?.borderRadius??r?.borderRadius,opacity:e?.opacity??r?.opacity,fillOpacity:e?.fillOpacity??r?.fillOpacity,strokeOpacity:e?.strokeOpacity??r?.strokeOpacity,rotation:e?.rotation??r?.rotation,className:e?.className??r?.className}}function LabelPlot({data:e,config:r,...o}){let{xScale:c,yScale:h}=o,b=(0,a.useCallback)((e,r)=>s.b([e],r,{xScale:c,yScale:h}),[c,h]),f=d.j({...o,data:e,categorical:"both",calculateDomains:b}),g=l.u(),m=n.$(f.xScale),u=n.$(f.yScale);return(0,t.jsx)(d.A,{...o,children:e.map((e,o)=>{let a=s.v(e,f);if(!a)return null;let d=resolveLabelStyle(e.style,r);if(m||u){let{width:r,height:o}=g({text:e.label,...d}),t=l.v(d.anchor??"center",r,o);m&&(a.x-=t.x),u&&(a.y-=t.y)}return(0,t.jsx)(l.A,{text:e.label,...a,...d,...i.h(r,o)},`label-${o}`)})})}},"./src/stories/index.ts"(e,r,o){o.d(r,{w:()=>PriceChart,r:()=>StoryActions,E:()=>c,v:()=>usePriceSelection,U:()=>weightedNode});var t=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),a=o("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs"),l=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),i=o("./src/frames/CartesianPlot/index.ts"),d=o("./src/plots/LabelPlot/index.ts");function usePriceSelection(e,r){let[o,t]=(0,l.useState)();return{current:e.find(e=>e.x===o)??e[e.length-1],onClick:e=>{t(e.datum.x),r?.(e)}}}function describe({x:e,open:r,high:o,low:t,close:a}){return`${e}   Open $${r}   High $${o}   Low $${t}   Close $${a}`}let n=[95,100,105,110,115];function PriceChart({data:e,width:r,height:o,current:l,onClick:s,children:c}){return(0,t.jsxs)("figure",{style:{margin:0,width:r,fontFamily:"Arial, sans-serif",color:"#192c40"},children:[(0,t.jsx)("figcaption",{style:{fontSize:22,fontWeight:700},children:"Daily prices"}),(0,t.jsx)("p",{style:{fontSize:14,margin:"6px 0 14px",color:"#425267"},children:"Labels show closing prices. Select a mark or date to inspect the session."}),(0,t.jsx)("output",{style:{fontVariantNumeric:"tabular-nums",whiteSpace:"pre-wrap",fontWeight:600},children:l&&describe(l)}),(0,t.jsx)("div",{role:"img","aria-label":"Example daily prices in dollars. The date buttons provide each session's open, high, low and close.",children:(0,t.jsxs)(i.h,{width:r,height:o,xScale:a.W().domain(e.map(({x:e})=>e)),yMin:95,yMax:115,padding:[32,12,14,48],axes:[{position:"left",tickValues:n,renderAxis:!1,renderGridLines:!0,gridStyle:{strokeColor:"#dbe3e9",strokeWidth:1}}],children:[(0,t.jsx)(d.A,{xScale:a.m(),left:-48,top:-10,data:n.map(e=>({x:0,y:e,label:`$${e}`})),config:{width:38,height:20,anchor:"centerRight",fillColor:"#526174",fontSize:13}}),c]})}),(0,t.jsx)("div",{style:{display:"flex",paddingLeft:48,paddingRight:12},children:e.map((e,r)=>(0,t.jsx)("button",{type:"button","aria-label":describe(e),"aria-pressed":e===l,onClick:o=>s({datum:e,index:r,event:o}),style:{flex:"1 1 0",padding:"8px 0",background:e===l?"#e0edf7":"transparent",border:0,borderRadius:4,color:"#192c40",fontWeight:e===l?700:400,cursor:"pointer"},children:e.x},e.x))})]})}function StoryActions({label:e,items:r,onSelect:o}){return(0,t.jsxs)("fieldset",{children:[(0,t.jsx)("legend",{children:e}),r.map((e,r)=>(0,t.jsx)("button",{type:"button",onClick:e=>o(r,e),children:e},r))]})}let s={control:"radio",options:["none","circle","arrow"]},c={curveType:{control:"select",options:["linear","basis","monotoneX","cardinal","catmullRom","natural","step"]},startCap:{...s,name:"Section cap"},endCap:{...s,name:"Label cap"},capSize:{control:{type:"range",min:0,max:12,step:1}}};function weightedNode(e,r,o){return{id:e,name:e,style:{fillColor:r},labelSize:{width:8*e.length+6,height:20},..."number"==typeof o?{value:o}:{children:o}}}}}]);
//# sourceMappingURL=plots-LabelPlot-LabelPlot-stories.75c8a640.iframe.bundle.js.map