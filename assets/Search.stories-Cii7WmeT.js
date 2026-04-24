import{j as g}from"./jsx-runtime-D_zvdyIk.js";import{r as c}from"./iframe-D-eDQpsI.js";import{S as R}from"./Search-WeIdb91X.js";import{g as V}from"./utils-Bj5k7orJ.js";import"./preload-helper-Dp1pzeXC.js";import"./utils-DeMylK9-.js";import"./search-Di9ToDqA.js";import"./dismiss-QZsymOt9.js";import"./classNames-BKbzXw1d.js";const F=({title:a,titleId:l,...u},p)=>c.createElement("svg",{width:24,height:24,viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",color:"var(--icon-neutral-strong)",tabIndex:0,focusable:!0,ref:p,"aria-labelledby":l,...u},a?c.createElement("title",{id:l},a):null,c.createElement("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M12 3.51C12.3944 3.51262 12.7718 3.67044 13.0507 3.94931C13.3295 4.22817 13.4874 4.60564 13.49 5V11C13.49 11.197 13.4512 11.392 13.3758 11.574C13.3004 11.756 13.1899 11.9214 13.0507 12.0607C12.9114 12.1999 12.746 12.3104 12.564 12.3858C12.382 12.4612 12.187 12.5 11.99 12.5C11.793 12.5 11.598 12.4612 11.416 12.3858C11.234 12.3104 11.0686 12.1999 10.9293 12.0607C10.79 11.9214 10.6796 11.756 10.6042 11.574C10.5288 11.392 10.49 11.197 10.49 11V5C10.4913 4.80302 10.5314 4.60822 10.608 4.42673C10.6846 4.24524 10.7962 4.08062 10.9364 3.94226C11.0766 3.8039 11.2427 3.69451 11.4252 3.62034C11.6077 3.54618 11.803 3.50868 12 3.51ZM12 2C11.2043 2 10.4413 2.31607 9.87867 2.87868C9.31606 3.44129 8.99999 4.20435 8.99999 5V11C8.99999 11.7956 9.31606 12.5587 9.87867 13.1213C10.4413 13.6839 11.2043 14 12 14C12.7956 14 13.5587 13.6839 14.1213 13.1213C14.6839 12.5587 15 11.7956 15 11V5C15 4.20435 14.6839 3.44129 14.1213 2.87868C13.5587 2.31607 12.7956 2 12 2ZM12.75 17.859C14.4648 17.6717 16.05 16.8579 17.2016 15.5736C18.3532 14.2893 18.9901 12.625 18.99 10.9C18.99 10.7011 18.911 10.5103 18.7703 10.3697C18.6297 10.229 18.4389 10.15 18.24 10.15C18.0411 10.15 17.8503 10.229 17.7097 10.3697C17.569 10.5103 17.49 10.7011 17.49 10.9C17.49 12.3587 16.9105 13.7576 15.8791 14.7891C14.8476 15.8205 13.4487 16.4 11.99 16.4C10.5313 16.4 9.13235 15.8205 8.1009 14.7891C7.06945 13.7576 6.48999 12.3587 6.48999 10.9C6.48999 10.7011 6.41097 10.5103 6.27032 10.3697C6.12967 10.229 5.9389 10.15 5.73999 10.15C5.54108 10.15 5.35031 10.229 5.20966 10.3697C5.06901 10.5103 4.98999 10.7011 4.98999 10.9C4.99018 12.6283 5.62971 14.2954 6.78544 15.5803C7.94118 16.8653 9.53142 17.6773 11.25 17.86V21.23C11.25 21.4289 11.329 21.6197 11.4697 21.7603C11.6103 21.901 11.8011 21.98 12 21.98C12.1989 21.98 12.3897 21.901 12.5303 21.7603C12.671 21.6197 12.75 21.4289 12.75 21.23V17.859Z",fill:"currentColor"})),P=c.forwardRef(F),{action:B}=__STORYBOOK_MODULE_ACTIONS__,G={title:"PODS Components/Search",component:R,argTypes:{placeholder:{description:"Placeholder for the Search"},loading:{description:"To show / hide the loader"},debounceInterval:{description:"Debounce interval for the onChange event"},onChange:{description:"Callback that will be triggered when search value changes"},onClear:{description:"Callback that will be triggered when clear icon is clicked"},inputProps:{description:"Use this prop to pass any extra attributes that should be forwarded to the input field"}},parameters:{docs:{description:{component:V("https://www.figma.com/design/sy4Mb4t2fmscgq8DTqcO7R/Components-v3.0?node-id=211-3443&m=dev")}}}},e=a=>{const[l,u]=c.useState(!1);return g.jsx("div",{style:{display:"flex",justifyContent:"center",paddingTop:"10px",width:"100%",background:a.stroke?"var(--background-neutral-inverse)":"lightgray",height:"100vh"},children:g.jsx(R,{...a,onChange:p=>{B("onChange")(p),setTimeout(()=>{u(!1)},1e3)}})})},t=e.bind({});t.args={};const r=e.bind({});r.args={TrailingIcon:g.jsx(P,{})};const o=e.bind({});o.args={TrailingIcon:g.jsx(P,{}),loading:!0,inputProps:{onBlur:()=>{console.log("blurred")},onFocus:()=>{console.log("focussed")},autoFocus:!1}};const s=e.bind({});s.args={stroke:!0};const n=e.bind({});n.args={dismissIcon:!1};const i=e.bind({});i.args={showInputModeSwitch:!0};const d=e.bind({});d.args={defaultInputMode:"numeric"};var h,C,m;t.parameters={...t.parameters,docs:{...(h=t.parameters)==null?void 0:h.docs,source:{originalSource:`args => {
  const [loading, setLoading] = useState(false);
  return <div style={{
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px",
    width: "100%",
    background: args.stroke ? "var(--background-neutral-inverse)" : "lightgray",
    height: "100vh"
  }}>
      <Search {...args} onChange={val => {
      action('onChange')(val);
      setTimeout(() => {
        setLoading(false);
      }, 1000);
    }} />
    </div>;
}`,...(m=(C=t.parameters)==null?void 0:C.docs)==null?void 0:m.source}}};var v,f,b;r.parameters={...r.parameters,docs:{...(v=r.parameters)==null?void 0:v.docs,source:{originalSource:`args => {
  const [loading, setLoading] = useState(false);
  return <div style={{
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px",
    width: "100%",
    background: args.stroke ? "var(--background-neutral-inverse)" : "lightgray",
    height: "100vh"
  }}>
      <Search {...args} onChange={val => {
      action('onChange')(val);
      setTimeout(() => {
        setLoading(false);
      }, 1000);
    }} />
    </div>;
}`,...(b=(f=r.parameters)==null?void 0:f.docs)==null?void 0:b.source}}};var y,S,k;o.parameters={...o.parameters,docs:{...(y=o.parameters)==null?void 0:y.docs,source:{originalSource:`args => {
  const [loading, setLoading] = useState(false);
  return <div style={{
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px",
    width: "100%",
    background: args.stroke ? "var(--background-neutral-inverse)" : "lightgray",
    height: "100vh"
  }}>
      <Search {...args} onChange={val => {
      action('onChange')(val);
      setTimeout(() => {
        setLoading(false);
      }, 1000);
    }} />
    </div>;
}`,...(k=(S=o.parameters)==null?void 0:S.docs)==null?void 0:k.source}}};var w,x,T;s.parameters={...s.parameters,docs:{...(w=s.parameters)==null?void 0:w.docs,source:{originalSource:`args => {
  const [loading, setLoading] = useState(false);
  return <div style={{
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px",
    width: "100%",
    background: args.stroke ? "var(--background-neutral-inverse)" : "lightgray",
    height: "100vh"
  }}>
      <Search {...args} onChange={val => {
      action('onChange')(val);
      setTimeout(() => {
        setLoading(false);
      }, 1000);
    }} />
    </div>;
}`,...(T=(x=s.parameters)==null?void 0:x.docs)==null?void 0:T.source}}};var L,I,j;n.parameters={...n.parameters,docs:{...(L=n.parameters)==null?void 0:L.docs,source:{originalSource:`args => {
  const [loading, setLoading] = useState(false);
  return <div style={{
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px",
    width: "100%",
    background: args.stroke ? "var(--background-neutral-inverse)" : "lightgray",
    height: "100vh"
  }}>
      <Search {...args} onChange={val => {
      action('onChange')(val);
      setTimeout(() => {
        setLoading(false);
      }, 1000);
    }} />
    </div>;
}`,...(j=(I=n.parameters)==null?void 0:I.docs)==null?void 0:j.source}}};var M,W,_;i.parameters={...i.parameters,docs:{...(M=i.parameters)==null?void 0:M.docs,source:{originalSource:`args => {
  const [loading, setLoading] = useState(false);
  return <div style={{
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px",
    width: "100%",
    background: args.stroke ? "var(--background-neutral-inverse)" : "lightgray",
    height: "100vh"
  }}>
      <Search {...args} onChange={val => {
      action('onChange')(val);
      setTimeout(() => {
        setLoading(false);
      }, 1000);
    }} />
    </div>;
}`,...(_=(W=i.parameters)==null?void 0:W.docs)==null?void 0:_.source}}};var D,O,E;d.parameters={...d.parameters,docs:{...(D=d.parameters)==null?void 0:D.docs,source:{originalSource:`args => {
  const [loading, setLoading] = useState(false);
  return <div style={{
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px",
    width: "100%",
    background: args.stroke ? "var(--background-neutral-inverse)" : "lightgray",
    height: "100vh"
  }}>
      <Search {...args} onChange={val => {
      action('onChange')(val);
      setTimeout(() => {
        setLoading(false);
      }, 1000);
    }} />
    </div>;
}`,...(E=(O=d.parameters)==null?void 0:O.docs)==null?void 0:E.source}}};const J=["Default","WithTrailingIcon","WithCustomInputProps","WithStroke","WithoutDismissIcon","WithInputModeSwitch","NumericInputMode"];export{t as Default,d as NumericInputMode,o as WithCustomInputProps,i as WithInputModeSwitch,s as WithStroke,r as WithTrailingIcon,n as WithoutDismissIcon,J as __namedExportsOrder,G as default};
