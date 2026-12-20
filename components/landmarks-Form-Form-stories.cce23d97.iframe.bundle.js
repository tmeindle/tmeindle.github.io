"use strict";(globalThis.rspackChunkui_components||=[]).push([["uh"],{"./src/landmarks/Form/Form.stories.tsx"(e,t,a){a.r(t);var r=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),i=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),l=a("./.storybook/Examples.tsx"),n=a("./src/components/Button/Button.tsx"),s=a("./src/components/FormField/FormField.tsx"),o=a("./src/components/TextInput/TextInput.tsx"),d=a("./src/landmarks/Form/Form.tsx");t.default={title:"Landmarks/Form",component:d.l,tags:["autodocs"],parameters:{docs:{description:{component:"The Form landmark represents a form that provides input functionality. When given an accessible name (label or labelledBy), it becomes a navigable landmark."}}},argTypes:{variant:{control:"radio",options:["default","card"],description:"Visual variant",table:{defaultValue:{summary:"default"}}},label:{control:"text",description:"Accessible name for the form (via aria-label)"},labelledBy:{control:"text",description:"ID of element providing accessible name (via aria-labelledby)"}}};let m={name:"Plain and card forms",parameters:{controls:{disable:!0}},render:()=>(0,r.jsxs)(l.J,{children:[(0,r.jsx)(l.R,{title:"Plain form",children:(0,r.jsx)(WorkspaceNameForm,{variant:"default",initialName:"Shipping desk"})}),(0,r.jsx)(l.R,{title:"Card form",children:(0,r.jsx)(WorkspaceNameForm,{variant:"card",initialName:"Inventory team"})})]})};function WorkspaceNameForm({variant:e,initialName:t}){let a=(0,i.useId)(),[l,s]=(0,i.useState)("");return(0,r.jsxs)(d.l,{label:`${t} preferences`,variant:e,onSubmit:e=>{e.preventDefault();let t=new FormData(e.currentTarget).get("workspace");"string"==typeof t&&s(t)},children:[(0,r.jsxs)("div",{style:{display:"grid",gap:"0.25rem"},children:[(0,r.jsx)("label",{htmlFor:a,children:"Workspace name"}),(0,r.jsx)("input",{id:a,name:"workspace",defaultValue:t,required:!0})]}),(0,r.jsx)(n.$,{type:"submit",children:"Save name"}),(0,r.jsx)("output",{children:l&&`Saved as ${l}`})]})}let p={args:{label:"Contact form"},render:e=>(0,r.jsxs)(d.l,{...e,onSubmit:e=>e.preventDefault(),children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("label",{htmlFor:"name",style:{display:"block",marginBottom:"4px"},children:"Name"}),(0,r.jsx)("input",{id:"name",type:"text",style:{padding:"8px",width:"100%",maxWidth:"300px"}})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("label",{htmlFor:"email",style:{display:"block",marginBottom:"4px"},children:"Email"}),(0,r.jsx)("input",{id:"email",type:"email",style:{padding:"8px",width:"100%",maxWidth:"300px"}})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("label",{htmlFor:"message",style:{display:"block",marginBottom:"4px"},children:"Message"}),(0,r.jsx)("textarea",{id:"message",rows:4,style:{padding:"8px",width:"100%",maxWidth:"300px"}})]}),(0,r.jsx)("button",{type:"submit",style:{padding:"8px 16px",width:"fit-content"},children:"Submit"})]})},c={args:{label:"Sign in",variant:"card"},render:e=>(0,r.jsx)("div",{style:{padding:"24px",background:"#f5f5f5",color:"#111827",colorScheme:"light"},children:(0,r.jsxs)(d.l,{...e,style:{maxWidth:"400px"},onSubmit:e=>e.preventDefault(),children:[(0,r.jsx)("h2",{style:{margin:0},children:"Sign In"}),(0,r.jsxs)("div",{children:[(0,r.jsx)("label",{htmlFor:"card-email",style:{display:"block",marginBottom:"4px"},children:"Email"}),(0,r.jsx)("input",{id:"card-email",type:"email",style:{padding:"8px",width:"100%",boxSizing:"border-box"}})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("label",{htmlFor:"card-password",style:{display:"block",marginBottom:"4px"},children:"Password"}),(0,r.jsx)("input",{id:"card-password",type:"password",style:{padding:"8px",width:"100%",boxSizing:"border-box"}})]}),(0,r.jsx)("button",{type:"submit",style:{padding:"10px 20px"},children:"Sign In"})]})})},u={name:"With Heading (labelledBy)",render:()=>(0,r.jsxs)(d.l,{labelledBy:"registration-heading",onSubmit:e=>e.preventDefault(),children:[(0,r.jsx)("h2",{id:"registration-heading",style:{margin:0},children:"Create Account"}),(0,r.jsxs)("div",{children:[(0,r.jsx)("label",{htmlFor:"reg-name",style:{display:"block",marginBottom:"4px"},children:"Full Name"}),(0,r.jsx)("input",{id:"reg-name",type:"text",style:{padding:"8px",width:"300px"}})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("label",{htmlFor:"reg-email",style:{display:"block",marginBottom:"4px"},children:"Email"}),(0,r.jsx)("input",{id:"reg-email",type:"email",style:{padding:"8px",width:"300px"}})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("label",{htmlFor:"reg-password",style:{display:"block",marginBottom:"4px"},children:"Password"}),(0,r.jsx)("input",{id:"reg-password",type:"password",style:{padding:"8px",width:"300px"}})]}),(0,r.jsx)("button",{type:"submit",style:{padding:"10px 20px",width:"fit-content"},children:"Create Account"})]})},x={name:"Inline Subscribe Form",args:{label:"Newsletter signup"},render:e=>(0,r.jsxs)(d.l,{...e,style:{flexDirection:"row",alignItems:"flex-end","--landmark-form-gap":"8px"},onSubmit:e=>e.preventDefault(),children:[(0,r.jsxs)("div",{style:{flex:1},children:[(0,r.jsx)("label",{htmlFor:"subscribe-email",style:{display:"block",marginBottom:"4px"},children:"Email"}),(0,r.jsx)("input",{id:"subscribe-email",type:"email",placeholder:"you@example.com",style:{padding:"8px",width:"100%"}})]}),(0,r.jsx)("button",{type:"submit",style:{padding:"8px 16px"},children:"Subscribe"})]})};function ArticleEditor(){let e=(0,i.useId)(),t=(0,i.useId)(),[a,l]=(0,i.useState)("");return(0,r.jsxs)("div",{style:{display:"grid",gap:12,maxWidth:"30rem"},children:[(0,r.jsxs)(d.l,{id:e,labelledBy:t,variant:"card",onSubmit:e=>{e.preventDefault();let{submitter:t}=e.nativeEvent,a=new FormData(e.currentTarget,t),r=a.get("title"),i="string"==typeof r&&r?r:"Untitled article";l("publish"===a.get("intent")?`Published “${i}”`:`Draft saved for “${i}”`)},onReset:()=>l(""),children:[(0,r.jsx)("h2",{id:t,style:{margin:0},children:"Article editor"}),(0,r.jsx)(s.z,{title:()=>"Article title",required:!0,helper:()=>"Save a draft at any time. Publishing requires a title.",control:({controlProps:e})=>(0,r.jsx)(o.k,{...e,name:"title",required:!0,fullWidth:!0})})]}),(0,r.jsxs)("div",{style:{display:"flex",alignItems:"center",flexWrap:"wrap",gap:8},children:[(0,r.jsx)(n.$,{form:e,type:"submit",name:"intent",value:"publish",children:"Publish"}),(0,r.jsx)(n.$,{form:e,type:"submit",name:"intent",value:"draft",color:"secondary",variant:"outline",formNoValidate:!0,children:"Save draft"}),(0,r.jsx)("input",{form:e,type:"reset",value:"Reset"})]}),(0,r.jsx)("output",{form:e,"aria-label":"Article submission",children:a})]})}let b={render:()=>(0,r.jsx)(ArticleEditor,{})};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Plain and card forms',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleGrid>\r
      <Example title="Plain form">\r
        <WorkspaceNameForm variant="default" initialName="Shipping desk" />\r
      </Example>\r
      <Example title="Card form">\r
        <WorkspaceNameForm variant="card" initialName="Inventory team" />\r
      </Example>\r
    </ExampleGrid>
}`,...m.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Contact form'
  },
  render: args => <Form {...args} onSubmit={e => e.preventDefault()}>\r
      <div>\r
        <label htmlFor="name" style={{
        display: 'block',
        marginBottom: '4px'
      }}>\r
          Name\r
        </label>\r
        <input id="name" type="text" style={{
        padding: '8px',
        width: '100%',
        maxWidth: '300px'
      }} />\r
      </div>\r
      <div>\r
        <label htmlFor="email" style={{
        display: 'block',
        marginBottom: '4px'
      }}>\r
          Email\r
        </label>\r
        <input id="email" type="email" style={{
        padding: '8px',
        width: '100%',
        maxWidth: '300px'
      }} />\r
      </div>\r
      <div>\r
        <label htmlFor="message" style={{
        display: 'block',
        marginBottom: '4px'
      }}>\r
          Message\r
        </label>\r
        <textarea id="message" rows={4} style={{
        padding: '8px',
        width: '100%',
        maxWidth: '300px'
      }} />\r
      </div>\r
      <button type="submit" style={{
      padding: '8px 16px',
      width: 'fit-content'
    }}>\r
        Submit\r
      </button>\r
    </Form>
}`,...p.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Sign in',
    variant: 'card'
  },
  render: args => <div style={{
    padding: '24px',
    background: '#f5f5f5',
    color: '#111827',
    colorScheme: 'light'
  }}>\r
      <Form {...args} style={{
      maxWidth: '400px'
    }} onSubmit={e => e.preventDefault()}>\r
        <h2 style={{
        margin: 0
      }}>Sign In</h2>\r
        <div>\r
          <label htmlFor="card-email" style={{
          display: 'block',
          marginBottom: '4px'
        }}>\r
            Email\r
          </label>\r
          <input id="card-email" type="email" style={{
          padding: '8px',
          width: '100%',
          boxSizing: 'border-box'
        }} />\r
        </div>\r
        <div>\r
          <label htmlFor="card-password" style={{
          display: 'block',
          marginBottom: '4px'
        }}>\r
            Password\r
          </label>\r
          <input id="card-password" type="password" style={{
          padding: '8px',
          width: '100%',
          boxSizing: 'border-box'
        }} />\r
        </div>\r
        <button type="submit" style={{
        padding: '10px 20px'
      }}>\r
          Sign In\r
        </button>\r
      </Form>\r
    </div>
}`,...c.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'With Heading (labelledBy)',
  render: () => <Form labelledBy="registration-heading" onSubmit={e => e.preventDefault()}>\r
      <h2 id="registration-heading" style={{
      margin: 0
    }}>\r
        Create Account\r
      </h2>\r
      <div>\r
        <label htmlFor="reg-name" style={{
        display: 'block',
        marginBottom: '4px'
      }}>\r
          Full Name\r
        </label>\r
        <input id="reg-name" type="text" style={{
        padding: '8px',
        width: '300px'
      }} />\r
      </div>\r
      <div>\r
        <label htmlFor="reg-email" style={{
        display: 'block',
        marginBottom: '4px'
      }}>\r
          Email\r
        </label>\r
        <input id="reg-email" type="email" style={{
        padding: '8px',
        width: '300px'
      }} />\r
      </div>\r
      <div>\r
        <label htmlFor="reg-password" style={{
        display: 'block',
        marginBottom: '4px'
      }}>\r
          Password\r
        </label>\r
        <input id="reg-password" type="password" style={{
        padding: '8px',
        width: '300px'
      }} />\r
      </div>\r
      <button type="submit" style={{
      padding: '10px 20px',
      width: 'fit-content'
    }}>\r
        Create Account\r
      </button>\r
    </Form>
}`,...u.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Inline Subscribe Form',
  args: {
    label: 'Newsletter signup'
  },
  render: args => <Form {...args} style={{
    flexDirection: 'row',
    alignItems: 'flex-end',
    '--landmark-form-gap': '8px'
  }} onSubmit={e => e.preventDefault()}>\r
      <div style={{
      flex: 1
    }}>\r
        <label htmlFor="subscribe-email" style={{
        display: 'block',
        marginBottom: '4px'
      }}>\r
          Email\r
        </label>\r
        <input id="subscribe-email" type="email" placeholder="you@example.com" style={{
        padding: '8px',
        width: '100%'
      }} />\r
      </div>\r
      <button type="submit" style={{
      padding: '8px 16px'
    }}>\r
        Subscribe\r
      </button>\r
    </Form>
}`,...x.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <ArticleEditor />
}`,...b.parameters?.docs?.source}}},a.d(t,{},{CardVariant:c,Default:p,ExternalSubmitters:b,InlineForm:x,Showcase:m,WithHeading:u,__namedExportsOrder:["Showcase","Default","CardVariant","WithHeading","InlineForm","ExternalSubmitters"]})},"../ui-base/src/hooks/nativeDomAccess.ts"(e,t,a){var r=a("../ui-base/src/utilities/composedTree.ts");function appendActiveFrameDocument(e,t,a){let i;if(e){try{i=r.T(e,"contentDocument")}catch{return}i&&appendFocusCheckpointForTree(i,t,a)}}function appendFocusCheckpointForTree(e,t,a){let i=r._(e);for(;!a.has(i);){a.add(i);let l=r.n(i),n=9===r.c(i)?i:r.S(e),s=!1;try{s=(n?r.L(n,"hasFocus"):void 0)??!1}catch{}t.push({root:i,activeElement:l,ownerDocumentHasFocus:s}),appendActiveFrameDocument(l,t,a);let o=l;for(;o;){let e=r.i(o);if(!e||a.has(e))break;a.add(e);let i=r.n(e),l=!1;try{l=(n?r.L(n,"hasFocus"):void 0)??!1}catch{}t.push({root:e,activeElement:i,ownerDocumentHasFocus:l}),appendActiveFrameDocument(i,t,a),o=i}let d=r.M(i);if(!d)break;i=r._(d)}}function captureNativeFocusCheckpoint(e){let t=[],a=new Set,i=r.S(e);appendFocusCheckpointForTree(e,t,a),i&&!a.has(i)&&appendFocusCheckpointForTree(i,t,a);let l=i,n=new Set(l?[l]:[]);for(;l;){let e=null;try{let t=r.D(l);e=t?r.Z(t,"frameElement")??null:null}catch{break}if(!e)break;let i=r.S(e);if(!i||n.has(i))break;n.add(i),appendFocusCheckpointForTree(e,t,a),l=i}return t}function didNativeFocusCheckpointChange(e,t){return!e||e.length!==t.length||e.some((e,a)=>e.root!==t[a].root||e.activeElement!==t[a].activeElement||e.ownerDocumentHasFocus!==t[a].ownerDocumentHasFocus)}function getNativeEventTargetPrototype(e){let t=Object.getPrototypeOf(e);for(;t;){if(Object.hasOwn(t,"addEventListener")&&Object.hasOwn(t,"removeEventListener")&&Object.hasOwn(t,"dispatchEvent"))return t;t=Object.getPrototypeOf(t)}return EventTarget.prototype}a.d(t,{},{E:captureNativeFocusCheckpoint,j:getNativeEventTargetPrototype,l:didNativeFocusCheckpointChange})},"../ui-base/src/hooks/useFormReset/isNativeResetDispatching.ts"(e,t,a){function isNativeResetDispatching(e){return e.isTrusted&&e.eventPhase!==Event.NONE}a.d(t,{},{d:isNativeResetDispatching})},"./src/components/TextInput/TextInput.tsx"(e,t,a){a.d(t,{k:()=>m});var r=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),i=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),l=a("../ui-base/src/utilities/forwardRef/index.ts"),n=a("../ui-base/src/hooks/useFormField/useAccessibleNameWarning.ts"),s=a("../ui-base/src/utilities/ariaInvalid.ts"),o=a("../ui-base/src/base/BaseInput/BaseInput.tsx"),d={wrapper:"wrapper-cAGcRyLfjg",fullWidth:"fullWidth-st3K2nJs0m",input:"input-p_cer6TWTD",error:"error-hmG_63awQx","input-sm":"input-sm-BVWi2Y3qKS",inputSm:"input-sm-BVWi2Y3qKS","input-md":"input-md-jMrAI0VG70",inputMd:"input-md-jMrAI0VG70","input-lg":"input-lg-usDqg2n4Py",inputLg:"input-lg-usDqg2n4Py"};let m=l.R(function TextInputRender({ref:e,size:t="md",fullWidth:a=!1,disabled:l=!1,className:m,style:p,"aria-label":c,"aria-labelledby":u,"aria-invalid":x,...b}){let h=n.T("TextInput",e,{id:b.id,ariaLabel:c,ariaLabelledby:u}),g=i.A(d.input,d[`input-${t}`],s.J(x)&&d.error,m);return(0,r.jsx)("div",{className:i.A(d.wrapper,a?d.fullWidth:""),children:(0,r.jsx)(o.a,{ref:h,...b,style:p,disabled:l,className:g,"aria-label":c,"aria-labelledby":u,"aria-invalid":x})})});m.__docgenInfo={description:`Styled single-line text input — wraps \`BaseInput\` and adds size variants
and invalid styling derived from \`aria-invalid\`. FormField composes the field's
title and feedback.

Development builds check committed ARIA and native-label content for a usable
name. This advisory check does not compute the complete accessible name.`,methods:[],displayName:"TextInput",props:{size:{defaultValue:{value:"'md'",computed:!1},required:!1},fullWidth:{defaultValue:{value:"false",computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1}}}},"./src/landmarks/Form/Form.tsx"(e,t,a){a.d(t,{l:()=>n});var r=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),i=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),l=a("../ui-base/src/base/BaseLandmarks/BaseLandmarks.tsx");let n=a("../ui-base/src/utilities/forwardRef/index.ts").R(function FormRender({ref:e,variant:t="default",className:a,...n}){let s=i.A("form-XsukJBMdQo","card"===t?"formCard-cWMCqD8GSB":"",a);return(0,r.jsx)(l.I,{ref:e,className:s,...n})});n.__docgenInfo={description:`Styled form landmark for significant forms.

Renders a \`<form>\` element with flex layout. Add an accessible name via
\`label\` or \`labelledBy\` to create a form landmark for navigation.
Customize via CSS custom properties:
- \`--landmark-form-gap\`
- \`--landmark-form-padding\`
- \`--landmark-form-max-width\`
- \`--landmark-form-card-*\` (card variant, including \`--landmark-form-card-color\`)

@example
<Form labelledBy="form-title" onSubmit={handleSubmit}>
  <h2 id="form-title">Contact Us</h2>
  <label htmlFor="contact-name">Name</label>
  <TextInput id="contact-name" name="name" required />
  <label htmlFor="contact-email">Email</label>
  <TextInput id="contact-email" name="email" type="email" required />
  <label htmlFor="contact-message">Message</label>
  <Textarea id="contact-message" name="message" required />
  <Button type="submit">Send</Button>
</Form>`,methods:[],displayName:"Form",props:{label:{required:!1,tsType:{name:"string"},description:`Accessible label for the landmark (aria-label).
Use when no visible heading exists for the landmark.
Do NOT include the landmark role in the label (screen readers announce it).`},labelledBy:{required:!1,tsType:{name:"string"},description:"ID of element providing the accessible name (aria-labelledby).\nPreferred over `label` when a visible heading exists.\nCan reference multiple IDs separated by spaces for compound labels."},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the root element."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles."},children:{required:!1,tsType:{name:"ReactNode"},description:"Child content."},action:{required:!1,tsType:{name:"string"},description:"Form action URL."},method:{required:!1,tsType:{name:"union",raw:"'get' | 'post'",elements:[{name:"literal",value:"'get'"},{name:"literal",value:"'post'"}]},description:"Form method."},encType:{required:!1,tsType:{name:"union",raw:"'application/x-www-form-urlencoded' | 'multipart/form-data' | 'text/plain'",elements:[{name:"literal",value:"'application/x-www-form-urlencoded'"},{name:"literal",value:"'multipart/form-data'"},{name:"literal",value:"'text/plain'"}]},description:"Form encoding type."},noValidate:{required:!1,tsType:{name:"boolean"},description:"Disable browser validation."},autoComplete:{required:!1,tsType:{name:"union",raw:"'on' | 'off'",elements:[{name:"literal",value:"'on'"},{name:"literal",value:"'off'"}]},description:"Autocomplete behavior."},id:{required:!1,tsType:{name:"string"},description:"HTML `id` attribute."},name:{required:!1,tsType:{name:"string"},description:"HTML `name` attribute for the form."},variant:{required:!1,tsType:{name:"union",raw:"'default' | 'card'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'card'"}]},description:"Variant style.\n- `'default'` — vertical flex layout with gap\n- `'card'` — padded card with border and shadow\n@default 'default'",defaultValue:{value:"'default'",computed:!1}},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLFormElement"}],raw:"Ref<HTMLFormElement>"},description:""}},composes:["Omit"]}}}]);