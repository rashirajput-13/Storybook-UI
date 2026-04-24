import{j as k}from"./jsx-runtime-D_zvdyIk.js";import{r as c}from"./iframe-D-eDQpsI.js";import{O as W}from"./OTP-CWgXXUEi.js";import{g as _}from"./utils-Bj5k7orJ.js";import"./preload-helper-Dp1pzeXC.js";import"./utils-DeMylK9-.js";import"./classNames-BKbzXw1d.js";const{action:R}=__STORYBOOK_MODULE_ACTIONS__,B={title:"PODS Components/OTP",component:W,argTypes:{title:{description:"Title for the OTP"},inputLength:{description:"Number of digits in the OTP"},value:{description:"OTP is a controlled component. Use this prop to control the value"},onChange:{description:"Callback for value change"},error:{description:"Pass any error string to be displayed"},warning:{description:"Pass any warning string to be displayed"},resendOTPText:{description:"Text for the Resend OTP button. Pass empty string to hide it"},onResendOTPClick:{description:"Callback that will be triggered when Resend OTP button is clicked"},resendOTPInterval:{description:"Pass a value in seconds to prevent resending the OTP until the given time has been passed"},alternativeActionText:{description:"Text for the Alternative Action button. Pass empty string to hide it"},onAlternativeActionClick:{description:"Callback that will be triggered when Alternative Action button is clicked"},inputProps:{description:"Use this prop to pass any extra attributes that should be forwarded to the input field"}},parameters:{docs:{description:{component:_("https://www.figma.com/design/rNVXA509yoVaGFQctML3JS/Components?node-id=3115-8517&t=Ao0dkCncV1IN9noh-0")}}}},e=({value:i,...w})=>{const[y,u]=c.useState(i||"");return c.useEffect(()=>{u(i)},[i]),k.jsx(W,{...w,value:y,onChange:l=>{R("onChange")(l),u(l)}})},n=e.bind({}),r=e.bind({});r.args={title:"OTP"};const t=e.bind({});t.args={resendOTPText:""};const a=e.bind({});a.args={warning:"Make sure you enter correct OTP"};const s=e.bind({});s.args={error:"Wrong OTP entered"};const o=e.bind({});o.args={error:"Wrong OTP entered",alternativeActionText:"Try another verification method"};var g,m,d;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`({
  value: ValueFromArgs,
  ...args
}) => {
  const [value, setValue] = useState(ValueFromArgs || "");
  useEffect(() => {
    setValue(ValueFromArgs);
  }, [ValueFromArgs]);
  return <OTP {...args} value={value} onChange={e => {
    action('onChange')(e);
    setValue(e);
  }} />;
}`,...(d=(m=n.parameters)==null?void 0:m.docs)==null?void 0:d.source}}};var p,h,V;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`({
  value: ValueFromArgs,
  ...args
}) => {
  const [value, setValue] = useState(ValueFromArgs || "");
  useEffect(() => {
    setValue(ValueFromArgs);
  }, [ValueFromArgs]);
  return <OTP {...args} value={value} onChange={e => {
    action('onChange')(e);
    setValue(e);
  }} />;
}`,...(V=(h=r.parameters)==null?void 0:h.docs)==null?void 0:V.source}}};var T,v,A;t.parameters={...t.parameters,docs:{...(T=t.parameters)==null?void 0:T.docs,source:{originalSource:`({
  value: ValueFromArgs,
  ...args
}) => {
  const [value, setValue] = useState(ValueFromArgs || "");
  useEffect(() => {
    setValue(ValueFromArgs);
  }, [ValueFromArgs]);
  return <OTP {...args} value={value} onChange={e => {
    action('onChange')(e);
    setValue(e);
  }} />;
}`,...(A=(v=t.parameters)==null?void 0:v.docs)==null?void 0:A.source}}};var O,P,f;a.parameters={...a.parameters,docs:{...(O=a.parameters)==null?void 0:O.docs,source:{originalSource:`({
  value: ValueFromArgs,
  ...args
}) => {
  const [value, setValue] = useState(ValueFromArgs || "");
  useEffect(() => {
    setValue(ValueFromArgs);
  }, [ValueFromArgs]);
  return <OTP {...args} value={value} onChange={e => {
    action('onChange')(e);
    setValue(e);
  }} />;
}`,...(f=(P=a.parameters)==null?void 0:P.docs)==null?void 0:f.source}}};var C,F,b;s.parameters={...s.parameters,docs:{...(C=s.parameters)==null?void 0:C.docs,source:{originalSource:`({
  value: ValueFromArgs,
  ...args
}) => {
  const [value, setValue] = useState(ValueFromArgs || "");
  useEffect(() => {
    setValue(ValueFromArgs);
  }, [ValueFromArgs]);
  return <OTP {...args} value={value} onChange={e => {
    action('onChange')(e);
    setValue(e);
  }} />;
}`,...(b=(F=s.parameters)==null?void 0:F.docs)==null?void 0:b.source}}};var S,x,E;o.parameters={...o.parameters,docs:{...(S=o.parameters)==null?void 0:S.docs,source:{originalSource:`({
  value: ValueFromArgs,
  ...args
}) => {
  const [value, setValue] = useState(ValueFromArgs || "");
  useEffect(() => {
    setValue(ValueFromArgs);
  }, [ValueFromArgs]);
  return <OTP {...args} value={value} onChange={e => {
    action('onChange')(e);
    setValue(e);
  }} />;
}`,...(E=(x=o.parameters)==null?void 0:x.docs)==null?void 0:E.source}}};const G=["Default","CustomTitle","WithoutResendOTP","WithWarning","WithError","WithAlternateAction"];export{r as CustomTitle,n as Default,o as WithAlternateAction,s as WithError,a as WithWarning,t as WithoutResendOTP,G as __namedExportsOrder,B as default};
