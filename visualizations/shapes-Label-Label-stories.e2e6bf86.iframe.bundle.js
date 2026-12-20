"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["b"],{"./src/shapes/Label/Label.stories.tsx"(e,t,r){r.r(t),r.d(t,{AlignmentExample:()=>d,AnchorPositionDemo:()=>S,Anchors:()=>b,AutoSizing:()=>L,Default:()=>c,DifferentPadding:()=>H,ExtremeHeightConstraint:()=>w,HeightConstrainedText:()=>y,LineBreaksWithConstraints:()=>A,MultiLineTruncation:()=>p,PaddingWithAnchors:()=>B,ResponsiveText:()=>v,Rotation:()=>u,Styled:()=>g,TruncatedRotation:()=>C,TruncatedText:()=>m,VerticalCenteringTest:()=>k,WithBackground:()=>x,WithCustomTooltip:()=>W,WithLineBreaks:()=>T,WithMinMaxConstraints:()=>z,WithPadding:()=>R,WithTooltip:()=>j,WrappingText:()=>f,__namedExportsOrder:()=>M,default:()=>s});var i=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=r("./src/shapes/Label/index.ts"),n=r("./src/shapes/Rect/index.ts"),l="boundingBox-aPdUC91DH0",a="errorBoundingBox-TUpkq4LyxA";let h=`Line 1
Line 2
Line 3
Line 4`;var s={title:"Shapes/Label",component:o.A,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{text:{control:"text"},x:{control:{type:"number",min:0,max:500}},y:{control:{type:"number",min:0,max:500}},width:{control:{type:"number",min:0,max:500}},height:{control:{type:"number",min:0,max:500}},minWidth:{control:{type:"number",min:0,max:500}},maxWidth:{control:{type:"number",min:0,max:500}},minHeight:{control:{type:"number",min:0,max:500}},maxHeight:{control:{type:"number",min:0,max:500}},fontFamily:{control:"text"},fontSize:{control:{type:"number",min:8,max:72}},fontWeight:{control:"text"},anchor:{control:{type:"select",options:["topLeft","topCenter","topRight","centerLeft","center","centerRight","bottomLeft","bottomCenter","bottomRight"]}},fillColor:{control:"color"},fillOpacity:{control:{type:"number",min:0,max:1,step:.1}},strokeColor:{control:"color"},strokeWidth:{control:{type:"number",min:0,max:10}},strokeOpacity:{control:{type:"number",min:0,max:1,step:.1}},opacity:{control:{type:"number",min:0,max:1,step:.1}},padding:{control:"object",description:"Padding as a single number or array [top, right, bottom, left]"}}};let c={args:{text:"Hello World",x:50,y:50,width:200,height:50,fontSize:16,fillColor:"#000000",anchor:"topLeft"},render:e=>(0,i.jsx)("svg",{width:"300",height:"150",children:(0,i.jsx)(o.A,{...e})})},d={args:{text:"Centered Text",x:50,y:50,width:200,height:50,fontSize:16,anchor:"center",fillColor:"#000000"},render:e=>(0,i.jsxs)("svg",{width:"300",height:"150",children:[(0,i.jsx)("rect",{x:e.x,y:e.y,width:e.width,height:e.height,className:l}),(0,i.jsx)(o.A,{...e})]})},g={args:{text:"Styled Text",x:50,y:50,width:200,height:50,fontSize:20,fontWeight:"bold",fillColor:"#3366CC",strokeColor:"#000000",strokeWidth:.5},render:e=>(0,i.jsx)("svg",{width:"300",height:"150",children:(0,i.jsx)(o.A,{...e})})},x={args:{text:"Text with background",x:50,y:50,width:200,height:50,fontSize:16,fillColor:"white",anchor:"center",backgroundColor:"#3366CC"},render:e=>{let{fillColor:t,...r}=e;return(0,i.jsx)("svg",{width:"300",height:"150",children:(0,i.jsx)(o.A,{...r,fillColor:t})})}},f={args:{text:"This is a long text that should wrap to multiple lines when it exceeds the width of its container",x:20,y:20,width:150,height:100,fontSize:14,lineHeight:1.3,fillColor:"#333"},render:e=>(0,i.jsxs)("svg",{width:"300",height:"150",children:[(0,i.jsx)(n.A,{x:e.x,y:e.y,width:e.width,height:e.height,fillColor:"none",strokeColor:"#cccccc",strokeWidth:1,strokeDasharray:"4 2"}),(0,i.jsx)(o.A,{...e})]})},m={args:{text:"This is a long text that will be truncated with an ellipsis",x:20,y:20,width:150,height:30,fontSize:14,ellipsis:!0,fillColor:"#333"},render:e=>(0,i.jsxs)("svg",{width:"300",height:"150",children:[(0,i.jsx)("rect",{x:e.x,y:e.y,width:e.width,height:e.height,className:l}),(0,i.jsx)(o.A,{...e})]})},p={args:{text:"This is a really long text that will be truncated after a certain number of lines. We want to show how the truncation works based on the available height.",x:20,y:20,width:150,height:80,fontSize:14,lineHeight:1.3,ellipsis:!0,fillColor:"#333"},render:e=>(0,i.jsxs)("svg",{width:"300",height:"150",children:[(0,i.jsx)(n.A,{x:e.x,y:e.y,width:e.width,height:e.height,fillColor:"none",strokeColor:"#cccccc",strokeWidth:1,strokeDasharray:"4 2"}),(0,i.jsx)(o.A,{...e})]})},y={args:{text:"This text will be truncated based on the available height, which is very small in this example.",x:20,y:20,width:150,height:40,fontSize:14,lineHeight:1.3,ellipsis:!0,fillColor:"#333"},render:e=>(0,i.jsxs)("svg",{width:"300",height:"150",children:[(0,i.jsx)("rect",{x:e.x,y:e.y,width:e.width,height:e.height,className:a}),(0,i.jsx)(o.A,{...e})]})},w={args:{text:"This text has a very small height constraint that should only allow a single line of text with truncation.",x:20,y:20,width:200,height:20,fontSize:14,lineHeight:1.3,ellipsis:!0,fillColor:"#333"},render:e=>(0,i.jsxs)("svg",{width:"300",height:"150",children:[(0,i.jsx)("rect",{x:e.x,y:e.y,width:e.width,height:e.height,className:a}),(0,i.jsx)(o.A,{...e})]})},b={render:()=>(0,i.jsxs)("svg",{width:"480",height:"600",children:[(0,i.jsxs)("g",{className:"gridLine-_67cjYCbgH",children:[Array.from({length:16}).map((e,t)=>(0,i.jsx)("line",{x1:0,y1:40*t,x2:480,y2:40*t},`h${t}`)),Array.from({length:13}).map((e,t)=>(0,i.jsx)("line",{x1:40*t,y1:0,x2:40*t,y2:600},`v${t}`))]}),(0,i.jsxs)("g",{transform:"translate(160, 480)",children:[(0,i.jsx)("rect",{x:0,y:0,width:160,height:80,fill:"white",stroke:"#cccccc",strokeWidth:1}),(0,i.jsx)("circle",{cx:15,cy:25,r:3,fill:"red"}),(0,i.jsx)("text",{x:25,y:29,fontSize:"12",fill:"#333",children:"Anchor point"}),(0,i.jsx)("rect",{x:10,y:50,width:10,height:10,fill:"none",stroke:"#cccccc",strokeWidth:1}),(0,i.jsx)("text",{x:25,y:59,fontSize:"12",fill:"#333",children:"Text bounding box"})]}),[{row:0,col:0,anchor:"topLeft",label:"Top-Left"},{row:0,col:1,anchor:"topCenter",label:"Top-Center"},{row:0,col:2,anchor:"topRight",label:"Top-Right"},{row:1,col:0,anchor:"centerLeft",label:"Center-Left"},{row:1,col:1,anchor:"center",label:"Center"},{row:1,col:2,anchor:"centerRight",label:"Center-Right"},{row:2,col:0,anchor:"bottomLeft",label:"Bottom-Left"},{row:2,col:1,anchor:"bottomCenter",label:"Bottom-Center"},{row:2,col:2,anchor:"bottomRight",label:"Bottom-Right"}].map((e,t)=>{let r=40+160*e.col,n=40+160*e.row,l=r,a=n;return e.anchor.includes("Center")||"center"===e.anchor?l+=40:e.anchor.includes("Right")&&(l+=80),e.anchor.startsWith("center")?a+=40:e.anchor.startsWith("bottom")&&(a+=80),(0,i.jsxs)("g",{children:[(0,i.jsx)("rect",{x:r,y:n,width:80,height:80,fill:"none",stroke:"#cccccc",strokeWidth:1}),(0,i.jsx)("circle",{cx:l,cy:a,r:3,fill:"red"}),(0,i.jsx)(o.A,{text:e.label,x:r,y:n,width:80,height:80,fontSize:12,anchor:e.anchor,fillColor:"#333"})]},t)})]})},u={render:()=>(0,i.jsxs)("svg",{width:"480",height:"600",children:[(0,i.jsxs)("g",{stroke:"#eee",strokeWidth:1,children:[Array.from({length:16}).map((e,t)=>(0,i.jsx)("line",{x1:0,y1:40*t,x2:480,y2:40*t},`h${t}`)),Array.from({length:13}).map((e,t)=>(0,i.jsx)("line",{x1:40*t,y1:0,x2:40*t,y2:600},`v${t}`))]}),(0,i.jsxs)("g",{transform:"translate(160, 480)",children:[(0,i.jsx)("rect",{x:0,y:0,width:160,height:80,fill:"white",stroke:"#cccccc",strokeWidth:1}),(0,i.jsx)("circle",{cx:15,cy:25,r:3,fill:"red"}),(0,i.jsx)("text",{x:25,y:29,fontSize:"12",fill:"#333",children:"Anchor point"}),(0,i.jsx)("rect",{x:10,y:50,width:10,height:10,fill:"none",stroke:"#cccccc",strokeWidth:1}),(0,i.jsx)("text",{x:25,y:59,fontSize:"12",fill:"#333",children:"Text bounding box"})]}),[{row:0,col:0,anchor:"topLeft",label:"Top-Left"},{row:0,col:1,anchor:"topCenter",label:"Top-Center"},{row:0,col:2,anchor:"topRight",label:"Top-Right"},{row:1,col:0,anchor:"centerLeft",label:"Center-Left"},{row:1,col:1,anchor:"center",label:"Center"},{row:1,col:2,anchor:"centerRight",label:"Center-Right"},{row:2,col:0,anchor:"bottomLeft",label:"Bottom-Left"},{row:2,col:1,anchor:"bottomCenter",label:"Bottom-Center"},{row:2,col:2,anchor:"bottomRight",label:"Bottom-Right"}].map((e,t)=>{let r=40+160*e.col,n=40+160*e.row,l=r,a=n;return e.anchor.includes("Center")||"center"===e.anchor?l+=40:e.anchor.includes("Right")&&(l+=80),e.anchor.startsWith("center")?a+=40:e.anchor.startsWith("bottom")&&(a+=80),(0,i.jsxs)("g",{children:[(0,i.jsx)("rect",{x:r,y:n,width:80,height:80,fill:"none",stroke:"#cccccc",strokeWidth:1}),(0,i.jsx)("circle",{cx:l,cy:a,r:3,fill:"red"}),(0,i.jsx)(o.A,{text:e.label,x:r,y:n,width:80,height:80,fontSize:12,anchor:e.anchor,fillColor:"#333",rotation:45})]},t)})]})},C={render:()=>(0,i.jsxs)("svg",{width:"480",height:"600",children:[(0,i.jsxs)("g",{stroke:"#eee",strokeWidth:1,children:[Array.from({length:16}).map((e,t)=>(0,i.jsx)("line",{x1:0,y1:40*t,x2:480,y2:40*t},`h${t}`)),Array.from({length:13}).map((e,t)=>(0,i.jsx)("line",{x1:40*t,y1:0,x2:40*t,y2:600},`v${t}`))]}),(0,i.jsxs)("g",{transform:"translate(160, 480)",children:[(0,i.jsx)("rect",{x:0,y:0,width:160,height:80,fill:"white",stroke:"#cccccc",strokeWidth:1}),(0,i.jsx)("circle",{cx:15,cy:25,r:3,fill:"red"}),(0,i.jsx)("text",{x:25,y:29,fontSize:"12",fill:"#333",children:"Anchor point"}),(0,i.jsx)("rect",{x:10,y:50,width:10,height:10,fill:"none",stroke:"#cccccc",strokeWidth:1}),(0,i.jsx)("text",{x:25,y:59,fontSize:"12",fill:"#333",children:"Text bounding box"})]}),[{row:0,col:0,anchor:"topLeft",label:"Top-Left"},{row:0,col:1,anchor:"topCenter",label:"Top-Center"},{row:0,col:2,anchor:"topRight",label:"Top-Right"},{row:1,col:0,anchor:"centerLeft",label:"Center-Left"},{row:1,col:1,anchor:"center",label:"Center"},{row:1,col:2,anchor:"centerRight",label:"Center-Right"},{row:2,col:0,anchor:"bottomLeft",label:"Bottom-Left"},{row:2,col:1,anchor:"bottomCenter",label:"Bottom-Center"},{row:2,col:2,anchor:"bottomRight",label:"Bottom-Right"}].map((e,t)=>{let r=40+160*e.col,n=40+160*e.row,l=r,a=n;return e.anchor.includes("Center")||"center"===e.anchor?l+=40:e.anchor.includes("Right")&&(l+=80),e.anchor.startsWith("center")?a+=40:e.anchor.startsWith("bottom")&&(a+=80),(0,i.jsxs)("g",{children:[(0,i.jsx)("rect",{x:r,y:n,width:80,height:80,fill:"none",stroke:"#cccccc",strokeWidth:1}),(0,i.jsx)("circle",{cx:l,cy:a,r:3,fill:"red"}),(0,i.jsx)(o.A,{text:"This is a long text that will be truncated with rotation applied to demonstrate both features working together",x:r,y:n,width:80,height:80,fontSize:12,lineHeight:1.3,anchor:e.anchor,fillColor:"#333",rotation:25,ellipsis:!0})]},t)})]})},k={render:()=>(0,i.jsxs)("svg",{width:"500",height:"300",children:[(0,i.jsxs)("g",{stroke:"#eee",strokeWidth:1,children:[Array.from({length:8}).map((e,t)=>(0,i.jsx)("line",{x1:0,y1:40*t,x2:500,y2:40*t},`h${t}`)),Array.from({length:13}).map((e,t)=>(0,i.jsx)("line",{x1:40*t,y1:0,x2:40*t,y2:300},`v${t}`))]}),(0,i.jsxs)("g",{transform:"translate(50, 50)",children:[(0,i.jsx)("rect",{x:0,y:0,width:180,height:50,fill:"none",stroke:"#cccccc",strokeWidth:1}),(0,i.jsx)("line",{x1:0,y1:25,x2:180,y2:25,stroke:"red",strokeWidth:.5,strokeDasharray:"2 2"}),(0,i.jsx)("line",{x1:90,y1:0,x2:90,y2:50,stroke:"red",strokeWidth:.5,strokeDasharray:"2 2"}),(0,i.jsx)(o.A,{text:"Centered Text",x:0,y:0,width:180,height:50,fontSize:16,anchor:"center",fillColor:"#333"})]}),(0,i.jsxs)("g",{transform:"translate(300, 50)",children:[(0,i.jsx)("rect",{x:0,y:0,width:100,height:100,fill:"none",stroke:"#cccccc",strokeWidth:1}),(0,i.jsx)("line",{x1:0,y1:50,x2:100,y2:50,stroke:"red",strokeWidth:.5,strokeDasharray:"2 2"}),(0,i.jsx)("line",{x1:50,y1:0,x2:50,y2:100,stroke:"red",strokeWidth:.5,strokeDasharray:"2 2"}),(0,i.jsx)(o.A,{text:"Square",x:0,y:0,width:100,height:100,fontSize:16,anchor:"center",fillColor:"#333"})]}),(0,i.jsxs)("g",{transform:"translate(125, 180)",children:[(0,i.jsx)("rect",{x:0,y:0,width:150,height:80,fill:"none",stroke:"#cccccc",strokeWidth:1}),(0,i.jsx)("line",{x1:0,y1:40,x2:150,y2:40,stroke:"red",strokeWidth:.5,strokeDasharray:"2 2"}),(0,i.jsx)("line",{x1:75,y1:0,x2:75,y2:80,stroke:"red",strokeWidth:.5,strokeDasharray:"2 2"}),(0,i.jsx)("circle",{cx:75,cy:40,r:3,fill:"red"}),(0,i.jsx)(o.A,{text:"Rotated Center",x:0,y:0,width:150,height:80,fontSize:16,anchor:"center",rotation:15,fillColor:"#333"})]})]})},S={render:()=>(0,i.jsxs)("svg",{width:"600",height:"400",children:[(0,i.jsxs)("g",{stroke:"#eee",strokeWidth:1,children:[Array.from({length:10}).map((e,t)=>(0,i.jsx)("line",{x1:0,y1:40*t,x2:600,y2:40*t},`h${t}`)),Array.from({length:15}).map((e,t)=>(0,i.jsx)("line",{x1:40*t,y1:0,x2:40*t,y2:400},`v${t}`))]}),(0,i.jsx)("text",{x:20,y:30,fontSize:16,fontWeight:"bold",children:"Anchor Position Examples"}),(0,i.jsx)("text",{x:20,y:50,fontSize:12,children:"Each label shows its anchor name and uses that same anchor position"}),(0,i.jsxs)("g",{transform:"translate(100, 100)",children:[(0,i.jsx)("rect",{x:0,y:0,width:400,height:200,fill:"none",stroke:"#aaaaaa",strokeWidth:1}),["topLeft","topCenter","topRight","centerLeft","center","centerRight","bottomLeft","bottomCenter","bottomRight"].map((e,t)=>{let r=Math.floor(t/3),n=t%3*200,l=100*r;return(0,i.jsxs)("g",{children:[(0,i.jsx)("circle",{cx:n,cy:l,r:3,fill:"red"}),(0,i.jsx)(o.A,{text:e,x:n,y:l,width:100,height:40,anchor:e,fontSize:12,fillColor:"#333"})]},e)})]})]})},j={args:{text:"Label with tooltip",x:50,y:50,width:200,height:50,fontSize:16,fillColor:"#000000",anchor:"center",tooltipContent:"This is a text label with a tooltip",isTooltipActive:!0},render:e=>(0,i.jsx)("svg",{width:"300",height:"150",children:(0,i.jsx)(o.A,{...e})})},W={args:{text:"Hover for info",x:50,y:50,width:200,height:50,fontSize:16,fontWeight:"bold",fillColor:"#3366CC",anchor:"center",tooltipContent:(0,i.jsxs)("div",{style:{textAlign:"left",padding:"2px"},children:[(0,i.jsx)("h4",{style:{margin:"0 0 5px 0"},children:"Label Info"}),(0,i.jsxs)("ul",{style:{margin:0,paddingLeft:15},children:[(0,i.jsx)("li",{children:"Font Size: 16px"}),(0,i.jsx)("li",{children:"Font Weight: Bold"}),(0,i.jsx)("li",{children:"Color: #3366CC"})]})]}),isTooltipActive:!0,tooltipStyle:{placement:"top",backgroundColor:"rgba(0, 0, 0, 0.85)",padding:"10px 14px",borderRadius:"6px"}},render:e=>(0,i.jsx)("svg",{width:"300",height:"150",children:(0,i.jsx)(o.A,{...e})})},L={args:{text:"This text will size automatically",x:50,y:50,fontSize:16,fillColor:"#000000",anchor:"topLeft",backgroundColor:"#f0f0f0",borderWidth:2,borderColor:"#3366CC"},render:e=>(0,i.jsxs)("svg",{width:"400",height:"200",children:[(0,i.jsx)(o.A,{...e}),(0,i.jsx)("text",{x:10,y:180,fontSize:"12",fill:"#666",children:"No width/height specified - auto-sizing based on text content"})]})},z={render:()=>(0,i.jsxs)("svg",{width:"600",height:"400",children:[(0,i.jsx)("text",{x:20,y:30,fontSize:16,fontWeight:"bold",children:"Min/Max Width and Height Constraints"}),(0,i.jsxs)("g",{transform:"translate(50, 60)",children:[(0,i.jsx)("text",{x:0,y:-10,fontSize:12,fill:"#666",children:"Short text with minWidth=150"}),(0,i.jsx)(o.A,{text:"Short",minWidth:150,fontSize:14,backgroundColor:"#e6f3ff",borderWidth:1,borderColor:"#3366CC"})]}),(0,i.jsxs)("g",{transform:"translate(50, 140)",children:[(0,i.jsx)("text",{x:0,y:-10,fontSize:12,fill:"#666",children:"Long text with maxWidth=200"}),(0,i.jsx)(o.A,{text:"This is a very long text that would normally be wider but is constrained by maxWidth",maxWidth:200,fontSize:14,backgroundColor:"#fff0e6",borderWidth:1,borderColor:"#ff6600",ellipsis:!0})]}),(0,i.jsxs)("g",{transform:"translate(50, 220)",children:[(0,i.jsx)("text",{x:0,y:-10,fontSize:12,fill:"#666",children:"Single line with minHeight=60"}),(0,i.jsx)(o.A,{text:"Single line",minHeight:60,fontSize:14,anchor:"center",backgroundColor:"#f0fff0",borderWidth:1,borderColor:"#00cc00"})]}),(0,i.jsxs)("g",{transform:"translate(350, 60)",children:[(0,i.jsx)("text",{x:0,y:-10,fontSize:12,fill:"#666",children:"Combined: minWidth=120, maxWidth=180, minHeight=40"}),(0,i.jsx)(o.A,{text:"Constrained text with multiple limits applied",minWidth:120,maxWidth:180,minHeight:40,fontSize:14,anchor:"center",backgroundColor:"#ffe6f0",borderWidth:1,borderColor:"#cc0066"})]})]})},v={render:()=>(0,i.jsxs)("svg",{width:"500",height:"300",children:[(0,i.jsx)("text",{x:20,y:30,fontSize:16,fontWeight:"bold",children:"Responsive Text Sizing"}),["Short","Medium length text","This is a much longer text that will test the responsive behavior"].map((e,t)=>(0,i.jsxs)("g",{transform:`translate(50, ${70+70*t})`,children:[(0,i.jsxs)("text",{x:0,y:-10,fontSize:12,fill:"#666",children:['Text: "',e.length>30?e.substring(0,30)+"...":e,'"']}),(0,i.jsx)(o.A,{text:e,minWidth:100,maxWidth:300,minHeight:30,fontSize:14,anchor:"centerLeft",backgroundColor:"#f5f5f5",borderWidth:1,borderColor:"#999999"})]},t))]})},T={args:{text:`First line
Second line
Third line with more text`,x:50,y:50,width:200,height:100,fontSize:14,lineHeight:1.4,fillColor:"#333",backgroundColor:"#f9f9f9",borderWidth:1,borderColor:"#cccccc"},render:e=>(0,i.jsxs)("svg",{width:"300",height:"200",children:[(0,i.jsx)(o.A,{...e}),(0,i.jsx)("text",{x:20,y:180,fontSize:12,fill:"#666",children:"Text with explicit line breaks using actual line feeds"})]})},A={render:()=>(0,i.jsxs)("svg",{width:"600",height:"400",children:[(0,i.jsx)("text",{x:20,y:30,fontSize:16,fontWeight:"bold",children:"Line Breaks with Height Constraints"}),(0,i.jsxs)("g",{transform:"translate(50, 60)",children:[(0,i.jsx)("text",{x:0,y:-10,fontSize:12,fill:"#666",children:"Sufficient height for all lines"}),(0,i.jsx)("rect",{x:0,y:0,width:200,height:80,className:l}),(0,i.jsx)(o.A,{text:"Line 1\\nLine 2\\nLine 3\\nLine 4",width:200,height:80,fontSize:14,lineHeight:1.3,fillColor:"#333"})]}),(0,i.jsxs)("g",{transform:"translate(50, 180)",children:[(0,i.jsx)("text",{x:0,y:-10,fontSize:12,fill:"#666",children:"Insufficient height - truncated"}),(0,i.jsx)("rect",{x:0,y:0,width:200,height:40,className:a}),(0,i.jsx)(o.A,{text:h,width:200,height:40,fontSize:14,lineHeight:1.3,ellipsis:!0,fillColor:"#333"})]}),(0,i.jsxs)("g",{transform:"translate(350, 60)",children:[(0,i.jsx)("text",{x:0,y:-10,fontSize:12,fill:"#666",children:"Line breaks + word wrapping"}),(0,i.jsx)("rect",{x:0,y:0,width:150,height:100,className:l}),(0,i.jsx)(o.A,{text:"Short line\\nThis is a much longer line that will wrap to multiple lines\\nFinal line",width:150,height:100,fontSize:12,lineHeight:1.4,fillColor:"#333"})]}),(0,i.jsxs)("g",{transform:"translate(50, 300)",children:[(0,i.jsx)("text",{x:0,y:-10,fontSize:12,fill:"#666",children:"String literal \\n with truncation"}),(0,i.jsx)("rect",{x:0,y:0,width:200,height:40,className:a}),(0,i.jsx)(o.A,{text:"Line 1\\nLine 2\\nLine 3\\nLine 4",width:200,height:40,fontSize:14,lineHeight:1.3,ellipsis:!0,fillColor:"#333"})]}),(0,i.jsxs)("g",{transform:"translate(350, 300)",children:[(0,i.jsx)("text",{x:0,y:-10,fontSize:12,fill:"#666",children:"Mixed literal and \\\\n string"}),(0,i.jsx)("rect",{x:0,y:0,width:150,height:60,className:l}),(0,i.jsx)(o.A,{text:`Real line break
String literal \\n break
Another real break`,width:150,height:60,fontSize:12,lineHeight:1.4,ellipsis:!0,fillColor:"#333"})]})]})},R={args:{text:"Text with padding",x:50,y:50,width:200,height:80,fontSize:16,fillColor:"#333",backgroundColor:"#f0f0f0",borderWidth:1,borderColor:"#999",padding:10},render:e=>(0,i.jsxs)("svg",{width:"300",height:"150",children:[(0,i.jsx)(o.A,{...e}),(0,i.jsx)("text",{x:10,y:150,fontSize:"12",fill:"#666",children:"Uniform padding of 10px on all sides"})]})},H={args:{text:"Text with different padding on each side",x:50,y:50,width:200,height:80,fontSize:14,fillColor:"#333",backgroundColor:"#e6f3ff",borderWidth:1,borderColor:"#3366cc",padding:[20,10,5,15],anchor:"topLeft"},render:e=>(0,i.jsxs)("svg",{width:"300",height:"200",children:[(0,i.jsx)(o.A,{...e}),(0,i.jsx)("text",{x:10,y:150,fontSize:"12",fill:"#666",children:"Padding: [20, 10, 5, 15] - [top, right, bottom, left]"})]})},B={render:()=>(0,i.jsxs)("svg",{width:"600",height:"400",children:[(0,i.jsx)("text",{x:20,y:30,fontSize:16,fontWeight:"bold",children:"Padding with Different Anchors"}),["topLeft","center","bottomRight"].map((e,t)=>(0,i.jsxs)("g",{transform:`translate(${50+180*t}, 80)`,children:[(0,i.jsx)("rect",{x:0,y:0,width:150,height:100,fill:"none",stroke:"#cccccc",strokeWidth:1,strokeDasharray:"4 2"}),(0,i.jsx)(o.A,{text:`${e} anchor with 10px padding`,x:0,y:0,width:150,height:100,fontSize:12,anchor:e,fillColor:"#333",backgroundColor:"#f5f5f5",borderWidth:1,borderColor:"#999",padding:10}),(0,i.jsxs)("text",{x:0,y:120,fontSize:"12",fill:"#666",children:["Anchor: ",e]})]},e)),(0,i.jsx)("text",{x:20,y:230,fontSize:14,fontWeight:"bold",children:"Different Padding Values"}),[{padding:[5,5,5,5],label:"Uniform: 5px"},{padding:[15,5,5,5],label:"Top: 15px"},{padding:[5,0,5,20],label:"Left: 20px"}].map((e,t)=>(0,i.jsxs)("g",{transform:`translate(${50+180*t}, 250)`,children:[(0,i.jsx)("rect",{x:0,y:0,width:150,height:100,fill:"none",stroke:"#999",strokeWidth:1}),(0,i.jsx)(o.A,{text:"The quick brown fox jumps over the lazy dog",x:0,y:0,width:150,height:30,fontSize:12,lineHeight:1.4,anchor:"topLeft",fillColor:"#333",backgroundColor:"#f9f9f9",borderWidth:1,borderColor:"#cc6600",padding:e.padding,ellipsis:!0}),(0,i.jsx)("text",{x:0,y:120,fontSize:"12",fill:"#666",children:e.label})]},t))]})},M=["Default","AlignmentExample","Styled","WithBackground","WrappingText","TruncatedText","MultiLineTruncation","HeightConstrainedText","ExtremeHeightConstraint","Anchors","Rotation","TruncatedRotation","VerticalCenteringTest","AnchorPositionDemo","WithTooltip","WithCustomTooltip","AutoSizing","WithMinMaxConstraints","ResponsiveText","WithLineBreaks","LineBreaksWithConstraints","WithPadding","DifferentPadding","PaddingWithAnchors"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
      <rect 
        x={args.x} 
        y={args.y} 
        width={args.width} 
        height={args.height} 
        className={styles.boundingBox}
      />
      <Label {...args} />
    </svg>
  ),
}`,...d.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
      <rect 
        x={args.x} 
        y={args.y} 
        width={args.width} 
        height={args.height} 
        className={styles.boundingBox}
      />
      <Label {...args} />
    </svg>
  ),
}`,...m.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
      <rect 
        x={args.x} 
        y={args.y} 
        width={args.width} 
        height={args.height} 
        className={styles.errorBoundingBox}
      />
      <Label {...args} />
    </svg>
  ),
}`,...y.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
      <rect 
        x={args.x} 
        y={args.y} 
        width={args.width} 
        height={args.height} 
        className={styles.errorBoundingBox}
      />
      <Label {...args} />
    </svg>
  ),
}`,...w.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width="480" height="600">
      {/* Grid for reference */}
      <g className={styles.gridLine}>
        {Array.from({ length: 16 }).map((_, i) => (
          <line key={\`h$\{i}\`} x1={0} y1={i * 40} x2={480} y2={i * 40} />
        ))}
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={\`v$\{i}\`} x1={i * 40} y1={0} x2={i * 40} y2={600} />
        ))}
      </g>
      
      {/* Legend */}
      <g transform="translate(160, 480)">
        <rect 
          x={0} 
          y={0} 
          width={160} 
          height={80} 
          fill="white" 
          stroke="#cccccc" 
          strokeWidth={1}
        />
        <circle cx={15} cy={25} r={3} fill="red" />
        <text x={25} y={29} fontSize="12" fill="#333">Anchor point</text>
        <rect x={10} y={50} width={10} height={10} fill="none" stroke="#cccccc" strokeWidth={1} />
        <text x={25} y={59} fontSize="12" fill="#333">Text bounding box</text>
      </g>
      
      {/* 3x3 Grid of rotation anchors */}
      {[
        // Row 1 (Top row)
        { row: 0, col: 0, anchor: 'topLeft', label: 'Top-Left' },
        { row: 0, col: 1, anchor: 'topCenter', label: 'Top-Center' },
        { row: 0, col: 2, anchor: 'topRight', label: 'Top-Right' },
        
        // Row 2 (Middle row)
        { row: 1, col: 0, anchor: 'centerLeft', label: 'Center-Left' },
        { row: 1, col: 1, anchor: 'center', label: 'Center' },
        { row: 1, col: 2, anchor: 'centerRight', label: 'Center-Right' },
        
        // Row 3 (Bottom row)
        { row: 2, col: 0, anchor: 'bottomLeft', label: 'Bottom-Left' },
        { row: 2, col: 1, anchor: 'bottomCenter', label: 'Bottom-Center' },
        { row: 2, col: 2, anchor: 'bottomRight', label: 'Bottom-Right' },
      ].map((config, index) => {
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
          <g key={index}>
            <rect 
              x={x} 
              y={y} 
              width={80} 
              height={80} 
              fill="none" 
              stroke="#cccccc" 
              strokeWidth={1}
            />
            <circle cx={anchorX} cy={anchorY} r={3} fill="red" />
            <Label 
              text={config.label}
              x={x} 
              y={y} 
              width={80} 
              height={80}
              fontSize={12}
              anchor={config.anchor as any}
              fillColor="#333"
            />
          </g>
        );
      })}
    </svg>
  ),
}`,...b.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width="480" height="600">
      {/* Grid for reference */}
      <g stroke="#eee" strokeWidth={1}>
        {Array.from({ length: 16 }).map((_, i) => (
          <line key={\`h$\{i}\`} x1={0} y1={i * 40} x2={480} y2={i * 40} />
        ))}
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={\`v$\{i}\`} x1={i * 40} y1={0} x2={i * 40} y2={600} />
        ))}
      </g>
      
      {/* Legend */}
      <g transform="translate(160, 480)">
        <rect 
          x={0} 
          y={0} 
          width={160} 
          height={80} 
          fill="white" 
          stroke="#cccccc" 
          strokeWidth={1}
        />
        <circle cx={15} cy={25} r={3} fill="red" />
        <text x={25} y={29} fontSize="12" fill="#333">Anchor point</text>
        <rect x={10} y={50} width={10} height={10} fill="none" stroke="#cccccc" strokeWidth={1} />
        <text x={25} y={59} fontSize="12" fill="#333">Text bounding box</text>
      </g>
      
      {/* 3x3 Grid of rotation anchors */}
      {[
        // Row 1 (Top row)
        { row: 0, col: 0, anchor: 'topLeft', label: 'Top-Left' },
        { row: 0, col: 1, anchor: 'topCenter', label: 'Top-Center' },
        { row: 0, col: 2, anchor: 'topRight', label: 'Top-Right' },
        
        // Row 2 (Middle row)
        { row: 1, col: 0, anchor: 'centerLeft', label: 'Center-Left' },
        { row: 1, col: 1, anchor: 'center', label: 'Center' },
        { row: 1, col: 2, anchor: 'centerRight', label: 'Center-Right' },
        
        // Row 3 (Bottom row)
        { row: 2, col: 0, anchor: 'bottomLeft', label: 'Bottom-Left' },
        { row: 2, col: 1, anchor: 'bottomCenter', label: 'Bottom-Center' },
        { row: 2, col: 2, anchor: 'bottomRight', label: 'Bottom-Right' },
      ].map((config, index) => {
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
          <g key={index}>
            <rect 
              x={x} 
              y={y} 
              width={80} 
              height={80} 
              fill="none" 
              stroke="#cccccc" 
              strokeWidth={1}
            />
            <circle cx={anchorX} cy={anchorY} r={3} fill="red" />
            <Label 
              text={config.label}
              x={x} 
              y={y} 
              width={80} 
              height={80}
              fontSize={12}
              anchor={config.anchor as any}
              fillColor="#333"
              rotation={45}
            />
          </g>
        );
      })}
    </svg>
  ),
}`,...u.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width="480" height="600">
      {/* Grid for reference */}
      <g stroke="#eee" strokeWidth={1}>
        {Array.from({ length: 16 }).map((_, i) => (
          <line key={\`h$\{i}\`} x1={0} y1={i * 40} x2={480} y2={i * 40} />
        ))}
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={\`v$\{i}\`} x1={i * 40} y1={0} x2={i * 40} y2={600} />
        ))}
      </g>
      
      {/* Legend */}
      <g transform="translate(160, 480)">
        <rect 
          x={0} 
          y={0} 
          width={160} 
          height={80} 
          fill="white" 
          stroke="#cccccc" 
          strokeWidth={1}
        />
        <circle cx={15} cy={25} r={3} fill="red" />
        <text x={25} y={29} fontSize="12" fill="#333">Anchor point</text>
        <rect x={10} y={50} width={10} height={10} fill="none" stroke="#cccccc" strokeWidth={1} />
        <text x={25} y={59} fontSize="12" fill="#333">Text bounding box</text>
      </g>
      
      {/* 3x3 Grid of rotation anchors */}
      {[
        // Row 1 (Top row)
        { row: 0, col: 0, anchor: 'topLeft', label: 'Top-Left' },
        { row: 0, col: 1, anchor: 'topCenter', label: 'Top-Center' },
        { row: 0, col: 2, anchor: 'topRight', label: 'Top-Right' },
        
        // Row 2 (Middle row)
        { row: 1, col: 0, anchor: 'centerLeft', label: 'Center-Left' },
        { row: 1, col: 1, anchor: 'center', label: 'Center' },
        { row: 1, col: 2, anchor: 'centerRight', label: 'Center-Right' },
        
        // Row 3 (Bottom row)
        { row: 2, col: 0, anchor: 'bottomLeft', label: 'Bottom-Left' },
        { row: 2, col: 1, anchor: 'bottomCenter', label: 'Bottom-Center' },
        { row: 2, col: 2, anchor: 'bottomRight', label: 'Bottom-Right' },
      ].map((config, index) => {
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
          <g key={index}>
            <rect 
              x={x} 
              y={y} 
              width={80} 
              height={80} 
              fill="none" 
              stroke="#cccccc" 
              strokeWidth={1}
            />
            <circle cx={anchorX} cy={anchorY} r={3} fill="red" />
            <Label 
              text="This is a long text that will be truncated with rotation applied to demonstrate both features working together"
              x={x} 
              y={y} 
              width={80} 
              height={80}
              fontSize={12}
              lineHeight={1.3}
              anchor={config.anchor as any}
              fillColor="#333"
              rotation={25}
              ellipsis={true}
            />
          </g>
        );
      })}
    </svg>
  ),
}`,...C.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width="500" height="300">
      {/* Background grid */}
      <g stroke="#eee" strokeWidth={1}>
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={\`h$\{i}\`} x1={0} y1={i * 40} x2={500} y2={i * 40} />
        ))}
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={\`v$\{i}\`} x1={i * 40} y1={0} x2={i * 40} y2={300} />
        ))}
      </g>
      
      {/* Test with rectangular box */}
      <g transform="translate(50, 50)">
        <rect 
          x={0} 
          y={0} 
          width={180} 
          height={50} 
          fill="none" 
          stroke="#cccccc" 
          strokeWidth={1}
        />
        {/* Horizontal center line */}
        <line 
          x1={0} 
          y1={25} 
          x2={180} 
          y2={25} 
          stroke="red" 
          strokeWidth={0.5} 
          strokeDasharray="2 2"
        />
        {/* Vertical center line */}
        <line 
          x1={90} 
          y1={0} 
          x2={90} 
          y2={50} 
          stroke="red" 
          strokeWidth={0.5} 
          strokeDasharray="2 2"
        />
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
        <rect 
          x={0} 
          y={0} 
          width={100} 
          height={100} 
          fill="none" 
          stroke="#cccccc" 
          strokeWidth={1}
        />
        {/* Horizontal center line */}
        <line 
          x1={0} 
          y1={50} 
          x2={100} 
          y2={50} 
          stroke="red" 
          strokeWidth={0.5} 
          strokeDasharray="2 2"
        />
        {/* Vertical center line */}
        <line 
          x1={50} 
          y1={0} 
          x2={50} 
          y2={100} 
          stroke="red" 
          strokeWidth={0.5} 
          strokeDasharray="2 2"
        />
        <Label 
          text="Square" 
          x={0} 
          y={0} 
          width={100} 
          height={100}
          fontSize={16}
          anchor="center"
          fillColor="#333"
        />
      </g>
      
      {/* Test with rotation */}
      <g transform="translate(125, 180)">
        <rect 
          x={0} 
          y={0} 
          width={150} 
          height={80} 
          fill="none" 
          stroke="#cccccc" 
          strokeWidth={1}
        />
        {/* Horizontal center line */}
        <line 
          x1={0} 
          y1={40} 
          x2={150} 
          y2={40} 
          stroke="red" 
          strokeWidth={0.5} 
          strokeDasharray="2 2"
        />
        {/* Vertical center line */}
        <line 
          x1={75} 
          y1={0} 
          x2={75} 
          y2={80} 
          stroke="red" 
          strokeWidth={0.5} 
          strokeDasharray="2 2"
        />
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
}`,...k.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width="600" height="400">
      <g stroke="#eee" strokeWidth={1}>
        {Array.from({ length: 10 }).map((_, i) => (
          <line key={\`h$\{i}\`} x1={0} y1={i * 40} x2={600} y2={i * 40} />
        ))}
        {Array.from({ length: 15 }).map((_, i) => (
          <line key={\`v$\{i}\`} x1={i * 40} y1={0} x2={i * 40} y2={400} />
        ))}
      </g>
      
      <text x={20} y={30} fontSize={16} fontWeight="bold">Anchor Position Examples</text>
      <text x={20} y={50} fontSize={12}>Each label shows its anchor name and uses that same anchor position</text>
      
      <g transform="translate(100, 100)">
        <rect 
          x={0} 
          y={0} 
          width={400} 
          height={200} 
          fill="none" 
          stroke="#aaaaaa" 
          strokeWidth={1}
        />
        
        {[
          'topLeft', 'topCenter', 'topRight', 
          'centerLeft', 'center', 'centerRight', 
          'bottomLeft', 'bottomCenter', 'bottomRight'
        ].map((anchorPos, i) => {
          // Calculate position coordinates
          const col = i % 3;
          const row = Math.floor(i / 3);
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
                anchor={anchorPos as any}
                fontSize={12}
                fillColor="#333"
              />
            </g>
          );
        })}
      </g>
    </svg>
  ),
}`,...S.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Label with tooltip',
    x: 50,
    y: 50,
    width: 200,
    height: 50,
    fontSize: 16,
    fillColor: '#000000',
    anchor: 'center',
    tooltipContent: "This is a text label with a tooltip",
    isTooltipActive: true,
  },
  render: (args) => (
    <svg width="300" height="150">
      <Label {...args} />
    </svg>
  ),
}`,...j.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
}`,...L.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width="600" height="400">
      <text x={20} y={30} fontSize={16} fontWeight="bold">Min/Max Width and Height Constraints</text>
      
      {/* Short text with minWidth */}
      <g transform="translate(50, 60)">
        <text x={0} y={-10} fontSize={12} fill="#666">Short text with minWidth=150</text>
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
        <text x={0} y={-10} fontSize={12} fill="#666">Long text with maxWidth=200</text>
        <Label 
          text="This is a very long text that would normally be wider but is constrained by maxWidth"
          maxWidth={200}
          fontSize={14}
          backgroundColor="#fff0e6"
          borderWidth={1}
          borderColor="#ff6600"
          ellipsis={true}
        />
      </g>
      
      {/* Single line with minHeight */}
      <g transform="translate(50, 220)">
        <text x={0} y={-10} fontSize={12} fill="#666">Single line with minHeight=60</text>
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
        <text x={0} y={-10} fontSize={12} fill="#666">Combined: minWidth=120, maxWidth=180, minHeight=40</text>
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
}`,...z.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width="500" height="300">
      <text x={20} y={30} fontSize={16} fontWeight="bold">Responsive Text Sizing</text>
      
      {/* Demonstrate different text lengths with same constraints */}
      {[
        'Short',
        'Medium length text',
        'This is a much longer text that will test the responsive behavior'
      ].map((text, index) => (
        <g key={index} transform={\`translate(50, $\{70 + index * 70})\`}>
          <text x={0} y={-10} fontSize={12} fill="#666">
            Text: "{text.length > 30 ? text.substring(0, 30) + '...' : text}"
          </text>
          <Label 
            text={text}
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
      ))}
    </svg>
  ),
}`,...v.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
}`,...T.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width="600" height="400">
      <text x={20} y={30} fontSize={16} fontWeight="bold">Line Breaks with Height Constraints</text>
      
      {/* Line breaks with sufficient height */}
      <g transform="translate(50, 60)">
        <text x={0} y={-10} fontSize={12} fill="#666">Sufficient height for all lines</text>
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
        <text x={0} y={-10} fontSize={12} fill="#666">Insufficient height - truncated</text>
        <rect x={0} y={0} width={200} height={40} className={styles.errorBoundingBox} />
        <Label 
          text={text}
          width={200}
          height={40}
          fontSize={14}
          lineHeight={1.3}
          ellipsis={true}
          fillColor="#333"
        />
      </g>
      
      {/* Mixed line breaks and word wrapping */}
      <g transform="translate(350, 60)">
        <text x={0} y={-10} fontSize={12} fill="#666">Line breaks + word wrapping</text>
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
        <text x={0} y={-10} fontSize={12} fill="#666">String literal \\n with truncation</text>
        <rect x={0} y={0} width={200} height={40} className={styles.errorBoundingBox} />
        <Label 
          text="Line 1\\nLine 2\\nLine 3\\nLine 4"
          width={200}
          height={40}
          fontSize={14}
          lineHeight={1.3}
          ellipsis={true}
          fillColor="#333"
        />
      </g>

      {/* Mixed literal and string \\n */}
      <g transform="translate(350, 300)">
        <text x={0} y={-10} fontSize={12} fill="#666">Mixed literal and \\\\n string</text>
        <rect x={0} y={0} width={150} height={60} className={styles.boundingBox} />
        <Label 
          text={"Real line break\\nString literal \\\\n break\\nAnother real break"}
          width={150}
          height={60}
          fontSize={12}
          lineHeight={1.4}
          ellipsis={true}
          fillColor="#333"
        />
      </g>
    </svg>
  ),
}`,...A.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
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
}`,...H.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width="600" height="400">
      <text x={20} y={30} fontSize={16} fontWeight="bold">Padding with Different Anchors</text>
      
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
      <text x={20} y={230} fontSize={14} fontWeight="bold">Different Padding Values</text>
      {[
        { padding: [5, 5, 5, 5], label: "Uniform: 5px" },
        { padding: [15, 5, 5, 5], label: "Top: 15px" },
        { padding: [5, 0, 5, 20], label: "Left: 20px" }
      ].map((config, index) => (
        <g key={index} transform={\`translate($\{50 + index * 180}, 250)\`}>
          <rect 
            x={0} 
            y={0} 
            width={150} 
            height={100} 
            fill="none" 
            stroke="#999"
            strokeWidth={1}
          />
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
            ellipsis={true}
          />
          <text x={0} y={120} fontSize="12" fill="#666">
            {config.label}
          </text>
        </g>
      ))}
    </svg>
  ),
}`,...B.parameters?.docs?.source}}}},"./src/shapes/Label/index.ts"(e,t,r){let i,o;r.d(t,{A:()=>Label_Label});var n=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),l=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),a=r("./src/components/Tooltip/index.ts"),h=r("./src/components/SvgShape/index.ts");let s=(i=null,o=null,(e,t,r,n)=>(!i&&"u">typeof document&&(o=(i=document.createElement("canvas")).getContext("2d")),o)?(o.font=`${n} ${r}px ${t}`,o.measureText(e).width):e.length*(.6*r)),normalizeLineBreaks=e=>e.replace(/\\n/g,`
`).replace(/\r\n?/g,`
`),getTextLines=(e,t,r,i,o,n,l,a=!1)=>{let measure=e=>s(e,i,o,n),h=o*l,c=r/h,d=h>0?Math.max(0,Math.floor(c+Number.EPSILON*Math.max(1,Math.abs(c)))):0;if(0===d||t<=0)return[];let g=[];for(let r of normalizeLineBreaks(e).split(`
`)){let e=r.trim().split(/\s+/).filter(Boolean),i="";for(let r of e){let e=i?i+" "+r:r;i&&measure(e)>t?(g.push(i),i=r):i=e}g.push(i)}let x=g.slice(0,d);return a?x.map((e,r)=>{if(!(r===x.length-1&&g.length>d)&&measure(e)<=t)return e;if(measure("…")>t)return"";let i=0,o=e.length;for(;i<o;){let r=Math.ceil((i+o)/2);measure(e.slice(0,r)+"…")<=t?i=r:o=r-1}return e.slice(0,i)+"…"}):x},clampDimensions=(e,t,r,i,o,n,l,a)=>{let h=r??e,s=i??t;return void 0!==o&&(h=Math.max(h,o)),void 0!==n&&(h=Math.min(h,n)),void 0!==l&&(s=Math.max(s,l)),void 0!==a&&(s=Math.min(s,a)),{width:h,height:s}};var Label_Label=({id:e,text:t="",x:r=0,y:i=0,width:o,height:c,minWidth:d,maxWidth:g,minHeight:x,maxHeight:f,fontFamily:m="Arial",fontSize:p=12,fontWeight:y="normal",lineHeight:w=1.2,anchor:b="topLeft",fillColor:u="#000",fillOpacity:C,strokeColor:k,strokeWidth:S=0,strokeOpacity:j,opacity:W,ellipsis:L=!1,rotation:z=0,backgroundColor:v="none",backgroundOpacity:T=1,borderOpacity:A=1,borderWidth:R=0,borderRadius:H,borderColor:B,padding:M,css:D,className:$,onClick:P,onContextMenu:N,onDoubleClick:_,onMouseDown:E,onMouseUp:Y,onMouseEnter:F,onMouseLeave:X,onMouseMove:O,onMouseOver:V,onMouseOut:U,onFocus:q,onBlur:G,tooltipContent:I,isTooltipActive:J,tooltipStyle:K={}})=>{let Q=(0,l.useRef)(null),[Z,ee]=(0,l.useState)([t]),[et,er]=(0,l.useState)(null),[ei,eo]=(0,l.useState)({width:o??100,height:c??20}),[en,el,ea,eh]=(e=>{if(void 0===e)return[0,0,0,0];if("number"==typeof e)return[e,e,e,e];let[t,r=t,i=t,o=r]=e;return[t,r,i,o]})(M);(0,l.useEffect)(()=>{let e=((e,t,r,i,o)=>{let n=normalizeLineBreaks(e).split(`
`),l=0;for(let e of n)l=Math.max(l,s(e.trim(),t,r,i));return{width:l,height:n.length*r*o}})(t,m,p,y,w),{width:r,height:i}=clampDimensions(e.width+eh+el,e.height+en+ea,o,c,d,g,x,f),n=Math.max(0,r-eh-el),l=getTextLines(t,n,1/0,m,p,y,w),a=Math.max(e.height,l.length*p*w),h=void 0===c?clampDimensions(r,a+en+ea,r,void 0,void 0,void 0,x,f).height:i;eo({width:r,height:h}),ee(getTextLines(t,n,Math.max(0,h-en-ea),m,p,y,w,L))},[t,o,c,d,g,x,f,m,p,y,w,L,en,el,ea,eh]);let es="start";b.includes("Center")||"center"===b?es="middle":b.includes("Right")&&(es="end");let ec=r+eh;"middle"===es?ec=r+eh+Math.max(0,ei.width-eh-el)/2:"end"===es&&(ec=r+ei.width-el);let ed=p*w,eg=Z.length*ed,ex=i+en;if(b.startsWith("center")){let e=Math.max(0,ei.height-en-ea);ex=i+en+(e-eg)/2}else b.startsWith("bottom")&&(ex=i+ei.height-eg-ea);let ef=r,em=i;b.includes("Center")||"center"===b?ef=r+ei.width/2:b.includes("Right")&&(ef=r+ei.width),b.startsWith("center")?em=i+ei.height/2:b.startsWith("bottom")&&(em=i+ei.height);let ep=0!==z?`rotate(${z} ${ef} ${em})`:"";return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)("g",{id:e,ref:er,transform:ep,className:$,onClick:P,onContextMenu:N,onDoubleClick:_,onMouseDown:E,onMouseUp:Y,onMouseEnter:F,onMouseLeave:X,onMouseMove:O,onMouseOver:V,onMouseOut:U,onFocus:q,onBlur:G,children:[(v||R>0)&&(0,n.jsx)("rect",{x:r,y:i,width:ei.width,height:ei.height,fill:v||"none",fillOpacity:T,stroke:B||"none",strokeWidth:R,strokeOpacity:A,rx:H,ry:H,opacity:W}),Z.map((e,t)=>(0,n.jsx)(h.A,{as:"text",ref:0===t?Q:void 0,x:ec,y:ex+t*ed,textAnchor:es,alignmentBaseline:"before-edge",fill:u,fillOpacity:C,stroke:k,strokeWidth:S,strokeOpacity:j,opacity:W,fontFamily:m,fontSize:`${p}px`,fontWeight:y,textDecoration:"none",children:e},t))]}),null!=I&&!1!==I&&(0,n.jsx)(a.m,{active:J,anchor:et,tooltipStyle:K,children:I})]})}}}]);
//# sourceMappingURL=shapes-Label-Label-stories.e2e6bf86.iframe.bundle.js.map