"use strict";(globalThis.rspackChunkui_components||=[]).push([["va"],{"./src/components/Toast/Toast.stories.tsx"(e,t,s){s.r(t),s.d(t,{AllVariants:()=>b,BaseToastRegionUsage:()=>P,DarkMode:()=>R,ErrorAlert:()=>f,LightMode:()=>C,LongQueue:()=>j,Persistent:()=>k,Positions:()=>D,ProgrammaticDismiss:()=>w,ShortDuration:()=>T,StackBehaviour:()=>S,SuccessStatus:()=>x,WithAction:()=>v,__namedExportsOrder:()=>B,default:()=>h});var r=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),a=s("./.storybook/Examples.tsx"),n=s("./src/components/Button/Button.tsx"),i=s("../ui-base/src/hooks/usePortalOverlay/usePortalOverlay.ts"),l=s("../ui-base/src/hooks/usePortalOverlay/createNativeDocumentPortal.ts"),c=s("../ui-base/src/hooks/usePortalOverlay/usePortalVisibility.ts"),d=s("../ui-base/src/base/BaseToast/useNotificationAnnouncements.ts");let u={border:0,clipPath:"inset(50%)",height:"1px",margin:"-1px",overflow:"hidden",padding:0,position:"absolute",width:"1px",whiteSpace:"nowrap"};function BaseToastRegion({items:e,children:t,position:s="bottom-right",className:a,style:n,portalTarget:p,"aria-label":m="Notifications"}){let{createPortal:g}=i.g({target:p,name:"toast-region",modalFeedback:!0,zIndex:1200}),[h,y]=(0,o.useState)(null);(0,o.useEffect)(function managePortalOverlayContainer(){y(g())},[g]);let{alertRegionRef:b,statusRegionRef:x}=d.N(e,null!==h,!1),f=(0,o.useRef)(null);c.k(b),c.k(x),c.k(f);let v=(0,o.useCallback)(e=>e=>{},[]);return h?l.h((0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("div",{ref:b,role:"alert","aria-live":"assertive","aria-atomic":"true",style:u}),(0,r.jsx)("div",{ref:x,role:"status","aria-live":"polite","aria-atomic":"true",style:u}),(0,r.jsx)("div",{ref:f,role:"region","aria-label":m,"data-toast-position":s,className:a,style:n,children:e.map((e,s)=>(0,r.jsx)("div",{ref:v(e.id),children:t(e,s)},e.id))})]}),h):null}var p=s("../ui-base/src/base/BaseToast/BaseToast.tsx"),m=s("./src/components/Toast/ToastRegion.tsx"),g=s("./src/components/Toast/toastStore.ts"),h={title:"Components/Toast",component:m.k,tags:["autodocs"],parameters:{docs:{story:{inline:!1,height:"400px"},description:{component:'**Sonner-like notification toasts.**\n\nPlace `<ToastRegion />` once in your app root. Use `toast.*()` anywhere to trigger notifications.\n\n`toast.success` / `toast.info` / `toast.message` → `role="status"` (polite).\n\n`toast.error` / `toast.warning` → `role="alert"` (assertive).\n\nBoth live regions stay mounted. All new toasts are eligible, including collapsed overflow. Each channel groups pending messages into one update, clears its text and schedules the newest message after 50 ms. Screen readers and user settings determine speech and interruption.\n\nToast typography follows the theme `--ui-font-size-*`, `--ui-font-weight-*`, and `--ui-line-height-*` tokens. Overrides inherited at the portal target style the portaled cards.\n\nExamples are isolated from each other. Open a story in Canvas to use its controls.'}}},argTypes:{position:{control:"select",options:["top-left","top-center","top-right","bottom-left","bottom-center","bottom-right"],table:{defaultValue:{summary:"bottom-right"}}},maxVisible:{control:"number",table:{defaultValue:{summary:"3"}}},defaultDuration:{control:"number",table:{defaultValue:{summary:"5000"}}},gap:{control:"number",table:{defaultValue:{summary:"8"}}}}};let y={padding:"6px 14px",borderRadius:"6px",cursor:"pointer",fontSize:"13px"},b={name:"All variants",args:{defaultDuration:0},render:e=>(0,r.jsxs)(a.R,{title:"Workspace updates",children:[(0,r.jsx)(m.k,{...e}),(0,r.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.5rem"},children:[(0,r.jsx)(n.$,{color:"success",variant:"subtle",onPress:()=>g.o.success("File saved successfully"),children:"Success"}),(0,r.jsx)(n.$,{color:"error",variant:"subtle",onPress:()=>g.o.error("Upload failed",{description:"Try uploading again."}),children:"Error"}),(0,r.jsx)(n.$,{color:"warning",variant:"subtle",onPress:()=>g.o.warning("Storage almost full",{description:"92% used."}),children:"Warning"}),(0,r.jsx)(n.$,{color:"info",variant:"subtle",onPress:()=>g.o.info("New version available"),children:"Information"}),(0,r.jsx)(n.$,{color:"tertiary",variant:"subtle",onPress:()=>g.o.message("3 items moved to trash"),children:"Default"}),(0,r.jsx)(n.$,{color:"tertiary",variant:"ghost",onPress:()=>g.o.dismissAll(),children:"Dismiss all"})]})]})},x={name:"Success (polite / status)",render:e=>{function Demo(){return(0,r.jsxs)("div",{style:{padding:"40px"},children:[(0,r.jsx)(m.k,{...e}),(0,r.jsx)("button",{style:y,type:"button",onClick:()=>g.o.success("Profile updated",{description:"Your changes have been saved."}),children:"Show success toast"})]})}return(0,r.jsx)(Demo,{})}},f={name:"Error (assertive / alert)",render:e=>{function Demo(){return(0,r.jsxs)("div",{style:{padding:"40px"},children:[(0,r.jsx)(m.k,{...e}),(0,r.jsx)("button",{style:y,type:"button",onClick:()=>g.o.error("Payment declined",{description:"Check your card details and try again."}),children:"Show error toast"})]})}return(0,r.jsx)(Demo,{})}},v={name:"With action button",render:e=>{function Demo(){return(0,r.jsxs)("div",{style:{padding:"40px",display:"flex",gap:"8px",flexWrap:"wrap"},children:[(0,r.jsx)(m.k,{...e}),(0,r.jsx)("button",{style:y,type:"button",onClick:()=>g.o.message("Email archived",{action:{label:"Undo",onClick:()=>g.o.success("Undo successful")}}),children:"Archive with undo"}),(0,r.jsx)("button",{style:y,type:"button",onClick:()=>g.o.error("Failed to send",{description:"Check your connection.",action:{label:"Retry",onClick:()=>g.o.success("Sent!")}}),children:"Error with retry"})]})}return(0,r.jsx)(Demo,{})}},k={name:"Persistent (no auto-dismiss)",render:e=>{function Demo(){return(0,r.jsxs)("div",{style:{padding:"40px"},children:[(0,r.jsx)(m.k,{...e}),(0,r.jsx)("button",{style:y,type:"button",onClick:()=>g.o.warning("Offline mode active",{description:"Changes will sync when you reconnect.",duration:0}),children:"Show persistent toast"})]})}return(0,r.jsx)(Demo,{})}},S={name:"Stack — collapse / expand",render:e=>{function Demo(){return(0,r.jsxs)("div",{style:{padding:"40px",display:"flex",gap:"8px",flexWrap:"wrap"},children:[(0,r.jsx)(m.k,{...e}),(0,r.jsx)("button",{style:y,type:"button",onClick:()=>{g.o.success("File uploaded"),g.o.info("Processing started"),g.o.warning("Queue almost full")},children:"Stack 3 toasts"}),(0,r.jsx)("button",{style:y,type:"button",onClick:()=>g.o.dismissAll(),children:"Dismiss all"})]})}return(0,r.jsx)(Demo,{})}},j={name:"Long queue with scrolling",render:e=>(0,r.jsx)(LongToastQueueDemo,{...e})};function LongToastQueueDemo(e){return(0,r.jsxs)("div",{style:{padding:"40px"},children:[(0,r.jsx)(m.k,{...e}),(0,r.jsx)("p",{children:"Hover or Tab into the stack, then scroll or use Tab and Shift+Tab to reach older notifications."}),(0,r.jsx)("button",{style:y,type:"button",onClick:()=>{g.o.dismissAll();for(let e=1;e<=20;e+=1)g.o.info(`Update ${e}`,{duration:0,description:e%3==0?"This update includes more context to demonstrate variable-height cards in a short viewport.":void 0,action:{label:`Review update ${e}`,onClick:()=>g.o.success(`Reviewed update ${e}`)}})},children:"Queue 20 persistent updates"})]})}let D={name:"All positions",argTypes:{position:{control:!1}},render:e=>(0,r.jsx)(ToastPositionsDemo,{...e})},T={name:"Short duration (1.5 s)",render:e=>{function Demo(){return(0,r.jsxs)("div",{style:{padding:"40px"},children:[(0,r.jsx)(m.k,{...e}),(0,r.jsx)("button",{style:y,type:"button",onClick:()=>g.o.success("Done!",{duration:1500}),children:"Quick toast (1.5 s)"})]})}return(0,r.jsx)(Demo,{})}},w={name:"Programmatic dismiss",render:e=>(0,r.jsx)(ToastProgrammaticDismissDemo,{...e})},P={name:"BaseToastRegion (unstyled)",render:()=>(0,r.jsx)(ToastBaseToastRegionUsageDemo,{})},C={render:b.render,globals:{theme:"light"},decorators:[e=>(0,r.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,r.jsx)(e,{})})]},R={render:b.render,globals:{theme:"dark"},decorators:[e=>(0,r.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,r.jsx)(e,{})})]};function ToastPositionsDemo(e){let[t,s]=(0,o.useState)("bottom-right");return(0,r.jsxs)("div",{style:{padding:"40px",display:"flex",gap:"8px",flexWrap:"wrap"},children:[(0,r.jsx)(m.k,{...e,position:t}),["top-left","top-center","top-right","bottom-left","bottom-center","bottom-right"].map(e=>(0,r.jsx)("button",{style:y,type:"button","aria-pressed":t===e,onClick:()=>{s(e),g.o.message(`Toast at ${e}`)},children:e},e))]})}function ToastProgrammaticDismissDemo(e){let[t,s]=(0,o.useState)(null);return(0,r.jsxs)("div",{style:{padding:"40px",display:"flex",gap:"8px"},children:[(0,r.jsx)(m.k,{...e}),(0,r.jsx)("button",{style:y,type:"button",onClick:()=>{s(g.o.info("Long-running operation…",{duration:0}))},children:"Start operation"}),(0,r.jsx)("button",{style:y,type:"button",disabled:!t,onClick:()=>{t&&(g.o.dismiss(t),s(null))},children:"Dismiss"})]})}function ToastBaseToastRegionUsageDemo(){let e=(0,o.useRef)(0),[t,s]=(0,o.useState)([]);return(0,r.jsxs)("div",{style:{padding:"40px"},children:[(0,r.jsx)(BaseToastRegion,{items:t,position:"bottom-right",style:{position:"fixed",bottom:24,right:24,width:300},children:(e,t)=>(0,r.jsx)(p.L,{id:e.id,priority:e.priority,onDismiss:e=>s(t=>t.filter(t=>t.id!==e)),style:{background:"#1c1c1e",color:"#fff",borderRadius:"8px",padding:"12px 16px",marginBottom:"8px",display:"block"},children:(0,r.jsxs)("span",{children:["#",t+1," — ",e.title]})},e.id)}),(0,r.jsx)("button",{type:"button",style:y,onClick:()=>{let t=`demo-${e.current}`;e.current+=1,s(e=>[{id:t,priority:"status",announcement:"Custom toast",title:"Custom unstyled toast"},...e])},children:"Add custom toast"})]})}let B=["AllVariants","SuccessStatus","ErrorAlert","WithAction","Persistent","StackBehaviour","LongQueue","Positions","ShortDuration","ProgrammaticDismiss","BaseToastRegionUsage","LightMode","DarkMode"];b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'All variants',
  args: {
    defaultDuration: 0
  },
  render: args => <Example title="Workspace updates">\r
      <ToastRegion {...args} />\r
      <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: '0.5rem'
    }}>\r
        <Button color="success" variant="subtle" onPress={() => toast.success('File saved successfully')}>\r
          Success\r
        </Button>\r
        <Button color="error" variant="subtle" onPress={() => toast.error('Upload failed', {
        description: 'Try uploading again.'
      })}>\r
          Error\r
        </Button>\r
        <Button color="warning" variant="subtle" onPress={() => toast.warning('Storage almost full', {
        description: '92% used.'
      })}>\r
          Warning\r
        </Button>\r
        <Button color="info" variant="subtle" onPress={() => toast.info('New version available')}>\r
          Information\r
        </Button>\r
        <Button color="tertiary" variant="subtle" onPress={() => toast.message('3 items moved to trash')}>\r
          Default\r
        </Button>\r
        <Button color="tertiary" variant="ghost" onPress={() => toast.dismissAll()}>\r
          Dismiss all\r
        </Button>\r
      </div>\r
    </Example>
}`,...b.parameters?.docs?.source},description:{story:"All four semantic variants. Each button fires the corresponding `toast.*()` call.\r\nHover or focus within the stack to expand it.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Success (polite / status)',
  render: (args: ToastRegionProps) => {
    function Demo() {
      return <div style={{
        padding: '40px'
      }}>\r
          <ToastRegion {...args} />\r
          <button style={btnStyle} type="button" onClick={() => toast.success('Profile updated', {
          description: 'Your changes have been saved.'
        })}>\r
            Show success toast\r
          </button>\r
        </div>;
    }
    return <Demo />;
  }
}`,...x.parameters?.docs?.source},description:{story:'`toast.success` uses `role="status"` to request polite delivery at a convenient pause.',...x.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Error (assertive / alert)',
  render: (args: ToastRegionProps) => {
    function Demo() {
      return <div style={{
        padding: '40px'
      }}>\r
          <ToastRegion {...args} />\r
          <button style={btnStyle} type="button" onClick={() => toast.error('Payment declined', {
          description: 'Check your card details and try again.'
        })}>\r
            Show error toast\r
          </button>\r
        </div>;
    }
    return <Demo />;
  }
}`,...f.parameters?.docs?.source},description:{story:'`toast.error` uses `role="alert"` to request higher priority for urgent messages.',...f.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'With action button',
  render: (args: ToastRegionProps) => {
    function Demo() {
      return <div style={{
        padding: '40px',
        display: 'flex',
        gap: '8px',
        flexWrap: 'wrap'
      }}>\r
          <ToastRegion {...args} />\r
          <button style={btnStyle} type="button" onClick={() => toast.message('Email archived', {
          action: {
            label: 'Undo',
            onClick: () => toast.success('Undo successful')
          }
        })}>\r
            Archive with undo\r
          </button>\r
          <button style={btnStyle} type="button" onClick={() => toast.error('Failed to send', {
          description: 'Check your connection.',
          action: {
            label: 'Retry',
            onClick: () => toast.success('Sent!')
          }
        })}>\r
            Error with retry\r
          </button>\r
        </div>;
    }
    return <Demo />;
  }
}`,...v.parameters?.docs?.source},description:{story:'Toasts with an action button — e.g. "Undo" after a destructive action.',...v.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Persistent (no auto-dismiss)',
  render: (args: ToastRegionProps) => {
    function Demo() {
      return <div style={{
        padding: '40px'
      }}>\r
          <ToastRegion {...args} />\r
          <button style={btnStyle} type="button" onClick={() => toast.warning('Offline mode active', {
          description: 'Changes will sync when you reconnect.',
          duration: 0
        })}>\r
            Show persistent toast\r
          </button>\r
        </div>;
    }
    return <Demo />;
  }
}`,...k.parameters?.docs?.source},description:{story:"Persistent toast (`duration: 0`) — must be dismissed manually.",...k.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Stack — collapse / expand',
  render: (args: ToastRegionProps) => {
    function Demo() {
      return <div style={{
        padding: '40px',
        display: 'flex',
        gap: '8px',
        flexWrap: 'wrap'
      }}>\r
          <ToastRegion {...args} />\r
          <button style={btnStyle} type="button" onClick={() => {
          toast.success('File uploaded');
          toast.info('Processing started');
          toast.warning('Queue almost full');
        }}>\r
            Stack 3 toasts\r
          </button>\r
          <button style={btnStyle} type="button" onClick={() => toast.dismissAll()}>\r
            Dismiss all\r
          </button>\r
        </div>;
    }
    return <Demo />;
  }
}`,...S.parameters?.docs?.source},description:{story:`Stack multiple toasts to demonstrate the Sonner-like collapse/expand behaviour.\r
Hover or tab into the region to expand.`,...S.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Long queue with scrolling',
  render: args => <LongToastQueueDemo {...args} />
}`,...j.parameters?.docs?.source},description:{story:"A persistent queue that exceeds the viewport; hover or Tab into it, then scroll or use Tab/Shift+Tab.",...j.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'All positions',
  argTypes: {
    position: {
      control: false
    }
  },
  render: args => <ToastPositionsDemo {...args} />
}`,...D.parameters?.docs?.source},description:{story:`Demonstrates all six position variants using one region. Choosing a\r
position moves the existing stack and adds one notification there.`,...D.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Short duration (1.5 s)',
  render: (args: ToastRegionProps) => {
    function Demo() {
      return <div style={{
        padding: '40px'
      }}>\r
          <ToastRegion {...args} />\r
          <button style={btnStyle} type="button" onClick={() => toast.success('Done!', {
          duration: 1500
        })}>\r
            Quick toast (1.5 s)\r
          </button>\r
        </div>;
    }
    return <Demo />;
  }
}`,...T.parameters?.docs?.source},description:{story:"Quick duration — shows very briefly to demonstrate timing.",...T.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Programmatic dismiss',
  render: args => <ToastProgrammaticDismissDemo {...args} />
}`,...w.parameters?.docs?.source},description:{story:"Programmatic dismiss — fire a toast and dismiss it with its returned ID.",...w.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'BaseToastRegion (unstyled)',
  render: () => <ToastBaseToastRegionUsageDemo />
}`,...P.parameters?.docs?.source},description:{story:"Supply `BaseToastRegion` with the newest toast first. Prepend each item\r\nso the first pending toast of each priority supplies the live update.",...P.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: AllVariants.render,
  globals: {
    theme: 'light'
  },
  decorators: [(Story: StoryFn) => <div data-theme="light" style={{
    padding: '1.5rem',
    background: 'var(--ui-color-background)',
    borderRadius: '0.5rem'
  }}>\r
        <Story />\r
      </div>]
}`,...C.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: AllVariants.render,
  globals: {
    theme: 'dark'
  },
  decorators: [(Story: StoryFn) => <div data-theme="dark" style={{
    padding: '1.5rem',
    background: 'var(--ui-color-background)',
    borderRadius: '0.5rem'
  }}>\r
        <Story />\r
      </div>]
}`,...R.parameters?.docs?.source}}}}}]);