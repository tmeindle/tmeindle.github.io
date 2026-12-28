/*! LICENSE: components-BaseButton-stories-BaseButton-stories.b554ce14.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_base||=[]).push([["ue"],{"./src/components/BaseButton/stories/BaseButton.stories.tsx"(e,s,t){t.r(s);var a=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");s.default={title:"Base/BaseButton",component:t("./src/components/BaseButton/BaseButton.tsx").S,tags:["autodocs"],argTypes:{type:{control:"select",options:["button","submit","reset"],description:"Native button type",table:{defaultValue:{summary:"button"}}},disabled:{control:"boolean",description:"Disables the button (sets native disabled + aria-disabled)",table:{defaultValue:{summary:"false"}}},children:{control:"text",description:"Button content (no styling assumptions)"},"aria-busy":{control:"boolean",description:"Marks the button as busy/loading (for async operations)"},"aria-label":{control:"text",description:"Accessible label when button content is non-text"},"aria-describedby":{control:"text",description:"ID of element describing the button"},"aria-expanded":{control:"boolean",description:"For buttons that toggle disclosure/popover"},"aria-haspopup":{control:"select",options:["menu","dialog","listbox","tree","grid","true","false"],description:"Indicates button opens a popup"},"aria-pressed":{control:"boolean",description:"For toggle buttons (on/off state)"}},args:{children:"Click me"},decorators:[e=>(0,a.jsx)("div",{style:{padding:"2rem",background:"var(--ui-color-background)",color:"var(--ui-color-text-primary)"},children:(0,a.jsx)(e,{})})]};let o={args:{children:"Unstyled Button"}},n={args:{type:"submit",children:"Submit Form"}},i={args:{disabled:!0,children:"Disabled"}},d={name:"Disclosure (expanded)",args:{"aria-expanded":!0,"aria-haspopup":"menu",children:"☰ Menu (open)"}},c={name:"Disclosure (collapsed)",args:{"aria-expanded":!1,"aria-haspopup":"menu",children:"☰ Menu (closed)"}},l={name:"Toggle (pressed)",args:{"aria-pressed":!0,children:"✔ Bold"}},u={name:"Toggle (unpressed)",args:{"aria-pressed":!1,children:"Bold"}},p={args:{"aria-label":"Close dialog",children:"✕"}},m={args:{"aria-busy":!0,"aria-disabled":!0,children:"Loading…"}},b={args:{children:"Press me",onPress:()=>alert("Button pressed!")}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Unstyled Button',
  },
}`,...o.parameters?.docs?.source},description:{story:"Bare button with no styling — just native HTML and ARIA.",...o.parameters?.docs?.description}}},n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'submit',
    children: 'Submit Form',
  },
}`,...n.parameters?.docs?.source},description:{story:'Button with type="submit" for form submission.',...n.parameters?.docs?.description}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    children: 'Disabled',
  },
}`,...i.parameters?.docs?.source},description:{story:"Disabled button — both native disabled and aria-disabled are set.",...i.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Disclosure (expanded)',
  args: {
    'aria-expanded': true,
    'aria-haspopup': 'menu',
    children: '☰ Menu (open)',
  },
}`,...d.parameters?.docs?.source},description:{story:`Button that controls a disclosure widget (e.g., dropdown menu).
aria-expanded toggles between true/false.`,...d.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Disclosure (collapsed)',
  args: {
    'aria-expanded': false,
    'aria-haspopup': 'menu',
    children: '☰ Menu (closed)',
  },
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Toggle (pressed)',
  args: {
    'aria-pressed': true,
    children: '✔ Bold',
  },
}`,...l.parameters?.docs?.source},description:{story:`Toggle button with aria-pressed.
Useful for buttons that turn features on/off.`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Toggle (unpressed)',
  args: {
    'aria-pressed': false,
    children: 'Bold',
  },
}`,...u.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Close dialog',
    children: '✕',
  },
}`,...p.parameters?.docs?.source},description:{story:"Button with aria-label for icon-only buttons.",...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-busy': true,
    'aria-disabled': true,
    children: 'Loading…',
  },
}`,...m.parameters?.docs?.source},description:{story:`Busy button with aria-busy and aria-disabled.
No spinner — just the ARIA state. Use LoadingButton for visual spinner.`,...m.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Press me',
    // eslint-disable-next-line no-alert
    onPress: () => alert('Button pressed!'),
  },
}`,...b.parameters?.docs?.source},description:{story:"Button that shows press feedback via onPress handler.",...b.parameters?.docs?.description}}},t.d(s,{},{Busy:m,Default:o,Disabled:i,DisclosureCollapsed:c,DisclosureExpanded:d,IconButtonWithLabel:p,Submit:n,TogglePressed:l,ToggleUnpressed:u,WithPressHandler:b,__namedExportsOrder:["Default","Submit","Disabled","DisclosureExpanded","DisclosureCollapsed","TogglePressed","ToggleUnpressed","IconButtonWithLabel","Busy","WithPressHandler"]})},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,s){function r(e){var s,t,a="";if("string"==typeof e||"number"==typeof e)a+=e;else if("object"==typeof e)if(Array.isArray(e)){var o=e.length;for(s=0;s<o;s++)e[s]&&(t=r(e[s]))&&(a&&(a+=" "),a+=t)}else for(t in e)e[t]&&(a&&(a+=" "),a+=t);return a}s.A=function clsx(){for(var e,s,t=0,a="",o=arguments.length;t<o;t++)(e=arguments[t])&&(s=r(e))&&(a&&(a+=" "),a+=s);return a}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,s,t){var a=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=Symbol.for("react.element"),n=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,d=a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c={key:!0,ref:!0,__self:!0,__source:!0};function q(e,s,t){var a,n={},l=null,u=null;for(a in void 0!==t&&(l=""+t),void 0!==s.key&&(l=""+s.key),void 0!==s.ref&&(u=s.ref),s)i.call(s,a)&&!c.hasOwnProperty(a)&&(n[a]=s[a]);if(e&&e.defaultProps)for(a in s=e.defaultProps)void 0===n[a]&&(n[a]=s[a]);return{$$typeof:o,type:e,key:l,ref:u,props:n,_owner:d.current}}s.Fragment=n,s.jsx=q,s.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,s,t){e.exports=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"./src/components/BaseButton/BaseButton.tsx"(e,s,t){t.d(s,{S:()=>h});var a=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),n=t("./src/utilities/forwardRef/index.ts"),i=t("./src/utilities/composeRefs/index.ts"),d=t("./src/hooks/useFocus/useFocus.ts"),c=t("./src/hooks/useFocusVisible/useFocusVisible.ts"),l=t("./src/hooks/useHover/useHover.ts"),u=t("./src/hooks/usePress/usePress.ts"),p=t("./src/utilities/mergeProps/index.ts"),m=t("./src/internal/dom/composedTree.ts"),b=t("./src/internal/dom/resolveKeyboardCommand.ts"),g=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),f=t("./src/internal/react/useCommittedRef.ts");function useDisabledClickBoundary(e){let s=f.R(e),t=(0,g.useRef)(null),a=(0,g.useRef)(0),o=(0,g.useCallback)(e=>{(s.current||t.current?.matches(":disabled"))&&(e.preventDefault(),e.stopPropagation())},[s]),n=(0,g.useCallback)(()=>{t.current?.removeEventListener("click",o),t.current=null},[o]),i=(0,g.useCallback)(e=>{e&&t.current!==e&&(n(),t.current=e,e.addEventListener("click",o))},[o,n]),d=(0,g.useCallback)(e=>{i(e.currentTarget)},[i]);return(0,g.useInsertionEffect)(function retainPhysicalButtonBoundary(){return n},[n]),(0,g.useEffect)(function settlePhysicalButtonLifetime(){a.current+=1;let e=a.current;return function releaseDeletedButtonBoundary(){queueMicrotask(()=>{a.current===e&&n()})}},[n]),{disabledClickRef:i,disabledClickProps:{onClickCapture:d}}}let y=[...b.m,...b.y],h=n.R(function BaseButtonRender({ref:e,type:s="button",disabled:t=!1,"aria-disabled":n,children:g,className:f,id:h,name:x,value:B,form:v,formAction:_,formEncType:k,formMethod:D,formNoValidate:j,formTarget:P,tabIndex:S,onPress:T,onPressStart:C,onPressEnd:w,onPressChange:E,onClick:R,onContextMenu:L,onPointerDown:F,onKeyDown:A,onHoverStart:I,onHoverEnd:M,onHoverChange:O,onFocus:U,onBlur:W,onFocusChange:N,onFocusVisibleChange:H,"aria-label":K,"aria-labelledby":V,"aria-describedby":Y,"aria-expanded":$,"aria-haspopup":X,"aria-controls":z,"aria-keyshortcuts":G,"aria-pressed":J,"aria-busy":Q}){let Z=!0===n||"true"===n,{pressRef:ee,pressProps:er,isPressed:es}=u.d({isDisabled:t||Z,onPress:T,onPressStart:C,onPressEnd:w,onPressChange:E}),{hoverProps:et,isHovered:ea}=l.M({isDisabled:t,onHoverStart:I,onHoverEnd:M,onHoverChange:O}),{focusProps:eo}=d.i({isDisabled:t,onFocus:U,onBlur:W,onFocusChange:N}),{isFocusVisible:en,isFocused:ei,focusVisibleProps:ed,focusVisibleRef:ec}=c.Y({isDisabled:t,onFocusVisibleChange:H}),{disabledClickRef:el,disabledClickProps:eu}=useDisabledClickBoundary(t||Z),ep=i.s(ee,el,ec),em={ref:i.s(ep,e),disabled:t,"aria-disabled":t||Z||void 0,"aria-busy":Q,className:o.A("reset-AB4bSvX6wo",f),...p.v(er,et,eo,ed,eu,t||Z?{}:{onPointerDown:e=>{e.currentTarget.matches(":disabled")||F?.(e)},onContextMenu:e=>{e.currentTarget.matches(":disabled")||L?.(e)}}),onClick:e=>{if(t||Z){m.W(e.currentTarget,e.target)&&(e.preventDefault(),e.stopPropagation());return}!1!==er.onClick?.(e)&&R?.(e)},onKeyDown:e=>{if(t||Z)return m.W(e.currentTarget,e.target)?"Enter"===e.key||" "===e.key?void e.preventDefault():void(!t&&(!0===$||"true"===$)&&e.currentTarget.matches(":enabled:focus")&&"command"===b.L(e,y).kind&&A?.(e)):void 0;let s=er.onKeyDown;"Escape"===e.key&&s?.(e),A?.(e),"Escape"===e.key||e.defaultPrevented||s?.(e)},"data-pressed":es||void 0,"data-hovered":ea||void 0,"data-focused":ei||void 0,"data-focus-visible":en||void 0,"data-disabled":t||Z||void 0,id:h,name:x,value:B,form:v,formAction:_,formEncType:k,formMethod:D,formNoValidate:j,formTarget:P,tabIndex:S,"aria-label":K,"aria-labelledby":V,"aria-describedby":Y,"aria-expanded":$,"aria-haspopup":X,"aria-controls":z,"aria-keyshortcuts":G,"aria-pressed":J};return"submit"===s?(0,a.jsx)("button",{...em,type:"submit",children:g}):"reset"===s?(0,a.jsx)("button",{...em,type:"reset",children:g}):(0,a.jsx)("button",{...em,type:"button",children:g})})}}]);