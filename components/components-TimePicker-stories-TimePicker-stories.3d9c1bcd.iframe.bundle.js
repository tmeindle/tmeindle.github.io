"use strict";(globalThis.rspackChunkui_components||=[]).push([["tc"],{"./src/components/TimePicker/TimePicker.module.scss"(e,a){a.A={timepicker:"timepicker-a6JYpsE3D4",sm:"sm-lzprX7tKEP",md:"md-OkH5t5d3m_",lg:"lg-sk4pdP8PzH",input:"input-h5gKodi2dA",fullWidth:"fullWidth-zq4LCZBRLo",error:"error-uTvVEmFr2C",disabled:"disabled-rHmwLoqcFE"}},"./src/components/TimePicker/stories/TimePicker.stories.tsx"(e,a,s){s.r(a),s.d(a,{Default:()=>O,Disabled:()=>_,ErrorState:()=>W,FullWidth:()=>U,InlineTokens:()=>I,Large:()=>H,LiveChooserValidation:()=>B,Showcase:()=>w,Small:()=>N,WithHelperText:()=>M,WithSeconds:()=>L,__namedExportsOrder:()=>q,default:()=>E});var r=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=s("./stories/support/Examples.tsx"),l=s("./src/components/FormField/FormField.tsx"),o=s("./src/components/Text/Text.tsx"),n=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),u=s("../ui-base/src/utilities/forwardRef/index.ts"),c=s("../ui-base/src/internal/dom/useScopedPortalTarget/useScopedPortalTarget.ts"),d=s("../ui-base/src/internal/forms/ariaInvalid.ts"),m=s("../ui-base/src/internal/dom/resolveKeyboardCommand.ts"),p=s("../ui-base/src/utilities/composeRefs/index.ts"),b=s("../ui-base/src/hooks/useControlledValue/useControlledValue.ts"),f=s("../ui-base/src/internal/forms/useNativeSubmit.ts"),h=s("../ui-base/src/internal/dom/useNativeControlAvailability/useNativeControlAvailability.ts"),g=s("../ui-base/src/hooks/useFocus/useFocus.ts"),v=s("../ui-base/src/hooks/useFocusVisible/useFocusVisible.ts"),x=s("../ui-base/src/hooks/useHover/useHover.ts"),T=s("../ui-base/src/utilities/mergeProps/index.ts"),k=s("../ui-base/src/components/BaseTimePicker/BaseTimePicker.module.scss"),C=s("../ui-base/src/internal/clockTime.ts"),P=s("../ui-base/src/components/BaseTimePicker/internal/timeUtils.ts"),S=s("../ui-base/src/components/BaseTimePicker/internal/TimeColumns.tsx"),V=s("../ui-base/src/components/BaseTimePicker/internal/useMountedTimeControl.ts"),D=s("../ui-base/src/components/BaseTimePicker/internal/useTimeDraft.ts"),j=s("../ui-base/src/internal/pickers/PickerDialog/internal/usePickerFormReset.ts"),y=s("../ui-base/src/internal/pickers/PickerDialog/PickerDialog.tsx");let A=m.E(["ArrowDown"]),F=u.R(function BaseTimePickerRender({ref:e,value:a,defaultValue:s,onChange:i,min:l,max:o,step:u=60,disabled:c=!1,readOnly:d=!1,required:F=!1,name:R,id:z,formResetRoot:E,className:w,style:O,popupPortalTarget:M,popupDescription:L,"aria-label":W,"aria-labelledby":N,"aria-describedby":H,"aria-invalid":U,onHoverStart:_,onHoverEnd:B,onHoverChange:I,onFocusChange:q,onFocusVisibleChange:G}){let K=(0,t.useId)(),$=z??K,J=(0,t.useId)(),Y=(0,t.useRef)(null),X=(0,t.useRef)(null),Z=(0,t.useRef)(null),[Q,ee]=(0,t.useState)(!1),ea=(0,t.useRef)(null),{value:es,onChange:er,reset:et}=b.j({value:a,defaultValue:s??"",onChange:i,isDisabled:c}),ei=P.T(u),el=(0,t.useMemo)(()=>P.a(l,o,ei),[l,o,ei]),eo=(0,t.useMemo)(()=>P.s(el),[el]),en=(0,t.useMemo)(()=>P.F(es??"",eo),[es,eo]),eu=c||d,{text:ec,setText:ed}=D.U(es??"",eu),em=(0,t.useRef)({value:es??"",controlledValue:a,min:l,max:o,step:ei,columnData:eo,isOpen:Q});(0,t.useInsertionEffect)(function publishCommittedTimeState(){em.current={value:es??"",controlledValue:a,min:l,max:o,step:ei,columnData:eo,isOpen:Q}});let ep=(0,t.useCallback)((e,a=X.current)=>{if(!a)return;let{current:s}=em;a.value=e,a.setCustomValidity(P.G(e,s.min,s.max,s.step)?"":"Enter an available time.")},[]);Q&&eu&&ee(!1);let eb=(0,t.useCallback)((e=X.current)=>{em.current.isOpen&&(em.current.isOpen=!1,ee(!1)),(!e||e.isConnected||e.matches(":disabled")||e.readOnly)&&(ed(em.current.value),ep(em.current.value,e))},[ed,ep]),ef=h.L(X,eb),eh=E??("u"<typeof document?void 0:document),eg=a??s??"",{controlRef:ev,marker:ex,getMountedInput:eT}=V.m({identity:K,root:eh,text:ec,acceptedValue:es??"",baseline:eg,min:l,max:o,step:ei,disabled:c,readOnly:d}),{formResetRef:ek,settlePendingFormResets:eC,settleBeforeProposal:eP,beginOpening:eS,cancelOpening:eV,openingRequest:eD}=j.h({chooserOpen:Q&&!eu,unattachedTarget:eh?{root:eh,selector:`input[data-ui-time-control=${CSS.escape(K)}]`}:void 0,getForm:()=>X.current?.form,descriptorResolution:"mounted",getControls:(e,a)=>[{input:X.current??a??e.find(e=>"input"in e)?.input,defaultValue:eg}],onReset:e=>{let a=et()??"";em.current.value=a,ed(a),ep(a,e.find(e=>"input"in e)?.input),em.current.isOpen&&(em.current.isOpen=!1,ee(!1))}});f.N({inputs:[X],retention:"mounted",reconcile:([e])=>{eC({flushReactUpdates:!1}),e?.isConnected&&(e.matches(":disabled")||e.readOnly)&&eb(e)}});let ej=(0,t.useCallback)((e,a)=>{let{current:s}=em;if(!P.G(e,s.min,s.max,s.step))return;let r=void 0===s.controlledValue?e:s.value;s.value=r,ed(r),ep(r,a),er(e)},[er,ed,ep]),ey=ei%60!=0||l?.split(":")[2]||o?.split(":")[2]?"HH:mm:ss":"HH:mm",eA=(0,t.useCallback)(e=>{let a=e.currentTarget,s=a.value;if(eP(),a!==eT()||!a.isConnected)return;if(a.matches(":disabled")||a.readOnly)return void eb(a);let{current:r}=em;P.G(s,r.min,r.max,r.step)?ej(s,a):(ed(r.value,s),ep(s,a))},[eP,eT,eb,ed,ej,ep]),eF=(0,t.useCallback)(e=>{if(eP(),ef())return;let{current:a}=em,s=P.F(a.value,a.columnData);if(!s)return;let r={...s,...e},t=P.$(r,a.columnData,e);t&&ej(t)},[eP,ef,ej]),eR=(0,t.useCallback)(()=>{eC({flushReactUpdates:!1}),eV(),em.current.isOpen=!1,ee(!1)},[eC,eV]),ez=(0,t.useCallback)(e=>{let a=e&&m.L(e,A);if(a?.kind==="ignored"||e?.key==="ArrowDown"&&a?.kind==="unbound")return;eC({flushReactUpdates:!1});let s=X.current;if(a?.kind==="unbound"||!s||e&&e.currentTarget!==s||ef())return;e?.preventDefault();let r=!!e||!em.current.isOpen,t=eS(s);s.focus(),!t.isCurrent()||X.current!==s||ef()||(r?(eC({flushReactUpdates:!1}),t.commit()&&(em.current.isOpen=!0,ee(!0))):eR())},[eC,ef,eS,eR]),eE=(0,t.useCallback)(()=>{if(eP(),ef())return;let{current:e}=em,a=P.F(e.value,e.columnData),s=a?P.$(a,e.columnData):null;s&&C.D(s)!==C.D(e.value)&&ej(s),eR()},[eP,ef,ej,eR]),{hoverProps:ew,isHovered:eO}=x.M({isDisabled:c,onHoverStart:_,onHoverEnd:B,onHoverChange:I}),{focusProps:eM}=g.i({isDisabled:c,onFocusChange:q}),{isFocusVisible:eL,isFocused:eW,focusVisibleProps:eN,focusVisibleRef:eH}=v.Y({isDisabled:c,onFocusVisibleChange:G}),eU=p.s(X,ev),e_=p.s(eU,ek,eH);p.C(e,()=>X.current,[e]);let eB=(0,t.useCallback)(e=>{eC({flushReactUpdates:!1});let a=em.current.value;ed(a),e.currentTarget===X.current&&ep(a)},[eC,ed,ep]),eI=T.v({onBlur:eB},eM,eN),eq=Q&&!eu;return(0,r.jsxs)("div",{ref:Y,className:n.A(k.A.reset,w),style:O,"data-hovered":eO||void 0,"data-focused":eW||void 0,"data-focus-visible":eL||void 0,"data-disabled":c||void 0,...ew,children:[(0,r.jsxs)("div",{ref:Z,className:k.A.field,"data-part":"field",children:[(0,r.jsx)("input",{ref:e_,id:$,type:"text",role:"combobox",defaultValue:eg,inputMode:"numeric",pattern:"^([01][0-9]|2[0-3]):[0-5][0-9](:[0-5][0-9])?$",placeholder:ey,autoComplete:"off",spellCheck:!1,disabled:c,readOnly:d,required:F,name:R,className:k.A.input,onInput:eA,onKeyDown:ez,"aria-disabled":c||void 0,"aria-required":F||void 0,"aria-readonly":d||void 0,"aria-invalid":U,"aria-label":W,"aria-labelledby":N,"aria-describedby":H,"aria-haspopup":"dialog","aria-expanded":eq,"aria-controls":eq?J:void 0,"data-part":"input","data-ui-time-control":K,...eI}),ex,(0,r.jsx)("button",{type:"button",className:k.A.trigger,"data-part":"trigger","aria-label":"Open time options",onClick:()=>ez(),disabled:c||d,tabIndex:-1,children:"▾"})]}),(0,r.jsxs)(y.P,{anchorRef:X,fieldRef:Z,open:eq,onOpenChange:eR,id:J,label:"Time options",labelLang:"en",description:L,className:k.A.popup,ownerClassName:w,portalTarget:M,initialFocusRef:ea,openingRequest:eD,children:[(0,r.jsxs)("div",{className:k.A.popupHeader,"data-part":"popup-header",children:[(0,r.jsx)("span",{"data-part":"popup-label",children:"Select time"}),(0,r.jsx)("span",{"data-part":"popup-value",children:es||ey})]}),(0,r.jsx)(S.z,{data:eo,selection:en,onSelect:eF,onDone:eE,focusRef:ea})]})]})});var R=s("./src/components/TimePicker/TimePicker.module.scss");let z=u.R(function TimePickerRender({ref:e,size:a="md",fullWidth:s=!1,className:i,style:l,"aria-invalid":o,...u}){let[m,p]=(0,t.useState)(null),b=c.n(m),f=n.A(R.A.timepicker,R.A[a],d.J(o)&&R.A.error,s&&R.A.fullWidth,u.disabled&&R.A.disabled,i);return(0,r.jsx)("div",{ref:p,className:f,style:l,children:(0,r.jsx)(F,{ref:e,...u,popupPortalTarget:b??void 0,className:R.A.input,"aria-invalid":o})})});var E={title:"Components/TimePicker",component:z,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"],description:"Size",table:{defaultValue:{summary:"md"}}},fullWidth:{control:"boolean",description:"Full width"},disabled:{control:"boolean",description:"Disabled"}}};let w={name:"Time picker sizes",parameters:{controls:{disable:!0}},render:()=>(0,r.jsx)(i.J,{children:i.L.map(e=>(0,r.jsx)(i.R,{title:i.h(e),children:(0,r.jsx)(z,{size:e,"aria-label":"Meeting time",defaultValue:"09:30"})},e))})},O={render:e=>(0,r.jsxs)("div",{children:[(0,r.jsx)(z,{...e}),(0,r.jsx)(o.E,{as:"p",size:"sm",children:"Focus the time field and press ↓ to open. Use ← and → to move between columns and Done. Use ↑ and ↓ to change a value. On Done, press Enter or Space to confirm."})]}),args:{"aria-label":"Meeting time",defaultValue:"09:00"}},M={render:()=>(0,r.jsx)(l.z,{title:()=>"Start time",helper:()=>"Select a time between 9 AM and 5 PM.",control:({controlProps:e})=>(0,r.jsx)(z,{...e,min:"09:00",max:"17:00",defaultValue:"09:00"})})},L={name:"With seconds",args:{"aria-label":"Precise meeting time",defaultValue:"09:00:00",min:"09:00:00",max:"10:01:30",step:90,popupDescription:()=>"Choose a time in 90-second steps. The chooser scrolls in a short viewport."}},W={render:()=>(0,r.jsx)(l.z,{title:()=>"Appointment time","aria-invalid":!0,statusTone:"error",status:()=>"This time slot is unavailable.",control:({controlProps:e})=>(0,r.jsx)(z,{...e,defaultValue:"13:00"})})},N={args:{size:"sm","aria-label":"Time (small)",defaultValue:"10:30"}},H={args:{size:"lg","aria-label":"Time (large)",defaultValue:"16:00"}},U={name:"Full width",args:{fullWidth:!0,"aria-label":"Time",defaultValue:"08:00"}},_={args:{disabled:!0,"aria-label":"Time (disabled)",defaultValue:"12:00"}};function ChooserValidationExample(){let[e,a]=(0,t.useState)("09:00"),[s,i]=(0,t.useState)();return(0,r.jsx)(l.z,{title:()=>"Appointment time",helper:()=>"Choose an appointment between 9 AM and 11 AM.","aria-invalid":!!s,statusTone:"error",status:s?()=>s:void 0,control:({controlProps:t})=>(0,r.jsx)(z,{...t,value:e,min:"09:00",max:"11:00",step:1800,popupDescription:s?()=>s:void 0,onChange:e=>{e&&"10:00:00"===e.padEnd(8,":00")?i("The 10 AM appointment is booked. Choose another time."):(a(e),i(void 0))}})})}let B={render:()=>(0,r.jsx)(ChooserValidationExample,{})},I={args:{"aria-label":"Locally themed time",defaultValue:"09:00",style:{"--ui-time-picker-selected-bg":"rgb(3, 63, 83)","--ui-time-picker-selected-color":"rgb(255, 255, 255)"}}},q=["Showcase","Default","WithHelperText","WithSeconds","ErrorState","Small","Large","FullWidth","Disabled","LiveChooserValidation","InlineTokens"];w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Time picker sizes',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleGrid>
      {sizes.map((size) => (
        <Example key={size} title={exampleLabel(size)}>
          <TimePicker size={size} aria-label="Meeting time" defaultValue="09:30" />
        </Example>
      ))}
    </ExampleGrid>
  ),
}`,...w.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div>
      <TimePicker {...args} />
      <Text as="p" size="sm">
        Focus the time field and press ↓ to open. Use ← and → to move between columns and Done. Use ↑ and ↓ to change a
        value. On Done, press Enter or Space to confirm.
      </Text>
    </div>
  ),
  args: {
    'aria-label': 'Meeting time',
    defaultValue: '09:00',
  },
}`,...O.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormField
      title={() => 'Start time'}
      helper={() => 'Select a time between 9 AM and 5 PM.'}
      control={({ controlProps }) => <TimePicker {...controlProps} min="09:00" max="17:00" defaultValue="09:00" />}
    />
  ),
}`,...M.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'With seconds',
  args: {
    'aria-label': 'Precise meeting time',
    defaultValue: '09:00:00',
    min: '09:00:00',
    max: '10:01:30',
    step: 90,
    popupDescription: () => 'Choose a time in 90-second steps. The chooser scrolls in a short viewport.',
  },
}`,...L.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormField
      title={() => 'Appointment time'}
      aria-invalid
      statusTone="error"
      status={() => 'This time slot is unavailable.'}
      control={({ controlProps }) => <TimePicker {...controlProps} defaultValue="13:00" />}
    />
  ),
}`,...W.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    'aria-label': 'Time (small)',
    defaultValue: '10:30',
  },
}`,...N.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    'aria-label': 'Time (large)',
    defaultValue: '16:00',
  },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Full width',
  args: {
    fullWidth: true,
    'aria-label': 'Time',
    defaultValue: '08:00',
  },
}`,...U.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    'aria-label': 'Time (disabled)',
    defaultValue: '12:00',
  },
}`,..._.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => <ChooserValidationExample />,
}`,...B.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Locally themed time',
    defaultValue: '09:00',
    style: {
      '--ui-time-picker-selected-bg': 'rgb(3, 63, 83)',
      '--ui-time-picker-selected-color': 'rgb(255, 255, 255)',
    },
  },
}`,...I.parameters?.docs?.source}}}}}]);