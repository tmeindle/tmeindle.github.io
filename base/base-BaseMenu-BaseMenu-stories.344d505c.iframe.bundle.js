"use strict";(globalThis.rspackChunkui_base||=[]).push([["d"],{"./src/base/BaseMenu/BaseMenu.stories.tsx"(e,t,n){n.r(t);var r=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),a=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=n("./src/base/BaseMenu/BaseMenu.tsx"),s=n("./src/base/BaseMenu/BaseMenuItemCheckbox.tsx"),m=n("./src/base/BaseMenu/BaseMenuItemRadio.tsx"),i=n("./src/base/BaseMenu/menuUtils.ts");function createItems(){return[i.j({name:"file",content:"File",items:[i.j({name:"new",content:"New",shortcut:"Ctrl+N"}),i.j({name:"open",content:"Open…",shortcut:"Ctrl+O"}),i.p(),i.j({name:"save",content:"Save",shortcut:"Ctrl+S"})]}),i.j({name:"view",content:"View",items:[i.j({name:"word-wrap",content:"Word wrap",itemComponent:s.B,data:{defaultChecked:!0}}),i.j({name:"minimap",content:"Minimap",itemComponent:s.B,data:{defaultChecked:!1}}),i.p(),i.j({name:"font-sm",content:"Small",itemComponent:m.n,data:{group:"font",defaultChecked:!1}}),i.j({name:"font-md",content:"Medium",itemComponent:m.n,data:{group:"font",defaultChecked:!0}})]}),i.j({name:"help",content:"Help",items:[i.j({name:"about",content:"About"})]})]}t.default={title:"Base/BaseMenu",component:o.V,tags:["autodocs"],args:{"aria-label":"Application menu"},argTypes:{orientation:{control:"select",options:["horizontal","vertical"],table:{defaultValue:{summary:"horizontal"}}}}};let c={render:e=>(0,r.jsx)(o.V,{...e,items:createItems()})},p={args:{orientation:"vertical"},render:e=>(0,r.jsx)(o.V,{...e,items:createItems()})},d={args:{items:[i.j({name:"file",content:"File",items:[i.j({name:"new",content:"New"}),i.j({name:"open",content:"Open"}),i.j({name:"overwrite",content:"Overwrite"})]}),i.j({name:"view",content:"View",items:[i.j({name:"outline",content:"Outline"}),i.j({name:"overview",content:"Overview"})]})]},parameters:{docs:{description:{story:'Focus File and press ArrowDown to open it. Press O repeatedly to cycle between Open and Overwrite, or type "ov" to find Overwrite. Open View and type "ou" to search its items.'}}}},l={args:{orientation:"vertical",items:[],emptyContent:()=>(0,r.jsx)("span",{lang:"fr",children:"Aucune commande disponible"})}};function CommandSeparator({className:e}){return(0,r.jsx)("li",{role:"separator","aria-label":"Command groups","aria-orientation":"horizontal",className:e,style:{borderBlockStart:"1px solid currentColor",marginBlock:"0.25rem"}})}let u={render:e=>(0,r.jsx)(o.V,{...e,orientation:"vertical",items:[i.j({name:"copy",content:"Copy"}),i.j({name:"command-groups",content:"",itemComponent:CommandSeparator}),i.j({name:"paste",content:"Paste"})]})};function ControlledCheckedItemsTemplate(e){let[t,n]=(0,a.useState)({"word-wrap":!0,minimap:!1,"font-sm":!1,"font-md":!0});return(0,r.jsxs)("div",{children:[(0,r.jsx)(o.V,{...e,items:createItems(),checkedItems:t,onCheckedChange:(e,t)=>{n(n=>({...n,[e]:t}))}}),(0,r.jsx)("pre",{style:{marginTop:12,fontSize:12},children:JSON.stringify(t,null,2)})]})}let C={name:"Controlled checked items",render:e=>(0,r.jsx)(ControlledCheckedItemsTemplate,{...e})};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: args => <BaseMenu {...args} items={createItems()} />
}`,...c.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'vertical'
  },
  render: args => <BaseMenu {...args} items={createItems()} />
}`,...p.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    items: [menuItem({
      name: 'file',
      content: 'File',
      items: [menuItem({
        name: 'new',
        content: 'New'
      }), menuItem({
        name: 'open',
        content: 'Open'
      }), menuItem({
        name: 'overwrite',
        content: 'Overwrite'
      })]
    }), menuItem({
      name: 'view',
      content: 'View',
      items: [menuItem({
        name: 'outline',
        content: 'Outline'
      }), menuItem({
        name: 'overview',
        content: 'Overview'
      })]
    })]
  },
  parameters: {
    docs: {
      description: {
        story: 'Focus File and press ArrowDown to open it. Press O repeatedly to cycle between Open and Overwrite, or type "ov" to find Overwrite. Open View and type "ou" to search its items.'
      }
    }
  }
}`,...d.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'vertical',
    items: [],
    emptyContent: () => <span lang="fr">Aucune commande disponible</span>
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: args => <BaseMenu {...args} orientation="vertical" items={[menuItem({
    name: 'copy',
    content: 'Copy'
  }), menuItem({
    name: 'command-groups',
    content: '',
    itemComponent: CommandSeparator
  }), menuItem({
    name: 'paste',
    content: 'Paste'
  })]} />
}`,...u.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Controlled checked items',
  render: args => <ControlledCheckedItemsTemplate {...args} />
}`,...C.parameters?.docs?.source}}},n.d(t,{},{ControlledCheckedItems:C,Default:c,Empty:l,ExplicitSeparatorRenderer:u,SubmenuTypeahead:d,Vertical:p,__namedExportsOrder:["Default","Vertical","SubmenuTypeahead","Empty","ExplicitSeparatorRenderer","ControlledCheckedItems"]})}}]);