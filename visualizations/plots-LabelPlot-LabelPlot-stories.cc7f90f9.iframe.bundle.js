"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["v"],{"./src/plots/LabelPlot/LabelPlot.stories.tsx"(e,r,o){o.r(r),o.d(r,{BasicLabels:()=>s,DataLabels:()=>C,GridOfLabels:()=>c,InteractiveLabels:()=>u,LabeledScatterPlot:()=>y,MultiLineLabels:()=>b,TimeSeriesLabels:()=>m,WithDifferentAnchors:()=>h,WithRotation:()=>f,WithScales:()=>g,__namedExportsOrder:()=>p,default:()=>n});var t=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),l=o("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs"),a=o("storybook/actions"),d=o("./src/plots/LabelPlot/index.ts");function Template(e){let{width:r,height:o}=e;return(0,t.jsx)("svg",{width:(r??500)+20,height:(o??300)+20,children:(0,t.jsx)(d.A,{...e})})}o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js");var i=o("./src/stories/index.ts"),n={title:"Plots/LabelPlot",component:d.A,parameters:{layout:"centered"},tags:["autodocs"]};let s={render:Template,args:{width:500,height:300,padding:20,data:[{x:50,y:50,label:"Hello World",style:{fillColor:"#3a86ff",fontSize:16,width:100,height:30,backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1,borderRadius:4}},{x:200,y:100,label:"Positioned Label",style:{fillColor:"#ff006e",fontSize:14,width:120,height:40,backgroundColor:"#f8f9fa",borderColor:"#dee2e6",borderWidth:1,borderRadius:4}},{x:350,y:200,label:"Another Label",style:{fillColor:"#80b918",fontSize:18,fontWeight:"bold",width:130,height:50,backgroundColor:"#e9ecef",borderColor:"#adb5bd",borderWidth:2,borderRadius:8}}]}},c={render:Template,args:{width:500,height:300,padding:20,data:Array.from({length:12},(e,r)=>{let o=Math.floor(r/4);return{x:r%4*120+60,y:90*o+45,label:`Label ${r+1}`,style:{fillColor:`hsl(${30*r%360}, 70%, 60%)`,fontSize:12,width:80,height:30,backgroundColor:"#f8f9fa",borderColor:"#dee2e6",borderWidth:1,borderRadius:4}}})}},h={render:Template,args:{width:500,height:300,padding:20,config:{width:100,height:20},data:[{x:100,y:50,label:"Top Left",style:{anchor:"topLeft",fillColor:"#3a86ff",backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1}},{x:250,y:50,label:"Top Center",style:{anchor:"topCenter",fillColor:"#ff006e",backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1}},{x:400,y:50,label:"Top Right",style:{anchor:"topRight",fillColor:"#fb5607",backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1}},{x:100,y:150,label:"Center Left",style:{anchor:"centerLeft",fillColor:"#3a86ff",backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1}},{x:250,y:150,label:"Center",style:{anchor:"center",fillColor:"#ff006e",backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1}},{x:400,y:150,label:"Center Right",style:{anchor:"centerRight",fillColor:"#fb5607",backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1}},{x:100,y:250,label:"Bottom Left",style:{anchor:"bottomLeft",fillColor:"#3a86ff",backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1}},{x:250,y:250,label:"Bottom Center",style:{anchor:"bottomCenter",fillColor:"#ff006e",backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1}},{x:400,y:250,label:"Bottom Right",style:{anchor:"bottomRight",fillColor:"#fb5607",backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1}}]}},b={render:Template,args:{width:500,height:300,padding:20,data:[{x:120,y:80,label:"This is a multiline label that will wrap to fit the given width",style:{fillColor:"#3a86ff",width:150,height:80,backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1,borderRadius:4}},{x:350,y:80,label:"This label has a line height setting to adjust spacing between lines",style:{fillColor:"#ff006e",width:130,height:80,lineHeight:1.5,backgroundColor:"#f8f9fa",borderColor:"#dee2e6",borderWidth:1,borderRadius:4}},{x:120,y:200,label:"This label will be truncated if it doesn't fit the allocated space",style:{fillColor:"#80b918",width:150,height:40,truncate:!0,backgroundColor:"#e9ecef",borderColor:"#adb5bd",borderWidth:1,borderRadius:4}},{x:350,y:200,label:[{text:"Sales ",fontWeight:700},{text:"this month"},{text:`
+14%`,fillColor:"#08776f"}],style:{fillColor:"#8338ec",width:130,height:40,backgroundColor:"#f8f9fa",borderColor:"#dee2e6",borderWidth:1,borderRadius:4}}]}},f={render:Template,args:{width:500,height:300,padding:20,data:[{x:100,y:150,label:"Rotated 45°",style:{fillColor:"#3a86ff",anchor:"center",rotation:45,width:120,height:40,backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1,borderRadius:4}},{x:250,y:150,label:"Rotated 90°",style:{fillColor:"#ff006e",anchor:"center",rotation:90,width:120,height:40,backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1,borderRadius:4}},{x:400,y:150,label:"Rotated -30°",style:{fillColor:"#fb5607",anchor:"center",rotation:-30,width:120,height:40,backgroundColor:"#e9ecef",borderColor:"#ced4da",borderWidth:1,borderRadius:4}}]}},g={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:Array.from({length:10},(e,r)=>({x:r,y:100*Math.random(),label:`Point ${r+1}`,style:{fillColor:`hsl(${36*r%360}, 70%, 60%)`,anchor:"centerLeft",width:80,height:30,backgroundColor:"white",borderColor:"#dee2e6",borderWidth:1,borderRadius:4}})),xScale:l.m().domain([0,9]),yScale:l.m().domain([0,100])}},C={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:[{x:0,y:65,label:"65",style:{anchor:"bottomCenter",fillColor:"#3a86ff"}},{x:1,y:42,label:"42",style:{anchor:"bottomCenter",fillColor:"#ff006e"}},{x:2,y:78,label:"78",style:{anchor:"bottomCenter",fillColor:"#fb5607"}},{x:3,y:34,label:"34",style:{anchor:"bottomCenter",fillColor:"#80b918"}},{x:4,y:56,label:"56",style:{anchor:"bottomCenter",fillColor:"#8338ec"}},{x:5,y:89,label:"89",style:{anchor:"bottomCenter",fillColor:"#ffbe0b"}}],xScale:l.m().domain([0,6]),yScale:l.m().domain([0,100]),invertYAxis:!0}},m={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:Array.from({length:12},(e,r)=>{let o=new Date(2023,r,1),t=50+50*Math.random();return{x:o.getTime(),y:t,label:`${o.toLocaleString("default",{month:"short"})}: ${t.toFixed(1)}`,style:{anchor:"bottomCenter",fontSize:10,width:60,height:20}}}),xScale:l.w().domain([new Date(2023,0,1),new Date(2023,11,31)]),yScale:l.m().domain([0,100]),invertYAxis:!0}},u={render:e=>(0,t.jsxs)("div",{children:[(0,t.jsx)("svg",{width:e.width,height:e.height,role:"img","aria-label":"Nine colored labels. Use the label actions to activate each label.",children:(0,t.jsx)(d.A,{...e})}),(0,t.jsx)(i.r,{label:"Label actions",items:e.data.map(({label:e})=>"string"==typeof e?e:e.map(e=>e.text).join("")),onSelect:(r,o)=>e.config?.onClick?.({index:r,event:o})})]}),args:{width:500,height:300,padding:20,data:Array.from({length:9},(e,r)=>{let o=Math.floor(r/3);return{x:r%3*150+75,y:80*o+50,label:`Click me ${r+1}`,style:{fillColor:"#333",backgroundColor:["#3a86ff","#ff006e","#fb5607","#80b918","#8338ec","#ffbe0b","#3a0ca3","#f72585","#4cc9f0"][r],width:100,height:40,borderRadius:8,className:"interactive-CdIJeV6egX"}}}),config:{onMouseEnter:({event:e})=>{let r=e.target;r.style.transform="scale(1.05)",r.style.filter="brightness(1.1)"},onMouseLeave:({event:e})=>{let r=e.target;r.style.transform="scale(1)",r.style.filter="none"},onClick:(0,a.action)("Label clicked")}}},y={render:Template,args:{width:500,height:300,padding:[30,20,20,40],data:Array.from({length:15},()=>{let e=100*Math.random(),r=100*Math.random();return{x:e,y:r,label:`(${e.toFixed(1)}, ${r.toFixed(1)})`,style:{fontSize:10,anchor:"topLeft",fillColor:"#333",backgroundColor:"rgba(255, 255, 255, 0.8)",borderColor:"#dee2e6",borderWidth:1,borderRadius:2,width:70,height:20}}}),xScale:l.m().domain([0,100]),yScale:l.m().domain([0,100]),invertYAxis:!0}},p=["BasicLabels","GridOfLabels","WithDifferentAnchors","MultiLineLabels","WithRotation","WithScales","DataLabels","TimeSeriesLabels","InteractiveLabels","LabeledScatterPlot"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}}},"./src/stories/index.ts"(e,r,o){o.d(r,{r:()=>StoryActions,E:()=>a});var t=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");function StoryActions({label:e,items:r,onSelect:o}){return(0,t.jsxs)("fieldset",{children:[(0,t.jsx)("legend",{children:e}),r.map((e,r)=>(0,t.jsx)("button",{type:"button",onClick:e=>o(r,e),children:e},r))]})}let l={control:"radio",options:["none","circle","arrow"]},a={curveType:{control:"select",options:["linear","basis","monotoneX","cardinal","catmullRom","natural","step"]},startCap:{...l,name:"Section cap"},endCap:{...l,name:"Label cap"},capSize:{control:{type:"range",min:0,max:12,step:1}}}}}]);
//# sourceMappingURL=plots-LabelPlot-LabelPlot-stories.cc7f90f9.iframe.bundle.js.map