"use strict";(globalThis.rspackChunkui_base||=[]).push([["uc"],{"./src/base/BaseButton/BaseButton.stories.tsx"(e,s,r){r.r(s);var a=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");s.default={title:"Base/BaseButton",component:r("./src/base/BaseButton/BaseButton.tsx").S,tags:["autodocs"],argTypes:{type:{control:"select",options:["button","submit"],description:"Native button type",table:{defaultValue:{summary:"button"}}},disabled:{control:"boolean",description:"Disables the button (sets native disabled + aria-disabled)",table:{defaultValue:{summary:"false"}}},children:{control:"text",description:"Button content (no styling assumptions)"},"aria-busy":{control:"boolean",description:"Marks the button as busy/loading (for async operations)"},"aria-label":{control:"text",description:"Accessible label when button content is non-text"},"aria-describedby":{control:"text",description:"ID of element describing the button"},"aria-expanded":{control:"boolean",description:"For buttons that toggle disclosure/popover"},"aria-haspopup":{control:"select",options:["menu","dialog","listbox","tree","grid","true","false"],description:"Indicates button opens a popup"},"aria-pressed":{control:"boolean",description:"For toggle buttons (on/off state)"}},args:{children:"Click me"},decorators:[e=>(0,a.jsx)("div",{style:{padding:"2rem",background:"var(--ui-color-background)",color:"var(--ui-color-text-primary)"},children:(0,a.jsx)(e,{})})]};let o={args:{children:"Unstyled Button"}},t={args:{type:"submit",children:"Submit Form"}},i={args:{disabled:!0,children:"Disabled"}},n={name:"Disclosure (expanded)",args:{"aria-expanded":!0,"aria-haspopup":"menu",children:"☰ Menu (open)"}},d={name:"Disclosure (collapsed)",args:{"aria-expanded":!1,"aria-haspopup":"menu",children:"☰ Menu (closed)"}},c={name:"Toggle (pressed)",args:{"aria-pressed":!0,children:"✔ Bold"}},l={name:"Toggle (unpressed)",args:{"aria-pressed":!1,children:"Bold"}},p={args:{"aria-label":"Close dialog",children:"✕"}},u={args:{"aria-busy":!0,"aria-disabled":!0,children:"Loading…"}},m={args:{children:"Press me",onPress:()=>alert("Button pressed!")}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Unstyled Button'
  }
}`,...o.parameters?.docs?.source},description:{story:"Bare button with no styling — just native HTML and ARIA.",...o.parameters?.docs?.description}}},t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'submit',
    children: 'Submit Form'
  }
}`,...t.parameters?.docs?.source},description:{story:'Button with type="submit" for form submission.',...t.parameters?.docs?.description}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    children: 'Disabled'
  }
}`,...i.parameters?.docs?.source},description:{story:"Disabled button — both native disabled and aria-disabled are set.",...i.parameters?.docs?.description}}},n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'Disclosure (expanded)',
  args: {
    'aria-expanded': true,
    'aria-haspopup': 'menu',
    children: '☰ Menu (open)'
  }
}`,...n.parameters?.docs?.source},description:{story:`Button that controls a disclosure widget (e.g., dropdown menu).\r
aria-expanded toggles between true/false.`,...n.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Disclosure (collapsed)',
  args: {
    'aria-expanded': false,
    'aria-haspopup': 'menu',
    children: '☰ Menu (closed)'
  }
}`,...d.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Toggle (pressed)',
  args: {
    'aria-pressed': true,
    children: '✔ Bold'
  }
}`,...c.parameters?.docs?.source},description:{story:`Toggle button with aria-pressed.\r
Useful for buttons that turn features on/off.`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Toggle (unpressed)',
  args: {
    'aria-pressed': false,
    children: 'Bold'
  }
}`,...l.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Close dialog',
    children: '✕'
  }
}`,...p.parameters?.docs?.source},description:{story:"Button with aria-label for icon-only buttons.",...p.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-busy': true,
    'aria-disabled': true,
    children: 'Loading…'
  }
}`,...u.parameters?.docs?.source},description:{story:`Busy button with aria-busy and aria-disabled.\r
No spinner — just the ARIA state. Use LoadingButton for visual spinner.`,...u.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Press me',
    // eslint-disable-next-line no-alert
    onPress: () => alert('Button pressed!')
  }
}`,...m.parameters?.docs?.source},description:{story:"Button that shows press feedback via onPress handler.",...m.parameters?.docs?.description}}},r.d(s,{},{Busy:u,Default:o,Disabled:i,DisclosureCollapsed:d,DisclosureExpanded:n,IconButtonWithLabel:p,Submit:t,TogglePressed:c,ToggleUnpressed:l,WithPressHandler:m,__namedExportsOrder:["Default","Submit","Disabled","DisclosureExpanded","DisclosureCollapsed","TogglePressed","ToggleUnpressed","IconButtonWithLabel","Busy","WithPressHandler"]})}}]);