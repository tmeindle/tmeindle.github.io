/*! LICENSE: components-Link-Link-stories.8293e4c3.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["z"],{"./src/components/Link/Link.stories.tsx"(e,n,a){a.r(n),a.d(n,{CurrentPage:()=>P,DarkMode:()=>_,Disabled:()=>C,External:()=>j,InlineText:()=>I,Large:()=>E,LightAndDarkSideBySide:()=>F,LightMode:()=>R,Primary:()=>x,Secondary:()=>w,Showcase:()=>k,Small:()=>S,Standalone:()=>T,Underlined:()=>L,__namedExportsOrder:()=>H,default:()=>b});var i=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=a("./.storybook/Examples.tsx"),s=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),o=a("../ui-base/src/utilities/forwardRef/index.ts"),l=a("../ui-base/src/utilities/composeRefs/index.ts"),d=a("../ui-base/src/hooks/useFocus/useFocus.ts"),c=a("../ui-base/src/hooks/useFocusVisible/useFocusVisible.ts"),u=a("../ui-base/src/hooks/useHover/useHover.ts"),m=a("../ui-base/src/hooks/usePress/usePress.ts"),p=a("../ui-base/src/utilities/mergeProps/index.ts"),g=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),h=a("../ui-base/src/hooks/useCommittedRef.ts");function useDisabledClickBoundary(e){let n=h.R(e),a=(0,g.useRef)(null),i=(0,g.useRef)(0),t=(0,g.useCallback)(e=>{n.current&&(e.preventDefault(),e.stopPropagation())},[n]),s=(0,g.useCallback)(()=>{a.current?.removeEventListener("click",t),a.current=null},[t]),o=(0,g.useCallback)(e=>{e&&a.current!==e&&(s(),a.current=e,e.addEventListener("click",t))},[t,s]),l=(0,g.useCallback)(e=>{o(e.currentTarget)},[o]);return(0,g.useInsertionEffect)(()=>s,[s]),(0,g.useEffect)(function managePhysicalAnchorBoundaryLifetime(){i.current+=1;let e=i.current;return function deferPhysicalAnchorBoundaryRelease(){queueMicrotask(()=>{i.current===e&&s()})}},[s]),{disabledClickRef:o,disabledClickProps:{onClickCapture:l}}}function externalRel(e){let n=e?.match(/[^\t\n\f\r ]+/g)??[];n.push("noopener","noreferrer");let a=new Map;for(let e of n){let n=e.replace(/[A-Z]/g,e=>e.toLowerCase());a.has(n)||a.set(n,e)}return[...a.values()].join(" ")}let v=o.R(function BaseLinkRender({ref:e,href:n,external:a=!1,download:t,disabled:o=!1,children:g,className:h,id:v,tabIndex:y,rel:f,target:b,onPress:k,onPressStart:x,onPressEnd:w,onPressChange:L,onHoverStart:T,onHoverEnd:S,onHoverChange:E,onFocus:j,onBlur:C,onFocusChange:P,onFocusVisibleChange:I,"aria-label":F,"aria-labelledby":R,"aria-describedby":_,"aria-current":H}){let{pressRef:V,pressProps:D,isPressed:z}=m.d({isDisabled:o,onPress:k,onPressStart:x,onPressEnd:w,onPressChange:L}),{hoverProps:A,isHovered:M}=u.M({isDisabled:o,onHoverStart:T,onHoverEnd:S,onHoverChange:E}),{focusProps:N}=d.i({isDisabled:o,onFocus:j,onBlur:C,onFocusChange:P}),{isFocusVisible:O,isFocused:B,focusVisibleProps:U,focusVisibleRef:W}=c.Y({isDisabled:o,onFocusVisibleChange:I}),{disabledClickRef:J,disabledClickProps:Y}=useDisabledClickBoundary(o),Z=l.s(V,J,W),$=l.s(Z,e),G=o?{}:{href:n,target:a?"_blank":b,rel:a?externalRel(f):f,download:t};return(0,i.jsx)("a",{ref:$,...G,role:o?"link":void 0,className:s.A("reset-JFIuLRAyoe",h),...p.v(D,A,N,U,Y),"data-pressed":z||void 0,"data-hovered":M||void 0,"data-focused":B||void 0,"data-focus-visible":O||void 0,"data-disabled":o||void 0,id:v,tabIndex:o?-1:y,"aria-disabled":o||void 0,"aria-label":F,"aria-labelledby":R,"aria-describedby":_,"aria-current":H,children:g})});v.__docgenInfo={description:'Unstyled accessible link primitive.\n\nOwns all ARIA responsibilities for the link pattern:\nhttps://www.w3.org/WAI/ARIA/apg/patterns/link/\n\nPowered by the interaction hooks:\n- `usePress` — consistent press handling across pointer, touch, and keyboard.\n- `useHover` — hover detection that filters touch-emulated events.\n- `useFocus` — non-bubbling focus/blur.\n- `useFocusVisible` — keyboard-vs-pointer focus distinction (`:focus-visible`).\n\n- Native `<a>` element — keyboard activation (Enter), focus, and\n  right-click context menu work without extra JavaScript.\n- External links get `target="_blank"` and include noopener and noreferrer once each.\n- Supports accessible labeling, current‑page indication, and download links.',methods:[],displayName:"BaseLink",props:{href:{required:!0,tsType:{name:"string"},description:"URL destination."},external:{required:!1,tsType:{name:"boolean"},description:"Opens an enabled link in a new tab and adds missing noopener and noreferrer tokens.",defaultValue:{value:"false",computed:!1}},download:{required:!1,tsType:{name:"union",raw:"boolean | string",elements:[{name:"boolean"},{name:"string"}]},description:"File download — sets the `download` attribute."},disabled:{required:!1,tsType:{name:"boolean"},description:`Retains the named link in the accessibility tree while removing its
navigation metadata, suppressing hook interactions, and excluding it from
sequential Tab navigation. Disabled native clicks are consumed before
delegated click handlers. Link semantics keep ancestor press hooks out of
its gesture. Visual styling belongs to Link or consumer CSS.`,defaultValue:{value:"false",computed:!1}},children:{required:!1,tsType:{name:"ReactNode"},description:""},className:{required:!1,tsType:{name:"string"},description:"CSS class appended to the root element."},id:{required:!1,tsType:{name:"string"},description:"HTML `id` attribute."},tabIndex:{required:!1,tsType:{name:"number"},description:"Tab index override."},rel:{required:!1,tsType:{name:"string"},description:"Passed through verbatim unless external, which keeps the first spelling of each ASCII case-insensitive token."},target:{required:!1,tsType:{name:"string"},description:"HTML `target` attribute."},"aria-label":{required:!1,tsType:{name:"string"},description:""},"aria-labelledby":{required:!1,tsType:{name:"string"},description:""},"aria-describedby":{required:!1,tsType:{name:"string"},description:""},"aria-current":{required:!1,tsType:{name:"union",raw:"boolean | 'page' | 'step' | 'location' | 'date' | 'time' | 'true' | 'false'",elements:[{name:"boolean"},{name:"literal",value:"'page'"},{name:"literal",value:"'step'"},{name:"literal",value:"'location'"},{name:"literal",value:"'date'"},{name:"literal",value:"'time'"},{name:"literal",value:"'true'"},{name:"literal",value:"'false'"}]},description:""},onPress:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: PressEvent) => void",signature:{arguments:[{type:{name:"PressEvent"},name:"e"}],return:{name:"void"}}},description:"Called in the native click after a complete press, preserving navigation and key cancellation."},onPressStart:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: PressEvent) => void",signature:{arguments:[{type:{name:"PressEvent"},name:"e"}],return:{name:"void"}}},description:"Called when a press interaction starts."},onPressEnd:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: PressEvent) => void",signature:{arguments:[{type:{name:"PressEvent"},name:"e"}],return:{name:"void"}}},description:"Called when a press interaction ends (even if released off target)."},onPressChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(isPressed: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"isPressed"}],return:{name:"void"}}},description:"Called when the pressed state changes."},onHoverStart:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: HoverEvent) => void",signature:{arguments:[{type:{name:"HoverEvent"},name:"e"}],return:{name:"void"}}},description:"Called when a hover interaction starts (filtered on touch devices)."},onHoverEnd:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: HoverEvent) => void",signature:{arguments:[{type:{name:"HoverEvent"},name:"e"}],return:{name:"void"}}},description:"Called when a hover interaction ends."},onHoverChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(isHovering: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"isHovering"}],return:{name:"void"}}},description:"Called when the hover state changes."},onFocus:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: FocusInteractionEvent) => void",signature:{arguments:[{type:{name:"FocusInteractionEvent"},name:"e"}],return:{name:"void"}}},description:"Called when the link receives focus (non-bubbling)."},onBlur:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: FocusInteractionEvent) => void",signature:{arguments:[{type:{name:"FocusInteractionEvent"},name:"e"}],return:{name:"void"}}},description:"Called when the link loses focus (non-bubbling)."},onFocusChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(isFocused: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"isFocused"}],return:{name:"void"}}},description:"Called when the focus state changes."},onFocusVisibleChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(isFocusVisible: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"isFocusVisible"}],return:{name:"void"}}},description:"Called when focus-visible state changes (keyboard vs pointer focus)."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLAnchorElement"}],raw:"Ref<HTMLAnchorElement>"},description:""}}};var y={link:"link-ALIkeVALnO",sm:"sm-WMjkSD9F7S",md:"md-hj7C94H2qn",lg:"lg-qXZ386ZOEa",primary:"primary-WJPvrsMxV4",disabled:"disabled-aBED7jzO7g",secondary:"secondary-GRJePyo9Il",underlined:"underlined-k_A9RVrVr5",standalone:"standalone-FuTfMh92vN",current:"current-B1UWQcrKI1",iconWrapper:"iconWrapper-HOYnqLk4Nq",externalIcon:"externalIcon-xNjFxgx5nu"};let f=o.R(function LinkRender({ref:e,variant:n="primary",size:a="md",showExternalIcon:t=!1,current:o=!1,icon:l,iconEnd:d,className:c,children:u,external:m=!1,disabled:p=!1,...g}){let h=s.A(y.link,y[n],y[a],p&&y.disabled,o&&y.current,c);return(0,i.jsxs)(v,{ref:e,...g,external:m,disabled:p,className:h,"aria-current":g["aria-current"]??(o?"page":void 0),children:[l?(0,i.jsx)("span",{"aria-hidden":"true",className:y.iconWrapper,children:l()}):null,u,t&&m?(0,i.jsx)("span",{"aria-hidden":"true",className:y.externalIcon,children:"↗"}):null,d?(0,i.jsx)("span",{"aria-hidden":"true",className:y.iconWrapper,children:d()}):null]})});f.__docgenInfo={description:`Styled link with variant, size, and external indicator.
ARIA logic lives in BaseLink — this component owns only visual styling.`,methods:[],displayName:"Link",props:{href:{required:!0,tsType:{name:"string"},description:"URL destination."},external:{required:!1,tsType:{name:"boolean"},description:"Opens an enabled link in a new tab and adds missing noopener and noreferrer tokens.",defaultValue:{value:"false",computed:!1}},download:{required:!1,tsType:{name:"union",raw:"boolean | string",elements:[{name:"boolean"},{name:"string"}]},description:"File download — sets the `download` attribute."},disabled:{required:!1,tsType:{name:"boolean"},description:`Retains the named link in the accessibility tree while removing its
navigation metadata, suppressing hook interactions, and excluding it from
sequential Tab navigation. Disabled native clicks are consumed before
delegated click handlers. Link semantics keep ancestor press hooks out of
its gesture. Visual styling belongs to Link or consumer CSS.`,defaultValue:{value:"false",computed:!1}},children:{required:!1,tsType:{name:"ReactNode"},description:""},className:{required:!1,tsType:{name:"string"},description:"CSS class appended to the root element."},id:{required:!1,tsType:{name:"string"},description:"HTML `id` attribute."},tabIndex:{required:!1,tsType:{name:"number"},description:"Tab index override."},rel:{required:!1,tsType:{name:"string"},description:"Passed through verbatim unless external, which keeps the first spelling of each ASCII case-insensitive token."},target:{required:!1,tsType:{name:"string"},description:"HTML `target` attribute."},"aria-label":{required:!1,tsType:{name:"string"},description:""},"aria-labelledby":{required:!1,tsType:{name:"string"},description:""},"aria-describedby":{required:!1,tsType:{name:"string"},description:""},"aria-current":{required:!1,tsType:{name:"union",raw:"boolean | 'page' | 'step' | 'location' | 'date' | 'time' | 'true' | 'false'",elements:[{name:"boolean"},{name:"literal",value:"'page'"},{name:"literal",value:"'step'"},{name:"literal",value:"'location'"},{name:"literal",value:"'date'"},{name:"literal",value:"'time'"},{name:"literal",value:"'true'"},{name:"literal",value:"'false'"}]},description:""},onPress:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: PressEvent) => void",signature:{arguments:[{type:{name:"PressEvent"},name:"e"}],return:{name:"void"}}},description:"Called in the native click after a complete press, preserving navigation and key cancellation."},onPressStart:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: PressEvent) => void",signature:{arguments:[{type:{name:"PressEvent"},name:"e"}],return:{name:"void"}}},description:"Called when a press interaction starts."},onPressEnd:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: PressEvent) => void",signature:{arguments:[{type:{name:"PressEvent"},name:"e"}],return:{name:"void"}}},description:"Called when a press interaction ends (even if released off target)."},onPressChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(isPressed: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"isPressed"}],return:{name:"void"}}},description:"Called when the pressed state changes."},onHoverStart:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: HoverEvent) => void",signature:{arguments:[{type:{name:"HoverEvent"},name:"e"}],return:{name:"void"}}},description:"Called when a hover interaction starts (filtered on touch devices)."},onHoverEnd:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: HoverEvent) => void",signature:{arguments:[{type:{name:"HoverEvent"},name:"e"}],return:{name:"void"}}},description:"Called when a hover interaction ends."},onHoverChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(isHovering: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"isHovering"}],return:{name:"void"}}},description:"Called when the hover state changes."},onFocus:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: FocusInteractionEvent) => void",signature:{arguments:[{type:{name:"FocusInteractionEvent"},name:"e"}],return:{name:"void"}}},description:"Called when the link receives focus (non-bubbling)."},onBlur:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: FocusInteractionEvent) => void",signature:{arguments:[{type:{name:"FocusInteractionEvent"},name:"e"}],return:{name:"void"}}},description:"Called when the link loses focus (non-bubbling)."},onFocusChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(isFocused: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"isFocused"}],return:{name:"void"}}},description:"Called when the focus state changes."},onFocusVisibleChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(isFocusVisible: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"isFocusVisible"}],return:{name:"void"}}},description:"Called when focus-visible state changes (keyboard vs pointer focus)."},variant:{required:!1,tsType:{name:"union",raw:"'primary' | 'secondary' | 'underlined' | 'standalone'",elements:[{name:"literal",value:"'primary'"},{name:"literal",value:"'secondary'"},{name:"literal",value:"'underlined'"},{name:"literal",value:"'standalone'"}]},description:"Visual style of the link. @default 'primary'",defaultValue:{value:"'primary'",computed:!1}},size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"Size of the link. @default 'md'",defaultValue:{value:"'md'",computed:!1}},showExternalIcon:{required:!1,tsType:{name:"boolean"},description:"Shows a visual indicator for external links (↗).",defaultValue:{value:"false",computed:!1}},current:{required:!1,tsType:{name:"boolean"},description:"Marks this link as the current/active location.",defaultValue:{value:"false",computed:!1}},icon:{required:!1,tsType:{name:"signature",type:"function",raw:"() => ReactNode",signature:{arguments:[],return:{name:"ReactNode"}}},description:"Icon placed before the link text."},iconEnd:{required:!1,tsType:{name:"signature",type:"function",raw:"() => ReactNode",signature:{arguments:[],return:{name:"ReactNode"}}},description:"Icon placed after the link text."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLAnchorElement"}],raw:"Ref<HTMLAnchorElement>"},description:""}}};var b={title:"Components/Link",component:f,tags:["autodocs"],argTypes:{variant:{control:"select",options:["primary","secondary","underlined","standalone"],description:"Visual style of the link",table:{defaultValue:{summary:"primary"}}},size:{control:"select",options:["sm","md","lg"],description:"Size of the link",table:{defaultValue:{summary:"md"}}},external:{control:"boolean",description:"Opens in new tab with security attributes",table:{defaultValue:{summary:"false"}}},disabled:{control:"boolean",description:"Disables the link",table:{defaultValue:{summary:"false"}}},showExternalIcon:{control:"boolean",description:"Shows ↗ indicator for external links",table:{defaultValue:{summary:"false"}}},current:{control:"boolean",description:"Marks as current page/location",table:{defaultValue:{summary:"false"}}},children:{control:"text",description:"Link text"}},args:{href:"#",children:"Link text"}};let k={name:"Variants and sizes",parameters:{controls:{disable:!0}},render:()=>(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(t.U,{label:"Link comparison",rowHeading:"Variant",rows:["primary","secondary","underlined","standalone"],columns:t.L,cell:(e,n)=>(0,i.jsx)(f,{variant:e,size:n,href:"#link-samples-handbook",children:"Team handbook"})}),(0,i.jsx)("p",{id:"link-samples-handbook",children:"Handbook updates are published on Fridays."})]})},x={args:{variant:"primary",children:"Primary link"}},w={args:{variant:"secondary",children:"Secondary link"}},L={args:{variant:"underlined",children:"Underlined link"}},T={args:{variant:"standalone",children:"Standalone link"}},S={args:{size:"sm",children:"Small link"}},E={args:{size:"lg",children:"Large link"}},j={args:{href:"https://example.com",external:!0,showExternalIcon:!0,children:"External link"}},C={args:{disabled:!0,children:"Disabled link"}},P={name:"Current page",args:{current:!0,children:"Home"}},I={name:"Inline in text",render:()=>(0,i.jsxs)("p",{style:{color:"var(--ui-color-text-primary)",fontFamily:"sans-serif",lineHeight:1.6},children:["Read our"," ",(0,i.jsx)(f,{href:"#terms",variant:"underlined",children:"Terms of Service"})," ","and"," ",(0,i.jsx)(f,{href:"#privacy",variant:"underlined",children:"Privacy Policy"})," ","before continuing."]})},F={name:"Light & Dark (side by side)",parameters:{layout:"fullscreen"},render:()=>(0,i.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",minHeight:"100vh"},children:[(0,i.jsxs)("div",{"data-theme":"light",style:{display:"flex",flexDirection:"column",gap:"0.75rem",padding:"2rem",background:"var(--ui-color-background)"},children:[(0,i.jsx)("p",{style:{color:"var(--ui-color-text-secondary)",fontSize:"0.75rem",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.05em",margin:0},children:"Light Mode"}),(0,i.jsx)(f,{href:"#",variant:"primary",children:"Primary"}),(0,i.jsx)(f,{href:"#",variant:"secondary",children:"Secondary"}),(0,i.jsx)(f,{href:"#",variant:"underlined",children:"Underlined"}),(0,i.jsx)(f,{href:"#",variant:"standalone",children:"Standalone"}),(0,i.jsx)(f,{href:"https://example.com",external:!0,showExternalIcon:!0,children:"External ↗"}),(0,i.jsx)(f,{href:"#",disabled:!0,children:"Disabled"}),(0,i.jsx)(f,{href:"#",current:!0,children:"Current page"}),(0,i.jsx)(f,{href:"#",size:"sm",children:"Small"}),(0,i.jsx)(f,{href:"#",size:"lg",children:"Large"})]}),(0,i.jsxs)("div",{"data-theme":"dark",style:{display:"flex",flexDirection:"column",gap:"0.75rem",padding:"2rem",background:"var(--ui-color-background)"},children:[(0,i.jsx)("p",{style:{color:"var(--ui-color-text-secondary)",fontSize:"0.75rem",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.05em",margin:0},children:"Dark Mode"}),(0,i.jsx)(f,{href:"#",variant:"primary",children:"Primary"}),(0,i.jsx)(f,{href:"#",variant:"secondary",children:"Secondary"}),(0,i.jsx)(f,{href:"#",variant:"underlined",children:"Underlined"}),(0,i.jsx)(f,{href:"#",variant:"standalone",children:"Standalone"}),(0,i.jsx)(f,{href:"https://example.com",external:!0,showExternalIcon:!0,children:"External ↗"}),(0,i.jsx)(f,{href:"#",disabled:!0,children:"Disabled"}),(0,i.jsx)(f,{href:"#",current:!0,children:"Current page"}),(0,i.jsx)(f,{href:"#",size:"sm",children:"Small"}),(0,i.jsx)(f,{href:"#",size:"lg",children:"Large"})]})]})},R={globals:{theme:"light"},decorators:[e=>(0,i.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,i.jsx)(e,{})})]},_={globals:{theme:"dark"},decorators:[e=>(0,i.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,i.jsx)(e,{})})]},H=["Showcase","Primary","Secondary","Underlined","Standalone","Small","Large","External","Disabled","CurrentPage","InlineText","LightAndDarkSideBySide","LightMode","DarkMode"];k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Variants and sizes',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <>\r
      <ExampleMatrix label="Link comparison" rowHeading="Variant" rows={['primary', 'secondary', 'underlined', 'standalone'] as const} columns={sizes} cell={(variant, size) => <Link variant={variant} size={size} href="#link-samples-handbook">\r
            Team handbook\r
          </Link>} />\r
      <p id="link-samples-handbook">Handbook updates are published on Fridays.</p>\r
    </>
}`,...k.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'primary',
    children: 'Primary link'
  }
}`,...x.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'secondary',
    children: 'Secondary link'
  }
}`,...w.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'underlined',
    children: 'Underlined link'
  }
}`,...L.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'standalone',
    children: 'Standalone link'
  }
}`,...T.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    children: 'Small link'
  }
}`,...S.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    children: 'Large link'
  }
}`,...E.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    href: 'https://example.com',
    external: true,
    showExternalIcon: true,
    children: 'External link'
  }
}`,...j.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    children: 'Disabled link'
  }
}`,...C.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Current page',
  args: {
    current: true,
    children: 'Home'
  }
}`,...P.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Inline in text',
  render: () => <p style={{
    color: 'var(--ui-color-text-primary)',
    fontFamily: 'sans-serif',
    lineHeight: 1.6
  }}>\r
      Read our{' '}\r
      <Link href="#terms" variant="underlined">\r
        Terms of Service\r
      </Link>{' '}\r
      and{' '}\r
      <Link href="#privacy" variant="underlined">\r
        Privacy Policy\r
      </Link>{' '}\r
      before continuing.\r
    </p>
}`,...I.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Light & Dark (side by side)',
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    minHeight: '100vh'
  }}>\r
      <div data-theme="light" style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '0.75rem',
      padding: '2rem',
      background: 'var(--ui-color-background)'
    }}>\r
        <p style={{
        color: 'var(--ui-color-text-secondary)',
        fontSize: '0.75rem',
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        margin: 0
      }}>\r
          Light Mode\r
        </p>\r
        <Link href="#" variant="primary">\r
          Primary\r
        </Link>\r
        <Link href="#" variant="secondary">\r
          Secondary\r
        </Link>\r
        <Link href="#" variant="underlined">\r
          Underlined\r
        </Link>\r
        <Link href="#" variant="standalone">\r
          Standalone\r
        </Link>\r
        <Link href="https://example.com" external showExternalIcon>\r
          External ↗\r
        </Link>\r
        <Link href="#" disabled>\r
          Disabled\r
        </Link>\r
        <Link href="#" current>\r
          Current page\r
        </Link>\r
        <Link href="#" size="sm">\r
          Small\r
        </Link>\r
        <Link href="#" size="lg">\r
          Large\r
        </Link>\r
      </div>\r
      <div data-theme="dark" style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '0.75rem',
      padding: '2rem',
      background: 'var(--ui-color-background)'
    }}>\r
        <p style={{
        color: 'var(--ui-color-text-secondary)',
        fontSize: '0.75rem',
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        margin: 0
      }}>\r
          Dark Mode\r
        </p>\r
        <Link href="#" variant="primary">\r
          Primary\r
        </Link>\r
        <Link href="#" variant="secondary">\r
          Secondary\r
        </Link>\r
        <Link href="#" variant="underlined">\r
          Underlined\r
        </Link>\r
        <Link href="#" variant="standalone">\r
          Standalone\r
        </Link>\r
        <Link href="https://example.com" external showExternalIcon>\r
          External ↗\r
        </Link>\r
        <Link href="#" disabled>\r
          Disabled\r
        </Link>\r
        <Link href="#" current>\r
          Current page\r
        </Link>\r
        <Link href="#" size="sm">\r
          Small\r
        </Link>\r
        <Link href="#" size="lg">\r
          Large\r
        </Link>\r
      </div>\r
    </div>
}`,...F.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  globals: {
    theme: 'light'
  },
  decorators: [(Story: StoryFn) => <div data-theme="light" style={{
    padding: '1.5rem',
    background: 'var(--ui-color-background)',
    borderRadius: '0.5rem'
  }}>\r
        <Story />\r
      </div>]
}`,...R.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  globals: {
    theme: 'dark'
  },
  decorators: [(Story: StoryFn) => <div data-theme="dark" style={{
    padding: '1.5rem',
    background: 'var(--ui-color-background)',
    borderRadius: '0.5rem'
  }}>\r
        <Story />\r
      </div>]
}`,..._.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,n){function r(e){var n,a,i="";if("string"==typeof e||"number"==typeof e)i+=e;else if("object"==typeof e)if(Array.isArray(e)){var t=e.length;for(n=0;n<t;n++)e[n]&&(a=r(e[n]))&&(i&&(i+=" "),i+=a)}else for(a in e)e[a]&&(i&&(i+=" "),i+=a);return i}n.A=function clsx(){for(var e,n,a=0,i="",t=arguments.length;a<t;a++)(e=arguments[a])&&(n=r(e))&&(i&&(i+=" "),i+=n);return i}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,n,a){var i=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),t=Symbol.for("react.element"),s=Symbol.for("react.fragment"),o=Object.prototype.hasOwnProperty,l=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,d={key:!0,ref:!0,__self:!0,__source:!0};function q(e,n,a){var i,s={},c=null,u=null;for(i in void 0!==a&&(c=""+a),void 0!==n.key&&(c=""+n.key),void 0!==n.ref&&(u=n.ref),n)o.call(n,i)&&!d.hasOwnProperty(i)&&(s[i]=n[i]);if(e&&e.defaultProps)for(i in n=e.defaultProps)void 0===s[i]&&(s[i]=n[i]);return{$$typeof:t,type:e,key:c,ref:u,props:s,_owner:l.current}}n.Fragment=s,n.jsx=q,n.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,n,a){e.exports=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")}}]);