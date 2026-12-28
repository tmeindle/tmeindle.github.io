"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["3h"],{"./src/components/Tooltip/Tooltip.stories.tsx"(e,t,o){o.r(t),o.d(t,{Basic:()=>l,BottomPlacement:()=>a,CustomStyle:()=>c,Largechildren:()=>u,LeftPlacement:()=>d,Richchildren:()=>m,RightPlacement:()=>p,__namedExportsOrder:()=>h,default:()=>i});var r=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=o("./src/components/Tooltip/index.ts"),n=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js");function TooltipDemo({children:e,...t}){let[o,i]=(0,n.useState)(!1),[l,a]=(0,n.useState)(!1),[p,d]=(0,n.useState)(!1),[c,u]=(0,n.useState)(null),m=(0,n.useId)();return(0,n.useEffect)(()=>{let escape=e=>{"Escape"===e.key&&d(!0)};return document.addEventListener("keydown",escape),()=>document.removeEventListener("keydown",escape)},[]),(0,r.jsxs)("div",{className:"container-DGw00UGOss",children:[(0,r.jsx)("button",{type:"button",ref:u,className:"anchor-nzPEKRMtAT","aria-describedby":p?void 0:m,onMouseEnter:()=>{i(!0),d(!1)},onMouseLeave:()=>i(!1),onFocus:()=>{a(!0),d(!1)},onBlur:()=>a(!1),onClick:()=>{a(!0),d(!1)},children:"Show tooltip information"}),!p&&(0,r.jsx)(s.m,{...t,active:o||l,anchor:c,children:(0,r.jsx)("span",{id:m,children:e??"This is a tooltip"})})]})}var i={title:"Components/Tooltip",component:s.m,parameters:{layout:"centered"},tags:["autodocs"]};let l={render:e=>(0,r.jsx)(TooltipDemo,{...e})},a={render:e=>(0,r.jsx)(TooltipDemo,{...e}),args:{tooltipStyle:{placement:"bottom"},children:"Tooltip on bottom"}},p={render:e=>(0,r.jsx)(TooltipDemo,{...e}),args:{tooltipStyle:{placement:"right"},children:"Tooltip on right"}},d={render:e=>(0,r.jsx)(TooltipDemo,{...e}),args:{tooltipStyle:{placement:"left"},children:"Tooltip on left"}},c={render:e=>(0,r.jsx)(TooltipDemo,{...e}),args:{tooltipStyle:{backgroundColor:"#6366f1",borderRadius:"8px",boxShadow:"0 10px 15px -3px rgba(0, 0, 0, 0.1)",padding:"10px 16px"},children:"Custom styled tooltip"}},u={render:e=>(0,r.jsx)(TooltipDemo,{...e}),args:{children:"This is a tooltip with a lot of children. It demonstrates how the tooltip handles longer text that might wrap onto multiple lines while still maintaining readability."}},m={render:e=>(0,r.jsx)(TooltipDemo,{...e}),args:{children:(0,r.jsxs)("div",{className:"richchildren-DvwAkYd8c1",children:[(0,r.jsx)("h4",{children:"Custom HTML children"}),(0,r.jsxs)("p",{children:["Tooltips can contain ",(0,r.jsx)("strong",{children:"rich HTML"})," children including:"]}),(0,r.jsxs)("ul",{children:[(0,r.jsx)("li",{children:"Formatted text"}),(0,r.jsx)("li",{children:"Lists"}),(0,r.jsx)("li",{children:"Other elements"})]})]})}},h=["Basic","BottomPlacement","RightPlacement","LeftPlacement","CustomStyle","Largechildren","Richchildren"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: (args) => <TooltipDemo {...args} />,
}`,...l.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: (args) => <TooltipDemo {...args} />,
  args: {
    tooltipStyle: {
      placement: 'bottom',
    },
    children: 'Tooltip on bottom',
  },
}`,...a.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: (args) => <TooltipDemo {...args} />,
  args: {
    tooltipStyle: {
      placement: 'right',
    },
    children: 'Tooltip on right',
  },
}`,...p.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: (args) => <TooltipDemo {...args} />,
  args: {
    tooltipStyle: {
      placement: 'left',
    },
    children: 'Tooltip on left',
  },
}`,...d.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: (args) => <TooltipDemo {...args} />,
  args: {
    tooltipStyle: {
      backgroundColor: '#6366f1',
      borderRadius: '8px',
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
      padding: '10px 16px',
    },
    children: 'Custom styled tooltip',
  },
}`,...c.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: (args) => <TooltipDemo {...args} />,
  args: {
    children:
      'This is a tooltip with a lot of children. It demonstrates how the tooltip handles longer text that might wrap onto multiple lines while still maintaining readability.',
  },
}`,...u.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: (args) => <TooltipDemo {...args} />,
  args: {
    children: (
      <div className={styles.richchildren}>
        <h4>Custom HTML children</h4>
        <p>
          Tooltips can contain <strong>rich HTML</strong> children including:
        </p>
        <ul>
          <li>Formatted text</li>
          <li>Lists</li>
          <li>Other elements</li>
        </ul>
      </div>
    ),
  },
}`,...m.parameters?.docs?.source}}}},"./src/components/Popup/index.ts"(e,t,o){o.d(t,{z:()=>a});var r=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),n=o("./node_modules/.pnpm/react-dom@19.3.1_react@19.3.1/node_modules/react-dom/index.js"),i=o("./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/popper.js"),l=o("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function PopupWithForwardRef(e){let{className:t,role:o="menu",anchor:a=null,active:p=!1,overlayHostId:d,overlayId:c="popup-overlay",popupStyle:u,children:m,onMouseEnter:h,onMouseLeave:f,container:g="div",forwardedRef:x}=e,{placement:v="bottom-start",fadeTime:T,fadeIn:y=!0,fadeOut:j=!0,skidding:w=0,offset:b=0,zIndex:S=0,padding:z,backgroundColor:_,borderRadius:E,borderColor:C,borderWidth:P,boxShadow:R,opacity:k,maxWidth:D,maxHeight:L,arrowSize:M}=u??{},O=null!=m&&!1!==m,A=p&&null!==a&&O,{createTarget:H,destroyTarget:N}=((e,t)=>{let[o,r]=(0,s.useState)(null),n=(0,s.useRef)(null),i=(0,s.useRef)(null),l=(0,s.useCallback)(()=>{i.current?.remove(),i.current=null,n.current?.childNodes.length===0&&n.current.remove(),n.current=null,r(null)},[]),a=(0,s.useCallback)((o=0)=>{let s;if(i.current)return i.current.style.zIndex=String(o),i.current;let l=t&&document.getElementById(t)||document.body,a=Array.from(l.querySelectorAll("[id]")).find(t=>t.id===e),p=a??((s=document.createElement("div")).id=e,Object.assign(s.style,{position:"absolute",top:"0",left:"0",width:"100%",height:"100%",pointerEvents:"none"}),s);a||l.appendChild(p);let d=document.createElement("div");return Object.assign(d.style,{position:"absolute",top:"0",left:"0",width:"100%",height:"100%",pointerEvents:"none",zIndex:o}),p.appendChild(d),n.current=p,i.current=d,r(p),d},[t,e]);return(0,s.useEffect)(()=>l,[l,t,e]),{createTarget:a,destroyTarget:l,overlayElement:o}})(c,d),[V,F]=(0,s.useState)(null),[I,B]=(0,s.useState)(null),W=(0,s.useRef)(null),q=(0,s.useRef)(null),G=(0,s.useCallback)(e=>{if(B(e),"function"==typeof x)if(null===e&&q.current){let e=q.current;q.current=null,e()}else{let t=x(e);q.current="function"==typeof t?t:null}else x&&(x.current=e)},[x]),[U,Y]=(0,s.useState)({skiddingValue:0,offsetValue:0,fadeTimeValue:0,arrowSizeValue:0}),{skiddingValue:K,offsetValue:Q,fadeTimeValue:J,arrowSizeValue:X}=U;(0,s.useLayoutEffect)(()=>{I?.toggleAttribute("inert",!A)},[I,A]),(0,s.useEffect)(()=>{if(A)return void F(H(S));if(!V)return;let release=()=>{N(),F(null)},e=!p&&a&&O&&j?J:0;if(e<=0)return void release();let t=setTimeout(release,e);return()=>clearTimeout(t)},[A,p,a,O,V,H,N,S,j,J]),(0,s.useEffect)(()=>()=>{N(),F(null)},[H,N]);let Z=(0,s.useMemo)(()=>({placement:v,modifiers:[{name:"offset",options:{offset:[K,Q]}}]}),[v,K,Q]);return((0,s.useEffect)(()=>{if(!I||!a)return;let e=(0,i.n)(a,I,Z);return W.current=e,()=>{e.destroy(),W.current===e&&(W.current=null)}},[a,I]),(0,s.useEffect)(()=>{let e=W.current;e&&(e.setOptions(Z).catch(()=>{}),e.forceUpdate())},[Z,m,a,I]),(0,s.useEffect)(()=>{if(!I)return;let e=window.getComputedStyle(I),read=t=>Number.parseFloat(e.getPropertyValue(t))||0,t=read("--viz-popup-arrow-size");Y({skiddingValue:read("--viz-popup-skidding"),offsetValue:Math.SQRT2*t/2+read("--viz-popup-offset"),fadeTimeValue:read("--viz-popup-fade-time"),arrowSizeValue:t})},[I,M,t,T,b,w]),V&&O)?(0,n.createPortal)((0,r.jsxs)(g,{ref:G,role:o,"aria-hidden":!A||void 0,onMouseEnter:h,onMouseLeave:f,style:{"--viz-popup-background":_,"--viz-popup-opacity":k,"--viz-popup-fade-time":T,"--viz-popup-border-radius":E,"--viz-popup-border-color":C,"--viz-popup-border-width":P,"--viz-popup-box-shadow":R,"--viz-popup-padding":z,"--viz-popup-offset":b,"--viz-popup-skidding":w,"--viz-popup-max-width":D,"--viz-popup-max-height":L,"--viz-popup-arrow-size":M},className:l.A("popup-qWovGzUOlE",A&&"visible-WCevOO_cPD",y&&"fadeIn-hbsbn8HSay",j&&"fadeOut-rgsmh1sPYw",t),children:[X>0?(0,r.jsx)("div",{"data-popper-arrow":!0}):null,m]}),V):null}let a=(0,s.forwardRef)((e,t)=>(0,r.jsx)(PopupWithForwardRef,{...e,forwardedRef:t}));a.displayName="Popup"},"./src/components/Tooltip/index.ts"(e,t,o){o.d(t,{m:()=>l,A:()=>a});var r=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),n=o("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),i=o("./src/components/Popup/index.ts");function TooltipWithForwardRef(e){let{className:t,tooltipStyle:o,overlayId:l="tooltip-overlay",children:a,forwardedRef:p,active:d,anchor:c=null,onMouseEnter:u,onMouseLeave:m,...h}=e,f=null!=a&&!1!==a,g=!!(d&&c&&f),[x,v]=(0,s.useState)({anchor:c,hasContent:f,isAnchorActive:g,isHoveringTooltip:!1,isTransferringPointer:g}),T=x.anchor===c&&x.hasContent===f;T&&x.isAnchorActive===g||v({anchor:c,hasContent:f,isAnchorActive:g,isHoveringTooltip:T&&x.isHoveringTooltip,isTransferringPointer:g||T&&x.isTransferringPointer});let{isHoveringTooltip:y,isTransferringPointer:j}=x;(0,s.useEffect)(()=>{if(g||!j)return;let e=setTimeout(()=>v(e=>({...e,isTransferringPointer:!1})),100);return()=>clearTimeout(e)},[g,j]);let w=null!==c&&f&&(d||y||j),b={placement:"top",arrowSize:8,fadeIn:!0,fadeOut:!0,...o};return(0,r.jsx)(i.z,{...h,ref:p,className:n.A("tooltip-vwsiTuBqrw",t),role:"tooltip",overlayId:l,popupStyle:b,active:w,anchor:c,onMouseEnter:e=>{v(e=>({...e,isHoveringTooltip:!0})),u?.(e)},onMouseLeave:e=>{v(e=>({...e,isHoveringTooltip:!1})),m?.(e)},children:a})}let l=(0,s.forwardRef)((e,t)=>(0,r.jsx)(TooltipWithForwardRef,{...e,forwardedRef:t}));l.displayName="Tooltip";var a=l}}]);