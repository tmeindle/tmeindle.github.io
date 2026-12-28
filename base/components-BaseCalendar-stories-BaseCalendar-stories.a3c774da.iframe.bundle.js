/*! LICENSE: components-BaseCalendar-stories-BaseCalendar-stories.a3c774da.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_base||=[]).push([["y"],{"./src/components/BaseCalendar/stories/BaseCalendar.stories.tsx"(e,t,a){a.r(t);var o=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");t.default={title:"Base/BaseCalendar",component:a("./src/components/BaseCalendar/BaseCalendar.tsx").E,tags:["autodocs"],argTypes:{selectedDate:{control:"text",description:"Selected date as ISO string (YYYY-MM-DD)"},defaultSelectedDate:{control:"text",description:"Initial selected date for uncontrolled mode"},minDate:{control:"text",description:"Minimum selectable date (ISO string)"},maxDate:{control:"text",description:"Maximum selectable date (ISO string)"},locale:{control:"text",description:"BCP 47 date language/numbering; generated phrases identify the resolved language independently of caller labels",table:{defaultValue:{summary:"en-US"}}},weekStartsOn:{control:"select",options:[0,1,2,3,4,5,6],description:"Day the week starts on (0 = Sunday)",table:{defaultValue:{summary:"0"}}},"aria-label":{control:"text",description:"Accessible label for the calendar grid"}},args:{locale:"en-US",weekStartsOn:0},decorators:[e=>(0,o.jsx)("div",{style:{padding:"2rem",background:"var(--ui-color-background)",color:"var(--ui-color-text-primary)"},children:(0,o.jsx)(e,{})})]};let n={args:{}},s={args:{defaultSelectedDate:"2026-03-15"},parameters:{docs:{description:{story:"Arrow keys move between days. Space selects on release; moving focus before release cancels that activation."}}}},d={args:{minDate:"2026-03-05",maxDate:"2026-03-25",defaultSelectedDate:"2026-03-15"}},i={args:{weekStartsOn:1}},l={args:{locale:"de-DE",weekStartsOn:1},parameters:{docs:{description:{story:"Generated German date phrases identify their resolved language. Default navigation names remain English; supplied labels and slots use their authored language."}}}},c={args:{defaultSelectedDate:"0000-01-01"}},u={args:{defaultSelectedDate:"9999-12-31"}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {},
}`,...n.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    defaultSelectedDate: '2026-03-15',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Arrow keys move between days. Space selects on release; moving focus before release cancels that activation.',
      },
    },
  },
}`,...s.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    minDate: '2026-03-05',
    maxDate: '2026-03-25',
    defaultSelectedDate: '2026-03-15',
  },
}`,...d.parameters?.docs?.source}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    weekStartsOn: 1,
  },
}`,...i.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    locale: 'de-DE',
    weekStartsOn: 1,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Generated German date phrases identify their resolved language. Default navigation names remain English; supplied labels and slots use their authored language.',
      },
    },
  },
}`,...l.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    defaultSelectedDate: '0000-01-01',
  },
}`,...c.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    defaultSelectedDate: '9999-12-31',
  },
}`,...u.parameters?.docs?.source}}},a.d(t,{},{Default:n,FirstSupportedYear:c,GermanLocale:l,LastSupportedYear:u,MondayStart:i,WithMinMax:d,WithSelectedDate:s,__namedExportsOrder:["Default","WithSelectedDate","WithMinMax","MondayStart","GermanLocale","FirstSupportedYear","LastSupportedYear"]})},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,t){function r(e){var t,a,o="";if("string"==typeof e||"number"==typeof e)o+=e;else if("object"==typeof e)if(Array.isArray(e)){var n=e.length;for(t=0;t<n;t++)e[t]&&(a=r(e[t]))&&(o&&(o+=" "),o+=a)}else for(a in e)e[a]&&(o&&(o+=" "),o+=a);return o}t.A=function clsx(){for(var e,t,a=0,o="",n=arguments.length;a<n;a++)(e=arguments[a])&&(t=r(e))&&(o&&(o+=" "),o+=t);return o}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,t,a){var o=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=Symbol.for("react.element"),s=Symbol.for("react.fragment"),d=Object.prototype.hasOwnProperty,i=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function q(e,t,a){var o,s={},c=null,u=null;for(o in void 0!==a&&(c=""+a),void 0!==t.key&&(c=""+t.key),void 0!==t.ref&&(u=t.ref),t)d.call(t,o)&&!l.hasOwnProperty(o)&&(s[o]=t[o]);if(e&&e.defaultProps)for(o in t=e.defaultProps)void 0===s[o]&&(s[o]=t[o]);return{$$typeof:n,type:e,key:c,ref:u,props:s,_owner:i.current}}t.Fragment=s,t.jsx=q,t.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,t,a){e.exports=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"./src/hooks/useControlledValue/useControlledValue.ts"(e,t,a){var o=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=a("./src/internal/react/useCommittedRef.ts");function useControlledValue(e){let{value:t,defaultValue:a}=e,s=(0,o.useRef)(void 0!==t);(0,o.useLayoutEffect)(function warnOnControlledToUncontrolledTransition(){s.current=void 0!==t});let d=n.R(e),[i,l]=(0,o.useState)(()=>a),c=(0,o.useRef)(a);return{value:void 0!==t?t:i,onChange:(0,o.useCallback)(e=>{let t="function"==typeof e?e(void 0!==d.current.value?d.current.value:c.current):e;void 0===d.current.value&&(c.current=t,l(()=>t)),d.current.isDisabled||d.current.onChange?.(t)},[d]),reset:(0,o.useCallback)(e=>{let t=d.current;if(void 0!==t.value)return t.value;let a=e?e(c.current,t.defaultValue):t.defaultValue;return c.current=a,l(()=>a),a},[d])}}a.d(t,{},{j:useControlledValue})},"./src/internal/dom/isComposingKeyboardEvent.ts"(e,t,a){function isComposingKeyboardEvent(e){let t="nativeEvent"in e?e.nativeEvent:e;return t.isComposing||229===t.keyCode}a.d(t,{},{f:isComposingKeyboardEvent})},"./src/internal/dom/resolveKeyboardCommand.ts"(e,t,a){var o=a("./src/internal/dom/isComposingKeyboardEvent.ts");function keyboardBindings(e,t){return e.map(e=>({key:e,modifiers:t,command:e}))}function plainAndShiftBindings(e){return[...keyboardBindings(e),...keyboardBindings(e,["Shift"])]}let n=plainAndShiftBindings(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"]),s=plainAndShiftBindings(["Enter"," "]),d=keyboardBindings(["Escape"]);function matchKeyboardCommand(e,t){let a="nativeEvent"in e?e.nativeEvent:e;if(!a.getModifierState?.("AltGraph"))return t.find(({key:t,modifiers:a})=>t===e.key&&e.altKey===(a?.includes("Alt")??!1)&&e.ctrlKey===(a?.includes("Control")??!1)&&e.metaKey===(a?.includes("Meta")??!1)&&e.shiftKey===(a?.includes("Shift")??!1))?.command}function resolveKeyboardCommand(e,t){let a="nativeEvent"in e?e.nativeEvent:e;if(e.defaultPrevented||a.defaultPrevented||o.f(e))return{kind:"ignored"};let n=matchKeyboardCommand(e,t);return void 0===n?{kind:"unbound"}:{kind:"command",command:n}}a.d(t,{},{E:keyboardBindings,F:[{key:"ContextMenu",command:"openContextMenu"},{key:"F10",modifiers:["Shift"],command:"openContextMenu"}],L:resolveKeyboardCommand,W:matchKeyboardCommand,_:n,j:s,m:d,y:[{key:"Tab",command:"tabForward"},{key:"Tab",modifiers:["Shift"],command:"tabBackward"}]})}}]);