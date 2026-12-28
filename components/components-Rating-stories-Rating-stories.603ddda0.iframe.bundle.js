"use strict";(globalThis.rspackChunkui_components||=[]).push([["dr"],{"./src/components/Rating/stories/Rating.stories.tsx"(e,r,a){a.r(r);var s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=a("./src/components/GridLayout/GridLayout.tsx"),i=a("./src/components/Button/Button.tsx"),l=a("./src/landmarks/Form/Form.tsx"),d=a("./stories/support/Examples.tsx"),n=a("../ui-base/src/hooks/useFormField/useFormField.ts"),c=a("../ui-base/src/components/BaseRating/internal/ratingValues.ts"),m=a("./src/components/Rating/Rating.tsx");r.default={title:"Components/Rating",component:m.G,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"]},max:{control:{type:"number",min:0,max:100}},step:{control:"number"},disabled:{control:"boolean"},readOnly:{control:"boolean"}}};let u={name:"Rating sizes",parameters:{controls:{disable:!0}},render:()=>(0,s.jsx)(d.J,{children:d.L.map(e=>(0,s.jsx)(d.R,{title:d.h(e),children:(0,s.jsx)(m.G,{size:e,"aria-label":"Rate the delivery",max:5,step:.5,defaultValue:3.5})},e))})},p={args:{"aria-label":"Product rating",defaultValue:3,max:5,size:"md"}},g={args:{"aria-label":"Small rating",defaultValue:4,max:5,size:"sm"}},b={args:{"aria-label":"Half-star rating",defaultValue:3.5,step:.5,size:"lg"},parameters:{docs:{description:{story:"Click or tap either half of a star. Arrow keys move by half a star; Page Up and Page Down move by two rating steps, or one star."}}}},h={args:{"aria-label":"Service rating",defaultValue:3.5,max:4.2,step:.5},parameters:{docs:{description:{story:"Press End to select 4.2. The next decrease selects 4."}}}},x={args:{...b.args,dir:"rtl"},parameters:{docs:{description:{story:"In RTL, the right half selects the lower fractional value. Right/Up arrows increase the slider value."}}}},f={args:{...b.args,dir:"ltr",style:{direction:"rtl"}},parameters:{docs:{description:{story:"Effective CSS direction controls fractional selection and paint, including when it overrides HTML dir."}}}},v={args:{"aria-label":"Large rating",defaultValue:2,max:5,size:"lg"}},S={args:{"aria-label":"Read-only rating",value:4,max:5,readOnly:!0,size:"md"}},y={args:{"aria-label":"Disabled rating",value:3,max:5,disabled:!0,size:"md"}};function FieldCompositionTemplate(){let[e,r]=(0,t.useState)(0),a=n.W({error:0===e?"Choose a rating before continuing.":void 0});return(0,s.jsxs)(o.J,{justifyItems:"start",gap:"xs",children:[(0,s.jsx)("span",{...a.groupLabelProps,children:"Product rating"}),(0,s.jsx)(m.G,{...a.groupProps,"aria-invalid":a.hasError||void 0,value:e,onChange:r}),a.errorMessage?(0,s.jsx)("span",{...a.errorProps,children:a.errorMessage}):null]})}let F={render:()=>(0,s.jsx)(FieldCompositionTemplate,{}),parameters:{docs:{description:{story:"Use `useFormField.groupProps` to name and describe the slider, and `field.hasError` to set its invalid state."}}}};function ReviewForm(){let[e,r]=(0,t.useState)();return(0,s.jsx)(l.l,{label:"Product review",onSubmit:e=>{e.preventDefault();let a=new FormData(e.currentTarget).get("score");r("string"==typeof a?a:void 0)},onReset:()=>r(void 0),children:(0,s.jsxs)(o.J,{justifyItems:"start",gap:"xs",children:[(0,s.jsx)(m.G,{"aria-label":"Product rating",name:"score",defaultValue:2.5,step:.5}),(0,s.jsx)(i.$,{type:"submit",children:"Submit rating"}),(0,s.jsx)(i.$,{type:"reset",children:"Reset rating"}),void 0!==e&&(0,s.jsxs)("output",{children:["Submitted rating ",e]})]})})}let j={render:()=>(0,s.jsx)(ReviewForm,{})};function ControlledTemplate({defaultValue:e=3,value:r=e,onChange:a,...o}){let[i,l]=(0,t.useState)(r),{max:d,step:n}=c.g(o.max??5,o.step??1),u=c.t(i,n,d),[p,g]=(0,t.useState)(r);function handleChange(e){l(e),a?.(e)}return Object.is(p,r)||(g(r),l(r)),(0,s.jsxs)("div",{children:[(0,s.jsx)(m.G,{...o,value:i,onChange:handleChange}),(0,s.jsxs)("p",{style:{marginTop:8},children:["Rating: ",u," / ",d]})]})}let R={args:{"aria-label":"Controlled rating",value:3,max:5,size:"lg"},render:e=>(0,s.jsx)(ControlledTemplate,{...e})},k={args:p.args,globals:{theme:"light"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]},C={args:p.args,globals:{theme:"dark"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Rating sizes',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleGrid>
      {sizes.map((size) => (
        <Example key={size} title={exampleLabel(size)}>
          <Rating size={size} aria-label="Rate the delivery" max={5} step={0.5} defaultValue={3.5} />
        </Example>
      ))}
    </ExampleGrid>
  ),
}`,...u.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Product rating',
    defaultValue: 3,
    max: 5,
    size: 'md',
  },
}`,...p.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Small rating',
    defaultValue: 4,
    max: 5,
    size: 'sm',
  },
}`,...g.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Half-star rating',
    defaultValue: 3.5,
    step: 0.5,
    size: 'lg',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Click or tap either half of a star. Arrow keys move by half a star; Page Up and Page Down move by two rating steps, or one star.',
      },
    },
  },
}`,...b.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Service rating',
    defaultValue: 3.5,
    max: 4.2,
    step: 0.5,
  },
  parameters: {
    docs: {
      description: { story: 'Press End to select 4.2. The next decrease selects 4.' },
    },
  },
}`,...h.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: { ...HalfStars.args, dir: 'rtl' },
  parameters: {
    docs: {
      description: {
        story: 'In RTL, the right half selects the lower fractional value. Right/Up arrows increase the slider value.',
      },
    },
  },
}`,...x.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: { ...HalfStars.args, dir: 'ltr', style: { direction: 'rtl' } },
  parameters: {
    docs: {
      description: {
        story: 'Effective CSS direction controls fractional selection and paint, including when it overrides HTML dir.',
      },
    },
  },
}`,...f.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Large rating',
    defaultValue: 2,
    max: 5,
    size: 'lg',
  },
}`,...v.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Read-only rating',
    value: 4,
    max: 5,
    readOnly: true,
    size: 'md',
  },
}`,...S.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Disabled rating',
    value: 3,
    max: 5,
    disabled: true,
    size: 'md',
  },
}`,...y.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => <FieldCompositionTemplate />,
  parameters: {
    docs: {
      description: {
        story:
          'Use \`useFormField.groupProps\` to name and describe the slider, and \`field.hasError\` to set its invalid state.',
      },
    },
  },
}`,...F.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => <ReviewForm />,
}`,...j.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Controlled rating',
    value: 3,
    max: 5,
    size: 'lg',
  },
  render: (args) => <ControlledTemplate {...args} />,
}`,...R.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: Default.args,
  globals: { theme: 'light' },
  decorators: [
    (Story: StoryFn) => (
      <div
        data-theme="light"
        style={{ padding: '1.5rem', background: 'var(--ui-color-background)', borderRadius: '0.5rem' }}
      >
        <Story />
      </div>
    ),
  ],
}`,...k.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: Default.args,
  globals: { theme: 'dark' },
  decorators: [
    (Story: StoryFn) => (
      <div
        data-theme="dark"
        style={{ padding: '1.5rem', background: 'var(--ui-color-background)', borderRadius: '0.5rem' }}
      >
        <Story />
      </div>
    ),
  ],
}`,...C.parameters?.docs?.source}}},a.d(r,{},{Controlled:R,DarkMode:C,Default:p,Disabled:y,FieldComposition:F,FormSubmission:j,FractionalMaximum:h,HalfStars:b,HalfStarsCSSDirection:f,HalfStarsRTL:x,Large:v,LightMode:k,ReadOnly:S,Showcase:u,Small:g,__namedExportsOrder:["Showcase","Default","Small","HalfStars","FractionalMaximum","HalfStarsRTL","HalfStarsCSSDirection","Large","ReadOnly","Disabled","FieldComposition","FormSubmission","Controlled","LightMode","DarkMode"]})},"../ui-base/src/hooks/useFormField/useFormField.ts"(e,r,a){var s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");function useFormField({id:e,helperText:r,error:a,"aria-describedby":t}){let o=(0,s.useId)(),i=e??o,l=!!a,d="string"==typeof a&&a.length>0?a:void 0,n=null!=d?`${i}-error`:void 0,c=null==r||l?void 0:`${i}-helper`,m=[t,n??c].filter(Boolean),u=m.length>0?m.join(" "):void 0;return{resolvedId:i,hasError:l,errorMessage:d,errorId:n,helperId:c,ariaDescribedby:u,labelProps:{htmlFor:i},groupLabelProps:{id:`${i}-label`},groupProps:{id:i,"aria-labelledby":`${i}-label`,"aria-describedby":u},controlProps:{id:i,"aria-describedby":u,"aria-invalid":!!l||void 0},errorProps:{id:n??`${i}-error`,role:"alert"},helperProps:{id:c??`${i}-helper`}}}a.d(r,{},{W:useFormField})},"./src/landmarks/Form/Form.tsx"(e,r,a){a.d(r,{l:()=>i});var s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),o=a("../ui-base/src/landmarks/BaseLandmarks.tsx");let i=a("../ui-base/src/utilities/forwardRef/index.ts").R(function FormRender({ref:e,variant:r="default",className:a,...i}){let l=t.A("form-XsukJBMdQo","card"===r?"formCard-cWMCqD8GSB":"",a);return(0,s.jsx)(o.I,{ref:e,className:l,...i})})}}]);