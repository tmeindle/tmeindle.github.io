"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["i"],{"./src/plots/AxesPlot/AxesPlot.stories.tsx"(e,t,o){o.r(t),o.d(t,{AllAxes:()=>u,CategoryGuides:()=>h,DataDrivenAxes:()=>k,DynamicDataDrivenAxes:()=>f,SelectiveAxes:()=>x,WithGridLines:()=>g,WithTooltips:()=>m,__namedExportsOrder:()=>y,default:()=>p});var r=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),i=o("./src/plots/AxesPlot/index.ts"),s=o("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs"),n=o("./node_modules/.pnpm/d3-array@3.2.5/node_modules/d3-array/dist/d3-array.mjs"),l=o("./src/helpers/propertyUtils/propertyUtils.ts");function DynamicDataDrivenAxesExample(e){let{padding:t,left:o,top:a,width:d,height:c}=e,p=t??20,[h,u,g,x]=l.f(p),k=o??0,f=a??0,m=Math.max(0,(d??0)-x-u-8),y=Math.max(0,(c??0)-h-g-8),S=s.m().domain([0,100]).range([0,m]),C=s.m().domain([0,50]).range([y,0]),v=n.Ce(0,100,10),b=[{position:"left",tickValues:n.Ce(0,50,5).map(e=>C(e)),style:{strokeColor:"#444",tickStrokeColor:"#666",tickSize:8,strokeWidth:1.5},renderAxis:!0,renderGridLines:!0,gridStyle:{strokeColor:"#e0e0e0",strokeWidth:1}},{position:"bottom",tickValues:v.map(e=>S(e)),style:{strokeColor:"#444",tickStrokeColor:"#666",tickSize:8,strokeWidth:1.5},renderAxis:!0,renderGridLines:!0,gridStyle:{strokeColor:"#e0e0e0",strokeWidth:1}}];return(0,r.jsxs)("div",{style:{padding:"20px",backgroundColor:"#f8f9fa"},children:[(0,r.jsx)("h3",{style:{marginBottom:"10px",color:"#333"},children:"Dynamic Data-Driven Axes with D3 Scales"}),(0,r.jsxs)("svg",{width:d,height:c,children:[(0,r.jsx)(i.A,{...e,padding:p,left:k,top:f,data:b}),(0,r.jsx)("rect",{x:k+x+8,y:f+h,width:m,height:y,fill:"none",stroke:"#bbb",strokeDasharray:"4,4",strokeWidth:1})]}),(0,r.jsxs)("div",{style:{marginTop:"15px",fontSize:"12px",color:"#666"},children:[(0,r.jsx)("p",{children:"This example dynamically generates data-driven axes using D3 scales."}),(0,r.jsx)("p",{children:"Each axis is completely configurable including ticks, styling, and grid lines."})]})]})}var a=o("./src/frames/CartesianPlot/index.ts");let d=s.W().domain(["Jan","Feb","Mar"]).padding(.15),c=s.h().domain(["North","Central","South"]).padding(.5);function CategoryGuidesExample({width:e,height:t,padding:o}){return(0,r.jsx)(a.h,{width:e,height:t,padding:o,"aria-label":"Monthly grid for North, Central and South",xScale:d,yScale:c,invertYAxis:!0,axes:[{position:"left",tickLabelSpace:52,renderGridLines:!0},{position:"bottom",tickLabelSpace:24,renderGridLines:!0},{position:"top",tickValues:["Mar"],tickLabelSpace:24,tickFormat:e=>`End of quarter \xb7 ${e}`}]})}var p={title:"Plots/AxesPlot",component:i.A,parameters:{layout:"centered",docs:{description:{component:"An SVG group that renders axes and grid lines inside a Plot or an existing SVG."}}},args:{width:400,height:300,padding:20}};let h={args:{width:480,height:260,padding:[8,20,12,16]},render:e=>(0,r.jsx)(CategoryGuidesExample,{...e})},u={args:{width:400,height:300,padding:20,data:[{position:"left",tickValues:[0,25,50,75,100],style:{strokeColor:"#333",tickStrokeColor:"#666"}},{position:"right",tickValues:[0,25,50,75,100],style:{strokeColor:"#333",tickStrokeColor:"#666"}},{position:"top",tickValues:[0,25,50,75,100],style:{strokeColor:"#333",tickStrokeColor:"#666"}},{position:"bottom",tickValues:[0,25,50,75,100],style:{strokeColor:"#333",tickStrokeColor:"#666"}}]},render:e=>(0,r.jsx)("div",{style:{padding:"20px",backgroundColor:"#f5f5f5"},children:(0,r.jsx)("svg",{width:450,height:350,children:(0,r.jsx)(i.A,{...e,left:25,top:25})})})},g={args:{width:500,height:350,padding:30,data:[{position:"left",tickValues:[0,20,40,60,80,100],style:{strokeColor:"#333",tickStrokeColor:"#666",tickSize:8},renderGridLines:!0,gridStyle:{strokeColor:"#e0e0e0",strokeWidth:1}},{position:"bottom",tickValues:[0,20,40,60,80,100],style:{strokeColor:"#333",tickStrokeColor:"#666",tickSize:8},renderGridLines:!0,gridStyle:{strokeColor:"#e0e0e0",strokeWidth:1}}]},render:e=>(0,r.jsxs)("div",{style:{padding:"20px",backgroundColor:"#f8f9fa"},children:[(0,r.jsx)("h3",{style:{marginBottom:"10px",color:"#333"},children:"AxesPlot with Grid Lines"}),(0,r.jsx)("svg",{width:550,height:400,children:(0,r.jsx)(i.A,{...e,left:25,top:25})}),(0,r.jsx)("div",{style:{marginTop:"15px",fontSize:"12px",color:"#666"},children:(0,r.jsx)("p",{children:"This AxesPlot shows left and bottom axes with grid lines enabled."})})]})},x={args:{width:400,height:300,padding:25,data:[{position:"left",tickValues:[0,25,50,75,100],style:{strokeColor:"#e74c3c",tickStrokeColor:"#c0392b",tickSize:6},renderAxis:!0},{position:"top",tickValues:[0,25,50,75,100],style:{strokeColor:"#3498db",tickStrokeColor:"#2980b9",tickSize:6},renderAxis:!0}]},render:e=>(0,r.jsxs)("div",{style:{padding:"20px",backgroundColor:"#f5f5f5"},children:[(0,r.jsx)("h3",{style:{marginBottom:"10px",color:"#333"},children:"Selective Axes Rendering"}),(0,r.jsx)("svg",{width:450,height:350,children:(0,r.jsx)(i.A,{...e,left:25,top:25})}),(0,r.jsx)("div",{style:{marginTop:"15px",fontSize:"12px",color:"#666"},children:(0,r.jsx)("p",{children:"Only left (red) and top (blue) axes are rendered using selective configuration."})})]})},k={args:{width:500,height:400,padding:30,data:[{position:"left",tickValues:[0,10,20,30,40,50],style:{strokeColor:"#e74c3c",tickStrokeColor:"#c0392b",tickSize:6,strokeWidth:2},renderAxis:!0,renderGridLines:!0,gridStyle:{strokeColor:"#f5b7b1",strokeWidth:1,strokeOpacity:.5}},{position:"bottom",tickValues:[0,20,40,60,80,100],style:{strokeColor:"#3498db",tickStrokeColor:"#2980b9",tickSize:6,strokeWidth:2},renderAxis:!0,renderGridLines:!0,gridStyle:{strokeColor:"#aed6f1",strokeWidth:1,strokeOpacity:.5}},{position:"right",tickValues:[0,25,50],style:{strokeColor:"#2ecc71",tickStrokeColor:"#27ae60",tickSize:6,strokeWidth:1},renderAxis:!0,renderGridLines:!1}]},render:e=>(0,r.jsxs)("div",{style:{padding:"20px",backgroundColor:"#f8f9fa"},children:[(0,r.jsx)("h3",{style:{marginBottom:"10px",color:"#333"},children:"Data-Driven Axes"}),(0,r.jsx)("svg",{width:550,height:450,children:(0,r.jsx)(i.A,{...e,left:25,top:25})}),(0,r.jsxs)("div",{style:{marginTop:"15px",fontSize:"12px",color:"#666"},children:[(0,r.jsx)("p",{children:"This example uses the data property to define multiple axes with different styles."}),(0,r.jsx)("p",{children:"Each axis is configured individually with its own tick values, styles, and grid lines."})]})]})},f={args:{width:600,height:400,padding:[40,60,60,80]},render:e=>(0,r.jsx)(DynamicDataDrivenAxesExample,{...e})},m={args:{width:450,height:350,padding:40,data:[{position:"left",tickValues:[0,25,50,75,100],style:{strokeColor:"#333",tickStrokeColor:"#666",tickSize:6},renderGridLines:!0,gridStyle:{strokeColor:"#e0e0e0",strokeWidth:1,strokeOpacity:.7}},{position:"bottom",tickValues:[0,25,50,75,100],style:{strokeColor:"#333",tickStrokeColor:"#666",tickSize:6},renderGridLines:!0,gridStyle:{strokeColor:"#e0e0e0",strokeWidth:1,strokeOpacity:.7}}],isTooltipActive:!0,tooltipContent:(0,r.jsxs)("div",{style:{padding:"8px 12px",backgroundColor:"white",border:"1px solid #ddd",borderRadius:"4px",boxShadow:"0 2px 4px rgba(0,0,0,0.1)"},children:[(0,r.jsx)("p",{style:{margin:"0",fontSize:"14px"},children:(0,r.jsx)("strong",{children:"AxesPlot Example"})}),(0,r.jsx)("p",{style:{margin:"4px 0 0",fontSize:"12px"},children:"With tooltip support"})]})},render:e=>(0,r.jsxs)("div",{style:{padding:"20px",backgroundColor:"#f8f9fa"},children:[(0,r.jsx)("h3",{style:{marginBottom:"10px",color:"#333"},children:"AxesPlot with Tooltips"}),(0,r.jsx)("svg",{width:500,height:400,children:(0,r.jsx)(i.A,{...e,left:25,top:25})}),(0,r.jsx)("div",{style:{marginTop:"15px",fontSize:"12px",color:"#666"},children:(0,r.jsx)("p",{children:"Hover over the plot to see the tooltip in action."})})]})},y=["CategoryGuides","AllAxes","WithGridLines","SelectiveAxes","DataDrivenAxes","DynamicDataDrivenAxes","WithTooltips"];h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: { width: 480, height: 260, padding: [8, 20, 12, 16] },
  render: (args) => <CategoryGuidesExample {...args} />,
}`,...h.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    width: 400,
    height: 300,
    padding: 20,
    data: [
      {
        position: 'left',
        tickValues: [0, 25, 50, 75, 100],
        style: { strokeColor: '#333', tickStrokeColor: '#666' },
      },
      {
        position: 'right',
        tickValues: [0, 25, 50, 75, 100],
        style: { strokeColor: '#333', tickStrokeColor: '#666' },
      },
      {
        position: 'top',
        tickValues: [0, 25, 50, 75, 100],
        style: { strokeColor: '#333', tickStrokeColor: '#666' },
      },
      {
        position: 'bottom',
        tickValues: [0, 25, 50, 75, 100],
        style: { strokeColor: '#333', tickStrokeColor: '#666' },
      },
    ],
  },
  render: (args) => (
    <div style={{ padding: '20px', backgroundColor: '#f5f5f5' }}>
      <svg width={450} height={350}>
        <AxesPlot {...args} left={25} top={25} />
      </svg>
    </div>
  ),
}`,...u.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    width: 500,
    height: 350,
    padding: 30,
    data: [
      {
        position: 'left',
        tickValues: [0, 20, 40, 60, 80, 100],
        style: { strokeColor: '#333', tickStrokeColor: '#666', tickSize: 8 },
        renderGridLines: true,
        gridStyle: { strokeColor: '#e0e0e0', strokeWidth: 1 },
      },
      {
        position: 'bottom',
        tickValues: [0, 20, 40, 60, 80, 100],
        style: { strokeColor: '#333', tickStrokeColor: '#666', tickSize: 8 },
        renderGridLines: true,
        gridStyle: { strokeColor: '#e0e0e0', strokeWidth: 1 },
      },
    ],
  },
  render: (args) => (
    <div style={{ padding: '20px', backgroundColor: '#f8f9fa' }}>
      <h3 style={{ marginBottom: '10px', color: '#333' }}>AxesPlot with Grid Lines</h3>
      <svg width={550} height={400}>
        <AxesPlot {...args} left={25} top={25} />
      </svg>
      <div style={{ marginTop: '15px', fontSize: '12px', color: '#666' }}>
        <p>This AxesPlot shows left and bottom axes with grid lines enabled.</p>
      </div>
    </div>
  ),
}`,...g.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    width: 400,
    height: 300,
    padding: 25,
    data: [
      {
        position: 'left',
        tickValues: [0, 25, 50, 75, 100],
        style: { strokeColor: '#e74c3c', tickStrokeColor: '#c0392b', tickSize: 6 },
        renderAxis: true,
      },
      {
        position: 'top',
        tickValues: [0, 25, 50, 75, 100],
        style: { strokeColor: '#3498db', tickStrokeColor: '#2980b9', tickSize: 6 },
        renderAxis: true,
      },
    ],
  },
  render: (args) => (
    <div style={{ padding: '20px', backgroundColor: '#f5f5f5' }}>
      <h3 style={{ marginBottom: '10px', color: '#333' }}>Selective Axes Rendering</h3>
      <svg width={450} height={350}>
        <AxesPlot {...args} left={25} top={25} />
      </svg>
      <div style={{ marginTop: '15px', fontSize: '12px', color: '#666' }}>
        <p>Only left (red) and top (blue) axes are rendered using selective configuration.</p>
      </div>
    </div>
  ),
}`,...x.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    width: 500,
    height: 400,
    padding: 30,
    data: [
      {
        position: 'left',
        tickValues: [0, 10, 20, 30, 40, 50],
        style: {
          strokeColor: '#e74c3c',
          tickStrokeColor: '#c0392b',
          tickSize: 6,
          strokeWidth: 2,
        },
        renderAxis: true,
        renderGridLines: true,
        gridStyle: {
          strokeColor: '#f5b7b1',
          strokeWidth: 1,
          strokeOpacity: 0.5,
        },
      },
      {
        position: 'bottom',
        tickValues: [0, 20, 40, 60, 80, 100],
        style: {
          strokeColor: '#3498db',
          tickStrokeColor: '#2980b9',
          tickSize: 6,
          strokeWidth: 2,
        },
        renderAxis: true,
        renderGridLines: true,
        gridStyle: {
          strokeColor: '#aed6f1',
          strokeWidth: 1,
          strokeOpacity: 0.5,
        },
      },
      {
        position: 'right',
        tickValues: [0, 25, 50],
        style: {
          strokeColor: '#2ecc71',
          tickStrokeColor: '#27ae60',
          tickSize: 6,
          strokeWidth: 1,
        },
        renderAxis: true,
        renderGridLines: false,
      },
    ],
  },
  render: (args) => (
    <div style={{ padding: '20px', backgroundColor: '#f8f9fa' }}>
      <h3 style={{ marginBottom: '10px', color: '#333' }}>Data-Driven Axes</h3>
      <svg width={550} height={450}>
        <AxesPlot {...args} left={25} top={25} />
      </svg>
      <div style={{ marginTop: '15px', fontSize: '12px', color: '#666' }}>
        <p>This example uses the data property to define multiple axes with different styles.</p>
        <p>Each axis is configured individually with its own tick values, styles, and grid lines.</p>
      </div>
    </div>
  ),
}`,...k.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    width: 600,
    height: 400,
    padding: [40, 60, 60, 80],
  },
  render: (args) => <DynamicDataDrivenAxesExample {...args} />,
}`,...f.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    width: 450,
    height: 350,
    padding: 40,
    data: [
      {
        position: 'left',
        tickValues: [0, 25, 50, 75, 100],
        style: { strokeColor: '#333', tickStrokeColor: '#666', tickSize: 6 },
        renderGridLines: true,
        gridStyle: { strokeColor: '#e0e0e0', strokeWidth: 1, strokeOpacity: 0.7 },
      },
      {
        position: 'bottom',
        tickValues: [0, 25, 50, 75, 100],
        style: { strokeColor: '#333', tickStrokeColor: '#666', tickSize: 6 },
        renderGridLines: true,
        gridStyle: { strokeColor: '#e0e0e0', strokeWidth: 1, strokeOpacity: 0.7 },
      },
    ],
    isTooltipActive: true,
    tooltipContent: (
      <div
        style={{
          padding: '8px 12px',
          backgroundColor: 'white',
          border: '1px solid #ddd',
          borderRadius: '4px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        }}
      >
        <p style={{ margin: '0', fontSize: '14px' }}>
          <strong>AxesPlot Example</strong>
        </p>
        <p style={{ margin: '4px 0 0', fontSize: '12px' }}>With tooltip support</p>
      </div>
    ),
  },
  render: (args) => (
    <div style={{ padding: '20px', backgroundColor: '#f8f9fa' }}>
      <h3 style={{ marginBottom: '10px', color: '#333' }}>AxesPlot with Tooltips</h3>
      <svg width={500} height={400}>
        <AxesPlot {...args} left={25} top={25} />
      </svg>
      <div style={{ marginTop: '15px', fontSize: '12px', color: '#666' }}>
        <p>Hover over the plot to see the tooltip in action.</p>
      </div>
    </div>
  ),
}`,...m.parameters?.docs?.source}}}},"./src/frames/Plot/index.ts"(e,t,o){o.d(t,{A:()=>Plot_Plot,y:()=>getPlotContentBounds});var r=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),i=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=o("./src/components/Tooltip/index.ts"),n=o("./src/helpers/propertyUtils/propertyUtils.ts");function getPlotContentBounds({width:e=0,height:t=0,padding:o}){let[r,i,s,l]=n.f(o);return{contentLeft:l,contentTop:r,contentWidth:Math.max(0,e-l-i),contentHeight:Math.max(0,t-r-s)}}var Plot_Plot=function Plot({left:e=0,top:t=0,width:o,height:n,padding:l,className:a,zIndex:d,allowOverflow:c=!0,id:p,opacity:h,isTooltipActive:u,tooltipContent:g,tooltipStyle:x,children:k,...f}){let[m,y]=(0,i.useState)(null),S=getPlotContentBounds({width:o,height:n,padding:l}),C=i.Children.toArray(k).map(e=>(0,i.isValidElement)(e)&&"string"!=typeof e.type&&e.type!==i.Fragment?{z:e.props.zIndex??0,child:(0,i.cloneElement)(e,{left:S.contentLeft+(e.props.left??0),top:S.contentTop+(e.props.top??0),width:e.props.width??S.contentWidth,height:e.props.height??S.contentHeight})}:{z:0,child:e}).sort((e,t)=>e.z-t.z);return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("svg",{...f,ref:y,id:p,x:e,y:t,width:o,height:n,className:a,style:{opacity:h,overflow:c?"visible":"hidden"},children:C.map(e=>e.child)}),null!=g&&!1!==g&&(0,r.jsx)(s.A,{anchor:m,active:u,tooltipStyle:x,children:g})]})}},"./src/shapes/Label/index.ts"(e,t,o){let r;o.d(t,{A:()=>Label_Label,v:()=>getLabelAnchorOffset,u:()=>useMeasureLabel});var i=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),n=o("./src/components/Tooltip/index.ts"),l=o("./src/components/SvgShape/index.ts"),a=o("./src/helpers/propertyUtils/propertyUtils.ts");function getLabelAnchorOffset(e,t,o){let r=0,i=0;return e.includes("Center")||"center"===e?r=t/2:e.includes("Right")&&(r=t),e.startsWith("center")?i=o/2:e.startsWith("bottom")&&(i=o),{x:r,y:i}}function paragraphs(e){let t,o=[{tokens:[]}];for(let r of"string"==typeof e?[{text:e}]:e)for(let e of r.text.replace(/\\n/g,`
`).replace(/\r\n?/g,`
`).match(/\n|[^\S\n]+|\S+/g)??[]){let i=o[o.length-1];`
`===e?(i.breakSection??=r,o.push({tokens:[],breakSection:r}),t=void 0):/^\s/.test(e)?i.tokens.length&&(t=r):(t&&i.tokens.push({text:" ",section:t}),i.tokens.push({text:e,section:r}),t=void 0)}return o}function joinRuns(e){let t=[];for(let o of e){let e=t[t.length-1];e?.section===o.section?e.text+=o.text:t.push({...o})}return t}function wrap(e,t,o){let r=[],i=0,s=-1;for(let n=0;n<=e.length;n++)(n===e.length||" "===e[n].text)&&(s>i&&o(joinRuns(e.slice(i,n)))>t&&(r.push(joinRuns(e.slice(i,s))),i=s+1),s=n);return r.push(joinRuns(e.slice(i))),r}function truncate(e,t,o){let r=e.slice(),i=r.reduce((e,t)=>e+o(t),0);for(;r.length;){let e=r.pop();i-=o(e);let s=Array.from(e.text),suffix=t=>({...e,text:`${s.slice(0,t).join("").trimEnd()}…`});if(i+o(suffix(0))<=t){let e=0,n=s.length;for(;e<n;){let r=Math.ceil((e+n)/2);i+o(suffix(r))<=t?e=r:n=r-1}return[...r,suffix(e)]}}return[]}function clamp(e,t=0,o=1/0){return Math.min(o,Math.max(t,e))}function layoutLabel({text:e,width:t,height:o,minWidth:r,maxWidth:i,minHeight:s,maxHeight:n,padding:l,fontFamily:d="Arial",fontSize:c=12,fontWeight:p="normal",fontStyle:h="normal",lineHeight:u=1.2,ellipsis:g},x=(e,t)=>Array.from(e).length*t.fontSize*.6){let[k,f,m,y]=a.f(l),measure=e=>x(e.text,{fontFamily:e.section.fontFamily??d,fontSize:e.section.fontSize??c,fontWeight:e.section.fontWeight??p,fontStyle:e.section.fontStyle??h}),measureLine=e=>e.reduce((e,t)=>e+measure(t),0),S=paragraphs(e),C=S.reduce((e,{tokens:t})=>Math.max(e,measureLine(joinRuns(t))),0),v=clamp(t??C+y+f,r,i),b=Math.max(0,v-y-f),j=b+Number.EPSILON*Math.max(1,v),A=0,w=S.flatMap(({tokens:e,breakSection:t})=>(b>0&&C>j?wrap(e,j,measureLine):[joinRuns(e)]).map(e=>{let o=e.length?0:t?.fontSize??c,r=o*(t?.lineHeight??u);for(let{section:t}of e){let e=t.fontSize??c;o=Math.max(o,e),r=Math.max(r,e*(t.lineHeight??u))}return{runs:e,size:o,offset:A,bottom:A+=r}})),L=clamp(o??A+k+m,s,n),z=L-k-m+Number.EPSILON*Math.max(1,L)*w.length,W=b>0?w.filter(e=>e.bottom>e.offset&&e.bottom<=z):[];if(g)for(let[e,t]of W.entries())(e===W.length-1&&A>z||measureLine(t.runs)>j)&&(t.runs=truncate(t.runs.length?t.runs:[{text:"",section:{text:""}}],j,measure));return{width:v,height:L,lines:W,textHeight:W[W.length-1]?.bottom??0,fontFamily:d,fontSize:c,fontWeight:p,fontStyle:h}}function measureWithCanvas(){void 0===r&&(r=document.createElement("canvas").getContext("2d"));let e=r;if(e)return(t,{fontFamily:o,fontSize:r,fontWeight:i,fontStyle:s})=>(e.font=`${s} ${i} ${r}px ${o}`,e.measureText(t).width)}function useLabelLayout(){let[e,t]=(0,s.useState)();return(0,s.useEffect)(()=>{let refresh=()=>{let e=measureWithCanvas();t(()=>e)};refresh();let{fonts:e}=document;return e?.addEventListener("loadingdone",refresh),()=>e?.removeEventListener("loadingdone",refresh)},[]),(0,s.useCallback)(t=>layoutLabel(t,e),[e])}function useMeasureLabel(){let e=useLabelLayout();return(0,s.useCallback)(t=>{let{width:o,height:r}=e(t);return{width:o,height:r}},[e])}var d=o("./src/shapes/withOccurrenceKeys/withOccurrenceKeys.ts"),Label_Label=function Label(e){let{id:t,text:o,x:r=0,y:c=0,anchor:p="topLeft",fillColor:h="#000",fillOpacity:u,strokeColor:g,strokeWidth:x=0,strokeOpacity:k,opacity:f,textDecoration:m="none",rotation:y=0,backgroundColor:S="none",backgroundOpacity:C=1,borderOpacity:v=1,borderWidth:b=0,borderRadius:j,borderColor:A,padding:w,className:L,onClick:z,onContextMenu:W,onDoubleClick:D,onMouseDown:O,onMouseUp:V,onMouseEnter:M,onMouseLeave:P,onMouseMove:G,onMouseOver:T,onMouseOut:E,onFocus:_,onBlur:B,tooltipContent:R,isTooltipActive:F,tooltipStyle:$={}}=e,[N,H]=(0,s.useState)(null),{width:U,height:K,lines:I,textHeight:q,fontFamily:J,fontWeight:Y,fontSize:Q,fontStyle:X}=useLabelLayout()(e),[Z,ee,et,eo]=a.f(w),er="start";p.includes("Center")||"center"===p?er="middle":p.includes("Right")&&(er="end");let ei=r+eo;"middle"===er?ei=r+eo+Math.max(0,U-eo-ee)/2:"end"===er&&(ei=r+U-ee);let es=c+Z;if(p.startsWith("center")){let e=Math.max(0,K-Z-et);es=c+Z+(e-q)/2}else p.startsWith("bottom")&&(es=c+K-q-et);let en=getLabelAnchorOffset(p,U,K),el=0!==y?`rotate(${y} ${r+en.x} ${c+en.y})`:"";return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)("g",{id:t,ref:H,transform:el,className:L,onClick:z,onContextMenu:W,onDoubleClick:D,onMouseDown:O,onMouseUp:V,onMouseEnter:M,onMouseLeave:P,onMouseMove:G,onMouseOver:T,onMouseOut:E,onFocus:_,onBlur:B,children:[(S||b>0)&&(0,i.jsx)("rect",{x:r,y:c,width:U,height:K,fill:S||"none",fillOpacity:C,stroke:A||"none",strokeWidth:b,strokeOpacity:v,rx:j,ry:j,opacity:f}),d.w(I,e=>e.runs.map(e=>e.text).join("")).map(({value:e,key:t})=>(0,i.jsx)(l.A,{as:"text",x:ei,y:es+e.offset,textAnchor:er,dominantBaseline:"text-before-edge",fill:h,fillOpacity:u,stroke:g,strokeWidth:x,strokeOpacity:k,opacity:"string"==typeof o?f:void 0,fontFamily:J,fontSize:e.size,fontStyle:X,fontWeight:Y,textDecoration:"string"==typeof o?m:void 0,xmlSpace:"preserve",children:"string"==typeof o?e.runs[0]?.text:d.w(e.runs,e=>e.text).map(({value:{section:e,text:t},key:o})=>(0,i.jsx)("tspan",{className:e.className,fontFamily:e.fontFamily,fontSize:e.fontSize??Q,fontWeight:e.fontWeight,fontStyle:e.fontStyle,textDecoration:e.textDecoration??m,fill:e.fillColor,fillOpacity:e.fillOpacity,stroke:e.strokeColor,strokeWidth:e.strokeWidth,strokeOpacity:e.strokeOpacity,opacity:e.opacity??f,children:t},o))},t))]}),null!=R&&!1!==R&&(0,i.jsx)(n.m,{active:F,anchor:N,tooltipStyle:$,children:R})]})}},"./src/shapes/withOccurrenceKeys/withOccurrenceKeys.ts"(e,t,o){function withOccurrenceKeys(e,t){let o=new Map;return e.map(e=>{let r=t(e),i=o.get(r)??0;return o.set(r,i+1),{value:e,key:`${i}:${r}`}})}o.d(t,{},{w:withOccurrenceKeys})}}]);
//# sourceMappingURL=plots-AxesPlot-AxesPlot-stories.ffa9d5b8.iframe.bundle.js.map