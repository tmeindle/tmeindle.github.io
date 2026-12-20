"use strict";(globalThis.rspackChunkui_components||=[]).push([[2],{"./src/components/Rating/Rating.stories.tsx"(e,r,a){a.r(r);var s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=a("./.storybook/Examples.tsx"),i=a("../ui-base/src/hooks/useFormField/useFormField.ts"),n=a("./src/components/Rating/Rating.tsx");r.default={title:"Components/Rating",component:n.G,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"]},max:{control:{type:"number",min:0,max:100}},step:{control:"number"},disabled:{control:"boolean"},readOnly:{control:"boolean"}}};let d={name:"Rating sizes",parameters:{controls:{disable:!0}},render:()=>(0,s.jsx)(o.J,{children:o.L.map(e=>(0,s.jsx)(o.R,{title:o.h(e),children:(0,s.jsx)(n.G,{size:e,"aria-label":"Rate the delivery",max:5,step:.5,defaultValue:3.5})},e))})},l={args:{"aria-label":"Product rating",defaultValue:3,max:5,size:"md"}},c={args:{"aria-label":"Small rating",defaultValue:4,max:5,size:"sm"}},m={args:{"aria-label":"Half-star rating",defaultValue:3.5,step:.5,size:"lg"},parameters:{docs:{description:{story:"Click or tap either half of a star. Arrow keys move by half a star; Page Up and Page Down move by two rating steps, or one star."}}}},u={args:{"aria-label":"Service rating",defaultValue:3.5,max:4.2,step:.5},parameters:{docs:{description:{story:"Press End to select 4.2. The next decrease selects 4."}}}},p={args:{...m.args,dir:"rtl"},parameters:{docs:{description:{story:"In RTL, the right half selects the lower fractional value. Right/Up arrows increase the slider value."}}}},g={args:{...m.args,dir:"ltr",style:{direction:"rtl"}},parameters:{docs:{description:{story:"Effective CSS direction controls fractional selection and paint, including when it overrides HTML dir."}}}},b={args:{"aria-label":"Large rating",defaultValue:2,max:5,size:"lg"}},h={args:{"aria-label":"Read-only rating",value:4,max:5,readOnly:!0,size:"md"}},f={args:{"aria-label":"Disabled rating",value:3,max:5,disabled:!0,size:"md"}};function FieldCompositionTemplate(){let e=i.W({error:"Choose a rating before continuing."});return(0,s.jsxs)("div",{style:{display:"grid",justifyItems:"start",gap:"0.5rem"},children:[(0,s.jsx)("span",{...e.groupLabelProps,children:"Product rating"}),(0,s.jsx)(n.G,{...e.groupProps,"aria-invalid":e.hasError||void 0,defaultValue:3}),e.errorMessage?(0,s.jsx)("span",{...e.errorProps,children:e.errorMessage}):null]})}let y={render:()=>(0,s.jsx)(FieldCompositionTemplate,{}),parameters:{docs:{description:{story:"Use `useFormField.groupProps` to name and describe the slider, and `field.hasError` to set its invalid state."}}}};function ControlledTemplate({defaultValue:e=3,value:r=e,onChange:a,...o}){let[i,d]=(0,t.useState)(r),[l,c]=(0,t.useState)(r);function handleChange(e){d(e),a?.(e)}return Object.is(l,r)||(c(r),d(r)),(0,s.jsxs)("div",{children:[(0,s.jsx)(n.G,{...o,value:i,onChange:handleChange}),(0,s.jsxs)("p",{style:{marginTop:8},children:["Rating: ",i," / ",o.max??5]})]})}let v={args:{"aria-label":"Controlled rating",value:3,max:5,size:"lg"},render:e=>(0,s.jsx)(ControlledTemplate,{...e})},x={args:l.args,globals:{theme:"light"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]},S={args:l.args,globals:{theme:"dark"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Rating sizes',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleGrid>\r
      {sizes.map(size => <Example key={size} title={exampleLabel(size)}>\r
          <Rating size={size} aria-label="Rate the delivery" max={5} step={0.5} defaultValue={3.5} />\r
        </Example>)}\r
    </ExampleGrid>
}`,...d.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Product rating',
    defaultValue: 3,
    max: 5,
    size: 'md'
  }
}`,...l.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Small rating',
    defaultValue: 4,
    max: 5,
    size: 'sm'
  }
}`,...c.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Half-star rating',
    defaultValue: 3.5,
    step: 0.5,
    size: 'lg'
  },
  parameters: {
    docs: {
      description: {
        story: 'Click or tap either half of a star. Arrow keys move by half a star; Page Up and Page Down move by two rating steps, or one star.'
      }
    }
  }
}`,...m.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Service rating',
    defaultValue: 3.5,
    max: 4.2,
    step: 0.5
  },
  parameters: {
    docs: {
      description: {
        story: 'Press End to select 4.2. The next decrease selects 4.'
      }
    }
  }
}`,...u.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    ...HalfStars.args,
    dir: 'rtl'
  },
  parameters: {
    docs: {
      description: {
        story: 'In RTL, the right half selects the lower fractional value. Right/Up arrows increase the slider value.'
      }
    }
  }
}`,...p.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    ...HalfStars.args,
    dir: 'ltr',
    style: {
      direction: 'rtl'
    }
  },
  parameters: {
    docs: {
      description: {
        story: 'Effective CSS direction controls fractional selection and paint, including when it overrides HTML dir.'
      }
    }
  }
}`,...g.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Large rating',
    defaultValue: 2,
    max: 5,
    size: 'lg'
  }
}`,...b.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Read-only rating',
    value: 4,
    max: 5,
    readOnly: true,
    size: 'md'
  }
}`,...h.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Disabled rating',
    value: 3,
    max: 5,
    disabled: true,
    size: 'md'
  }
}`,...f.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <FieldCompositionTemplate />,
  parameters: {
    docs: {
      description: {
        story: 'Use \`useFormField.groupProps\` to name and describe the slider, and \`field.hasError\` to set its invalid state.'
      }
    }
  }
}`,...y.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Controlled rating',
    value: 3,
    max: 5,
    size: 'lg'
  },
  render: args => <ControlledTemplate {...args} />
}`,...v.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: Default.args,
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
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: Default.args,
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
}`,...S.parameters?.docs?.source}}},a.d(r,{},{Controlled:v,DarkMode:S,Default:l,Disabled:f,FieldComposition:y,FractionalMaximum:u,HalfStars:m,HalfStarsCSSDirection:g,HalfStarsRTL:p,Large:b,LightMode:x,ReadOnly:h,Showcase:d,Small:c,__namedExportsOrder:["Showcase","Default","Small","HalfStars","FractionalMaximum","HalfStarsRTL","HalfStarsCSSDirection","Large","ReadOnly","Disabled","FieldComposition","Controlled","LightMode","DarkMode"]})},"../ui-base/src/hooks/bindDocumentPointerListeners.ts"(e,r,a){var s=a("../ui-base/src/utilities/composedTree.ts");function bindDocumentPointerListeners(e,r,a=!1){for(let[t,o]of r)s.L(e,"addEventListener",[t,o,a]);let t=!0;return()=>{if(t)for(let[o,i]of(t=!1,r))s.L(e,"removeEventListener",[o,i,a])}}a.d(r,{},{V:bindDocumentPointerListeners})},"../ui-base/src/hooks/useFormField/useFormField.ts"(e,r,a){var s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");function useFormField({id:e,helperText:r,error:a,"aria-describedby":t}){let o=(0,s.useId)(),i=e??o,n=!!a,d="string"==typeof a&&a.length>0?a:void 0,l=null!=d?`${i}-error`:void 0,c=null==r||n?void 0:`${i}-helper`,m=[t,l??c].filter(Boolean),u=m.length>0?m.join(" "):void 0;return{resolvedId:i,hasError:n,errorMessage:d,errorId:l,helperId:c,ariaDescribedby:u,labelProps:{htmlFor:i},groupLabelProps:{id:`${i}-label`},groupProps:{id:i,"aria-labelledby":`${i}-label`,"aria-describedby":u},controlProps:{id:i,"aria-describedby":u,"aria-invalid":!!n||void 0},errorProps:{id:l??`${i}-error`,role:"alert"},helperProps:{id:c??`${i}-helper`}}}a.d(r,{},{W:useFormField})},"../ui-base/src/utilities/isComposingKeyboardEvent.ts"(e,r,a){function isComposingKeyboardEvent(e){let r="nativeEvent"in e?e.nativeEvent:e;return r.isComposing||229===r.keyCode}a.d(r,{},{f:isComposingKeyboardEvent})},"../ui-base/src/utilities/resolveKeyboardCommand.ts"(e,r,a){var s=a("../ui-base/src/utilities/isComposingKeyboardEvent.ts");function keyboardBindings(e,r){return e.map(e=>({key:e,modifiers:r,command:e}))}function plainAndShiftBindings(e){return[...keyboardBindings(e),...keyboardBindings(e,["Shift"])]}let t=plainAndShiftBindings(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"]),o=plainAndShiftBindings(["Enter"," "]),i=keyboardBindings(["Escape"]);function matchKeyboardCommand(e,r){let a="nativeEvent"in e?e.nativeEvent:e;if(!a.getModifierState?.("AltGraph"))return r.find(({key:r,modifiers:a})=>r===e.key&&e.altKey===(a?.includes("Alt")??!1)&&e.ctrlKey===(a?.includes("Control")??!1)&&e.metaKey===(a?.includes("Meta")??!1)&&e.shiftKey===(a?.includes("Shift")??!1))?.command}function resolveKeyboardCommand(e,r){let a="nativeEvent"in e?e.nativeEvent:e;if(e.defaultPrevented||a.defaultPrevented||s.f(e))return{kind:"ignored"};let t=matchKeyboardCommand(e,r);return void 0===t?{kind:"unbound"}:{kind:"command",command:t}}a.d(r,{},{E:keyboardBindings,F:[{key:"ContextMenu",command:"openContextMenu"},{key:"F10",modifiers:["Shift"],command:"openContextMenu"}],L:resolveKeyboardCommand,W:matchKeyboardCommand,_:t,j:o,m:i,y:[{key:"Tab",command:"tabForward"},{key:"Tab",modifiers:["Shift"],command:"tabBackward"}]})}}]);