"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["r"],{"./src/shapes/Polygon/Polygon.stories.tsx"(e,r,t){t.r(r),t.d(r,{CenteredPolygons:()=>x,DashedStroke:()=>d,Default:()=>i,DifferentSides:()=>u,RectangularContainer:()=>p,RotationExample:()=>m,Square:()=>a,Triangle:()=>n,WithCustomTooltip:()=>g,WithStroke:()=>c,WithTooltip:()=>h,__namedExportsOrder:()=>f,default:()=>l});var o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=t("./src/shapes/Polygon/index.ts");function Template(e){return(0,o.jsx)("svg",{width:300,height:150,children:(0,o.jsx)(s.A,{...e})})}var l={title:"Shapes/Polygon",component:s.A,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{cx:{control:{type:"number",min:0,max:500}},cy:{control:{type:"number",min:0,max:500}},r:{control:{type:"number",min:0,max:200}},sides:{control:{type:"number",min:3,max:20}},rotation:{control:{type:"number",min:0,max:360}},fillColor:{control:"color"},fillOpacity:{control:{type:"number",min:0,max:1,step:.1}},strokeColor:{control:"color"},strokeWidth:{control:{type:"number",min:0,max:10}},strokeOpacity:{control:{type:"number",min:0,max:1,step:.1}},opacity:{control:{type:"number",min:0,max:1,step:.1}},strokeDasharray:{control:"text"}}};let i={args:{cx:150,cy:75,r:50,sides:6,fillColor:"#3366CC"},render:Template},n={args:{cx:150,cy:75,r:50,sides:3,rotation:0,fillColor:"#3366CC"},render:Template},a={args:{cx:150,cy:75,r:50,sides:4,rotation:45,fillColor:"#3366CC"},render:Template},c={args:{cx:150,cy:75,r:50,sides:5,fillColor:"#3366CC",fillOpacity:.5,strokeColor:"#000000",strokeWidth:2},render:Template},d={args:{cx:150,cy:75,r:50,sides:8,fillColor:"#3366CC",strokeColor:"#000000",strokeWidth:2,strokeDasharray:"4 2"},render:Template},p={args:{cx:150,cy:75,r:50,sides:6,fillColor:"#3366CC"},render:e=>(0,o.jsxs)("svg",{width:"300",height:"150",children:[(0,o.jsx)("circle",{cx:e.cx,cy:e.cy,r:e.r,fill:"none",stroke:"#cccccc",strokeWidth:1,strokeDasharray:"4 2"}),(0,o.jsx)(s.A,{...e})]})},u={render:()=>(0,o.jsxs)("svg",{width:"500",height:"300",children:[(0,o.jsxs)("g",{stroke:"#eee",strokeWidth:1,children:[Array.from({length:8}).map((e,r)=>(0,o.jsx)("line",{x1:0,y1:40*r,x2:500,y2:40*r},`h${r}`)),Array.from({length:13}).map((e,r)=>(0,o.jsx)("line",{x1:40*r,y1:0,x2:40*r,y2:300},`v${r}`))]}),(0,o.jsx)("text",{x:20,y:30,fontSize:16,fontWeight:"bold",children:"Polygons with Different Sides"}),[{cx:80,sides:3,label:"Triangle"},{cx:180,sides:4,label:"Square"},{cx:280,sides:5,label:"Pentagon"},{cx:380,sides:6,label:"Hexagon"}].map((e,r)=>(0,o.jsxs)("g",{children:[(0,o.jsx)("circle",{cx:e.cx,cy:120,r:40,fill:"none",stroke:"#cccccc",strokeWidth:1,strokeDasharray:"4 2"}),(0,o.jsx)(s.A,{cx:e.cx,cy:120,r:40,sides:e.sides,fillColor:"#3366CC",fillOpacity:.5,strokeColor:"#000",strokeWidth:1}),(0,o.jsx)("text",{x:e.cx,y:180,textAnchor:"middle",fontSize:12,fill:"#333",children:e.label})]},r))]})},x={render:()=>(0,o.jsxs)("svg",{width:"480",height:"500",children:[(0,o.jsxs)("g",{stroke:"#eee",strokeWidth:1,children:[Array.from({length:13}).map((e,r)=>(0,o.jsx)("line",{x1:0,y1:40*r,x2:480,y2:40*r},`h${r}`)),Array.from({length:13}).map((e,r)=>(0,o.jsx)("line",{x1:40*r,y1:0,x2:40*r,y2:500},`v${r}`))]}),(0,o.jsxs)("g",{transform:"translate(160, 420)",children:[(0,o.jsx)("rect",{x:0,y:0,width:160,height:60,fill:"white",stroke:"#cccccc",strokeWidth:1}),(0,o.jsx)("circle",{cx:15,cy:20,r:3,fill:"red"}),(0,o.jsx)("text",{x:25,y:25,fontSize:"12",fill:"#333",children:"Center point"}),(0,o.jsx)("circle",{cx:20,cy:45,r:10,fill:"none",stroke:"#cccccc",strokeWidth:1}),(0,o.jsx)("text",{x:35,y:50,fontSize:"12",fill:"#333",children:"Radius"})]}),[{row:0,col:0,sides:3,label:"Triangle"},{row:0,col:1,sides:4,label:"Square"},{row:0,col:2,sides:5,label:"Pentagon"},{row:1,col:0,sides:6,label:"Hexagon"},{row:1,col:1,sides:8,label:"Octagon"},{row:1,col:2,sides:10,label:"Decagon"}].map((e,r)=>{let t=80+160*e.col,l=80+160*e.row;return(0,o.jsxs)("g",{children:[(0,o.jsx)("circle",{cx:t,cy:l,r:40,fill:"none",stroke:"#cccccc",strokeWidth:1}),(0,o.jsx)("circle",{cx:t,cy:l,r:3,fill:"red"}),(0,o.jsx)("text",{x:t,y:l-50,textAnchor:"middle",fontSize:12,fill:"#333",children:e.label}),(0,o.jsx)(s.A,{cx:t,cy:l,r:40,sides:e.sides,fillColor:"#3366CC",fillOpacity:.5,strokeColor:"#000",strokeWidth:1})]},r)})]})},m={render:()=>(0,o.jsxs)("svg",{width:"500",height:"300",children:[(0,o.jsxs)("g",{stroke:"#eee",strokeWidth:1,children:[Array.from({length:8}).map((e,r)=>(0,o.jsx)("line",{x1:0,y1:40*r,x2:500,y2:40*r},`h${r}`)),Array.from({length:13}).map((e,r)=>(0,o.jsx)("line",{x1:40*r,y1:0,x2:40*r,y2:300},`v${r}`))]}),(0,o.jsx)("text",{x:20,y:30,fontSize:16,fontWeight:"bold",children:"Polygon Rotation Examples"}),[{cx:80,rotation:0,label:"0°"},{cx:180,rotation:30,label:"30°"},{cx:280,rotation:60,label:"60°"},{cx:380,rotation:90,label:"90°"}].map((e,r)=>(0,o.jsxs)("g",{children:[(0,o.jsx)("circle",{cx:e.cx,cy:120,r:40,fill:"none",stroke:"#cccccc",strokeWidth:1,strokeDasharray:"4 2"}),(0,o.jsx)(s.A,{cx:e.cx,cy:120,r:40,sides:5,rotation:e.rotation,fillColor:"#3366CC",fillOpacity:.5,strokeColor:"#000",strokeWidth:1}),(0,o.jsx)("text",{x:e.cx,y:180,textAnchor:"middle",fontSize:12,fill:"#333",children:e.label})]},r))]})},h={args:{cx:150,cy:75,r:50,sides:6,fillColor:"#3366CC",strokeColor:"#000000",strokeWidth:2,tooltipContent:"This is a hexagon (6-sided polygon)",isTooltipActive:!0},render:Template},g={args:{cx:150,cy:75,r:50,sides:6,fillColor:"#3366CC",fillOpacity:.6,strokeColor:"#000000",strokeWidth:2,tooltipContent:(0,o.jsxs)("div",{style:{textAlign:"left",padding:"2px"},children:[(0,o.jsx)("h4",{style:{margin:"0 0 5px 0"},children:"Polygon Info"}),(0,o.jsxs)("ul",{style:{margin:0,paddingLeft:15},children:[(0,o.jsx)("li",{children:"Sides: 6"}),(0,o.jsx)("li",{children:"Shape: Hexagon"}),(0,o.jsx)("li",{children:"Fill: #3366CC (60% opacity)"})]})]}),isTooltipActive:!0,tooltipStyle:{placement:"bottom",backgroundColor:"rgba(0, 0, 0, 0.85)",padding:"10px 14px",borderRadius:"6px"}},render:Template},f=["Default","Triangle","Square","WithStroke","DashedStroke","RectangularContainer","DifferentSides","CenteredPolygons","RotationExample","WithTooltip","WithCustomTooltip"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    cx: 150,
    cy: 75,
    r: 50,
    sides: 6,
    fillColor: '#3366CC',
  },
  render: Template,
}`,...i.parameters?.docs?.source}}},n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    cx: 150,
    cy: 75,
    r: 50,
    sides: 3,
    rotation: 0,
    fillColor: '#3366CC',
  },
  render: Template,
}`,...n.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    cx: 150,
    cy: 75,
    r: 50,
    sides: 4,
    rotation: 45,
    fillColor: '#3366CC',
  },
  render: Template,
}`,...a.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    cx: 150,
    cy: 75,
    r: 50,
    sides: 5,
    fillColor: '#3366CC',
    fillOpacity: 0.5,
    strokeColor: '#000000',
    strokeWidth: 2,
  },
  render: Template,
}`,...c.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    cx: 150,
    cy: 75,
    r: 50,
    sides: 8,
    fillColor: '#3366CC',
    strokeColor: '#000000',
    strokeWidth: 2,
    strokeDasharray: '4 2',
  },
  render: Template,
}`,...d.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    cx: 150,
    cy: 75,
    r: 50,
    sides: 6,
    fillColor: '#3366CC',
  },
  render: (args) => (
    <svg width="300" height="150">
      {/* Show the bounding circle */}
      <circle 
        cx={args.cx} 
        cy={args.cy} 
        r={args.r} 
        fill="none" 
        stroke="#cccccc" 
        strokeWidth={1}
        strokeDasharray="4 2"
      />
      <Polygon {...args} />
    </svg>
  ),
}`,...p.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width="500" height="300">
      <g stroke="#eee" strokeWidth={1}>
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={\`h$\{i}\`} x1={0} y1={i * 40} x2={500} y2={i * 40} />
        ))}
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={\`v$\{i}\`} x1={i * 40} y1={0} x2={i * 40} y2={300} />
        ))}
      </g>
      
      <text x={20} y={30} fontSize={16} fontWeight="bold">Polygons with Different Sides</text>
      
      {[
        { cx: 80, sides: 3, label: "Triangle" },
        { cx: 180, sides: 4, label: "Square" },
        { cx: 280, sides: 5, label: "Pentagon" },
        { cx: 380, sides: 6, label: "Hexagon" },
      ].map((item, i) => (
        <g key={i}>
          {/* Bounding circle */}
          <circle 
            cx={item.cx} 
            cy={120} 
            r={40} 
            fill="none" 
            stroke="#cccccc" 
            strokeWidth={1}
            strokeDasharray="4 2"
          />
          
          {/* Polygon */}
          <Polygon 
            cx={item.cx}
            cy={120}
            r={40}
            sides={item.sides}
            fillColor="#3366CC"
            fillOpacity={0.5}
            strokeColor="#000"
            strokeWidth={1}
          />
          
          {/* Label */}
          <text 
            x={item.cx} 
            y={180} 
            textAnchor="middle" 
            fontSize={12} 
            fill="#333"
          >
            {item.label}
          </text>
        </g>
      ))}
    </svg>
  ),
}`,...u.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width="480" height="500">
      {/* Grid for reference */}
      <g stroke="#eee" strokeWidth={1}>
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={\`h$\{i}\`} x1={0} y1={i * 40} x2={480} y2={i * 40} />
        ))}
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={\`v$\{i}\`} x1={i * 40} y1={0} x2={i * 40} y2={500} />
        ))}
      </g>
      
      {/* Legend */}
      <g transform="translate(160, 420)">
        <rect 
          x={0} 
          y={0} 
          width={160} 
          height={60} 
          fill="white" 
          stroke="#cccccc" 
          strokeWidth={1}
        />
        <circle cx={15} cy={20} r={3} fill="red" />
        <text x={25} y={25} fontSize="12" fill="#333">Center point</text>
        <circle cx={20} cy={45} r={10} fill="none" stroke="#cccccc" strokeWidth={1} />
        <text x={35} y={50} fontSize="12" fill="#333">Radius</text>
      </g>
      
      {/* Grid of different polygons */}
      {[
        // Row 1
        { row: 0, col: 0, sides: 3, label: 'Triangle' },
        { row: 0, col: 1, sides: 4, label: 'Square' },
        { row: 0, col: 2, sides: 5, label: 'Pentagon' },
        
        // Row 2
        { row: 1, col: 0, sides: 6, label: 'Hexagon' },
        { row: 1, col: 1, sides: 8, label: 'Octagon' },
        { row: 1, col: 2, sides: 10, label: 'Decagon' },
      ].map((config, index) => {
        // Calculate position in grid to align with the 40px background grid
        const centerX = 80 + config.col * 160;
        const centerY = 80 + config.row * 160;
        
        return (
          <g key={index}>
            <circle 
              cx={centerX} 
              cy={centerY} 
              r={40} 
              fill="none" 
              stroke="#cccccc" 
              strokeWidth={1}
            />
            <circle cx={centerX} cy={centerY} r={3} fill="red" />
            <text 
              x={centerX} 
              y={centerY - 50} 
              textAnchor="middle" 
              fontSize={12} 
              fill="#333"
            >
              {config.label}
            </text>
            <Polygon 
              cx={centerX}
              cy={centerY}
              r={40}
              sides={config.sides}
              fillColor="#3366CC"
              fillOpacity={0.5}
              strokeColor="#000"
              strokeWidth={1}
            />
          </g>
        );
      })}
    </svg>
  ),
}`,...x.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width="500" height="300">
      <g stroke="#eee" strokeWidth={1}>
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={\`h$\{i}\`} x1={0} y1={i * 40} x2={500} y2={i * 40} />
        ))}
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={\`v$\{i}\`} x1={i * 40} y1={0} x2={i * 40} y2={300} />
        ))}
      </g>
      
      <text x={20} y={30} fontSize={16} fontWeight="bold">Polygon Rotation Examples</text>
      
      {[
        { cx: 80, rotation: 0, label: "0\xb0" },
        { cx: 180, rotation: 30, label: "30\xb0" },
        { cx: 280, rotation: 60, label: "60\xb0" },
        { cx: 380, rotation: 90, label: "90\xb0" },
      ].map((item, i) => (
        <g key={i}>
          {/* Bounding circle */}
          <circle 
            cx={item.cx} 
            cy={120} 
            r={40} 
            fill="none" 
            stroke="#cccccc" 
            strokeWidth={1}
            strokeDasharray="4 2"
          />
          
          {/* Polygon */}
          <Polygon 
            cx={item.cx}
            cy={120}
            r={40}
            sides={5}
            rotation={item.rotation}
            fillColor="#3366CC"
            fillOpacity={0.5}
            strokeColor="#000"
            strokeWidth={1}
          />
          
          {/* Label */}
          <text 
            x={item.cx} 
            y={180} 
            textAnchor="middle" 
            fontSize={12} 
            fill="#333"
          >
            {item.label}
          </text>
        </g>
      ))}
    </svg>
  ),
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    cx: 150,
    cy: 75,
    r: 50,
    sides: 6,
    fillColor: '#3366CC',
    strokeColor: '#000000',
    strokeWidth: 2,
    tooltipContent: "This is a hexagon (6-sided polygon)",
    isTooltipActive: true,
  },
  render: Template,
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    cx: 150,
    cy: 75,
    r: 50,
    sides: 6,
    fillColor: '#3366CC',
    fillOpacity: 0.6,
    strokeColor: '#000000',
    strokeWidth: 2,
    tooltipContent: (
      <div style={{ textAlign: 'left', padding: '2px' }}>
        <h4 style={{ margin: '0 0 5px 0' }}>Polygon Info</h4>
        <ul style={{ margin: 0, paddingLeft: 15 }}>
          <li>Sides: 6</li>
          <li>Shape: Hexagon</li>
          <li>Fill: #3366CC (60% opacity)</li>
        </ul>
      </div>
    ),
    isTooltipActive: true,
    tooltipStyle: {
      placement: 'bottom',
      backgroundColor: 'rgba(0, 0, 0, 0.85)',
      padding: '10px 14px',
      borderRadius: '6px',
    },
  },
  render: Template,
}`,...g.parameters?.docs?.source}}}},"./src/components/Popup/index.ts"(e,r,t){t.d(r,{z:()=>a});var o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),l=t("./node_modules/.pnpm/react-dom@19.3.1_react@19.3.1/node_modules/react-dom/index.js"),i=t("./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/popper.js"),n=t("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function PopupWithForwardRef(e){let{className:r,role:t="menu",anchor:a=null,active:c=!1,overlayHostId:d,overlayId:p="popup-overlay",popupStyle:u,children:x,onMouseEnter:m,onMouseLeave:h,container:g="div",forwardedRef:f}=e,{placement:y="bottom-start",fadeTime:C,fadeIn:k=!0,fadeOut:v=!0,skidding:b=0,offset:j=0,zIndex:S=0,padding:w,backgroundColor:W,borderRadius:T,borderColor:z,borderWidth:_,boxShadow:A,opacity:P,maxWidth:O,maxHeight:R,arrowSize:D}=u??{},E=null!=x&&!1!==x,M=c&&null!==a&&E,{createTarget:$,destroyTarget:L}=((e,r)=>{let[t,o]=(0,s.useState)(null),l=(0,s.useRef)(null),i=(0,s.useRef)(null),n=(0,s.useCallback)(()=>{i.current?.remove(),i.current=null,l.current?.childNodes.length===0&&l.current.remove(),l.current=null,o(null)},[]),a=(0,s.useCallback)((t=0)=>{let s;if(i.current)return i.current.style.zIndex=String(t),i.current;let n=r&&document.getElementById(r)||document.body,a=Array.from(n.querySelectorAll("[id]")).find(r=>r.id===e),c=a??((s=document.createElement("div")).id=e,Object.assign(s.style,{position:"absolute",top:"0",left:"0",width:"100%",height:"100%",pointerEvents:"none"}),s);a||n.appendChild(c);let d=document.createElement("div");return Object.assign(d.style,{position:"absolute",top:"0",left:"0",width:"100%",height:"100%",pointerEvents:"none",zIndex:t}),c.appendChild(d),l.current=c,i.current=d,o(c),d},[r,e]);return(0,s.useEffect)(()=>n,[n,r,e]),{createTarget:a,destroyTarget:n,overlayElement:t}})(p,d),[q,F]=(0,s.useState)(null),[I,V]=(0,s.useState)(null),H=(0,s.useRef)(null),N=(0,s.useRef)(null),Y=(0,s.useCallback)(e=>{if(V(e),"function"==typeof f)if(null===e&&N.current){let e=N.current;N.current=null,e()}else{let r=f(e);N.current="function"==typeof r?r:null}else f&&(f.current=e)},[f]),[{skiddingValue:B,offsetValue:X,fadeTimeValue:G,arrowSizeValue:U},K]=(0,s.useState)({skiddingValue:0,offsetValue:0,fadeTimeValue:0,arrowSizeValue:0});(0,s.useEffect)(()=>{if(M)return void F($(S));if(!q)return;let release=()=>{L(),F(null)},e=!c&&a&&E&&v?G:0;if(e<=0)return void release();let r=setTimeout(release,e);return()=>clearTimeout(r)},[M,c,a,E,q,$,L,S,v,G]),(0,s.useEffect)(()=>()=>{L(),F(null)},[$,L]);let Q=(0,s.useMemo)(()=>({placement:y,modifiers:[{name:"offset",options:{offset:[B,X]}}]}),[y,B,X]);return((0,s.useEffect)(()=>{if(!I||!a)return;let e=(0,i.n)(a,I,Q);return H.current=e,()=>{e.destroy(),H.current===e&&(H.current=null)}},[a,I]),(0,s.useEffect)(()=>{let e=H.current;e&&(e.setOptions(Q).catch(()=>{}),e.forceUpdate())},[Q,x,a,I]),(0,s.useEffect)(()=>{if(!I)return;let e=window.getComputedStyle(I),read=r=>Number.parseFloat(e.getPropertyValue(r))||0,r=read("--viz-popup-arrow-size");K({skiddingValue:read("--viz-popup-skidding"),offsetValue:Math.SQRT2*r/2+read("--viz-popup-offset"),fadeTimeValue:read("--viz-popup-fade-time"),arrowSizeValue:r})},[I,D,r,C,j,b]),q&&E)?(0,l.createPortal)((0,o.jsxs)(g,{ref:Y,role:t,"aria-hidden":!M||void 0,inert:!M,onMouseEnter:m,onMouseLeave:h,style:{"--viz-popup-background":W,"--viz-popup-opacity":P,"--viz-popup-fade-time":C,"--viz-popup-border-radius":T,"--viz-popup-border-color":z,"--viz-popup-border-width":_,"--viz-popup-box-shadow":A,"--viz-popup-padding":w,"--viz-popup-offset":j,"--viz-popup-skidding":b,"--viz-popup-max-width":O,"--viz-popup-max-height":R,"--viz-popup-arrow-size":D},className:n.A("popup-qWovGzUOlE",M&&"visible-WCevOO_cPD",k&&"fadeIn-hbsbn8HSay",v&&"fadeOut-rgsmh1sPYw",r),children:[U>0?(0,o.jsx)("div",{"data-popper-arrow":!0}):null,x]}),q):null}let a=(0,s.forwardRef)((e,r)=>(0,o.jsx)(PopupWithForwardRef,{...e,forwardedRef:r}))},"./src/components/SvgShape/index.ts"(e,r,t){t.d(r,{A:()=>l});var o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=t("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function toCssLength(e){return"number"==typeof e?`${e}px`:void 0!==e&&/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(e.trim())?`${Number(e)}px`:e}var l=(0,o.forwardRef)(function SvgShape({as:e="path",className:r,style:t,fill:l,fillOpacity:i,stroke:n,strokeWidth:a,strokeDasharray:c,strokeOpacity:d,opacity:p,pointerEvents:u,cursor:x,transform:m,transformOrigin:h,transition:g,shapeRendering:f,fontFamily:y,fontSize:C,fontWeight:k,textDecoration:v,textAnchor:b,dominantBaseline:j,letterSpacing:S,wordSpacing:w,textTransform:W,fontStyle:T,direction:z,textShadow:_,writingMode:A,userSelect:P,textRendering:O,...R},D){return(0,o.createElement)(e,{ref:D,className:s.A("path-WqVvsGx5K8",r),style:{"--svg-shape-fill":l,"--svg-shape-fill-opacity":i,"--svg-shape-stroke":n,"--svg-shape-stroke-width":a,"--svg-shape-stroke-opacity":d,"--svg-shape-stroke-dasharray":c,"--svg-shape-opacity":p,"--svg-shape-pointer-events":u,"--svg-shape-cursor":x,"--svg-shape-transform":m,"--svg-shape-transform-origin":h,"--svg-shape-transition":g,"--svg-shape-rendering":f,"--svg-shape-font-family":y,"--svg-shape-font-size":toCssLength(C),"--svg-shape-font-weight":k,"--svg-shape-text-decoration":v,"--svg-shape-text-anchor":b,"--svg-shape-dominant-baseline":j,"--svg-shape-letter-spacing":toCssLength(S),"--svg-shape-word-spacing":toCssLength(w),"--svg-shape-text-transform":W,"--svg-shape-font-style":T,"--svg-shape-direction":z,"--svg-shape-text-shadow":_,"--svg-shape-writing-mode":A,"--svg-shape-user-select":P,"--svg-shape-text-rendering":O,...t},...R})})},"./src/components/Tooltip/index.ts"(e,r,t){t.d(r,{m:()=>n,A:()=>a});var o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),l=t("./src/components/Popup/index.ts"),i=t("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function TooltipWithForwardRef(e){let{className:r,tooltipStyle:t,overlayId:n="tooltip-overlay",children:a,forwardedRef:c,active:d,anchor:p=null,onMouseEnter:u,onMouseLeave:x,...m}=e,[h,g]=(0,s.useState)(!1),[f,y]=(0,s.useState)(!1),C=null!=a&&!1!==a;(0,s.useEffect)(()=>{g(!1),y(!1)},[p,C]),(0,s.useEffect)(()=>{if(!p||!C)return void y(!1);if(d)return void y(!0);let e=setTimeout(()=>y(!1),100);return()=>clearTimeout(e)},[d,p,C]);let k=null!==p&&C&&(d||h||f),v={placement:"top",arrowSize:8,fadeIn:!0,fadeOut:!0,...t};return(0,o.jsx)(l.z,{...m,ref:c,className:i.A("tooltip-vwsiTuBqrw",r),role:"tooltip",overlayId:n,popupStyle:v,active:k,anchor:p,onMouseEnter:e=>{g(!0),u?.(e)},onMouseLeave:e=>{g(!1),x?.(e)},children:a})}let n=(0,s.forwardRef)((e,r)=>(0,o.jsx)(TooltipWithForwardRef,{...e,forwardedRef:r}));var a=n},"./src/shapes/Polygon/index.ts"(e,r,t){t.d(r,{A:()=>Polygon_Polygon});var o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),l=t("./src/components/SvgShape/index.ts"),i=t("./src/components/Tooltip/index.ts"),Polygon_Polygon=({id:e,cx:r=0,cy:t=0,r:n=50,sides:a=6,rotation:c=0,fillColor:d="#000",fillOpacity:p,strokeColor:u="none",strokeWidth:x=0,strokeOpacity:m,opacity:h,strokeDasharray:g,css:f,className:y,tooltipContent:C,isTooltipActive:k,tooltipStyle:v={},onClick:b,onContextMenu:j,onDoubleClick:S,onMouseDown:w,onMouseUp:W,onMouseEnter:T,onMouseLeave:z,onMouseMove:_,onMouseOver:A,onMouseOut:P,onFocus:O,onBlur:R})=>{let[D,E]=(0,s.useState)(null),M=Math.max(3,Math.floor(a)),$=n-x;$<0&&($=0);let L=[],q=c*Math.PI/180;for(let e=0;e<M;e++){let o=q+2*e*Math.PI/M,s=r+$*Math.sin(o),l=t-$*Math.cos(o);L.push(`${s},${l}`)}let F=L.join(" ");return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(l.A,{id:e,ref:E,as:"polygon",className:y,points:F,fill:d,fillOpacity:p,stroke:u,strokeWidth:x,strokeOpacity:m,strokeDasharray:g?.toString(),opacity:h,onClick:b,onContextMenu:j,onDoubleClick:S,onMouseDown:w,onMouseUp:W,onMouseEnter:T,onMouseLeave:z,onMouseMove:_,onMouseOver:A,onMouseOut:P,onFocus:O,onBlur:R}),null!=C&&!1!==C&&(0,o.jsx)(i.m,{active:k,anchor:D,tooltipStyle:v,children:C})]})}}}]);