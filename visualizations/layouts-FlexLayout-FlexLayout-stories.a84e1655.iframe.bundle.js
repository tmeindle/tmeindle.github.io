"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["wq"],{"./src/layouts/FlexLayout/FlexLayout.module.scss"(e,t){t.A={svg:"svg-jzZWetpULI",svgContent:"svgContent-FZLvtHSHS7"}},"./src/layouts/FlexLayout/FlexLayout.stories.tsx"(e,t,o){o.a(e,async function(e,i){try{o.r(t);var l=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),r=o("./src/layouts/FlexLayout/index.ts"),s=o("./src/layouts/FlexLayout/stories/index.ts"),h=e([r]);r=(h.then?(await h)():h)[0],t.default={title:"Layouts/FlexLayout",component:r.A};let a={render:()=>(0,l.jsxs)(r.A,{width:160,height:60,padding:10,gap:20,flexDirection:"row",children:[(0,l.jsx)(s.R,{width:60,height:40,color:"#185b73",label:"First"}),(0,l.jsx)(s.R,{width:60,height:40,color:"#ca7438",label:"Second"})]})},d={args:{width:300,height:120,flexDirection:"row",justifyContent:"space-between",alignItems:"center",fillColor:"#f1faee",strokeColor:"#457b9d",strokeWidth:2,opacity:1,padding:16,flexWrap:"wrap"},render:e=>(0,l.jsxs)(r.A,{...e,children:[(0,l.jsx)(r.A,{width:60,height:60,fillColor:"#8ecae6"}),(0,l.jsx)(r.A,{width:60,height:60,fillColor:"#219ebc"}),(0,l.jsx)(r.A,{width:60,height:60,fillColor:"#023047"}),(0,l.jsx)(r.A,{width:60,height:60,fillColor:"#023047"}),(0,l.jsx)(r.A,{width:60,height:60,fillColor:"#023047"}),(0,l.jsx)(r.A,{width:60,height:60,fillColor:"#023047"})]})},n={render:()=>(0,l.jsxs)(r.A,{width:120,height:220,flexDirection:"column",justifyContent:"space-around",alignItems:"center",fillColor:"#fefae0",strokeColor:"#bc6c25",strokeWidth:2,padding:10,children:[(0,l.jsx)(r.A,{width:60,height:40,fillColor:"#d4a373"}),(0,l.jsx)(r.A,{width:60,height:40,fillColor:"#faedcd"}),(0,l.jsx)(r.A,{width:60,height:40,fillColor:"#b7b7a4"})]})},c={render:()=>(0,l.jsxs)(r.A,{width:320,height:180,flexDirection:"row",justifyContent:"space-between",alignItems:"stretch",fillColor:"#f8f9fa",strokeColor:"#adb5bd",strokeWidth:2,padding:10,children:[(0,l.jsxs)(r.A,{width:90,height:160,flexDirection:"column",justifyContent:"space-between",fillColor:"#e9ecef",strokeColor:"#dee2e6",strokeWidth:1,padding:6,children:[(0,l.jsx)(r.A,{width:60,height:40,fillColor:"#a3cef1"}),(0,l.jsx)(r.A,{width:60,height:40,fillColor:"#5390d9"})]}),(0,l.jsxs)(r.A,{width:90,height:160,flexDirection:"column",justifyContent:"space-between",fillColor:"#e9ecef",strokeColor:"#dee2e6",strokeWidth:1,padding:6,children:[(0,l.jsx)(r.A,{width:60,height:40,fillColor:"#ffb4a2"}),(0,l.jsx)(r.A,{width:60,height:40,fillColor:"#e5989b"})]}),(0,l.jsxs)(r.A,{width:90,height:160,flexDirection:"column",justifyContent:"space-between",fillColor:"#e9ecef",strokeColor:"#dee2e6",strokeWidth:1,padding:6,children:[(0,l.jsx)(r.A,{width:60,height:40,fillColor:"#b5ead7"}),(0,l.jsx)(r.A,{width:60,height:40,fillColor:"#ffdac1"})]})]})},u={render:()=>(0,l.jsxs)(r.A,{width:180,height:80,flexDirection:"row",justifyContent:"flex-start",alignItems:"center",fillColor:"#fff3b0",strokeColor:"#f7b801",strokeWidth:2,allowOverflow:!0,padding:8,children:[(0,l.jsx)(r.A,{width:100,height:60,fillColor:"#f95738",left:-30}),(0,l.jsx)(r.A,{width:100,height:60,fillColor:"#ee964b",left:30})]})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FlexLayout width={160} height={60} padding={10} gap={20} flexDirection="row">
      <Child width={60} height={40} color="#185b73" label="First" />
      <Child width={60} height={40} color="#ca7438" label="Second" />
    </FlexLayout>
  ),
}`,...a.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    width: 300,
    height: 120,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    fillColor: "#f1faee",
    strokeColor: "#457b9d",
    strokeWidth: 2,
    opacity: 1,
    padding: 16,
    flexWrap: "wrap",
  },
  render: (args) => (
    <FlexLayout {...args}>
      <FlexLayout width={60} height={60} fillColor="#8ecae6" />
      <FlexLayout width={60} height={60} fillColor="#219ebc" />
      <FlexLayout width={60} height={60} fillColor="#023047" />
      <FlexLayout width={60} height={60} fillColor="#023047" />
      <FlexLayout width={60} height={60} fillColor="#023047" />
      <FlexLayout width={60} height={60} fillColor="#023047" />
    </FlexLayout>
  ),
}`,...d.parameters?.docs?.source}}},n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FlexLayout
      width={120}
      height={220}
      flexDirection="column"
      justifyContent="space-around"
      alignItems="center"
      fillColor="#fefae0"
      strokeColor="#bc6c25"
      strokeWidth={2}
      padding={10}
    >
      <FlexLayout width={60} height={40} fillColor="#d4a373" />
      <FlexLayout width={60} height={40} fillColor="#faedcd" />
      <FlexLayout width={60} height={40} fillColor="#b7b7a4" />
    </FlexLayout>
  ),
}`,...n.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FlexLayout
      width={320}
      height={180}
      flexDirection="row"
      justifyContent="space-between"
      alignItems="stretch"
      fillColor="#f8f9fa"
      strokeColor="#adb5bd"
      strokeWidth={2}
      padding={10}
    >
      <FlexLayout
        width={90}
        height={160}
        flexDirection="column"
        justifyContent="space-between"
        fillColor="#e9ecef"
        strokeColor="#dee2e6"
        strokeWidth={1}
        padding={6}
      >
        <FlexLayout width={60} height={40} fillColor="#a3cef1" />
        <FlexLayout width={60} height={40} fillColor="#5390d9" />
      </FlexLayout>
      <FlexLayout
        width={90}
        height={160}
        flexDirection="column"
        justifyContent="space-between"
        fillColor="#e9ecef"
        strokeColor="#dee2e6"
        strokeWidth={1}
        padding={6}
      >
        <FlexLayout width={60} height={40} fillColor="#ffb4a2" />
        <FlexLayout width={60} height={40} fillColor="#e5989b" />
      </FlexLayout>
      <FlexLayout
        width={90}
        height={160}
        flexDirection="column"
        justifyContent="space-between"
        fillColor="#e9ecef"
        strokeColor="#dee2e6"
        strokeWidth={1}
        padding={6}
      >
        <FlexLayout width={60} height={40} fillColor="#b5ead7" />
        <FlexLayout width={60} height={40} fillColor="#ffdac1" />
      </FlexLayout>
    </FlexLayout>
  ),
}`,...c.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FlexLayout
      width={180}
      height={80}
      flexDirection="row"
      justifyContent="flex-start"
      alignItems="center"
      fillColor="#fff3b0"
      strokeColor="#f7b801"
      strokeWidth={2}
      allowOverflow={true}
      padding={8}
    >
      <FlexLayout width={100} height={60} fillColor="#f95738" left={-30} />
      <FlexLayout width={100} height={60} fillColor="#ee964b" left={30} />
    </FlexLayout>
  ),
}`,...u.parameters?.docs?.source}}},o.d(t,{},{Basic:d,Column:n,Nested:c,PositionedChildren:a,WithOverflow:u,__namedExportsOrder:["PositionedChildren","Basic","Column","Nested","WithOverflow"]}),i()}catch(e){i(e)}})},"./src/layouts/FlexLayout/FlexLayout.tsx"(e,t,o){o.a(e,async function(e,i){try{var l=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),r=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=o("./node_modules/.pnpm/yoga-layout@3.2.1/node_modules/yoga-layout/dist/src/index.js"),h=o("./src/helpers/propertyUtils/propertyUtils.ts"),a=o("./src/components/Tooltip/index.ts"),d=o("./src/shapes/Rect/index.ts"),n=o("./src/layouts/FlexLayout/FlexLayout.module.scss"),c=e([s]);s=(c.then?(await c)():c)[0],t.A=({id:e,top:t=0,left:o=0,width:i=0,height:c=0,minWidth:u,maxWidth:f,minHeight:p,maxHeight:g,padding:y,flexDirection:x="column",justifyContent:w="flex-start",alignItems:C="stretch",flex:m=1,flexWrap:L="nowrap",position:A="relative",gap:F,strokeOpacity:b,strokeColor:j="black",strokeWidth:N=0,fillColor:_,fillOpacity:k,opacity:E,allowOverflow:I=!1,tooltipContent:W,isTooltipActive:v,tooltipStyle:T={},onClick:D,onContextMenu:S,onDoubleClick:R,onMouseDown:O,onMouseUp:P,onMouseEnter:G,onMouseLeave:M,onMouseMove:U,onMouseOver:H,onMouseOut:B,onFocus:Y,onBlur:J,children:X})=>{let[z,Z]=(0,r.useState)(null),[q,V,$,K]=h.f(y),Q={top:t,left:o,width:i,height:c,minWidth:u,maxWidth:f,minHeight:p,maxHeight:g,borderWidth:N,paddingTop:q,paddingRight:V,paddingBottom:$,paddingLeft:K,flexDirection:x,justifyContent:w,alignItems:C,flex:m,flexWrap:L,position:A,gap:F},ee=r.Children.toArray(X).filter(Boolean),et={style:Q,children:ee.map(e=>({style:{left:e.props.left,top:e.props.top,width:e.props.width,minWidth:e.props.minWidth??e.props.width,maxWidth:e.props.maxWidth??e.props.width,height:e.props.height,minHeight:e.props.minHeight??e.props.height,maxHeight:e.props.maxHeight??e.props.height,position:e.props.position??"relative",alignSelf:e.props.alignSelf,flex:e.props.flex??1}}))},computeLayout=e=>{let t=s.A.Node.create();try{return t.setWidth(e.style.width),t.setHeight(e.style.height),t.setPadding(s.A.EDGE_TOP,e.style.paddingTop),t.setPadding(s.A.EDGE_RIGHT,e.style.paddingRight),t.setPadding(s.A.EDGE_BOTTOM,e.style.paddingBottom),t.setPadding(s.A.EDGE_LEFT,e.style.paddingLeft),t.setFlexDirection("row"===e.style.flexDirection?s.A.FLEX_DIRECTION_ROW:s.A.FLEX_DIRECTION_COLUMN),t.setJustifyContent("center"===e.style.justifyContent?s.A.JUSTIFY_CENTER:"flex-end"===e.style.justifyContent?s.A.JUSTIFY_FLEX_END:"space-between"===e.style.justifyContent?s.A.JUSTIFY_SPACE_BETWEEN:"space-around"===e.style.justifyContent?s.A.JUSTIFY_SPACE_AROUND:s.A.JUSTIFY_FLEX_START),t.setAlignItems("center"===e.style.alignItems?s.A.ALIGN_CENTER:"flex-end"===e.style.alignItems?s.A.ALIGN_FLEX_END:"stretch"===e.style.alignItems?s.A.ALIGN_STRETCH:s.A.ALIGN_FLEX_START),t.setFlexWrap("wrap"===e.style.flexWrap?s.A.WRAP_WRAP:s.A.WRAP_NO_WRAP),t.setPositionType("absolute"===e.style.position?s.A.POSITION_TYPE_ABSOLUTE:s.A.POSITION_TYPE_RELATIVE),t.setGap(s.G.Column,F),t.setGap(s.G.Row,F),e.children&&Array.isArray(e.children)&&e.children.forEach(e=>{let o=computeLayout(e);try{t.insertChild(o,t.getChildCount())}catch(e){throw o.freeRecursive(),e}}),t.calculateLayout(0/0,0/0,s.A.DIRECTION_LTR),t}catch(e){throw t.freeRecursive(),e}},eo=(0,r.useMemo)(()=>{let e=computeLayout(et);try{return{style:{...e.getComputedLayout(),...Q,borderWidth:0,flexDirection:x,alignItems:C,justifyContent:w},children:ee.map((t,o)=>{let i=e.getChild(o).getComputedLayout(),l=t.props.width??m>0?i.width:void 0,r=t.props.height??m>0?i.height:void 0;return{style:{left:i.left,top:i.top,width:l,height:r,position:t.props.position,alignSelf:t.props.alignSelf,flex:0}}})}}finally{e.freeRecursive()}},[et]),ei=new Map,el=[...ee.map((e,t)=>{let o={left:Number.isNaN(eo.children[t].style.left)?0:eo.children[t].style.left,top:Number.isNaN(eo.children[t].style.top)?0:eo.children[t].style.top,width:Number.isNaN(eo.children[t].style.width)?0:eo.children[t].style.width,height:Number.isNaN(eo.children[t].style.height)?0:eo.children[t].style.height};return ei.set(e,t),r.cloneElement(e,{left:o.left,top:o.top,width:o.width&&o.width<0?0:o.width??0,height:o.height&&o.height<0?0:o.height??0})})].sort((e,t)=>{let o=e?.props?.zIndex??0,i=t?.props?.zIndex??0;return o<i?-1:o>i?1:ei.get(e)<ei.get(t)?-1:+(ei.get(e)>ei.get(t))}),er={x:Number.isNaN(eo.style.left)?0:eo.style.left,y:Number.isNaN(eo.style.top)?0:eo.style.top,width:Number.isNaN(eo.style.width)?0:eo.style.width,height:Number.isNaN(eo.style.height)?0:eo.style.height},es=(N??0)>0||_&&"none"!==_?(0,l.jsx)(d.A,{x:N/2,y:N/2,width:er.width-(er.width>0?N:0),height:er.height-(er.height>0?N:0),fillColor:_??"none",fillOpacity:k,strokeColor:j,strokeWidth:N,strokeOpacity:b},"borderbox"):null;return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)("svg",{id:e??"FlexLayout",ref:Z,x:er.x,y:er.y,width:er.width,height:er.height,className:n.A.svg,style:{"--opacity":E,"--overflow":I?"visible":"hidden"},onClick:D,onContextMenu:S,onDoubleClick:R,onMouseDown:O,onMouseUp:P,onMouseEnter:G,onMouseLeave:M,onMouseMove:U,onMouseOver:H,onMouseOut:B,onFocus:Y,onBlur:J,children:[es,(0,l.jsx)("g",{id:`${e??"FlexLayout"}-content`,x:N,y:N,width:er.width-(er.width>0?N:0),height:er.height-(er.height>0?N:0),className:n.A.svgContent,style:{"--overflow":I?"visible":"hidden"},children:el},"content")]}),(0,l.jsx)(a.A,{anchor:z,active:v,tooltipStyle:T,children:W},"tooltip")]})},i()}catch(e){i(e)}})},"./src/layouts/FlexLayout/index.ts"(e,t,o){o.a(e,async function(e,i){try{var l=o("./src/layouts/FlexLayout/FlexLayout.tsx"),r=e([l]);l=(r.then?(await r)():r)[0],o.d(t,{A:()=>l.A}),i()}catch(e){i(e)}})},"./src/layouts/FlexLayout/stories/index.ts"(e,t,o){o.d(t,{R:()=>Child});var i=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");let Child=({color:e,label:t,left:o,top:l,width:r=60,height:s=40})=>(0,i.jsx)("rect",{x:o,y:l,width:r,height:s,fill:e,stroke:"black",strokeWidth:1,rx:6,ry:6,children:(0,i.jsx)("title",{children:t})})}}]);