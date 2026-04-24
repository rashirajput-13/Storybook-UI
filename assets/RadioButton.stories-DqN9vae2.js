import{j as _}from"./jsx-runtime-D_zvdyIk.js";import{r as d}from"./iframe-D-eDQpsI.js";import{R as w}from"./RadioButton-Ggnx6XTS.js";import{g as O}from"./utils-Bj5k7orJ.js";import"./preload-helper-Dp1pzeXC.js";import"./classNames-BKbzXw1d.js";const{action:v}=__STORYBOOK_MODULE_ACTIONS__,I={title:"PODS Components/RadioButton",component:w,argTypes:{checked:{description:"Controls the checked property of the radio control"},disabled:{description:"To disable/enable the radio control"},label:{description:`Label to be shown for the radio control. 
      Could be a string or a React Element (for custom styling). 
      Make sure to pass only text elements if using ReactElement`},name:{description:"Name for the radio group"},onChecked:{description:"Callback function that will be triggered when current option is checked"},customClass:{description:"Custom class name for the radio button container"}},parameters:{docs:{description:{component:O("https://www.figma.com/design/sy4Mb4t2fmscgq8DTqcO7R/Components-v3.0?node-id=114-172&m=dev")}}}},o=n=>{const[B,r]=d.useState(n.checked);return d.useEffect(()=>{r(n.checked)},[n.checked]),_.jsx(w,{...n,checked:B,onChecked:()=>{v("onChecked")(),r(N=>!N)}})},e=o.bind({});e.args={label:"Label",name:"Name",value:"1"};const c=o.bind({});c.args={name:"Name",value:"1"};const s=o.bind({});s.args={name:"Name",label:"Label",value:"1",emphasis:"low"};const t=o.bind({});t.args={name:"Name",label:"Label",value:"1",layout:"inline"};const a=o.bind({});a.args={label:"Label",name:"Name",value:"1",disabled:!0};var h,i,k;e.parameters={...e.parameters,docs:{...(h=e.parameters)==null?void 0:h.docs,source:{originalSource:`args => {
  const [checked, setChecked] = useState(args.checked);
  useEffect(() => {
    setChecked(args.checked);
  }, [args.checked]);
  return <RadioButton {...args} checked={checked} onChecked={() => {
    action('onChecked')();
    setChecked(checked => !checked);
  }} />;
}`,...(k=(i=e.parameters)==null?void 0:i.docs)==null?void 0:k.source}}};var m,u,l;c.parameters={...c.parameters,docs:{...(m=c.parameters)==null?void 0:m.docs,source:{originalSource:`args => {
  const [checked, setChecked] = useState(args.checked);
  useEffect(() => {
    setChecked(args.checked);
  }, [args.checked]);
  return <RadioButton {...args} checked={checked} onChecked={() => {
    action('onChecked')();
    setChecked(checked => !checked);
  }} />;
}`,...(l=(u=c.parameters)==null?void 0:u.docs)==null?void 0:l.source}}};var p,g,C;s.parameters={...s.parameters,docs:{...(p=s.parameters)==null?void 0:p.docs,source:{originalSource:`args => {
  const [checked, setChecked] = useState(args.checked);
  useEffect(() => {
    setChecked(args.checked);
  }, [args.checked]);
  return <RadioButton {...args} checked={checked} onChecked={() => {
    action('onChecked')();
    setChecked(checked => !checked);
  }} />;
}`,...(C=(g=s.parameters)==null?void 0:g.docs)==null?void 0:C.source}}};var b,f,E;t.parameters={...t.parameters,docs:{...(b=t.parameters)==null?void 0:b.docs,source:{originalSource:`args => {
  const [checked, setChecked] = useState(args.checked);
  useEffect(() => {
    setChecked(args.checked);
  }, [args.checked]);
  return <RadioButton {...args} checked={checked} onChecked={() => {
    action('onChecked')();
    setChecked(checked => !checked);
  }} />;
}`,...(E=(f=t.parameters)==null?void 0:f.docs)==null?void 0:E.source}}};var R,S,L;a.parameters={...a.parameters,docs:{...(R=a.parameters)==null?void 0:R.docs,source:{originalSource:`args => {
  const [checked, setChecked] = useState(args.checked);
  useEffect(() => {
    setChecked(args.checked);
  }, [args.checked]);
  return <RadioButton {...args} checked={checked} onChecked={() => {
    action('onChecked')();
    setChecked(checked => !checked);
  }} />;
}`,...(L=(S=a.parameters)==null?void 0:S.docs)==null?void 0:L.source}}};const q=["Default","NoLabel","LowEmphasis","Inline","Disabled"];export{e as Default,a as Disabled,t as Inline,s as LowEmphasis,c as NoLabel,q as __namedExportsOrder,I as default};
