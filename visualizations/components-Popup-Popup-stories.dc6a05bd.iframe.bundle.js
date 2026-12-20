"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["w"],{"./src/components/Popup/Popup.stories.tsx"(e,r,o){o.r(r),o.d(r,{Basic:()=>l,BottomPlacement:()=>g,ClickInteraction:()=>P,CustomStyle:()=>x,LargeArrow:()=>S,LeftPlacement:()=>f,ListPopup:()=>j,NoFade:()=>b,RightPlacement:()=>m,SlowFade:()=>v,TopPlacement:()=>c,WithArrow:()=>h,WithSizeConstraints:()=>y,__namedExportsOrder:()=>w,default:()=>i});var a=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),t=o("./src/components/Popup/index.ts"),s="container-c5JO5UMfee",p="anchor-xEClxhjJD0",n="content-omJ7jSqyvo",d="menuItem-FcNHRsEaoP",u=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js");let PopupDemo=e=>{let[r,o]=(0,u.useState)(!1),[d,i]=(0,u.useState)(!1),[l,c]=(0,u.useState)(!1),m=(0,u.useRef)(null),g=(0,u.useId)(),f=(r||d)&&!l;return(0,u.useEffect)(()=>{if(!f)return;let escape=e=>{"Escape"===e.key&&c(!0)};return document.addEventListener("keydown",escape),()=>document.removeEventListener("keydown",escape)},[f]),(0,a.jsxs)("div",{className:s,children:[(0,a.jsx)("button",{type:"button",ref:m,className:p,"aria-describedby":f?g:void 0,onMouseEnter:()=>{o(!0),c(!1)},onMouseLeave:()=>o(!1),onFocus:()=>{i(!0),c(!1)},onBlur:()=>i(!1),onClick:()=>{i(!0),c(!1)},children:"Show popup information"}),(0,a.jsx)(t.z,{...e,active:f,anchor:m.current,children:(0,a.jsx)("div",{id:g,className:n,children:e.children??"This is a popup"})})]})},ClickableDemo=e=>{let[r,o]=(0,u.useState)(!1),d=(0,u.useRef)(null),i=(0,u.useRef)(null),l=(0,u.useId)(),c=(0,u.useId)();return(0,u.useEffect)(()=>{if(!r)return;let outside=e=>{d.current?.contains(e.target)||i.current?.contains(e.target)||o(!1)},escape=e=>{"Escape"===e.key&&(o(!1),d.current?.focus())};return document.addEventListener("mousedown",outside),document.addEventListener("keydown",escape),()=>{document.removeEventListener("mousedown",outside),document.removeEventListener("keydown",escape)}},[r]),(0,a.jsxs)("div",{className:s,children:[(0,a.jsx)("button",{type:"button",ref:d,className:`${p} clickable-Q1P6vNpdjG`,"aria-haspopup":"dialog","aria-expanded":r,"aria-controls":r?l:void 0,onClick:()=>o(!r),children:"Open interactive popup"}),(0,a.jsx)(t.z,{...e,ref:i,role:"presentation",active:r,anchor:d.current,children:(0,a.jsxs)("div",{id:l,role:"dialog","aria-labelledby":c,className:n,children:[(0,a.jsx)("h4",{id:c,children:"Interactive Popup"}),(0,a.jsx)("p",{children:"This popup opens with a button. Press Escape or Close to return to the trigger."}),(0,a.jsx)("button",{type:"button",onClick:()=>{o(!1),d.current?.focus()},children:"Close"})]})})]})};var i={title:"Components/Popup",component:t.z,parameters:{layout:"centered"},tags:["autodocs"]};let l={render:e=>(0,a.jsx)(PopupDemo,{...e})},c={render:e=>(0,a.jsx)(PopupDemo,{...e}),args:{popupStyle:{placement:"top",padding:"8px"}}},m={render:e=>(0,a.jsx)(PopupDemo,{...e}),args:{popupStyle:{placement:"right",padding:"8px"}}},g={render:e=>(0,a.jsx)(PopupDemo,{...e}),args:{popupStyle:{placement:"bottom",padding:"8px"}}},f={render:e=>(0,a.jsx)(PopupDemo,{...e}),args:{popupStyle:{placement:"left",padding:"8px"}}},x={render:e=>(0,a.jsx)(PopupDemo,{...e}),args:{popupStyle:{backgroundColor:"#f0f8ff",borderRadius:"16px",borderColor:"#4682b4",borderWidth:"2px",boxShadow:"0 4px 12px rgba(0, 0, 0, 0.2)",padding:"16px",opacity:1}}},h={render:e=>(0,a.jsx)(PopupDemo,{...e}),args:{popupStyle:{arrowSize:8,padding:"12px"}}},S={render:e=>(0,a.jsx)(PopupDemo,{...e}),args:{popupStyle:{arrowSize:12,padding:"12px",backgroundColor:"#f8f9fa",borderColor:"#dee2e6"}}},v={render:e=>(0,a.jsx)(PopupDemo,{...e}),args:{popupStyle:{fadeTime:1e3,padding:"8px"}}},b={render:e=>(0,a.jsx)(PopupDemo,{...e}),args:{popupStyle:{fadeIn:!1,fadeOut:!1,padding:"8px"}}},y={render:e=>(0,a.jsx)(PopupDemo,{...e}),args:{popupStyle:{maxWidth:"200px",maxHeight:"150px",padding:"8px"},children:(0,a.jsx)("div",{children:"This popup has size constraints and will not expand beyond the specified dimensions. You can add a lot of content and it will respect the max width and height values."})}},P={render:e=>(0,a.jsx)(ClickableDemo,{...e}),args:{popupStyle:{arrowSize:8,padding:"16px",fadeIn:!0,fadeOut:!0}}},j={render:e=>(0,a.jsx)(PopupDemo,{...e}),args:{container:"ul",role:"menu",popupStyle:{padding:"8px",backgroundColor:"#ffffff",borderRadius:"4px",boxShadow:"0 2px 10px rgba(0, 0, 0, 0.1)"},children:(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("li",{className:d,children:"Menu Item 1"}),(0,a.jsx)("li",{className:d,children:"Menu Item 2"}),(0,a.jsx)("li",{className:d,children:"Menu Item 3"})]})}},w=["Basic","TopPlacement","RightPlacement","BottomPlacement","LeftPlacement","CustomStyle","WithArrow","LargeArrow","SlowFade","NoFade","WithSizeConstraints","ClickInteraction","ListPopup"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: (args) => <PopupDemo {...args} />,
}`,...l.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: (args) => <PopupDemo {...args} />,
  args: {
    popupStyle: {
      placement: 'top',
      padding: '8px',
    },
  },
}`,...c.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: (args) => <PopupDemo {...args} />,
  args: {
    popupStyle: {
      placement: 'right',
      padding: '8px',
    },
  },
}`,...m.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: (args) => <PopupDemo {...args} />,
  args: {
    popupStyle: {
      placement: 'bottom',
      padding: '8px',
    },
  },
}`,...g.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: (args) => <PopupDemo {...args} />,
  args: {
    popupStyle: {
      placement: 'left',
      padding: '8px',
    },
  },
}`,...f.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: (args) => <PopupDemo {...args} />,
  args: {
    popupStyle: {
      backgroundColor: '#f0f8ff',
      borderRadius: '16px',
      borderColor: '#4682b4',
      borderWidth: '2px',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
      padding: '16px',
      opacity: 1,
    },
  },
}`,...x.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: (args) => <PopupDemo {...args} />,
  args: {
    popupStyle: {
      arrowSize: 8,
      padding: '12px',
    },
  },
}`,...h.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: (args) => <PopupDemo {...args} />,
  args: {
    popupStyle: {
      arrowSize: 12,
      padding: '12px',
      backgroundColor: '#f8f9fa',
      borderColor: '#dee2e6',
    },
  },
}`,...S.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: (args) => <PopupDemo {...args} />,
  args: {
    popupStyle: {
      fadeTime: 1000,
      padding: '8px',
    },
  },
}`,...v.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: (args) => <PopupDemo {...args} />,
  args: {
    popupStyle: {
      fadeIn: false,
      fadeOut: false,
      padding: '8px',
    },
  },
}`,...b.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: (args) => <PopupDemo {...args} />,
  args: {
    popupStyle: {
      maxWidth: '200px',
      maxHeight: '150px',
      padding: '8px',
    },
    children: (
      <div>
        This popup has size constraints and will not expand beyond the specified dimensions.
        You can add a lot of content and it will respect the max width and height values.
      </div>
    )
  },
}`,...y.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: (args) => <ClickableDemo {...args} />,
  args: {
    popupStyle: {
      arrowSize: 8,
      padding: '16px',
      fadeIn: true,
      fadeOut: true,
    },
  },
}`,...P.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: (args) => <PopupDemo {...args} />,
  args: {
    container: 'ul',
    role: 'menu',
    popupStyle: {
      padding: '8px',
      backgroundColor: '#ffffff',
      borderRadius: '4px',
      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
    },
    children: (
      <>
        <li className={styles.menuItem}>Menu Item 1</li>
        <li className={styles.menuItem}>Menu Item 2</li>
        <li className={styles.menuItem}>Menu Item 3</li>
      </>
    )
  },
}`,...j.parameters?.docs?.source}}}},"./src/components/Popup/index.ts"(e,r,o){o.d(r,{z:()=>d});var a=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),t=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=o("./node_modules/.pnpm/react-dom@19.3.1_react@19.3.1/node_modules/react-dom/index.js"),p=o("./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/popper.js"),n=o("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function PopupWithForwardRef(e){let{className:r,role:o="menu",anchor:d=null,active:u=!1,overlayHostId:i,overlayId:l="popup-overlay",popupStyle:c,children:m,onMouseEnter:g,onMouseLeave:f,container:x="div",forwardedRef:h}=e,{placement:S="bottom-start",fadeTime:v,fadeIn:b=!0,fadeOut:y=!0,skidding:P=0,offset:j=0,zIndex:w=0,padding:z,backgroundColor:C,borderRadius:k,borderColor:D,borderWidth:E,boxShadow:I,opacity:_,maxWidth:N,maxHeight:R,arrowSize:L}=c??{},O=null!=m&&!1!==m,M=u&&null!==d&&O,{createTarget:T,destroyTarget:W}=((e,r)=>{let[o,a]=(0,t.useState)(null),s=(0,t.useRef)(null),p=(0,t.useRef)(null),n=(0,t.useCallback)(()=>{p.current?.remove(),p.current=null,s.current?.childNodes.length===0&&s.current.remove(),s.current=null,a(null)},[]),d=(0,t.useCallback)((o=0)=>{let t;if(p.current)return p.current.style.zIndex=String(o),p.current;let n=r&&document.getElementById(r)||document.body,d=Array.from(n.querySelectorAll("[id]")).find(r=>r.id===e),u=d??((t=document.createElement("div")).id=e,Object.assign(t.style,{position:"absolute",top:"0",left:"0",width:"100%",height:"100%",pointerEvents:"none"}),t);d||n.appendChild(u);let i=document.createElement("div");return Object.assign(i.style,{position:"absolute",top:"0",left:"0",width:"100%",height:"100%",pointerEvents:"none",zIndex:o}),u.appendChild(i),s.current=u,p.current=i,a(u),i},[r,e]);return(0,t.useEffect)(()=>n,[n,r,e]),{createTarget:d,destroyTarget:n,overlayElement:o}})(l,i),[F,V]=(0,t.useState)(null),[A,B]=(0,t.useState)(null),H=(0,t.useRef)(null),q=(0,t.useRef)(null),J=(0,t.useCallback)(e=>{if(B(e),"function"==typeof h)if(null===e&&q.current){let e=q.current;q.current=null,e()}else{let r=h(e);q.current="function"==typeof r?r:null}else h&&(h.current=e)},[h]),[{skiddingValue:U,offsetValue:Y,fadeTimeValue:G,arrowSizeValue:Q},$]=(0,t.useState)({skiddingValue:0,offsetValue:0,fadeTimeValue:0,arrowSizeValue:0});(0,t.useEffect)(()=>{if(M)return void V(T(w));if(!F)return;let release=()=>{W(),V(null)},e=!u&&d&&O&&y?G:0;if(e<=0)return void release();let r=setTimeout(release,e);return()=>clearTimeout(r)},[M,u,d,O,F,T,W,w,y,G]),(0,t.useEffect)(()=>()=>{W(),V(null)},[T,W]);let K=(0,t.useMemo)(()=>({placement:S,modifiers:[{name:"offset",options:{offset:[U,Y]}}]}),[S,U,Y]);return((0,t.useEffect)(()=>{if(!A||!d)return;let e=(0,p.n)(d,A,K);return H.current=e,()=>{e.destroy(),H.current===e&&(H.current=null)}},[d,A]),(0,t.useEffect)(()=>{let e=H.current;e&&(e.setOptions(K).catch(()=>{}),e.forceUpdate())},[K,m,d,A]),(0,t.useEffect)(()=>{if(!A)return;let e=window.getComputedStyle(A),read=r=>Number.parseFloat(e.getPropertyValue(r))||0,r=read("--viz-popup-arrow-size");$({skiddingValue:read("--viz-popup-skidding"),offsetValue:Math.SQRT2*r/2+read("--viz-popup-offset"),fadeTimeValue:read("--viz-popup-fade-time"),arrowSizeValue:r})},[A,L,r,v,j,P]),F&&O)?(0,s.createPortal)((0,a.jsxs)(x,{ref:J,role:o,"aria-hidden":!M||void 0,inert:!M,onMouseEnter:g,onMouseLeave:f,style:{"--viz-popup-background":C,"--viz-popup-opacity":_,"--viz-popup-fade-time":v,"--viz-popup-border-radius":k,"--viz-popup-border-color":D,"--viz-popup-border-width":E,"--viz-popup-box-shadow":I,"--viz-popup-padding":z,"--viz-popup-offset":j,"--viz-popup-skidding":P,"--viz-popup-max-width":N,"--viz-popup-max-height":R,"--viz-popup-arrow-size":L},className:n.A("popup-qWovGzUOlE",M&&"visible-WCevOO_cPD",b&&"fadeIn-hbsbn8HSay",y&&"fadeOut-rgsmh1sPYw",r),children:[Q>0?(0,a.jsx)("div",{"data-popper-arrow":!0}):null,m]}),F):null}let d=(0,t.forwardRef)((e,r)=>(0,a.jsx)(PopupWithForwardRef,{...e,forwardedRef:r}))}}]);