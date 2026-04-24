import{j as s}from"./jsx-runtime-D_zvdyIk.js";import{R as W,r as m}from"./iframe-D-eDQpsI.js";import{o as L,t as P}from"./utils-DeMylK9-.js";import{c as g}from"./classNames-BKbzXw1d.js";import R from"./Badge-bD09g5XI.js";import{g as K}from"./utils-Bj5k7orJ.js";import"./preload-helper-Dp1pzeXC.js";const M="_tabsContainer_1y444_5",$="_navTabs_1y444_5",G="_tab_1y444_5",H="_active_1y444_10",J="_badge_1y444_76",q="_disabled_1y444_80",Q="_separator_1y444_92",o={tabsContainer:M,navTabs:$,tab:G,active:H,badge:J,disabled:q,separator:Q},E=a=>{const{controlType:d="uncontrolled",onChange:p,tabs:n=[],customClass:N="",separator:k=!1}=a,u=()=>{var e;const{controlType:t}=a;return t!=="controlled"?null:(e=a.controlledTab)==null?void 0:e.activeTabID},F=()=>{var t,e;return(d==="controlled"?u():(t=a.unControlledTab)==null?void 0:t.initialActiveTabID)||((e=n[0])==null?void 0:e.id)},[b,v]=m.useState(F());m.useEffect(()=>{const{controlType:t}=a,e=u();t==="controlled"&&(typeof e=="number"||typeof e=="string")&&b!==e&&v(e)},[u()]);const y=t=>{d==="uncontrolled"&&v(t.id),P(p,t)},V=t=>!t||!Object.keys(t||{}).length?null:s.jsx(R,{customClass:g(o.badge,t.customClass),shape:"count",...t});return s.jsx("div",{"data-testid":"tabs-container",className:g(o.tabsContainer,{[o.separator]:k},N),children:s.jsx("ul",{role:"tablist","data-testid":"nav-tabs",className:o.navTabs,children:n.map(t=>s.jsxs("li",{role:"tab","aria-selected":b===t.id,tabIndex:0,"data-testid":`tab-${t.id}`,className:g(o.tab,{[o.active]:b===t.id,[o.disabled]:b!==t.id&&t.disabled}),onClick:()=>{t.disabled||y(t)},onKeyUp:e=>{t.disabled||L(e,y.bind(void 0,t))},children:[s.jsx("span",{children:t.title}),V(t.badge)]},t.id))})})},U=W.memo(E);E.__docgenInfo={description:"",methods:[],displayName:"Tabs"};const{action:X}=__STORYBOOK_MODULE_ACTIONS__,nt={title:"PODS Components/Tabs",component:U,argTypes:{controlType:{description:"Tabs component can be used as either a contorlled or uncontrolled component. Use this prop to control it",table:{defaultValue:{summary:"uncontrolled"}}},controlledTab:{description:`Config options specific to controlled version of Tabs. Use this only if 'controlType' is 'controlled'

      {
        activeTabID: "number | string: Pass the id of the tab which should be in active state"
      }
      `,table:{type:""}},unControlledTab:{description:`Config options specific to uncontrolled version of Tabs. Use this only if 'controlType' is 'uncontrolled'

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
      `,table:{type:"",defaultValue:{summary:"[]"}}},separator:{description:"To show / hide the seperator",table:{defaultValue:{summary:!1}}},onChange:{description:"Calback that will be triggered when any of the tabs are clicked"}},parameters:{docs:{description:{component:K("https://www.figma.com/design/rNVXA509yoVaGFQctML3JS/Components?node-id=521-3788&t=SEb2weLalKq2W3O8-0")}}}},h=[{id:"1",title:"Flights"},{id:"2",title:"Train"},{id:"3",title:"Bus",disabled:!0},{id:"4",title:"Auto"}],Y=[{id:"1",title:"Flights",badge:{context:"primary",label:"1"}},{id:"2",title:"Train",badge:{context:"positive",label:"2"}},{id:"3",title:"Bus",disabled:!0,badge:{context:"negative",label:"3"}},{id:"4",title:"Auto",badge:{context:"notice",label:"4"}}],T=a=>{const[d,p]=m.useState(a.tabs[1]);return s.jsx(U,{...a,...a.controlType==="controlled"?{controlledTab:{activeTabID:d.id}}:{},onChange:n=>{X("onChange")(n),p(n)}})},r=T.bind({});r.args={tabs:h,controlType:"uncontrolled",unControlledTab:{initialActiveTabID:"2"}};const i=T.bind({});i.args={tabs:h,separator:!0,controlType:"uncontrolled",unControlledTab:{initialActiveTabID:"2"}};const c=T.bind({});c.args={tabs:h,controlType:"controlled"};const l=T.bind({});l.args={tabs:Y,separator:!0,controlType:"uncontrolled",unControlledTab:{initialActiveTabID:"2"}};var f,C,_;r.parameters={...r.parameters,docs:{...(f=r.parameters)==null?void 0:f.docs,source:{originalSource:`args => {
  const [activeTab, setActiveTab] = useState(args.tabs[1]);
  return <Tabs {...args} {...args.controlType === "controlled" ? {
    controlledTab: {
      activeTabID: activeTab.id
    }
  } : {}} onChange={tab => {
    action('onChange')(tab);
    setActiveTab(tab);
  }} />;
}`,...(_=(C=r.parameters)==null?void 0:C.docs)==null?void 0:_.source}}};var A,S,I;i.parameters={...i.parameters,docs:{...(A=i.parameters)==null?void 0:A.docs,source:{originalSource:`args => {
  const [activeTab, setActiveTab] = useState(args.tabs[1]);
  return <Tabs {...args} {...args.controlType === "controlled" ? {
    controlledTab: {
      activeTabID: activeTab.id
    }
  } : {}} onChange={tab => {
    action('onChange')(tab);
    setActiveTab(tab);
  }} />;
}`,...(I=(S=i.parameters)==null?void 0:S.docs)==null?void 0:I.source}}};var x,D,w;c.parameters={...c.parameters,docs:{...(x=c.parameters)==null?void 0:x.docs,source:{originalSource:`args => {
  const [activeTab, setActiveTab] = useState(args.tabs[1]);
  return <Tabs {...args} {...args.controlType === "controlled" ? {
    controlledTab: {
      activeTabID: activeTab.id
    }
  } : {}} onChange={tab => {
    action('onChange')(tab);
    setActiveTab(tab);
  }} />;
}`,...(w=(D=c.parameters)==null?void 0:D.docs)==null?void 0:w.source}}};var j,B,O;l.parameters={...l.parameters,docs:{...(j=l.parameters)==null?void 0:j.docs,source:{originalSource:`args => {
  const [activeTab, setActiveTab] = useState(args.tabs[1]);
  return <Tabs {...args} {...args.controlType === "controlled" ? {
    controlledTab: {
      activeTabID: activeTab.id
    }
  } : {}} onChange={tab => {
    action('onChange')(tab);
    setActiveTab(tab);
  }} />;
}`,...(O=(B=l.parameters)==null?void 0:B.docs)==null?void 0:O.source}}};const rt=["UnControlled","UnControlledWithSeparator","Controlled","WithBadge"];export{c as Controlled,r as UnControlled,i as UnControlledWithSeparator,l as WithBadge,rt as __namedExportsOrder,nt as default};
