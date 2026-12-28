/*! LICENSE: Colors-stories.db66199f.iframe.bundle.js.LICENSE.txt */
"use strict";(self.rspackChunkui_theme=self.rspackChunkui_theme||[]).push([["z"],{"./stories/Colors.stories.tsx"(o,r,e){e.r(r);var l=e("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),c=e("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),t=e("./dist/variables-js/colors.js"),s=e("./stories/support/Catalogue.tsx"),a=e("./stories/support/Catalogue.module.scss"),n=e("./stories/support/ResolvedTokenValue.tsx");r.default={title:"Theme/Colors",tags:["autodocs"],parameters:{docs:{description:{component:"Semantic color tokens resolve in the active light or dark theme."}}}};let i=[{group:"Surfaces and backgrounds",tokens:[t.colorBackground,t.colorSurface,t.colorSurfaceElevated,t.colorSurfaceSunken,t.colorSurfaceHover,t.colorSurfaceActive,t.colorSurfaceSelected,t.colorSurfaceDisabled,t.colorOverlay,t.colorFixedLightSurface,t.colorFixedLightBorder,t.colorFixedLightForeground]},{group:"Typography",tokens:[t.colorTextHeading,t.colorTextPrimary,t.colorTextSecondary,t.colorTextPlaceholder,t.colorTextDisabled,t.colorTextInverse,t.colorTextLink,t.colorTextLinkHover]},{group:"Borders and dividers",tokens:[t.colorBorder,t.colorBorderSubtle,t.colorBorderStrong,t.colorBorderDisabled,t.colorDivider]},{group:"Form controls",tokens:[t.colorInputBackground,t.colorInputBackgroundHover,t.colorInputBackgroundFocus,t.colorInputBackgroundDisabled,t.colorInputText,t.colorInputPlaceholder,t.colorInputBorder,t.colorInputBorderHover,t.colorInputBorderFocus,t.colorInputBorderError]},{group:"Interaction and shared button colors",tokens:[t.colorFocusRing,t.colorDisabledBackground,t.colorDisabledForeground,t.colorDisabledBorder,t.colorSelectionBackground,t.colorSelectionForeground,t.colorOnSolid]},{group:"Supporting UI",tokens:[t.colorTooltipBackground,t.colorTooltipForeground,t.colorSkeleton,t.colorSkeletonHighlight,t.colorScrollbarTrack,t.colorScrollbarThumb,t.colorScrollbarHover,t.colorChoiceBorder,t.colorChoiceBackground,t.colorShadow,t.colorHighlight,t.colorContrastHover,t.colorFloatingHover]},{group:"Primary",tokens:[t.colorPrimary,t.colorPrimaryHover,t.colorPrimaryActive,t.colorPrimarySubtle,t.colorPrimarySubtleHover,t.colorPrimarySubtleActive,t.colorPrimaryOnSubtle]},{group:"Secondary",tokens:[t.colorSecondary,t.colorSecondaryHover,t.colorSecondaryActive,t.colorSecondarySubtle,t.colorSecondarySubtleHover,t.colorSecondarySubtleActive,t.colorSecondaryOnSubtle]},{group:"Tertiary",tokens:[t.colorTertiary,t.colorTertiaryHover,t.colorTertiaryActive,t.colorTertiarySubtle,t.colorTertiarySubtleHover,t.colorTertiarySubtleActive,t.colorTertiaryOnSubtle]},{group:"Success",tokens:[t.colorSuccess,t.colorSuccessText,t.colorSuccessAccent,t.colorSuccessHover,t.colorSuccessActive,t.colorSuccessSubtle,t.colorSuccessSubtleHover,t.colorSuccessSubtleActive,t.colorSuccessOnSubtle]},{group:"Warning",tokens:[t.colorWarning,t.colorWarningText,t.colorWarningAccent,t.colorWarningHover,t.colorWarningActive,t.colorWarningSubtle,t.colorWarningSubtleHover,t.colorWarningSubtleActive,t.colorWarningOnSubtle]},{group:"Error",tokens:[t.colorError,t.colorErrorText,t.colorErrorAccent,t.colorErrorHover,t.colorErrorActive,t.colorErrorSubtle,t.colorErrorSubtleHover,t.colorErrorSubtleActive,t.colorErrorOnSubtle]},{group:"Information",tokens:[t.colorInfo,t.colorInfoText,t.colorInfoAccent,t.colorInfoHover,t.colorInfoActive,t.colorInfoSubtle,t.colorInfoSubtleHover,t.colorInfoSubtleActive,t.colorInfoOnSubtle]},{group:"Status borders",tokens:[t.colorSuccessBorder,t.colorWarningBorder,t.colorErrorBorder,t.colorInfoBorder]}];function SemanticColors({title:o,groups:r,children:e}){let[t,i]=c.useState("All");return(0,l.jsxs)(s.Q,{title:o,category:"Theme / Colors",description:"Each semantic color selects a fixed palette shade. Switch Theme to compare light and dark sources.",children:[e,(0,l.jsx)(s.d,{groups:r.map(o=>o.group),selected:t,onSelect:i}),r.filter(({group:o})=>"All"===t||t===o).map(({group:o,tokens:r})=>(0,l.jsxs)("section",{className:a.A.section,children:[(0,l.jsx)("h3",{children:o}),(0,l.jsx)("div",{className:a.A.colors,children:r.map(o=>{let r=o.slice(4,-1);return(0,l.jsxs)("div",{className:a.A.color,children:[(0,l.jsx)("div",{className:a.A.swatch,style:{background:o}}),(0,l.jsxs)("div",{children:[(0,l.jsx)("strong",{children:r.replace("--ui-color-","").replace(/-/g," ")}),(0,l.jsx)("code",{children:r}),(0,l.jsx)(n.D,{token:o,className:a.A.liveColor})]}),(0,l.jsxs)("div",{className:a.A.origin,children:[(0,l.jsx)("span",{children:"Source"}),(0,l.jsx)(s.v,{token:o})]})]},o)})})]},o))]})}let d={name:"All Semantic Colors",render:()=>(0,l.jsx)(SemanticColors,{title:"Semantic Colors",groups:i})},u={name:"Foundation",render:()=>(0,l.jsx)(SemanticColors,{title:"Foundation",groups:i.slice(0,6)})},p={name:"Interactive",render:()=>(0,l.jsx)(SemanticColors,{title:"Interactive colors",groups:i.filter(({group:o})=>["Primary","Secondary","Tertiary"].includes(o))})},m={name:"Status",render:()=>(0,l.jsx)(SemanticColors,{title:"Status colors",groups:i.filter(({group:o})=>["Success","Warning","Error","Information","Status borders"].includes(o)),children:(0,l.jsx)("section",{"data-status-pairs":"",style:{marginBottom:"2rem"},children:(0,l.jsx)("div",{style:{display:"grid",gap:"var(--ui-spacing-md)",gridTemplateColumns:"repeat(auto-fit, minmax(min(250px, 100%), 1fr))"},children:[{role:"success",title:"Success",message:"All changes saved.",action:"Approve"},{role:"info",title:"Information",message:"A new version is available.",action:"View details"},{role:"warning",title:"Warning",message:"Your session expires soon.",action:"Review"},{role:"error",title:"Error",message:"The upload failed.",action:"Remove"}].map(({role:o,title:r,message:e,action:c})=>{let color=(r="")=>`var(--ui-color-${o}${r})`;return(0,l.jsxs)("div",{style:{background:t.colorSurface,border:`1px solid ${t.colorBorder}`,borderRadius:"var(--ui-radius-md)",padding:"var(--ui-control-panel-inset)"},children:[(0,l.jsx)("p",{style:{color:color("-text"),fontWeight:600,margin:0},children:r}),(0,l.jsx)("p",{style:{background:color("-subtle"),color:color("-on-subtle"),border:`1px solid ${color("-border")}`,borderInlineStart:`4px solid ${color("-accent")}`,padding:"var(--ui-control-field-gap)",borderRadius:"var(--ui-radius-sm)",fontSize:"var(--ui-control-font-size-supporting)"},children:e}),(0,l.jsx)("p",{style:{display:"inline-block",margin:0,background:color(),color:t.colorOnSolid,fontWeight:600,padding:"var(--ui-spacing-3xs) var(--ui-control-field-gap)",fontSize:"var(--ui-font-size-sm)",borderRadius:"var(--ui-control-radius)"},children:c})]},o)})})})})};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'All Semantic Colors',
  render: () => <SemanticColors title="Semantic Colors" groups={COLOR_GROUPS} />,
}`,...d.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Foundation',
  render: () => <SemanticColors title="Foundation" groups={COLOR_GROUPS.slice(0, 6)} />,
}`,...u.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Interactive',
  render: () => (
    <SemanticColors
      title="Interactive colors"
      groups={COLOR_GROUPS.filter(({ group }) => ['Primary', 'Secondary', 'Tertiary'].includes(group))}
    />
  ),
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Status',
  render: () => (
    <SemanticColors
      title="Status colors"
      groups={COLOR_GROUPS.filter(({ group }) =>
        ['Success', 'Warning', 'Error', 'Information', 'Status borders'].includes(group),
      )}
    >
      <section data-status-pairs="" style={{ marginBottom: '2rem' }}>
        <div
          style={{
            display: 'grid',
            gap: 'var(--ui-spacing-md)',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(250px, 100%), 1fr))',
          }}
        >
          {[
            { role: 'success', title: 'Success', message: 'All changes saved.', action: 'Approve' },
            { role: 'info', title: 'Information', message: 'A new version is available.', action: 'View details' },
            { role: 'warning', title: 'Warning', message: 'Your session expires soon.', action: 'Review' },
            { role: 'error', title: 'Error', message: 'The upload failed.', action: 'Remove' },
          ].map(({ role, title, message, action }) => {
            const color = (suffix = '') => \`var(--ui-color-$\{role}$\{suffix})\`;
            return (
              <div
                key={role}
                style={{
                  background: colors.colorSurface,
                  border: \`1px solid $\{colors.colorBorder}\`,
                  borderRadius: 'var(--ui-radius-md)',
                  padding: 'var(--ui-control-panel-inset)',
                }}
              >
                <p style={{ color: color('-text'), fontWeight: 600, margin: 0 }}>{title}</p>
                <p
                  style={{
                    background: color('-subtle'),
                    color: color('-on-subtle'),
                    border: \`1px solid $\{color('-border')}\`,
                    borderInlineStart: \`4px solid $\{color('-accent')}\`,
                    padding: 'var(--ui-control-field-gap)',
                    borderRadius: 'var(--ui-radius-sm)',
                    fontSize: 'var(--ui-control-font-size-supporting)',
                  }}
                >
                  {message}
                </p>
                <p
                  style={{
                    display: 'inline-block',
                    margin: 0,
                    background: color(),
                    color: colors.colorOnSolid,
                    fontWeight: 600,
                    padding: 'var(--ui-spacing-3xs) var(--ui-control-field-gap)',
                    fontSize: 'var(--ui-font-size-sm)',
                    borderRadius: 'var(--ui-control-radius)',
                  }}
                >
                  {action}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </SemanticColors>
  ),
}`,...m.parameters?.docs?.source}}},e.d(r,{},{AllColors:d,BaseColors:u,InteractiveColors:p,StatusColors:m,__namedExportsOrder:["AllColors","BaseColors","InteractiveColors","StatusColors"]})},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(o,r,e){var l=e("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),c=Symbol.for("react.element"),t=Symbol.for("react.fragment"),s=Object.prototype.hasOwnProperty,a=l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,n={key:!0,ref:!0,__self:!0,__source:!0};function q(o,r,e){var l,t={},i=null,d=null;for(l in void 0!==e&&(i=""+e),void 0!==r.key&&(i=""+r.key),void 0!==r.ref&&(d=r.ref),r)s.call(r,l)&&!n.hasOwnProperty(l)&&(t[l]=r[l]);if(o&&o.defaultProps)for(l in r=o.defaultProps)void 0===t[l]&&(t[l]=r[l]);return{$$typeof:c,type:o,key:i,ref:d,props:t,_owner:a.current}}r.Fragment=t,r.jsx=q,r.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(o,r,e){o.exports=e("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")}}]);