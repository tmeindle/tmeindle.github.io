"use strict";(globalThis.rspackChunkui_base||=[]).push([["fz"],{"./src/base/BaseCheckbox/BaseCheckbox.stories.tsx"(e,a,r){r.r(a),r.d(a,{Checked:()=>d,Controlled:()=>n,Default:()=>o,Disabled:()=>p,DisabledChecked:()=>m,Indeterminate:()=>i,Uncontrolled:()=>b,WithLabel:()=>h,__namedExportsOrder:()=>u,default:()=>c});var s=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),l=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),t=r("./src/base/BaseCheckbox/BaseCheckbox.tsx");function ControlledExample({checked:e=!1,onChange:a,...r}){let[c,o]=(0,l.useState)(e),[d,i]=(0,l.useState)(e);return Object.is(d,e)||(i(e),o(e)),(0,s.jsx)(t.J,{...r,checked:c,onChange:e=>{o(e.currentTarget.checked),a?.(e)}})}var c={title:"Base/BaseCheckbox",component:t.J,tags:["autodocs"],argTypes:{checked:{control:"select",options:[!1,!0,"indeterminate"],description:"Checked state — supports boolean or indeterminate",table:{defaultValue:{summary:"false"}}},disabled:{control:"boolean",description:"Disables the checkbox (sets native disabled + aria-disabled)",table:{defaultValue:{summary:"false"}}},"aria-label":{control:"text",description:"Accessible label for the checkbox"},"aria-describedby":{control:"text",description:"ID of element describing the checkbox"}},args:{"aria-label":"Example checkbox"},decorators:[e=>(0,s.jsxs)("div",{className:"examples-tHGZ7zRNy2",children:[(0,s.jsx)("p",{children:"BaseCheckbox retains native appearance and intrinsic dimensions without theme styling."}),(0,s.jsx)(e,{})]})]};let o={args:{defaultChecked:!1,"aria-label":"Unstyled checkbox"}},d={args:{defaultChecked:!0,"aria-label":"Checked checkbox"}},i={render:e=>(0,s.jsx)(ControlledExample,{...e}),args:{checked:"indeterminate","aria-label":"Partially selected"}},n={render:e=>(0,s.jsx)(ControlledExample,{...e}),args:{checked:!1,"aria-label":"Controlled checkbox"}},p={args:{disabled:!0,"aria-label":"Disabled checkbox"}},m={name:"Disabled (checked)",args:{checked:!0,disabled:!0,"aria-label":"Disabled checked checkbox"}},b={render:()=>(0,s.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"0.75rem"},children:[(0,s.jsxs)("label",{style:{display:"flex",alignItems:"center",gap:"0.5rem"},children:[(0,s.jsx)(t.J,{defaultChecked:!1}),"Initially unchecked (uncontrolled)"]}),(0,s.jsxs)("label",{style:{display:"flex",alignItems:"center",gap:"0.5rem"},children:[(0,s.jsx)(t.J,{defaultChecked:!0}),"Initially checked (uncontrolled)"]})]})},h={render:e=>(0,s.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:"0.5rem"},children:[(0,s.jsx)(t.J,{...e,id:"with-label","aria-label":void 0}),(0,s.jsx)("label",{htmlFor:"with-label",children:"Accept terms and conditions"})]})},u=["Default","Checked","Indeterminate","Controlled","Disabled","DisabledChecked","Uncontrolled","WithLabel"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    defaultChecked: false,
    'aria-label': 'Unstyled checkbox'
  }
}`,...o.parameters?.docs?.source},description:{story:"Uncontrolled primitive with native appearance and intrinsic dimensions.",...o.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    defaultChecked: true,
    'aria-label': 'Checked checkbox'
  }
}`,...d.parameters?.docs?.source},description:{story:"Initially checked, interactive uncontrolled checkbox.",...d.parameters?.docs?.description}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: args => <ControlledExample {...args} />,
  args: {
    checked: 'indeterminate',
    'aria-label': 'Partially selected'
  }
}`,...i.parameters?.docs?.source},description:{story:'Indeterminate (tri-state) checkbox — used for "select all" patterns.',...i.parameters?.docs?.description}}},n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: args => <ControlledExample {...args} />,
  args: {
    checked: false,
    'aria-label': 'Controlled checkbox'
  }
}`,...n.parameters?.docs?.source},description:{story:"Controlled example that accepts the native boolean change proposal.",...n.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    'aria-label': 'Disabled checkbox'
  }
}`,...p.parameters?.docs?.source},description:{story:"Disabled checkbox.",...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Disabled (checked)',
  args: {
    checked: true,
    disabled: true,
    'aria-label': 'Disabled checked checkbox'
  }
}`,...m.parameters?.docs?.source},description:{story:"Disabled and checked.",...m.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem'
  }}>\r
      {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}\r
      <label style={{
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    }}>\r
        <BaseCheckbox defaultChecked={false} />\r
        Initially unchecked (uncontrolled)\r
      </label>\r
      {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}\r
      <label style={{
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    }}>\r
        <BaseCheckbox defaultChecked />\r
        Initially checked (uncontrolled)\r
      </label>\r
    </div>
}`,...b.parameters?.docs?.source},description:{story:"Uncontrolled — no `checked` or `onChange` props.\r\nReact and the browser own the state; `defaultChecked` sets the initial value.",...b.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  }}>\r
      <BaseCheckbox {...args} id="with-label" aria-label={undefined} />\r
      <label htmlFor="with-label">Accept terms and conditions</label>\r
    </div>
}`,...h.parameters?.docs?.source},description:{story:"Checkbox with a visible label via `<label>` association.",...h.parameters?.docs?.description}}}}}]);