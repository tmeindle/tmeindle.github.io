/*! LICENSE: components-Switch-stories-Switch-stories.12222c70.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([[79],{"./src/components/Switch/stories/Switch.stories.tsx"(e,a,t){t.r(a),t.d(a,{Checked:()=>P,DarkMode:()=>U,Default:()=>L,Disabled:()=>O,DisabledChecked:()=>E,Large:()=>N,LightAndDarkSideBySide:()=>V,LightMode:()=>X,Loading:()=>I,LoadingChecked:()=>A,Medium:()=>T,Showcase:()=>D,Small:()=>z,Uncontrolled:()=>M,WithoutLabel:()=>G,__namedExportsOrder:()=>B,default:()=>_});var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),l=t("./src/components/FlexLayout/FlexLayout.tsx"),n=t("./stories/support/Examples.tsx"),o=t("./src/components/FormField/FormField.tsx"),i=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),c=t("../ui-base/src/utilities/forwardRef/index.ts"),d=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),u=t("../ui-base/src/internal/dom/composedTree.ts"),m=t("../ui-base/src/utilities/composeRefs/index.ts"),p=t("../ui-base/src/hooks/useControlledValue/useControlledValue.ts"),g=t("../ui-base/src/internal/react/useCommittedRef.ts"),h=t("../ui-base/src/hooks/useFormReset/useFormReset.ts"),b=t("../ui-base/src/hooks/useFormReset/internal/useCheckableResetPublication.ts"),f=t("../ui-base/src/hooks/useFocus/useFocus.ts"),x=t("../ui-base/src/hooks/useFocusVisible/useFocusVisible.ts"),k=t("../ui-base/src/hooks/useHover/useHover.ts"),v=t("../ui-base/src/utilities/mergeProps/index.ts"),w=t("../ui-base/src/internal/dom/nativeDomAccess.ts");function exposeCheckednessProposal(e,a){let t=Object.getOwnPropertyDescriptor(e,"checked"),s=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e),"checked"),l=t?.get?.bind(e)??s.get.bind(e),n=t?.set?.bind(e)??s.set.bind(e),o=s.get.call(e),i=o!==a,stop=()=>{i=!1},c=u._(e),d=w.j(c),stopExposingOnReset=a=>{a.target===e.form&&stop()};return d.addEventListener.call(c,"reset",stopExposingOnReset,!0),Object.defineProperty(e,"checked",{configurable:!0,enumerable:t?.enumerable??s.enumerable,get:()=>(s.get.call(e)!==o&&(i=!1),i?a:l()),set(e){i=!1,n(e)}}),{stop,restore:()=>{d.removeEventListener.call(c,"reset",stopExposingOnReset,!0),t?Object.defineProperty(e,"checked",t):Reflect.deleteProperty(e,"checked")}}}function useSwitchCheckednessProposal({onChange:e,committedCheckednessRef:a,ownsInput:t,settleMountedInput:s}){let l=(0,d.useRef)(null),n=(0,d.useRef)(null);return(0,d.useInsertionEffect)(()=>()=>{l.current?.(),n.current?.restore(),n.current=null},[]),(0,d.useLayoutEffect)(function revealLiveCheckednessBeforeLayoutPreparation(){n.current?.stop()}),{prepareControlledChange:(e,s)=>{if(!s||!a.current.isControlled)return;l.current?.();let n=w.j(s),reconcile=s=>{if(!s.isTrusted||s.target!==e||!t(e))return;let{current:l}=a;l.isControlled&&(e.checked=l.checked)},release=()=>{l.current===release&&(n.removeEventListener.call(s,"change",reconcile,!0),l.current=null)};return l.current=release,n.addEventListener.call(s,"change",reconcile,!0),release},notifyCheckednessProposal:t=>{if(!e)return;let{input:l,nextChecked:o,getChangeEvent:i}=t,c=i(),d=exposeCheckednessProposal(l,o);n.current=d,c.currentTarget=l;try{e(c)}finally{if(c.currentTarget=null,n.current===d&&(n.current=null,d.restore()),s(l)){let{current:e}=a;e.isControlled&&(l.checked=e.checked)}}}}}let[y,S=0]=d.version.split(".").map(Number),j=18===y||19===y&&S<2;function changeEventFromClick(e,a){return{nativeEvent:e.nativeEvent,target:a,currentTarget:a,type:"change",bubbles:e.bubbles,cancelable:e.cancelable,defaultPrevented:e.defaultPrevented,eventPhase:e.eventPhase,isTrusted:e.isTrusted,timeStamp:e.timeStamp,preventDefault(){e.preventDefault(),this.defaultPrevented=!0},isDefaultPrevented:()=>e.isDefaultPrevented(),stopPropagation:()=>e.stopPropagation(),isPropagationStopped:()=>e.isPropagationStopped(),persist:()=>e.persist()}}function scheduleNextClick(e){let a=e[0];if(!a)return;let{input:t,click:s}=a,l=u.D(t.ownerDocument),complete=()=>{try{a.complete()}finally{e.shift(),scheduleNextClick(e)}},settleAfterClickPropagation=()=>{s.nativeEvent.eventPhase!==Event.NONE?l?l.setTimeout(complete,0):setTimeout(complete,0):complete()};l?l.queueMicrotask(settleAfterClickPropagation):queueMicrotask(settleAfterClickPropagation)}let C=c.R(function BaseSwitchRender({ref:e,checked:a,defaultChecked:t,disabled:l=!1,readOnly:n=!1,className:o,onChange:c,onClick:w,onKeyDown:y,onFocus:S,onBlur:C,onHoverStart:F,onHoverEnd:R,onHoverChange:_,onFocusChange:D,onFocusVisibleChange:L,id:P,name:O,value:E,form:I,formResetRoot:A,tabIndex:z,"aria-label":T,"aria-labelledby":N,"aria-describedby":G,"aria-invalid":M}){let V=(0,d.useRef)(null),X=(0,d.useRef)(null),U=(0,d.useId)(),B=A??("u"<typeof document?void 0:document),W=B?`input[data-ui-switch-owner=${CSS.escape(U)}]`:"",H=(0,d.useRef)(!1);(0,d.useInsertionEffect)(function trackNativeInputOwner(){return H.current=!0,()=>{H.current=!1}},[]),(0,d.useEffect)(function trackLegacyHiddenInputOwner(){if(j)return H.current=!0,()=>{V.current||(H.current=!1)}},[]);let J=(0,d.useRef)(!0),K=(0,d.useRef)(0),Y=(0,d.useRef)([]),{value:Z=!1,onChange:Q,reset:$}=p.j({value:a,defaultValue:t??!1,isDisabled:l}),ee=g.R({isControlled:void 0!==a,checked:Z});(0,d.useInsertionEffect)(function publishControlledCheckedness(){let e=J.current;if(J.current=!1,e||void 0===a)return;let t=X.current;if(!t&&B){let e=u.L(B,"querySelectorAll",[W]);e?.length===1&&([t]=e,X.current=t)}t?.isConnected&&(t.checked=a)},[a,B,W]),(0,d.useLayoutEffect)(function attachControlledCheckedness(){let e=V.current;e&&(X.current=e,void 0!==a&&e.checked!==a&&(e.checked=a))},[a]);let{prepareControlledChange:er,notifyCheckednessProposal:ea}=useSwitchCheckednessProposal({onChange:c,committedCheckednessRef:ee,ownsInput,settleMountedInput}),{publicationRef:et,trackPendingPublication:es,shouldPublishActivation:el,hasUnpublishedCheckedness:en}=b.x(),{formResetRef:eo,settlePendingFormResets:ei}=h.F({unattachedTarget:B?{root:B,selector:W}:void 0,getForm:()=>V.current?.form,descriptorResolution:"mounted",getControls:(e,s)=>{let l=V.current??s??e.find(e=>"input"in e)?.input;return l&&X.current&&X.current!==l?[]:(l&&(X.current=l),[{input:l,defaultChecked:a??t??!1,checkedResetPublication:"activation",onResetCapture:(e,a,t)=>{et(e),es(e,a,t)}}])},onReset:e=>{K.current+=1;let a=$()??!1,t=e.find(e=>"input"in e)?.input;!t?.isConnected||!ee.current.isControlled||t.checked===a||t.defaultChecked===a&&en(t)||(t.checked=a)}}),{hoverProps:ec,isHovered:ed}=k.M({isDisabled:l,onHoverStart:F,onHoverEnd:R,onHoverChange:_}),{focusProps:eu}=f.i({isDisabled:l,onFocusChange:D}),{isFocusVisible:em,isFocused:ep,focusVisibleProps:eg,focusVisibleRef:eh}=x.Y({isDisabled:l,onFocusVisibleChange:L}),eb=m.s(V,et,eo),ef=m.s(eb,eh);m.C(e,()=>V.current,[]);let ex={};S&&(ex.onFocus=S),C&&(ex.onBlur=C);let ek=v.v(ec,eu,eg,ex);function ownsInput(e){return H.current&&X.current===e&&e.isConnected}function settleMountedInput(e){return!!ownsInput(e)&&(ei(),ownsInput(e))}return(0,s.jsx)("input",{ref:ef,type:"checkbox",role:"switch","data-ui-switch-owner":U,defaultChecked:J.current?Z:void 0,disabled:l,"aria-disabled":l||void 0,"aria-readonly":!!n&&!l||void 0,className:i.A("reset-U5dn_wkXvp",o),...ek,onClickCapture:e=>{if(void 0===u.T(e.nativeEvent,"button"))return;let a=e.currentTarget;if(!H.current||!a.isConnected||(X.current??=a,X.current!==a))return;et(a);let t=a.checked;if(ei({flushReactUpdates:!1}),!ownsInput(a))return;n?(e.preventDefault(),a.checked=!t):el(a)?(a.checked=!t,u.u(a,"checked",t)):a.checked!==t&&(a.checked=t);let s=er(a,e.nativeEvent.currentTarget),l={input:a,click:e,nextChecked:t,resetVersion:K.current,complete:()=>{s?.(),(e=>{let{input:a,click:t,change:s,nextChecked:l,resetVersion:o}=e;if(!settleMountedInput(a))return;let{current:i}=ee;if(i.isControlled&&(a.checked=i.checked),n||t.nativeEvent.defaultPrevented){i.isControlled||Reflect.set(a,"checked",a.checked);return}K.current===o&&Q(l),ea({input:a,nextChecked:l,getChangeEvent:()=>s??changeEventFromClick(t,a)})})(l)}};1===Y.current.push(l)&&scheduleNextClick(Y.current)},onClick:w,onChange:e=>{let a=Y.current.find(({click:a,input:t})=>a.nativeEvent===e.nativeEvent&&t===e.currentTarget);a&&(a.change=e)},onKeyDown:y,"data-hovered":ed||void 0,"data-focused":ep||void 0,"data-focus-visible":em||void 0,"data-disabled":l||void 0,id:P,name:O,value:E??"on",form:I,tabIndex:z,"aria-label":T,"aria-labelledby":N,"aria-describedby":G,"aria-invalid":M})});var F={input:"input-ALYaVBLiKL",thumb:"thumb-GJi8jZp0Ri",track:"track-L6zzKnyHbw","track-sm":"track-sm-bLxzE_1rr0",trackSm:"track-sm-bLxzE_1rr0","track-md":"track-md-GlriJVd4ju",trackMd:"track-md-GlriJVd4ju","track-lg":"track-lg-Dgd31h6lNm",trackLg:"track-lg-Dgd31h6lNm","thumb-sm":"thumb-sm-j4THqwsGkg",thumbSm:"thumb-sm-j4THqwsGkg","thumb-md":"thumb-md-chDEZcZSHr",thumbMd:"thumb-md-chDEZcZSHr","thumb-lg":"thumb-lg-dvva1DsBvU",thumbLg:"thumb-lg-dvva1DsBvU",spinner:"spinner-zAwUvTLajM","switch-spin":"switch-spin-I5rRqvHuI0",switchSpin:"switch-spin-I5rRqvHuI0",wrapper:"wrapper-UjsELCGtJY"};let R=c.R(function SwitchRender({ref:e,size:a="md",loading:t=!1,checked:l,defaultChecked:n,disabled:o=!1,className:c,onChange:d,...u}){let m=i.A(F.track,F[`track-${a}`]);return(0,s.jsx)("span",{className:F.wrapper,children:(0,s.jsxs)("span",{className:m,children:[(0,s.jsx)(C,{ref:e,...u,checked:l,defaultChecked:n,disabled:o||t,className:i.A(F.input,c??""),onChange:d}),(0,s.jsx)("span",{"aria-hidden":"true",className:i.A(F.thumb,F[`thumb-${a}`]),children:t?(0,s.jsx)("span",{className:F.spinner}):null})]})})});var _={title:"Components/Switch",component:R,tags:["autodocs"],argTypes:{checked:{control:"boolean",description:"Controlled on/off state; pair with onChange. Use defaultChecked for an interactive initial state.",table:{defaultValue:{summary:"false"}}},size:{control:"select",options:["sm","md","lg"],description:"Size of the switch",table:{defaultValue:{summary:"md"}}},disabled:{control:"boolean",description:"Disables the switch",table:{defaultValue:{summary:"false"}}},loading:{control:"boolean",description:"Shows loading state",table:{defaultValue:{summary:"false"}}}},render:e=>(0,s.jsx)(SwitchField,{...e}),args:{"aria-label":"Enable feature"}};function SwitchField({"aria-label":e,disabled:a,readOnly:t,...l}){return(0,s.jsx)(o.z,{title:e?()=>e:void 0,disabled:a,readOnly:t,control:({controlProps:e})=>(0,s.jsx)(R,{...l,...e})})}let D={name:"States and sizes",parameters:{controls:{disable:!0}},render:()=>(0,s.jsx)(n.U,{label:"Switch comparison",rowHeading:"State",rows:["off","on","loading","disabled"],columns:n.L,cell:(e,a)=>(0,s.jsx)(SwitchField,{size:a,defaultChecked:"on"===e,loading:"loading"===e,disabled:"disabled"===e,"aria-label":"Send delivery updates"})})},L={args:{"aria-label":"Notifications"}},P={args:{defaultChecked:!0,"aria-label":"Notifications"}},O={args:{disabled:!0,"aria-label":"Unavailable"}},E={name:"Disabled (checked)",args:{checked:!0,disabled:!0,"aria-label":"Locked on"}},I={args:{loading:!0,"aria-label":"Saving…"}},A={name:"Loading (checked)",args:{checked:!0,loading:!0,"aria-label":"Updating…"}},z={args:{size:"sm","aria-label":"Small switch"}},T={args:{size:"md","aria-label":"Medium switch"}},N={args:{size:"lg","aria-label":"Large switch"}},G={render:e=>(0,s.jsx)(R,{...e}),name:"Without label (aria-label)",args:{"aria-label":"Toggle dark mode"}},M={render:()=>(0,s.jsxs)(l.A,{direction:"column",gap:"xs",children:[(0,s.jsx)(SwitchField,{"aria-label":"Initially off (uncontrolled)",defaultChecked:!1}),(0,s.jsx)(SwitchField,{"aria-label":"Initially on (uncontrolled)",defaultChecked:!0})]})},V={name:"Light & Dark (side by side)",parameters:{layout:"fullscreen"},render:()=>(0,s.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",minHeight:"100vh"},children:[(0,s.jsxs)("div",{"data-theme":"light",style:{display:"flex",flexDirection:"column",gap:"0.75rem",padding:"2rem",background:"var(--ui-color-background)"},children:[(0,s.jsx)("p",{style:{color:"var(--ui-color-text-secondary)",fontSize:"0.75rem",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.05em",margin:0},children:"Light Mode"}),(0,s.jsx)(SwitchField,{"aria-label":"Off"}),(0,s.jsx)(SwitchField,{defaultChecked:!0,"aria-label":"On"}),(0,s.jsx)(SwitchField,{disabled:!0,"aria-label":"Disabled"}),(0,s.jsx)(SwitchField,{checked:!0,disabled:!0,"aria-label":"Disabled on"}),(0,s.jsx)(SwitchField,{loading:!0,"aria-label":"Loading…"}),(0,s.jsx)(SwitchField,{checked:!0,loading:!0,"aria-label":"Updating…"}),(0,s.jsx)(SwitchField,{size:"sm","aria-label":"Small"}),(0,s.jsx)(SwitchField,{size:"lg","aria-label":"Large"})]}),(0,s.jsxs)("div",{"data-theme":"dark",style:{display:"flex",flexDirection:"column",gap:"0.75rem",padding:"2rem",background:"var(--ui-color-background)"},children:[(0,s.jsx)("p",{style:{color:"var(--ui-color-text-secondary)",fontSize:"0.75rem",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.05em",margin:0},children:"Dark Mode"}),(0,s.jsx)(SwitchField,{"aria-label":"Off"}),(0,s.jsx)(SwitchField,{defaultChecked:!0,"aria-label":"On"}),(0,s.jsx)(SwitchField,{disabled:!0,"aria-label":"Disabled"}),(0,s.jsx)(SwitchField,{checked:!0,disabled:!0,"aria-label":"Disabled on"}),(0,s.jsx)(SwitchField,{loading:!0,"aria-label":"Loading…"}),(0,s.jsx)(SwitchField,{checked:!0,loading:!0,"aria-label":"Updating…"}),(0,s.jsx)(SwitchField,{size:"sm","aria-label":"Small"}),(0,s.jsx)(SwitchField,{size:"lg","aria-label":"Large"})]})]})},X={args:L.args,globals:{theme:"light"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]},U={args:L.args,globals:{theme:"dark"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]},B=["Showcase","Default","Checked","Disabled","DisabledChecked","Loading","LoadingChecked","Small","Medium","Large","WithoutLabel","Uncontrolled","LightAndDarkSideBySide","LightMode","DarkMode"];D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'States and sizes',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleMatrix
      label="Switch comparison"
      rowHeading="State"
      rows={['off', 'on', 'loading', 'disabled'] as const}
      columns={sizes}
      cell={(state, size) => (
        <SwitchField
          size={size}
          defaultChecked={state === 'on'}
          loading={state === 'loading'}
          disabled={state === 'disabled'}
          aria-label="Send delivery updates"
        />
      )}
    />
  ),
}`,...D.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Notifications',
  },
}`,...L.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    defaultChecked: true,
    'aria-label': 'Notifications',
  },
}`,...P.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    'aria-label': 'Unavailable',
  },
}`,...O.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Disabled (checked)',
  args: {
    checked: true,
    disabled: true,
    'aria-label': 'Locked on',
  },
}`,...E.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    loading: true,
    'aria-label': 'Saving…',
  },
}`,...I.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Loading (checked)',
  args: {
    checked: true,
    loading: true,
    'aria-label': 'Updating…',
  },
}`,...A.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    'aria-label': 'Small switch',
  },
}`,...z.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'md',
    'aria-label': 'Medium switch',
  },
}`,...T.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    'aria-label': 'Large switch',
  },
}`,...N.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: (args) => <Switch {...args} />,
  name: 'Without label (aria-label)',
  args: {
    'aria-label': 'Toggle dark mode',
  },
}`,...G.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FlexLayout direction="column" gap="xs">
      <SwitchField aria-label="Initially off (uncontrolled)" defaultChecked={false} />
      <SwitchField aria-label="Initially on (uncontrolled)" defaultChecked />
    </FlexLayout>
  ),
}`,...M.parameters?.docs?.source},description:{story:"Uncontrolled — no `checked` or `onChange` props.\n`defaultChecked` sets the initial state; the track and thumb update on interaction.",...M.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Light & Dark (side by side)',
  parameters: { layout: 'fullscreen' },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: '100vh' }}>
      <div
        data-theme="light"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
          padding: '2rem',
          background: 'var(--ui-color-background)',
        }}
      >
        <p
          style={{
            color: 'var(--ui-color-text-secondary)',
            fontSize: '0.75rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            margin: 0,
          }}
        >
          Light Mode
        </p>
        <SwitchField aria-label="Off" />
        <SwitchField defaultChecked aria-label="On" />
        <SwitchField disabled aria-label="Disabled" />
        <SwitchField checked disabled aria-label="Disabled on" />
        <SwitchField loading aria-label="Loading…" />
        <SwitchField checked loading aria-label="Updating…" />
        <SwitchField size="sm" aria-label="Small" />
        <SwitchField size="lg" aria-label="Large" />
      </div>
      <div
        data-theme="dark"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
          padding: '2rem',
          background: 'var(--ui-color-background)',
        }}
      >
        <p
          style={{
            color: 'var(--ui-color-text-secondary)',
            fontSize: '0.75rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            margin: 0,
          }}
        >
          Dark Mode
        </p>
        <SwitchField aria-label="Off" />
        <SwitchField defaultChecked aria-label="On" />
        <SwitchField disabled aria-label="Disabled" />
        <SwitchField checked disabled aria-label="Disabled on" />
        <SwitchField loading aria-label="Loading…" />
        <SwitchField checked loading aria-label="Updating…" />
        <SwitchField size="sm" aria-label="Small" />
        <SwitchField size="lg" aria-label="Large" />
      </div>
    </div>
  ),
}`,...V.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,t,s="";if("string"==typeof e||"number"==typeof e)s+=e;else if("object"==typeof e)if(Array.isArray(e)){var l=e.length;for(a=0;a<l;a++)e[a]&&(t=r(e[a]))&&(s&&(s+=" "),s+=t)}else for(t in e)e[t]&&(s&&(s+=" "),s+=t);return s}a.A=function clsx(){for(var e,a,t=0,s="",l=arguments.length;t<l;t++)(e=arguments[t])&&(a=r(e))&&(s&&(s+=" "),s+=a);return s}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),l=Symbol.for("react.element"),n=Symbol.for("react.fragment"),o=Object.prototype.hasOwnProperty,i=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,t){var s,n={},d=null,u=null;for(s in void 0!==t&&(d=""+t),void 0!==a.key&&(d=""+a.key),void 0!==a.ref&&(u=a.ref),a)o.call(a,s)&&!c.hasOwnProperty(s)&&(n[s]=a[s]);if(e&&e.defaultProps)for(s in a=e.defaultProps)void 0===n[s]&&(n[s]=a[s]);return{$$typeof:l,type:e,key:d,ref:u,props:n,_owner:i.current}}a.Fragment=n,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,t){e.exports=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/components/BaseLabel/BaseLabel.tsx"(e,a,t){t.d(a,{y:()=>n});var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),l=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");let n=t("../ui-base/src/utilities/forwardRef/index.ts").R(function BaseLabelRender({ref:e,htmlFor:a,children:t,required:n=!1,requiredIndicator:o,description:i,descriptionId:c,id:d,className:u,style:m,"data-part":p}){let g=l.A("label-ABj5ogmAuk",u);return(0,s.jsxs)("label",{ref:e,htmlFor:a,id:d,className:g,style:m,"data-part":p,children:[(0,s.jsxs)("span",{className:"text-CrwPd8JCAc",children:[t,n&&(0,s.jsx)("span",{className:"requiredIndicator-CtALPwX2ID","data-part":"required-indicator","aria-hidden":"true",children:null!=o?o():"*"})]}),null!=i&&(0,s.jsx)("span",{id:c,className:"description-PlbKciNvs3","data-part":"description",children:i()})]})})},"../ui-base/src/components/FieldStatus/FieldStatus.tsx"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");let l=t("../ui-base/src/utilities/forwardRef/index.ts").R(function FieldStatusRender({ref:e,tone:a="neutral",...t}){return(0,s.jsx)("div",{...t,ref:e,"data-part":"status","data-tone":a})});t.d(a,{},{v:l})},"../ui-base/src/components/FieldText/FieldText.tsx"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");let l=t("../ui-base/src/utilities/forwardRef/index.ts").R(function FieldTextRender({ref:e,part:a="description",...t}){return(0,s.jsx)("div",{...t,ref:e,"data-part":a})});t.d(a,{},{c:l})},"../ui-base/src/hooks/useControlledValue/useControlledValue.ts"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),l=t("../ui-base/src/internal/react/useCommittedRef.ts");function useControlledValue(e){let{value:a,defaultValue:t}=e,n=(0,s.useRef)(void 0!==a);(0,s.useLayoutEffect)(function warnOnControlledToUncontrolledTransition(){n.current=void 0!==a});let o=l.R(e),[i,c]=(0,s.useState)(()=>t),d=(0,s.useRef)(t);return{value:void 0!==a?a:i,onChange:(0,s.useCallback)(e=>{let a="function"==typeof e?e(void 0!==o.current.value?o.current.value:d.current):e;void 0===o.current.value&&(d.current=a,c(()=>a)),o.current.isDisabled||o.current.onChange?.(a)},[o]),reset:(0,s.useCallback)(e=>{let a=o.current;if(void 0!==a.value)return a.value;let t=e?e(d.current,a.defaultValue):a.defaultValue;return d.current=t,c(()=>t),t},[o])}}t.d(a,{},{j:useControlledValue})},"../ui-base/src/hooks/useFormReset/internal/useCheckableResetPublication.ts"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),l=t("../ui-base/src/internal/dom/composedTree.ts"),n=t("../ui-base/src/hooks/useFormReset/internal/isNativeResetDispatching.ts");let[o,i=0]=s.version.split(".").map(Number),c=18===o||19===o&&i<2;function findCheckedAccessor(e){let a=e;for(;a;){let e=Object.getOwnPropertyDescriptor(a,"checked");if(e?.get&&e.set)return e;a=Object.getPrototypeOf(a)}throw Error("Missing native checked accessor")}function ownsAccessor(e,a){let t=Object.getOwnPropertyDescriptor(e,"checked");return Reflect.get(t??{},"get")===Reflect.get(a,"get")&&Reflect.get(t??{},"set")===Reflect.get(a,"set")&&t?.configurable===a.configurable&&t?.enumerable===a.enumerable}function resolveCompletedPublications(e){for(let[a,t]of e.pendingPublications)("reset"===a.type?n.d(a):a.eventPhase!==Event.NONE)||(t()&&(e.publishedCheckedness="pending"),e.pendingPublications.delete(a))}function createCheckedSetter(e,a){return function setChecked(t){this===e.input&&resolveCompletedPublications(e),a.set.call(this,t),this===e.input&&(e.publishedCheckedness=l.T(this,"checked"))}}function useCheckableResetPublication(){let e=(0,s.useRef)(null),a=(0,s.useRef)(!1),t=(0,s.useRef)(0),n=(0,s.useRef)(0),o=(0,s.useCallback)(()=>{e.current?.release(),e.current=null},[]),i=(0,s.useCallback)(s=>{t.current+=1;let l=t.current;if(!s){let s=e.current;s&&a.current&&queueMicrotask(()=>{t.current===l&&e.current===s&&o()});return}if(e.current?.input===s)return;o();let n=Object.getOwnPropertyDescriptor(s,"checked"),i=findCheckedAccessor(s),c={input:s,publishedCheckedness:void 0,pendingPublications:new Map,release:()=>void 0},d={...i,set:createCheckedSetter(c,i)};Object.defineProperty(s,"checked",d),c.release=()=>{c.pendingPublications.clear(),ownsAccessor(s,d)&&(n?Object.defineProperty(s,"checked",n):Reflect.deleteProperty(s,"checked"))},e.current=c},[o]),d=(0,s.useCallback)((a,t,s)=>{let l=e.current;l?.input===a&&(resolveCompletedPublications(l),l.pendingPublications.set(t,s))},[]),u=(0,s.useCallback)(a=>{let t=e.current;if(t?.input===a)return resolveCompletedPublications(t),t.publishedCheckedness},[]),m=(0,s.useCallback)(e=>"pending"===u(e),[u]),p=(0,s.useCallback)(e=>{let a=u(e);return"pending"===a||void 0!==a&&l.T(e,"checked")!==a},[u]);return(0,s.useInsertionEffect)(()=>o,[o]),(0,s.useLayoutEffect)(function trackPublicationLayout(){return a.current=!0,()=>{a.current=!1}},[]),(0,s.useEffect)(()=>{if(!c)return;n.current+=1;let e=n.current;return()=>{queueMicrotask(()=>{n.current===e&&o()})}},[o]),{publicationRef:i,trackPendingPublication:d,shouldPublishActivation:m,hasUnpublishedCheckedness:p}}t.d(a,{},{x:useCheckableResetPublication})},"../ui-base/src/internal/forms/SubmissionInput.tsx"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");let l=t("../ui-base/src/utilities/forwardRef/index.ts").R(function SubmissionInputRender({ref:e,type:a="hidden",...t}){return"text"===a?(0,s.jsx)("input",{...t,ref:e,type:"text",hidden:!0,readOnly:!0,tabIndex:-1,"aria-hidden":"true"}):(0,s.jsx)("input",{...t,ref:e,type:"hidden"})});t.d(a,{},{v:l})},"../ui-base/src/internal/forms/hasSlotContent.ts"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");function hasSlotContent(e){return null!=e&&"boolean"!=typeof e&&""!==e&&(Array.isArray(e)?e.some(hasSlotContent):!(0,s.isValidElement)(e)||e.type!==s.Fragment||hasSlotContent(e.props.children))}t.d(a,{},{A:hasSlotContent})},"./src/components/FlexLayout/FlexLayout.tsx"(e,a,t){t.d(a,{A:()=>c});var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),l=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),n=t("../ui-base/src/utilities/forwardRef/index.ts"),o=t("./src/components/FlexLayout/internal/layout.ts"),i={root:"root-voPzDou4dG",fullWidth:"fullWidth-i9yNiuqyVI","row-gap-none":"row-gap-none-sqpsaN943U",rowGapNone:"row-gap-none-sqpsaN943U","column-gap-none":"column-gap-none-HRmed2jZ_m",columnGapNone:"column-gap-none-HRmed2jZ_m","row-gap-5xs":"row-gap-5xs-Vj83v5zldc",rowGap5Xs:"row-gap-5xs-Vj83v5zldc","column-gap-5xs":"column-gap-5xs-T__4mu9DW0",columnGap5Xs:"column-gap-5xs-T__4mu9DW0","row-gap-4xs":"row-gap-4xs-YUaV4wNWVH",rowGap4Xs:"row-gap-4xs-YUaV4wNWVH","column-gap-4xs":"column-gap-4xs-vsfd3sMKkw",columnGap4Xs:"column-gap-4xs-vsfd3sMKkw","row-gap-3xs":"row-gap-3xs-uZvajOiX6Q",rowGap3Xs:"row-gap-3xs-uZvajOiX6Q","column-gap-3xs":"column-gap-3xs-wVnTfzp3qo",columnGap3Xs:"column-gap-3xs-wVnTfzp3qo","row-gap-2xs":"row-gap-2xs-K4IERvMOvc",rowGap2Xs:"row-gap-2xs-K4IERvMOvc","column-gap-2xs":"column-gap-2xs-o4IpnOeNdU",columnGap2Xs:"column-gap-2xs-o4IpnOeNdU","row-gap-xs":"row-gap-xs-uz7Ms8bxDo",rowGapXs:"row-gap-xs-uz7Ms8bxDo","column-gap-xs":"column-gap-xs-edQrL1zmgV",columnGapXs:"column-gap-xs-edQrL1zmgV","row-gap-sm":"row-gap-sm-CEagrpZIp6",rowGapSm:"row-gap-sm-CEagrpZIp6","column-gap-sm":"column-gap-sm-s7b1mK089w",columnGapSm:"column-gap-sm-s7b1mK089w","row-gap-md":"row-gap-md-Z7Y7Jm4cWo",rowGapMd:"row-gap-md-Z7Y7Jm4cWo","column-gap-md":"column-gap-md-qbCZocegb4",columnGapMd:"column-gap-md-qbCZocegb4","row-gap-lg":"row-gap-lg-IH99NBbaic",rowGapLg:"row-gap-lg-IH99NBbaic","column-gap-lg":"column-gap-lg-Z4A1PqEb05",columnGapLg:"column-gap-lg-Z4A1PqEb05","row-gap-xl":"row-gap-xl-X3DsR_6O8D",rowGapXl:"row-gap-xl-X3DsR_6O8D","column-gap-xl":"column-gap-xl-J0F1LWDJxa",columnGapXl:"column-gap-xl-J0F1LWDJxa","row-gap-2xl":"row-gap-2xl-GLraiV2495",rowGap2Xl:"row-gap-2xl-GLraiV2495","column-gap-2xl":"column-gap-2xl-KY2OUa48Wq",columnGap2Xl:"column-gap-2xl-KY2OUa48Wq","row-gap-3xl":"row-gap-3xl-oPeRvyS2i7",rowGap3Xl:"row-gap-3xl-oPeRvyS2i7","column-gap-3xl":"column-gap-3xl-xS7aHP_Xtq",columnGap3Xl:"column-gap-3xl-xS7aHP_Xtq","row-gap-4xl":"row-gap-4xl-iYkpKu8mww",rowGap4Xl:"row-gap-4xl-iYkpKu8mww","column-gap-4xl":"column-gap-4xl-B37cx4O01u",columnGap4Xl:"column-gap-4xl-B37cx4O01u","row-gap-5xl":"row-gap-5xl-Qh8dU5IE1I",rowGap5Xl:"row-gap-5xl-Qh8dU5IE1I","column-gap-5xl":"column-gap-5xl-tDrWlCWSDw",columnGap5Xl:"column-gap-5xl-tDrWlCWSDw","align-start":"align-start-XiDlhmpie8",alignStart:"align-start-XiDlhmpie8","align-center":"align-center-XsDQjgfxGi",alignCenter:"align-center-XsDQjgfxGi","align-end":"align-end-mIJYJpAImi",alignEnd:"align-end-mIJYJpAImi","align-stretch":"align-stretch-KKOmaplJA8",alignStretch:"align-stretch-KKOmaplJA8","align-baseline":"align-baseline-BgYO61HS7_",alignBaseline:"align-baseline-BgYO61HS7_","justify-start":"justify-start-V5hdoMAPKY",justifyStart:"justify-start-V5hdoMAPKY","justify-center":"justify-center-DZ7QvS_99z",justifyCenter:"justify-center-DZ7QvS_99z","justify-end":"justify-end-K9wdCu_4lo",justifyEnd:"justify-end-K9wdCu_4lo","justify-space-between":"justify-space-between-DCsIkaBLPA",justifySpaceBetween:"justify-space-between-DCsIkaBLPA","justify-space-around":"justify-space-around-OYkkD_Ak5a",justifySpaceAround:"justify-space-around-OYkkD_Ak5a","justify-space-evenly":"justify-space-evenly-pv_0P8_J4v",justifySpaceEvenly:"justify-space-evenly-pv_0P8_J4v",inline:"inline-JRaqdnI8Bc",column:"column-Jr1Fh_ERqZ",wrap:"wrap-xgSD2X5xru"};let c=n.R(function FlexLayoutRender({ref:e,direction:a="row",wrap:t,...n}){let c=l.A("column"===a&&i.column,t&&i.wrap);return(0,s.jsx)("div",{ref:e,...o.B(n,i,c)})})},"./src/components/FormField/FormField.tsx"(e,a,t){t.d(a,{z:()=>f});var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),l=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),n=t("../ui-base/src/utilities/forwardRef/index.ts"),o=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=t("../ui-base/src/internal/forms/hasSlotContent.ts"),c=t("../ui-base/src/internal/forms/SubmissionInput.tsx"),d=t("../ui-base/src/utilities/composeRefs/index.ts"),u=t("../ui-base/src/components/BaseLabel/BaseLabel.tsx");let m=n.R(function FieldLabelRender({ref:e,mode:a,htmlFor:t,required:l,children:n,...o}){let i=d.s(e,void 0);return"aria"===a?(0,s.jsxs)("div",{...o,ref:i,"data-part":"title",children:[n,l&&(0,s.jsx)("span",{"aria-hidden":"true","data-part":"required-indicator",children:"*"})]}):(0,s.jsx)(u.y,{...o,ref:i,htmlFor:t,required:l,"data-part":"title",children:n})});var p=t("../ui-base/src/components/FieldStatus/FieldStatus.tsx"),g=t("../ui-base/src/components/FieldText/FieldText.tsx");let h=["title","description","control","helper","status"];function validateOrder(e){let a=new Set(e);if(Array.from(a).some(e=>!h.includes(e)))throw Error("FormField order contains an unknown slot.");if(a.size!==e.length||!a.has("control"))throw Error("FormField order requires a single control slot and unique slot names.")}let b=n.R(function BaseFormFieldRender({ref:e,title:a,description:t,control:n,helper:d,status:u,order:b=h,labelMode:f="native",statusTone:x="neutral",required:k=!1,disabled:v=!1,readOnly:w=!1,submission:y,id:S,className:j,style:C,"aria-label":F,"aria-labelledby":R,"aria-describedby":_,"aria-invalid":D}){let L,P=(0,o.useId)(),O=`form-field-${P}`;validateOrder(b);let E=new Set(_?.split(/[\t\n\f\r ]+/).filter(Boolean)),I={},A={title:()=>a?.({required:k}),description:t,helper:d,status:u};b.forEach(e=>{if("control"===e)return;let a=A[e]?.();if(!i.A(a))return;let t=`form-field-${e}-${P}`;if("title"===e){L=t,I.title=(0,s.jsx)(m,{..."native"===f?{htmlFor:O}:{mode:"aria"},id:t,required:k,children:a},e);return}E.add(t),I[e]="status"===e?(0,s.jsx)(p.v,{id:t,tone:x,children:a},e):(0,s.jsx)(g.c,{id:t,part:e,children:a},e)}),I.control=(0,s.jsx)("div",{"data-part":"control",children:n({controlProps:{id:O,"aria-label":F,"aria-labelledby":R??("aria"===f?L:void 0),"aria-describedby":Array.from(E).join(" ")||void 0,"aria-invalid":D,disabled:v,readOnly:w}})},"control");let z=new Map,T=y?.entries.map(({name:e,value:a})=>{let t=z.get(e)??0;return z.set(e,t+1),(0,s.jsx)(c.v,{name:e,value:a,form:y.form,disabled:v},JSON.stringify([e,t]))});return(0,s.jsxs)("div",{ref:e,id:S,className:l.A("root-r8gqJ8PgL8",j),style:C,children:[b.map(e=>I[e]),T]})}),f=n.R(function FormFieldRender({ref:e,className:a,...t}){return(0,s.jsx)(b,{ref:e,className:l.A("root-xbWJR_TGgT",a),...t})})}}]);