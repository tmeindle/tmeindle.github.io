"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["3j"],{"./src/shapes/Asterisk/Asterisk.stories.tsx"(e,t,r){r.r(t),r.d(t,{ArmWidthVariations:()=>d,Default:()=>n,InnerRadiusVariations:()=>a,RotationExample:()=>c,VariousArms:()=>l,WithCustomTooltip:()=>x,WithTooltip:()=>p,__namedExportsOrder:()=>m,default:()=>o});var i=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=r("./src/shapes/Asterisk/index.ts");function Template(e){return(0,i.jsx)("svg",{width:500,height:500,children:(0,i.jsx)(s.A,{...e})})}var o={title:"Shapes/Asterisk",component:s.A,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{cy:{control:{type:"number",min:0,max:500}},cx:{control:{type:"number",min:0,max:500}},r:{control:{type:"number",min:0,max:500}},sides:{control:{type:"number",min:3,max:20}},innerRadius:{control:{type:"number",min:.1,max:.9,step:.1}},armWidth:{control:{type:"number",min:1,max:50}},rotation:{control:{type:"number",min:0,max:360}},fillColor:{control:"color"},fillOpacity:{control:{type:"number",min:0,max:1,step:.1}},strokeColor:{control:"color"},strokeWidth:{control:{type:"number",min:0,max:10}},strokeOpacity:{control:{type:"number",min:0,max:1,step:.1}},opacity:{control:{type:"number",min:0,max:1,step:.1}},strokeDasharray:{control:"text"}}};let n={args:{cy:150,cx:150,r:100,sides:5,innerRadius:.25,armWidth:10,fillColor:"#3366CC"},render:Template},l={render:()=>(0,i.jsxs)("svg",{width:"500",height:"500",children:[(0,i.jsxs)("g",{stroke:"#eee",strokeWidth:1,children:[Array.from({length:8},(e,t)=>40*t).map(e=>(0,i.jsx)("line",{x1:0,y1:e,x2:500,y2:e},`h${e}`)),Array.from({length:13},(e,t)=>40*t).map(e=>(0,i.jsx)("line",{x1:e,y1:0,x2:e,y2:300},`v${e}`))]}),(0,i.jsx)("text",{x:20,y:30,fontSize:16,fontWeight:"bold",children:"Asterisks with Different Sides"}),[{x:80,y:120,sides:3,label:"3 Sides"},{x:180,y:120,sides:4,label:"4 Sides"},{x:280,y:120,sides:5,label:"5 Sides"},{x:380,y:120,sides:6,label:"6 Sides"}].map(e=>(0,i.jsxs)("g",{children:[(0,i.jsx)("rect",{x:e.x-40,y:e.y-40,width:80,height:80,fill:"none",stroke:"#cccccc",strokeWidth:1,strokeDasharray:"4 2"}),(0,i.jsx)("circle",{cx:e.x,cy:e.y,r:2,fill:"red"}),(0,i.jsx)(s.A,{cx:e.x,cy:e.y,r:40,sides:e.sides,innerRadius:.3,armWidth:8,fillColor:"#3366CC",fillOpacity:.7,strokeColor:"#000",strokeWidth:1}),(0,i.jsx)("text",{x:e.x,y:e.y+60,textAnchor:"middle",fontSize:12,fill:"#333",children:e.label})]},e.label))]})},a={render:()=>(0,i.jsxs)("svg",{width:"500",height:"500",children:[(0,i.jsxs)("g",{stroke:"#eee",strokeWidth:1,children:[Array.from({length:8},(e,t)=>40*t).map(e=>(0,i.jsx)("line",{x1:0,y1:e,x2:500,y2:e},`h${e}`)),Array.from({length:13},(e,t)=>40*t).map(e=>(0,i.jsx)("line",{x1:e,y1:0,x2:e,y2:300},`v${e}`))]}),(0,i.jsx)("text",{x:20,y:30,fontSize:16,fontWeight:"bold",children:"Asterisks with Different Inner Radius"}),[{x:80,y:120,innerRadius:.2,label:"0.2"},{x:180,y:120,innerRadius:.3,label:"0.3"},{x:280,y:120,innerRadius:.4,label:"0.4"},{x:380,y:120,innerRadius:.5,label:"0.5"}].map(e=>(0,i.jsxs)("g",{children:[(0,i.jsx)("rect",{x:e.x-40,y:e.y-40,width:80,height:80,fill:"none",stroke:"#cccccc",strokeWidth:1,strokeDasharray:"4 2"}),(0,i.jsx)("circle",{cx:e.x,cy:e.y,r:2,fill:"red"}),(0,i.jsx)(s.A,{cx:e.x,cy:e.y,r:40,sides:5,innerRadius:e.innerRadius,armWidth:8,fillColor:"#3366CC",fillOpacity:.7,strokeColor:"#000",strokeWidth:1}),(0,i.jsx)("text",{x:e.x,y:e.y+60,textAnchor:"middle",fontSize:12,fill:"#333",children:e.label})]},e.label))]})},d={render:()=>(0,i.jsxs)("svg",{width:"500",height:"500",children:[(0,i.jsxs)("g",{stroke:"#eee",strokeWidth:1,children:[Array.from({length:8},(e,t)=>40*t).map(e=>(0,i.jsx)("line",{x1:0,y1:e,x2:500,y2:e},`h${e}`)),Array.from({length:13},(e,t)=>40*t).map(e=>(0,i.jsx)("line",{x1:e,y1:0,x2:e,y2:300},`v${e}`))]}),(0,i.jsx)("text",{x:20,y:30,fontSize:16,fontWeight:"bold",children:"Asterisks with Different Arm Widths"}),[{x:80,y:120,armWidth:1,label:"1px"},{x:180,y:120,armWidth:2,label:"2px"},{x:280,y:120,armWidth:4,label:"4px"},{x:380,y:120,armWidth:5,label:"5px"}].map(e=>(0,i.jsxs)("g",{children:[(0,i.jsx)("rect",{x:e.x-40,y:e.y-40,width:80,height:80,fill:"none",stroke:"#cccccc",strokeWidth:1,strokeDasharray:"4 2"}),(0,i.jsx)("circle",{cx:e.x,cy:e.y,r:2,fill:"red"}),(0,i.jsx)(s.A,{cx:e.x,cy:e.y,r:40,sides:5,innerRadius:.3,armWidth:e.armWidth,fillColor:"#3366CC",fillOpacity:.7,strokeColor:"#000",strokeWidth:1}),(0,i.jsx)("text",{x:e.x,y:e.y+60,textAnchor:"middle",fontSize:12,fill:"#333",children:e.label})]},e.label))]})},c={render:()=>(0,i.jsxs)("svg",{width:"500",height:"500",children:[(0,i.jsxs)("g",{stroke:"#eee",strokeWidth:1,children:[Array.from({length:8},(e,t)=>40*t).map(e=>(0,i.jsx)("line",{x1:0,y1:e,x2:500,y2:e},`h${e}`)),Array.from({length:13},(e,t)=>40*t).map(e=>(0,i.jsx)("line",{x1:e,y1:0,x2:e,y2:300},`v${e}`))]}),(0,i.jsx)("text",{x:20,y:30,fontSize:16,fontWeight:"bold",children:"Asterisk Rotation Examples"}),[{x:80,y:120,rotation:0,label:"0°"},{x:180,y:120,rotation:15,label:"15°"},{x:280,y:120,rotation:30,label:"30°"},{x:380,y:120,rotation:45,label:"45°"}].map(e=>(0,i.jsxs)("g",{children:[(0,i.jsx)("rect",{x:e.x-40,y:e.y-40,width:80,height:80,fill:"none",stroke:"#cccccc",strokeWidth:1,strokeDasharray:"4 2"}),(0,i.jsx)("circle",{cx:e.x,cy:e.y,r:2,fill:"red"}),(0,i.jsx)(s.A,{cx:e.x,cy:e.y,r:40,sides:5,innerRadius:.3,armWidth:8,rotation:e.rotation,fillColor:"#3366CC",fillOpacity:.7,strokeColor:"#000",strokeWidth:1}),(0,i.jsx)("text",{x:e.x,y:e.y+60,textAnchor:"middle",fontSize:12,fill:"#333",children:e.label})]},e.label))]})},p={args:{cy:75,cx:150,r:50,sides:5,innerRadius:.3,armWidth:10,fillColor:"#3366CC",strokeColor:"#000000",strokeWidth:1,tooltipContent:"This is a 5-armed asterisk",isTooltipActive:!0},render:e=>(0,i.jsx)("svg",{width:"300",height:"150",children:(0,i.jsx)(s.A,{...e})})},x={args:{cy:150,cx:150,r:100,sides:5,innerRadius:.3,armWidth:10,fillColor:"#3366CC",strokeColor:"#000000",strokeWidth:1,tooltipContent:(0,i.jsxs)("div",{style:{textAlign:"left",padding:"2px"},children:[(0,i.jsx)("h4",{style:{margin:"0 0 5px 0"},children:"Asterisk Info"}),(0,i.jsxs)("ul",{style:{margin:0,paddingLeft:15},children:[(0,i.jsx)("li",{children:"Arms: 5"}),(0,i.jsx)("li",{children:"Inner Radius: 0.3"}),(0,i.jsx)("li",{children:"Arm Width: 10px"})]})]}),isTooltipActive:!0,tooltipStyle:{placement:"left",backgroundColor:"rgba(0, 0, 0, 0.85)",padding:"10px 14px",borderRadius:"6px"}},render:Template},m=["Default","VariousArms","InnerRadiusVariations","ArmWidthVariations","RotationExample","WithTooltip","WithCustomTooltip"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    cy: 150,
    cx: 150,
    r: 100,
    sides: 5,
    innerRadius: 0.25,
    armWidth: 10,
    fillColor: '#3366CC',
  },
  render: Template,
}`,...n.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width="500" height="500">
      <g stroke="#eee" strokeWidth={1}>
        {Array.from({ length: 8 }, (_, i) => i * 40).map((y) => (
          <line key={\`h$\{y}\`} x1={0} y1={y} x2={500} y2={y} />
        ))}
        {Array.from({ length: 13 }, (_, i) => i * 40).map((x) => (
          <line key={\`v$\{x}\`} x1={x} y1={0} x2={x} y2={300} />
        ))}
      </g>

      <text x={20} y={30} fontSize={16} fontWeight="bold">
        Asterisks with Different Sides
      </text>

      {[
        { x: 80, y: 120, sides: 3, label: '3 Sides' },
        { x: 180, y: 120, sides: 4, label: '4 Sides' },
        { x: 280, y: 120, sides: 5, label: '5 Sides' },
        { x: 380, y: 120, sides: 6, label: '6 Sides' },
      ].map((item) => (
        <g key={item.label}>
          {/* Bounding box */}
          <rect
            x={item.x - 40}
            y={item.y - 40}
            width={80}
            height={80}
            fill="none"
            stroke="#cccccc"
            strokeWidth={1}
            strokeDasharray="4 2"
          />

          {/* Center point */}
          <circle cx={item.x} cy={item.y} r={2} fill="red" />

          {/* Asterisk */}
          <Asterisk
            cx={item.x}
            cy={item.y}
            r={40}
            sides={item.sides}
            innerRadius={0.3}
            armWidth={8}
            fillColor="#3366CC"
            fillOpacity={0.7}
            strokeColor="#000"
            strokeWidth={1}
          />

          {/* Label */}
          <text x={item.x} y={item.y + 60} textAnchor="middle" fontSize={12} fill="#333">
            {item.label}
          </text>
        </g>
      ))}
    </svg>
  ),
}`,...l.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width="500" height="500">
      <g stroke="#eee" strokeWidth={1}>
        {Array.from({ length: 8 }, (_, i) => i * 40).map((y) => (
          <line key={\`h$\{y}\`} x1={0} y1={y} x2={500} y2={y} />
        ))}
        {Array.from({ length: 13 }, (_, i) => i * 40).map((x) => (
          <line key={\`v$\{x}\`} x1={x} y1={0} x2={x} y2={300} />
        ))}
      </g>

      <text x={20} y={30} fontSize={16} fontWeight="bold">
        Asterisks with Different Inner Radius
      </text>

      {[
        { x: 80, y: 120, innerRadius: 0.2, label: '0.2' },
        { x: 180, y: 120, innerRadius: 0.3, label: '0.3' },
        { x: 280, y: 120, innerRadius: 0.4, label: '0.4' },
        { x: 380, y: 120, innerRadius: 0.5, label: '0.5' },
      ].map((item) => (
        <g key={item.label}>
          {/* Bounding box */}
          <rect
            x={item.x - 40}
            y={item.y - 40}
            width={80}
            height={80}
            fill="none"
            stroke="#cccccc"
            strokeWidth={1}
            strokeDasharray="4 2"
          />

          {/* Center point */}
          <circle cx={item.x} cy={item.y} r={2} fill="red" />

          {/* Asterisk */}
          <Asterisk
            cx={item.x}
            cy={item.y}
            r={40}
            sides={5}
            innerRadius={item.innerRadius}
            armWidth={8}
            fillColor="#3366CC"
            fillOpacity={0.7}
            strokeColor="#000"
            strokeWidth={1}
          />

          {/* Label */}
          <text x={item.x} y={item.y + 60} textAnchor="middle" fontSize={12} fill="#333">
            {item.label}
          </text>
        </g>
      ))}
    </svg>
  ),
}`,...a.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width="500" height="500">
      <g stroke="#eee" strokeWidth={1}>
        {Array.from({ length: 8 }, (_, i) => i * 40).map((y) => (
          <line key={\`h$\{y}\`} x1={0} y1={y} x2={500} y2={y} />
        ))}
        {Array.from({ length: 13 }, (_, i) => i * 40).map((x) => (
          <line key={\`v$\{x}\`} x1={x} y1={0} x2={x} y2={300} />
        ))}
      </g>

      <text x={20} y={30} fontSize={16} fontWeight="bold">
        Asterisks with Different Arm Widths
      </text>

      {[
        { x: 80, y: 120, armWidth: 1, label: '1px' },
        { x: 180, y: 120, armWidth: 2, label: '2px' },
        { x: 280, y: 120, armWidth: 4, label: '4px' },
        { x: 380, y: 120, armWidth: 5, label: '5px' },
      ].map((item) => (
        <g key={item.label}>
          {/* Bounding box */}
          <rect
            x={item.x - 40}
            y={item.y - 40}
            width={80}
            height={80}
            fill="none"
            stroke="#cccccc"
            strokeWidth={1}
            strokeDasharray="4 2"
          />

          {/* Center point */}
          <circle cx={item.x} cy={item.y} r={2} fill="red" />

          {/* Asterisk */}
          <Asterisk
            cx={item.x}
            cy={item.y}
            r={40}
            sides={5}
            innerRadius={0.3}
            armWidth={item.armWidth}
            fillColor="#3366CC"
            fillOpacity={0.7}
            strokeColor="#000"
            strokeWidth={1}
          />

          {/* Label */}
          <text x={item.x} y={item.y + 60} textAnchor="middle" fontSize={12} fill="#333">
            {item.label}
          </text>
        </g>
      ))}
    </svg>
  ),
}`,...d.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width="500" height="500">
      <g stroke="#eee" strokeWidth={1}>
        {Array.from({ length: 8 }, (_, i) => i * 40).map((y) => (
          <line key={\`h$\{y}\`} x1={0} y1={y} x2={500} y2={y} />
        ))}
        {Array.from({ length: 13 }, (_, i) => i * 40).map((x) => (
          <line key={\`v$\{x}\`} x1={x} y1={0} x2={x} y2={300} />
        ))}
      </g>

      <text x={20} y={30} fontSize={16} fontWeight="bold">
        Asterisk Rotation Examples
      </text>

      {[
        { x: 80, y: 120, rotation: 0, label: '0\xb0' },
        { x: 180, y: 120, rotation: 15, label: '15\xb0' },
        { x: 280, y: 120, rotation: 30, label: '30\xb0' },
        { x: 380, y: 120, rotation: 45, label: '45\xb0' },
      ].map((item) => (
        <g key={item.label}>
          {/* Bounding box */}
          <rect
            x={item.x - 40}
            y={item.y - 40}
            width={80}
            height={80}
            fill="none"
            stroke="#cccccc"
            strokeWidth={1}
            strokeDasharray="4 2"
          />

          {/* Center point */}
          <circle cx={item.x} cy={item.y} r={2} fill="red" />

          {/* Asterisk */}
          <Asterisk
            cx={item.x}
            cy={item.y}
            r={40}
            sides={5}
            innerRadius={0.3}
            armWidth={8}
            rotation={item.rotation}
            fillColor="#3366CC"
            fillOpacity={0.7}
            strokeColor="#000"
            strokeWidth={1}
          />

          {/* Label */}
          <text x={item.x} y={item.y + 60} textAnchor="middle" fontSize={12} fill="#333">
            {item.label}
          </text>
        </g>
      ))}
    </svg>
  ),
}`,...c.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    cy: 75,
    cx: 150,
    r: 50,
    sides: 5,
    innerRadius: 0.3,
    armWidth: 10,
    fillColor: '#3366CC',
    strokeColor: '#000000',
    strokeWidth: 1,
    tooltipContent: 'This is a 5-armed asterisk',
    isTooltipActive: true,
  },
  render: (args) => (
    <svg width="300" height="150">
      <Asterisk {...args} />
    </svg>
  ),
}`,...p.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    cy: 150,
    cx: 150,
    r: 100,
    sides: 5,
    innerRadius: 0.3,
    armWidth: 10,
    fillColor: '#3366CC',
    strokeColor: '#000000',
    strokeWidth: 1,
    tooltipContent: (
      <div style={{ textAlign: 'left', padding: '2px' }}>
        <h4 style={{ margin: '0 0 5px 0' }}>Asterisk Info</h4>
        <ul style={{ margin: 0, paddingLeft: 15 }}>
          <li>Arms: 5</li>
          <li>Inner Radius: 0.3</li>
          <li>Arm Width: 10px</li>
        </ul>
      </div>
    ),
    isTooltipActive: true,
    tooltipStyle: {
      placement: 'left',
      backgroundColor: 'rgba(0, 0, 0, 0.85)',
      padding: '10px 14px',
      borderRadius: '6px',
    },
  },
  render: Template,
}`,...x.parameters?.docs?.source}}}},"./src/components/Popup/index.ts"(e,t,r){r.d(t,{z:()=>a});var i=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),o=r("./node_modules/.pnpm/react-dom@19.3.1_react@19.3.1/node_modules/react-dom/index.js"),n=r("./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/popper.js"),l=r("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function PopupWithForwardRef(e){let{className:t,role:r="menu",anchor:a=null,active:d=!1,overlayHostId:c,overlayId:p="popup-overlay",popupStyle:x,children:m,onMouseEnter:h,onMouseLeave:u,container:y="div",forwardedRef:f}=e,{placement:g="bottom-start",fadeTime:k,fadeIn:v=!0,fadeOut:b=!0,skidding:A=0,offset:j=0,zIndex:C=0,padding:W,backgroundColor:S,borderRadius:R,borderColor:w,borderWidth:z,boxShadow:_,opacity:T,maxWidth:M,maxHeight:$,arrowSize:E}=x??{},D=null!=m&&!1!==m,O=d&&null!==a&&D,{createTarget:N,destroyTarget:I}=((e,t)=>{let[r,i]=(0,s.useState)(null),o=(0,s.useRef)(null),n=(0,s.useRef)(null),l=(0,s.useCallback)(()=>{n.current?.remove(),n.current=null,o.current?.childNodes.length===0&&o.current.remove(),o.current=null,i(null)},[]),a=(0,s.useCallback)((r=0)=>{let s;if(n.current)return n.current.style.zIndex=String(r),n.current;let l=t&&document.getElementById(t)||document.body,a=Array.from(l.querySelectorAll("[id]")).find(t=>t.id===e),d=a??((s=document.createElement("div")).id=e,Object.assign(s.style,{position:"absolute",top:"0",left:"0",width:"100%",height:"100%",pointerEvents:"none"}),s);a||l.appendChild(d);let c=document.createElement("div");return Object.assign(c.style,{position:"absolute",top:"0",left:"0",width:"100%",height:"100%",pointerEvents:"none",zIndex:r}),d.appendChild(c),o.current=d,n.current=c,i(d),c},[t,e]);return(0,s.useEffect)(()=>l,[l,t,e]),{createTarget:a,destroyTarget:l,overlayElement:r}})(p,c),[P,V]=(0,s.useState)(null),[L,F]=(0,s.useState)(null),q=(0,s.useRef)(null),B=(0,s.useRef)(null),H=(0,s.useCallback)(e=>{if(F(e),"function"==typeof f)if(null===e&&B.current){let e=B.current;B.current=null,e()}else{let t=f(e);B.current="function"==typeof t?t:null}else f&&(f.current=e)},[f]),[G,U]=(0,s.useState)({skiddingValue:0,offsetValue:0,fadeTimeValue:0,arrowSizeValue:0}),{skiddingValue:K,offsetValue:Q,fadeTimeValue:Y,arrowSizeValue:J}=G;(0,s.useLayoutEffect)(()=>{L?.toggleAttribute("inert",!O)},[L,O]),(0,s.useEffect)(()=>{if(O)return void V(N(C));if(!P)return;let release=()=>{I(),V(null)},e=!d&&a&&D&&b?Y:0;if(e<=0)return void release();let t=setTimeout(release,e);return()=>clearTimeout(t)},[O,d,a,D,P,N,I,C,b,Y]),(0,s.useEffect)(()=>()=>{I(),V(null)},[N,I]);let X=(0,s.useMemo)(()=>({placement:g,modifiers:[{name:"offset",options:{offset:[K,Q]}}]}),[g,K,Q]);return((0,s.useEffect)(()=>{if(!L||!a)return;let e=(0,n.n)(a,L,X);return q.current=e,()=>{e.destroy(),q.current===e&&(q.current=null)}},[a,L]),(0,s.useEffect)(()=>{let e=q.current;e&&(e.setOptions(X).catch(()=>{}),e.forceUpdate())},[X,m,a,L]),(0,s.useEffect)(()=>{if(!L)return;let e=window.getComputedStyle(L),read=t=>Number.parseFloat(e.getPropertyValue(t))||0,t=read("--viz-popup-arrow-size");U({skiddingValue:read("--viz-popup-skidding"),offsetValue:Math.SQRT2*t/2+read("--viz-popup-offset"),fadeTimeValue:read("--viz-popup-fade-time"),arrowSizeValue:t})},[L,E,t,k,j,A]),P&&D)?(0,o.createPortal)((0,i.jsxs)(y,{ref:H,role:r,"aria-hidden":!O||void 0,onMouseEnter:h,onMouseLeave:u,style:{"--viz-popup-background":S,"--viz-popup-opacity":T,"--viz-popup-fade-time":k,"--viz-popup-border-radius":R,"--viz-popup-border-color":w,"--viz-popup-border-width":z,"--viz-popup-box-shadow":_,"--viz-popup-padding":W,"--viz-popup-offset":j,"--viz-popup-skidding":A,"--viz-popup-max-width":M,"--viz-popup-max-height":$,"--viz-popup-arrow-size":E},className:l.A("popup-qWovGzUOlE",O&&"visible-WCevOO_cPD",v&&"fadeIn-hbsbn8HSay",b&&"fadeOut-rgsmh1sPYw",t),children:[J>0?(0,i.jsx)("div",{"data-popper-arrow":!0}):null,m]}),P):null}let a=(0,s.forwardRef)((e,t)=>(0,i.jsx)(PopupWithForwardRef,{...e,forwardedRef:t}));a.displayName="Popup"},"./src/components/ShapeMark/index.ts"(e,t,r){r.d(t,{A:()=>l});var i=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),o=r("./src/components/SvgShape/index.ts"),n=r("./src/components/Tooltip/index.ts"),l=(0,s.forwardRef)(function RenderShapeMark({fillColor:e,strokeColor:t,strokeDasharray:r,tooltipContent:l,isTooltipActive:a,tooltipStyle:d,...c},p){let[x,m]=(0,s.useState)(null),h=null!=l&&!1!==l,u=(0,s.useCallback)(e=>{if(m(e),"function"==typeof p)return p(e);p&&Object.assign(p,{current:e})},[p]);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(o.A,{...c,as:"points"in c?"polygon":"path",ref:h?u:p,fill:e,stroke:t,strokeDasharray:r?.toString()}),h&&(0,i.jsx)(n.m,{active:a,anchor:x,tooltipStyle:d,children:l})]})})},"./src/components/SvgShape/index.ts"(e,t,r){r.d(t,{A:()=>o});var i=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=r("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function toCssLength(e){return"number"==typeof e?`${e}px`:void 0!==e&&/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(e.trim())?`${Number(e)}px`:e}var o=(0,i.forwardRef)(function SvgShape({as:e="path",className:t,style:r,fill:o,fillOpacity:n,stroke:l,strokeWidth:a,strokeDasharray:d,strokeOpacity:c,opacity:p,pointerEvents:x,cursor:m,transform:h,transformOrigin:u,transition:y,shapeRendering:f,fontFamily:g,fontSize:k,fontWeight:v,textDecoration:b,textAnchor:A,dominantBaseline:j,letterSpacing:C,wordSpacing:W,textTransform:S,fontStyle:R,direction:w,textShadow:z,writingMode:_,userSelect:T,textRendering:M,...$},E){return(0,i.createElement)(e,{ref:E,className:s.A("path-WqVvsGx5K8",t),style:{"--svg-shape-fill":o,"--svg-shape-fill-opacity":n,"--svg-shape-stroke":l,"--svg-shape-stroke-width":a,"--svg-shape-stroke-opacity":c,"--svg-shape-stroke-dasharray":d,"--svg-shape-opacity":p,"--svg-shape-pointer-events":x,"--svg-shape-cursor":m,"--svg-shape-transform":h,"--svg-shape-transform-origin":u,"--svg-shape-transition":y,"--svg-shape-rendering":f,"--svg-shape-font-family":g,"--svg-shape-font-size":toCssLength(k),"--svg-shape-font-weight":v,"--svg-shape-text-decoration":b,"--svg-shape-text-anchor":A,"--svg-shape-dominant-baseline":j,"--svg-shape-letter-spacing":toCssLength(C),"--svg-shape-word-spacing":toCssLength(W),"--svg-shape-text-transform":S,"--svg-shape-font-style":R,"--svg-shape-direction":w,"--svg-shape-text-shadow":z,"--svg-shape-writing-mode":_,"--svg-shape-user-select":T,"--svg-shape-text-rendering":M,...r},...$})})},"./src/components/Tooltip/index.ts"(e,t,r){r.d(t,{m:()=>l,A:()=>a});var i=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),o=r("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),n=r("./src/components/Popup/index.ts");function TooltipWithForwardRef(e){let{className:t,tooltipStyle:r,overlayId:l="tooltip-overlay",children:a,forwardedRef:d,active:c,anchor:p=null,onMouseEnter:x,onMouseLeave:m,...h}=e,u=null!=a&&!1!==a,y=!!(c&&p&&u),[f,g]=(0,s.useState)({anchor:p,hasContent:u,isAnchorActive:y,isHoveringTooltip:!1,isTransferringPointer:y}),k=f.anchor===p&&f.hasContent===u;k&&f.isAnchorActive===y||g({anchor:p,hasContent:u,isAnchorActive:y,isHoveringTooltip:k&&f.isHoveringTooltip,isTransferringPointer:y||k&&f.isTransferringPointer});let{isHoveringTooltip:v,isTransferringPointer:b}=f;(0,s.useEffect)(()=>{if(y||!b)return;let e=setTimeout(()=>g(e=>({...e,isTransferringPointer:!1})),100);return()=>clearTimeout(e)},[y,b]);let A=null!==p&&u&&(c||v||b),j={placement:"top",arrowSize:8,fadeIn:!0,fadeOut:!0,...r};return(0,i.jsx)(n.z,{...h,ref:d,className:o.A("tooltip-vwsiTuBqrw",t),role:"tooltip",overlayId:l,popupStyle:j,active:A,anchor:p,onMouseEnter:e=>{g(e=>({...e,isHoveringTooltip:!0})),x?.(e)},onMouseLeave:e=>{g(e=>({...e,isHoveringTooltip:!1})),m?.(e)},children:a})}let l=(0,s.forwardRef)((e,t)=>(0,i.jsx)(TooltipWithForwardRef,{...e,forwardedRef:t}));l.displayName="Tooltip";var a=l},"./src/shapes/Asterisk/index.ts"(e,t,r){r.d(t,{l:()=>asteriskRadius,A:()=>n});var i=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),o=r("./src/components/ShapeMark/index.ts");function innerRatio(e){return Math.max(.1,Math.min(.9,Number.isNaN(e)?.25:e))}function armGeometry(e,t,r,i){let s=e*innerRatio(r),o=Math.PI/t,n=2*s*Math.sin(o),l=Math.max(0,Math.min(Number.isNaN(i)?0:i,n))/2,a=s*Math.cos(o),d=0===e?0:e*Math.sqrt(1-(l/e)**2);return{halfSideAngle:o,halfArmWidth:l,baseDistance:a,capDistance:d}}function asteriskRadius(e,t,r,i){if(0===e)return 0;let s=Math.PI/t,o=Math.sin(s),n=Math.cos(s),l=0,a=Math.sqrt(e/(t*o*n))/(innerRatio(r)*n);for(let s=0;s<54;s++){let s=(l+a)/2,{halfArmWidth:d,baseDistance:c,capDistance:p}=armGeometry(s,t,r,i);t*(2*d*(p-c)+c*d+(c*o-d*n)*(c*n+d*o))<e?l=s:a=s}return a}var n=(0,s.forwardRef)(function RenderAsterisk({cx:e=0,cy:t=0,r=50,sides:s=5,innerRadius:n=.25,armWidth:l=10,rotation:a=0,fillColor:d="#000",strokeColor:c="none",strokeWidth:p=0,...x},m){let h=Number.isFinite(s)?Math.max(3,Math.floor(s)):5,u=Math.max(0,r-Math.max(0,p));if(!Number.isFinite(u)||0===u)return null;let{halfSideAngle:y,halfArmWidth:f,baseDistance:g,capDistance:k}=armGeometry(u,h,n,l),v=(Number.isFinite(a)?a%360:0)*Math.PI/180,b=[];for(let r=0;r<h;r++){let i=v+(2*r+1)*y,s=Math.sin(i),o=-Math.cos(i),n=Math.cos(i)*f,l=Math.sin(i)*f,a=e+g*s,d=t+g*o,c=e+k*s,p=t+k*o;b.push(`${a-n},${d-l}`,`${c-n},${p-l}`,`${c+n},${p+l}`,`${a+n},${d+l}`)}let A=b.join(" ");return(0,i.jsx)(o.A,{...x,ref:m,points:A,fillColor:d,strokeColor:c,strokeWidth:p})})}}]);