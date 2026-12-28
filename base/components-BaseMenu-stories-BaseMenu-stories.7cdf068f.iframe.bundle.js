"use strict";(globalThis.rspackChunkui_base||=[]).push([["aw"],{"./src/components/BaseMenu/stories/BaseMenu.stories.tsx"(e,t,n){n.r(t);var r=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),a=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=n("./src/components/BaseRouterLink/BaseRouterLink.tsx"),s=n("./src/components/BaseMenu/BaseMenu.tsx"),m=n("./src/components/BaseMenu/BaseMenuItemCheckbox.tsx"),i=n("./src/components/BaseMenu/BaseMenuItemLink.tsx"),c=n("./src/components/BaseMenu/BaseMenuItemRadio.tsx"),d=n("./src/components/BaseMenu/menuUtils.ts");function createItems(){return[d.j({name:"file",content:"File",items:[d.j({name:"new",content:"New",shortcut:"Ctrl+N"}),d.j({name:"open",content:"Open…",shortcut:"Ctrl+O"}),d.p(),d.j({name:"save",content:"Save",shortcut:"Ctrl+S"})]}),d.j({name:"view",content:"View",items:[d.j({name:"word-wrap",content:"Word wrap",itemComponent:m.B,data:{defaultChecked:!0}}),d.j({name:"minimap",content:"Minimap",itemComponent:m.B,data:{defaultChecked:!1}}),d.p(),d.j({name:"font-sm",content:"Small",itemComponent:c.n,data:{group:"font",defaultChecked:!1}}),d.j({name:"font-md",content:"Medium",itemComponent:c.n,data:{group:"font",defaultChecked:!0}})]}),d.j({name:"help",content:"Help",items:[d.j({name:"about",content:"About"})]})]}t.default={title:"Base/BaseMenu",component:s.V,tags:["autodocs"],args:{"aria-label":"Application menu"},argTypes:{orientation:{control:"select",options:["horizontal","vertical"],table:{defaultValue:{summary:"horizontal"}}}}};let p={render:e=>(0,r.jsx)(s.V,{...e,items:createItems()})};function RoutedMenu(){let e=(0,a.useId)();return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(s.V,{"aria-label":"Projects",items:["Roadmap","Milestones"].map(t=>d.j({name:t,content:t,itemComponent:i.c,data:{href:`#${e}-${t}`,linkComponent:o.v}}))}),(0,r.jsx)("p",{id:`${e}-Roadmap`,tabIndex:-1,children:"The roadmap sets the release schedule."}),(0,r.jsx)("p",{id:`${e}-Milestones`,tabIndex:-1,children:"Milestones track design, testing and launch."})]})}let l={render:()=>(0,r.jsx)(RoutedMenu,{})},u={args:{orientation:"vertical"},render:e=>(0,r.jsx)(s.V,{...e,items:createItems()})},g={args:{items:[d.j({name:"file",content:"File",items:[d.j({name:"new",content:"New"}),d.j({name:"open",content:"Open"}),d.j({name:"overwrite",content:"Overwrite"})]}),d.j({name:"view",content:"View",items:[d.j({name:"outline",content:"Outline"}),d.j({name:"overview",content:"Overview"})]})]},parameters:{docs:{description:{story:'Focus File and press ArrowDown to open it. Press O repeatedly to cycle between Open and Overwrite, or type "ov" to find Overwrite. Open View and type "ou" to search its items.'}}}},h={args:{orientation:"vertical",items:[],emptyContent:()=>(0,r.jsx)("span",{lang:"fr",children:"Aucune commande disponible"})}};function CommandSeparator({className:e}){return(0,r.jsx)("li",{role:"separator","aria-label":"Command groups","aria-orientation":"horizontal",className:e,style:{borderBlockStart:"1px solid currentColor",marginBlock:"0.25rem"}})}let j={render:e=>(0,r.jsx)(s.V,{...e,orientation:"vertical",items:[d.j({name:"copy",content:"Copy"}),d.j({name:"command-groups",content:"",itemComponent:CommandSeparator}),d.j({name:"paste",content:"Paste"})]})};function ControlledCheckedItemsTemplate(e){let[t,n]=(0,a.useState)({"word-wrap":!0,minimap:!1,"font-sm":!1,"font-md":!0});return(0,r.jsxs)("div",{children:[(0,r.jsx)(s.V,{...e,items:createItems(),checkedItems:t,onCheckedChange:(e,t)=>{n(n=>({...n,[e]:t}))}}),(0,r.jsx)("pre",{style:{marginTop:12,fontSize:12},children:JSON.stringify(t,null,2)})]})}let C={name:"Controlled checked items",render:e=>(0,r.jsx)(ControlledCheckedItemsTemplate,{...e})};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: (args) => <BaseMenu {...args} items={createItems()} />,
}`,...p.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{ render: () => <RoutedMenu /> }",...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'vertical',
  },
  render: (args) => <BaseMenu {...args} items={createItems()} />,
}`,...u.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    items: [
      menuItem({
        name: 'file',
        content: 'File',
        items: [
          menuItem({ name: 'new', content: 'New' }),
          menuItem({ name: 'open', content: 'Open' }),
          menuItem({ name: 'overwrite', content: 'Overwrite' }),
        ],
      }),
      menuItem({
        name: 'view',
        content: 'View',
        items: [menuItem({ name: 'outline', content: 'Outline' }), menuItem({ name: 'overview', content: 'Overview' })],
      }),
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          'Focus File and press ArrowDown to open it. Press O repeatedly to cycle between Open and Overwrite, or type "ov" to find Overwrite. Open View and type "ou" to search its items.',
      },
    },
  },
}`,...g.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'vertical',
    items: [],
    emptyContent: () => <span lang="fr">Aucune commande disponible</span>,
  },
}`,...h.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <BaseMenu
      {...args}
      orientation="vertical"
      items={[
        menuItem({ name: 'copy', content: 'Copy' }),
        menuItem({ name: 'command-groups', content: '', itemComponent: CommandSeparator }),
        menuItem({ name: 'paste', content: 'Paste' }),
      ]}
    />
  ),
}`,...j.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Controlled checked items',
  render: (args) => <ControlledCheckedItemsTemplate {...args} />,
}`,...C.parameters?.docs?.source}}},n.d(t,{},{ControlledCheckedItems:C,Default:p,Empty:h,ExplicitSeparatorRenderer:j,RouterNavigation:l,SubmenuTypeahead:g,Vertical:u,__namedExportsOrder:["Default","RouterNavigation","Vertical","SubmenuTypeahead","Empty","ExplicitSeparatorRenderer","ControlledCheckedItems"]})}}]);