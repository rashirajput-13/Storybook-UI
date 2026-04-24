import{j as H}from"./jsx-runtime-D_zvdyIk.js";import{r as N}from"./iframe-D-eDQpsI.js";import{S as F}from"./SegmentedControl-bgByDx9-.js";import{g as V}from"./utils-Bj5k7orJ.js";import"./preload-helper-Dp1pzeXC.js";import"./Badge-bD09g5XI.js";import"./classNames-BKbzXw1d.js";import"./utils-DeMylK9-.js";const{action:G}=__STORYBOOK_MODULE_ACTIONS__,ee={title:"PODS Components/Segmented Control",component:F,argTypes:{controlType:{description:"SegmentedControl component can be used as either a contorlled or uncontrolled component. Use this prop to control it",table:{defaultValue:{summary:"uncontrolled"}}},controlled:{description:`Config options specific to controlled version of SegmentedControl. Use this only if 'controlType' is 'controlled'

      {
        activeTabID: "number | string: Pass the id of the tab which should be in active state"
      }
      `,table:{type:""}},unControlled:{description:`Config options specific to uncontrolled version of SegmentedControl. Use this only if 'controlType' is 'uncontrolled'

      {
        initialActiveTabID: "number | string: Pass the id of the tab which should be active when the component mounts.
        After mount, active tab will change directly based on user action
        "
      }
      `,table:{type:"",defaultValue:{summary:JSON.stringify({initialActiveTabID:"${first tab's id}"})}}},tabs:{description:`Pass the tabs in this props as an array of object. Each object should have the following structure

      {
        id: number | string,
        title: string
      }
      `,table:{type:"",defaultValue:{summary:"[]"}}},onChange:{description:"Calback that will be triggered when any of the tabs are clicked"},customClass:{table:{defaultValue:{summary:""}}}},parameters:{docs:{description:{component:V("https://www.figma.com/design/sy4Mb4t2fmscgq8DTqcO7R/Components-v3.0?node-id=269-4396&p=f&t=UeZsfGwekpSOtNfy-0")}}}},c=[{id:"1",title:"Flights",disabled:!1},{id:"2",title:"Train",disabled:!1},{id:"3",title:"Bus",disabled:!1}],M=[{id:"1",title:"Flights",badgeProps:{label:"1",context:"primary"},disabled:!1},{id:"2",title:"Train",badgeProps:{label:"2",context:"positive"},disabled:!1},{id:"3",title:"Bus",badgeProps:{label:"3",context:"notice"},disabled:!1}],L=[{id:"1",title:"Flights",badgeProps:{label:"1",context:"primary"},disabled:!1},{id:"2",title:"Train",badgeProps:{label:"2",context:"positive"},disabled:!0},{id:"3",title:"Bus",badgeProps:{label:"3",context:"notice"},disabled:!1}],q=[{id:"1",title:"Flights",disabled:!1},{id:"2",title:"Train",disabled:!0},{id:"3",title:"Bus",disabled:!1}],e=d=>{const[R,k]=N.useState((d.tabs||[])[1]);return H.jsx(F,{...d,...d.controlType==="controlled"?{controlled:{activeTabID:R.id}}:{},onChange:b=>{G("onChange")(b),k(b)}})},t=e.bind({});t.args={tabs:c.slice(0,2),controlType:"uncontrolled",unControlled:{initialActiveTabID:"2"}};const a=e.bind({});a.args={tabs:c,controlType:"uncontrolled",unControlled:{initialActiveTabID:"2"}};const o=e.bind({});o.args={tabs:M,controlType:"uncontrolled",unControlled:{initialActiveTabID:"2"}};const r=e.bind({});r.args={tabs:c.slice(0,2),controlType:"controlled",controlled:{activeTabID:"2"}};const s=e.bind({});s.args={tabs:c,controlType:"controlled",controlled:{activeTabID:"2"}};const n=e.bind({});n.args={tabs:q,controlType:"uncontrolled",unControlled:{initialActiveTabID:"1"}};const i=e.bind({});i.args={tabs:L,controlType:"uncontrolled",unControlled:{initialActiveTabID:"1"}};const l=e.bind({});l.args={tabs:L,controlType:"uncontrolled",unControlled:{initialActiveTabID:"2"}};var g,m,p;t.parameters={...t.parameters,docs:{...(g=t.parameters)==null?void 0:g.docs,source:{originalSource:`args => {
  const [activeTab, setActiveTab] = useState((args.tabs || [])[1]);
  return <SegmentedControl {...args} {...args.controlType === "controlled" ? {
    controlled: {
      activeTabID: activeTab.id
    }
  } : {}} onChange={tab => {
    action('onChange')(tab);
    setActiveTab(tab);
  }} />;
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var T,u,v;a.parameters={...a.parameters,docs:{...(T=a.parameters)==null?void 0:T.docs,source:{originalSource:`args => {
  const [activeTab, setActiveTab] = useState((args.tabs || [])[1]);
  return <SegmentedControl {...args} {...args.controlType === "controlled" ? {
    controlled: {
      activeTabID: activeTab.id
    }
  } : {}} onChange={tab => {
    action('onChange')(tab);
    setActiveTab(tab);
  }} />;
}`,...(v=(u=a.parameters)==null?void 0:u.docs)==null?void 0:v.source}}};var h,S,C;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`args => {
  const [activeTab, setActiveTab] = useState((args.tabs || [])[1]);
  return <SegmentedControl {...args} {...args.controlType === "controlled" ? {
    controlled: {
      activeTabID: activeTab.id
    }
  } : {}} onChange={tab => {
    action('onChange')(tab);
    setActiveTab(tab);
  }} />;
}`,...(C=(S=o.parameters)==null?void 0:S.docs)==null?void 0:C.source}}};var f,y,A;r.parameters={...r.parameters,docs:{...(f=r.parameters)==null?void 0:f.docs,source:{originalSource:`args => {
  const [activeTab, setActiveTab] = useState((args.tabs || [])[1]);
  return <SegmentedControl {...args} {...args.controlType === "controlled" ? {
    controlled: {
      activeTabID: activeTab.id
    }
  } : {}} onChange={tab => {
    action('onChange')(tab);
    setActiveTab(tab);
  }} />;
}`,...(A=(y=r.parameters)==null?void 0:y.docs)==null?void 0:A.source}}};var D,I,B;s.parameters={...s.parameters,docs:{...(D=s.parameters)==null?void 0:D.docs,source:{originalSource:`args => {
  const [activeTab, setActiveTab] = useState((args.tabs || [])[1]);
  return <SegmentedControl {...args} {...args.controlType === "controlled" ? {
    controlled: {
      activeTabID: activeTab.id
    }
  } : {}} onChange={tab => {
    action('onChange')(tab);
    setActiveTab(tab);
  }} />;
}`,...(B=(I=s.parameters)==null?void 0:I.docs)==null?void 0:B.source}}};var _,w,P;n.parameters={...n.parameters,docs:{...(_=n.parameters)==null?void 0:_.docs,source:{originalSource:`args => {
  const [activeTab, setActiveTab] = useState((args.tabs || [])[1]);
  return <SegmentedControl {...args} {...args.controlType === "controlled" ? {
    controlled: {
      activeTabID: activeTab.id
    }
  } : {}} onChange={tab => {
    action('onChange')(tab);
    setActiveTab(tab);
  }} />;
}`,...(P=(w=n.parameters)==null?void 0:w.docs)==null?void 0:P.source}}};var x,O,W;i.parameters={...i.parameters,docs:{...(x=i.parameters)==null?void 0:x.docs,source:{originalSource:`args => {
  const [activeTab, setActiveTab] = useState((args.tabs || [])[1]);
  return <SegmentedControl {...args} {...args.controlType === "controlled" ? {
    controlled: {
      activeTabID: activeTab.id
    }
  } : {}} onChange={tab => {
    action('onChange')(tab);
    setActiveTab(tab);
  }} />;
}`,...(W=(O=i.parameters)==null?void 0:O.docs)==null?void 0:W.source}}};var E,U,j;l.parameters={...l.parameters,docs:{...(E=l.parameters)==null?void 0:E.docs,source:{originalSource:`args => {
  const [activeTab, setActiveTab] = useState((args.tabs || [])[1]);
  return <SegmentedControl {...args} {...args.controlType === "controlled" ? {
    controlled: {
      activeTabID: activeTab.id
    }
  } : {}} onChange={tab => {
    action('onChange')(tab);
    setActiveTab(tab);
  }} />;
}`,...(j=(U=l.parameters)==null?void 0:U.docs)==null?void 0:j.source}}};const te=["UnControlledTwoSegments","UnControlledThreeSegments","WithBadge","ControlledTwoSegments","ControlledThreeSegments","DisabledSegment","DisabledSegmentWithBadge","DisabledSegmentWithBadgeWithDisableItemActive"];export{s as ControlledThreeSegments,r as ControlledTwoSegments,n as DisabledSegment,i as DisabledSegmentWithBadge,l as DisabledSegmentWithBadgeWithDisableItemActive,a as UnControlledThreeSegments,t as UnControlledTwoSegments,o as WithBadge,te as __namedExportsOrder,ee as default};
