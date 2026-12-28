"use strict";(globalThis.rspackChunkui_base||=[]).push([["ho"],{"./src/components/BaseDatePicker/stories/BaseDatePicker.stories.tsx"(e,t,r){r.r(t);var a=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=r("./src/components/BaseDatePicker/BaseDatePicker.tsx");t.default={title:"Base/BaseDatePicker",component:s.C,tags:["autodocs"],argTypes:{value:{control:"text",description:"Selected date as ISO string (YYYY-MM-DD)"},defaultValue:{control:"text",description:"Initial value for uncontrolled mode"},minDate:{control:"text",description:"Minimum selectable date (ISO string)"},maxDate:{control:"text",description:"Maximum selectable date (ISO string)"},disabled:{control:"boolean",description:"Whether the picker is disabled",table:{defaultValue:{summary:"false"}}},readOnly:{control:"boolean",description:"Whether the picker is read-only",table:{defaultValue:{summary:"false"}}},locale:{control:"text",description:"BCP 47 locale tag",table:{defaultValue:{summary:"en-US"}}},placeholder:{control:"text",description:"Placeholder text for the input",table:{defaultValue:{summary:"YYYY-MM-DD"}}},popupLabel:{control:"text",description:"Accessible dialog name; locale does not translate this string",table:{defaultValue:{summary:"Choose date"}}},popupLabelLang:{control:"text",description:"Name language override; supplied names inherit popup language, empty identifies unknown"},"aria-label":{control:"text",description:"Accessible label for the input"},required:{control:"boolean",description:"Whether the field is required"}},args:{"aria-label":"Select date"},decorators:[e=>(0,a.jsx)("div",{style:{padding:"2rem",background:"var(--ui-color-background)",color:"var(--ui-color-text-primary)",minHeight:"400px"},children:(0,a.jsx)(e,{})})]};let o={render:e=>(0,a.jsxs)("div",{children:[(0,a.jsx)(s.C,{...e}),(0,a.jsx)("p",{children:"Press ↓ in the field to open. Use the arrows to browse dates. From the first week, press ↑ for the month buttons and ← or → to switch buttons. From the last week, press ↓ for Cancel. Enter selects a date. Tab exits."})]}),args:{}},n={args:{"aria-label":"Date de naissance",defaultValue:"2026-03-15",locale:"fr-FR",popupLabel:"Choisir une date",calendarButtonLabel:"Ouvrir le calendrier",cancelButtonContent:()=>"Annuler",calendarProps:{previousMonthLabel:"Mois précédent",nextMonthLabel:"Mois suivant"}},render:e=>(0,a.jsx)("section",{lang:"fr-FR",children:(0,a.jsx)(s.C,{...e})})},l={args:{defaultValue:"2026-03-15"}},i={args:{defaultValue:"2026-03-15",minDate:"2026-03-01",maxDate:"2026-03-31"}},u={args:{defaultValue:"2026-03-15",disabled:!0}},c={args:{defaultValue:"2026-03-15",readOnly:!0}},d={args:{required:!0,"aria-label":"Date of birth"}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div>
      <BaseDatePicker {...args} />
      <p>
        Press ↓ in the field to open. Use the arrows to browse dates. From the first week, press ↑ for the month buttons
        and ← or → to switch buttons. From the last week, press ↓ for Cancel. Enter selects a date. Tab exits.
      </p>
    </div>
  ),
  args: {},
}`,...o.parameters?.docs?.source}}},n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
      <BaseDatePicker {...args} />
    </section>
  ),
}`,...n.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: '2026-03-15',
  },
}`,...l.parameters?.docs?.source}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: '2026-03-15',
    minDate: '2026-03-01',
    maxDate: '2026-03-31',
  },
}`,...i.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: '2026-03-15',
    disabled: true,
  },
}`,...u.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: '2026-03-15',
    readOnly: true,
  },
}`,...c.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    required: true,
    'aria-label': 'Date of birth',
  },
}`,...d.parameters?.docs?.source}}},r.d(t,{},{Default:o,Disabled:u,French:n,ReadOnly:c,Required:d,WithDefaultValue:l,WithMinMax:i,__namedExportsOrder:["Default","French","WithDefaultValue","WithMinMax","Disabled","ReadOnly","Required"]})},"./src/internal/forms/useNativeSubmit.ts"(e,t,r){var a=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=r("./src/internal/react/useCommittedRef.ts"),o=r("./src/internal/dom/composedTree.ts"),n=r("./src/internal/dom/nativeDomAccess.ts"),l=r("./src/internal/forms/observeNativeFormRelocation.ts");let[i,u=0]=a.version.split(".").map(Number),c=18===i||19===i&&u<2;function getLiveForm(e){return e?.isConnected?o.T(e,"form")??null:null}function useNativeSubmit(e){let{retention:t}=e,r=s.R(e),i=(0,a.useRef)([]),u=(0,a.useRef)(new Map),d=(0,a.useRef)(new Map),m=(0,a.useRef)(null),p=(0,a.useRef)(new WeakSet),f=(0,a.useCallback)(()=>{for(let e of u.current.values())e();u.current.clear(),d.current.clear(),m.current?.(),m.current=null},[]);(0,a.useInsertionEffect)(()=>f,[f]);let b=(0,a.useCallback)(()=>{let{inputs:e,retention:t}=r.current;return e.map((e,r)=>e.current??("mounted"===t?i.current[r]??null:null))},[r]),h=(0,a.useCallback)(e=>{let t=e.target;if(!o.z(t,"form")||p.current.has(e)||void 0===o.T(e,"submitter"))return;let a=b().map(e=>getLiveForm(e)===t?e:null);a.some(Boolean)&&(p.current.add(e),r.current.reconcile(a,e))},[r,b]),g=(0,a.useCallback)(function bindCommittedInputs(){i.current=b();let e=new Set,t=new Map,r=i.current.filter(e=>null!==e);for(let a of r){let r=d.current.get(a)??[];if(a.isConnected){r=[o._(a)];let e=getLiveForm(a);e&&r.push(e,o._(e))}for(let s of(t.set(a,r),r))e.add(s)}for(let[r,a]of(d.current=t,u.current))e.has(r)||(a(),u.current.delete(r));for(let t of e){let e=n.j(t);e.addEventListener.call(t,"submit",h,!0),u.current.has(t)||u.current.set(t,()=>e.removeEventListener.call(t,"submit",h,!0))}m.current?.(),m.current=l.y(r,bindCommittedInputs)},[h,b]);return(0,a.useLayoutEffect)(function bindCommittedSubmitInputs(){g()}),(0,a.useLayoutEffect)(function releaseAttachedSubmitInputs(){return"attached"===t?f:void 0},[f,t]),(0,a.useEffect)(function retainMountedSubmitInputs(){if("mounted"!==t||(g(),!c))return;let{inputs:e}=r.current;return()=>{e.some(e=>e.current)||f()}},[r,g,f,t]),i}r.d(t,{},{N:useNativeSubmit})}}]);