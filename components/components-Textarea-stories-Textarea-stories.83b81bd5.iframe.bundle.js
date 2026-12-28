/*! LICENSE: components-Textarea-stories-Textarea-stories.83b81bd5.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["qp"],{"./src/components/Textarea/stories/Textarea.stories.tsx"(e,a,l){l.r(a);var t=l("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=l("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=l("../ui-theme/dist/variables-js/colors.js"),o=l("./src/components/FlexLayout/FlexLayout.tsx"),d=l("./stories/support/Examples.tsx"),n=l("./src/landmarks/Form/Form.tsx"),c=l("./src/components/Button/Button.tsx"),m=l("./src/components/FormField/FormField.tsx"),u=l("./src/components/Label/Label.tsx"),p=l("./src/components/Textarea/Textarea.tsx");a.default={title:"Components/Textarea",component:p.T,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"],description:"Typography and padding; rows controls the native visible line count independently.",table:{defaultValue:{summary:"md"}}},disabled:{control:"boolean",description:"Disables the textarea",table:{defaultValue:{summary:"false"}}},required:{control:"boolean",description:"Marks the field as required",table:{defaultValue:{summary:"false"}}},readOnly:{control:"boolean",description:"Makes the field read-only",table:{defaultValue:{summary:"false"}}},fullWidth:{control:"boolean",description:"Stretches textarea to fill its container",table:{defaultValue:{summary:"false"}}},maxLength:{control:{type:"number",min:1,step:1},description:"Character limit used by the counter"},showCount:{control:"boolean",description:"Shows character count",table:{defaultValue:{summary:"false"}}},"aria-invalid":{control:"boolean"},placeholder:{control:"text",description:"Placeholder text"}},args:{"aria-label":"Label",id:"textarea-demo",maxLength:280,placeholder:"Placeholder"}};let h={name:"Writing and reviewing notes",parameters:{controls:{disable:!0}},render:()=>(0,t.jsxs)(d.J,{children:[(0,t.jsx)(d.R,{title:"Short note",children:(0,t.jsx)(p.T,{size:"sm",rows:2,"aria-label":"Packing note",placeholder:"Leave with the concierge",fullWidth:!0})}),(0,t.jsx)(d.R,{title:"Comment with a limit",children:(0,t.jsx)(p.T,{size:"md",rows:4,"aria-label":"Order comment",maxLength:80,showCount:!0,fullWidth:!0})}),(0,t.jsx)(d.R,{title:"Read-only message",children:(0,t.jsx)(p.T,{size:"lg",rows:4,"aria-label":"Carrier note",readOnly:!0,defaultValue:"Delivery scheduled for Thursday.",fullWidth:!0})})]})},g={args:{"aria-label":"Bio",placeholder:"Tell us about yourself..."}},x={parameters:{controls:{exclude:["id","aria-label"]}},name:"With helper text",args:{placeholder:"Describe the issue..."},render:e=>(0,t.jsx)(m.z,{disabled:e.disabled,readOnly:e.readOnly,required:e.required,"aria-invalid":e["aria-invalid"],title:()=>"Description",helper:()=>"Be as detailed as possible.",control:({controlProps:a})=>(0,t.jsx)(p.T,{...e,...a})})},b={parameters:{controls:{exclude:["id","aria-label"]}},name:"With error message",args:{"aria-invalid":!0,required:!0},render:e=>(0,t.jsx)(m.z,{disabled:e.disabled,readOnly:e.readOnly,required:e.required,"aria-invalid":e["aria-invalid"],title:()=>"Comments",status:()=>"This field is required.",statusTone:"error",control:({controlProps:a})=>(0,t.jsx)(p.T,{...e,...a})})},f={parameters:{controls:{exclude:["id","aria-label"]}},name:"Error (styling only)",args:{"aria-invalid":!0},render:e=>(0,t.jsx)(m.z,{disabled:e.disabled,readOnly:e.readOnly,required:e.required,"aria-invalid":e["aria-invalid"],title:()=>"Notes",control:({controlProps:a})=>(0,t.jsx)(p.T,{...e,...a})})},y={args:{"aria-label":"Locked field",disabled:!0,defaultValue:"Cannot change this"}},v={args:{"aria-label":"Terms",readOnly:!0,defaultValue:"These terms cannot be edited."}},k={args:{"aria-label":"Feedback",required:!0,placeholder:"Your feedback..."}},j={name:"With character count",args:{"aria-label":"Tweet",showCount:!0,maxLength:280,placeholder:"What's happening?"}};function NativeTextareaEditExample(){let e=(0,s.useRef)(null);return(0,t.jsxs)(n.l,{label:"Feedback",onSubmit:e=>e.preventDefault(),children:[(0,t.jsx)(p.T,{ref:e,name:"feedback","aria-label":"Feedback text",defaultValue:"Feedback",showCount:!0,maxLength:80}),(0,t.jsx)(c.$,{onClick:()=>{e.current&&(e.current.value="Draft feedback")},children:"Set feedback through the native ref"}),(0,t.jsx)(c.$,{type:"reset",children:"Reset feedback"})]})}let S={parameters:{controls:{disable:!0}},render:()=>(0,t.jsx)(NativeTextareaEditExample,{})},T={args:{size:"sm","aria-label":"Small",placeholder:"Small textarea"}},w={args:{size:"md","aria-label":"Medium",placeholder:"Medium textarea"}},L={args:{size:"lg","aria-label":"Large",placeholder:"Large textarea"}},D={name:"All sizes",parameters:{controls:{disable:!0},docs:{description:{story:"All three sizes use the same three native rows. Size selects typography and padding; callers can set rows separately."}}},render:function SizeExamples(){let e=(0,s.useId)();return(0,t.jsx)("div",{style:{display:"flex",flexDirection:"column",gap:"1rem",width:"320px"},children:["sm","md","lg"].map(a=>(0,t.jsxs)("div",{children:[(0,t.jsxs)(u.J,{htmlFor:`${e}-${a}`,children:[a," / 3 rows"]}),(0,t.jsx)(p.T,{size:a,rows:3,placeholder:"Notes",id:`${e}-${a}`})]},a))})}},F={name:"Full width",args:{"aria-label":"Full-width textarea",fullWidth:!0,placeholder:"Fills its container"}},LightAndDark=()=>(0,t.jsxs)(o.A,{gap:"2xl",wrap:!0,children:[(0,t.jsxs)("div",{"data-theme":"light",style:{padding:"2rem",background:"#ffffff",color:"#111827",borderRadius:"8px",display:"flex",flexDirection:"column",gap:"1rem",minWidth:"280px"},children:[(0,t.jsx)("span",{style:{fontWeight:600,marginBottom:"0.5rem"},children:"Light"}),(0,t.jsx)(p.T,{"aria-label":"Default",placeholder:"Placeholder",id:"ld-light-1"}),(0,t.jsxs)(o.A,{direction:"column",gap:"3xs",children:[(0,t.jsx)(p.T,{"aria-label":"With helper",id:"ld-light-2","aria-describedby":"ld-light-2-helper"}),(0,t.jsx)("span",{id:"ld-light-2-helper",style:{fontSize:"0.875rem",color:i.UQ},children:"Helper text"})]}),(0,t.jsxs)(o.A,{direction:"column",gap:"3xs",children:[(0,t.jsx)(p.T,{"aria-label":"Error","aria-invalid":!0,id:"ld-light-3","aria-describedby":"ld-light-3-error"}),(0,t.jsx)("span",{id:"ld-light-3-error",role:"alert",style:{fontSize:"0.875rem",color:"var(--ui-color-error-text)"},children:"Something went wrong."})]}),(0,t.jsx)(p.T,{"aria-label":"Disabled",disabled:!0,defaultValue:"Cannot edit",id:"ld-light-4"})]}),(0,t.jsxs)("div",{"data-theme":"dark",style:{padding:"2rem",background:"#111827",color:"#f9fafb",borderRadius:"8px",display:"flex",flexDirection:"column",gap:"1rem",minWidth:"280px"},children:[(0,t.jsx)("span",{style:{fontWeight:600,marginBottom:"0.5rem"},children:"Dark"}),(0,t.jsx)(p.T,{"aria-label":"Default",placeholder:"Placeholder",id:"ld-dark-1"}),(0,t.jsxs)(o.A,{direction:"column",gap:"3xs",children:[(0,t.jsx)(p.T,{"aria-label":"With helper",id:"ld-dark-2","aria-describedby":"ld-dark-2-helper"}),(0,t.jsx)("span",{id:"ld-dark-2-helper",style:{fontSize:"0.875rem",color:i.UQ},children:"Helper text"})]}),(0,t.jsxs)(o.A,{direction:"column",gap:"3xs",children:[(0,t.jsx)(p.T,{"aria-label":"Error","aria-invalid":!0,id:"ld-dark-3","aria-describedby":"ld-dark-3-error"}),(0,t.jsx)("span",{id:"ld-dark-3-error",role:"alert",style:{fontSize:"0.875rem",color:"var(--ui-color-error-text)"},children:"Something went wrong."})]}),(0,t.jsx)(p.T,{"aria-label":"Disabled",disabled:!0,defaultValue:"Cannot edit",id:"ld-dark-4"})]})]});LightAndDark.storyName="Light & Dark",LightAndDark.parameters={controls:{disable:!0}};let W={args:g.args,globals:{theme:"light"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]},z={args:g.args,globals:{theme:"dark"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Writing and reviewing notes',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleGrid>
      <Example title="Short note">
        <Textarea size="sm" rows={2} aria-label="Packing note" placeholder="Leave with the concierge" fullWidth />
      </Example>
      <Example title="Comment with a limit">
        <Textarea size="md" rows={4} aria-label="Order comment" maxLength={80} showCount fullWidth />
      </Example>
      <Example title="Read-only message">
        <Textarea
          size="lg"
          rows={4}
          aria-label="Carrier note"
          readOnly
          defaultValue="Delivery scheduled for Thursday."
          fullWidth
        />
      </Example>
    </ExampleGrid>
  ),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: { 'aria-label': 'Bio', placeholder: 'Tell us about yourself...' },
}`,...g.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { exclude: ['id', 'aria-label'] } },
  name: 'With helper text',
  args: { placeholder: 'Describe the issue...' },
  render: (args) => (
    <FormField
      disabled={args.disabled}
      readOnly={args.readOnly}
      required={args.required}
      aria-invalid={args['aria-invalid']}
      title={() => 'Description'}
      helper={() => 'Be as detailed as possible.'}
      control={({ controlProps }) => <Textarea {...args} {...controlProps} />}
    />
  ),
}`,...x.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { exclude: ['id', 'aria-label'] } },
  name: 'With error message',
  args: { 'aria-invalid': true, required: true },
  render: (args) => (
    <FormField
      disabled={args.disabled}
      readOnly={args.readOnly}
      required={args.required}
      aria-invalid={args['aria-invalid']}
      title={() => 'Comments'}
      status={() => 'This field is required.'}
      statusTone="error"
      control={({ controlProps }) => <Textarea {...args} {...controlProps} />}
    />
  ),
}`,...b.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { exclude: ['id', 'aria-label'] } },
  name: 'Error (styling only)',
  args: { 'aria-invalid': true },
  render: (args) => (
    <FormField
      disabled={args.disabled}
      readOnly={args.readOnly}
      required={args.required}
      aria-invalid={args['aria-invalid']}
      title={() => 'Notes'}
      control={({ controlProps }) => <Textarea {...args} {...controlProps} />}
    />
  ),
}`,...f.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: { 'aria-label': 'Locked field', disabled: true, defaultValue: 'Cannot change this' },
}`,...y.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: { 'aria-label': 'Terms', readOnly: true, defaultValue: 'These terms cannot be edited.' },
}`,...v.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: { 'aria-label': 'Feedback', required: true, placeholder: 'Your feedback...' },
}`,...k.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'With character count',
  args: { 'aria-label': 'Tweet', showCount: true, maxLength: 280, placeholder: "What's happening?" },
}`,...j.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => <NativeTextareaEditExample />,
}`,...S.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:"{ args: { size: 'sm', 'aria-label': 'Small', placeholder: 'Small textarea' } }",...T.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:"{ args: { size: 'md', 'aria-label': 'Medium', placeholder: 'Medium textarea' } }",...w.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:"{ args: { size: 'lg', 'aria-label': 'Large', placeholder: 'Large textarea' } }",...L.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'All sizes',
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          'All three sizes use the same three native rows. Size selects typography and padding; callers can set rows separately.',
      },
    },
  },
  render: function SizeExamples() {
    const id = useId();
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '320px' }}>
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <div key={size}>
            <Label htmlFor={\`$\{id}-$\{size}\`}>{size} / 3 rows</Label>
            <Textarea size={size} rows={3} placeholder="Notes" id={\`$\{id}-$\{size}\`} />
          </div>
        ))}
      </div>
    );
  },
}`,...D.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Full width',
  args: { 'aria-label': 'Full-width textarea', fullWidth: true, placeholder: 'Fills its container' },
}`,...F.parameters?.docs?.source}}},LightAndDark.parameters={...LightAndDark.parameters,docs:{...LightAndDark.parameters?.docs,source:{originalSource:`() => (
  <FlexLayout gap="2xl" wrap>
    <div
      data-theme="light"
      style={{
        padding: '2rem',
        background: '#ffffff',
        color: '#111827',
        borderRadius: '8px',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        minWidth: '280px',
      }}
    >
      <span style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Light</span>
      <Textarea aria-label="Default" placeholder="Placeholder" id="ld-light-1" />
      <FlexLayout direction="column" gap="3xs">
        <Textarea aria-label="With helper" id="ld-light-2" aria-describedby="ld-light-2-helper" />
        <span id="ld-light-2-helper" style={{ fontSize: '0.875rem', color: colorTextSecondary }}>
          Helper text
        </span>
      </FlexLayout>
      <FlexLayout direction="column" gap="3xs">
        <Textarea aria-label="Error" aria-invalid id="ld-light-3" aria-describedby="ld-light-3-error" />
        <span id="ld-light-3-error" role="alert" style={{ fontSize: '0.875rem', color: 'var(--ui-color-error-text)' }}>
          Something went wrong.
        </span>
      </FlexLayout>
      <Textarea aria-label="Disabled" disabled defaultValue="Cannot edit" id="ld-light-4" />
    </div>
    <div
      data-theme="dark"
      style={{
        padding: '2rem',
        background: '#111827',
        color: '#f9fafb',
        borderRadius: '8px',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        minWidth: '280px',
      }}
    >
      <span style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Dark</span>
      <Textarea aria-label="Default" placeholder="Placeholder" id="ld-dark-1" />
      <FlexLayout direction="column" gap="3xs">
        <Textarea aria-label="With helper" id="ld-dark-2" aria-describedby="ld-dark-2-helper" />
        <span id="ld-dark-2-helper" style={{ fontSize: '0.875rem', color: colorTextSecondary }}>
          Helper text
        </span>
      </FlexLayout>
      <FlexLayout direction="column" gap="3xs">
        <Textarea aria-label="Error" aria-invalid id="ld-dark-3" aria-describedby="ld-dark-3-error" />
        <span id="ld-dark-3-error" role="alert" style={{ fontSize: '0.875rem', color: 'var(--ui-color-error-text)' }}>
          Something went wrong.
        </span>
      </FlexLayout>
      <Textarea aria-label="Disabled" disabled defaultValue="Cannot edit" id="ld-dark-4" />
    </div>
  </FlexLayout>
)`,...LightAndDark.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source}}},l.d(a,{},{AllSizes:D,DarkMode:z,Default:g,Disabled:y,ErrorStylingOnly:f,FullWidth:F,Large:L,LightAndDark:LightAndDark,LightMode:W,Medium:w,NativeRefEdit:S,ReadOnly:v,Required:k,Showcase:h,Small:T,WithCharacterCount:j,WithError:b,WithHelperText:x,__namedExportsOrder:["Showcase","Default","WithHelperText","WithError","ErrorStylingOnly","Disabled","ReadOnly","Required","WithCharacterCount","NativeRefEdit","Small","Medium","Large","AllSizes","FullWidth","LightAndDark","LightMode","DarkMode"]})},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,l,t="";if("string"==typeof e||"number"==typeof e)t+=e;else if("object"==typeof e)if(Array.isArray(e)){var s=e.length;for(a=0;a<s;a++)e[a]&&(l=r(e[a]))&&(t&&(t+=" "),t+=l)}else for(l in e)e[l]&&(t&&(t+=" "),t+=l);return t}a.A=function clsx(){for(var e,a,l=0,t="",s=arguments.length;l<s;l++)(e=arguments[l])&&(a=r(e))&&(t&&(t+=" "),t+=a);return t}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,l){var t=l("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=Symbol.for("react.element"),i=Symbol.for("react.fragment"),o=Object.prototype.hasOwnProperty,d=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,n={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,l){var t,i={},c=null,m=null;for(t in void 0!==l&&(c=""+l),void 0!==a.key&&(c=""+a.key),void 0!==a.ref&&(m=a.ref),a)o.call(a,t)&&!n.hasOwnProperty(t)&&(i[t]=a[t]);if(e&&e.defaultProps)for(t in a=e.defaultProps)void 0===i[t]&&(i[t]=a[t]);return{$$typeof:s,type:e,key:c,ref:m,props:i,_owner:d.current}}a.Fragment=i,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,l){e.exports=l("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/components/BaseLabel/BaseLabel.tsx"(e,a,l){l.d(a,{y:()=>i});var t=l("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=l("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");let i=l("../ui-base/src/utilities/forwardRef/index.ts").R(function BaseLabelRender({ref:e,htmlFor:a,children:l,required:i=!1,requiredIndicator:o,description:d,descriptionId:n,id:c,className:m,style:u,"data-part":p}){let h=s.A("label-ABj5ogmAuk",m);return(0,t.jsxs)("label",{ref:e,htmlFor:a,id:c,className:h,style:u,"data-part":p,children:[(0,t.jsxs)("span",{className:"text-CrwPd8JCAc",children:[l,i&&(0,t.jsx)("span",{className:"requiredIndicator-CtALPwX2ID","data-part":"required-indicator","aria-hidden":"true",children:null!=o?o():"*"})]}),null!=d&&(0,t.jsx)("span",{id:n,className:"description-PlbKciNvs3","data-part":"description",children:d()})]})})},"../ui-base/src/hooks/useFormField/internal/useAccessibleNameWarning.ts"(e,a,l){var t=l("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=l("../ui-base/src/utilities/composeRefs/index.ts");function useAccessibleNameWarning(e,a,{id:l,ariaLabel:i,ariaLabelledby:o,ownedControlRefs:d},n){let c=(0,t.useRef)(null);return s.C(a,()=>c.current,[]),(0,t.useEffect)(function warnOnMissingAccessibleName(){},[e,l,i,o,n,d]),c}l.d(a,{},{T:useAccessibleNameWarning})},"../ui-base/src/internal/forms/ariaInvalid.ts"(e,a,l){function isAriaInvalid(e){return null!=e&&!1!==e&&"false"!==e}l.d(a,{},{J:isAriaInvalid})}}]);