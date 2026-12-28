"use strict";(globalThis.rspackChunkui_components||=[]).push([["tc"],{"./src/components/TimePicker/TimePicker.module.scss"(e,a){a.A={timepicker:"timepicker-a6JYpsE3D4",sm:"sm-lzprX7tKEP",md:"md-OkH5t5d3m_",lg:"lg-sk4pdP8PzH",input:"input-h5gKodi2dA",fullWidth:"fullWidth-zq4LCZBRLo",error:"error-uTvVEmFr2C",disabled:"disabled-rHmwLoqcFE"}},"./src/components/TimePicker/stories/TimePicker.stories.tsx"(e,a,s){s.r(a),s.d(a,{AvailableSlots:()=>q,Default:()=>O,Disabled:()=>_,ErrorState:()=>L,FullWidth:()=>U,InlineTokens:()=>I,Large:()=>N,LiveChooserValidation:()=>B,Showcase:()=>E,Small:()=>H,WithHelperText:()=>M,WithSeconds:()=>W,__namedExportsOrder:()=>G,default:()=>w});var r=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=s("./stories/support/Examples.tsx"),l=s("./src/components/FormField/FormField.tsx"),o=s("./src/components/Text/Text.tsx"),n=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),u=s("../ui-base/src/utilities/forwardRef/index.ts"),c=s("../ui-base/src/internal/dom/useScopedPortalTarget/useScopedPortalTarget.ts"),d=s("../ui-base/src/internal/forms/ariaInvalid.ts"),m=s("../ui-base/src/internal/dom/resolveKeyboardCommand.ts"),p=s("../ui-base/src/utilities/composeRefs/index.ts"),b=s("../ui-base/src/hooks/useControlledValue/useControlledValue.ts"),h=s("../ui-base/src/internal/forms/useNativeSubmit.ts"),f=s("../ui-base/src/internal/dom/useNativeControlAvailability/useNativeControlAvailability.ts"),g=s("../ui-base/src/hooks/useFocus/useFocus.ts"),v=s("../ui-base/src/hooks/useFocusVisible/useFocusVisible.ts"),x=s("../ui-base/src/hooks/useHover/useHover.ts"),T=s("../ui-base/src/utilities/mergeProps/index.ts"),k=s("../ui-base/src/components/BaseTimePicker/BaseTimePicker.module.scss"),C=s("../ui-base/src/internal/clockTime.ts"),S=s("../ui-base/src/components/BaseTimePicker/internal/timeUtils.ts"),P=s("../ui-base/src/components/BaseTimePicker/internal/TimeColumns.tsx"),D=s("../ui-base/src/components/BaseTimePicker/internal/useMountedTimeControl.ts"),V=s("../ui-base/src/components/BaseTimePicker/internal/useTimeDraft.ts"),y=s("../ui-base/src/internal/pickers/PickerDialog/internal/usePickerFormReset.ts"),A=s("../ui-base/src/internal/pickers/PickerDialog/PickerDialog.tsx");let j=m.E(["ArrowDown"]),F=u.R(function BaseTimePickerRender({ref:e,value:a,defaultValue:s,onChange:i,min:l,max:o,step:u=60,hourCycle:c=12,isTimeDisabled:d,disabled:F=!1,readOnly:R=!1,required:z=!1,name:w,id:E,formResetRoot:O,className:M,style:W,popupPortalTarget:L,popupDescription:H,"aria-label":N,"aria-labelledby":U,"aria-describedby":_,"aria-invalid":B,onHoverStart:I,onHoverEnd:q,onHoverChange:G,onFocusChange:K,onFocusVisibleChange:$}){let J=(0,t.useId)(),Y=E??J,X=(0,t.useId)(),Z=(0,t.useRef)(null),Q=(0,t.useRef)(null),ee=(0,t.useRef)(null),[ea,es]=(0,t.useState)(!1),er=(0,t.useRef)(null),{value:et,onChange:ei,reset:el}=b.j({value:a,defaultValue:s??"",onChange:i,isDisabled:F}),eo=S.T(u),en=(0,t.useMemo)(()=>S.a(l,o,eo),[l,o,eo]),eu=(0,t.useMemo)(()=>S.s(en,c,d),[en,c,d]),ec=(0,t.useMemo)(()=>S.F(et??"",eu),[et,eu]),ed=F||R,{text:em,setText:ep}=V.U(et??"",ed),eb=(0,t.useRef)({value:et??"",controlledValue:a,min:l,max:o,step:eo,columnData:eu,isOpen:ea});(0,t.useInsertionEffect)(function publishCommittedTimeState(){eb.current={value:et??"",controlledValue:a,min:l,max:o,step:eo,columnData:eu,isOpen:ea}});let eh=(0,t.useCallback)((e,a=Q.current)=>{if(!a)return;let{current:s}=eb;a.value=e,a.setCustomValidity(S.G(e,s.min,s.max,s.step,s.columnData.disabledSlots)?"":"Enter an available time.")},[]);ea&&ed&&es(!1);let ef=(0,t.useCallback)((e=Q.current)=>{eb.current.isOpen&&(eb.current.isOpen=!1,es(!1)),(!e||e.isConnected||e.matches(":disabled")||e.readOnly)&&(ep(eb.current.value),eh(eb.current.value,e))},[ep,eh]),eg=f.L(Q,ef),ev=O??("u"<typeof document?void 0:document),ex=a??s??"",{controlRef:eT,marker:ek,getMountedInput:eC}=D.m({identity:J,root:ev,text:em,acceptedValue:et??"",baseline:ex,min:l,max:o,step:eo,disabledSlots:eu.disabledSlots,disabled:F,readOnly:R}),{formResetRef:eS,settlePendingFormResets:eP,settleBeforeProposal:eD,beginOpening:eV,cancelOpening:ey,openingRequest:eA}=y.h({chooserOpen:ea&&!ed,unattachedTarget:ev?{root:ev,selector:`input[data-ui-time-control=${CSS.escape(J)}]`}:void 0,getForm:()=>Q.current?.form,descriptorResolution:"mounted",getControls:(e,a)=>[{input:Q.current??a??e.find(e=>"input"in e)?.input,defaultValue:ex}],onReset:e=>{let a=el()??"";eb.current.value=a,ep(a),eh(a,e.find(e=>"input"in e)?.input),eb.current.isOpen&&(eb.current.isOpen=!1,es(!1))}});h.N({inputs:[Q],retention:"mounted",reconcile:([e])=>{eP({flushReactUpdates:!1}),e?.isConnected&&(e.matches(":disabled")||e.readOnly)&&ef(e)}});let ej=(0,t.useCallback)((e,a)=>{let{current:s}=eb;if(!S.G(e,s.min,s.max,s.step,s.columnData.disabledSlots))return;let r=void 0===s.controlledValue?e:s.value;s.value=r,ep(r),eh(r,a),ei(e)},[ei,ep,eh]),eF=eo%60!=0||l?.split(":")[2]||o?.split(":")[2]?"HH:mm:ss":"HH:mm",eR=(0,t.useCallback)(e=>{let a=e.currentTarget,s=a.value;if(eD(),a!==eC()||!a.isConnected)return;if(a.matches(":disabled")||a.readOnly)return void ef(a);let{current:r}=eb;S.G(s,r.min,r.max,r.step,r.columnData.disabledSlots)?ej(s,a):(ep(r.value,s),eh(s,a))},[eD,eC,ef,ep,ej,eh]),ez=(0,t.useCallback)(e=>{if(eD(),eg())return;let{current:a}=eb,s=S.F(a.value,a.columnData);if(!s)return;let r={...s,...e},t=S.$(r,a.columnData,e);t&&ej(t)},[eD,eg,ej]),ew=(0,t.useCallback)(()=>{eP({flushReactUpdates:!1}),ey(),eb.current.isOpen=!1,es(!1)},[eP,ey]),eE=(0,t.useCallback)(e=>{let a=e&&m.L(e,j);if(a?.kind==="ignored"||e?.key==="ArrowDown"&&a?.kind==="unbound")return;eP({flushReactUpdates:!1});let s=Q.current;if(a?.kind==="unbound"||!s||e&&e.currentTarget!==s||eg())return;e?.preventDefault();let r=!!e||!eb.current.isOpen,t=eV(s);s.focus(),!t.isCurrent()||Q.current!==s||eg()||(r?(eP({flushReactUpdates:!1}),t.commit()&&(eb.current.isOpen=!0,es(!0))):ew())},[eP,eg,eV,ew]),eO=(0,t.useCallback)(()=>{if(eD(),eg())return;let{current:e}=eb,a=S.F(e.value,e.columnData),s=a?S.$(a,e.columnData):null;s&&C.D(s)!==C.D(e.value)&&ej(s),ew()},[eD,eg,ej,ew]),{hoverProps:eM,isHovered:eW}=x.M({isDisabled:F,onHoverStart:I,onHoverEnd:q,onHoverChange:G}),{focusProps:eL}=g.i({isDisabled:F,onFocusChange:K}),{isFocusVisible:eH,isFocused:eN,focusVisibleProps:eU,focusVisibleRef:e_}=v.Y({isDisabled:F,onFocusVisibleChange:$}),eB=p.s(Q,eT),eI=p.s(eB,eS,e_);p.C(e,()=>Q.current,[e]);let eq=(0,t.useCallback)(e=>{eP({flushReactUpdates:!1});let a=eb.current.value;ep(a),e.currentTarget===Q.current&&eh(a)},[eP,ep,eh]),eG=T.v({onBlur:eq},eL,eU),eK=ea&&!ed;return(0,r.jsxs)("div",{ref:Z,className:n.A(k.A.reset,M),style:W,"data-hovered":eW||void 0,"data-focused":eN||void 0,"data-focus-visible":eH||void 0,"data-disabled":F||void 0,...eM,children:[(0,r.jsxs)("div",{ref:ee,className:k.A.field,"data-part":"field",children:[(0,r.jsx)("input",{ref:eI,id:Y,type:"text",role:"combobox",defaultValue:ex,inputMode:"numeric",pattern:"^([01][0-9]|2[0-3]):[0-5][0-9](:[0-5][0-9])?$",placeholder:eF,autoComplete:"off",spellCheck:!1,disabled:F,readOnly:R,required:z,name:w,className:k.A.input,onInput:eR,onKeyDown:eE,"aria-disabled":F||void 0,"aria-required":z||void 0,"aria-readonly":R||void 0,"aria-invalid":B,"aria-label":N,"aria-labelledby":U,"aria-describedby":_,"aria-haspopup":"dialog","aria-expanded":eK,"aria-controls":eK?X:void 0,"data-part":"input","data-ui-time-control":J,...eG}),ek,(0,r.jsx)("button",{type:"button",className:k.A.trigger,"data-part":"trigger","aria-label":"Open time options",onClick:()=>eE(),disabled:F||R,tabIndex:-1,children:"▾"})]}),(0,r.jsxs)(A.P,{anchorRef:Q,fieldRef:ee,open:eK,onOpenChange:ew,id:X,label:"Time options",labelLang:"en",description:H,className:k.A.popup,ownerClassName:M,portalTarget:L,initialFocusRef:er,openingRequest:eA,children:[(0,r.jsxs)("div",{className:k.A.popupHeader,"data-part":"popup-header",children:[(0,r.jsx)("span",{"data-part":"popup-label",children:"Select time"}),(0,r.jsx)("span",{"data-part":"popup-value",children:et||eF})]}),(0,r.jsx)(P.z,{data:eu,selection:ec,onSelect:ez,onDone:eO,focusRef:er})]})]})});var R=s("./src/components/TimePicker/TimePicker.module.scss");let z=u.R(function TimePickerRender({ref:e,size:a="md",fullWidth:s=!1,className:i,style:l,"aria-invalid":o,...u}){let[m,p]=(0,t.useState)(null),b=c.n(m),h=n.A(R.A.timepicker,R.A[a],d.J(o)&&R.A.error,s&&R.A.fullWidth,u.disabled&&R.A.disabled,i);return(0,r.jsx)("div",{ref:p,className:h,style:l,children:(0,r.jsx)(F,{ref:e,...u,popupPortalTarget:b??void 0,className:R.A.input,"aria-invalid":o})})});var w={title:"Components/TimePicker",component:z,tags:["autodocs"],argTypes:{hourCycle:{control:"radio",options:[12,24],description:"Hour display in the chooser"},size:{control:"select",options:["sm","md","lg"],description:"Size",table:{defaultValue:{summary:"md"}}},fullWidth:{control:"boolean",description:"Full width"},disabled:{control:"boolean",description:"Disabled"}}};let E={name:"Time picker sizes",parameters:{controls:{disable:!0}},render:()=>(0,r.jsx)(i.J,{children:i.L.map(e=>(0,r.jsx)(i.R,{title:i.h(e),children:(0,r.jsx)(z,{size:e,"aria-label":"Meeting time",defaultValue:"09:30"})},e))})},O={render:e=>(0,r.jsxs)("div",{children:[(0,r.jsx)(z,{...e}),(0,r.jsx)(o.E,{as:"p",size:"sm",children:"Focus the time field and press ↓ to open. Use ← and → to move between columns and Done. Use ↑ and ↓ to change a value. On Done, press Enter or Space to confirm."})]}),args:{"aria-label":"Meeting time",defaultValue:"09:00"}},M={render:()=>(0,r.jsx)(l.z,{title:()=>"Start time",helper:()=>"Select a time between 9 AM and 5 PM.",control:({controlProps:e})=>(0,r.jsx)(z,{...e,min:"09:00",max:"17:00",defaultValue:"09:00"})})},W={name:"With seconds",args:{"aria-label":"Precise meeting time",defaultValue:"09:00:00",min:"09:00:00",max:"10:01:30",step:90,popupDescription:()=>"Choose a time in 90-second steps. The chooser scrolls in a short viewport."}},L={render:()=>(0,r.jsx)(l.z,{title:()=>"Appointment time","aria-invalid":!0,statusTone:"error",status:()=>"This time slot is unavailable.",control:({controlProps:e})=>(0,r.jsx)(z,{...e,defaultValue:"13:00"})})},H={args:{size:"sm","aria-label":"Time (small)",defaultValue:"10:30"}},N={args:{size:"lg","aria-label":"Time (large)",defaultValue:"16:00"}},U={name:"Full width",args:{fullWidth:!0,"aria-label":"Time",defaultValue:"08:00"}},_={args:{disabled:!0,"aria-label":"Time (disabled)",defaultValue:"12:00"}};function ChooserValidationExample(){let[e,a]=(0,t.useState)("09:00"),[s,i]=(0,t.useState)();return(0,r.jsx)(l.z,{title:()=>"Appointment time",helper:()=>"Choose an appointment between 9 AM and 11 AM.","aria-invalid":!!s,statusTone:"error",status:s?()=>s:void 0,control:({controlProps:t})=>(0,r.jsx)(z,{...t,value:e,min:"09:00",max:"11:00",step:1800,popupDescription:s?()=>s:void 0,onChange:e=>{e&&"10:00:00"===e.padEnd(8,":00")?i("The 10 AM appointment is booked. Choose another time."):(a(e),i(void 0))}})})}let B={render:()=>(0,r.jsx)(ChooserValidationExample,{})},I={args:{"aria-label":"Locally themed time",defaultValue:"09:00",style:{"--ui-time-picker-selected-bg":"rgb(3, 63, 83)","--ui-time-picker-selected-color":"rgb(255, 255, 255)"}}},q={name:"24-hour clock with unavailable slots",args:{"aria-label":"Appointment time",defaultValue:"13:30",hourCycle:24,min:"09:00",max:"17:00",step:1800,isTimeDisabled:e=>e.startsWith("12:"),popupDescription:()=>"The noon hour is unavailable."}},G=["Showcase","Default","WithHelperText","WithSeconds","ErrorState","Small","Large","FullWidth","Disabled","LiveChooserValidation","InlineTokens","AvailableSlots"];E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
}`,...E.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
}`,...M.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'With seconds',
  args: {
    'aria-label': 'Precise meeting time',
    defaultValue: '09:00:00',
    min: '09:00:00',
    max: '10:01:30',
    step: 90,
    popupDescription: () => 'Choose a time in 90-second steps. The chooser scrolls in a short viewport.',
  },
}`,...W.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormField
      title={() => 'Appointment time'}
      aria-invalid
      statusTone="error"
      status={() => 'This time slot is unavailable.'}
      control={({ controlProps }) => <TimePicker {...controlProps} defaultValue="13:00" />}
    />
  ),
}`,...L.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    'aria-label': 'Time (small)',
    defaultValue: '10:30',
  },
}`,...H.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    'aria-label': 'Time (large)',
    defaultValue: '16:00',
  },
}`,...N.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...I.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: '24-hour clock with unavailable slots',
  args: {
    'aria-label': 'Appointment time',
    defaultValue: '13:30',
    hourCycle: 24,
    min: '09:00',
    max: '17:00',
    step: 1800,
    isTimeDisabled: (time) => time.startsWith('12:'),
    popupDescription: () => 'The noon hour is unavailable.',
  },
}`,...q.parameters?.docs?.source}}}}}]);