"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["b"],{"./src/shapes/Label/Label.stories.tsx"(e,t,r){r.r(t),r.d(t,{AlignmentExample:()=>g,AnchorPositionDemo:()=>W,Anchors:()=>k,AutoSizing:()=>L,Default:()=>d,DifferentPadding:()=>R,ExtremeHeightConstraint:()=>b,HeightConstrainedText:()=>w,LineBreaksWithConstraints:()=>H,MultiLineTruncation:()=>u,PaddingWithAnchors:()=>D,ResponsiveText:()=>T,Rotation:()=>S,Styled:()=>f,StyledSections:()=>x,TruncatedRotation:()=>C,TruncatedText:()=>p,VerticalCenteringTest:()=>j,WithBackground:()=>m,WithCustomTooltip:()=>v,WithLineBreaks:()=>$,WithMinMaxConstraints:()=>A,WithPadding:()=>M,WithTooltip:()=>z,WrappingText:()=>y,__namedExportsOrder:()=>B,default:()=>c});var i=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=r("./src/shapes/Label/index.ts"),n=r("./src/shapes/Rect/index.ts"),s="boundingBox-aPdUC91DH0",l="errorBoundingBox-TUpkq4LyxA";let a=`Line 1
Line 2
Line 3
Line 4`,h=[{row:0,col:0,anchor:"topLeft",label:"Top-Left"},{row:0,col:1,anchor:"topCenter",label:"Top-Center"},{row:0,col:2,anchor:"topRight",label:"Top-Right"},{row:1,col:0,anchor:"centerLeft",label:"Center-Left"},{row:1,col:1,anchor:"center",label:"Center"},{row:1,col:2,anchor:"centerRight",label:"Center-Right"},{row:2,col:0,anchor:"bottomLeft",label:"Bottom-Left"},{row:2,col:1,anchor:"bottomCenter",label:"Bottom-Center"},{row:2,col:2,anchor:"bottomRight",label:"Bottom-Right"}];var c={title:"Shapes/Label",component:o.A,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{text:{control:"text"},x:{control:{type:"number",min:0,max:500}},y:{control:{type:"number",min:0,max:500}},width:{control:{type:"number",min:0,max:500}},height:{control:{type:"number",min:0,max:500}},minWidth:{control:{type:"number",min:0,max:500}},maxWidth:{control:{type:"number",min:0,max:500}},minHeight:{control:{type:"number",min:0,max:500}},maxHeight:{control:{type:"number",min:0,max:500}},fontFamily:{control:"text"},fontSize:{control:{type:"number",min:8,max:72}},fontWeight:{control:"text"},anchor:{control:{type:"select",options:["topLeft","topCenter","topRight","centerLeft","center","centerRight","bottomLeft","bottomCenter","bottomRight"]}},fillColor:{control:"color"},fillOpacity:{control:{type:"number",min:0,max:1,step:.1}},strokeColor:{control:"color"},strokeWidth:{control:{type:"number",min:0,max:10}},strokeOpacity:{control:{type:"number",min:0,max:1,step:.1}},opacity:{control:{type:"number",min:0,max:1,step:.1}},padding:{control:"object",description:"Padding as a single number or array [top, right, bottom, left]"}}};let d={args:{text:"Hello World",x:50,y:50,width:200,height:50,fontSize:16,fillColor:"#000000",anchor:"topLeft"},render:e=>(0,i.jsx)("svg",{width:"300",height:"150",children:(0,i.jsx)(o.A,{...e})})},x={argTypes:{text:{control:"object"}},args:{text:[{text:"Household ",fontWeight:700,lineHeight:1.8},{text:"spending",fontStyle:"italic"},{text:`
30%`,fillColor:"#1666be",fontSize:28,fontWeight:700,lineHeight:1.1},{text:" on housing",fontSize:14}],anchor:"center",fontSize:18,lineHeight:1.35,fillColor:"#17263e",width:260,height:110,backgroundColor:"#f1f6fc",borderRadius:8},render:e=>(0,i.jsx)("svg",{width:"260",height:"110",children:(0,i.jsx)(o.A,{...e})})},g={args:{text:"Centered Text",x:50,y:50,width:200,height:50,fontSize:16,anchor:"center",fillColor:"#000000"},render:e=>(0,i.jsxs)("svg",{width:"300",height:"150",children:[(0,i.jsx)("rect",{x:e.x,y:e.y,width:e.width,height:e.height,className:s}),(0,i.jsx)(o.A,{...e})]})},f={args:{text:"Styled Text",x:50,y:50,width:200,height:50,fontSize:20,fontWeight:"bold",fillColor:"#3366CC",strokeColor:"#000000",strokeWidth:.5},render:e=>(0,i.jsx)("svg",{width:"300",height:"150",children:(0,i.jsx)(o.A,{...e})})},m={args:{text:"Text with background",x:50,y:50,width:200,height:50,fontSize:16,fillColor:"white",anchor:"center",backgroundColor:"#3366CC"},render:e=>{let{fillColor:t,...r}=e;return(0,i.jsx)("svg",{width:"300",height:"150",children:(0,i.jsx)(o.A,{...r,fillColor:t})})}},y={args:{text:"This is a long text that should wrap to multiple lines when it exceeds the width of its container",x:20,y:20,width:150,height:100,fontSize:14,lineHeight:1.3,fillColor:"#333"},render:e=>(0,i.jsxs)("svg",{width:"300",height:"150",children:[(0,i.jsx)(n.A,{x:e.x,y:e.y,width:e.width,height:e.height,fillColor:"none",strokeColor:"#cccccc",strokeWidth:1,strokeDasharray:"4 2"}),(0,i.jsx)(o.A,{...e})]})},p={args:{text:"This is a long text that will be truncated with an ellipsis",x:20,y:20,width:150,height:30,fontSize:14,ellipsis:!0,fillColor:"#333"},render:e=>(0,i.jsxs)("svg",{width:"300",height:"150",children:[(0,i.jsx)("rect",{x:e.x,y:e.y,width:e.width,height:e.height,className:s}),(0,i.jsx)(o.A,{...e})]})},u={args:{text:"This is a really long text that will be truncated after a certain number of lines. We want to show how the truncation works based on the available height.",x:20,y:20,width:150,height:80,fontSize:14,lineHeight:1.3,ellipsis:!0,fillColor:"#333"},render:e=>(0,i.jsxs)("svg",{width:"300",height:"150",children:[(0,i.jsx)(n.A,{x:e.x,y:e.y,width:e.width,height:e.height,fillColor:"none",strokeColor:"#cccccc",strokeWidth:1,strokeDasharray:"4 2"}),(0,i.jsx)(o.A,{...e})]})},w={args:{text:"This text will be truncated based on the available height, which is very small in this example.",x:20,y:20,width:150,height:40,fontSize:14,lineHeight:1.3,ellipsis:!0,fillColor:"#333"},render:e=>(0,i.jsxs)("svg",{width:"300",height:"150",children:[(0,i.jsx)("rect",{x:e.x,y:e.y,width:e.width,height:e.height,className:l}),(0,i.jsx)(o.A,{...e})]})},b={args:{text:"This text has a very small height constraint that should only allow a single line of text with truncation.",x:20,y:20,width:200,height:20,fontSize:14,lineHeight:1.3,ellipsis:!0,fillColor:"#333"},render:e=>(0,i.jsxs)("svg",{width:"300",height:"150",children:[(0,i.jsx)("rect",{x:e.x,y:e.y,width:e.width,height:e.height,className:l}),(0,i.jsx)(o.A,{...e})]})},k={render:()=>(0,i.jsxs)("svg",{width:"480",height:"600",children:[(0,i.jsxs)("g",{className:"gridLine-_67cjYCbgH",children:[Array.from({length:16},(e,t)=>40*t).map(e=>(0,i.jsx)("line",{x1:0,y1:e,x2:480,y2:e},`h${e}`)),Array.from({length:13},(e,t)=>40*t).map(e=>(0,i.jsx)("line",{x1:e,y1:0,x2:e,y2:600},`v${e}`))]}),(0,i.jsxs)("g",{transform:"translate(160, 480)",children:[(0,i.jsx)("rect",{x:0,y:0,width:160,height:80,fill:"white",stroke:"#cccccc",strokeWidth:1}),(0,i.jsx)("circle",{cx:15,cy:25,r:3,fill:"red"}),(0,i.jsx)("text",{x:25,y:29,fontSize:"12",fill:"#333",children:"Anchor point"}),(0,i.jsx)("rect",{x:10,y:50,width:10,height:10,fill:"none",stroke:"#cccccc",strokeWidth:1}),(0,i.jsx)("text",{x:25,y:59,fontSize:"12",fill:"#333",children:"Text bounding box"})]}),h.map(e=>{let t=40+160*e.col,r=40+160*e.row,n=t,s=r;return e.anchor.includes("Center")||"center"===e.anchor?n+=40:e.anchor.includes("Right")&&(n+=80),e.anchor.startsWith("center")?s+=40:e.anchor.startsWith("bottom")&&(s+=80),(0,i.jsxs)("g",{children:[(0,i.jsx)("rect",{x:t,y:r,width:80,height:80,fill:"none",stroke:"#cccccc",strokeWidth:1}),(0,i.jsx)("circle",{cx:n,cy:s,r:3,fill:"red"}),(0,i.jsx)(o.A,{text:e.label,x:t,y:r,width:80,height:80,fontSize:12,anchor:e.anchor,fillColor:"#333"})]},e.anchor)})]})},S={render:()=>(0,i.jsxs)("svg",{width:"480",height:"600",children:[(0,i.jsxs)("g",{stroke:"#eee",strokeWidth:1,children:[Array.from({length:16},(e,t)=>40*t).map(e=>(0,i.jsx)("line",{x1:0,y1:e,x2:480,y2:e},`h${e}`)),Array.from({length:13},(e,t)=>40*t).map(e=>(0,i.jsx)("line",{x1:e,y1:0,x2:e,y2:600},`v${e}`))]}),(0,i.jsxs)("g",{transform:"translate(160, 480)",children:[(0,i.jsx)("rect",{x:0,y:0,width:160,height:80,fill:"white",stroke:"#cccccc",strokeWidth:1}),(0,i.jsx)("circle",{cx:15,cy:25,r:3,fill:"red"}),(0,i.jsx)("text",{x:25,y:29,fontSize:"12",fill:"#333",children:"Anchor point"}),(0,i.jsx)("rect",{x:10,y:50,width:10,height:10,fill:"none",stroke:"#cccccc",strokeWidth:1}),(0,i.jsx)("text",{x:25,y:59,fontSize:"12",fill:"#333",children:"Text bounding box"})]}),h.map(e=>{let t=40+160*e.col,r=40+160*e.row,n=t,s=r;return e.anchor.includes("Center")||"center"===e.anchor?n+=40:e.anchor.includes("Right")&&(n+=80),e.anchor.startsWith("center")?s+=40:e.anchor.startsWith("bottom")&&(s+=80),(0,i.jsxs)("g",{children:[(0,i.jsx)("rect",{x:t,y:r,width:80,height:80,fill:"none",stroke:"#cccccc",strokeWidth:1}),(0,i.jsx)("circle",{cx:n,cy:s,r:3,fill:"red"}),(0,i.jsx)(o.A,{text:e.label,x:t,y:r,width:80,height:80,fontSize:12,anchor:e.anchor,fillColor:"#333",rotation:45})]},e.anchor)})]})},C={render:()=>(0,i.jsxs)("svg",{width:"480",height:"600",children:[(0,i.jsxs)("g",{stroke:"#eee",strokeWidth:1,children:[Array.from({length:16},(e,t)=>40*t).map(e=>(0,i.jsx)("line",{x1:0,y1:e,x2:480,y2:e},`h${e}`)),Array.from({length:13},(e,t)=>40*t).map(e=>(0,i.jsx)("line",{x1:e,y1:0,x2:e,y2:600},`v${e}`))]}),(0,i.jsxs)("g",{transform:"translate(160, 480)",children:[(0,i.jsx)("rect",{x:0,y:0,width:160,height:80,fill:"white",stroke:"#cccccc",strokeWidth:1}),(0,i.jsx)("circle",{cx:15,cy:25,r:3,fill:"red"}),(0,i.jsx)("text",{x:25,y:29,fontSize:"12",fill:"#333",children:"Anchor point"}),(0,i.jsx)("rect",{x:10,y:50,width:10,height:10,fill:"none",stroke:"#cccccc",strokeWidth:1}),(0,i.jsx)("text",{x:25,y:59,fontSize:"12",fill:"#333",children:"Text bounding box"})]}),h.map(e=>{let t=40+160*e.col,r=40+160*e.row,n=t,s=r;return e.anchor.includes("Center")||"center"===e.anchor?n+=40:e.anchor.includes("Right")&&(n+=80),e.anchor.startsWith("center")?s+=40:e.anchor.startsWith("bottom")&&(s+=80),(0,i.jsxs)("g",{children:[(0,i.jsx)("rect",{x:t,y:r,width:80,height:80,fill:"none",stroke:"#cccccc",strokeWidth:1}),(0,i.jsx)("circle",{cx:n,cy:s,r:3,fill:"red"}),(0,i.jsx)(o.A,{text:"This is a long text that will be truncated with rotation applied to demonstrate both features working together",x:t,y:r,width:80,height:80,fontSize:12,lineHeight:1.3,anchor:e.anchor,fillColor:"#333",rotation:25,ellipsis:!0})]},e.anchor)})]})},j={render:()=>(0,i.jsxs)("svg",{width:"500",height:"300",children:[(0,i.jsxs)("g",{stroke:"#eee",strokeWidth:1,children:[Array.from({length:8},(e,t)=>40*t).map(e=>(0,i.jsx)("line",{x1:0,y1:e,x2:500,y2:e},`h${e}`)),Array.from({length:13},(e,t)=>40*t).map(e=>(0,i.jsx)("line",{x1:e,y1:0,x2:e,y2:300},`v${e}`))]}),(0,i.jsxs)("g",{transform:"translate(50, 50)",children:[(0,i.jsx)("rect",{x:0,y:0,width:180,height:50,fill:"none",stroke:"#cccccc",strokeWidth:1}),(0,i.jsx)("line",{x1:0,y1:25,x2:180,y2:25,stroke:"red",strokeWidth:.5,strokeDasharray:"2 2"}),(0,i.jsx)("line",{x1:90,y1:0,x2:90,y2:50,stroke:"red",strokeWidth:.5,strokeDasharray:"2 2"}),(0,i.jsx)(o.A,{text:"Centered Text",x:0,y:0,width:180,height:50,fontSize:16,anchor:"center",fillColor:"#333"})]}),(0,i.jsxs)("g",{transform:"translate(300, 50)",children:[(0,i.jsx)("rect",{x:0,y:0,width:100,height:100,fill:"none",stroke:"#cccccc",strokeWidth:1}),(0,i.jsx)("line",{x1:0,y1:50,x2:100,y2:50,stroke:"red",strokeWidth:.5,strokeDasharray:"2 2"}),(0,i.jsx)("line",{x1:50,y1:0,x2:50,y2:100,stroke:"red",strokeWidth:.5,strokeDasharray:"2 2"}),(0,i.jsx)(o.A,{text:"Square",x:0,y:0,width:100,height:100,fontSize:16,anchor:"center",fillColor:"#333"})]}),(0,i.jsxs)("g",{transform:"translate(125, 180)",children:[(0,i.jsx)("rect",{x:0,y:0,width:150,height:80,fill:"none",stroke:"#cccccc",strokeWidth:1}),(0,i.jsx)("line",{x1:0,y1:40,x2:150,y2:40,stroke:"red",strokeWidth:.5,strokeDasharray:"2 2"}),(0,i.jsx)("line",{x1:75,y1:0,x2:75,y2:80,stroke:"red",strokeWidth:.5,strokeDasharray:"2 2"}),(0,i.jsx)("circle",{cx:75,cy:40,r:3,fill:"red"}),(0,i.jsx)(o.A,{text:"Rotated Center",x:0,y:0,width:150,height:80,fontSize:16,anchor:"center",rotation:15,fillColor:"#333"})]})]})},W={render:()=>(0,i.jsxs)("svg",{width:"600",height:"400",children:[(0,i.jsxs)("g",{stroke:"#eee",strokeWidth:1,children:[Array.from({length:10},(e,t)=>40*t).map(e=>(0,i.jsx)("line",{x1:0,y1:e,x2:600,y2:e},`h${e}`)),Array.from({length:15},(e,t)=>40*t).map(e=>(0,i.jsx)("line",{x1:e,y1:0,x2:e,y2:400},`v${e}`))]}),(0,i.jsx)("text",{x:20,y:30,fontSize:16,fontWeight:"bold",children:"Anchor Position Examples"}),(0,i.jsx)("text",{x:20,y:50,fontSize:12,children:"Each label shows its anchor name and uses that same anchor position"}),(0,i.jsxs)("g",{transform:"translate(100, 100)",children:[(0,i.jsx)("rect",{x:0,y:0,width:400,height:200,fill:"none",stroke:"#aaaaaa",strokeWidth:1}),h.map(({anchor:e,col:t,row:r})=>{let n=200*t,s=100*r;return(0,i.jsxs)("g",{children:[(0,i.jsx)("circle",{cx:n,cy:s,r:3,fill:"red"}),(0,i.jsx)(o.A,{text:e,x:n,y:s,width:100,height:40,anchor:e,fontSize:12,fillColor:"#333"})]},e)})]})]})},z={args:{text:"Label with tooltip",x:50,y:50,width:200,height:50,fontSize:16,fillColor:"#000000",anchor:"center",tooltipContent:"This is a text label with a tooltip",isTooltipActive:!0},render:e=>(0,i.jsx)("svg",{width:"300",height:"150",children:(0,i.jsx)(o.A,{...e})})},v={args:{text:"Hover for info",x:50,y:50,width:200,height:50,fontSize:16,fontWeight:"bold",fillColor:"#3366CC",anchor:"center",tooltipContent:(0,i.jsxs)("div",{style:{textAlign:"left",padding:"2px"},children:[(0,i.jsx)("h4",{style:{margin:"0 0 5px 0"},children:"Label Info"}),(0,i.jsxs)("ul",{style:{margin:0,paddingLeft:15},children:[(0,i.jsx)("li",{children:"Font Size: 16px"}),(0,i.jsx)("li",{children:"Font Weight: Bold"}),(0,i.jsx)("li",{children:"Color: #3366CC"})]})]}),isTooltipActive:!0,tooltipStyle:{placement:"top",backgroundColor:"rgba(0, 0, 0, 0.85)",padding:"10px 14px",borderRadius:"6px"}},render:e=>(0,i.jsx)("svg",{width:"300",height:"150",children:(0,i.jsx)(o.A,{...e})})},L={args:{text:"This text will size automatically",x:50,y:50,fontSize:16,fillColor:"#000000",anchor:"topLeft",backgroundColor:"#f0f0f0",borderWidth:2,borderColor:"#3366CC"},render:e=>(0,i.jsxs)("svg",{width:"400",height:"200",children:[(0,i.jsx)(o.A,{...e}),(0,i.jsx)("text",{x:10,y:180,fontSize:"12",fill:"#666",children:"No width/height specified - auto-sizing based on text content"})]})},A={render:()=>(0,i.jsxs)("svg",{width:"600",height:"400",children:[(0,i.jsx)("text",{x:20,y:30,fontSize:16,fontWeight:"bold",children:"Min/Max Width and Height Constraints"}),(0,i.jsxs)("g",{transform:"translate(50, 60)",children:[(0,i.jsx)("text",{x:0,y:-10,fontSize:12,fill:"#666",children:"Short text with minWidth=150"}),(0,i.jsx)(o.A,{text:"Short",minWidth:150,fontSize:14,backgroundColor:"#e6f3ff",borderWidth:1,borderColor:"#3366CC"})]}),(0,i.jsxs)("g",{transform:"translate(50, 140)",children:[(0,i.jsx)("text",{x:0,y:-10,fontSize:12,fill:"#666",children:"Long text with maxWidth=200"}),(0,i.jsx)(o.A,{text:"This is a very long text that would normally be wider but is constrained by maxWidth",maxWidth:200,fontSize:14,backgroundColor:"#fff0e6",borderWidth:1,borderColor:"#ff6600",ellipsis:!0})]}),(0,i.jsxs)("g",{transform:"translate(50, 220)",children:[(0,i.jsx)("text",{x:0,y:-10,fontSize:12,fill:"#666",children:"Single line with minHeight=60"}),(0,i.jsx)(o.A,{text:"Single line",minHeight:60,fontSize:14,anchor:"center",backgroundColor:"#f0fff0",borderWidth:1,borderColor:"#00cc00"})]}),(0,i.jsxs)("g",{transform:"translate(350, 60)",children:[(0,i.jsx)("text",{x:0,y:-10,fontSize:12,fill:"#666",children:"Combined: minWidth=120, maxWidth=180, minHeight=40"}),(0,i.jsx)(o.A,{text:"Constrained text with multiple limits applied",minWidth:120,maxWidth:180,minHeight:40,fontSize:14,anchor:"center",backgroundColor:"#ffe6f0",borderWidth:1,borderColor:"#cc0066"})]})]})},T={render:()=>(0,i.jsxs)("svg",{width:"500",height:"300",children:[(0,i.jsx)("text",{x:20,y:30,fontSize:16,fontWeight:"bold",children:"Responsive Text Sizing"}),["Short","Medium length text","This is a much longer text that will test the responsive behavior"].map((e,t)=>(0,i.jsxs)("g",{transform:`translate(50, ${70+70*t})`,children:[(0,i.jsxs)("text",{x:0,y:-10,fontSize:12,fill:"#666",children:['Text: "',e.length>30?`${e.substring(0,30)}...`:e,'"']}),(0,i.jsx)(o.A,{text:e,minWidth:100,maxWidth:300,minHeight:30,fontSize:14,anchor:"centerLeft",backgroundColor:"#f5f5f5",borderWidth:1,borderColor:"#999999"})]},e))]})},$={args:{text:`First line
Second line
Third line with more text`,x:50,y:50,width:200,height:100,fontSize:14,lineHeight:1.4,fillColor:"#333",backgroundColor:"#f9f9f9",borderWidth:1,borderColor:"#cccccc"},render:e=>(0,i.jsxs)("svg",{width:"300",height:"200",children:[(0,i.jsx)(o.A,{...e}),(0,i.jsx)("text",{x:20,y:180,fontSize:12,fill:"#666",children:"Text with explicit line breaks using actual line feeds"})]})},H={render:()=>(0,i.jsxs)("svg",{width:"600",height:"400",children:[(0,i.jsx)("text",{x:20,y:30,fontSize:16,fontWeight:"bold",children:"Line Breaks with Height Constraints"}),(0,i.jsxs)("g",{transform:"translate(50, 60)",children:[(0,i.jsx)("text",{x:0,y:-10,fontSize:12,fill:"#666",children:"Sufficient height for all lines"}),(0,i.jsx)("rect",{x:0,y:0,width:200,height:80,className:s}),(0,i.jsx)(o.A,{text:"Line 1\\nLine 2\\nLine 3\\nLine 4",width:200,height:80,fontSize:14,lineHeight:1.3,fillColor:"#333"})]}),(0,i.jsxs)("g",{transform:"translate(50, 180)",children:[(0,i.jsx)("text",{x:0,y:-10,fontSize:12,fill:"#666",children:"Insufficient height - truncated"}),(0,i.jsx)("rect",{x:0,y:0,width:200,height:40,className:l}),(0,i.jsx)(o.A,{text:a,width:200,height:40,fontSize:14,lineHeight:1.3,ellipsis:!0,fillColor:"#333"})]}),(0,i.jsxs)("g",{transform:"translate(350, 60)",children:[(0,i.jsx)("text",{x:0,y:-10,fontSize:12,fill:"#666",children:"Line breaks + word wrapping"}),(0,i.jsx)("rect",{x:0,y:0,width:150,height:100,className:s}),(0,i.jsx)(o.A,{text:"Short line\\nThis is a much longer line that will wrap to multiple lines\\nFinal line",width:150,height:100,fontSize:12,lineHeight:1.4,fillColor:"#333"})]}),(0,i.jsxs)("g",{transform:"translate(50, 300)",children:[(0,i.jsx)("text",{x:0,y:-10,fontSize:12,fill:"#666",children:"String literal \\n with truncation"}),(0,i.jsx)("rect",{x:0,y:0,width:200,height:40,className:l}),(0,i.jsx)(o.A,{text:"Line 1\\nLine 2\\nLine 3\\nLine 4",width:200,height:40,fontSize:14,lineHeight:1.3,ellipsis:!0,fillColor:"#333"})]}),(0,i.jsxs)("g",{transform:"translate(350, 300)",children:[(0,i.jsx)("text",{x:0,y:-10,fontSize:12,fill:"#666",children:"Mixed literal and \\\\n string"}),(0,i.jsx)("rect",{x:0,y:0,width:150,height:60,className:s}),(0,i.jsx)(o.A,{text:`Real line break
String literal \\n break
Another real break`,width:150,height:60,fontSize:12,lineHeight:1.4,ellipsis:!0,fillColor:"#333"})]})]})},M={args:{text:"Text with padding",x:50,y:50,width:200,height:80,fontSize:16,fillColor:"#333",backgroundColor:"#f0f0f0",borderWidth:1,borderColor:"#999",padding:10},render:e=>(0,i.jsxs)("svg",{width:"300",height:"150",children:[(0,i.jsx)(o.A,{...e}),(0,i.jsx)("text",{x:10,y:150,fontSize:"12",fill:"#666",children:"Uniform padding of 10px on all sides"})]})},R={args:{text:"Text with different padding on each side",x:50,y:50,width:200,height:80,fontSize:14,fillColor:"#333",backgroundColor:"#e6f3ff",borderWidth:1,borderColor:"#3366cc",padding:[20,10,5,15],anchor:"topLeft"},render:e=>(0,i.jsxs)("svg",{width:"300",height:"200",children:[(0,i.jsx)(o.A,{...e}),(0,i.jsx)("text",{x:10,y:150,fontSize:"12",fill:"#666",children:"Padding: [20, 10, 5, 15] - [top, right, bottom, left]"})]})},D={render:()=>(0,i.jsxs)("svg",{width:"600",height:"400",children:[(0,i.jsx)("text",{x:20,y:30,fontSize:16,fontWeight:"bold",children:"Padding with Different Anchors"}),["topLeft","center","bottomRight"].map((e,t)=>(0,i.jsxs)("g",{transform:`translate(${50+180*t}, 80)`,children:[(0,i.jsx)("rect",{x:0,y:0,width:150,height:100,fill:"none",stroke:"#cccccc",strokeWidth:1,strokeDasharray:"4 2"}),(0,i.jsx)(o.A,{text:`${e} anchor with 10px padding`,x:0,y:0,width:150,height:100,fontSize:12,anchor:e,fillColor:"#333",backgroundColor:"#f5f5f5",borderWidth:1,borderColor:"#999",padding:10}),(0,i.jsxs)("text",{x:0,y:120,fontSize:"12",fill:"#666",children:["Anchor: ",e]})]},e)),(0,i.jsx)("text",{x:20,y:230,fontSize:14,fontWeight:"bold",children:"Different Padding Values"}),[{padding:[5,5,5,5],label:"Uniform: 5px"},{padding:[15,5,5,5],label:"Top: 15px"},{padding:[5,0,5,20],label:"Left: 20px"}].map((e,t)=>(0,i.jsxs)("g",{transform:`translate(${50+180*t}, 250)`,children:[(0,i.jsx)("rect",{x:0,y:0,width:150,height:100,fill:"none",stroke:"#999",strokeWidth:1}),(0,i.jsx)(o.A,{text:"The quick brown fox jumps over the lazy dog",x:0,y:0,width:150,height:30,fontSize:12,lineHeight:1.4,anchor:"topLeft",fillColor:"#333",backgroundColor:"#f9f9f9",borderWidth:1,borderColor:"#cc6600",padding:e.padding,ellipsis:!0}),(0,i.jsx)("text",{x:0,y:120,fontSize:"12",fill:"#666",children:e.label})]},e.label))]})},B=["Default","StyledSections","AlignmentExample","Styled","WithBackground","WrappingText","TruncatedText","MultiLineTruncation","HeightConstrainedText","ExtremeHeightConstraint","Anchors","Rotation","TruncatedRotation","VerticalCenteringTest","AnchorPositionDemo","WithTooltip","WithCustomTooltip","AutoSizing","WithMinMaxConstraints","ResponsiveText","WithLineBreaks","LineBreaksWithConstraints","WithPadding","DifferentPadding","PaddingWithAnchors"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Hello World',
    x: 50,
    y: 50,
    width: 200,
    height: 50,
    fontSize: 16,
    fillColor: '#000000',
    anchor: 'topLeft',
  },
  render: (args) => (
    <svg width="300" height="150">
      <Label {...args} />
    </svg>
  ),
}`,...d.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  argTypes: { text: { control: 'object' } },
  args: {
    text: [
      { text: 'Household ', fontWeight: 700, lineHeight: 1.8 },
      { text: 'spending', fontStyle: 'italic' },
      { text: '\\n30%', fillColor: '#1666be', fontSize: 28, fontWeight: 700, lineHeight: 1.1 },
      { text: ' on housing', fontSize: 14 },
    ],
    anchor: 'center',
    fontSize: 18,
    lineHeight: 1.35,
    fillColor: '#17263e',
    width: 260,
    height: 110,
    backgroundColor: '#f1f6fc',
    borderRadius: 8,
  },
  render: (args) => (
    <svg width="260" height="110">
      <Label {...args} />
    </svg>
  ),
}`,...x.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Centered Text',
    x: 50,
    y: 50,
    width: 200,
    height: 50,
    fontSize: 16,
    anchor: 'center',
    fillColor: '#000000',
  },
  render: (args) => (
    <svg width="300" height="150">
      <rect x={args.x} y={args.y} width={args.width} height={args.height} className={styles.boundingBox} />
      <Label {...args} />
    </svg>
  ),
}`,...g.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Styled Text',
    x: 50,
    y: 50,
    width: 200,
    height: 50,
    fontSize: 20,
    fontWeight: 'bold',
    fillColor: '#3366CC',
    strokeColor: '#000000',
    strokeWidth: 0.5,
  },
  render: (args) => (
    <svg width="300" height="150">
      <Label {...args} />
    </svg>
  ),
}`,...f.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Text with background',
    x: 50,
    y: 50,
    width: 200,
    height: 50,
    fontSize: 16,
    fillColor: 'white',
    anchor: 'center',
    backgroundColor: '#3366CC',
  },
  render: (args) => {
    const { fillColor, ...labelProps } = args;

    return (
      <svg width="300" height="150">
        <Label {...labelProps} fillColor={fillColor} />
      </svg>
    );
  },
}`,...m.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'This is a long text that should wrap to multiple lines when it exceeds the width of its container',
    x: 20,
    y: 20,
    width: 150,
    height: 100,
    fontSize: 14,
    lineHeight: 1.3,
    fillColor: '#333',
  },
  render: (args) => (
    <svg width="300" height="150">
      <Rect
        x={args.x}
        y={args.y}
        width={args.width}
        height={args.height}
        fillColor="none"
        strokeColor="#cccccc"
        strokeWidth={1}
        strokeDasharray="4 2"
      />
      <Label {...args} />
    </svg>
  ),
}`,...y.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'This is a long text that will be truncated with an ellipsis',
    x: 20,
    y: 20,
    width: 150,
    height: 30,
    fontSize: 14,
    ellipsis: true,
    fillColor: '#333',
  },
  render: (args) => (
    <svg width="300" height="150">
      <rect x={args.x} y={args.y} width={args.width} height={args.height} className={styles.boundingBox} />
      <Label {...args} />
    </svg>
  ),
}`,...p.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'This is a really long text that will be truncated after a certain number of lines. We want to show how the truncation works based on the available height.',
    x: 20,
    y: 20,
    width: 150,
    height: 80,
    fontSize: 14,
    lineHeight: 1.3,
    ellipsis: true,
    fillColor: '#333',
  },
  render: (args) => (
    <svg width="300" height="150">
      <Rect
        x={args.x}
        y={args.y}
        width={args.width}
        height={args.height}
        fillColor="none"
        strokeColor="#cccccc"
        strokeWidth={1}
        strokeDasharray="4 2"
      />
      <Label {...args} />
    </svg>
  ),
}`,...u.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'This text will be truncated based on the available height, which is very small in this example.',
    x: 20,
    y: 20,
    width: 150,
    height: 40,
    fontSize: 14,
    lineHeight: 1.3,
    ellipsis: true,
    fillColor: '#333',
  },
  render: (args) => (
    <svg width="300" height="150">
      <rect x={args.x} y={args.y} width={args.width} height={args.height} className={styles.errorBoundingBox} />
      <Label {...args} />
    </svg>
  ),
}`,...w.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'This text has a very small height constraint that should only allow a single line of text with truncation.',
    x: 20,
    y: 20,
    width: 200,
    height: 20,
    fontSize: 14,
    lineHeight: 1.3,
    ellipsis: true,
    fillColor: '#333',
  },
  render: (args) => (
    <svg width="300" height="150">
      <rect x={args.x} y={args.y} width={args.width} height={args.height} className={styles.errorBoundingBox} />
      <Label {...args} />
    </svg>
  ),
}`,...b.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width="480" height="600">
      {/* Grid for reference */}
      <g className={styles.gridLine}>
        {Array.from({ length: 16 }, (_, i) => i * 40).map((y) => (
          <line key={\`h$\{y}\`} x1={0} y1={y} x2={480} y2={y} />
        ))}
        {Array.from({ length: 13 }, (_, i) => i * 40).map((x) => (
          <line key={\`v$\{x}\`} x1={x} y1={0} x2={x} y2={600} />
        ))}
      </g>

      {/* Legend */}
      <g transform="translate(160, 480)">
        <rect x={0} y={0} width={160} height={80} fill="white" stroke="#cccccc" strokeWidth={1} />
        <circle cx={15} cy={25} r={3} fill="red" />
        <text x={25} y={29} fontSize="12" fill="#333">
          Anchor point
        </text>
        <rect x={10} y={50} width={10} height={10} fill="none" stroke="#cccccc" strokeWidth={1} />
        <text x={25} y={59} fontSize="12" fill="#333">
          Text bounding box
        </text>
      </g>

      {/* 3x3 Grid of rotation anchors */}
      {anchorGrid.map((config) => {
        // Calculate position in grid to align with the 40px background grid
        const x = 40 + config.col * 160;
        const y = 40 + config.row * 160;

        // Calculate anchor point coordinates for red dot
        let anchorX = x;
        let anchorY = y;

        // Horizontal anchor point
        if (config.anchor.includes('Center') || config.anchor === 'center') anchorX += 40;
        else if (config.anchor.includes('Right')) anchorX += 80;

        // Vertical anchor point
        if (config.anchor.startsWith('center')) anchorY += 40;
        else if (config.anchor.startsWith('bottom')) anchorY += 80;

        return (
          <g key={config.anchor}>
            <rect x={x} y={y} width={80} height={80} fill="none" stroke="#cccccc" strokeWidth={1} />
            <circle cx={anchorX} cy={anchorY} r={3} fill="red" />
            <Label
              text={config.label}
              x={x}
              y={y}
              width={80}
              height={80}
              fontSize={12}
              anchor={config.anchor}
              fillColor="#333"
            />
          </g>
        );
      })}
    </svg>
  ),
}`,...k.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width="480" height="600">
      {/* Grid for reference */}
      <g stroke="#eee" strokeWidth={1}>
        {Array.from({ length: 16 }, (_, i) => i * 40).map((y) => (
          <line key={\`h$\{y}\`} x1={0} y1={y} x2={480} y2={y} />
        ))}
        {Array.from({ length: 13 }, (_, i) => i * 40).map((x) => (
          <line key={\`v$\{x}\`} x1={x} y1={0} x2={x} y2={600} />
        ))}
      </g>

      {/* Legend */}
      <g transform="translate(160, 480)">
        <rect x={0} y={0} width={160} height={80} fill="white" stroke="#cccccc" strokeWidth={1} />
        <circle cx={15} cy={25} r={3} fill="red" />
        <text x={25} y={29} fontSize="12" fill="#333">
          Anchor point
        </text>
        <rect x={10} y={50} width={10} height={10} fill="none" stroke="#cccccc" strokeWidth={1} />
        <text x={25} y={59} fontSize="12" fill="#333">
          Text bounding box
        </text>
      </g>

      {/* 3x3 Grid of rotation anchors */}
      {anchorGrid.map((config) => {
        // Calculate position in grid to align with the 40px background grid
        const x = 40 + config.col * 160;
        const y = 40 + config.row * 160;

        // Calculate anchor point coordinates for red dot
        let anchorX = x;
        let anchorY = y;

        // Horizontal anchor point
        if (config.anchor.includes('Center') || config.anchor === 'center') anchorX += 40;
        else if (config.anchor.includes('Right')) anchorX += 80;

        // Vertical anchor point
        if (config.anchor.startsWith('center')) anchorY += 40;
        else if (config.anchor.startsWith('bottom')) anchorY += 80;

        return (
          <g key={config.anchor}>
            <rect x={x} y={y} width={80} height={80} fill="none" stroke="#cccccc" strokeWidth={1} />
            <circle cx={anchorX} cy={anchorY} r={3} fill="red" />
            <Label
              text={config.label}
              x={x}
              y={y}
              width={80}
              height={80}
              fontSize={12}
              anchor={config.anchor}
              fillColor="#333"
              rotation={45}
            />
          </g>
        );
      })}
    </svg>
  ),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width="480" height="600">
      {/* Grid for reference */}
      <g stroke="#eee" strokeWidth={1}>
        {Array.from({ length: 16 }, (_, i) => i * 40).map((y) => (
          <line key={\`h$\{y}\`} x1={0} y1={y} x2={480} y2={y} />
        ))}
        {Array.from({ length: 13 }, (_, i) => i * 40).map((x) => (
          <line key={\`v$\{x}\`} x1={x} y1={0} x2={x} y2={600} />
        ))}
      </g>

      {/* Legend */}
      <g transform="translate(160, 480)">
        <rect x={0} y={0} width={160} height={80} fill="white" stroke="#cccccc" strokeWidth={1} />
        <circle cx={15} cy={25} r={3} fill="red" />
        <text x={25} y={29} fontSize="12" fill="#333">
          Anchor point
        </text>
        <rect x={10} y={50} width={10} height={10} fill="none" stroke="#cccccc" strokeWidth={1} />
        <text x={25} y={59} fontSize="12" fill="#333">
          Text bounding box
        </text>
      </g>

      {/* 3x3 Grid of rotation anchors */}
      {anchorGrid.map((config) => {
        // Calculate position in grid to align with the 40px background grid
        const x = 40 + config.col * 160;
        const y = 40 + config.row * 160;

        // Calculate anchor point coordinates for red dot
        let anchorX = x;
        let anchorY = y;

        // Horizontal anchor point
        if (config.anchor.includes('Center') || config.anchor === 'center') anchorX += 40;
        else if (config.anchor.includes('Right')) anchorX += 80;

        // Vertical anchor point
        if (config.anchor.startsWith('center')) anchorY += 40;
        else if (config.anchor.startsWith('bottom')) anchorY += 80;

        return (
          <g key={config.anchor}>
            <rect x={x} y={y} width={80} height={80} fill="none" stroke="#cccccc" strokeWidth={1} />
            <circle cx={anchorX} cy={anchorY} r={3} fill="red" />
            <Label
              text="This is a long text that will be truncated with rotation applied to demonstrate both features working together"
              x={x}
              y={y}
              width={80}
              height={80}
              fontSize={12}
              lineHeight={1.3}
              anchor={config.anchor}
              fillColor="#333"
              rotation={25}
              ellipsis
            />
          </g>
        );
      })}
    </svg>
  ),
}`,...C.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width="500" height="300">
      {/* Background grid */}
      <g stroke="#eee" strokeWidth={1}>
        {Array.from({ length: 8 }, (_, i) => i * 40).map((y) => (
          <line key={\`h$\{y}\`} x1={0} y1={y} x2={500} y2={y} />
        ))}
        {Array.from({ length: 13 }, (_, i) => i * 40).map((x) => (
          <line key={\`v$\{x}\`} x1={x} y1={0} x2={x} y2={300} />
        ))}
      </g>

      {/* Test with rectangular box */}
      <g transform="translate(50, 50)">
        <rect x={0} y={0} width={180} height={50} fill="none" stroke="#cccccc" strokeWidth={1} />
        {/* Horizontal center line */}
        <line x1={0} y1={25} x2={180} y2={25} stroke="red" strokeWidth={0.5} strokeDasharray="2 2" />
        {/* Vertical center line */}
        <line x1={90} y1={0} x2={90} y2={50} stroke="red" strokeWidth={0.5} strokeDasharray="2 2" />
        <Label
          text="Centered Text"
          x={0}
          y={0}
          width={180}
          height={50}
          fontSize={16}
          anchor="center"
          fillColor="#333"
        />
      </g>

      {/* Test with square box */}
      <g transform="translate(300, 50)">
        <rect x={0} y={0} width={100} height={100} fill="none" stroke="#cccccc" strokeWidth={1} />
        {/* Horizontal center line */}
        <line x1={0} y1={50} x2={100} y2={50} stroke="red" strokeWidth={0.5} strokeDasharray="2 2" />
        {/* Vertical center line */}
        <line x1={50} y1={0} x2={50} y2={100} stroke="red" strokeWidth={0.5} strokeDasharray="2 2" />
        <Label text="Square" x={0} y={0} width={100} height={100} fontSize={16} anchor="center" fillColor="#333" />
      </g>

      {/* Test with rotation */}
      <g transform="translate(125, 180)">
        <rect x={0} y={0} width={150} height={80} fill="none" stroke="#cccccc" strokeWidth={1} />
        {/* Horizontal center line */}
        <line x1={0} y1={40} x2={150} y2={40} stroke="red" strokeWidth={0.5} strokeDasharray="2 2" />
        {/* Vertical center line */}
        <line x1={75} y1={0} x2={75} y2={80} stroke="red" strokeWidth={0.5} strokeDasharray="2 2" />
        {/* Center point */}
        <circle cx={75} cy={40} r={3} fill="red" />
        <Label
          text="Rotated Center"
          x={0}
          y={0}
          width={150}
          height={80}
          fontSize={16}
          anchor="center"
          rotation={15}
          fillColor="#333"
        />
      </g>
    </svg>
  ),
}`,...j.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width="600" height="400">
      <g stroke="#eee" strokeWidth={1}>
        {Array.from({ length: 10 }, (_, i) => i * 40).map((y) => (
          <line key={\`h$\{y}\`} x1={0} y1={y} x2={600} y2={y} />
        ))}
        {Array.from({ length: 15 }, (_, i) => i * 40).map((x) => (
          <line key={\`v$\{x}\`} x1={x} y1={0} x2={x} y2={400} />
        ))}
      </g>

      <text x={20} y={30} fontSize={16} fontWeight="bold">
        Anchor Position Examples
      </text>
      <text x={20} y={50} fontSize={12}>
        Each label shows its anchor name and uses that same anchor position
      </text>

      <g transform="translate(100, 100)">
        <rect x={0} y={0} width={400} height={200} fill="none" stroke="#aaaaaa" strokeWidth={1} />

        {anchorGrid.map(({ anchor: anchorPos, col, row }) => {
          const x = col * 200;
          const y = row * 100;

          return (
            <g key={anchorPos}>
              <circle cx={x} cy={y} r={3} fill="red" />
              <Label
                text={anchorPos}
                x={x}
                y={y}
                width={100}
                height={40}
                anchor={anchorPos}
                fontSize={12}
                fillColor="#333"
              />
            </g>
          );
        })}
      </g>
    </svg>
  ),
}`,...W.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Label with tooltip',
    x: 50,
    y: 50,
    width: 200,
    height: 50,
    fontSize: 16,
    fillColor: '#000000',
    anchor: 'center',
    tooltipContent: 'This is a text label with a tooltip',
    isTooltipActive: true,
  },
  render: (args) => (
    <svg width="300" height="150">
      <Label {...args} />
    </svg>
  ),
}`,...z.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Hover for info',
    x: 50,
    y: 50,
    width: 200,
    height: 50,
    fontSize: 16,
    fontWeight: 'bold',
    fillColor: '#3366CC',
    anchor: 'center',
    tooltipContent: (
      <div style={{ textAlign: 'left', padding: '2px' }}>
        <h4 style={{ margin: '0 0 5px 0' }}>Label Info</h4>
        <ul style={{ margin: 0, paddingLeft: 15 }}>
          <li>Font Size: 16px</li>
          <li>Font Weight: Bold</li>
          <li>Color: #3366CC</li>
        </ul>
      </div>
    ),
    isTooltipActive: true,
    tooltipStyle: {
      placement: 'top',
      backgroundColor: 'rgba(0, 0, 0, 0.85)',
      padding: '10px 14px',
      borderRadius: '6px',
    },
  },
  render: (args) => (
    <svg width="300" height="150">
      <Label {...args} />
    </svg>
  ),
}`,...v.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'This text will size automatically',
    x: 50,
    y: 50,
    fontSize: 16,
    fillColor: '#000000',
    anchor: 'topLeft',
    backgroundColor: '#f0f0f0',
    borderWidth: 2,
    borderColor: '#3366CC',
  },
  render: (args) => (
    <svg width="400" height="200">
      <Label {...args} />
      <text x={10} y={180} fontSize="12" fill="#666">
        No width/height specified - auto-sizing based on text content
      </text>
    </svg>
  ),
}`,...L.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width="600" height="400">
      <text x={20} y={30} fontSize={16} fontWeight="bold">
        Min/Max Width and Height Constraints
      </text>

      {/* Short text with minWidth */}
      <g transform="translate(50, 60)">
        <text x={0} y={-10} fontSize={12} fill="#666">
          Short text with minWidth=150
        </text>
        <Label
          text="Short"
          minWidth={150}
          fontSize={14}
          backgroundColor="#e6f3ff"
          borderWidth={1}
          borderColor="#3366CC"
        />
      </g>

      {/* Long text with maxWidth */}
      <g transform="translate(50, 140)">
        <text x={0} y={-10} fontSize={12} fill="#666">
          Long text with maxWidth=200
        </text>
        <Label
          text="This is a very long text that would normally be wider but is constrained by maxWidth"
          maxWidth={200}
          fontSize={14}
          backgroundColor="#fff0e6"
          borderWidth={1}
          borderColor="#ff6600"
          ellipsis
        />
      </g>

      {/* Single line with minHeight */}
      <g transform="translate(50, 220)">
        <text x={0} y={-10} fontSize={12} fill="#666">
          Single line with minHeight=60
        </text>
        <Label
          text="Single line"
          minHeight={60}
          fontSize={14}
          anchor="center"
          backgroundColor="#f0fff0"
          borderWidth={1}
          borderColor="#00cc00"
        />
      </g>

      {/* Multiple constraints combined */}
      <g transform="translate(350, 60)">
        <text x={0} y={-10} fontSize={12} fill="#666">
          Combined: minWidth=120, maxWidth=180, minHeight=40
        </text>
        <Label
          text="Constrained text with multiple limits applied"
          minWidth={120}
          maxWidth={180}
          minHeight={40}
          fontSize={14}
          anchor="center"
          backgroundColor="#ffe6f0"
          borderWidth={1}
          borderColor="#cc0066"
        />
      </g>
    </svg>
  ),
}`,...A.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width="500" height="300">
      <text x={20} y={30} fontSize={16} fontWeight="bold">
        Responsive Text Sizing
      </text>

      {/* Demonstrate different text lengths with same constraints */}
      {['Short', 'Medium length text', 'This is a much longer text that will test the responsive behavior'].map(
        (sample, index) => (
          <g key={sample} transform={\`translate(50, $\{70 + index * 70})\`}>
            <text x={0} y={-10} fontSize={12} fill="#666">
              Text: &quot;{sample.length > 30 ? \`$\{sample.substring(0, 30)}...\` : sample}&quot;
            </text>
            <Label
              text={sample}
              minWidth={100}
              maxWidth={300}
              minHeight={30}
              fontSize={14}
              anchor="centerLeft"
              backgroundColor="#f5f5f5"
              borderWidth={1}
              borderColor="#999999"
            />
          </g>
        ),
      )}
    </svg>
  ),
}`,...T.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'First line\\nSecond line\\nThird line with more text',
    x: 50,
    y: 50,
    width: 200,
    height: 100,
    fontSize: 14,
    lineHeight: 1.4,
    fillColor: '#333',
    backgroundColor: '#f9f9f9',
    borderWidth: 1,
    borderColor: '#cccccc',
  },
  render: (args) => (
    <svg width="300" height="200">
      <Label {...args} />
      <text x={20} y={180} fontSize={12} fill="#666">
        Text with explicit line breaks using actual line feeds
      </text>
    </svg>
  ),
}`,...$.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width="600" height="400">
      <text x={20} y={30} fontSize={16} fontWeight="bold">
        Line Breaks with Height Constraints
      </text>

      {/* Line breaks with sufficient height */}
      <g transform="translate(50, 60)">
        <text x={0} y={-10} fontSize={12} fill="#666">
          Sufficient height for all lines
        </text>
        <rect x={0} y={0} width={200} height={80} className={styles.boundingBox} />
        <Label
          text="Line 1\\nLine 2\\nLine 3\\nLine 4"
          width={200}
          height={80}
          fontSize={14}
          lineHeight={1.3}
          fillColor="#333"
        />
      </g>

      {/* Line breaks with insufficient height */}
      <g transform="translate(50, 180)">
        <text x={0} y={-10} fontSize={12} fill="#666">
          Insufficient height - truncated
        </text>
        <rect x={0} y={0} width={200} height={40} className={styles.errorBoundingBox} />
        <Label text={text} width={200} height={40} fontSize={14} lineHeight={1.3} ellipsis fillColor="#333" />
      </g>

      {/* Mixed line breaks and word wrapping */}
      <g transform="translate(350, 60)">
        <text x={0} y={-10} fontSize={12} fill="#666">
          Line breaks + word wrapping
        </text>
        <rect x={0} y={0} width={150} height={100} className={styles.boundingBox} />
        <Label
          text="Short line\\nThis is a much longer line that will wrap to multiple lines\\nFinal line"
          width={150}
          height={100}
          fontSize={12}
          lineHeight={1.4}
          fillColor="#333"
        />
      </g>

      {/* String literal \\n handling */}
      <g transform="translate(50, 300)">
        <text x={0} y={-10} fontSize={12} fill="#666">
          String literal \\n with truncation
        </text>
        <rect x={0} y={0} width={200} height={40} className={styles.errorBoundingBox} />
        <Label
          text="Line 1\\nLine 2\\nLine 3\\nLine 4"
          width={200}
          height={40}
          fontSize={14}
          lineHeight={1.3}
          ellipsis
          fillColor="#333"
        />
      </g>

      {/* Mixed literal and string \\n */}
      <g transform="translate(350, 300)">
        <text x={0} y={-10} fontSize={12} fill="#666">
          Mixed literal and \\\\n string
        </text>
        <rect x={0} y={0} width={150} height={60} className={styles.boundingBox} />
        <Label
          text={'Real line break\\nString literal \\\\n break\\nAnother real break'}
          width={150}
          height={60}
          fontSize={12}
          lineHeight={1.4}
          ellipsis
          fillColor="#333"
        />
      </g>
    </svg>
  ),
}`,...H.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Text with padding',
    x: 50,
    y: 50,
    width: 200,
    height: 80,
    fontSize: 16,
    fillColor: '#333',
    backgroundColor: '#f0f0f0',
    borderWidth: 1,
    borderColor: '#999',
    padding: 10,
  },
  render: (args) => (
    <svg width="300" height="150">
      <Label {...args} />
      <text x={10} y={150} fontSize="12" fill="#666">
        Uniform padding of 10px on all sides
      </text>
    </svg>
  ),
}`,...M.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Text with different padding on each side',
    x: 50,
    y: 50,
    width: 200,
    height: 80,
    fontSize: 14,
    fillColor: '#333',
    backgroundColor: '#e6f3ff',
    borderWidth: 1,
    borderColor: '#3366cc',
    padding: [20, 10, 5, 15], // [top, right, bottom, left]
    anchor: 'topLeft',
  },
  render: (args) => (
    <svg width="300" height="200">
      <Label {...args} />
      <text x={10} y={150} fontSize="12" fill="#666">
        Padding: [20, 10, 5, 15] - [top, right, bottom, left]
      </text>
    </svg>
  ),
}`,...R.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width="600" height="400">
      <text x={20} y={30} fontSize={16} fontWeight="bold">
        Padding with Different Anchors
      </text>

      {['topLeft', 'center', 'bottomRight'].map((anchorPos, index) => (
        <g key={anchorPos} transform={\`translate($\{50 + index * 180}, 80)\`}>
          <rect
            x={0}
            y={0}
            width={150}
            height={100}
            fill="none"
            stroke="#cccccc"
            strokeWidth={1}
            strokeDasharray="4 2"
          />
          <Label
            text={\`$\{anchorPos} anchor with 10px padding\`}
            x={0}
            y={0}
            width={150}
            height={100}
            fontSize={12}
            anchor={anchorPos as AnchorPosition}
            fillColor="#333"
            backgroundColor="#f5f5f5"
            borderWidth={1}
            borderColor="#999"
            padding={10}
          />
          <text x={0} y={120} fontSize="12" fill="#666">
            Anchor: {anchorPos}
          </text>
        </g>
      ))}

      {/* Different padding values */}
      <text x={20} y={230} fontSize={14} fontWeight="bold">
        Different Padding Values
      </text>
      {[
        { padding: [5, 5, 5, 5], label: 'Uniform: 5px' },
        { padding: [15, 5, 5, 5], label: 'Top: 15px' },
        { padding: [5, 0, 5, 20], label: 'Left: 20px' },
      ].map((config, index) => (
        <g key={config.label} transform={\`translate($\{50 + index * 180}, 250)\`}>
          <rect x={0} y={0} width={150} height={100} fill="none" stroke="#999" strokeWidth={1} />
          <Label
            text="The quick brown fox jumps over the lazy dog"
            x={0}
            y={0}
            width={150}
            height={30}
            fontSize={12}
            lineHeight={1.4}
            anchor="topLeft"
            fillColor="#333"
            backgroundColor="#f9f9f9"
            borderWidth={1}
            borderColor="#cc6600"
            padding={config.padding}
            ellipsis
          />
          <text x={0} y={120} fontSize="12" fill="#666">
            {config.label}
          </text>
        </g>
      ))}
    </svg>
  ),
}`,...D.parameters?.docs?.source}}}},"./src/shapes/Label/index.ts"(e,t,r){let i;r.d(t,{A:()=>Label_Label,v:()=>getLabelAnchorOffset,u:()=>useMeasureLabel});var o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),n=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=r("./src/components/Tooltip/index.ts"),l=r("./src/components/SvgShape/index.ts"),a=r("./src/helpers/propertyUtils/propertyUtils.ts");function getLabelAnchorOffset(e,t,r){let i=0,o=0;return e.includes("Center")||"center"===e?i=t/2:e.includes("Right")&&(i=t),e.startsWith("center")?o=r/2:e.startsWith("bottom")&&(o=r),{x:i,y:o}}function paragraphs(e){let t,r=[{tokens:[]}];for(let i of"string"==typeof e?[{text:e}]:e)for(let e of i.text.replace(/\\n/g,`
`).replace(/\r\n?/g,`
`).match(/\n|[^\S\n]+|\S+/g)??[]){let o=r[r.length-1];`
`===e?(o.breakSection??=i,r.push({tokens:[],breakSection:i}),t=void 0):/^\s/.test(e)?o.tokens.length&&(t=i):(t&&o.tokens.push({text:" ",section:t}),o.tokens.push({text:e,section:i}),t=void 0)}return r}function joinRuns(e){let t=[];for(let r of e){let e=t[t.length-1];e?.section===r.section?e.text+=r.text:t.push({...r})}return t}function wrap(e,t,r){let i=[],o=0,n=-1;for(let s=0;s<=e.length;s++)(s===e.length||" "===e[s].text)&&(n>o&&r(joinRuns(e.slice(o,s)))>t&&(i.push(joinRuns(e.slice(o,n))),o=n+1),n=s);return i.push(joinRuns(e.slice(o))),i}function truncate(e,t,r){let i=e.slice(),o=i.reduce((e,t)=>e+r(t),0);for(;i.length;){let e=i.pop();o-=r(e);let n=Array.from(e.text),suffix=t=>({...e,text:`${n.slice(0,t).join("").trimEnd()}…`});if(o+r(suffix(0))<=t){let e=0,s=n.length;for(;e<s;){let i=Math.ceil((e+s)/2);o+r(suffix(i))<=t?e=i:s=i-1}return[...i,suffix(e)]}}return[]}function clamp(e,t=0,r=1/0){return Math.min(r,Math.max(t,e))}function layoutLabel({text:e,width:t,height:r,minWidth:i,maxWidth:o,minHeight:n,maxHeight:s,padding:l,fontFamily:h="Arial",fontSize:c=12,fontWeight:d="normal",fontStyle:x="normal",lineHeight:g=1.2,ellipsis:f},m=(e,t)=>Array.from(e).length*t.fontSize*.6){let[y,p,u,w]=a.f(l),measure=e=>m(e.text,{fontFamily:e.section.fontFamily??h,fontSize:e.section.fontSize??c,fontWeight:e.section.fontWeight??d,fontStyle:e.section.fontStyle??x}),measureLine=e=>e.reduce((e,t)=>e+measure(t),0),b=paragraphs(e),k=b.reduce((e,{tokens:t})=>Math.max(e,measureLine(joinRuns(t))),0),S=clamp(t??k+w+p,i,o),C=Math.max(0,S-w-p),j=C+Number.EPSILON*Math.max(1,S),W=0,z=b.flatMap(({tokens:e,breakSection:t})=>(C>0&&k>j?wrap(e,j,measureLine):[joinRuns(e)]).map(e=>{let r=e.length?0:t?.fontSize??c,i=r*(t?.lineHeight??g);for(let{section:t}of e){let e=t.fontSize??c;r=Math.max(r,e),i=Math.max(i,e*(t.lineHeight??g))}return{runs:e,size:r,offset:W,bottom:W+=i}})),v=clamp(r??W+y+u,n,s),L=v-y-u+Number.EPSILON*Math.max(1,v)*z.length,A=C>0?z.filter(e=>e.bottom>e.offset&&e.bottom<=L):[];if(f)for(let[e,t]of A.entries())(e===A.length-1&&W>L||measureLine(t.runs)>j)&&(t.runs=truncate(t.runs.length?t.runs:[{text:"",section:{text:""}}],j,measure));return{width:S,height:v,lines:A,textHeight:A[A.length-1]?.bottom??0,fontFamily:h,fontSize:c,fontWeight:d,fontStyle:x}}function measureWithCanvas(){void 0===i&&(i=document.createElement("canvas").getContext("2d"));let e=i;if(e)return(t,{fontFamily:r,fontSize:i,fontWeight:o,fontStyle:n})=>(e.font=`${n} ${o} ${i}px ${r}`,e.measureText(t).width)}function useLabelLayout(){let[e,t]=(0,n.useState)();return(0,n.useEffect)(()=>{let refresh=()=>{let e=measureWithCanvas();t(()=>e)};refresh();let{fonts:e}=document;return e?.addEventListener("loadingdone",refresh),()=>e?.removeEventListener("loadingdone",refresh)},[]),(0,n.useCallback)(t=>layoutLabel(t,e),[e])}function useMeasureLabel(){let e=useLabelLayout();return(0,n.useCallback)(t=>{let{width:r,height:i}=e(t);return{width:r,height:i}},[e])}var h=r("./src/shapes/withOccurrenceKeys/withOccurrenceKeys.ts"),Label_Label=function Label(e){let{id:t,text:r,x:i=0,y:c=0,anchor:d="topLeft",fillColor:x="#000",fillOpacity:g,strokeColor:f,strokeWidth:m=0,strokeOpacity:y,opacity:p,textDecoration:u="none",rotation:w=0,backgroundColor:b="none",backgroundOpacity:k=1,borderOpacity:S=1,borderWidth:C=0,borderRadius:j,borderColor:W,padding:z,className:v,onClick:L,onContextMenu:A,onDoubleClick:T,onMouseDown:$,onMouseUp:H,onMouseEnter:M,onMouseLeave:R,onMouseMove:D,onMouseOver:B,onMouseOut:P,onFocus:N,onBlur:_,tooltipContent:O,isTooltipActive:E,tooltipStyle:F={}}=e,[Y,U]=(0,n.useState)(null),{width:X,height:G,lines:V,textHeight:q,fontFamily:I,fontWeight:K,fontSize:Z,fontStyle:J}=useLabelLayout()(e),[Q,ee,et,er]=a.f(z),ei="start";d.includes("Center")||"center"===d?ei="middle":d.includes("Right")&&(ei="end");let eo=i+er;"middle"===ei?eo=i+er+Math.max(0,X-er-ee)/2:"end"===ei&&(eo=i+X-ee);let en=c+Q;if(d.startsWith("center")){let e=Math.max(0,G-Q-et);en=c+Q+(e-q)/2}else d.startsWith("bottom")&&(en=c+G-q-et);let es=getLabelAnchorOffset(d,X,G),el=0!==w?`rotate(${w} ${i+es.x} ${c+es.y})`:"";return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)("g",{id:t,ref:U,transform:el,className:v,onClick:L,onContextMenu:A,onDoubleClick:T,onMouseDown:$,onMouseUp:H,onMouseEnter:M,onMouseLeave:R,onMouseMove:D,onMouseOver:B,onMouseOut:P,onFocus:N,onBlur:_,children:[(b||C>0)&&(0,o.jsx)("rect",{x:i,y:c,width:X,height:G,fill:b||"none",fillOpacity:k,stroke:W||"none",strokeWidth:C,strokeOpacity:S,rx:j,ry:j,opacity:p}),h.w(V,e=>e.runs.map(e=>e.text).join("")).map(({value:e,key:t})=>(0,o.jsx)(l.A,{as:"text",x:eo,y:en+e.offset,textAnchor:ei,dominantBaseline:"text-before-edge",fill:x,fillOpacity:g,stroke:f,strokeWidth:m,strokeOpacity:y,opacity:"string"==typeof r?p:void 0,fontFamily:I,fontSize:e.size,fontStyle:J,fontWeight:K,textDecoration:"string"==typeof r?u:void 0,xmlSpace:"preserve",children:"string"==typeof r?e.runs[0]?.text:h.w(e.runs,e=>e.text).map(({value:{section:e,text:t},key:r})=>(0,o.jsx)("tspan",{className:e.className,fontFamily:e.fontFamily,fontSize:e.fontSize??Z,fontWeight:e.fontWeight,fontStyle:e.fontStyle,textDecoration:e.textDecoration??u,fill:e.fillColor,fillOpacity:e.fillOpacity,stroke:e.strokeColor,strokeWidth:e.strokeWidth,strokeOpacity:e.strokeOpacity,opacity:e.opacity??p,children:t},r))},t))]}),null!=O&&!1!==O&&(0,o.jsx)(s.m,{active:E,anchor:Y,tooltipStyle:F,children:O})]})}},"./src/shapes/Rect/index.ts"(e,t,r){r.d(t,{A:()=>Rect_Rect});var i=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),n=r("./src/helpers/propertyUtils/propertyUtils.ts"),s=r("./src/components/SvgShape/index.ts"),l=r("./src/components/Tooltip/index.ts"),Rect_Rect=function Rect({id:e,x:t=0,y:r=0,width:a=0,height:h=0,borderRadius:c=0,fillColor:d,fillOpacity:x,strokeColor:g="black",strokeWidth:f=0,strokeOpacity:m,strokeDasharray:y,opacity:p,className:u,tooltipContent:w,isTooltipActive:b,tooltipStyle:k={},onClick:S,onContextMenu:C,onDoubleClick:j,onMouseDown:W,onMouseUp:z,onMouseEnter:v,onMouseLeave:L,onMouseMove:A,onMouseOver:T,onMouseOut:$,onFocus:H,onBlur:M}){let[R,D]=(0,o.useState)(null),B=f;2*f>Math.min(a,h)&&(B=Math.min(a,h)/2);let P={left:t+B/2,top:r+B/2,width:a-B,height:h-B},{borderRadiusTopLeft:N,borderRadiusTopRight:_,borderRadiusBottomLeft:O,borderRadiusBottomRight:E}=n.S(c);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(s.A,{id:e,ref:D,className:u,d:(({left:e,top:t,width:r,height:i,borderRadiusTopLeft:o,borderRadiusTopRight:n,borderRadiusBottomLeft:s,borderRadiusBottomRight:l})=>{let a=Math.min(.5*r,.5*i),h=Math.min(n,a),c=Math.min(l,a),d=Math.min(s,a),x=Math.min(o,a),g=Math.max(r-h-x,0),f=Math.max(r-d-c,0),m=Math.max(i-x-d,0),y=Math.max(i-h-c,0),p=`M ${e+x} ${t} h ${g} `,u=h?`a${h} ${h} 0 0 1 ${h} ${h} `:"",w=`v ${y} `,b=c?`a${c} ${c} 0 0 1 -${c} ${c} `:"",k=`h -${f} `,S=d?`a${d} ${d} 0 0 1 -${d} -${d} `:"",C=`v -${m} `,j=x?`a${x} ${x} 0 0 1 ${x} -${x} `:"";return`${p}${u}${w}${b}${k}${S}${C}${j} Z`})({...P,borderRadiusTopLeft:N,borderRadiusTopRight:_,borderRadiusBottomLeft:O,borderRadiusBottomRight:E}),fill:d,fillOpacity:x,stroke:g,strokeWidth:B,strokeOpacity:m,strokeDasharray:y?.toString(),opacity:p,onClick:S,onContextMenu:C,onDoubleClick:j,onMouseDown:W,onMouseUp:z,onMouseEnter:v,onMouseLeave:L,onMouseMove:A,onMouseOver:T,onMouseOut:$,onFocus:H,onBlur:M}),null!=w&&!1!==w&&(0,i.jsx)(l.m,{active:b,anchor:R,tooltipStyle:k,children:w})]})}},"./src/shapes/withOccurrenceKeys/withOccurrenceKeys.ts"(e,t,r){function withOccurrenceKeys(e,t){let r=new Map;return e.map(e=>{let i=t(e),o=r.get(i)??0;return r.set(i,o+1),{value:e,key:`${o}:${i}`}})}r.d(t,{},{w:withOccurrenceKeys})}}]);
//# sourceMappingURL=shapes-Label-Label-stories.ef3f3735.iframe.bundle.js.map