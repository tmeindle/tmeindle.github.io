"use strict";(globalThis.rspackChunkui_components||=[]).push([["t"],{"./src/components/Menu/Menu.stories.tsx"(e,t,n){n.r(t),n.d(t,{ControlledCheckedState:()=>f,DarkMode:()=>P,Default:()=>b,Empty:()=>v,HorizontalCrossNavigation:()=>T,HorizontalNoCrossNavigation:()=>I,HoverMode:()=>x,HoverModeWithFocusOpen:()=>w,LightMode:()=>A,LongLabels:()=>H,NestedSubmenus:()=>S,Showcase:()=>g,SimpleMenu:()=>M,VerticalMenu:()=>k,VerticalSimple:()=>E,WithActivationCallback:()=>y,WithDisabledItems:()=>C,WithTooltips:()=>j,__namedExportsOrder:()=>W,default:()=>h});var r=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),a=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=n("./.storybook/Examples.tsx"),i=n("./src/components/Menu/Menu.tsx"),s=n("../ui-base/src/base/BaseMenu/composeMenuStrategies.ts"),l=n("../ui-base/src/base/BaseMenu/menuKeyboardStrategy.ts"),c=n("../ui-base/src/base/BaseMenu/menuMouseStrategy.ts"),m=n("../ui-base/src/base/BaseMenu/menuItemMouseBoundary.ts"),u=n("../ui-base/src/base/BaseTooltip/tooltipTraversal.ts");function menuTooltipStrategy(e={}){let{hoverDelay:t=400,focusDelay:n=0,hideDelay:r=100}=e,a=null,o=null,i=null,s=null,l=null,c=null,d=new WeakMap,p=new Set,h=0,g=new Set;function cancelPending(){a&&(clearTimeout(a.timer),a=null)}function clearHideTimer(){o&&(clearTimeout(o.timer),o=null)}function clearTraversal(){if(c){for(let e of c.releases.values())e();c=null}}function releasePointerTraversal(e){c&&(c.releases.get(e)?.(),c.releases.delete(e),0===c.releases.size&&(c=null))}function hasActiveReason(e){return null!==e&&(i?.key===e||s?.key===e||l===e||c?.key===e)}function beginTraversal(e,t,n){if("touch"===n.pointerType||e.getActiveTooltipKey()!==t)return;let{pointerId:r}=n;releasePointerTraversal(r);let a=e.refRegistry.getElement(t),o=e.getTooltipElement();if(!a||!o)return;let s=u.A({event:n,anchor:a,popup:o,isCurrent:()=>e.getActiveTooltipKey()===t&&e.refRegistry.getElement(t)===a&&e.getTooltipElement()===o&&a.ownerDocument.defaultView?.getComputedStyle(a).visibility!=="hidden",onReach(n){releasePointerTraversal(r),"anchor"===n?(d.get(a)?.ids.add(r),i={key:t,element:a}):(p.add(r),l=t),reconcileHide(e)},onExit(){releasePointerTraversal(r),reconcileHide(e)}});s&&((c??={key:t,anchor:a,context:e,releases:new Map}).releases.set(r,s),clearHideTimer())}function reconcileHide(e){let t=e.getActiveTooltipKey();if(null!==t&&!hasActiveReason(t)){if(o?.key===t)return;clearHideTimer();let n=setTimeout(()=>{o=null,e.getActiveTooltipKey()!==t||hasActiveReason(t)||e.setActiveTooltipKey(null)},r);o={key:t,timer:n};return}clearHideTimer()}function scheduleShow(e,t,n,r){cancelPending();let{key:o}=e;function show(){if(a=null,!m.W(e,r))return;clearTraversal(),p.clear(),l=null;let t=h;e.setActiveTooltipKey(o),t===h&&reconcileHide(e)}e.getActiveTooltipKey()!==o&&(0===t?show():a={key:o,trigger:n,timer:setTimeout(show,t)})}function endTrigger(e,t,n){a?.key===t&&a.trigger===n&&cancelPending(),reconcileHide(e)}function itemPointerAnchor(e){if("touch"===e.pointerType)return null;for(let t of e.composedPath()){let e=d.get(t);if(e)return e}return null}function itemBoundary(e,t){let n=itemPointerAnchor(t);if(!n||m.S(n.element,t.relatedTarget))return;let{key:r,element:a,ids:o}=n,s=e.getActiveTooltipKey()===r&&e.refRegistry.getElement(r)===a;if("pointerover"===t.type){o.add(t.pointerId),s&&!g.has(r)&&(releasePointerTraversal(t.pointerId),i={key:r,element:a},reconcileHide(e));return}if(o.delete(t.pointerId)&&(s&&"pointerout"===t.type&&beginTraversal(e,r,t),!o.size&&i?.element===a)){let t=i.key;i=null,endTrigger(e,t,"hover")}}return{createInstance:()=>menuTooltipStrategy({hoverDelay:t,focusDelay:n,hideDelay:r}),isTooltipTraversalActive:()=>null!==c,isTooltipHovered:(e,t)=>!!(l===e&&(void 0===t||p.has(t)))||i?.key===e&&(void 0===t||!!d.get(i.element)?.ids.has(t)),cancelPending(){cancelPending();let e=c?.context;clearTraversal(),e&&reconcileHide(e)},onItemUnavailable(e){a?.key===e&&cancelPending(),o?.key===e&&clearHideTimer(),g.add(e),i?.key===e&&(d.get(i.element)?.ids.clear(),i=null),s?.key===e&&(s=null),l===e&&(p.clear(),l=null),c?.key===e&&clearTraversal()},onItemAnchorAttached(e,t,n){let r=e.itemMap.get(t)?.tooltip==null;r?d.delete(n):d.get(n)?.key!==t&&d.set(n,{key:t,element:n,ids:new Set});let o=r&&a?.key===t,l=i?.key===t&&(o||i.element!==n),m=s?.key===t&&(o||s.element!==n),u=c?.key===t&&c.anchor!==n;l&&(i=null,g.add(t)),m&&(s=null),u&&clearTraversal(),a?.key===t&&("hover"===a.trigger?l:m)&&cancelPending(),(l||m||u)&&reconcileHide(e)},dispose(){h+=1,cancelPending(),clearHideTimer(),clearTraversal(),i=null,s=null,p.clear(),l=null,g.clear()},getTooltipProps(e,t){function releasePointer(n){e.getActiveTooltipKey()===t&&p.delete(n.pointerId)&&("pointerout"===n.type&&beginTraversal(e,t,n),0===p.size&&(l=null),reconcileHide(e))}return{onMouseEnter(){e.getActiveTooltipKey()===t&&(l=t,reconcileHide(e))},onMouseLeave(){p.size||(l===t&&(l=null),reconcileHide(e))},onPointerOver(n){"touch"!==n.pointerType&&e.getActiveTooltipKey()===t&&m.o(n)&&(releasePointerTraversal(n.pointerId),p.add(n.pointerId),l=t,reconcileHide(e))},onPointerCancel(e){releasePointer(e.nativeEvent)},onPointerOut(e){m.o(e)&&releasePointer(e.nativeEvent)}}},getMenubarProps:e=>({onPointerOver(t){itemBoundary(e,t.nativeEvent)},onPointerMove(t){if(!g.size||0===t.movementX&&0===t.movementY)return;let n=itemPointerAnchor(t.nativeEvent);n&&g.has(n.key)&&e.refRegistry.getElement(n.key)===n.element&&n.ids.add(t.pointerId)},onPointerCancel(t){itemBoundary(e,t.nativeEvent)},onPointerOut(t){itemBoundary(e,t.nativeEvent)}}),getItemProps:e=>({onMouseOver(n){!m.o(n)||g.has(e.key)||e.isDisabled||null==e.item.tooltip||!m.W(e,n.currentTarget)||(i={key:e.key,element:n.currentTarget},reconcileHide(e),"mouse"!==e.getIntentState().intent||e.isOpen||scheduleShow(e,t,"hover",n.currentTarget))},onMouseMove(n){g.has(e.key)&&(0!==n.movementX||0!==n.movementY)&&m.S(n.currentTarget,n.target)&&!e.isDisabled&&null!=e.item.tooltip&&m.W(e,n.currentTarget)&&(g.delete(e.key),i={key:e.key,element:n.currentTarget},reconcileHide(e),e.isOpen||"mouse"!==e.getIntentState().intent||scheduleShow(e,t,"hover",n.currentTarget))},onMouseOut(t){!m.o(t)||e.refRegistry.getElement(e.key)!==t.currentTarget||(g.delete(e.key),d.get(t.currentTarget)?.ids.size||i?.key===e.key&&i.element===t.currentTarget&&(i=null,endTrigger(e,e.key,"hover")))},onFocus(t){!t.currentTarget.contains(t.target)||e.isDisabled||null==e.item.tooltip||(s={key:e.key,element:t.currentTarget},reconcileHide(e),"keyboard"!==e.getIntentState().intent||e.isOpen||scheduleShow(e,n,"focus",t.currentTarget))},onBlur(t){t.currentTarget.contains(t.target)&&s?.key===e.key&&s.element===t.currentTarget&&(s=null,endTrigger(e,e.key,"focus"))}})}}function menuHoverModeStrategy(e={}){let{initialHoverDelay:t=150,focusOpensSubmenus:n=!1}=e,r=null;function clearInitialHoverTimer(){r&&(clearTimeout(r),r=null)}function scheduleInitialOpen(e,n){clearInitialHoverTimer(),0===t?e.openMenu(e.key):r=setTimeout(()=>{r=null,m.W(e,n)&&e.openMenu(e.key)},t)}return{createInstance:()=>menuHoverModeStrategy({initialHoverDelay:t,focusOpensSubmenus:n}),cancelPending:clearInitialHoverTimer,dispose:clearInitialHoverTimer,getItemProps:e=>0!==e.menuLevel?{}:{onMouseEnter(t){!e.isDisabled&&m.W(e,t.currentTarget)&&(e.isParent?0===e.openMenus.size&&scheduleInitialOpen(e,t.currentTarget):(clearInitialHoverTimer(),e.openMenus.size>0&&e.closeAllMenus()))},onMouseLeave(){clearInitialHoverTimer()},onFocus(t){t.target!==t.currentTarget||e.getFocusReason?.()==="restore"||e.isDisabled||"keyboard"!==e.getIntentState().intent||e.isParent&&(e.openMenus.size>0?e.openMenu(e.key):n&&e.openMenu(e.key))}},getMenubarProps:()=>({onMouseLeave(){clearInitialHoverTimer()}})}}var d=n("./src/components/Menu/menuUtils.ts"),p=n("../ui-base/src/base/BaseMenu/menuUtils.ts");function createEditorMenuItems(){return[d._({name:"file",content:"File",items:[p.j({name:"new-file",content:"New File",shortcut:"Ctrl+N"}),p.j({name:"open-file",content:"Open File…",shortcut:"Ctrl+O"}),p.j({name:"open-folder",content:"Open Folder…"}),d.$(),d._({name:"recent-files",content:"Recent Files",items:[p.j({name:"file-1",content:"report.docx"}),p.j({name:"file-2",content:"budget.xlsx"}),p.j({name:"file-3",content:"presentation.pptx"}),d.$(),p.j({name:"clear-recent",content:"Clear Recent"})]}),d.$(),p.j({name:"save",content:"Save",shortcut:"Ctrl+S"}),p.j({name:"save-as",content:"Save As…",shortcut:"Ctrl+Shift+S"}),d.$(),p.j({name:"exit",content:"Exit",shortcut:"Alt+F4"})]}),d._({name:"edit",content:"Edit",items:[p.j({name:"undo",content:"Undo",shortcut:"Ctrl+Z"}),p.j({name:"redo",content:"Redo",shortcut:"Ctrl+Y"}),d.$(),p.j({name:"cut",content:"Cut",shortcut:"Ctrl+X"}),p.j({name:"copy",content:"Copy",shortcut:"Ctrl+C"}),p.j({name:"paste",content:"Paste",shortcut:"Ctrl+V"}),d.$(),p.j({name:"find",content:"Find",shortcut:"Ctrl+F"}),p.j({name:"replace",content:"Replace",shortcut:"Ctrl+H"})]}),d._({name:"view",content:"View",items:[d.o({name:"wordwrap",content:"Word Wrap",checked:!0}),d.o({name:"minimap",content:"Minimap",checked:!1}),d.o({name:"line-numbers",content:"Line Numbers",checked:!0}),d.$(),d.U({name:"font-small",content:"Small",checked:!1,group:"fontSize"}),d.U({name:"font-medium",content:"Medium",checked:!0,group:"fontSize"}),d.U({name:"font-large",content:"Large",checked:!1,group:"fontSize"})]}),d._({name:"help",content:"Help",items:[d.E({name:"docs",content:"Documentation",href:"https://example.com/docs"}),d.E({name:"release-notes",content:"Release Notes",href:"https://example.com/releases"}),d.$(),p.j({name:"about",content:"About"})]})]}var h={title:"Components/Menu",component:i.W,tags:["autodocs"]};let g={name:"Editor commands",parameters:{controls:{disable:!0}},render:()=>(0,r.jsxs)(o.J,{children:[(0,r.jsx)(o.R,{title:"Menubar and submenus",children:(0,r.jsx)(ActivationCallbackExample,{})}),(0,r.jsx)(o.R,{title:"Checked menu items",children:(0,r.jsx)(ControlledCheckedExample,{})})]})},v={args:{"aria-label":"Editor commands",orientation:"vertical",items:[],emptyContent:()=>(0,r.jsx)("span",{lang:"fr",children:"Aucune commande disponible"})}},b={render:()=>(0,r.jsx)(i.W,{items:createEditorMenuItems(),"aria-label":"Editor menubar"})};function ActivationCallbackExample(){let[e,t]=(0,a.useState)("(none)");return(0,r.jsxs)("div",{children:[(0,r.jsx)(i.W,{items:createEditorMenuItems(),"aria-label":"Editor menubar",onActivate:e=>t(e)}),(0,r.jsxs)("p",{style:{marginTop:"1rem",fontFamily:"sans-serif"},children:["Last action: ",(0,r.jsx)("strong",{children:e})]})]})}let y={name:"With activation callback",render:()=>(0,r.jsx)(ActivationCallbackExample,{})};function ControlledCheckedExample(){let[e,t]=(0,a.useState)({wordwrap:!0,minimap:!1,"line-numbers":!0,"font-small":!1,"font-medium":!0,"font-large":!1});return(0,r.jsxs)("div",{children:[(0,r.jsx)(i.W,{items:createEditorMenuItems(),"aria-label":"Editor menubar",checkedItems:e,onCheckedChange:(e,n)=>{t(t=>({...t,[e]:n}))}}),(0,r.jsx)("pre",{style:{marginTop:"1rem",fontFamily:"monospace",fontSize:"0.85rem"},children:JSON.stringify(e,null,2)})]})}let f={name:"Controlled checked state",render:()=>(0,r.jsx)(ControlledCheckedExample,{})},M={name:"Simple (no submenus)",render:()=>{let e=[p.j({name:"home",content:"Home"}),p.j({name:"about",content:"About"}),p.j({name:"contact",content:"Contact"})];return(0,r.jsx)(i.W,{items:e,"aria-label":"Simple navigation"})}},S={name:"Deeply nested submenus",render:()=>{let e=[d._({name:"level-1",content:"Level 1",items:[d._({name:"level-2",content:"Level 2 →",items:[d._({name:"level-3",content:"Level 3 →",items:[p.j({name:"deep-item",content:"Deep Item"})]}),p.j({name:"item-at-2",content:"Item at Level 2"})]}),p.j({name:"item-at-1",content:"Item at Level 1"})]})];return(0,r.jsx)(i.W,{items:e,"aria-label":"Deep menu"})}},C={name:"With disabled items",render:()=>{let e=[d._({name:"file",content:"File",items:[p.j({name:"new",content:"New File"}),p.j({name:"open",content:"Open File"}),d.$(),p.j({name:"save",content:"Save",disabled:!0}),p.j({name:"save-as",content:"Save As…",disabled:!0})]})];return(0,r.jsx)(i.W,{items:e,"aria-label":"Menu with disabled items"})}},k={name:"Vertical orientation",render:()=>(0,r.jsx)(i.W,{items:createEditorMenuItems(),orientation:"vertical","aria-label":"Vertical menu"})};function createCrossNavItems(){return[d._({name:"format",content:"Format",items:[p.j({name:"bold",content:"Bold",shortcut:"Ctrl+B"}),p.j({name:"italic",content:"Italic",shortcut:"Ctrl+I"}),p.j({name:"underline",content:"Underline",shortcut:"Ctrl+U"})]}),d._({name:"insert",content:"Insert",items:[p.j({name:"image",content:"Image…"}),p.j({name:"table",content:"Table…"}),p.j({name:"link",content:"Link…",shortcut:"Ctrl+K"})]}),p.j({name:"print",content:"Print",shortcut:"Ctrl+P"}),d._({name:"view",content:"View",items:[d.o({name:"ruler",content:"Ruler",checked:!0}),d.o({name:"grid",content:"Grid",checked:!1}),d.o({name:"guides",content:"Guides",checked:!1})]}),p.j({name:"share",content:"Share…"}),d._({name:"help",content:"Help",items:[d.E({name:"docs",content:"Documentation",href:"https://example.com/docs"}),d.E({name:"shortcuts",content:"Keyboard Shortcuts",href:"https://example.com/shortcuts"}),d.$(),p.j({name:"about",content:"About"})]})]}let T={name:"Horizontal — cross-menu navigation (default)",render:()=>(0,r.jsx)(i.W,{items:createCrossNavItems(),"aria-label":"Menubar with cross-menu navigation"})},I={name:"Horizontal — no cross-menu navigation",render:()=>(0,r.jsx)(i.W,{items:createCrossNavItems(),"aria-label":"Menubar without cross-menu navigation",strategy:s.x(l.E({crossMenuNavigation:!1}),c.Q())})};function createCrossNavItemsWithTooltips(){return[d._({name:"format",content:"Format",tooltip:"Text formatting options",items:[p.j({name:"bold",content:"Bold",shortcut:"Ctrl+B",tooltip:"Make the selected text bold (Ctrl+B)"}),p.j({name:"italic",content:"Italic",shortcut:"Ctrl+I",tooltip:"Italicise the selected text (Ctrl+I)"}),p.j({name:"underline",content:"Underline",shortcut:"Ctrl+U",tooltip:"Underline the selected text (Ctrl+U)"})]}),d._({name:"insert",content:"Insert",tooltip:"Insert objects into the document",items:[p.j({name:"image",content:"Image…",tooltip:"Insert an image from file or URL"}),p.j({name:"table",content:"Table…",tooltip:"Insert a table with custom rows and columns"}),p.j({name:"link",content:"Link…",shortcut:"Ctrl+K",tooltip:"Insert a hyperlink (Ctrl+K)"})]}),p.j({name:"print",content:"Print",shortcut:"Ctrl+P",tooltip:"Print the current document (Ctrl+P)"}),d._({name:"view",content:"View",tooltip:"Show or hide view elements",items:[d.o({name:"ruler",content:"Ruler",checked:!0,tooltip:"Show or hide the horizontal ruler"}),d.o({name:"grid",content:"Grid",checked:!1,tooltip:"Show or hide the alignment grid"}),d.o({name:"guides",content:"Guides",checked:!1,tooltip:"Show or hide layout guides"})]}),p.j({name:"share",content:"Share…",tooltip:"Share this document with others"}),d._({name:"help",content:"Help",tooltip:"Help and documentation",items:[d.E({name:"docs",content:"Documentation",href:"https://example.com/docs",tooltip:"Open the online documentation"}),d.E({name:"shortcuts",content:"Keyboard Shortcuts",href:"https://example.com/shortcuts",tooltip:"View all keyboard shortcuts"}),d.$(),p.j({name:"about",content:"About",tooltip:"About this application"})]})]}let j={name:"With tooltips",render:()=>(0,r.jsx)(i.W,{items:createCrossNavItemsWithTooltips(),"aria-label":"Menubar with tooltips",strategy:s.x((0,i.Y)(),menuTooltipStrategy({hoverDelay:400,focusDelay:0}))})},x={name:"Hover mode (no click required)",render:()=>(0,r.jsx)(i.W,{items:createCrossNavItems(),"aria-label":"Menubar with hover mode",strategy:s.x(l.E(),c.Q(),menuHoverModeStrategy({initialHoverDelay:150}))})},w={name:"Hover mode — focus opens submenus",render:()=>(0,r.jsx)(i.W,{items:createCrossNavItems(),"aria-label":"Menubar — focus opens submenus",strategy:s.x(l.E(),c.Q(),menuHoverModeStrategy({initialHoverDelay:0,focusOpensSubmenus:!0}))})},E={name:"Vertical simple",render:()=>{let e=[p.j({name:"cut",content:"Cut",shortcut:"Ctrl+X"}),p.j({name:"copy",content:"Copy",shortcut:"Ctrl+C"}),p.j({name:"paste",content:"Paste",shortcut:"Ctrl+V"}),d.$(),d._({name:"more",content:"More Actions",items:[p.j({name:"select-all",content:"Select All",shortcut:"Ctrl+A"}),p.j({name:"find",content:"Find",shortcut:"Ctrl+F"})]})];return(0,r.jsx)(i.W,{items:e,orientation:"vertical","aria-label":"Context menu"})}},H={name:"Long item labels (text truncation)",parameters:{docs:{description:{story:"Menu items truncate overflowing text with an ellipsis rather than widening the menu indefinitely. The full label is still readable via the accessible name."}}},render:()=>{let e=[p.j({name:"short",content:"Short label"}),p.j({name:"medium",content:"A somewhat longer label that might wrap on smaller menus"}),p.j({name:"long",content:"An extremely long menu item label that definitively demonstrates ellipsis truncation behaviour"}),d.$(),p.j({name:"normal",content:"Normal item"})];return(0,r.jsx)("div",{style:{width:220},children:(0,r.jsx)(i.W,{items:e,orientation:"vertical","aria-label":"Truncation demo"})})}},A={render:b.render,globals:{theme:"light"},decorators:[e=>(0,r.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,r.jsx)(e,{})})]},P={render:b.render,globals:{theme:"dark"},decorators:[e=>(0,r.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,r.jsx)(e,{})})]},W=["Showcase","Empty","Default","WithActivationCallback","ControlledCheckedState","SimpleMenu","NestedSubmenus","WithDisabledItems","VerticalMenu","HorizontalCrossNavigation","HorizontalNoCrossNavigation","WithTooltips","HoverMode","HoverModeWithFocusOpen","VerticalSimple","LongLabels","LightMode","DarkMode"];g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Editor commands',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleGrid>\r
      <Example title="Menubar and submenus">\r
        <ActivationCallbackExample />\r
      </Example>\r
      <Example title="Checked menu items">\r
        <ControlledCheckedExample />\r
      </Example>\r
    </ExampleGrid>
}`,...g.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Editor commands',
    orientation: 'vertical',
    items: [],
    emptyContent: () => <span lang="fr">Aucune commande disponible</span>
  }
}`,...v.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <Menu items={createEditorMenuItems()} aria-label="Editor menubar" />
}`,...b.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'With activation callback',
  render: () => <ActivationCallbackExample />
}`,...y.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Controlled checked state',
  render: () => <ControlledCheckedExample />
}`,...f.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Simple (no submenus)',
  render: () => {
    const items: MenuItemConfig[] = [menuItem({
      name: 'home',
      content: 'Home'
    }), menuItem({
      name: 'about',
      content: 'About'
    }), menuItem({
      name: 'contact',
      content: 'Contact'
    })];
    return <Menu items={items} aria-label="Simple navigation" />;
  }
}`,...M.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Deeply nested submenus',
  render: () => {
    const items: MenuItemConfig[] = [subMenu({
      name: 'level-1',
      content: 'Level 1',
      items: [subMenu({
        name: 'level-2',
        content: 'Level 2 →',
        items: [subMenu({
          name: 'level-3',
          content: 'Level 3 →',
          items: [menuItem({
            name: 'deep-item',
            content: 'Deep Item'
          })]
        }), menuItem({
          name: 'item-at-2',
          content: 'Item at Level 2'
        })]
      }), menuItem({
        name: 'item-at-1',
        content: 'Item at Level 1'
      })]
    })];
    return <Menu items={items} aria-label="Deep menu" />;
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'With disabled items',
  render: () => {
    const items: MenuItemConfig[] = [subMenu({
      name: 'file',
      content: 'File',
      items: [menuItem({
        name: 'new',
        content: 'New File'
      }), menuItem({
        name: 'open',
        content: 'Open File'
      }), menuSeparator(), menuItem({
        name: 'save',
        content: 'Save',
        disabled: true
      }), menuItem({
        name: 'save-as',
        content: 'Save As…',
        disabled: true
      })]
    })];
    return <Menu items={items} aria-label="Menu with disabled items" />;
  }
}`,...C.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Vertical orientation',
  render: () => <Menu items={createEditorMenuItems()} orientation="vertical" aria-label="Vertical menu" />
}`,...k.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Horizontal — cross-menu navigation (default)',
  render: () => <Menu items={createCrossNavItems()} aria-label="Menubar with cross-menu navigation" />
}`,...T.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Horizontal — no cross-menu navigation',
  render: () => <Menu items={createCrossNavItems()} aria-label="Menubar without cross-menu navigation" strategy={composeMenuStrategies(menuKeyboardStrategy({
    crossMenuNavigation: false
  }), menuMouseStrategy())} />
}`,...I.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'With tooltips',
  render: () => <Menu items={createCrossNavItemsWithTooltips()} aria-label="Menubar with tooltips" strategy={composeMenuStrategies(createDefaultMenuStrategy(), menuTooltipStrategy({
    hoverDelay: 400,
    focusDelay: 0
  }))} />
}`,...j.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Hover mode (no click required)',
  render: () => <Menu items={createCrossNavItems()} aria-label="Menubar with hover mode" strategy={composeMenuStrategies(menuKeyboardStrategy(), menuMouseStrategy(), menuHoverModeStrategy({
    initialHoverDelay: 150
  }))} />
}`,...x.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Hover mode — focus opens submenus',
  render: () => <Menu items={createCrossNavItems()} aria-label="Menubar — focus opens submenus" strategy={composeMenuStrategies(menuKeyboardStrategy(), menuMouseStrategy(), menuHoverModeStrategy({
    initialHoverDelay: 0,
    focusOpensSubmenus: true
  }))} />
}`,...w.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Vertical simple',
  render: () => {
    const items: MenuItemConfig[] = [menuItem({
      name: 'cut',
      content: 'Cut',
      shortcut: 'Ctrl+X'
    }), menuItem({
      name: 'copy',
      content: 'Copy',
      shortcut: 'Ctrl+C'
    }), menuItem({
      name: 'paste',
      content: 'Paste',
      shortcut: 'Ctrl+V'
    }), menuSeparator(), subMenu({
      name: 'more',
      content: 'More Actions',
      items: [menuItem({
        name: 'select-all',
        content: 'Select All',
        shortcut: 'Ctrl+A'
      }), menuItem({
        name: 'find',
        content: 'Find',
        shortcut: 'Ctrl+F'
      })]
    })];
    return <Menu items={items} orientation="vertical" aria-label="Context menu" />;
  }
}`,...E.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Long item labels (text truncation)',
  parameters: {
    docs: {
      description: {
        story: 'Menu items truncate overflowing text with an ellipsis rather than widening the menu indefinitely. The full label is still readable via the accessible name.'
      }
    }
  },
  render: () => {
    const items: MenuItemConfig[] = [menuItem({
      name: 'short',
      content: 'Short label'
    }), menuItem({
      name: 'medium',
      content: 'A somewhat longer label that might wrap on smaller menus'
    }), menuItem({
      name: 'long',
      content: 'An extremely long menu item label that definitively demonstrates ellipsis truncation behaviour'
    }), menuSeparator(), menuItem({
      name: 'normal',
      content: 'Normal item'
    })];
    return <div style={{
      width: 220
    }}>\r
        <Menu items={items} orientation="vertical" aria-label="Truncation demo" />\r
      </div>;
  }
}`,...H.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...P.parameters?.docs?.source}}}}}]);