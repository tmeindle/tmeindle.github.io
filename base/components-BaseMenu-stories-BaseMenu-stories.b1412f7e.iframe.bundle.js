"use strict";(globalThis.rspackChunkui_base||=[]).push([["aw"],{"./src/components/BaseMenu/stories/BaseMenu.stories.tsx"(e,t,n){n.r(t);var r=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),a=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=n("./src/components/BaseMenu/BaseMenu.tsx"),s=n("./src/components/BaseMenu/BaseMenuItemCheckbox.tsx"),m=n("./src/components/BaseMenu/BaseMenuItemRadio.tsx"),c=n("./src/components/BaseMenu/menuUtils.ts");function createItems(){return[c.j({name:"file",content:"File",items:[c.j({name:"new",content:"New",shortcut:"Ctrl+N"}),c.j({name:"open",content:"Open…",shortcut:"Ctrl+O"}),c.p(),c.j({name:"save",content:"Save",shortcut:"Ctrl+S"})]}),c.j({name:"view",content:"View",items:[c.j({name:"word-wrap",content:"Word wrap",itemComponent:s.B,data:{defaultChecked:!0}}),c.j({name:"minimap",content:"Minimap",itemComponent:s.B,data:{defaultChecked:!1}}),c.p(),c.j({name:"font-sm",content:"Small",itemComponent:m.n,data:{group:"font",defaultChecked:!1}}),c.j({name:"font-md",content:"Medium",itemComponent:m.n,data:{group:"font",defaultChecked:!0}})]}),c.j({name:"help",content:"Help",items:[c.j({name:"about",content:"About"})]})]}t.default={title:"Base/BaseMenu",component:o.V,tags:["autodocs"],args:{"aria-label":"Application menu"},argTypes:{orientation:{control:"select",options:["horizontal","vertical"],table:{defaultValue:{summary:"horizontal"}}}}};let i={render:e=>(0,r.jsx)(o.V,{...e,items:createItems()})},p={args:{orientation:"vertical"},render:e=>(0,r.jsx)(o.V,{...e,items:createItems()})},d={args:{items:[c.j({name:"file",content:"File",items:[c.j({name:"new",content:"New"}),c.j({name:"open",content:"Open"}),c.j({name:"overwrite",content:"Overwrite"})]}),c.j({name:"view",content:"View",items:[c.j({name:"outline",content:"Outline"}),c.j({name:"overview",content:"Overview"})]})]},parameters:{docs:{description:{story:'Focus File and press ArrowDown to open it. Press O repeatedly to cycle between Open and Overwrite, or type "ov" to find Overwrite. Open View and type "ou" to search its items.'}}}},l={args:{orientation:"vertical",items:[],emptyContent:()=>(0,r.jsx)("span",{lang:"fr",children:"Aucune commande disponible"})}};function CommandSeparator({className:e}){return(0,r.jsx)("li",{role:"separator","aria-label":"Command groups","aria-orientation":"horizontal",className:e,style:{borderBlockStart:"1px solid currentColor",marginBlock:"0.25rem"}})}let u={render:e=>(0,r.jsx)(o.V,{...e,orientation:"vertical",items:[c.j({name:"copy",content:"Copy"}),c.j({name:"command-groups",content:"",itemComponent:CommandSeparator}),c.j({name:"paste",content:"Paste"})]})};function ControlledCheckedItemsTemplate(e){let[t,n]=(0,a.useState)({"word-wrap":!0,minimap:!1,"font-sm":!1,"font-md":!0});return(0,r.jsxs)("div",{children:[(0,r.jsx)(o.V,{...e,items:createItems(),checkedItems:t,onCheckedChange:(e,t)=>{n(n=>({...n,[e]:t}))}}),(0,r.jsx)("pre",{style:{marginTop:12,fontSize:12},children:JSON.stringify(t,null,2)})]})}let w={name:"Controlled checked items",render:e=>(0,r.jsx)(ControlledCheckedItemsTemplate,{...e})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: (args) => <BaseMenu {...args} items={createItems()} />,
}`,...i.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'vertical',
  },
  render: (args) => <BaseMenu {...args} items={createItems()} />,
}`,...p.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'vertical',
    items: [],
    emptyContent: () => <span lang="fr">Aucune commande disponible</span>,
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Controlled checked items',
  render: (args) => <ControlledCheckedItemsTemplate {...args} />,
}`,...w.parameters?.docs?.source}}},n.d(t,{},{ControlledCheckedItems:w,Default:i,Empty:l,ExplicitSeparatorRenderer:u,SubmenuTypeahead:d,Vertical:p,__namedExportsOrder:["Default","Vertical","SubmenuTypeahead","Empty","ExplicitSeparatorRenderer","ControlledCheckedItems"]})}}]);