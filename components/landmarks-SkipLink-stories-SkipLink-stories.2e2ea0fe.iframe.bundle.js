/*! LICENSE: landmarks-SkipLink-stories-SkipLink-stories.2e2ea0fe.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["lw"],{"./stories/support/Examples.module.scss"(e,n){n.A={example:"example-Hq22wu9AkR",matrix:"matrix-OgXLiGgRAb",label:"label-Us2PD2nf0D",pinned:"pinned-ZHU3u56Dwj"}},"./src/landmarks/SkipLink/stories/SkipLink.stories.tsx"(e,n,a){a.r(n);var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=a("./stories/landmarks/LandmarkExample.tsx"),o=a("./src/components/Heading/Heading.tsx"),l=a("./src/components/Link/Link.tsx"),d=a("./src/landmarks/Banner/Banner.tsx"),c=a("./src/landmarks/ContentInfo/ContentInfo.tsx"),m=a("./src/landmarks/Main/Main.tsx"),p=a("./src/landmarks/Navigation/Navigation.tsx"),u=a("./src/landmarks/Region/Region.tsx"),h=a("./src/landmarks/SkipLink/SkipLink.tsx");function SkipNavigationPreview(){let e=(0,s.useId)(),n=`${e}-main`,a=`${e}-help`;return(0,t.jsxs)(i.z,{title:"Keyboard shortcuts to page regions",children:[(0,t.jsx)("p",{style:{margin:0},children:"Press Tab to reveal the skip links. Press Enter to jump to the chosen region."}),(0,t.jsx)(h.q,{href:`#${n}`,children:"Skip to orders"}),(0,t.jsx)(h.q,{href:`#${a}`,children:"Skip to help"}),(0,t.jsx)(p.V,{label:"Workspace",children:(0,t.jsx)(l.N,{href:`#${a}`,children:"Shipping help"})}),(0,t.jsx)(m.g,{id:n,tabIndex:-1,children:(0,t.jsx)(o.D,{level:2,children:"Orders awaiting pickup"})}),(0,t.jsx)(u.T,{variant:"flush",id:a,tabIndex:-1,label:"Shipping help",children:(0,t.jsx)(o.D,{level:2,children:"Shipping help"})})]})}n.default={title:"Landmarks/SkipLink",component:h.q,tags:["autodocs"],parameters:{docs:{description:{component:"A skip link allows keyboard users to bypass repetitive content (like navigation) and jump directly to the main content. It is visually hidden until focused."}}},args:{href:"#main-content",children:"Skip to main content"},argTypes:{href:{control:"text",description:"Target element ID (with #)",table:{defaultValue:{summary:"#main-content"}}},children:{control:"text",description:"Link text",table:{defaultValue:{summary:"Skip to main content"}}}}};let x={name:"Jump to page regions",parameters:{controls:{disable:!0}},render:()=>(0,t.jsx)(SkipNavigationPreview,{})},k={render:e=>(0,t.jsxs)("div",{children:[(0,t.jsx)("p",{style:{marginBottom:"16px"},children:(0,t.jsx)("strong",{children:"Tab into this area to see the skip link appear."})}),(0,t.jsx)(h.q,{...e}),(0,t.jsxs)(m.g,{id:e.href?.replace(/^#/,""),tabIndex:-1,"data-theme":"light",style:{padding:"16px",background:"#f5f5f5",color:"#111827",colorScheme:"light"},children:[(0,t.jsx)(o.D,{level:1,children:"Main Content"}),(0,t.jsx)("p",{children:"The skip link targets this main content area."})]})]})},g={parameters:{controls:{disable:!0}},render:()=>(0,t.jsxs)("div",{children:[(0,t.jsx)("p",{style:{marginBottom:"16px"},children:"Tab to see skip link targeting custom element."}),(0,t.jsx)(h.q,{href:"#custom-target",children:"Skip to custom section"}),(0,t.jsxs)(p.V,{label:"Sample links","data-theme":"light",style:{padding:"16px",background:"#e0e0e0",color:"#111827",colorScheme:"light",marginBottom:"16px"},children:[(0,t.jsx)(l.N,{href:"/link1",children:"Link 1"})," | ",(0,t.jsx)(l.N,{href:"/link2",children:"Link 2"})," | ",(0,t.jsx)(l.N,{href:"/link3",children:"Link 3"})]}),(0,t.jsxs)(u.T,{variant:"flush",label:"Custom Section",id:"custom-target",tabIndex:-1,"data-theme":"light",style:{padding:"16px",background:"#f5f5f5",color:"#111827",colorScheme:"light"},children:[(0,t.jsx)(o.D,{level:2,children:"Custom Section"}),(0,t.jsx)("p",{children:"Skip link jumps here."})]})]})},f={parameters:{controls:{disable:!0}},render:()=>(0,t.jsxs)("div",{children:[(0,t.jsx)("p",{style:{marginBottom:"16px"},children:"Tab to cycle through multiple skip links."}),(0,t.jsx)(h.q,{href:"#main",children:"Skip to main content"}),(0,t.jsx)(h.q,{href:"#nav",children:"Skip to navigation"}),(0,t.jsx)(h.q,{href:"#search",children:"Skip to search"}),(0,t.jsx)(d.l,{"data-theme":"light",style:{padding:"16px",background:"#e0e0e0",color:"#111827",colorScheme:"light",marginBottom:"8px"},children:"Header"}),(0,t.jsx)(p.V,{label:"Workspace",id:"nav",tabIndex:-1,"data-theme":"light",style:{padding:"16px",background:"#f0f0f0",color:"#111827",colorScheme:"light",marginBottom:"8px"},children:"Navigation"}),(0,t.jsx)("div",{id:"search",tabIndex:-1,"data-theme":"light",style:{padding:"16px",background:"#f5f5f5",color:"#111827",colorScheme:"light",marginBottom:"8px"},children:"Search"}),(0,t.jsx)(m.g,{id:"main",tabIndex:-1,"data-theme":"light",style:{padding:"16px",background:"#fafafa",color:"#111827",colorScheme:"light"},children:"Main Content"})]})},b={parameters:{controls:{disable:!0}},render:()=>(0,t.jsxs)("div",{children:[(0,t.jsx)("p",{style:{marginBottom:"16px"},children:"Tab to see custom-styled skip link."}),(0,t.jsx)(h.q,{style:{"--landmark-skiplink-bg":"#c2185b","--landmark-skiplink-color":"#fff","--landmark-skiplink-border-radius":"20px","--landmark-skiplink-padding":"16px 32px"},children:"Jump to content"}),(0,t.jsx)(m.g,{id:"main-content",tabIndex:-1,"data-theme":"light",style:{padding:"16px",background:"#f5f5f5",color:"#111827",colorScheme:"light"},children:(0,t.jsx)(o.D,{level:1,children:"Main Content"})})]})},j={parameters:{controls:{disable:!0}},name:"Full Page Layout",render:()=>(0,t.jsxs)("div",{style:{minHeight:"400px",display:"flex",flexDirection:"column"},children:[(0,t.jsx)(h.q,{}),(0,t.jsxs)(d.l,{"data-theme":"dark",style:{padding:"16px",background:"#1a1a2e",color:"#fff",display:"flex",justifyContent:"space-between",flexWrap:"wrap"},children:[(0,t.jsx)("span",{style:{fontWeight:700},children:"Logo"}),(0,t.jsxs)(p.V,{label:"Site",style:{display:"flex",flexWrap:"wrap",gap:"16px"},children:[(0,t.jsx)(l.N,{href:"/home",variant:"secondary",children:"Home"}),(0,t.jsx)(l.N,{href:"/about",variant:"secondary",children:"About"}),(0,t.jsx)(l.N,{href:"/products",variant:"secondary",children:"Products"}),(0,t.jsx)(l.N,{href:"/contact",variant:"secondary",children:"Contact"})]})]}),(0,t.jsxs)(m.g,{id:"main-content",tabIndex:-1,style:{flex:1,padding:"24px"},children:[(0,t.jsx)(o.D,{level:1,children:"Welcome to Our Site"}),(0,t.jsx)("p",{children:"Press Tab at the top of the page to reveal the skip link, then press Enter to jump directly here, bypassing the navigation."})]}),(0,t.jsx)(c._,{"data-theme":"light",style:{padding:"16px",background:"#f5f5f5",color:"#111827",colorScheme:"light",justifyContent:"center"},children:"© 2026 Company Name"})]})};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Jump to page regions',
  parameters: { controls: { disable: true } },
  render: () => <SkipNavigationPreview />,
}`,...x.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div>
      <p style={{ marginBottom: '16px' }}>
        <strong>Tab into this area to see the skip link appear.</strong>
      </p>
      <SkipLink {...args} />
      <Main
        id={args.href?.replace(/^#/, '')}
        tabIndex={-1}
        data-theme="light"
        style={{ padding: '16px', background: '#f5f5f5', color: '#111827', colorScheme: 'light' }}
      >
        <Heading level={1}>Main Content</Heading>
        <p>The skip link targets this main content area.</p>
      </Main>
    </div>
  ),
}`,...k.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <div>
      <p style={{ marginBottom: '16px' }}>Tab to see skip link targeting custom element.</p>
      <SkipLink href="#custom-target">Skip to custom section</SkipLink>
      <Navigation
        label="Sample links"
        data-theme="light"
        style={{ padding: '16px', background: '#e0e0e0', color: '#111827', colorScheme: 'light', marginBottom: '16px' }}
      >
        <Link href="/link1">Link 1</Link> | <Link href="/link2">Link 2</Link> | <Link href="/link3">Link 3</Link>
      </Navigation>
      <Region
        variant="flush"
        label="Custom Section"
        id="custom-target"
        tabIndex={-1}
        data-theme="light"
        style={{ padding: '16px', background: '#f5f5f5', color: '#111827', colorScheme: 'light' }}
      >
        <Heading level={2}>Custom Section</Heading>
        <p>Skip link jumps here.</p>
      </Region>
    </div>
  ),
}`,...g.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <div>
      <p style={{ marginBottom: '16px' }}>Tab to cycle through multiple skip links.</p>
      <SkipLink href="#main">Skip to main content</SkipLink>
      <SkipLink href="#nav">Skip to navigation</SkipLink>
      <SkipLink href="#search">Skip to search</SkipLink>
      <Banner
        data-theme="light"
        style={{ padding: '16px', background: '#e0e0e0', color: '#111827', colorScheme: 'light', marginBottom: '8px' }}
      >
        Header
      </Banner>
      <Navigation
        label="Workspace"
        id="nav"
        tabIndex={-1}
        data-theme="light"
        style={{ padding: '16px', background: '#f0f0f0', color: '#111827', colorScheme: 'light', marginBottom: '8px' }}
      >
        Navigation
      </Navigation>
      <div
        id="search"
        tabIndex={-1}
        data-theme="light"
        style={{ padding: '16px', background: '#f5f5f5', color: '#111827', colorScheme: 'light', marginBottom: '8px' }}
      >
        Search
      </div>
      <Main
        id="main"
        tabIndex={-1}
        data-theme="light"
        style={{ padding: '16px', background: '#fafafa', color: '#111827', colorScheme: 'light' }}
      >
        Main Content
      </Main>
    </div>
  ),
}`,...f.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <div>
      <p style={{ marginBottom: '16px' }}>Tab to see custom-styled skip link.</p>
      <SkipLink
        style={{
          '--landmark-skiplink-bg': '#c2185b',
          '--landmark-skiplink-color': '#fff',
          '--landmark-skiplink-border-radius': '20px',
          '--landmark-skiplink-padding': '16px 32px',
        }}
      >
        Jump to content
      </SkipLink>
      <Main
        id="main-content"
        tabIndex={-1}
        data-theme="light"
        style={{ padding: '16px', background: '#f5f5f5', color: '#111827', colorScheme: 'light' }}
      >
        <Heading level={1}>Main Content</Heading>
      </Main>
    </div>
  ),
}`,...b.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  name: 'Full Page Layout',
  render: () => (
    <div style={{ minHeight: '400px', display: 'flex', flexDirection: 'column' }}>
      <SkipLink />
      <Banner
        data-theme="dark"
        style={{
          padding: '16px',
          background: '#1a1a2e',
          color: '#fff',
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
        }}
      >
        <span style={{ fontWeight: 700 }}>Logo</span>
        <Navigation label="Site" style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
          <Link href="/home" variant="secondary">
            Home
          </Link>
          <Link href="/about" variant="secondary">
            About
          </Link>
          <Link href="/products" variant="secondary">
            Products
          </Link>
          <Link href="/contact" variant="secondary">
            Contact
          </Link>
        </Navigation>
      </Banner>
      <Main id="main-content" tabIndex={-1} style={{ flex: 1, padding: '24px' }}>
        <Heading level={1}>Welcome to Our Site</Heading>
        <p>
          Press Tab at the top of the page to reveal the skip link, then press Enter to jump directly here, bypassing
          the navigation.
        </p>
      </Main>
      <ContentInfo
        data-theme="light"
        style={{
          padding: '16px',
          background: '#f5f5f5',
          color: '#111827',
          colorScheme: 'light',
          justifyContent: 'center',
        }}
      >
        \xa9 2026 Company Name
      </ContentInfo>
    </div>
  ),
}`,...j.parameters?.docs?.source}}},a.d(n,{},{CustomStyled:b,CustomTarget:g,Default:k,FullPageExample:j,MultipleSkipLinks:f,Showcase:x,__namedExportsOrder:["Showcase","Default","CustomTarget","MultipleSkipLinks","CustomStyled","FullPageExample"]})},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,n){function r(e){var n,a,t="";if("string"==typeof e||"number"==typeof e)t+=e;else if("object"==typeof e)if(Array.isArray(e)){var s=e.length;for(n=0;n<s;n++)e[n]&&(a=r(e[n]))&&(t&&(t+=" "),t+=a)}else for(a in e)e[a]&&(t&&(t+=" "),t+=a);return t}n.A=function clsx(){for(var e,n,a=0,t="",s=arguments.length;a<s;a++)(e=arguments[a])&&(n=r(e))&&(t&&(t+=" "),t+=n);return t}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,n,a){var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=Symbol.for("react.element"),i=Symbol.for("react.fragment"),o=Object.prototype.hasOwnProperty,l=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,d={key:!0,ref:!0,__self:!0,__source:!0};function q(e,n,a){var t,i={},c=null,m=null;for(t in void 0!==a&&(c=""+a),void 0!==n.key&&(c=""+n.key),void 0!==n.ref&&(m=n.ref),n)o.call(n,t)&&!d.hasOwnProperty(t)&&(i[t]=n[t]);if(e&&e.defaultProps)for(t in n=e.defaultProps)void 0===i[t]&&(i[t]=n[t]);return{$$typeof:s,type:e,key:c,ref:m,props:i,_owner:l.current}}n.Fragment=i,n.jsx=q,n.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,n,a){e.exports=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/components/BaseHeading/BaseHeading.tsx"(e,n,a){a.d(n,{g:()=>l});var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),i=a("../ui-base/src/utilities/forwardRef/index.ts");let o={1:"h1",2:"h2",3:"h3",4:"h4",5:"h5",6:"h6"},l=i.R(function BaseHeadingRender({ref:e,level:n=2,children:a,className:i,id:l,style:d,tabIndex:c,"aria-label":m,"aria-labelledby":p,"aria-describedby":u}){let h=o[n],x=s.A("reset-h2SzEECkHa",i);return(0,t.jsx)(h,{ref:e,id:l,className:x,style:d,tabIndex:c,"aria-label":m,"aria-labelledby":p,"aria-describedby":u,children:a})})},"../ui-base/src/components/BaseLink/internal/LinkRoot.tsx"(e,n,a){a.d(n,{z:()=>LinkRoot});var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),i=a("../ui-base/src/utilities/composeRefs/index.ts"),o=a("../ui-base/src/hooks/useFocus/useFocus.ts"),l=a("../ui-base/src/hooks/useFocusVisible/useFocusVisible.ts"),d=a("../ui-base/src/hooks/useHover/useHover.ts"),c=a("../ui-base/src/hooks/usePress/usePress.ts"),m=a("../ui-base/src/utilities/mergeProps/index.ts"),p=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),u=a("../ui-base/src/internal/react/useCommittedRef.ts");function useDisabledClickBoundary(e){let n=u.R(e),a=(0,p.useRef)(null),t=(0,p.useRef)(0),s=(0,p.useCallback)(e=>{n.current&&(e.preventDefault(),e.stopPropagation())},[n]),i=(0,p.useCallback)(()=>{a.current?.removeEventListener("click",s),a.current=null},[s]),o=(0,p.useCallback)(e=>{e&&a.current!==e&&(i(),a.current=e,e.addEventListener("click",s))},[s,i]),l=(0,p.useCallback)(e=>{o(e.currentTarget)},[o]);return(0,p.useInsertionEffect)(()=>i,[i]),(0,p.useEffect)(function managePhysicalAnchorBoundaryLifetime(){t.current+=1;let e=t.current;return function deferPhysicalAnchorBoundaryRelease(){queueMicrotask(()=>{t.current===e&&i()})}},[i]),{disabledClickRef:o,disabledClickProps:{onClickCapture:l}}}function externalRel(e){let n=e?.match(/[^\t\n\f\r ]+/g)??[];n.push("noopener","noreferrer");let a=new Map;for(let e of n){let n=e.replace(/[A-Z]/g,e=>e.toLowerCase());a.has(n)||a.set(n,e)}return[...a.values()].join(" ")}function LinkRoot({kind:e,link:n,anchorRef:a}){let p="press"===e?n:void 0,u="router"===e?n:void 0,{href:h,external:x=!1,download:k,disabled:g=!1,children:f,className:b,style:j,title:v,id:y,tabIndex:S,rel:L,target:_,onPressChange:R,onHoverChange:N,onFocusChange:B,onFocusVisibleChange:C,"aria-label":I,"aria-labelledby":P,"aria-describedby":E,"aria-current":H,...w}=n,{pressRef:M,pressProps:T,isPressed:A}=c.d({isDisabled:g,onPress:p?.onPress,onPressStart:p?.onPressStart,onPressEnd:p?.onPressEnd,onPressChange:R}),{hoverProps:D,isHovered:W}=d.M({isDisabled:g,onHoverStart:p?.onHoverStart,onHoverEnd:p?.onHoverEnd,onHoverChange:N}),{focusProps:F}=o.i({isDisabled:g,onFocus:p?.onFocus,onBlur:p?.onBlur,onFocusChange:B}),{isFocusVisible:O,isFocused:V,focusVisibleProps:U,focusVisibleRef:z}=l.Y({isDisabled:g,onFocusVisibleChange:C}),{disabledClickRef:Y,disabledClickProps:$}=useDisabledClickBoundary(g),J=i.s(M,Y,z),Q=i.s(J,a),Z=Object.fromEntries(Object.entries(w).filter(([e])=>e.startsWith("data-"))),K=g||!u?{}:{onMouseEnter:u.onMouseEnter,onMouseLeave:u.onMouseLeave,onTouchStart:u.onTouchStart,onFocus:e=>{e.target===e.currentTarget&&u.onFocus?.(e)},onBlur:e=>{e.target===e.currentTarget&&u.onBlur?.(e)}},G=g?{}:{target:x?"_blank":_,rel:x?externalRel(L):L,download:k};return(0,t.jsx)("a",{ref:Q,...Z,href:g?void 0:h,...G,role:g?"link":void 0,className:s.A("reset-cQaKJPA1Ag",b),style:j,title:v,...m.v(T,D,K,F,U,$),onClick:e=>{g||T.onClick?.(e)===!1||u?.onClick?.(e)},"data-pressed":A||void 0,"data-hovered":W||void 0,"data-focused":V||void 0,"data-focus-visible":O||void 0,"data-disabled":g||void 0,id:y,tabIndex:g?-1:S,"aria-disabled":g||void 0,"aria-label":I,"aria-labelledby":P,"aria-describedby":E,"aria-current":H,children:f})}},"./src/components/Heading/Heading.tsx"(e,n,a){a.d(n,{D:()=>d});var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),i=a("../ui-base/src/utilities/forwardRef/index.ts"),o=a("../ui-base/src/components/BaseHeading/BaseHeading.tsx"),l={heading:"heading-WCiUiOFQYM",h1:"h1-yNgtE9S8T8",h2:"h2-_k4n31Pbjw",h3:"h3-uLW6Kpb0oX",h4:"h4-u9_8TW4hbw",h5:"h5-O0ed90Uhug",h6:"h6-Yv1Cz7VVZM",regular:"regular-V_BDm8WUx9",medium:"medium-lhQ2l1jp5Y",semibold:"semibold-rQ68y41W74",bold:"bold-V63dq3t8T0"};let d=i.R(function HeadingRender({ref:e,level:n=2,size:a,weight:i="semibold",className:d,...c}){let m=a??`h${n}`,p=s.A(l.heading,l[m],l[i],d);return(0,t.jsx)(o.g,{ref:e,level:n,className:p,...c})})},"./src/components/Link/Link.tsx"(e,n,a){a.d(n,{N:()=>d});var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("../ui-base/src/utilities/forwardRef/index.ts"),i=a("../ui-base/src/components/BaseLink/internal/LinkRoot.tsx");let o=s.R(function BaseLinkRender({ref:e,...n}){return(0,t.jsx)(i.z,{kind:"press",link:n,anchorRef:e})});var l=a("./src/components/Link/internal/getLinkProps.tsx");let d=s.R(function LinkRender({ref:e,...n}){return(0,t.jsx)(o,{ref:e,...l.b(n)})})},"./src/components/Link/internal/getLinkProps.tsx"(e,n,a){a.d(n,{b:()=>getLinkProps});var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),i={link:"link-ALIkeVALnO",sm:"sm-WMjkSD9F7S",md:"md-hj7C94H2qn",lg:"lg-qXZ386ZOEa",primary:"primary-WJPvrsMxV4",disabled:"disabled-aBED7jzO7g",secondary:"secondary-GRJePyo9Il",underlined:"underlined-k_A9RVrVr5",standalone:"standalone-FuTfMh92vN",current:"current-B1UWQcrKI1",iconWrapper:"iconWrapper-HOYnqLk4Nq",externalIcon:"externalIcon-xNjFxgx5nu"};function getLinkProps({variant:e="primary",size:n="md",showExternalIcon:a=!1,current:o=!1,icon:l,iconEnd:d,className:c,children:m,external:p=!1,disabled:u=!1,...h}){return{...h,external:p,disabled:u,className:s.A(i.link,i[e],i[n],u&&i.disabled,o&&i.current,c),"aria-current":h["aria-current"]??(o?"page":void 0),children:(0,t.jsxs)(t.Fragment,{children:[l?(0,t.jsx)("span",{"aria-hidden":"true",className:i.iconWrapper,children:l()}):null,m,a&&p?(0,t.jsx)("span",{"aria-hidden":"true",className:i.externalIcon,children:"↗"}):null,d?(0,t.jsx)("span",{"aria-hidden":"true",className:i.iconWrapper,children:d()}):null]})}}},"./src/landmarks/Banner/Banner.tsx"(e,n,a){a.d(n,{l:()=>o});var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),i=a("../ui-base/src/landmarks/BaseLandmarks.tsx");let o=a("../ui-base/src/utilities/forwardRef/index.ts").R(function BannerRender({ref:e,className:n,...a}){let o=s.A("banner-fc60NNBY9i",n);return(0,t.jsx)(i.a,{ref:e,className:o,...a})})},"./src/landmarks/ContentInfo/ContentInfo.tsx"(e,n,a){a.d(n,{_:()=>o});var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),i=a("../ui-base/src/landmarks/BaseLandmarks.tsx");let o=a("../ui-base/src/utilities/forwardRef/index.ts").R(function ContentInfoRender({ref:e,className:n,...a}){let o=s.A("contentInfo-rGyrcF7Xux",n);return(0,t.jsx)(i.n,{ref:e,className:o,...a})})},"./src/landmarks/Main/Main.tsx"(e,n,a){a.d(n,{g:()=>o});var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),i=a("../ui-base/src/landmarks/BaseLandmarks.tsx");let o=a("../ui-base/src/utilities/forwardRef/index.ts").R(function MainRender({ref:e,centered:n=!1,className:a,...o}){let l=s.A("main-CZm_W2hQ1q",n&&"centered-qUZsSV7vHF",a);return(0,t.jsx)(i.L,{ref:e,className:l,...o})})},"./src/landmarks/Navigation/Navigation.tsx"(e,n,a){a.d(n,{V:()=>o});var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),i=a("../ui-base/src/landmarks/BaseLandmarks.tsx");let o=a("../ui-base/src/utilities/forwardRef/index.ts").R(function NavigationRender({ref:e,direction:n="horizontal",className:a,...o}){let l=s.A("navigation-lucuSNwIfg","vertical"===n&&"navigationVertical-tcUNcaO6uI",a);return(0,t.jsx)(i.m,{ref:e,className:l,...o})})},"./src/landmarks/Region/Region.tsx"(e,n,a){a.d(n,{T:()=>o});var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),i=a("../ui-base/src/landmarks/BaseLandmarks.tsx");let o=a("../ui-base/src/utilities/forwardRef/index.ts").R(function RegionRender({ref:e,variant:n="card",className:a,...o}){let l=s.A("region-aQPKGf6fEe","flush"===n&&"regionFlush-IR1L5Y8l2E",a);return(0,t.jsx)(i.V,{ref:e,className:l,...o})})},"./src/landmarks/SkipLink/SkipLink.tsx"(e,n,a){a.d(n,{q:()=>o});var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),i=a("../ui-base/src/landmarks/BaseLandmarks.tsx");let o=a("../ui-base/src/utilities/forwardRef/index.ts").R(function SkipLinkRender({ref:e,className:n,...a}){let o=s.A("skipLink-Mlf7qETH1s",n);return(0,t.jsx)(i.x,{ref:e,className:o,...a})})},"./stories/landmarks/LandmarkExample.tsx"(e,n,a){var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("./stories/support/Examples.module.scss");function LandmarkExample({title:e,children:n}){return(0,t.jsxs)("div",{className:s.A.example,children:[(0,t.jsx)("h3",{className:s.A.label,children:e}),n]})}a.d(n,{},{z:LandmarkExample})}}]);