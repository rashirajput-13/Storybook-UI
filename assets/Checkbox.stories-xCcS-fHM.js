import{j as m}from"./jsx-runtime-D_zvdyIk.js";import{r as g}from"./iframe-D-eDQpsI.js";import{C as q}from"./Checkbox-BMhjy-Cc.js";import{g as z}from"./utils-Bj5k7orJ.js";import"./preload-helper-Dp1pzeXC.js";import"./utils-DeMylK9-.js";import"./checkbox_off-a0lzyD-T.js";import"./checkbox_indeterminate-CbQgUMZC.js";import"./classNames-BKbzXw1d.js";const{action:B}=__STORYBOOK_MODULE_ACTIONS__,ce={title:"PODS Components/Checkbox",component:q,argTypes:{checked:{description:`Checkbox is a controlled component. 
      Use this prop to control the status of the checkbox. These are the possible values
      and should be passed as strings`},id:{description:"Unique ID for the current Checkbox"},disabled:{description:"Pass true to disable the Checkbox component"},label:{description:"Label of the Checkbox"},onChange:{description:"Callback that will be triggered when Checkbox status is changed"}},parameters:{docs:{description:{component:z("https://www.figma.com/design/rNVXA509yoVaGFQctML3JS/Components?node-id=1687-43182&t=tjhgu7OJhz2U2Iwl-0")}}}},e=k=>{const[v,i]=g.useState(k.checked);return g.useEffect(()=>{i(k.checked)},[k.checked]),m.jsx(g.Fragment,{children:m.jsx(q,{...k,checked:v,onChange:u=>{B("onChange")(u),i(u)}})})},c=e.bind({});c.args={label:"Label",checked:"true"};const s=e.bind({});s.args={label:"Label",checked:"true",disabled:!0};const t=e.bind({});t.args={label:"Label",checked:"false"};const a=e.bind({});a.args={label:"Label",checked:"false",disabled:!0};const n=e.bind({});n.args={label:"Label",checked:"indeterminate"};const r=e.bind({});r.args={label:"Label",checked:"indeterminate",disabled:!0};const h=e.bind({});h.args={checked:"true"};const o=e.bind({});o.args={checked:"true",label:"Label",emphasis:"low"};const d=e.bind({});d.args={checked:"true",label:"Label",emphasis:"high",layout:"inline"};var C,p,l;c.parameters={...c.parameters,docs:{...(C=c.parameters)==null?void 0:C.docs,source:{originalSource:`args => {
  const [checked, setChecked] = useState(args.checked);
  useEffect(() => {
    setChecked(args.checked);
  }, [args.checked]);
  return <Fragment>
      <Checkbox {...args} checked={checked} onChange={checkStatus => {
      action('onChange')(checkStatus);
      setChecked(checkStatus);
    }} />
    </Fragment>;
}`,...(l=(p=c.parameters)==null?void 0:p.docs)==null?void 0:l.source}}};var b,S,f;s.parameters={...s.parameters,docs:{...(b=s.parameters)==null?void 0:b.docs,source:{originalSource:`args => {
  const [checked, setChecked] = useState(args.checked);
  useEffect(() => {
    setChecked(args.checked);
  }, [args.checked]);
  return <Fragment>
      <Checkbox {...args} checked={checked} onChange={checkStatus => {
      action('onChange')(checkStatus);
      setChecked(checkStatus);
    }} />
    </Fragment>;
}`,...(f=(S=s.parameters)==null?void 0:S.docs)==null?void 0:f.source}}};var x,F,L;t.parameters={...t.parameters,docs:{...(x=t.parameters)==null?void 0:x.docs,source:{originalSource:`args => {
  const [checked, setChecked] = useState(args.checked);
  useEffect(() => {
    setChecked(args.checked);
  }, [args.checked]);
  return <Fragment>
      <Checkbox {...args} checked={checked} onChange={checkStatus => {
      action('onChange')(checkStatus);
      setChecked(checkStatus);
    }} />
    </Fragment>;
}`,...(L=(F=t.parameters)==null?void 0:F.docs)==null?void 0:L.source}}};var E,w,D;a.parameters={...a.parameters,docs:{...(E=a.parameters)==null?void 0:E.docs,source:{originalSource:`args => {
  const [checked, setChecked] = useState(args.checked);
  useEffect(() => {
    setChecked(args.checked);
  }, [args.checked]);
  return <Fragment>
      <Checkbox {...args} checked={checked} onChange={checkStatus => {
      action('onChange')(checkStatus);
      setChecked(checkStatus);
    }} />
    </Fragment>;
}`,...(D=(w=a.parameters)==null?void 0:w.docs)==null?void 0:D.source}}};var I,_,O;n.parameters={...n.parameters,docs:{...(I=n.parameters)==null?void 0:I.docs,source:{originalSource:`args => {
  const [checked, setChecked] = useState(args.checked);
  useEffect(() => {
    setChecked(args.checked);
  }, [args.checked]);
  return <Fragment>
      <Checkbox {...args} checked={checked} onChange={checkStatus => {
      action('onChange')(checkStatus);
      setChecked(checkStatus);
    }} />
    </Fragment>;
}`,...(O=(_=n.parameters)==null?void 0:_.docs)==null?void 0:O.source}}};var U,T,j;r.parameters={...r.parameters,docs:{...(U=r.parameters)==null?void 0:U.docs,source:{originalSource:`args => {
  const [checked, setChecked] = useState(args.checked);
  useEffect(() => {
    setChecked(args.checked);
  }, [args.checked]);
  return <Fragment>
      <Checkbox {...args} checked={checked} onChange={checkStatus => {
      action('onChange')(checkStatus);
      setChecked(checkStatus);
    }} />
    </Fragment>;
}`,...(j=(T=r.parameters)==null?void 0:T.docs)==null?void 0:j.source}}};var y,M,A;h.parameters={...h.parameters,docs:{...(y=h.parameters)==null?void 0:y.docs,source:{originalSource:`args => {
  const [checked, setChecked] = useState(args.checked);
  useEffect(() => {
    setChecked(args.checked);
  }, [args.checked]);
  return <Fragment>
      <Checkbox {...args} checked={checked} onChange={checkStatus => {
      action('onChange')(checkStatus);
      setChecked(checkStatus);
    }} />
    </Fragment>;
}`,...(A=(M=h.parameters)==null?void 0:M.docs)==null?void 0:A.source}}};var J,N,P;o.parameters={...o.parameters,docs:{...(J=o.parameters)==null?void 0:J.docs,source:{originalSource:`args => {
  const [checked, setChecked] = useState(args.checked);
  useEffect(() => {
    setChecked(args.checked);
  }, [args.checked]);
  return <Fragment>
      <Checkbox {...args} checked={checked} onChange={checkStatus => {
      action('onChange')(checkStatus);
      setChecked(checkStatus);
    }} />
    </Fragment>;
}`,...(P=(N=o.parameters)==null?void 0:N.docs)==null?void 0:P.source}}};var R,V,W;d.parameters={...d.parameters,docs:{...(R=d.parameters)==null?void 0:R.docs,source:{originalSource:`args => {
  const [checked, setChecked] = useState(args.checked);
  useEffect(() => {
    setChecked(args.checked);
  }, [args.checked]);
  return <Fragment>
      <Checkbox {...args} checked={checked} onChange={checkStatus => {
      action('onChange')(checkStatus);
      setChecked(checkStatus);
    }} />
    </Fragment>;
}`,...(W=(V=d.parameters)==null?void 0:V.docs)==null?void 0:W.source}}};const se=["Checked","CheckedDisabled","UnChecked","UnCheckedDisabled","Indeterminate","IndeterminateDisabled","WithoutLabel","LowEmphasis","Inline"];export{c as Checked,s as CheckedDisabled,n as Indeterminate,r as IndeterminateDisabled,d as Inline,o as LowEmphasis,t as UnChecked,a as UnCheckedDisabled,h as WithoutLabel,se as __namedExportsOrder,ce as default};
