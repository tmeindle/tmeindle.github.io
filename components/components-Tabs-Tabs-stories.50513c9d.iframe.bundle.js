"use strict";(globalThis.rspackChunkui_components||=[]).push([["jh"],{"./src/components/Tabs/Tabs.stories.tsx"(e,t,a){a.r(t),a.d(t,{DarkMode:()=>q,Default:()=>j,LightAndDark:()=>M,LightMode:()=>F,ManualActivation:()=>V,Pill:()=>R,Showcase:()=>k,Sizes:()=>E,Underline:()=>L,Variants:()=>z,Vertical:()=>D,__namedExportsOrder:()=>I,default:()=>A});var r=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=a("../ui-base/src/utilities/encodeIdPart.ts");function encodeTabIdSegment(e){let t=n.h(e);return`${t.length}-${t}`}function getBaseTabId(e,t){return`tab-${encodeTabIdSegment(e)}-${encodeTabIdSegment(t)}`}var i=a("../ui-theme/dist/variables-js/colors.js"),o=a("./.storybook/Examples.tsx"),l=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),d=a("../ui-base/src/hooks/useCommittedRef.ts"),u=a("../ui-base/src/utilities/resolveKeyboardCommand.ts"),c=a("../ui-base/src/utilities/composedTree.ts"),m=a("../ui-base/src/hooks/useControlledValue/useControlledValue.ts"),b=a("../ui-base/src/hooks/useRovingFocusRecovery.ts"),f=a("../ui-base/src/utilities/forwardRef/index.ts"),v=a("../ui-base/src/utilities/composeRefs/index.ts"),p=a("../ui-base/src/utilities/focusability.ts"),h=a("../ui-base/src/utilities/getComposedStyleContext.ts"),g=a("../ui-base/src/utilities/observeAvailabilityPreferences.ts"),y=a("../ui-base/src/utilities/observeDomOwnership.ts"),T=a("../ui-base/src/utilities/orderedDestination.ts");let w=f.R(function BaseTabsRender({ref:e,items:t,value:a,defaultValue:n,onChange:i,disabled:o=!1,orientation:f="horizontal",activation:w="auto",className:S,tabClassName:x,id:A,"aria-label":C,"aria-labelledby":k}){let j=(0,s.useId)(),L=A??j,R=(0,s.useRef)(null),E=v.s(R,e),z=t.find(e=>!e.disabled)?.value,{value:D,onChange:V}=m.j({value:a,defaultValue:n??z,onChange:i,isDisabled:o}),M=t.some(e=>e.value===D&&!e.disabled)?D:z,{elements:F,register:q}=b.k(()=>getAvailableEntry(p.K)?.value??null),I=d.R({items:t,disabled:o,activation:w});function getAvailableEntry(e){let a=R.current;if(o||!a)return;let r=t.flatMap(t=>{let r=F.current.get(t.value);return!t.disabled&&r?.isConnected&&c.L(a,"contains",[r])&&e(r)?[{value:t.value,element:r}]:[]});return r.find(e=>e.value===M)??r[0]}(0,s.useLayoutEffect)(function observeAvailablePageEntry(){let e,a,r,s=R.current;if(!s)return;let n=!1,i=0,o=0,l=["transitionstart","transitionend","transitioncancel"],d=new Set,u=new Set,m={subtree:!0,attributes:!0,childList:!0,characterData:!0},b={attributes:!0,childList:!0},f=y.g(e=>{e.some(e=>"attributes"!==e.type||"tabindex"!==e.attributeName)&&refresh()});function onTransition(t){"visibility"!==t.propertyName||t.pseudoElement||t.target!==t.currentTarget||(refresh(),"transitionstart"===t.type&&e&&!n&&(o&&e.cancelAnimationFrame(o),o=e.requestAnimationFrame(()=>{o=0,scheduleAvailabilityRefresh()})))}function releaseTransitions(e){for(let t of l)c.L(e,"removeEventListener",[t,onTransition,!0])}function releaseOwnerWindow(){for(let e of(a?.disconnect(),a=void 0,d))releaseTransitions(e);d.clear(),e?.removeEventListener("resize",refresh),i&&e?.cancelAnimationFrame(i),o&&e?.cancelAnimationFrame(o),i=0,o=0,r?.(),r=void 0}function scheduleAvailabilityRefresh(){n||!e||i||(i=e.requestAnimationFrame(()=>{i=0,refresh()}))}function refresh(){if(n)return;let i=c.D(c.S(s));i!==e&&(releaseOwnerWindow(),(e=i)&&(a=new e.ResizeObserver(refresh),e.addEventListener("resize",refresh),r=g.q(e,scheduleAvailabilityRefresh)));let o=t.flatMap(e=>{let t=F.current.get(e.value);return t?[t]:[]}),v=new Set(h.V(s));for(let e of o)for(let t of h.V(e))v.add(t);let T=new Map([[s,m]]);for(let e of(y.I(s,e=>{e!==s&&T.set(e,b)}),v))e!==s&&T.set(e,b);f.update(T,e?.MutationObserver);let w=new Set;for(let e of T.keys())(11===c.c(e)||"slot"===e.localName)&&w.add(e);for(let e of u)w.has(e)||(c.L(e,"removeEventListener",["slotchange",refresh]),u.delete(e));for(let e of w)u.has(e)||(c.L(e,"addEventListener",["slotchange",refresh]),u.add(e));if(!e)return;for(let e of d)v.has(e)||(a?.unobserve(e),releaseTransitions(e),d.delete(e));for(let e of v)if(!d.has(e)){for(let t of(a?.observe(e),l))c.L(e,"addEventListener",[t,onTransition,!0]);d.add(e)}let S=getAvailableEntry(p.Z);for(let e of o){let t=e===S?.element?0:-1;e.tabIndex!==t&&(e.tabIndex=t)}}return refresh(),function disconnectAvailablePageEntry(){for(let e of(n=!0,f.disconnect(),u))c.L(e,"removeEventListener",["slotchange",refresh]);releaseOwnerWindow()}});let O=(0,s.useCallback)(()=>t.reduce((e,t,a)=>{let r=F.current.get(t.value);return!t.disabled&&!o&&r?.isConnected&&p.K(r)&&e.push(a),e},[]),[t,o,F]),P=(0,s.useCallback)(e=>{let a=t[e],r=a&&F.current.get(a.value);if(!a||!r?.isConnected||!p.K(r))return!1;let s=I.current,n=c._(r),i=c.n(n),o=!1;function recordFocusAcquisition(){o=!0}c.L(r,"addEventListener",["focus",recordFocusAcquisition,!0]);try{r.focus()}finally{c.L(r,"removeEventListener",["focus",recordFocusAcquisition,!0])}let{current:l}=I,d=c.n(n);if(!c.L(c.S(r),"hasFocus"))return!0;if(d!==r)return o||l!==s||d!==i;let u=l.items.find(e=>e.value===a.value);return"auto"===l.activation&&!l.disabled&&u&&!u.disabled&&F.current.get(a.value)===r&&r.isConnected&&p.K(r)&&V(a.value),!0},[t,F,I,V]),B=(0,s.useCallback)((e,t)=>{if(!e.nativeEvent.composedPath().includes(e.currentTarget))return;let a=u.L(e,u._);if("command"!==a.kind)return;let r=O();if(0===r.length)return;let s=r.indexOf(t),n=R.current;if(!n)return;let i="horizontal"===f&&c.D(c.S(n))?.getComputedStyle(n).direction==="rtl",o=T.b(a.command,f,i);if(!o)return;e.preventDefault();let l=T.Q(r.length,s,o,!0),d="previous"===o||"last"===o?"previous":"next";for(let e=0;e<r.length;e+=1){let e=r[l];if(void 0!==e&&P(e))return;l=T.Q(r.length,l,d,!0)}},[f,O,P]);return(0,r.jsx)("div",{ref:E,role:"tablist",id:L,"aria-label":C,"aria-labelledby":k,"aria-orientation":f,className:l.A("tablist-XqlVbXR7zU",S),children:t.map((e,t)=>{let a=e.value===M,s=o||(e.disabled??!1),n=getBaseTabId(L,e.value);return(0,r.jsx)("button",{ref:t=>{q(e.value,t)},id:n,role:"tab",type:"button","aria-selected":a,"aria-controls":e.panelId,disabled:s,"aria-disabled":s||void 0,tabIndex:a&&!s?0:-1,className:l.A("tab-TbypfbBqZA",x),"data-selected":a||void 0,"data-disabled":s||void 0,onClick:t=>{s||t.defaultPrevented||t.nativeEvent.defaultPrevented||t.nativeEvent.composedPath().includes(t.currentTarget)&&V(e.value)},onKeyDown:e=>{B(e,t)},children:e.label()},e.value)})})});w.__docgenInfo={description:`Unstyled accessible tab list primitive.

Implements all keyboard interaction and ARIA semantics for the tabs pattern —
excluding tabpanels, which are intentionally left to the consumer. Panels can
be connected to their tabs via the generated tab element ids
(\`getBaseTabId(id, value)\`) using \`aria-labelledby\`, and vice-versa via each
item's optional \`panelId\` field which sets \`aria-controls\`.

Keyboard interaction (per https://www.w3.org/WAI/ARIA/apg/patterns/tabs/):
- Left / Right: navigate in the rendered horizontal direction, wrapping.
- Up / Down in vertical orientation: navigate previous / next tabs, wrapping.
- Home / End: jump to first / last tab.
- Space / Enter: native button activation selects the focused tab. Space
  completes on release and can be canceled by blur, disabling or unmount.
- Tab / Shift+Tab: native sequential traversal from the focused tab. The
  available selected tab has tabindex=0, so manual navigation to another tab
  can visit the selected tab before leaving the list. For example, with Beta
  selected: ArrowLeft focuses Alpha, Tab returns to Beta, then Tab exits.
  An unavailable selected host gives entry to the first available tab without
  changing selection or moving focus; selected entry returns with availability.`,methods:[],displayName:"BaseTabs",props:{items:{required:!0,tsType:{name:"Array",elements:[{name:"BaseTabItem"}],raw:"BaseTabItem[]"},description:"Tab definitions in display order."},value:{required:!1,tsType:{name:"string"},description:"Controlled selected value."},defaultValue:{required:!1,tsType:{name:"string"},description:`Initial selected value (uncontrolled).
Defaults to the first non-disabled tab when omitted.`},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:"Called when the selected tab changes."},disabled:{required:!1,tsType:{name:"boolean"},description:"Disables all tabs.",defaultValue:{value:"false",computed:!1}},orientation:{required:!1,tsType:{name:"union",raw:"'horizontal' | 'vertical'",elements:[{name:"literal",value:"'horizontal'"},{name:"literal",value:"'vertical'"}]},description:"Tablist orientation.\n- `'horizontal'` (default): Left/Right Arrow keys follow the rendered direction.\n- `'vertical'`: Up/Down Arrow keys navigate.\n@default 'horizontal'",defaultValue:{value:"'horizontal'",computed:!1}},activation:{required:!1,tsType:{name:"union",raw:"'auto' | 'manual'",elements:[{name:"literal",value:"'auto'"},{name:"literal",value:"'manual'"}]},description:`Whether tabs activate automatically when they receive arrow-key focus (\`'auto'\`)
or require an explicit Space or Enter press (\`'manual'\`).

Auto-activation is recommended when tab panel content loads instantly.
Manual activation avoids unwanted transitions when panels have latency.
Space selects on native key release; Enter selects through the button's
native click. Blur, disabling and removal can cancel a held Space press.
The available selected tab stays in the page tab sequence; an unavailable
selected host lends entry to the first available tab without selecting it.
In manual mode, native Tab/Shift+Tab can revisit the entry before exiting.

@default 'auto'`,defaultValue:{value:"'auto'",computed:!1}},className:{required:!1,tsType:{name:"string"},description:"CSS class appended to the tablist container."},tabClassName:{required:!1,tsType:{name:"string"},description:"CSS class appended to every tab button."},id:{required:!1,tsType:{name:"string"},description:"HTML `id` for the tablist element.\n\nPass the same id to `getBaseTabId` to derive tab button ids for panel\n`aria-labelledby` associations."},"aria-label":{required:!1,tsType:{name:"string"},description:"Accessible label for the tablist when no visible label is present."},"aria-labelledby":{required:!1,tsType:{name:"string"},description:"References a visible element that labels the tablist."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLDivElement"}],raw:"Ref<HTMLDivElement>"},description:""}}};var S={tablist:"tablist-p54jTi5DUe",tab:"tab-Hl6SDCMEEf",sm:"sm-b9ZLbXqdnM",md:"md-p0mYlPGOeE",lg:"lg-Lks7wSF0Ee",underline:"underline-D5qnNKSFvR",pill:"pill-IVJ71mNOq4"};let x=f.R(function TabsRender({ref:e,variant:t="underline",size:a="md",className:s,tabClassName:n,...i}){let o=l.A(S.tablist,S[t],S[a],s),d=l.A(S.tab,n);return(0,r.jsx)(w,{...i,ref:e,className:o,tabClassName:d})});x.__docgenInfo={description:`Styled tabs component built on top of \`BaseTabs\`.

Provides visual theming (underline and pill variants, three sizes) via CSS
custom properties defined in \`globals.scss\`. All ARIA and keyboard behaviour
is delegated to \`BaseTabs\`.

@example
\`\`\`tsx
const [tab, setTab] = useState('profile');

<Tabs
  items={[
    { value: 'profile', label: () => 'Profile' },
    { value: 'settings', label: () => 'Settings' },
  ]}
  value={tab}
  onChange={setTab}
/>
\`\`\``,methods:[],displayName:"Tabs",props:{variant:{defaultValue:{value:"'underline'",computed:!1},required:!1},size:{defaultValue:{value:"'md'",computed:!1},required:!1}}};var A={title:"Components/Tabs",component:x,tags:["autodocs"],parameters:{docs:{description:{component:"Styled tab list built on `BaseTabs`. Two visual variants (`underline`, `pill`) and three sizes (`sm`, `md`, `lg`). Renders only the tab controls — consumers manage the active panel separately using the `onChange` callback."}}},argTypes:{variant:{control:"radio",options:["underline","pill"],description:"Visual style of the tab list.",table:{defaultValue:{summary:"underline"}}},size:{control:"radio",options:["sm","md","lg"],description:"Controls font size and padding.",table:{defaultValue:{summary:"md"}}},orientation:{control:"radio",options:["horizontal","vertical"],description:"Tablist orientation.",table:{defaultValue:{summary:"horizontal"}}},activation:{control:"radio",options:["auto","manual"],description:"Auto or manual tab activation on keyboard navigation.",table:{defaultValue:{summary:"auto"}}},disabled:{control:"boolean",table:{defaultValue:{summary:"false"}}}},args:{items:[{value:"account",label:()=>"Account"},{value:"profile",label:()=>"Profile"},{value:"notifications",label:()=>"Notifications"},{value:"billing",label:()=>"Billing",disabled:!0}],"aria-label":"Settings",variant:"underline",size:"md",orientation:"horizontal",activation:"auto",disabled:!1}};function ControlledTabs(e){let{value:t,defaultValue:a,items:n}=e,[o,l]=(0,s.useState)(t??a??n[0]?.value);return(0,r.jsxs)("div",{style:{fontFamily:"sans-serif"},children:[(0,r.jsx)(x,{...e,value:o,onChange:l}),(0,r.jsxs)("p",{style:{marginTop:16,fontSize:14,color:i.UQ},children:["Selected: ",(0,r.jsx)("strong",{children:o})]})]})}let C=[{value:"summary",label:"Summary",content:"Two items are ready to ship."},{value:"history",label:"History",content:"The order was paid on Monday."}];function OrderTabsPreview({variant:e,size:t}){let a=(0,s.useId)(),[n,i]=(0,s.useState)(C[0].value),o=C.map(e=>({value:e.value,label:()=>e.label,panelId:`${a}-${e.value}`}));return(0,r.jsxs)("div",{style:{minWidth:"10rem"},children:[(0,r.jsx)(x,{id:a,size:t,variant:e,items:o,value:n,onChange:i,"aria-label":"Order details"}),C.map(e=>(0,r.jsx)("div",{id:`${a}-${e.value}`,role:"tabpanel",tabIndex:0,hidden:e.value!==n,"aria-labelledby":getBaseTabId(a,e.value),style:{paddingBlock:"0.5rem"},children:e.content},e.value))]})}let k={name:"Variants and sizes with panels",parameters:{controls:{disable:!0}},render:()=>(0,r.jsx)(o.U,{label:"Order detail tabs",rowHeading:"Variant",rows:["underline","pill"],columns:o.L,cell:(e,t)=>(0,r.jsx)(OrderTabsPreview,{variant:e,size:t})})},j={render:e=>(0,r.jsx)(ControlledTabs,{...e})},L={args:{variant:"underline"},render:e=>(0,r.jsx)(ControlledTabs,{...e})},R={args:{variant:"pill"},render:e=>(0,r.jsx)(ControlledTabs,{...e})};function AllSizes(e){let{items:t}=e,[a,n]=(0,s.useState)(t[0]?.value);return(0,r.jsx)("div",{style:{fontFamily:"sans-serif",display:"flex",flexDirection:"column",gap:24},children:["sm","md","lg"].map(t=>(0,r.jsxs)("div",{children:[(0,r.jsx)("p",{style:{fontSize:12,color:i.UQ,marginBottom:8},children:t}),(0,r.jsx)(x,{...e,size:t,value:a,onChange:n})]},t))})}let E={name:"All Sizes",render:e=>(0,r.jsx)(AllSizes,{...e}),parameters:{docs:{description:{story:"All three sizes side-by-side for comparison."}}}};function BothVariants(e){let{items:t}=e,[a,n]=(0,s.useState)(t[0]?.value);return(0,r.jsx)("div",{style:{fontFamily:"sans-serif",display:"flex",flexDirection:"column",gap:32},children:["underline","pill"].map(t=>(0,r.jsxs)("div",{children:[(0,r.jsx)("p",{style:{fontSize:12,color:i.UQ,marginBottom:8},children:t}),(0,r.jsx)(x,{...e,variant:t,value:a,onChange:n})]},t))})}let z={name:"All Variants",render:e=>(0,r.jsx)(BothVariants,{...e})},D={args:{orientation:"vertical","aria-label":"Settings (vertical)"},render:e=>(0,r.jsx)(ControlledTabs,{...e})},V={args:{activation:"manual",defaultValue:"profile"},render:e=>(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("button",{type:"button",children:"Before tabs"}),(0,r.jsx)(ControlledTabs,{...e}),(0,r.jsx)("button",{type:"button",children:"After tabs"})]}),parameters:{docs:{description:{story:"Arrow keys move focus without selecting. Space selects on release; Enter uses native button activation. Moving focus away or disabling the tab before Space release cancels that press. Only the selected tab is in the page tab sequence. With Profile selected, Tab from Before tabs enters Profile; ArrowLeft focuses Account; Tab returns to Profile, then Tab reaches After tabs. Shift+Tab follows the same native sequence in reverse."}}}};function ThemedTabs(e){let{items:t}=e,[a,n]=(0,s.useState)(t[0]?.value);return(0,r.jsxs)("div",{style:{display:"flex",gap:48,fontFamily:"sans-serif"},children:[(0,r.jsxs)("div",{"data-theme":"light",style:{padding:24,background:"var(--ui-color-surface)"},children:[(0,r.jsx)("p",{style:{fontSize:12,color:i.UQ,marginBottom:12},children:"Light"}),(0,r.jsx)(x,{...e,value:a,onChange:n})]}),(0,r.jsxs)("div",{"data-theme":"dark",style:{padding:24,background:"var(--ui-color-surface)"},children:[(0,r.jsx)("p",{style:{fontSize:12,color:i.UQ,marginBottom:12},children:"Dark"}),(0,r.jsx)(x,{...e,value:a,onChange:n})]})]})}let M={name:"Light & Dark",decorators:[e=>(0,r.jsx)("div",{style:{padding:16},children:(0,r.jsx)(e,{})})],render:e=>(0,r.jsx)(ThemedTabs,{...e})},F={globals:{theme:"light"},decorators:[e=>(0,r.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,r.jsx)(e,{})})]},q={globals:{theme:"dark"},decorators:[e=>(0,r.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,r.jsx)(e,{})})]},I=["Showcase","Default","Underline","Pill","Sizes","Variants","Vertical","ManualActivation","LightAndDark","LightMode","DarkMode"];k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Variants and sizes with panels',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleMatrix label="Order detail tabs" rowHeading="Variant" rows={['underline', 'pill'] as const} columns={sizes} cell={(variant, size) => <OrderTabsPreview variant={variant} size={size} />} />
}`,...k.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: args => <ControlledTabs {...args} />
}`,...j.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'underline'
  },
  render: args => <ControlledTabs {...args} />
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'pill'
  },
  render: args => <ControlledTabs {...args} />
}`,...R.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'All Sizes',
  render: args => <AllSizes {...args} />,
  parameters: {
    docs: {
      description: {
        story: 'All three sizes side-by-side for comparison.'
      }
    }
  }
}`,...E.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'All Variants',
  render: args => <BothVariants {...args} />
}`,...z.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'vertical',
    'aria-label': 'Settings (vertical)'
  },
  render: args => <ControlledTabs {...args} />
}`,...D.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    activation: 'manual',
    defaultValue: 'profile'
  },
  render: args => <>\r
      <button type="button">Before tabs</button>\r
      <ControlledTabs {...args} />\r
      <button type="button">After tabs</button>\r
    </>,
  parameters: {
    docs: {
      description: {
        story: 'Arrow keys move focus without selecting. Space selects on release; Enter uses native button activation. Moving focus away or disabling the tab before Space release cancels that press. Only the selected tab is in the page tab sequence. With Profile selected, Tab from Before tabs enters Profile; ArrowLeft focuses Account; Tab returns to Profile, then Tab reaches After tabs. Shift+Tab follows the same native sequence in reverse.'
      }
    }
  }
}`,...V.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Light & Dark',
  decorators: [(Story: StoryFn) => <div style={{
    padding: 16
  }}>\r
        <Story />\r
      </div>],
  render: args => <ThemedTabs {...args} />
}`,...M.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
}`,...F.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}}},"../ui-base/src/hooks/useControlledValue/useControlledValue.ts"(e,t,a){var r=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=a("../ui-base/src/hooks/useCommittedRef.ts");function useControlledValue(e){let{value:t,defaultValue:a}=e,n=(0,r.useRef)(void 0!==t);(0,r.useLayoutEffect)(function warnOnControlledToUncontrolledTransition(){n.current=void 0!==t});let i=s.R(e),[o,l]=(0,r.useState)(()=>a),d=(0,r.useRef)(a);return{value:void 0!==t?t:o,onChange:(0,r.useCallback)(e=>{let t="function"==typeof e?e(void 0!==i.current.value?i.current.value:d.current):e;void 0===i.current.value&&(d.current=t,l(()=>t)),i.current.isDisabled||i.current.onChange?.(t)},[i]),reset:(0,r.useCallback)(e=>{let t=i.current;if(void 0!==t.value)return t.value;let a=e?e(d.current,t.defaultValue):t.defaultValue;return d.current=a,l(()=>a),a},[i])}}a.d(t,{},{j:useControlledValue})},"../ui-base/src/hooks/useRovingFocusRecovery.ts"(e,t,a){var r=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=a("../ui-base/src/utilities/composedTree.ts"),n=a("../ui-base/src/hooks/useCommittedRef.ts");function focusNativeElement(e){s.L(e,"focus")}function getFocusRoot(e){let t=s._(e);return 9===s.c(t)||11===s.c(t)&&null!==s.M(t)?t:s.S(e)}function getKnownShadowRoots(e){let t=new Map,a=e;for(;11===s.c(a);){let e=a;t.set(s.M(e),e),a=getFocusRoot(s.M(e))}return t}function getDeepActiveElement(e,t){let a=getKnownShadowRoots(t),r=s.n(e);for(;r;){let e=a.get(r)??s.i(r),t=e?s.n(e):null;if(!t)break;r=t}return{active:r,isRetargetedHost:null!==r&&a.has(r)}}function hasConnectedOutsideDestination(e,t){let{active:a,isRetargetedHost:r}=getDeepActiveElement(e,t);return null!==a&&a!==s.T(e,"body")&&!!s.T(a,"isConnected")&&!r}function useRovingFocusRecovery(e,t){let a=n.R(t?.focusElement??focusNativeElement),i=(0,r.useRef)(new Map),o=(0,r.useRef)(null),l=(0,r.useCallback)((e,t)=>{let a=i.current.get(e);if(!t&&a){let e=getFocusRoot(a),t=s.n(e),r=s.S(a);if(r&&s.L(r,"hasFocus")&&t&&s.L(a,"contains",[t])){o.current?.stopObservingFocus();let t=s.n(r),n=[r,...getKnownShadowRoots(e).values()],i={root:e,ownerDocument:r,focusMoved:!1,stopObservingFocus:()=>n.forEach(e=>s.L(e,"removeEventListener",["focusin",recordFocusHandoff,!0]))};function recordFocusHandoff(n){let{active:o}=getDeepActiveElement(r,e);o&&o!==t&&o!==s.T(r,"body")&&o!==s.T(r,"documentElement")&&s.T(o,"isConnected")&&!s.L(a,"contains",[o])&&n.composedPath().includes(o)&&(i.focusMoved=!0)}o.current=i,n.forEach(e=>s.L(e,"addEventListener",["focusin",recordFocusHandoff,!0]));let releaseAfterCommit=()=>{i.stopObservingFocus(),o.current===i&&(o.current=null)},l=s.D(r);l?l.queueMicrotask(releaseAfterCommit):queueMicrotask(releaseAfterCommit)}}t?i.current.set(e,t):i.current.delete(e)},[]);return(0,r.useLayoutEffect)(function restoreRemovedRovingItemFocus(){let t=o.current;if(!t)return;o.current=null,t.stopObservingFocus();let{root:r,ownerDocument:n}=t;if(!s.L(n,"hasFocus")||t.focusMoved)return;let l=s.n(r);if(!(!l||!s.T(l,"isConnected")||r===n&&l===s.T(n,"body"))||hasConnectedOutsideDestination(n,r))return;let d="function"==typeof e?e():e;if("function"==typeof e&&hasConnectedOutsideDestination(n,r))return;let u=null===d?void 0:i.current.get(d);u&&s.T(u,"isConnected")&&s.S(u)===n&&s.L(n,"hasFocus")&&a.current(u)}),{elements:i,register:l}}a.d(t,{},{k:useRovingFocusRecovery})},"../ui-base/src/utilities/encodeIdPart.ts"(e,t,a){function encodeIdPart(e){return e.replace(/[%\s\u0000\ud800-\udfff-]/g,e=>`%${e.charCodeAt(0).toString(16).padStart(4,"0")}`)}a.d(t,{},{h:encodeIdPart})},"../ui-base/src/utilities/observeAvailabilityPreferences.ts"(e,t,a){let r=["(prefers-color-scheme: dark)","(prefers-contrast: less)","(prefers-contrast: more)","(prefers-contrast: custom)","(prefers-reduced-data: reduce)","(prefers-reduced-motion: reduce)","(prefers-reduced-transparency: reduce)","(forced-colors: active)","(inverted-colors: inverted)"];function observeAvailabilityPreferences(e,t){let a=r.map(t=>e.matchMedia(t));for(let e of a)e.addEventListener("change",t);return()=>{for(let e of a)e.removeEventListener("change",t)}}a.d(t,{},{q:observeAvailabilityPreferences})},"../ui-base/src/utilities/observeDomOwnership.ts"(e,t,a){var r=a("../ui-base/src/utilities/composedTree.ts");function walkPhysicalAncestry(e,t){let a=e;for(;a;){let e=r.m(a);t(a,e),a=e??r.M(a)}}function createDomOwnershipObserver(e){let t,a,r=new Map;return{update:function update(s,n=MutationObserver){if(a===n&&r.size===s.size){let e=r.entries();if(Array.from(s).every(([t,a])=>{let r=e.next().value;return r?.[0]===t&&r[1]===a}))return!1}t?.disconnect();let i=a===n&&t?t:new n(e);for(let[e,o]of(a=n,r=s,t=i,r))i.observe(e,o);return!0},disconnect:function disconnect(){t?.disconnect(),t=void 0,a=void 0,r=new Map}}}a.d(t,{},{I:walkPhysicalAncestry,g:createDomOwnershipObserver})},"../ui-base/src/utilities/orderedDestination.ts"(e,t,a){function resolveOrderedMovement(e,t,a=!1){if("Home"===e)return"first";if("End"===e)return"last";if("vertical"===t){if("ArrowUp"===e)return"previous";if("ArrowDown"===e)return"next"}else{if("ArrowLeft"===e)return a?"next":"previous";if("ArrowRight"===e)return a?"previous":"next"}}function resolveOrderedDestination(e,t,a,r){if(0===e)return -1;if("first"===a)return 0;if("last"===a)return e-1;if(t<0||t>=e)return"next"===a?0:e-1;let s=t+("next"===a?1:-1);return r?(s+e)%e:Math.min(Math.max(s,0),e-1)}a.d(t,{},{Q:resolveOrderedDestination,b:resolveOrderedMovement})}}]);