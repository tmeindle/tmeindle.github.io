"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["3h"],{"./src/components/Tooltip/Tooltip.stories.tsx"(e,t,o){o.r(t),o.d(t,{Basic:()=>i,BottomPlacement:()=>a,CustomStyle:()=>c,Largechildren:()=>u,LeftPlacement:()=>p,Richchildren:()=>m,RightPlacement:()=>d,__namedExportsOrder:()=>h,default:()=>n});var r=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=o("./src/components/Tooltip/index.ts"),l=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js");let TooltipDemo=e=>{let[t,o]=(0,l.useState)(!1),[n,i]=(0,l.useState)(!1),[a,d]=(0,l.useState)(!1),p=(0,l.useRef)(null),c=(0,l.useId)();return(0,l.useEffect)(()=>{let escape=e=>{"Escape"===e.key&&d(!0)};return document.addEventListener("keydown",escape),()=>document.removeEventListener("keydown",escape)},[]),(0,r.jsxs)("div",{className:"container-DGw00UGOss",children:[(0,r.jsx)("button",{type:"button",ref:p,className:"anchor-nzPEKRMtAT","aria-describedby":a?void 0:c,onMouseEnter:()=>{o(!0),d(!1)},onMouseLeave:()=>o(!1),onFocus:()=>{i(!0),d(!1)},onBlur:()=>i(!1),onClick:()=>{i(!0),d(!1)},children:"Show tooltip information"}),!a&&(0,r.jsx)(s.m,{...e,active:t||n,anchor:p.current,children:(0,r.jsx)("span",{id:c,children:e.children??"This is a tooltip"})})]})};var n={title:"Components/Tooltip",component:s.m,parameters:{layout:"centered"},tags:["autodocs"]};let i={render:e=>(0,r.jsx)(TooltipDemo,{...e})},a={render:e=>(0,r.jsx)(TooltipDemo,{...e}),args:{tooltipStyle:{placement:"bottom"},children:"Tooltip on bottom"}},d={render:e=>(0,r.jsx)(TooltipDemo,{...e}),args:{tooltipStyle:{placement:"right"},children:"Tooltip on right"}},p={render:e=>(0,r.jsx)(TooltipDemo,{...e}),args:{tooltipStyle:{placement:"left"},children:"Tooltip on left"}},c={render:e=>(0,r.jsx)(TooltipDemo,{...e}),args:{tooltipStyle:{backgroundColor:"#6366f1",borderRadius:"8px",boxShadow:"0 10px 15px -3px rgba(0, 0, 0, 0.1)",padding:"10px 16px"},children:"Custom styled tooltip"}},u={render:e=>(0,r.jsx)(TooltipDemo,{...e}),args:{children:"This is a tooltip with a lot of children. It demonstrates how the tooltip handles longer text that might wrap onto multiple lines while still maintaining readability."}},m={render:e=>(0,r.jsx)(TooltipDemo,{...e}),args:{children:(0,r.jsxs)("div",{className:"richchildren-DvwAkYd8c1",children:[(0,r.jsx)("h4",{children:"Custom HTML children"}),(0,r.jsxs)("p",{children:["Tooltips can contain ",(0,r.jsx)("strong",{children:"rich HTML"})," children including:"]}),(0,r.jsxs)("ul",{children:[(0,r.jsx)("li",{children:"Formatted text"}),(0,r.jsx)("li",{children:"Lists"}),(0,r.jsx)("li",{children:"Other elements"})]})]})}},h=["Basic","BottomPlacement","RightPlacement","LeftPlacement","CustomStyle","Largechildren","Richchildren"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: (args) => <TooltipDemo {...args} />,
}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: (args) => <TooltipDemo {...args} />,
  args: {
    tooltipStyle: {
      placement: 'bottom',
    },
    children: "Tooltip on bottom",
  },
}`,...a.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: (args) => <TooltipDemo {...args} />,
  args: {
    tooltipStyle: {
      placement: 'right',
    },
    children: "Tooltip on right",
  },
}`,...d.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: (args) => <TooltipDemo {...args} />,
  args: {
    tooltipStyle: {
      placement: 'left',
    },
    children: "Tooltip on left",
  },
}`,...p.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: (args) => <TooltipDemo {...args} />,
  args: {
    tooltipStyle: {
      backgroundColor: '#6366f1',
      borderRadius: '8px',
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
      padding: '10px 16px',
    },
    children: "Custom styled tooltip",
  },
}`,...c.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: (args) => <TooltipDemo {...args} />,
  args: {
    children: "This is a tooltip with a lot of children. It demonstrates how the tooltip handles longer text that might wrap onto multiple lines while still maintaining readability.",
  },
}`,...u.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: (args) => <TooltipDemo {...args} />,
  args: {
    children: (
      <div className={styles.richchildren}>
        <h4>Custom HTML children</h4>
        <p>Tooltips can contain <strong>rich HTML</strong> children including:</p>
        <ul>
          <li>Formatted text</li>
          <li>Lists</li>
          <li>Other elements</li>
        </ul>
      </div>
    ),
  },
}`,...m.parameters?.docs?.source}}}},"./src/components/Popup/index.ts"(e,t,o){o.d(t,{z:()=>a});var r=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),l=o("./node_modules/.pnpm/react-dom@19.3.1_react@19.3.1/node_modules/react-dom/index.js"),n=o("./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/popper.js"),i=o("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function PopupWithForwardRef(e){let{className:t,role:o="menu",anchor:a=null,active:d=!1,overlayHostId:p,overlayId:c="popup-overlay",popupStyle:u,children:m,onMouseEnter:h,onMouseLeave:f,container:g="div",forwardedRef:x}=e,{placement:v="bottom-start",fadeTime:T,fadeIn:j=!0,fadeOut:y=!0,skidding:w=0,offset:b=0,zIndex:S=0,padding:z,backgroundColor:_,borderRadius:E,borderColor:R,borderWidth:k,boxShadow:C,opacity:D,maxWidth:L,maxHeight:P,arrowSize:M}=u??{},O=null!=m&&!1!==m,F=d&&null!==a&&O,{createTarget:I,destroyTarget:N}=((e,t)=>{let[o,r]=(0,s.useState)(null),l=(0,s.useRef)(null),n=(0,s.useRef)(null),i=(0,s.useCallback)(()=>{n.current?.remove(),n.current=null,l.current?.childNodes.length===0&&l.current.remove(),l.current=null,r(null)},[]),a=(0,s.useCallback)((o=0)=>{let s;if(n.current)return n.current.style.zIndex=String(o),n.current;let i=t&&document.getElementById(t)||document.body,a=Array.from(i.querySelectorAll("[id]")).find(t=>t.id===e),d=a??((s=document.createElement("div")).id=e,Object.assign(s.style,{position:"absolute",top:"0",left:"0",width:"100%",height:"100%",pointerEvents:"none"}),s);a||i.appendChild(d);let p=document.createElement("div");return Object.assign(p.style,{position:"absolute",top:"0",left:"0",width:"100%",height:"100%",pointerEvents:"none",zIndex:o}),d.appendChild(p),l.current=d,n.current=p,r(d),p},[t,e]);return(0,s.useEffect)(()=>i,[i,t,e]),{createTarget:a,destroyTarget:i,overlayElement:o}})(c,p),[V,A]=(0,s.useState)(null),[B,W]=(0,s.useState)(null),H=(0,s.useRef)(null),q=(0,s.useRef)(null),G=(0,s.useCallback)(e=>{if(W(e),"function"==typeof x)if(null===e&&q.current){let e=q.current;q.current=null,e()}else{let t=x(e);q.current="function"==typeof t?t:null}else x&&(x.current=e)},[x]),[{skiddingValue:U,offsetValue:Y,fadeTimeValue:K,arrowSizeValue:Q},J]=(0,s.useState)({skiddingValue:0,offsetValue:0,fadeTimeValue:0,arrowSizeValue:0});(0,s.useEffect)(()=>{if(F)return void A(I(S));if(!V)return;let release=()=>{N(),A(null)},e=!d&&a&&O&&y?K:0;if(e<=0)return void release();let t=setTimeout(release,e);return()=>clearTimeout(t)},[F,d,a,O,V,I,N,S,y,K]),(0,s.useEffect)(()=>()=>{N(),A(null)},[I,N]);let X=(0,s.useMemo)(()=>({placement:v,modifiers:[{name:"offset",options:{offset:[U,Y]}}]}),[v,U,Y]);return((0,s.useEffect)(()=>{if(!B||!a)return;let e=(0,n.n)(a,B,X);return H.current=e,()=>{e.destroy(),H.current===e&&(H.current=null)}},[a,B]),(0,s.useEffect)(()=>{let e=H.current;e&&(e.setOptions(X).catch(()=>{}),e.forceUpdate())},[X,m,a,B]),(0,s.useEffect)(()=>{if(!B)return;let e=window.getComputedStyle(B),read=t=>Number.parseFloat(e.getPropertyValue(t))||0,t=read("--viz-popup-arrow-size");J({skiddingValue:read("--viz-popup-skidding"),offsetValue:Math.SQRT2*t/2+read("--viz-popup-offset"),fadeTimeValue:read("--viz-popup-fade-time"),arrowSizeValue:t})},[B,M,t,T,b,w]),V&&O)?(0,l.createPortal)((0,r.jsxs)(g,{ref:G,role:o,"aria-hidden":!F||void 0,inert:!F,onMouseEnter:h,onMouseLeave:f,style:{"--viz-popup-background":_,"--viz-popup-opacity":D,"--viz-popup-fade-time":T,"--viz-popup-border-radius":E,"--viz-popup-border-color":R,"--viz-popup-border-width":k,"--viz-popup-box-shadow":C,"--viz-popup-padding":z,"--viz-popup-offset":b,"--viz-popup-skidding":w,"--viz-popup-max-width":L,"--viz-popup-max-height":P,"--viz-popup-arrow-size":M},className:i.A("popup-qWovGzUOlE",F&&"visible-WCevOO_cPD",j&&"fadeIn-hbsbn8HSay",y&&"fadeOut-rgsmh1sPYw",t),children:[Q>0?(0,r.jsx)("div",{"data-popper-arrow":!0}):null,m]}),V):null}let a=(0,s.forwardRef)((e,t)=>(0,r.jsx)(PopupWithForwardRef,{...e,forwardedRef:t}))},"./src/components/Tooltip/index.ts"(e,t,o){o.d(t,{m:()=>i,A:()=>a});var r=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),l=o("./src/components/Popup/index.ts"),n=o("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function TooltipWithForwardRef(e){let{className:t,tooltipStyle:o,overlayId:i="tooltip-overlay",children:a,forwardedRef:d,active:p,anchor:c=null,onMouseEnter:u,onMouseLeave:m,...h}=e,[f,g]=(0,s.useState)(!1),[x,v]=(0,s.useState)(!1),T=null!=a&&!1!==a;(0,s.useEffect)(()=>{g(!1),v(!1)},[c,T]),(0,s.useEffect)(()=>{if(!c||!T)return void v(!1);if(p)return void v(!0);let e=setTimeout(()=>v(!1),100);return()=>clearTimeout(e)},[p,c,T]);let j=null!==c&&T&&(p||f||x),y={placement:"top",arrowSize:8,fadeIn:!0,fadeOut:!0,...o};return(0,r.jsx)(l.z,{...h,ref:d,className:n.A("tooltip-vwsiTuBqrw",t),role:"tooltip",overlayId:i,popupStyle:y,active:j,anchor:c,onMouseEnter:e=>{g(!0),u?.(e)},onMouseLeave:e=>{g(!1),m?.(e)},children:a})}let i=(0,s.forwardRef)((e,t)=>(0,r.jsx)(TooltipWithForwardRef,{...e,forwardedRef:t}));var a=i}}]);