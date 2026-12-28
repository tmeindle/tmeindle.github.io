/*! LICENSE: landmarks-ContentInfo-stories-ContentInfo-stories.20b26abb.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["cr"],{"./stories/support/Examples.module.scss"(e,n){n.A={example:"example-Hq22wu9AkR",matrix:"matrix-OgXLiGgRAb",label:"label-Us2PD2nf0D",pinned:"pinned-ZHU3u56Dwj"}},"./src/landmarks/ContentInfo/stories/ContentInfo.stories.tsx"(e,n,s){s.r(n);var a=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=s("./stories/landmarks/LandmarkExample.tsx"),t=s("./src/components/Link/Link.tsx"),i=s("./src/landmarks/ContentInfo/ContentInfo.tsx");n.default={title:"Landmarks/ContentInfo",component:i._,tags:["autodocs"],parameters:{docs:{description:{component:"The ContentInfo landmark represents the site footer, typically containing copyright, privacy links, and contact information. There should be only one contentinfo per page."}}},decorators:[e=>(0,a.jsx)("div",{style:{minHeight:"200px",display:"flex",flexDirection:"column",justifyContent:"flex-end"},children:(0,a.jsx)(e,{})})]};let l={name:"Footer navigation",parameters:{controls:{disable:!0}},render:()=>(0,a.jsxs)(o.z,{title:"Workspace footer",children:[(0,a.jsxs)(i._,{label:"Shipping desk",children:[(0,a.jsx)("strong",{children:"Shipping desk"}),(0,a.jsx)("nav",{"aria-label":"Help and policies",children:(0,a.jsxs)("ul",{style:{margin:0,paddingInlineStart:"1.1rem"},children:[(0,a.jsx)("li",{children:(0,a.jsx)(t.N,{href:"#footer-help",children:"Help center"})}),(0,a.jsx)("li",{children:(0,a.jsx)(t.N,{href:"#footer-policies",children:"Shipping policies"})})]})}),(0,a.jsx)("small",{children:"Warehouse operations"})]}),(0,a.jsx)("p",{id:"footer-help",children:"Desk support is available on business days."}),(0,a.jsx)("p",{id:"footer-policies",children:"Orders placed by noon ship the same day."})]})},c={render:e=>(0,a.jsxs)(i._,{...e,children:[(0,a.jsx)("p",{style:{margin:0},children:"© 2026 Acme Corp. All rights reserved."}),(0,a.jsxs)("nav",{style:{display:"flex",flexWrap:"wrap",gap:"16px"},children:[(0,a.jsx)(t.N,{href:"/privacy",children:"Privacy"}),(0,a.jsx)(t.N,{href:"/terms",children:"Terms"}),(0,a.jsx)(t.N,{href:"/contact",children:"Contact"})]})]})},d={render:e=>(0,a.jsxs)(i._,{...e,children:[(0,a.jsxs)("div",{children:[(0,a.jsx)("p",{style:{margin:0},children:"© 2026 Example Inc."}),(0,a.jsx)("p",{style:{margin:"4px 0 0"},children:"Made with ♥ in NYC"})]}),(0,a.jsxs)("nav",{"aria-label":"Social",style:{display:"flex",flexWrap:"wrap",gap:"12px"},children:[(0,a.jsx)(t.N,{href:"https://twitter.com",children:"Twitter"}),(0,a.jsx)(t.N,{href:"https://github.com",children:"GitHub"}),(0,a.jsx)(t.N,{href:"https://linkedin.com",children:"LinkedIn"})]}),(0,a.jsxs)("nav",{"aria-label":"Legal",style:{display:"flex",flexWrap:"wrap",gap:"16px"},children:[(0,a.jsx)(t.N,{href:"/privacy-policy",children:"Privacy Policy"}),(0,a.jsx)(t.N,{href:"/terms-of-service",children:"Terms of Service"}),(0,a.jsx)(t.N,{href:"/cookies",children:"Cookies"})]})]})},p={render:e=>(0,a.jsx)(i._,{...e,children:(0,a.jsx)("p",{style:{margin:0,width:"100%",textAlign:"center"},children:"© 2026 Company Name"})})},m={render:e=>(0,a.jsxs)(i._,{...e,"data-theme":"dark",style:{"--landmark-contentinfo-bg":"#1a1a2e","--landmark-contentinfo-color":"#fff","--landmark-contentinfo-border":"none"},children:[(0,a.jsx)("p",{style:{margin:0},children:"© 2026 Dark Mode Corp"}),(0,a.jsxs)("nav",{style:{display:"flex",flexWrap:"wrap",gap:"16px"},children:[(0,a.jsx)(t.N,{href:"/privacy",variant:"secondary",children:"Privacy"}),(0,a.jsx)(t.N,{href:"/terms",variant:"secondary",children:"Terms"})]})]})};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Footer navigation',
  parameters: { controls: { disable: true } },
  render: () => (
    <LandmarkExample title="Workspace footer">
      <ContentInfo label="Shipping desk">
        <strong>Shipping desk</strong>
        <nav aria-label="Help and policies">
          <ul style={{ margin: 0, paddingInlineStart: '1.1rem' }}>
            <li>
              <Link href="#footer-help">Help center</Link>
            </li>
            <li>
              <Link href="#footer-policies">Shipping policies</Link>
            </li>
          </ul>
        </nav>
        <small>Warehouse operations</small>
      </ContentInfo>
      <p id="footer-help">Desk support is available on business days.</p>
      <p id="footer-policies">Orders placed by noon ship the same day.</p>
    </LandmarkExample>
  ),
}`,...l.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <ContentInfo {...args}>
      <p style={{ margin: 0 }}>\xa9 2026 Acme Corp. All rights reserved.</p>
      <nav style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <Link href="/contact">Contact</Link>
      </nav>
    </ContentInfo>
  ),
}`,...c.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <ContentInfo {...args}>
      <div>
        <p style={{ margin: 0 }}>\xa9 2026 Example Inc.</p>
        <p style={{ margin: '4px 0 0' }}>Made with ♥ in NYC</p>
      </div>
      <nav aria-label="Social" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
        <Link href="https://twitter.com">Twitter</Link>
        <Link href="https://github.com">GitHub</Link>
        <Link href="https://linkedin.com">LinkedIn</Link>
      </nav>
      <nav aria-label="Legal" style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
        <Link href="/privacy-policy">Privacy Policy</Link>
        <Link href="/terms-of-service">Terms of Service</Link>
        <Link href="/cookies">Cookies</Link>
      </nav>
    </ContentInfo>
  ),
}`,...d.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <ContentInfo {...args}>
      <p style={{ margin: 0, width: '100%', textAlign: 'center' }}>\xa9 2026 Company Name</p>
    </ContentInfo>
  ),
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <ContentInfo
      {...args}
      data-theme="dark"
      style={{
        '--landmark-contentinfo-bg': '#1a1a2e',
        '--landmark-contentinfo-color': '#fff',
        '--landmark-contentinfo-border': 'none',
      }}
    >
      <p style={{ margin: 0 }}>\xa9 2026 Dark Mode Corp</p>
      <nav style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
        <Link href="/privacy" variant="secondary">
          Privacy
        </Link>
        <Link href="/terms" variant="secondary">
          Terms
        </Link>
      </nav>
    </ContentInfo>
  ),
}`,...m.parameters?.docs?.source}}},s.d(n,{},{CustomStyled:m,Default:c,Minimal:p,Showcase:l,WithSocialLinks:d,__namedExportsOrder:["Showcase","Default","WithSocialLinks","Minimal","CustomStyled"]})},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,n){function r(e){var n,s,a="";if("string"==typeof e||"number"==typeof e)a+=e;else if("object"==typeof e)if(Array.isArray(e)){var o=e.length;for(n=0;n<o;n++)e[n]&&(s=r(e[n]))&&(a&&(a+=" "),a+=s)}else for(s in e)e[s]&&(a&&(a+=" "),a+=s);return a}n.A=function clsx(){for(var e,n,s=0,a="",o=arguments.length;s<o;s++)(e=arguments[s])&&(n=r(e))&&(a&&(a+=" "),a+=n);return a}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,n,s){var a=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=Symbol.for("react.element"),t=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,l=a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c={key:!0,ref:!0,__self:!0,__source:!0};function q(e,n,s){var a,t={},d=null,p=null;for(a in void 0!==s&&(d=""+s),void 0!==n.key&&(d=""+n.key),void 0!==n.ref&&(p=n.ref),n)i.call(n,a)&&!c.hasOwnProperty(a)&&(t[a]=n[a]);if(e&&e.defaultProps)for(a in n=e.defaultProps)void 0===t[a]&&(t[a]=n[a]);return{$$typeof:o,type:e,key:d,ref:p,props:t,_owner:l.current}}n.Fragment=t,n.jsx=q,n.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,n,s){e.exports=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/components/BaseLink/internal/LinkRoot.tsx"(e,n,s){s.d(n,{z:()=>LinkRoot});var a=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),t=s("../ui-base/src/utilities/composeRefs/index.ts"),i=s("../ui-base/src/hooks/useFocus/useFocus.ts"),l=s("../ui-base/src/hooks/useFocusVisible/useFocusVisible.ts"),c=s("../ui-base/src/hooks/useHover/useHover.ts"),d=s("../ui-base/src/hooks/usePress/usePress.ts"),p=s("../ui-base/src/utilities/mergeProps/index.ts"),m=s("../ui-base/src/components/BaseLink/internal/useDisabledClickBoundary.ts");function externalRel(e){let n=e?.match(/[^\t\n\f\r ]+/g)??[];n.push("noopener","noreferrer");let s=new Map;for(let e of n){let n=e.replace(/[A-Z]/g,e=>e.toLowerCase());s.has(n)||s.set(n,e)}return[...s.values()].join(" ")}function LinkRoot({kind:e,link:n,anchorRef:s}){let u="press"===e?n:void 0,f="router"===e?n:void 0,{href:x,external:h=!1,download:k,disabled:y=!1,children:v,className:g,style:j,title:b,id:L,tabIndex:_,rel:C,target:I,onPressChange:S,onHoverChange:P,onFocusChange:E,onFocusVisibleChange:N,"aria-label":R,"aria-labelledby":w,"aria-describedby":A,"aria-current":D,...W}=n,{pressRef:T,pressProps:B,isPressed:O}=d.d({isDisabled:y,onPress:u?.onPress,onPressStart:u?.onPressStart,onPressEnd:u?.onPressEnd,onPressChange:S}),{hoverProps:F,isHovered:H}=c.M({isDisabled:y,onHoverStart:u?.onHoverStart,onHoverEnd:u?.onHoverEnd,onHoverChange:P}),{focusProps:M}=i.i({isDisabled:y,onFocus:u?.onFocus,onBlur:u?.onBlur,onFocusChange:E}),{isFocusVisible:V,isFocused:z,focusVisibleProps:G,focusVisibleRef:U}=l.Y({isDisabled:y,onFocusVisibleChange:N}),{disabledClickRef:Y,disabledClickProps:Z}=m.E(y),J=t.s(T,Y,U),X=t.s(J,s),K=Object.fromEntries(Object.entries(W).filter(([e])=>e.startsWith("data-"))),Q=y||!f?{}:{onMouseEnter:f.onMouseEnter,onMouseLeave:f.onMouseLeave,onTouchStart:f.onTouchStart,onFocus:e=>{e.target===e.currentTarget&&f.onFocus?.(e)},onBlur:e=>{e.target===e.currentTarget&&f.onBlur?.(e)}},$=y?{}:{target:h?"_blank":I,rel:h?externalRel(C):C,download:k};return(0,a.jsx)("a",{ref:X,...K,href:y?void 0:x,...$,role:y?"link":void 0,className:o.A("reset-cQaKJPA1Ag",g),style:j,title:b,...p.v(B,F,Q,M,G,Z),onClick:e=>{y||B.onClick?.(e)===!1||f?.onClick?.(e)},"data-pressed":O||void 0,"data-hovered":H||void 0,"data-focused":z||void 0,"data-focus-visible":V||void 0,"data-disabled":y||void 0,id:L,tabIndex:y?-1:_,"aria-disabled":y||void 0,"aria-label":R,"aria-labelledby":w,"aria-describedby":A,"aria-current":D,children:v})}},"../ui-base/src/components/BaseLink/internal/useDisabledClickBoundary.ts"(e,n,s){var a=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=s("../ui-base/src/internal/react/useCommittedRef.ts");function useDisabledClickBoundary(e){let n=o.R(e),s=(0,a.useRef)(null),t=(0,a.useRef)(0),i=(0,a.useCallback)(e=>{n.current&&(e.preventDefault(),e.stopPropagation())},[n]),l=(0,a.useCallback)(()=>{s.current?.removeEventListener("click",i),s.current=null},[i]),c=(0,a.useCallback)(e=>{e&&s.current!==e&&(l(),s.current=e,e.addEventListener("click",i))},[i,l]),d=(0,a.useCallback)(e=>{c(e.currentTarget)},[c]);return(0,a.useInsertionEffect)(()=>l,[l]),(0,a.useEffect)(function managePhysicalAnchorBoundaryLifetime(){t.current+=1;let e=t.current;return function deferPhysicalAnchorBoundaryRelease(){queueMicrotask(()=>{t.current===e&&l()})}},[l]),{disabledClickRef:c,disabledClickProps:{onClickCapture:d}}}s.d(n,{},{E:useDisabledClickBoundary})},"./src/components/Link/Link.tsx"(e,n,s){s.d(n,{N:()=>c});var a=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=s("../ui-base/src/utilities/forwardRef/index.ts"),t=s("../ui-base/src/components/BaseLink/internal/LinkRoot.tsx");let i=o.R(function BaseLinkRender({ref:e,...n}){return(0,a.jsx)(t.z,{kind:"press",link:n,anchorRef:e})});var l=s("./src/components/Link/internal/getLinkProps.tsx");let c=o.R(function LinkRender({ref:e,...n}){return(0,a.jsx)(i,{ref:e,...l.b(n)})})},"./src/components/Link/internal/getLinkProps.tsx"(e,n,s){s.d(n,{b:()=>getLinkProps});var a=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),t={link:"link-ALIkeVALnO",sm:"sm-WMjkSD9F7S",md:"md-hj7C94H2qn",lg:"lg-qXZ386ZOEa",primary:"primary-WJPvrsMxV4",disabled:"disabled-aBED7jzO7g",secondary:"secondary-GRJePyo9Il",underlined:"underlined-k_A9RVrVr5",standalone:"standalone-FuTfMh92vN",current:"current-B1UWQcrKI1",iconWrapper:"iconWrapper-HOYnqLk4Nq",externalIcon:"externalIcon-xNjFxgx5nu"};function getLinkProps({variant:e="primary",size:n="md",showExternalIcon:s=!1,current:i=!1,icon:l,iconEnd:c,className:d,children:p,external:m=!1,disabled:u=!1,...f}){return{...f,external:m,disabled:u,className:o.A(t.link,t[e],t[n],u&&t.disabled,i&&t.current,d),"aria-current":f["aria-current"]??(i?"page":void 0),children:(0,a.jsxs)(a.Fragment,{children:[l?(0,a.jsx)("span",{"aria-hidden":"true",className:t.iconWrapper,children:l()}):null,p,s&&m?(0,a.jsx)("span",{"aria-hidden":"true",className:t.externalIcon,children:"↗"}):null,c?(0,a.jsx)("span",{"aria-hidden":"true",className:t.iconWrapper,children:c()}):null]})}}},"./src/landmarks/ContentInfo/ContentInfo.tsx"(e,n,s){s.d(n,{_:()=>i});var a=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),t=s("../ui-base/src/landmarks/BaseLandmarks.tsx");let i=s("../ui-base/src/utilities/forwardRef/index.ts").R(function ContentInfoRender({ref:e,className:n,...s}){let i=o.A("contentInfo-rGyrcF7Xux",n);return(0,a.jsx)(t.n,{ref:e,className:i,...s})})},"./stories/landmarks/LandmarkExample.tsx"(e,n,s){var a=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=s("./stories/support/Examples.module.scss");function LandmarkExample({title:e,children:n}){return(0,a.jsxs)("div",{className:o.A.example,children:[(0,a.jsx)("h3",{className:o.A.label,children:e}),n]})}s.d(n,{},{z:LandmarkExample})}}]);