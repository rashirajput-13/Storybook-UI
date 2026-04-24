import{j as D}from"./jsx-runtime-D_zvdyIk.js";import{r as i}from"./iframe-D-eDQpsI.js";import{S as O}from"./Switch-BHV_z6Kq.js";import{g as C}from"./utils-Bj5k7orJ.js";import"./preload-helper-Dp1pzeXC.js";import"./utils-DeMylK9-.js";import"./classNames-BKbzXw1d.js";const{action:M}=__STORYBOOK_MODULE_ACTIONS__,U={title:"PODS Components/Switch",component:O,argTypes:{active:{description:"Switch is a controlled component. Use this prop to control the on / off status"},disabled:{description:"To disable / enabled the switch control"},label:{description:"Label for the switch"},onToggle:{description:"Callback that will get triggered when switch is clicked"}},parameters:{docs:{description:{component:C("https://www.figma.com/design/rNVXA509yoVaGFQctML3JS/Components?node-id=811-28497&t=GruY0YtMA899pw3l-0")}}}},s=({active:c,...E})=>{const[L,r]=i.useState(c),_=()=>{M("onToggle")(),r(x=>!x)};return i.useEffect(()=>{r(c)},[c]),D.jsx(O,{...E,active:L,onToggle:_})},e=s.bind({});e.args={label:"Label",active:!0};const t=s.bind({});t.args={label:"Label",active:!1};const a=s.bind({});a.args={label:"Label",active:!0,disabled:!0};const o=s.bind({});o.args={label:"Label",active:!1,disabled:!0};const n=s.bind({});n.args={active:!0};var g,l,v;e.parameters={...e.parameters,docs:{...(g=e.parameters)==null?void 0:g.docs,source:{originalSource:`({
  active: activeFromArgs,
  ...args
}) => {
  const [active, setActive] = useState(activeFromArgs);
  const onToggle = () => {
    action("onToggle")();
    setActive(active => !active);
  };
  useEffect(() => {
    setActive(activeFromArgs);
  }, [activeFromArgs]);
  return <Switch {...args} active={active} onToggle={onToggle} />;
}`,...(v=(l=e.parameters)==null?void 0:l.docs)==null?void 0:v.source}}};var m,d,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`({
  active: activeFromArgs,
  ...args
}) => {
  const [active, setActive] = useState(activeFromArgs);
  const onToggle = () => {
    action("onToggle")();
    setActive(active => !active);
  };
  useEffect(() => {
    setActive(activeFromArgs);
  }, [activeFromArgs]);
  return <Switch {...args} active={active} onToggle={onToggle} />;
}`,...(p=(d=t.parameters)==null?void 0:d.docs)==null?void 0:p.source}}};var A,u,b;a.parameters={...a.parameters,docs:{...(A=a.parameters)==null?void 0:A.docs,source:{originalSource:`({
  active: activeFromArgs,
  ...args
}) => {
  const [active, setActive] = useState(activeFromArgs);
  const onToggle = () => {
    action("onToggle")();
    setActive(active => !active);
  };
  useEffect(() => {
    setActive(activeFromArgs);
  }, [activeFromArgs]);
  return <Switch {...args} active={active} onToggle={onToggle} />;
}`,...(b=(u=a.parameters)==null?void 0:u.docs)==null?void 0:b.source}}};var f,T,S;o.parameters={...o.parameters,docs:{...(f=o.parameters)==null?void 0:f.docs,source:{originalSource:`({
  active: activeFromArgs,
  ...args
}) => {
  const [active, setActive] = useState(activeFromArgs);
  const onToggle = () => {
    action("onToggle")();
    setActive(active => !active);
  };
  useEffect(() => {
    setActive(activeFromArgs);
  }, [activeFromArgs]);
  return <Switch {...args} active={active} onToggle={onToggle} />;
}`,...(S=(T=o.parameters)==null?void 0:T.docs)==null?void 0:S.source}}};var h,F,w;n.parameters={...n.parameters,docs:{...(h=n.parameters)==null?void 0:h.docs,source:{originalSource:`({
  active: activeFromArgs,
  ...args
}) => {
  const [active, setActive] = useState(activeFromArgs);
  const onToggle = () => {
    action("onToggle")();
    setActive(active => !active);
  };
  useEffect(() => {
    setActive(activeFromArgs);
  }, [activeFromArgs]);
  return <Switch {...args} active={active} onToggle={onToggle} />;
}`,...(w=(F=n.parameters)==null?void 0:F.docs)==null?void 0:w.source}}};const V=["OnAndEnabled","OffAndEnabled","OnAndDisabled","OffAndDisabled","WithoutLabel"];export{o as OffAndDisabled,t as OffAndEnabled,a as OnAndDisabled,e as OnAndEnabled,n as WithoutLabel,V as __namedExportsOrder,U as default};
