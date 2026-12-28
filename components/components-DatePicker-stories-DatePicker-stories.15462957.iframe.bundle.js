"use strict";(globalThis.rspackChunkui_components||=[]).push([["g"],{"./src/components/DatePicker/stories/DatePicker.stories.tsx"(e,r,a){a.r(r);var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=a("./stories/support/Examples.tsx"),l=a("./src/components/Button/Button.tsx"),n=a("./src/components/Text/Text.tsx"),i=a("./src/components/Label/Label.tsx"),d=a("./src/components/FormField/FormField.tsx"),c=a("./src/components/Dialog/Dialog.tsx"),u=a("./src/components/DatePicker/DatePicker.tsx");r.default={title:"Components/DatePicker",component:u.l,tags:["autodocs"],argTypes:{locale:{control:"text",description:"Gregorian calendar label language/numbering; input and callbacks remain ASCII YYYY-MM-DD"},popupLabel:{control:"text",description:"Accessible dialog name; locale does not translate this string",table:{defaultValue:{summary:"Choose date"}}},popupLabelLang:{control:"text",description:"Name language override; supplied names inherit popup language, empty identifies unknown"},size:{control:"select",options:["sm","md","lg"],description:"Size of the date picker",table:{defaultValue:{summary:"md"}}},value:{control:"text",description:"Selected date (ISO string)"},defaultValue:{control:"text",description:"Initial value for uncontrolled mode"},disabled:{control:"boolean",description:"Whether the picker is disabled",table:{defaultValue:{summary:"false"}}},fullWidth:{control:"boolean",description:"Stretches picker to fill container",table:{defaultValue:{summary:"false"}}},"aria-label":{control:"text",description:"Accessible label for the input"}},args:{size:"md","aria-label":"Select date"},decorators:[e=>(0,t.jsx)("div",{style:{padding:"2rem",background:"var(--ui-color-background)",color:"var(--ui-color-text-primary)",minHeight:"400px"},children:(0,t.jsx)(e,{})})]};let m={name:"Date picker sizes",parameters:{controls:{disable:!0}},render:()=>(0,t.jsx)(o.J,{children:o.L.map(e=>(0,t.jsx)(o.R,{title:o.h(e),children:(0,t.jsx)(u.l,{size:e,"aria-label":"Appointment date",defaultValue:"2026-03-15"})},e))})},p={render:e=>(0,t.jsxs)("div",{children:[(0,t.jsx)(u.l,{...e}),(0,t.jsx)(n.E,{as:"p",size:"sm",children:"Press ↓ in the field to open. Use the arrows to browse dates. From the first week, press ↑ for the month buttons and ← or → to switch buttons. From the last week, press ↓ for Cancel. Enter selects a date. Tab exits."})]}),args:{defaultValue:"2026-03-15"}},g={args:{"aria-label":"Date de naissance",defaultValue:"2026-03-15",locale:"fr-FR",popupLabel:"Choisir une date",calendarButtonLabel:"Ouvrir le calendrier",cancelButtonContent:()=>"Annuler",calendarProps:{previousMonthLabel:"Mois précédent",nextMonthLabel:"Mois suivant"}},render:e=>(0,t.jsx)("section",{lang:"fr-FR",children:(0,t.jsx)(u.l,{...e})})},b={args:{defaultValue:"2026-03-15",minDate:"2026-03-01",maxDate:"2026-03-31",isDateDisabled:()=>!0,cancelButtonContent:()=>"Keep current date",calendarProps:{previousMonthLabel:"Earlier month",nextMonthLabel:"Following month"}}};function DatePickerDialogExample(e){let{id:r,"aria-label":a,style:o,value:n,defaultValue:d,onChange:m,...p}=e,[g,b]=(0,s.useState)(!1),[f,x]=(0,s.useState)(n??d??""),[h,v]=(0,s.useState)(f),D=(0,s.useId)(),k=r??D;function edit(){v(f),b(!0)}function save(){x(h),m?.(h),b(!1)}return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(l.$,{type:"button",onClick:edit,children:"Edit appointment"}),(0,t.jsx)(c.l,{variant:"dark",open:g,onOpenChange:b,"aria-label":"Appointment",children:(0,t.jsxs)("section",{style:{display:"grid",gap:"0.75rem"},children:[(0,t.jsx)(i.J,{htmlFor:k,children:a??"Appointment date"}),(0,t.jsx)(u.l,{...p,id:k,value:h,onChange:v,style:{"--ui-calendar-cell-size":"40px",...o}}),(0,t.jsx)(l.$,{type:"button",onClick:save,children:"Save appointment"})]})})]})}let f={args:{defaultValue:"2026-03-15"},render:e=>(0,t.jsx)(DatePickerDialogExample,{...e})},x={args:{size:"sm",defaultValue:"2026-03-15"}},h={args:{size:"lg",defaultValue:"2026-03-15"}},v={render:()=>(0,t.jsx)(d.z,{title:()=>"Date",helper:()=>"Select your preferred date.",control:({controlProps:e})=>(0,t.jsx)(u.l,{...e,defaultValue:"2026-03-15"})})},D={render:()=>(0,t.jsx)(d.z,{title:()=>"Date","aria-invalid":!0,statusTone:"error",status:()=>"Date is required.",control:({controlProps:e})=>(0,t.jsx)(u.l,{...e,required:!0})})},k={args:{defaultValue:"2026-03-15",disabled:!0}},j={args:{defaultValue:"2026-03-15",fullWidth:!0}},S={args:{defaultValue:"2026-03-15",minDate:"2026-03-01",maxDate:"2026-03-31"}},L={args:p.args,globals:{theme:"light"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]},y={args:p.args,globals:{theme:"dark"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Date picker sizes',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleGrid>
      {sizes.map((size) => (
        <Example key={size} title={exampleLabel(size)}>
          <DatePicker size={size} aria-label="Appointment date" defaultValue="2026-03-15" />
        </Example>
      ))}
    </ExampleGrid>
  ),
}`,...m.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div>
      <DatePicker {...args} />
      <Text as="p" size="sm">
        Press ↓ in the field to open. Use the arrows to browse dates. From the first week, press ↑ for the month buttons
        and ← or → to switch buttons. From the last week, press ↓ for Cancel. Enter selects a date. Tab exits.
      </Text>
    </div>
  ),
  args: {
    defaultValue: '2026-03-15',
  },
}`,...p.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Date de naissance',
    defaultValue: '2026-03-15',
    locale: 'fr-FR',
    popupLabel: 'Choisir une date',
    calendarButtonLabel: 'Ouvrir le calendrier',
    cancelButtonContent: () => 'Annuler',
    calendarProps: { previousMonthLabel: 'Mois pr\xe9c\xe9dent', nextMonthLabel: 'Mois suivant' },
  },
  render: (args) => (
    <section lang="fr-FR">
      <DatePicker {...args} />
    </section>
  ),
}`,...g.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: '2026-03-15',
    minDate: '2026-03-01',
    maxDate: '2026-03-31',
    isDateDisabled: () => true,
    cancelButtonContent: () => 'Keep current date',
    calendarProps: {
      previousMonthLabel: 'Earlier month',
      nextMonthLabel: 'Following month',
    },
  },
}`,...b.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: { defaultValue: '2026-03-15' },
  render: (args) => <DatePickerDialogExample {...args} />,
}`,...f.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    defaultValue: '2026-03-15',
  },
}`,...x.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    defaultValue: '2026-03-15',
  },
}`,...h.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormField
      title={() => 'Date'}
      helper={() => 'Select your preferred date.'}
      control={({ controlProps }) => <DatePicker {...controlProps} defaultValue="2026-03-15" />}
    />
  ),
}`,...v.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormField
      title={() => 'Date'}
      aria-invalid
      statusTone="error"
      status={() => 'Date is required.'}
      control={({ controlProps }) => <DatePicker {...controlProps} required />}
    />
  ),
}`,...D.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: '2026-03-15',
    disabled: true,
  },
}`,...k.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: '2026-03-15',
    fullWidth: true,
  },
}`,...j.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: '2026-03-15',
    minDate: '2026-03-01',
    maxDate: '2026-03-31',
  },
}`,...S.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
}`,...L.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}},a.d(r,{},{DarkMode:y,Default:p,Disabled:k,French:g,FullWidth:j,InsideDialog:f,Large:h,LightMode:L,Showcase:m,Small:x,UnavailableCalendar:b,WithError:D,WithHelperText:v,WithMinMax:S,__namedExportsOrder:["Showcase","Default","French","UnavailableCalendar","InsideDialog","Small","Large","WithHelperText","WithError","Disabled","FullWidth","WithMinMax","LightMode","DarkMode"]})},"../ui-base/src/internal/forms/useNativeSubmit.ts"(e,r,a){var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=a("../ui-base/src/internal/react/useCommittedRef.ts"),o=a("../ui-base/src/internal/dom/composedTree.ts"),l=a("../ui-base/src/internal/dom/nativeDomAccess.ts"),n=a("../ui-base/src/internal/forms/observeNativeFormRelocation.ts");let[i,d=0]=t.version.split(".").map(Number),c=18===i||19===i&&d<2;function getLiveForm(e){return e?.isConnected?o.T(e,"form")??null:null}function useNativeSubmit(e){let{retention:r}=e,a=s.R(e),i=(0,t.useRef)([]),d=(0,t.useRef)(new Map),u=(0,t.useRef)(new Map),m=(0,t.useRef)(null),p=(0,t.useRef)(new WeakSet),g=(0,t.useCallback)(()=>{for(let e of d.current.values())e();d.current.clear(),u.current.clear(),m.current?.(),m.current=null},[]);(0,t.useInsertionEffect)(()=>g,[g]);let b=(0,t.useCallback)(()=>{let{inputs:e,retention:r}=a.current;return e.map((e,a)=>e.current??("mounted"===r?i.current[a]??null:null))},[a]),f=(0,t.useCallback)(e=>{let r=e.target;if(!o.z(r,"form")||p.current.has(e)||void 0===o.T(e,"submitter"))return;let t=b().map(e=>getLiveForm(e)===r?e:null);t.some(Boolean)&&(p.current.add(e),a.current.reconcile(t,e))},[a,b]),x=(0,t.useCallback)(function bindCommittedInputs(){i.current=b();let e=new Set,r=new Map,a=i.current.filter(e=>null!==e);for(let t of a){let a=u.current.get(t)??[];if(t.isConnected){a=[o._(t)];let e=getLiveForm(t);e&&a.push(e,o._(e))}for(let s of(r.set(t,a),a))e.add(s)}for(let[a,t]of(u.current=r,d.current))e.has(a)||(t(),d.current.delete(a));for(let r of e){let e=l.j(r);e.addEventListener.call(r,"submit",f,!0),d.current.has(r)||d.current.set(r,()=>e.removeEventListener.call(r,"submit",f,!0))}m.current?.(),m.current=n.y(a,bindCommittedInputs)},[f,b]);return(0,t.useLayoutEffect)(function bindCommittedSubmitInputs(){x()}),(0,t.useLayoutEffect)(function releaseAttachedSubmitInputs(){return"attached"===r?g:void 0},[g,r]),(0,t.useEffect)(function retainMountedSubmitInputs(){if("mounted"!==r||(x(),!c))return;let{inputs:e}=a.current;return()=>{e.some(e=>e.current)||g()}},[a,x,g,r]),i}a.d(r,{},{N:useNativeSubmit})},"./src/components/Dialog/Dialog.tsx"(e,r,a){var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),o=a("../ui-base/src/utilities/forwardRef/index.ts"),l=a("../ui-base/src/components/BaseDialog/BaseDialog.tsx"),n=a("./src/components/Dialog/Dialog.module.scss");let i=o.R(function DialogRender({ref:e,variant:r="default",size:a="medium",animated:o=!0,animationDuration:i,header:d,footer:c,className:u,style:m,children:p,...g}){let b="dark"===r?n.A.variantDark:"light"===r?n.A.variantLight:"",f="small"===a?n.A.sizeSmall:"large"===a?n.A.sizeLarge:"",x=s.A(n.A.shell,b,f,u),h=s.A(n.A.dialog,o?n.A.animated:""),v=o?{"--ui-dialog-animation-duration":void 0===i?void 0:`${i}ms`,...m}:m,D=s.A(n.A.backdrop,o?n.A.backdropAnimated:""),k=o?{"--ui-dialog-animation-duration":void 0===i?void 0:`${i}ms`}:void 0;return(0,t.jsxs)(l.m,{...g,role:"dialog",ref:e,"data-theme":"default"===r?void 0:r,className:x,contentClassName:h,contentStyle:v,backdropClassName:D,backdropStyle:k,children:[null!=d?(0,t.jsx)("div",{className:n.A.header,children:d()}):null,(0,t.jsx)("div",{className:n.A.body,children:p}),null!=c?(0,t.jsx)("div",{className:n.A.footer,children:c()}):null]})});a.d(r,{},{l:i})},"./src/components/Label/Label.tsx"(e,r,a){a.d(r,{J:()=>i});var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),o=a("../ui-base/src/utilities/forwardRef/index.ts"),l=a("../ui-base/src/components/BaseLabel/BaseLabel.tsx"),n={label:"label-TQerEk4veq","size-sm":"size-sm-WaPKIoLcic",sizeSm:"size-sm-WaPKIoLcic","size-md":"size-md-YWa23V4AXQ",sizeMd:"size-md-YWa23V4AXQ","size-lg":"size-lg-LQQu2O1vIo",sizeLg:"size-lg-LQQu2O1vIo",disabled:"disabled-LMn5zY1TLg",error:"error-na6UAiINQO"};let i=o.R(function LabelRender({ref:e,size:r="md",disabled:a=!1,error:o=!1,className:i,style:d,...c}){let u=s.A(n.label,n[`size-${r}`],a&&n.disabled,o&&n.error,i);return(0,t.jsx)(l.y,{...c,ref:e,className:u,style:d})})},"./src/components/Text/Text.tsx"(e,r,a){a.d(r,{E:()=>i});var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),o=a("../ui-base/src/utilities/forwardRef/index.ts");let l=o.R(function BaseTextRender({ref:e,as:r="span",children:a,className:o,id:l,style:n,"aria-describedby":i}){let d={id:l,className:s.A("reset-EW04feKUyd",o),style:n,"aria-describedby":i};return"p"===r?(0,t.jsx)("p",{ref:e,...d,children:a}):"div"===r?(0,t.jsx)("div",{ref:e,...d,children:a}):(0,t.jsx)("span",{ref:e,...d,children:a})});var n={text:"text-IJoS2TZ8F2",sm:"sm-oN9NmWEgMN",md:"md-G4uR0TBUI3",lg:"lg-X2qkyi6ais",regular:"regular-TXz4s4NKCc",medium:"medium-CaBYIvFv_9",semibold:"semibold-uOjDx11GTA",bold:"bold-HDxxFF8Hkr",default:"default-JRuOVQfAXH",muted:"muted-I293y9XpUU",danger:"danger-hMH3au64FT",success:"success-nCYeNyadB9",truncate:"truncate-MgswPytmVI"};let i=o.R(function TextRender({ref:e,size:r="md",weight:a="regular",variant:o="default",truncate:i=!1,as:d,className:c,...u}){let m=s.A(n.text,n[r],n[a],n[o],i&&n.truncate,c);return(0,t.jsx)(l,{ref:e,as:d??(i?"div":"span"),className:m,...u})})}}]);