"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["wq"],{"./src/layouts/FlexLayout/FlexLayout.module.scss"(e,t){t.A={svg:"svg-jzZWetpULI",svgContent:"svgContent-FZLvtHSHS7"}},"./src/layouts/FlexLayout/FlexLayout.stories.tsx"(e,t,o){o.a(e,async function(e,i){try{o.r(t);var l=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),r=o("./src/layouts/FlexLayout/index.ts"),s=o("./src/layouts/FlexLayout/stories/index.ts"),h=e([r]);r=(h.then?(await h)():h)[0],t.default={title:"Layouts/FlexLayout",component:r.A};let a={render:()=>(0,l.jsxs)(r.A,{width:160,height:60,padding:10,gap:20,flexDirection:"row",children:[(0,l.jsx)(s.R,{width:60,height:40,color:"#185b73",label:"First"}),(0,l.jsx)(s.R,{width:60,height:40,color:"#ca7438",label:"Second"})]})},n={args:{width:300,height:120,flexDirection:"row",justifyContent:"space-between",alignItems:"center",fillColor:"#f1faee",strokeColor:"#457b9d",strokeWidth:2,opacity:1,padding:16,flexWrap:"wrap"},render:e=>(0,l.jsxs)(r.A,{...e,children:[(0,l.jsx)(r.A,{width:60,height:60,fillColor:"#8ecae6"}),(0,l.jsx)(r.A,{width:60,height:60,fillColor:"#219ebc"}),(0,l.jsx)(r.A,{width:60,height:60,fillColor:"#023047"}),(0,l.jsx)(r.A,{width:60,height:60,fillColor:"#023047"}),(0,l.jsx)(r.A,{width:60,height:60,fillColor:"#023047"}),(0,l.jsx)(r.A,{width:60,height:60,fillColor:"#023047"})]})},d={render:()=>(0,l.jsxs)(r.A,{width:120,height:220,flexDirection:"column",justifyContent:"space-around",alignItems:"center",fillColor:"#fefae0",strokeColor:"#bc6c25",strokeWidth:2,padding:10,children:[(0,l.jsx)(r.A,{width:60,height:40,fillColor:"#d4a373"}),(0,l.jsx)(r.A,{width:60,height:40,fillColor:"#faedcd"}),(0,l.jsx)(r.A,{width:60,height:40,fillColor:"#b7b7a4"})]})},c={render:()=>(0,l.jsxs)(r.A,{width:320,height:180,flexDirection:"row",justifyContent:"space-between",alignItems:"stretch",fillColor:"#f8f9fa",strokeColor:"#adb5bd",strokeWidth:2,padding:10,children:[(0,l.jsxs)(r.A,{width:90,height:160,flexDirection:"column",justifyContent:"space-between",fillColor:"#e9ecef",strokeColor:"#dee2e6",strokeWidth:1,padding:6,children:[(0,l.jsx)(r.A,{width:60,height:40,fillColor:"#a3cef1"}),(0,l.jsx)(r.A,{width:60,height:40,fillColor:"#5390d9"})]}),(0,l.jsxs)(r.A,{width:90,height:160,flexDirection:"column",justifyContent:"space-between",fillColor:"#e9ecef",strokeColor:"#dee2e6",strokeWidth:1,padding:6,children:[(0,l.jsx)(r.A,{width:60,height:40,fillColor:"#ffb4a2"}),(0,l.jsx)(r.A,{width:60,height:40,fillColor:"#e5989b"})]}),(0,l.jsxs)(r.A,{width:90,height:160,flexDirection:"column",justifyContent:"space-between",fillColor:"#e9ecef",strokeColor:"#dee2e6",strokeWidth:1,padding:6,children:[(0,l.jsx)(r.A,{width:60,height:40,fillColor:"#b5ead7"}),(0,l.jsx)(r.A,{width:60,height:40,fillColor:"#ffdac1"})]})]})},u={render:()=>(0,l.jsxs)(r.A,{width:180,height:80,flexDirection:"row",justifyContent:"flex-start",alignItems:"center",fillColor:"#fff3b0",strokeColor:"#f7b801",strokeWidth:2,allowOverflow:!0,padding:8,children:[(0,l.jsx)(r.A,{width:100,height:60,fillColor:"#f95738",left:-30}),(0,l.jsx)(r.A,{width:100,height:60,fillColor:"#ee964b",left:30})]})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FlexLayout width={160} height={60} padding={10} gap={20} flexDirection="row">
      <Child width={60} height={40} color="#185b73" label="First" />
      <Child width={60} height={40} color="#ca7438" label="Second" />
    </FlexLayout>
  ),
}`,...a.parameters?.docs?.source}}},n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    width: 300,
    height: 120,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    fillColor: '#f1faee',
    strokeColor: '#457b9d',
    strokeWidth: 2,
    opacity: 1,
    padding: 16,
    flexWrap: 'wrap',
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
}`,...n.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
      allowOverflow
      padding={8}
    >
      <FlexLayout width={100} height={60} fillColor="#f95738" left={-30} />
      <FlexLayout width={100} height={60} fillColor="#ee964b" left={30} />
    </FlexLayout>
  ),
}`,...u.parameters?.docs?.source}}},o.d(t,{},{Basic:n,Column:d,Nested:c,PositionedChildren:a,WithOverflow:u,__namedExportsOrder:["PositionedChildren","Basic","Column","Nested","WithOverflow"]}),i()}catch(e){i(e)}})},"./src/layouts/FlexLayout/FlexLayout.tsx"(e,t,o){o.a(e,async function(e,i){try{var l=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),r=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=o("./node_modules/.pnpm/yoga-layout@3.2.1/node_modules/yoga-layout/dist/src/index.js"),h=o("./src/helpers/propertyUtils/propertyUtils.ts"),a=o("./src/components/Tooltip/index.ts"),n=o("./src/shapes/Rect/index.ts"),d=o("./src/layouts/FlexLayout/FlexLayout.module.scss"),c=e([s]);let u={"flex-start":(s=(c.then?(await c)():c)[0]).A.JUSTIFY_FLEX_START,center:s.A.JUSTIFY_CENTER,"flex-end":s.A.JUSTIFY_FLEX_END,"space-between":s.A.JUSTIFY_SPACE_BETWEEN,"space-around":s.A.JUSTIFY_SPACE_AROUND},f={"flex-start":s.A.ALIGN_FLEX_START,center:s.A.ALIGN_CENTER,"flex-end":s.A.ALIGN_FLEX_END,stretch:s.A.ALIGN_STRETCH};t.A=function FlexLayout({id:e,top:t=0,left:o=0,width:i=0,height:c=0,minWidth:x,maxWidth:g,minHeight:p,maxHeight:y,padding:w,flexDirection:m="column",justifyContent:C="flex-start",alignItems:L="stretch",flex:A=1,flexWrap:F="nowrap",position:b="relative",gap:j,strokeOpacity:_,strokeColor:k="black",strokeWidth:N=0,fillColor:E,fillOpacity:v,opacity:T,allowOverflow:S=!1,tooltipContent:W,isTooltipActive:I,tooltipStyle:R={},onClick:D,onContextMenu:M,onDoubleClick:$,onMouseDown:O,onMouseUp:P,onMouseEnter:U,onMouseLeave:G,onMouseMove:B,onMouseOver:H,onMouseOut:X,onFocus:Y,onBlur:J,children:z}){let[Z,V]=(0,r.useState)(null),[q,K,Q,ee]=h.f(w),et={top:t,left:o,width:i,height:c,minWidth:x,maxWidth:g,minHeight:p,maxHeight:y,borderWidth:N,paddingTop:q,paddingRight:K,paddingBottom:Q,paddingLeft:ee,flexDirection:m,justifyContent:C,alignItems:L,flex:A,flexWrap:F,position:b,gap:j},eo=r.Children.toArray(z).filter(Boolean).map(e=>{if(!r.isValidElement(e))throw TypeError("FlexLayout children must be React elements.");return e}),ei={style:et,children:eo.map(({props:e})=>({style:{left:e.left,top:e.top,width:e.width,height:e.height,minWidth:e.minWidth??e.width,maxWidth:e.maxWidth??e.width,minHeight:e.minHeight??e.height,maxHeight:e.maxHeight??e.height,position:e.position??"relative",flex:e.flex??1,alignSelf:e.alignSelf}}))},computeLayout=({style:e,children:t})=>{let o=s.A.Node.create();try{return o.setWidth(e.width),o.setHeight(e.height),o.setPadding(s.A.EDGE_TOP,e.paddingTop),o.setPadding(s.A.EDGE_RIGHT,e.paddingRight),o.setPadding(s.A.EDGE_BOTTOM,e.paddingBottom),o.setPadding(s.A.EDGE_LEFT,e.paddingLeft),o.setFlexDirection("row"===e.flexDirection?s.A.FLEX_DIRECTION_ROW:s.A.FLEX_DIRECTION_COLUMN),o.setJustifyContent(u[e.justifyContent??"flex-start"]??s.A.JUSTIFY_FLEX_START),o.setAlignItems(f[e.alignItems??"flex-start"]??s.A.ALIGN_FLEX_START),o.setFlexWrap("wrap"===e.flexWrap?s.A.WRAP_WRAP:s.A.WRAP_NO_WRAP),o.setPositionType("absolute"===e.position?s.A.POSITION_TYPE_ABSOLUTE:s.A.POSITION_TYPE_RELATIVE),o.setGap(s.G.Column,j),o.setGap(s.G.Row,j),t&&t.forEach(e=>{let t=computeLayout(e);try{o.insertChild(t,o.getChildCount())}catch(e){throw t.freeRecursive(),e}}),o.calculateLayout(0/0,0/0,s.A.DIRECTION_LTR),o}catch(e){throw o.freeRecursive(),e}},el=(()=>{let e=computeLayout(ei);try{return{style:{...e.getComputedLayout(),...et,borderWidth:0,flexDirection:m,alignItems:L,justifyContent:C},children:eo.map(({props:t},o)=>{let i=e.getChild(o).getComputedLayout(),l=t.width??A>0?i.width:void 0,r=t.height??A>0?i.height:void 0;return{style:{left:i.left,top:i.top,width:l,height:r,position:t.position,alignSelf:t.alignSelf,flex:0}}})}}finally{e.freeRecursive()}})(),er=eo.map((e,t)=>{let o={left:Number.isNaN(el.children[t].style.left)?0:el.children[t].style.left,top:Number.isNaN(el.children[t].style.top)?0:el.children[t].style.top,width:Number.isNaN(el.children[t].style.width)?0:el.children[t].style.width,height:Number.isNaN(el.children[t].style.height)?0:el.children[t].style.height};return r.cloneElement(e,{left:o.left,top:o.top,width:o.width&&o.width<0?0:o.width??0,height:o.height&&o.height<0?0:o.height??0})}).sort(({props:e},{props:t})=>{let o=e.zIndex??0,i=t.zIndex??0;return o<i?-1:+(o>i)}),es={x:Number.isNaN(el.style.left)?0:el.style.left,y:Number.isNaN(el.style.top)?0:el.style.top,width:Number.isNaN(el.style.width)?0:el.style.width,height:Number.isNaN(el.style.height)?0:el.style.height},eh=(N??0)>0||E&&"none"!==E?(0,l.jsx)(n.A,{x:N/2,y:N/2,width:es.width-(es.width>0?N:0),height:es.height-(es.height>0?N:0),fillColor:E??"none",fillOpacity:v,strokeColor:k,strokeWidth:N,strokeOpacity:_},"borderbox"):null;return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)("svg",{id:e??"FlexLayout",ref:V,x:es.x,y:es.y,width:es.width,height:es.height,className:d.A.svg,style:{"--opacity":T,"--overflow":S?"visible":"hidden"},onClick:D,onContextMenu:M,onDoubleClick:$,onMouseDown:O,onMouseUp:P,onMouseEnter:U,onMouseLeave:G,onMouseMove:B,onMouseOver:H,onMouseOut:X,onFocus:Y,onBlur:J,children:[eh,(0,l.jsx)("g",{id:`${e??"FlexLayout"}-content`,x:N,y:N,width:es.width-(es.width>0?N:0),height:es.height-(es.height>0?N:0),className:d.A.svgContent,style:{"--overflow":S?"visible":"hidden"},children:er},"content")]}),(0,l.jsx)(a.A,{anchor:Z,active:I,tooltipStyle:R,children:W},"tooltip")]})},i()}catch(e){i(e)}})},"./src/layouts/FlexLayout/index.ts"(e,t,o){o.a(e,async function(e,i){try{var l=o("./src/layouts/FlexLayout/FlexLayout.tsx"),r=e([l]);l=(r.then?(await r)():r)[0],o.d(t,{A:()=>l.A}),i()}catch(e){i(e)}})},"./src/layouts/FlexLayout/stories/index.ts"(e,t,o){o.d(t,{R:()=>Child});var i=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");function Child({color:e,label:t,left:o,top:l,width:r=60,height:s=40}){return(0,i.jsx)("rect",{x:o,y:l,width:r,height:s,fill:e,stroke:"black",strokeWidth:1,rx:6,ry:6,children:(0,i.jsx)("title",{children:t})})}},"./src/shapes/Rect/index.ts"(e,t,o){o.d(t,{A:()=>Rect_Rect});var i=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),l=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),r=o("./src/helpers/propertyUtils/propertyUtils.ts"),s=o("./src/components/SvgShape/index.ts"),h=o("./src/components/Tooltip/index.ts"),Rect_Rect=function Rect({id:e,x:t=0,y:o=0,width:a=0,height:n=0,borderRadius:d=0,fillColor:c,fillOpacity:u,strokeColor:f="black",strokeWidth:x=0,strokeOpacity:g,strokeDasharray:p,opacity:y,className:w,tooltipContent:m,isTooltipActive:C,tooltipStyle:L={},onClick:A,onContextMenu:F,onDoubleClick:b,onMouseDown:j,onMouseUp:_,onMouseEnter:k,onMouseLeave:N,onMouseMove:E,onMouseOver:v,onMouseOut:T,onFocus:S,onBlur:W}){let[I,R]=(0,l.useState)(null),D=x;2*x>Math.min(a,n)&&(D=Math.min(a,n)/2);let M={left:t+D/2,top:o+D/2,width:a-D,height:n-D},{borderRadiusTopLeft:$,borderRadiusTopRight:O,borderRadiusBottomLeft:P,borderRadiusBottomRight:U}=r.S(d);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(s.A,{id:e,ref:R,className:w,d:(({left:e,top:t,width:o,height:i,borderRadiusTopLeft:l,borderRadiusTopRight:r,borderRadiusBottomLeft:s,borderRadiusBottomRight:h})=>{let a=Math.min(.5*o,.5*i),n=Math.min(r,a),d=Math.min(h,a),c=Math.min(s,a),u=Math.min(l,a),f=Math.max(o-n-u,0),x=Math.max(o-c-d,0),g=Math.max(i-u-c,0),p=Math.max(i-n-d,0),y=`M ${e+u} ${t} h ${f} `,w=n?`a${n} ${n} 0 0 1 ${n} ${n} `:"",m=`v ${p} `,C=d?`a${d} ${d} 0 0 1 -${d} ${d} `:"",L=`h -${x} `,A=c?`a${c} ${c} 0 0 1 -${c} -${c} `:"",F=`v -${g} `,b=u?`a${u} ${u} 0 0 1 ${u} -${u} `:"";return`${y}${w}${m}${C}${L}${A}${F}${b} Z`})({...M,borderRadiusTopLeft:$,borderRadiusTopRight:O,borderRadiusBottomLeft:P,borderRadiusBottomRight:U}),fill:c,fillOpacity:u,stroke:f,strokeWidth:D,strokeOpacity:g,strokeDasharray:p?.toString(),opacity:y,onClick:A,onContextMenu:F,onDoubleClick:b,onMouseDown:j,onMouseUp:_,onMouseEnter:k,onMouseLeave:N,onMouseMove:E,onMouseOver:v,onMouseOut:T,onFocus:S,onBlur:W}),null!=m&&!1!==m&&(0,i.jsx)(h.m,{active:C,anchor:I,tooltipStyle:L,children:m})]})}}}]);