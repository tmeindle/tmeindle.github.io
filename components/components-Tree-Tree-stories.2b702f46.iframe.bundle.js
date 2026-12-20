"use strict";(globalThis.rspackChunkui_components||=[]).push([["wv"],{"./src/components/Tree/Tree.stories.tsx"(e,t,r){r.r(t);var n=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),a=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=r("./.storybook/Examples.tsx"),s=r("../ui-base/src/base/BaseTree/composeStrategies.ts"),l=r("../ui-base/src/base/BaseTree/keyboardStrategy.ts"),i=r("../ui-base/src/base/BaseTree/mouseStrategy.ts"),c=r("../ui-base/src/base/BaseTree/toggleExpansionStrategy.ts"),u=r("../ui-base/src/base/BaseTree/tooltipStrategy.ts"),d=r("./src/components/Tree/Tree.tsx"),m=r("./src/components/Tree/TreeLink.tsx"),p=r("./src/components/Rating/Rating.tsx"),f=r("../ui-base/src/base/BaseTree/treeUtils.ts");let g=[f.o({name:"documents",content:"📁 Documents",items:[f.o({name:"report",content:"📄 Report.docx"}),f.o({name:"budget",content:"📊 Budget.xlsx"}),f.o({name:"presentations",content:"📁 Presentations",items:[f.o({name:"q1-review",content:"📄 Q1 Review.pptx"}),f.o({name:"q2-plan",content:"📄 Q2 Plan.pptx"})]})]}),f.o({name:"images",content:"📁 Images",items:[f.o({name:"photo-1",content:"🖼️ vacation.jpg"}),f.o({name:"photo-2",content:"🖼️ family.png"})]}),f.o({name:"readme",content:"📄 README.md"}),f.o({name:"license",content:"📄 LICENSE"})];function EmbeddedControlExample(){let[e,t]=(0,a.useState)(2),[r,o]=(0,a.useState)(null);return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(d.P,{"aria-label":"Review files",items:[f.o({name:"review",textValue:"Review score",content:(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("span",{children:"Review score"}),(0,n.jsx)(p.G,{"aria-label":"Score",value:e,onChange:t})]})}),f.o({name:"details",content:"Open review details"})],onActivate:o}),(0,n.jsxs)("p",{role:"status",children:["Last row action: ",r??"None"]})]})}t.default={title:"Components/Tree",component:d.P,tags:["autodocs"],argTypes:{rovingFocus:{control:"boolean",table:{defaultValue:{summary:"true"}}}}};let v={name:"Browsing a file tree",parameters:{controls:{disable:!0}},render:()=>(0,n.jsxs)(o.J,{children:[(0,n.jsx)(o.R,{title:"Open a file",children:(0,n.jsx)(TreeActivationExample,{})}),(0,n.jsx)(o.R,{title:"Actions inside rows",children:(0,n.jsx)(EmbeddedControlExample,{})})]})},h={render:()=>(0,n.jsx)(EmbeddedControlExample,{}),parameters:{docs:{description:{story:"The rating owns pointer and keyboard input. Plain row content retains tree activation and navigation."}}}},b={render:e=>(0,n.jsx)(d.P,{...e,items:g,"aria-label":"File browser"})},y={name:"Default expanded",render:e=>(0,n.jsx)(d.P,{...e,items:g,"aria-label":"File browser",defaultExpandedSections:{documents:!0,images:!0}})},x={name:"Deep nesting",render:()=>{let e=[f.o({name:"level-1",content:"Level 1",items:[f.o({name:"level-2",content:"Level 2",items:[f.o({name:"level-3",content:"Level 3",items:[f.o({name:"level-4",content:"Level 4",items:[f.o({name:"leaf",content:"Deeply nested leaf"})]})]})]})]})];return(0,n.jsx)(d.P,{items:e,"aria-label":"Deep tree",defaultExpandedSections:{"level-1":!0,"level-2":!0,"level-3":!0,"level-4":!0}})}},w={name:"With navigation links",render:()=>{let e=[f.o({name:"getting-started",content:"📖 Getting Started",items:[f.o({name:"installation",content:"Installation",itemComponent:m.d,data:{href:"#installation"}}),f.o({name:"quick-start",content:"Quick Start",itemComponent:m.d,data:{href:"#quick-start"}})]}),f.o({name:"api",content:"📖 API Reference",items:[f.o({name:"components",content:"Components",itemComponent:m.d,data:{href:"#components"}}),f.o({name:"hooks",content:"Hooks",itemComponent:m.d,data:{href:"#hooks"}})]})];return(0,n.jsx)(d.P,{items:e,"aria-label":"Documentation navigation",defaultExpandedSections:{"getting-started":!0}})}};function ControlledTreeExample(){let[e,t]=(0,a.useState)({documents:!0});return(0,n.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:[(0,n.jsxs)("div",{style:{display:"flex",gap:"0.5rem"},children:[(0,n.jsx)("button",{type:"button",onClick:()=>t({documents:!0,images:!0,presentations:!0}),children:"Expand all"}),(0,n.jsx)("button",{type:"button",onClick:()=>t({}),children:"Collapse all"})]}),(0,n.jsx)(d.P,{items:g,"aria-label":"Controlled file browser",expandedSections:e,onToggleCollapse:(e,r)=>{t(t=>({...t,[e]:r}))}})]})}let k={name:"Controlled expansion",render:()=>(0,n.jsx)(ControlledTreeExample,{})},S={name:"Expand on label click",render:()=>{let e=s.i(l.L(),i.r({expandOnLabelClick:!0}),u.v(),c.B());return(0,n.jsx)(d.P,{items:g,"aria-label":"File browser",strategy:e})}};function TreeActivationExample(){let[e,t]=(0,a.useState)(null);return(0,n.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:[(0,n.jsx)(d.P,{items:g,"aria-label":"File browser",defaultExpandedSections:{documents:!0},onActivate:t}),(0,n.jsxs)("p",{children:["Last activated: ",(0,n.jsx)("strong",{children:e??"(none)"})]})]})}let T={name:"With activation callback",render:()=>(0,n.jsx)(TreeActivationExample,{})},C={name:"Flat list (no branches)",render:()=>{let e=[f.o({name:"item-1",content:"Item 1"}),f.o({name:"item-2",content:"Item 2"}),f.o({name:"item-3",content:"Item 3"}),f.o({name:"item-4",content:"Item 4"})];return(0,n.jsx)(d.P,{items:e,"aria-label":"Simple list"})}},LightAndDark=()=>(0,n.jsxs)("div",{style:{display:"flex",gap:"2rem",flexWrap:"wrap"},children:[(0,n.jsxs)("div",{"data-theme":"light",style:{padding:"2rem",background:"#ffffff",color:"#111827",borderRadius:"8px",minWidth:"280px"},children:[(0,n.jsx)("span",{style:{fontWeight:600,marginBottom:"0.5rem",display:"block"},children:"Light"}),(0,n.jsx)(d.P,{items:g,"aria-label":"Light tree",defaultExpandedSections:{documents:!0}})]}),(0,n.jsxs)("div",{"data-theme":"dark",style:{padding:"2rem",background:"#111827",color:"#f9fafb",borderRadius:"8px",minWidth:"280px"},children:[(0,n.jsx)("span",{style:{fontWeight:600,marginBottom:"0.5rem",display:"block"},children:"Dark"}),(0,n.jsx)(d.P,{items:g,"aria-label":"Dark tree",defaultExpandedSections:{documents:!0}})]})]});LightAndDark.storyName="Light & Dark";let E={render:b.render,globals:{theme:"light"},decorators:[e=>(0,n.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,n.jsx)(e,{})})]},L={render:b.render,globals:{theme:"dark"},decorators:[e=>(0,n.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,n.jsx)(e,{})})]};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Browsing a file tree',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleGrid>\r
      <Example title="Open a file">\r
        <TreeActivationExample />\r
      </Example>\r
      <Example title="Actions inside rows">\r
        <EmbeddedControlExample />\r
      </Example>\r
    </ExampleGrid>
}`,...v.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <EmbeddedControlExample />,
  parameters: {
    docs: {
      description: {
        story: 'The rating owns pointer and keyboard input. Plain row content retains tree activation and navigation.'
      }
    }
  }
}`,...h.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: args => <Tree {...args} items={fileTreeItems} aria-label="File browser" />
}`,...b.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Default expanded',
  render: args => <Tree {...args} items={fileTreeItems} aria-label="File browser" defaultExpandedSections={{
    documents: true,
    images: true
  }} />
}`,...y.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Deep nesting',
  render: () => {
    const deepItems: TreeItemConfig[] = [treeItem({
      name: 'level-1',
      content: 'Level 1',
      items: [treeItem({
        name: 'level-2',
        content: 'Level 2',
        items: [treeItem({
          name: 'level-3',
          content: 'Level 3',
          items: [treeItem({
            name: 'level-4',
            content: 'Level 4',
            items: [treeItem({
              name: 'leaf',
              content: 'Deeply nested leaf'
            })]
          })]
        })]
      })]
    })];
    return <Tree items={deepItems} aria-label="Deep tree" defaultExpandedSections={{
      'level-1': true,
      'level-2': true,
      'level-3': true,
      'level-4': true
    }} />;
  }
}`,...x.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'With navigation links',
  render: () => {
    const navItems: TreeItemConfig[] = [treeItem({
      name: 'getting-started',
      content: '📖 Getting Started',
      items: [treeItem({
        name: 'installation',
        content: 'Installation',
        itemComponent: TreeLink,
        data: {
          href: '#installation'
        }
      }), treeItem({
        name: 'quick-start',
        content: 'Quick Start',
        itemComponent: TreeLink,
        data: {
          href: '#quick-start'
        }
      })]
    }), treeItem({
      name: 'api',
      content: '📖 API Reference',
      items: [treeItem({
        name: 'components',
        content: 'Components',
        itemComponent: TreeLink,
        data: {
          href: '#components'
        }
      }), treeItem({
        name: 'hooks',
        content: 'Hooks',
        itemComponent: TreeLink,
        data: {
          href: '#hooks'
        }
      })]
    })];
    return <Tree items={navItems} aria-label="Documentation navigation" defaultExpandedSections={{
      'getting-started': true
    }} />;
  }
}`,...w.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Controlled expansion',
  render: () => <ControlledTreeExample />
}`,...k.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Expand on label click',
  render: () => {
    const strategy = composeStrategies(keyboardStrategy(), mouseStrategy({
      expandOnLabelClick: true
    }), tooltipStrategy(), toggleExpansionStrategy());
    return <Tree items={fileTreeItems} aria-label="File browser" strategy={strategy} />;
  }
}`,...S.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'With activation callback',
  render: () => <TreeActivationExample />
}`,...T.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Flat list (no branches)',
  render: () => {
    const flatItems: TreeItemConfig[] = [treeItem({
      name: 'item-1',
      content: 'Item 1'
    }), treeItem({
      name: 'item-2',
      content: 'Item 2'
    }), treeItem({
      name: 'item-3',
      content: 'Item 3'
    }), treeItem({
      name: 'item-4',
      content: 'Item 4'
    })];
    return <Tree items={flatItems} aria-label="Simple list" />;
  }
}`,...C.parameters?.docs?.source}}},LightAndDark.parameters={...LightAndDark.parameters,docs:{...LightAndDark.parameters?.docs,source:{originalSource:`() => <div style={{
  display: 'flex',
  gap: '2rem',
  flexWrap: 'wrap'
}}>\r
    <div data-theme="light" style={{
    padding: '2rem',
    background: '#ffffff',
    color: '#111827',
    borderRadius: '8px',
    minWidth: '280px'
  }}>\r
      <span style={{
      fontWeight: 600,
      marginBottom: '0.5rem',
      display: 'block'
    }}>Light</span>\r
      <Tree items={fileTreeItems} aria-label="Light tree" defaultExpandedSections={{
      documents: true
    }} />\r
    </div>\r
    <div data-theme="dark" style={{
    padding: '2rem',
    background: '#111827',
    color: '#f9fafb',
    borderRadius: '8px',
    minWidth: '280px'
  }}>\r
      <span style={{
      fontWeight: 600,
      marginBottom: '0.5rem',
      display: 'block'
    }}>Dark</span>\r
      <Tree items={fileTreeItems} aria-label="Dark tree" defaultExpandedSections={{
      documents: true
    }} />\r
    </div>\r
  </div>`,...LightAndDark.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: Default.render,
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
}`,...E.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: Default.render,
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
}`,...L.parameters?.docs?.source}}},r.d(t,{},{Controlled:k,DarkMode:L,DeepNesting:x,Default:b,DefaultExpanded:y,EmbeddedControls:h,ExpandOnLabelClick:S,FlatList:C,LightAndDark:LightAndDark,LightMode:E,Showcase:v,WithActivation:T,WithLinks:w,__namedExportsOrder:["Showcase","EmbeddedControls","Default","DefaultExpanded","DeepNesting","WithLinks","Controlled","ExpandOnLabelClick","WithActivation","FlatList","LightAndDark","LightMode","DarkMode"]})},"../ui-base/src/base/composeStrategyLifecycle.ts"(e,t,r){let n=Symbol("strategy children");function strategyInstances(e){return e.dispose?.[n]??[e]}function composeStrategyLifecycle(e,t){let r=[...new Set(e.flatMap(strategyInstances))];return{...e.some(e=>e.createInstance)?{createInstance:()=>t(...e.map(e=>e.createInstance?.()??e))}:{},dispose:Object.assign(()=>r.forEach(e=>e.dispose?.()),{[n]:r})}}function cancelPendingStrategies(e){e.forEach(e=>e.cancelPending?.())}r.d(t,{},{Y:composeStrategyLifecycle,q:strategyInstances,x:cancelPendingStrategies})},"../ui-base/src/base/useStrategyInstance.ts"(e,t,r){var n=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),a=r("../ui-base/src/base/composeStrategyLifecycle.ts");let[o,s=0]=n.version.split(".").map(Number),l=18===o||19===o&&s<2;function createStrategyOwner(e){let t,r=a.q(e),n=!1,o=!1,s=0;function releaseStrategy(){if(!o)for(let e of(o=!0,r))t?.has(e)||e.dispose?.()}return{instances:r,replaceWith(e){t=new Set(e)},retire(){n=!0,queueMicrotask(releaseStrategy)},connect(){let e=s+=1;return function releaseRetiredStrategy(){n?releaseStrategy():l&&queueMicrotask(()=>{s===e&&(n=!0,releaseStrategy())})}}}}function useStrategyInstance(e,t){let r=(0,n.useMemo)(()=>e?.createInstance?.()??e??t(),[e,t]),a=(0,n.useMemo)(()=>createStrategyOwner(r),[r]),o=(0,n.useRef)(null);return(0,n.useInsertionEffect)(function retainCommittedStrategy(){return o.current?.replaceWith(a.instances),o.current=a,function retireCommittedStrategy(){a.retire()}},[a]),(0,n.useEffect)(function connectStrategyLifetime(){return a.connect()},[a]),r}r.d(t,{},{y:useStrategyInstance})},"../ui-base/src/hooks/useRovingFocusRecovery.ts"(e,t,r){var n=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),a=r("../ui-base/src/utilities/composedTree.ts"),o=r("../ui-base/src/hooks/useCommittedRef.ts");function focusNativeElement(e){a.L(e,"focus")}function getFocusRoot(e){let t=a._(e);return 9===a.c(t)||11===a.c(t)&&null!==a.M(t)?t:a.S(e)}function getKnownShadowRoots(e){let t=new Map,r=e;for(;11===a.c(r);){let e=r;t.set(a.M(e),e),r=getFocusRoot(a.M(e))}return t}function getDeepActiveElement(e,t){let r=getKnownShadowRoots(t),n=a.n(e);for(;n;){let e=r.get(n)??a.i(n),t=e?a.n(e):null;if(!t)break;n=t}return{active:n,isRetargetedHost:null!==n&&r.has(n)}}function hasConnectedOutsideDestination(e,t){let{active:r,isRetargetedHost:n}=getDeepActiveElement(e,t);return null!==r&&r!==a.T(e,"body")&&!!a.T(r,"isConnected")&&!n}function useRovingFocusRecovery(e,t){let r=o.R(t?.focusElement??focusNativeElement),s=(0,n.useRef)(new Map),l=(0,n.useRef)(null),i=(0,n.useCallback)((e,t)=>{let r=s.current.get(e);if(!t&&r){let e=getFocusRoot(r),t=a.n(e),n=a.S(r);if(n&&a.L(n,"hasFocus")&&t&&a.L(r,"contains",[t])){l.current?.stopObservingFocus();let t=a.n(n),o=[n,...getKnownShadowRoots(e).values()],s={root:e,ownerDocument:n,focusMoved:!1,stopObservingFocus:()=>o.forEach(e=>a.L(e,"removeEventListener",["focusin",recordFocusHandoff,!0]))};function recordFocusHandoff(o){let{active:l}=getDeepActiveElement(n,e);l&&l!==t&&l!==a.T(n,"body")&&l!==a.T(n,"documentElement")&&a.T(l,"isConnected")&&!a.L(r,"contains",[l])&&o.composedPath().includes(l)&&(s.focusMoved=!0)}l.current=s,o.forEach(e=>a.L(e,"addEventListener",["focusin",recordFocusHandoff,!0]));let releaseAfterCommit=()=>{s.stopObservingFocus(),l.current===s&&(l.current=null)},i=a.D(n);i?i.queueMicrotask(releaseAfterCommit):queueMicrotask(releaseAfterCommit)}}t?s.current.set(e,t):s.current.delete(e)},[]);return(0,n.useLayoutEffect)(function restoreRemovedRovingItemFocus(){let t=l.current;if(!t)return;l.current=null,t.stopObservingFocus();let{root:n,ownerDocument:o}=t;if(!a.L(o,"hasFocus")||t.focusMoved)return;let i=a.n(n);if(!(!i||!a.T(i,"isConnected")||n===o&&i===a.T(o,"body"))||hasConnectedOutsideDestination(o,n))return;let c="function"==typeof e?e():e;if("function"==typeof e&&hasConnectedOutsideDestination(o,n))return;let u=null===c?void 0:s.current.get(c);u&&a.T(u,"isConnected")&&a.S(u)===o&&a.L(o,"hasFocus")&&r.current(u)}),{elements:s,register:i}}r.d(t,{},{k:useRovingFocusRecovery})},"../ui-base/src/hooks/useVirtualCollection/useFocusedKey.ts"(e,t,r){var n=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),a=r("../ui-base/src/utilities/composedTree.ts");function useFocusedKey(){let[e,t]=(0,n.useState)(null);return{focusedKey:e,focusProps:{onFocusCapture(e){let r=null;for(let t of e.nativeEvent.composedPath()){if(t===e.currentTarget)break;if(1===a.c(t)){let e=a.L(t,"getAttribute",["data-virtual-key"]);null!=e&&(r=e)}}t(r)},onBlurCapture(e){e.currentTarget.contains(e.relatedTarget)||t(null)}}}}r.d(t,{},{M:useFocusedKey})},"../ui-base/src/hooks/useVirtualCollection/useVirtualFocus.ts"(e,t,r){var n=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),a=r("../ui-base/src/utilities/composedTree.ts");function ownsFocus(e,t){let r=a.S(e);if(!r||!a.T(e,"isConnected")||!a.L(r,"hasFocus"))return!1;let n=a.n(a._(e));return n===t||!!(n&&a.L(e,"contains",[n]))}function useVirtualFocus({enabled:e,rootRef:t,resolve:r,focus:o,scrollTo:s}){let[l,i]=(0,n.useState)(null),c=(0,n.useRef)(null),u=(0,n.useRef)({enabled:e,resolve:r,focus:o,scrollTo:s});(0,n.useInsertionEffect)(function publishFocusContract(){u.current={enabled:e,resolve:r,focus:o,scrollTo:s}});let d=(0,n.useCallback)(()=>{c.current=null,i(null)},[]),m=(0,n.useCallback)(()=>{let e=c.current;if(!e)return!1;let{key:r,virtual:n,root:a,origin:o}=e;function resolveCurrent(){return c.current===e&&u.current.enabled===n&&(!n||a&&t.current===a&&ownsFocus(a,o))?u.current.resolve(r):null}e.waiting=!1;let s=resolveCurrent();null!==s&&n&&(u.current.scrollTo(r),s=resolveCurrent());let l=null!==s&&u.current.focus(s);if(c.current!==e)return!1;let m=!1===l?null:resolveCurrent();return null!==m&&null===l&&n?(e.waiting=!0,i(r),!1):(d(),!!l&&null!==m&&(e.after?.(m),!0))},[d,t]),p=(0,n.useCallback)((e,r)=>{let n=t.current,o=u.current.enabled,s=o&&n?a.n(a._(n)):null;return c.current={key:e,after:r,virtual:o,root:n,origin:s,waiting:!1},m()},[m,t]);return(0,n.useLayoutEffect)(function finishCommittedFocusRequest(){c.current?.waiting&&m()}),(0,n.useLayoutEffect)(function releaseFocusTransaction(){return()=>{c.current=null}},[]),{pendingKey:l,request:p,focusProps:{onBlurCapture(e){e.currentTarget.contains(e.relatedTarget)||d()}}}}r.d(t,{},{v:useVirtualFocus})},"../ui-base/src/hooks/useVirtualCollection/virtualViewportStyle.ts"(e,t,r){var n=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let a=/^(?:visible|hidden|clip|scroll|auto|overlay)(?:\s+(?:visible|hidden|clip|scroll|auto|overlay))?$|^(?:inherit|initial|revert|revert-layer|unset)$/i,o=new Set(["all","overflowBlock","overflowInline","overflowY","overflowAnchor"]);function affectedByReset(e){return"all"!==e&&"direction"!==e&&"unicodeBidi"!==e&&!e.startsWith("--")}function composeVariableOverflow(e){let t=e.get("overflow");if(!t)return;let r=e.has("overflowX"),n=e.has("overflowY");if(r&&n)e.delete("overflow");else if(r||n){let n=r?"--ui-viewport-overflow-y":"--ui-viewport-overflow-x";e.set(n,t),e.set("overflow",`var(${n})`);let a=r?"overflowX":"overflowY";e.set(a,` ${String(e.get(a))}`)}}function getVirtualViewportStyle(e,t,r){let n=[...Object.entries({...e}).filter(([e])=>!Object.hasOwn(t??{},e)),...Object.entries({...t})],s=new Map;function declare(e,t){s.delete(e),s.set(e,t)}for(let[e,t]of n)if(!r&&"all"===e&&t){for(let e of s.keys())affectedByReset(e)&&s.delete(e);declare(e,t)}else if("overflow"===e){let n="string"==typeof t?t.replace(/\/\*[^]*?\*\//g," ").trim():"";if(a.test(n)){let[e,t=e]=n.split(/\s+/);declare("overflowX",e),r||declare("overflowY",t)}else!r&&n&&(s.delete("overflowX"),s.delete("overflowY"),declare(e,t))}else"overflowX"!==e&&(r||"overflowY"!==e)?r&&o.has(e)||declare(e,t):"string"==typeof t&&t.trim()&&declare(e,t.trim());return r?(s.set("overflowY","auto"),s.set("overflowAnchor","none")):composeVariableOverflow(s),Object.fromEntries(s)}let s=new Set(["overflow","overflowX","overflowY","overflowBlock","overflowInline"]);function readDeclarations(e,t,r){let n=new Map;for(let[a,o]of Object.entries({...t}))if("string"==typeof o&&o.trim())n.set(a,{value:o,css:o.trim()});else if("number"==typeof o){let t=r?.get(a),s=t?.value===o?t.css:Reflect.get(e.style,a);"string"==typeof s&&n.set(a,{value:o,css:s})}return n}function orderedAxes(e){return[...e].filter(([e])=>s.has(e))}function reconcileStyleOrder(e,t,r){let n=r.get("all")?.css,a=r.get("all")?.value!==t.get("all")?.value;if(n&&!a)for(let o of t.keys())affectedByReset(o)&&!r.has(o)&&(Reflect.set(e,o,n),a=!0);if(a)for(let[t,{css:n}]of r)affectedByReset(t)&&Reflect.set(e,t,n);if(!r.has("overflowBlock")&&!r.has("overflowInline"))return;let o=orderedAxes(t),s=orderedAxes(r);if(!(!a&&o.length===s.length&&s.every(([e,t],r)=>o[r][0]===e&&o[r][1].value===t.value)))for(let[t,{css:r}]of s)Reflect.set(e,t,""),Reflect.set(e,t,r)}function useViewportStyleOrder(e,t){let r=(0,n.useRef)(null);(0,n.useLayoutEffect)(()=>{let n=e.current;if(!n){r.current=null;return}let a=r.current?.viewport===n?r.current.declarations:void 0,o=readDeclarations(n,t,a);a&&reconcileStyleOrder(n.style,a,o),r.current={viewport:n,declarations:o}})}r.d(t,{},{R:useViewportStyleOrder,n:getVirtualViewportStyle})},"../ui-base/src/utilities/collectionTypeahead.ts"(e,t,r){let n=/^[^\p{Cc}\p{Cs}]\p{M}*$/u;function isTypeaheadCharacter(e){return n.test(e)}function createTypeaheadBuffer(e,t,r){let n,a="";function clear(){a="",clearTimeout(n),n=void 0,r?.()}return{get prefix(){return a},append(r){let o=t(a,r);return a=o.prefix,clearTimeout(n),n=setTimeout(clear,e),o},clear}}function normalizeText(e){return e.toLowerCase().normalize("NFC")}function literalPattern(e,t){let r=e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return RegExp(`^${r}${t?"$":""}`,"iu")}function updateLowercaseTypeahead(e,t){let r=normalizeText(t),n=""!==e&&!literalPattern(r,!0).test(e);return{prefix:n?(e+r).normalize("NFC"):r,extendsPrefix:n}}function createTypeaheadMatcher(e){let t=literalPattern(normalizeText(e),!1);return e=>!!e&&t.test(normalizeText(e))}function findTypeaheadMatch(e,t,r,n){let a=t>=0&&t<e.length?t+ +!r:0;for(let t=0;t<e.length;t+=1){let r=e[(a+t)%e.length];if(void 0!==r&&n(r))return r}return null}r.d(t,{},{A:findTypeaheadMatch,O:updateLowercaseTypeahead,Y:createTypeaheadMatcher,a:createTypeaheadBuffer,n:isTypeaheadCharacter})},"../ui-base/src/utilities/getOwn.ts"(e,t,r){function getOwn(e,t){return Object.hasOwn(e,t)?e[t]:void 0}r.d(t,{},{N:getOwn})},"../ui-base/src/utilities/getTextContent/index.ts"(e,t,r){var n=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");function readLiteralChildren(e){if("string"==typeof e||"number"==typeof e)return String(e);if(null==e||"boolean"==typeof e)return"";if(Array.isArray(e)){let t=e.map(readLiteralChildren);return t.some(e=>null===e)?null:t.join("")}if((0,n.isValidElement)(e)){if(e.props.hidden||!0===e.props["aria-hidden"]||"true"===e.props["aria-hidden"]||"script"===e.type||"style"===e.type)return"";if("string"==typeof e.type||e.type===n.Fragment)return readLiteralChildren(e.props.children)}return null}function getTextContent(e){return null==e||"boolean"==typeof e?null:readLiteralChildren(e)}function getItemText(e){return e.textValue??getTextContent(e.content)?.replace(/\s+/g," ").trim()??null}r.d(t,{},{l:getItemText})}}]);