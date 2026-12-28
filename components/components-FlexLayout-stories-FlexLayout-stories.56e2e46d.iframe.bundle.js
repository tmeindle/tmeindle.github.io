"use strict";(globalThis.rspackChunkui_components||=[]).push([["2r"],{"./src/components/FlexLayout/stories/FlexLayout.stories.tsx"(e,s,a){a.r(s);var r=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),t=a("./src/components/Badge/Badge.tsx"),o=a("./src/components/Button/Button.tsx"),i=a("./src/components/Card/Card.tsx"),d=a("./src/components/Heading/Heading.tsx"),c=a("./src/components/Text/Text.tsx"),l=a("./src/components/FlexLayout/FlexLayout.tsx");let u=["none","5xs","4xs","3xs","2xs","xs","sm","md","lg","xl","2xl","3xl","4xl","5xl"];s.default={title:"Components/FlexLayout",component:l.A,tags:["autodocs"],argTypes:{direction:{control:"inline-radio",options:["row","column"]},gap:{control:"select",options:u},rowGap:{control:"select",options:u},columnGap:{control:"select",options:u},align:{control:"select",options:["start","center","end","stretch","baseline"]},justify:{control:"select",options:["start","center","end","space-between","space-around","space-evenly"]}}};let m={args:{direction:"row",align:"center",gap:"sm",wrap:!0},render:e=>(0,r.jsxs)(l.A,{...e,children:[(0,r.jsx)(t.E,{variant:"success",children:"Published"}),(0,r.jsx)(t.E,{variant:"info",children:"In review"}),(0,r.jsx)(t.E,{children:"Draft"})]})};function ProjectActions(){let[e,s]=(0,n.useState)(!1);return(0,r.jsx)(i.Z,{"aria-label":"Release notes",children:(0,r.jsxs)(l.A,{direction:"column",gap:"lg",children:[(0,r.jsxs)(l.A,{align:"center",justify:"space-between",gap:"xs",wrap:!0,children:[(0,r.jsx)(d.D,{level:2,size:"h4",children:"Release notes"}),(0,r.jsx)(t.E,{variant:e?"success":"info",children:e?"Published":"Draft"})]}),(0,r.jsx)(c.E,{children:"Share the latest project changes with your team."}),(0,r.jsxs)(l.A,{justify:"end",columnGap:"sm",rowGap:"xs",wrap:!0,children:[(0,r.jsx)(o.$,{color:"secondary",variant:"outline",disabled:!e,onPress:()=>s(!1),children:"Return to draft"}),(0,r.jsx)(o.$,{disabled:e,onPress:()=>s(!0),children:"Publish"})]})]})})}let p={parameters:{controls:{disable:!0}},render:()=>(0,r.jsx)(ProjectActions,{})},x={args:{inline:!0,align:"center",gap:"xs"},render:e=>(0,r.jsxs)(l.A,{...e,children:[(0,r.jsx)(c.E,{weight:"medium",children:"Build status"}),(0,r.jsx)(t.E,{variant:"success",children:"Passed"})]})},g={parameters:{controls:{disable:!0}},render:()=>(0,r.jsx)(l.A,{direction:"column",gap:"xl",style:{maxInlineSize:"26rem"},children:["condensed","standard","spacious"].map(e=>(0,r.jsxs)(l.A,{direction:"column","data-density":e,gap:"xs",children:[(0,r.jsx)(c.E,{weight:"semibold",children:e}),(0,r.jsx)(l.A,{columnGap:"md",rowGap:"xs",wrap:!0,children:["Planning","Design","Development","Review","Testing","Launch"].map(e=>(0,r.jsx)(t.E,{variant:"info",children:e},e))})]},e))})};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { direction: 'row', align: 'center', gap: 'sm', wrap: true },
  render: (args) => (
    <FlexLayout {...args}>
      <Badge variant="success">Published</Badge>
      <Badge variant="info">In review</Badge>
      <Badge>Draft</Badge>
    </FlexLayout>
  ),
}`,...m.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => <ProjectActions />,
}`,...p.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: { inline: true, align: 'center', gap: 'xs' },
  render: (args) => (
    <FlexLayout {...args}>
      <Text weight="medium">Build status</Text>
      <Badge variant="success">Passed</Badge>
    </FlexLayout>
  ),
}`,...x.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <FlexLayout direction="column" gap="xl" style={{ maxInlineSize: '26rem' }}>
      {(['condensed', 'standard', 'spacious'] as const).map((density) => (
        <FlexLayout key={density} direction="column" data-density={density} gap="xs">
          <Text weight="semibold">{density}</Text>
          <FlexLayout columnGap="md" rowGap="xs" wrap>
            {['Planning', 'Design', 'Development', 'Review', 'Testing', 'Launch'].map((stage) => (
              <Badge key={stage} variant="info">
                {stage}
              </Badge>
            ))}
          </FlexLayout>
        </FlexLayout>
      ))}
    </FlexLayout>
  ),
}`,...g.parameters?.docs?.source}}},a.d(s,{},{Default:m,DensityAndWrapping:g,Inline:x,NestedActions:p,__namedExportsOrder:["Default","NestedActions","Inline","DensityAndWrapping"]})},"./src/components/Badge/Badge.tsx"(e,s,a){a.d(s,{E:()=>d});var r=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),n=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),t=a("../ui-base/src/utilities/forwardRef/index.ts");let o=t.R(function BaseBadgeRender({ref:e,children:s,className:a,id:t,style:o,"aria-label":i,"aria-hidden":d,role:c}){let l=n.A("reset-LJL5hpZQcb",a),u=i?.trim()?i:void 0;return(0,r.jsx)("div",{ref:e,id:t,className:l,style:o,"aria-label":u,"aria-hidden":d,role:c??(u?"img":void 0),children:s})});var i={badge:"badge-gtxv4j7Oq_",sm:"sm-XUhxA902Qb",md:"md-rA5TFRLotq",lg:"lg-Kwlq4T7tUI",default:"default-EhdIpHoPE3",info:"info-OuxHzoBaqw",success:"success-mLs6NIeFw0",warning:"warning-udsahT3r8c",danger:"danger-wyYJlAg4bh",dot:"dot-LOuXwc53ZT"};let d=t.R(function BadgeRender({ref:e,variant:s="default",size:a="md",dot:t=!1,className:d,children:c,...l}){let u=n.A(i.badge,i[s],t?i.dot:i[a],d);return(0,r.jsx)(o,{ref:e,...l,className:u,children:t?null:c})})}}]);