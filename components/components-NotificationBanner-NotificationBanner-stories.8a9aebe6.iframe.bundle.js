"use strict";(globalThis.rspackChunkui_components||=[]).push([["y7"],{"./src/components/NotificationBanner/NotificationBanner.stories.tsx"(e,n,r){r.r(n);var t=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),i=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=r("./.storybook/Examples.tsx"),s=r("./src/components/Button/Button.tsx"),a=r("../ui-base/src/base/BaseBannerNotification/BaseBannerNotificationRegion.tsx"),c=r("./src/components/NotificationBanner/NotificationBannerRegion.tsx"),l=r("./src/components/NotificationBanner/notificationBannerStore.ts");n.default={title:"Components/NotificationBanner",component:c.A,tags:["autodocs"],parameters:{docs:{story:{inline:!1,height:"400px"},description:{component:'**Full-width site notification banners.**\n\nPlace `<NotificationBannerRegion />` once near your app root. Use `notificationBanner.*()` anywhere to queue banners.\n\nBanners display **one at a time** at the top of the viewport. When the active banner is dismissed,\nthe next queued banner becomes visible automatically.\n\n`notificationBanner.success` / `notificationBanner.info` / `notificationBanner.message` → `role="status"` (polite).\n\n`notificationBanner.error` / `notificationBanner.warning` → `role="alert"` (assertive).\n\nBoth live regions stay mounted. Only the visible banner is eligible, so even an urgent message waits behind a persistent banner. The region clears the selected channel and schedules a text update after 50 ms if the banner is still first. Screen readers and user settings determine speech and interruption.\n\nExamples are isolated from each other. Open a story in Canvas to use its controls.'}},layout:"fullscreen"}};let d={padding:"80px 40px 40px",display:"flex",flexWrap:"wrap",gap:"8px"},u={padding:"6px 14px",borderRadius:"6px",cursor:"pointer",fontSize:"13px"},p={name:"All variants",render:e=>(0,t.jsxs)(o.R,{title:"Account notifications",children:[(0,t.jsx)(c.A,{...e}),(0,t.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.5rem"},children:[(0,t.jsx)(s.$,{color:"success",variant:"subtle",onPress:()=>l.i.success("Your account has been upgraded."),children:"Success"}),(0,t.jsx)(s.$,{color:"error",variant:"subtle",onPress:()=>l.i.error("Service disruption detected.",{description:"Some features may be unavailable."}),children:"Error"}),(0,t.jsx)(s.$,{color:"warning",variant:"subtle",onPress:()=>l.i.warning("Maintenance window starting soon.",{description:"The workspace will be read-only for 30 minutes."}),children:"Warning"}),(0,t.jsx)(s.$,{color:"info",variant:"subtle",onPress:()=>l.i.info("Version 2.4 is available."),children:"Information"}),(0,t.jsx)(s.$,{color:"tertiary",variant:"subtle",onPress:()=>l.i.message("Welcome back!"),children:"Default"}),(0,t.jsx)(s.$,{color:"tertiary",variant:"ghost",onPress:()=>l.i.dismissAll(),children:"Dismiss all"})]})]})},m={name:"Alert (assertive)",render:e=>{function Demo(){return(0,t.jsxs)("div",{style:d,children:[(0,t.jsx)(c.A,{...e}),(0,t.jsxs)("p",{style:{fontSize:13,color:"#666",width:"100%",margin:0},children:["Queue a banner that requests ",(0,t.jsx)("code",{children:'aria-live="assertive"'})," delivery."]}),(0,t.jsx)("button",{style:u,type:"button",onClick:()=>l.i.error("Payment processing failed.",{description:"Please check your payment details and try again."}),children:"Show error banner"}),(0,t.jsx)("button",{style:u,type:"button",onClick:()=>l.i.warning("Your session expires in 5 minutes.",{description:"Save your work to avoid losing changes."}),children:"Show warning banner"})]})}return(0,t.jsx)(Demo,{})}},b={name:"Status (polite)",render:e=>{function Demo(){return(0,t.jsxs)("div",{style:d,children:[(0,t.jsx)(c.A,{...e}),(0,t.jsxs)("p",{style:{fontSize:13,color:"#666",width:"100%",margin:0},children:["Queue a banner that requests ",(0,t.jsx)("code",{children:'aria-live="polite"'})," delivery."]}),(0,t.jsx)("button",{style:u,type:"button",onClick:()=>l.i.success("Your profile has been updated."),children:"Show success banner"}),(0,t.jsx)("button",{style:u,type:"button",onClick:()=>l.i.info("New keyboard shortcuts are available.",{description:"Press ? to view them."}),children:"Show info banner"})]})}return(0,t.jsx)(Demo,{})}},h={name:"Queue behaviour",render:e=>{function Demo(){return(0,t.jsxs)("div",{style:d,children:[(0,t.jsx)(c.A,{...e}),(0,t.jsx)("p",{style:{fontSize:13,color:"#666",width:"100%",margin:0},children:"Click the button to queue 3 banners. Dismiss each one to see the next."}),(0,t.jsx)("button",{style:u,type:"button",onClick:()=>{l.i.info("Step 1 of 3: Preparing your export…"),l.i.success("Step 2 of 3: Data processed."),l.i.success("Step 3 of 3: Export ready to download.")},children:"Queue 3 banners"}),(0,t.jsx)("button",{style:{...u,marginLeft:8},type:"button",onClick:()=>l.i.dismissAll(),children:"Clear queue"})]})}return(0,t.jsx)(Demo,{})}},g={name:"Persistent (no auto-dismiss)",render:e=>{function Demo(){return(0,t.jsxs)("div",{style:d,children:[(0,t.jsx)(c.A,{...e}),(0,t.jsxs)("p",{style:{fontSize:13,color:"#666",width:"100%",margin:0},children:["This banner will not dismiss automatically — ",(0,t.jsx)("code",{children:"duration: 0"})," (the default)."]}),(0,t.jsx)("button",{style:u,type:"button",onClick:()=>l.i.error("Critical: Database connection lost.",{description:"Contact your administrator.",duration:0}),children:"Show persistent error"})]})}return(0,t.jsx)(Demo,{})}},f={name:"Auto-dismiss",render:e=>{function Demo(){return(0,t.jsxs)("div",{style:d,children:[(0,t.jsx)(c.A,{...e}),(0,t.jsx)("p",{style:{fontSize:13,color:"#666",width:"100%",margin:0},children:"This banner dismisses automatically after 5 s."}),(0,t.jsx)("button",{style:u,type:"button",onClick:()=>l.i.success("Changes saved!",{duration:5e3}),children:"Show auto-dismissing banner (5 s)"})]})}return(0,t.jsx)(Demo,{})}},y={name:"With action",render:e=>{function Demo(){return(0,t.jsxs)("div",{style:d,children:[(0,t.jsx)(c.A,{...e}),(0,t.jsx)("button",{style:u,type:"button",onClick:()=>l.i.info("Version 3.0 is now available.",{action:{label:"Release notes",onClick:()=>window.open("https://example.com/changelog","_blank")}}),children:"Show banner with action"}),(0,t.jsx)("button",{style:u,type:"button",onClick:()=>{let e=l.i.warning("You are about to delete 12 files.",{action:{label:"Undo",onClick:()=>{l.i.dismiss(e),l.i.success("Deletion cancelled.")}}})},children:"Show warning with undo"})]})}return(0,t.jsx)(Demo,{})}};function ProgrammaticDismissDemo(e){let n=(0,i.useRef)(new Set);return(0,i.useEffect)(function cleanUpPendingUploadTimersOnUnmount(){let e=n.current;return function cancelPendingUploadTimers(){e.forEach(clearTimeout),e.clear()}},[]),(0,t.jsxs)("div",{style:d,children:[(0,t.jsx)(c.A,{...e}),(0,t.jsx)("p",{style:{fontSize:13,color:"#666",width:"100%",margin:0},children:"Each upload queues a persistent, polite progress message. After 3 s it dismisses that banner and queues a success message."}),(0,t.jsx)("button",{style:u,type:"button",onClick:()=>{let e=l.i.info("Uploading… please wait.",{duration:0}),r=setTimeout(()=>{n.current.delete(r),l.i.dismiss(e),l.i.success("Upload complete!")},3e3);n.current.add(r)},children:"Start upload simulation"})]})}let x={name:"Programmatic dismiss",render:e=>(0,t.jsx)(ProgrammaticDismissDemo,{...e})};function BaseBannerNotificationRegionUsageDemo(){let[e,n]=(0,i.useState)([]),r=(0,i.useRef)(0),addItem=e=>{let t=`base-${r.current}`;r.current+=1;let i=`Custom ${e} banner (${t})`;n(n=>[...n,{id:t,priority:e,announcement:`Custom ${e} banner`,label:i}])};return(0,t.jsxs)("div",{style:{padding:"80px 40px 40px",display:"flex",flexWrap:"wrap",gap:"8px"},children:[(0,t.jsx)(a.n,{items:e,style:{position:"fixed",top:0,left:0,right:0,background:"#1e293b",color:"#f1f5f9",padding:"12px 16px",display:"flex",justifyContent:"space-between",alignItems:"center"},children:e=>(0,t.jsxs)("span",{children:[e.label," ",(0,t.jsx)("button",{type:"button","aria-label":"Dismiss banner",onClick:()=>{let r;return r=e.id,n(e=>e.filter(e=>e.id!==r))},style:{marginLeft:8},children:"✕"})]})}),(0,t.jsx)("button",{style:u,type:"button",onClick:()=>addItem("status"),children:"Add polite banner"}),(0,t.jsx)("button",{style:u,type:"button",onClick:()=>addItem("alert"),children:"Add assertive banner"})]})}let v={name:"BaseBannerNotificationRegion (unstyled primitive)",render:()=>(0,t.jsx)(BaseBannerNotificationRegionUsageDemo,{})},w={render:p.render,globals:{theme:"light"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]},S={render:p.render,globals:{theme:"dark"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'All variants',
  render: args => <Example title="Account notifications">\r
      <NotificationBannerRegion {...args} />\r
      <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: '0.5rem'
    }}>\r
        <Button color="success" variant="subtle" onPress={() => notificationBanner.success('Your account has been upgraded.')}>\r
          Success\r
        </Button>\r
        <Button color="error" variant="subtle" onPress={() => notificationBanner.error('Service disruption detected.', {
        description: 'Some features may be unavailable.'
      })}>\r
          Error\r
        </Button>\r
        <Button color="warning" variant="subtle" onPress={() => notificationBanner.warning('Maintenance window starting soon.', {
        description: 'The workspace will be read-only for 30 minutes.'
      })}>\r
          Warning\r
        </Button>\r
        <Button color="info" variant="subtle" onPress={() => notificationBanner.info('Version 2.4 is available.')}>\r
          Information\r
        </Button>\r
        <Button color="tertiary" variant="subtle" onPress={() => notificationBanner.message('Welcome back!')}>\r
          Default\r
        </Button>\r
        <Button color="tertiary" variant="ghost" onPress={() => notificationBanner.dismissAll()}>\r
          Dismiss all\r
        </Button>\r
      </div>\r
    </Example>
}`,...p.parameters?.docs?.source},description:{story:`All four semantic variants plus the neutral default.\r
Each button fires the corresponding \`notificationBanner.*()\` call.\r
The banner appears at the top of the preview and must be dismissed\r
(or will time out if \`duration\` is set) before the next one shows.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Alert (assertive)',
  render: (args: NotificationBannerRegionProps) => {
    function Demo() {
      return <div style={wrapStyle}>\r
          <NotificationBannerRegion {...args} />\r
          <p style={{
          fontSize: 13,
          color: '#666',
          width: '100%',
          margin: 0
        }}>\r
            Queue a banner that requests <code>aria-live=&quot;assertive&quot;</code> delivery.\r
          </p>\r
          <button style={btnStyle} type="button" onClick={() => notificationBanner.error('Payment processing failed.', {
          description: 'Please check your payment details and try again.'
        })}>\r
            Show error banner\r
          </button>\r
          <button style={btnStyle} type="button" onClick={() => notificationBanner.warning('Your session expires in 5 minutes.', {
          description: 'Save your work to avoid losing changes.'
        })}>\r
            Show warning banner\r
          </button>\r
        </div>;
    }
    return <Demo />;
  }
}`,...m.parameters?.docs?.source},description:{story:'Error and warning banners use `role="alert"` — an assertive live region.\r\nThis requests higher priority when the banner reaches the front of the queue.',...m.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Status (polite)',
  render: (args: NotificationBannerRegionProps) => {
    function Demo() {
      return <div style={wrapStyle}>\r
          <NotificationBannerRegion {...args} />\r
          <p style={{
          fontSize: 13,
          color: '#666',
          width: '100%',
          margin: 0
        }}>\r
            Queue a banner that requests <code>aria-live=&quot;polite&quot;</code> delivery.\r
          </p>\r
          <button style={btnStyle} type="button" onClick={() => notificationBanner.success('Your profile has been updated.')}>\r
            Show success banner\r
          </button>\r
          <button style={btnStyle} type="button" onClick={() => notificationBanner.info('New keyboard shortcuts are available.', {
          description: 'Press ? to view them.'
        })}>\r
            Show info banner\r
          </button>\r
        </div>;
    }
    return <Demo />;
  }
}`,...b.parameters?.docs?.source},description:{story:'Success and info banners use `role="status"` — a polite live region.\r\nThis requests delivery at the next convenient pause.',...b.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Queue behaviour',
  render: (args: NotificationBannerRegionProps) => {
    function Demo() {
      const fireQueue = () => {
        notificationBanner.info('Step 1 of 3: Preparing your export…');
        notificationBanner.success('Step 2 of 3: Data processed.');
        notificationBanner.success('Step 3 of 3: Export ready to download.');
      };
      return <div style={wrapStyle}>\r
          <NotificationBannerRegion {...args} />\r
          <p style={{
          fontSize: 13,
          color: '#666',
          width: '100%',
          margin: 0
        }}>\r
            Click the button to queue 3 banners. Dismiss each one to see the next.\r
          </p>\r
          <button style={btnStyle} type="button" onClick={fireQueue}>\r
            Queue 3 banners\r
          </button>\r
          <button style={{
          ...btnStyle,
          marginLeft: 8
        }} type="button" onClick={() => notificationBanner.dismissAll()}>\r
            Clear queue\r
          </button>\r
        </div>;
    }
    return <Demo />;
  }
}`,...h.parameters?.docs?.source},description:{story:`Queue demonstration — fire multiple banners quickly.\r
Each one queues behind the previous. Dismissing the active banner\r
reveals the next one automatically.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Persistent (no auto-dismiss)',
  render: (args: NotificationBannerRegionProps) => {
    function Demo() {
      return <div style={wrapStyle}>\r
          <NotificationBannerRegion {...args} />\r
          <p style={{
          fontSize: 13,
          color: '#666',
          width: '100%',
          margin: 0
        }}>\r
            This banner will not dismiss automatically — <code>duration: 0</code> (the default).\r
          </p>\r
          <button style={btnStyle} type="button" onClick={() => notificationBanner.error('Critical: Database connection lost.', {
          description: 'Contact your administrator.',
          duration: 0
        })}>\r
            Show persistent error\r
          </button>\r
        </div>;
    }
    return <Demo />;
  }
}`,...g.parameters?.docs?.source},description:{story:`A persistent banner (duration=0) requires explicit user dismissal.\r
This is the recommended default for banners because they are prominent\r
and dismissing them carelessly risks missing important information.`,...g.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Auto-dismiss',
  render: (args: NotificationBannerRegionProps) => {
    function Demo() {
      return <div style={wrapStyle}>\r
          <NotificationBannerRegion {...args} />\r
          <p style={{
          fontSize: 13,
          color: '#666',
          width: '100%',
          margin: 0
        }}>\r
            This banner dismisses automatically after 5 s.\r
          </p>\r
          <button style={btnStyle} type="button" onClick={() => notificationBanner.success('Changes saved!', {
          duration: 5000
        })}>\r
            Show auto-dismissing banner (5 s)\r
          </button>\r
        </div>;
    }
    return <Demo />;
  }
}`,...f.parameters?.docs?.source},description:{story:`Auto-dismissing banner with a short duration.\r
Less appropriate for banners (users may miss them) but supported.`,...f.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'With action',
  render: (args: NotificationBannerRegionProps) => {
    function Demo() {
      return <div style={wrapStyle}>\r
          <NotificationBannerRegion {...args} />\r
          <button style={btnStyle} type="button" onClick={() => notificationBanner.info('Version 3.0 is now available.', {
          action: {
            label: 'Release notes',
            onClick: () => window.open('https://example.com/changelog', '_blank')
          }
        })}>\r
            Show banner with action\r
          </button>\r
          <button style={btnStyle} type="button" onClick={() => {
          const id = notificationBanner.warning('You are about to delete 12 files.', {
            action: {
              label: 'Undo',
              onClick: () => {
                notificationBanner.dismiss(id);
                notificationBanner.success('Deletion cancelled.');
              }
            }
          });
        }}>\r
            Show warning with undo\r
          </button>\r
        </div>;
    }
    return <Demo />;
  }
}`,...y.parameters?.docs?.source},description:{story:`Banners can include an action button for quick follow-up tasks\r
such as viewing details, undoing an action, or downloading a file.`,...y.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Programmatic dismiss',
  render: (args: NotificationBannerRegionProps) => <ProgrammaticDismissDemo {...args} />
}`,...x.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'BaseBannerNotificationRegion (unstyled primitive)',
  render: () => <BaseBannerNotificationRegionUsageDemo />
}`,...v.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}},r.d(n,{},{AlertPriority:m,AllVariants:p,AutoDismiss:f,BaseBannerNotificationRegionUsage:v,DarkMode:S,LightMode:w,Persistent:g,ProgrammaticDismiss:x,Queue:h,StatusPriority:b,WithAction:y,__namedExportsOrder:["AllVariants","AlertPriority","StatusPriority","Queue","Persistent","AutoDismiss","WithAction","ProgrammaticDismiss","BaseBannerNotificationRegionUsage","LightMode","DarkMode"]})}}]);