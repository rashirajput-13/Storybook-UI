import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{r as i,R as $e}from"./iframe-D-eDQpsI.js";import{L as Ke}from"./Loader-BB4jwPuL.js";import{t as A}from"./utils-DeMylK9-.js";import{c as k}from"./classNames-BKbzXw1d.js";import{g as q}from"./utils-Bj5k7orJ.js";import"./preload-helper-Dp1pzeXC.js";const Qe=({title:t,titleId:o,...r},l)=>i.createElement("svg",{width:24,height:24,viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",color:"var(--icon-neutral-strong)",tabIndex:0,focusable:!0,ref:l,"aria-labelledby":o,...r},t?i.createElement("title",{id:o},t):null,i.createElement("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M6.80005 3.44995C6.11505 3.44995 5.55005 4.01395 5.55005 4.69995V19.2C5.55005 19.886 6.11505 20.45 6.80005 20.45H16.3C16.987 20.45 17.55 19.886 17.55 19.2V4.69995C17.55 4.01395 16.987 3.44995 16.3 3.44995H6.80005ZM4.05005 4.69995C4.05163 3.97109 4.34187 3.27254 4.85726 2.75716C5.37264 2.24178 6.07119 1.95154 6.80005 1.94995H16.3C17.0289 1.95154 17.7275 2.24178 18.2428 2.75716C18.7582 3.27254 19.0485 3.97109 19.05 4.69995V5.99995H20.8C21.3 5.99995 21.8 6.39995 21.8 6.99995C21.8 7.49995 21.4 7.99995 20.8 7.99995H19.05V9.39995H21.8C22.3 9.39995 22.8 9.69995 22.8 10.3C22.8 10.9 22.3 11.3 21.8 11.3H19.05V12.7H19.9C20.4 12.7 20.9 13.1 20.9 13.7C20.9 14.2 20.5 14.7 19.9 14.7H19.05V16H20.8C21.4 16 21.8 16.5 21.8 17C21.8 17.6 21.3 18 20.8 17.9H19.05V19.2C19.0485 19.9288 18.7582 20.6274 18.2428 21.1427C17.7275 21.6581 17.0289 21.9484 16.3 21.95H6.80005C6.07119 21.9484 5.37264 21.6581 4.85726 21.1427C4.34187 20.6274 4.05163 19.9288 4.05005 19.2V4.69995ZM10 9.79995C10 8.99995 10.7 8.29995 11.5 8.29995C12.3 8.29995 13 8.99995 13 9.79995C13 10.6 12.3 11.3 11.5 11.3C10.7 11.3 10 10.6 10 9.79995ZM8.50005 15C8.20005 15 8.00005 14.8 8.00005 14.5C8.00005 13.1 9.10005 12 10.5 12H12.5C13.9 12 15 13.1 15 14.5C15 14.8 14.8 15 14.5 15H8.50005Z",fill:"currentColor"})),Xe=i.forwardRef(Qe),Ye=/^[6-9]\d{9}$/;function B(t){return t.replace(/\D/g,"").slice(0,10)}function Je(t){return Ye.test(t)}const Me="Enter your mobile number",R="Enter a valid 10-digit Indian mobile number",Ne=100;function D(t){return t.replace(/[^a-zA-Z0-9 ]/g,"").replace(/ {2,}/g," ").slice(0,Ne)}const et="_modeToggle_9io9h_5",tt="_input_9io9h_5",at="_prefix_9io9h_5",nt="_infoSection_9io9h_16",ot="_contacts_9io9h_16",rt="_contactsLabel_9io9h_16",st="_row_9io9h_24",lt="_root_9io9h_36",it="_pill_9io9h_59",ut="_error_9io9h_78",ct="_disabled_9io9h_84",dt="_loading_9io9h_87",mt="_divider_9io9h_120",pt="_loaderWrap_9io9h_151",ht="_contactsIcon_9io9h_180",gt="_errorText_9io9h_202",a={modeToggle:et,input:tt,prefix:at,infoSection:nt,contacts:ot,contactsLabel:rt,row:st,root:lt,pill:it,error:ut,disabled:ct,loading:dt,divider:mt,loaderWrap:pt,contactsIcon:ht,errorText:gt},xe=({value:t,onChange:o,countryCode:r="+91",placeholderMobile:l="Enter Mobile Number",placeholderName:E="Enter Name",placeholder:I,disabled:w=!1,loading:y=!1,error:u="",assistiveText:L="",showAssistiveWhenNoError:we=!0,customClass:ye="",inputProps:Ve={},inputAriaLabel:Ee="Mobile number",inputAriaLabelName:Te="Name",showContacts:Ae=!1,contactsLabel:Re="Contacts",onContactsClick:Oe,showInputModeSwitch:T=!1,defaultInputMode:Le="numeric",onInputModeChange:je})=>{const[d,ke]=i.useState(Le),qe=I??l,Be=()=>{const c=d==="numeric"?"text":"numeric",p=c==="numeric"?B(t):D(t);ke(c),p!==t&&o(p),A(je,c)},{onChange:De,maxLength:He,inputMode:Fe,...Pe}=Ve,j=T?d:"numeric",m=T&&j==="text",We=m?E:qe,ze=m?Te:Ee,Ge=m?"name":"tel-national",Ue=He??(m?Ne:10);return e.jsxs("div",{"data-testid":"enter-mobile-number",className:k(a.root,ye),children:[e.jsxs("div",{className:a.row,children:[e.jsxs("div",{className:k(a.pill,{[a.error]:!!u,[a.disabled]:w&&!y,[a.loading]:y}),children:[e.jsx("span",{className:a.prefix,"aria-hidden":"true",children:r}),y?e.jsx("div",{className:a.loaderWrap,children:e.jsx(Ke,{type:"theme",size:"small"})}):e.jsxs(e.Fragment,{children:[e.jsx("input",{"data-testid":"enter-mobile-number-input",className:a.input,type:"text",inputMode:Fe??j,autoComplete:Ge,maxLength:Ue,placeholder:We,disabled:w,value:t,"aria-label":ze,"aria-invalid":!!u,onChange:c=>{const p=c.target.value,Ze=m?D(p):B(p);A(De,c),o(Ze)},...Pe}),T&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:a.divider,"aria-hidden":"true"}),e.jsx("button",{type:"button","data-testid":"enter-mobile-number-mode-toggle",className:a.modeToggle,disabled:w,"aria-label":d==="numeric"?"Using number keyboard. Switch to letters":"Using letter keyboard. Switch to numbers","aria-pressed":d==="numeric",onClick:Be,children:d==="numeric"?"123":"ABC"})]})]})]}),Ae&&e.jsxs("button",{type:"button","data-testid":"enter-mobile-number-contacts",className:a.contacts,disabled:w||y,onClick:()=>A(Oe),children:[e.jsx("span",{className:a.contactsIcon,children:e.jsx(Xe,{})}),e.jsx("span",{className:a.contactsLabel,children:Re})]})]}),(u||L&&we&&!u)&&e.jsx("section",{className:a.infoSection,role:"note",children:u?e.jsx("span",{"data-testid":"enter-mobile-number-error",className:a.errorText,children:u}):e.jsx("span",{"data-testid":"enter-mobile-number-assistive",children:L})})]})},O=$e.memo(xe);xe.__docgenInfo={description:"",methods:[],displayName:"EnterMobileNumber",props:{value:{required:!0,tsType:{name:"string"},description:"With `showInputModeSwitch`: mobile mode = 10-digit national number only;\nABC mode = alphanumeric + spaces (see `sanitizeAlphanumericName`).\nWithout switch: digits only (mobile)."},onChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:""},countryCode:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'"+91"',computed:!1}},placeholderMobile:{required:!1,tsType:{name:"string"},description:"Placeholder when the pill is in numeric (123) mode.",defaultValue:{value:'"Enter Mobile Number"',computed:!1}},placeholderName:{required:!1,tsType:{name:"string"},description:"Placeholder when the pill is in ABC / text mode.",defaultValue:{value:'"Enter Name"',computed:!1}},placeholder:{required:!1,tsType:{name:"string"},description:"@deprecated Prefer `placeholderMobile`. If set, overrides default mobile placeholder."},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},loading:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},error:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'""',computed:!1}},assistiveText:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'""',computed:!1}},showAssistiveWhenNoError:{required:!1,tsType:{name:"boolean"},description:"Shown when `error` is empty.",defaultValue:{value:"true",computed:!1}},customClass:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'""',computed:!1}},inputProps:{required:!1,tsType:{name:"InputHTMLAttributes",elements:[{name:"HTMLInputElement"}],raw:"InputHTMLAttributes<HTMLInputElement>"},description:"",defaultValue:{value:"{}",computed:!1}},inputAriaLabel:{required:!1,tsType:{name:"string"},description:"Accessible name in numeric (123) mode (+91 is visual only).",defaultValue:{value:'"Mobile number"',computed:!1}},inputAriaLabelName:{required:!1,tsType:{name:"string"},description:"Accessible name in ABC / text mode.",defaultValue:{value:'"Name"',computed:!1}},showContacts:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},contactsLabel:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'"Contacts"',computed:!1}},onContactsClick:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},showInputModeSwitch:{required:!1,tsType:{name:"boolean"},description:"Figma variant 2: ABC / 123 switch inside the pill (numeric keyboard hint).",defaultValue:{value:"false",computed:!1}},defaultInputMode:{required:!1,tsType:{name:"union",raw:'"text" | "numeric"',elements:[{name:"literal",value:'"text"'},{name:"literal",value:'"numeric"'}]},description:"",defaultValue:{value:'"numeric"',computed:!1}},onInputModeChange:{required:!1,tsType:{name:"signature",type:"function",raw:'(mode: "text" | "numeric") => void',signature:{arguments:[{type:{name:"union",raw:'"text" | "numeric"',elements:[{name:"literal",value:'"text"'},{name:"literal",value:'"numeric"'}]},name:"mode"}],return:{name:"void"}}},description:""}}};const vt="_contentArea_1ggb5_18",bt={contentArea:vt},{action:s}=__STORYBOOK_MODULE_ACTIONS__,Ct="https://www.figma.com/design/e58GKvGTgkVs6jputDoINS/Design-Standardisation-for-Gen-AI?node-id=252-6587",ft="https://www.figma.com/design/e58GKvGTgkVs6jputDoINS/Design-Standardisation-for-Gen-AI?node-id=252-6609",_t="\n**Tokens:** Uses existing spacing, radius (`radius-max`), typography (`body-medium` / `body-bold`), and semantic colors only. **Focus:** `outline` uses `--border-primary-strong` (no separate focus-ring token in the dictionary — flag if product wants a dedicated token).\n\n**Modes (when `showInputModeSwitch`):** **123** → digits only, placeholder **Enter Mobile Number**, `tel-national`, max **10**. **ABC** → letters, digits, spaces (`sanitizeAlphanumericName`), placeholder **Enter Name**, `name` autocomplete, max **100**. Toggling re-sanitizes `value` and calls `onChange` if it changes.\n\n**Numeric-only (no switch):** Same as 123 mode; Indian validation helpers apply to the string as **10 digits** (first digit 6–9).\n\n**Story layout:** The field is **not** shown inside **Card** — it sits as a block in the **content gutter** (horizontal inset), full width of that column, not edge-to-edge on the canvas.\n",Et={title:"PODS Components - New/EnterMobileNumber",component:O,parameters:{docs:{description:{component:`${q(Ct,"Figma (SOT)")}${q(ft,"Figma (variant 2)")}${_t}`}}}},Ie=({children:t})=>e.jsx("div",{className:bt.contentArea,children:t}),n=t=>{const[o,r]=i.useState(t.value??"");return e.jsx(Ie,{children:e.jsx(O,{...t,value:o,onChange:l=>{s("onChange")(l),r(l)}})})},h=n.bind({});h.args={value:"",showContacts:!1,showInputModeSwitch:!1};const g=n.bind({});g.args={value:"",showContacts:!0,onContactsClick:s("onContactsClick")};const v=n.bind({});v.args={value:"9876543210",showContacts:!1};const b=n.bind({});b.args={value:"",showContacts:!0,showInputModeSwitch:!0,defaultInputMode:"numeric",onContactsClick:s("onContactsClick"),onInputModeChange:s("onInputModeChange")};const C=n.bind({});C.args={value:"",showContacts:!0,showInputModeSwitch:!0,defaultInputMode:"text",onContactsClick:s("onContactsClick"),onInputModeChange:s("onInputModeChange")};const f=n.bind({});f.args={value:"Priya Sharma",showContacts:!0,showInputModeSwitch:!0,defaultInputMode:"text",onContactsClick:s("onContactsClick")};const _=n.bind({});_.args={value:"9876543210",disabled:!0,showContacts:!0};const S=n.bind({});S.args={value:"",loading:!0,showContacts:!0};const M=n.bind({});M.args={value:"",error:Me};const N=n.bind({});N.args={value:"5876543210",error:R};const x=n.bind({});x.args={value:"",assistiveText:"We will send an OTP to this number",error:""};const St=()=>{const[t,o]=i.useState(""),[r,l]=i.useState(!1),E=r&&t.length===0?Me:r&&t.length===10&&!Je(t)||r&&t.length>0&&t.length<10?R:"";return e.jsxs(Ie,{children:[e.jsx(O,{value:t,onChange:I=>{s("onChange")(I),o(I)},error:E,showContacts:!0,inputProps:{onBlur:()=>l(!0)},onContactsClick:s("onContactsClick")}),e.jsx("p",{style:{marginTop:12,fontSize:12,color:"var(--text-neutral-moderate)"},children:"Blur the field to run validation (story demo)."})]})},V=St.bind({});var H,F,P;h.parameters={...h.parameters,docs:{...(H=h.parameters)==null?void 0:H.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value ?? "");
  return <Shell>
      <EnterMobileNumber {...args} value={value} onChange={v => {
      action("onChange")(v);
      setValue(v);
    }} />
    </Shell>;
}`,...(P=(F=h.parameters)==null?void 0:F.docs)==null?void 0:P.source}}};var W,z,G;g.parameters={...g.parameters,docs:{...(W=g.parameters)==null?void 0:W.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value ?? "");
  return <Shell>
      <EnterMobileNumber {...args} value={value} onChange={v => {
      action("onChange")(v);
      setValue(v);
    }} />
    </Shell>;
}`,...(G=(z=g.parameters)==null?void 0:z.docs)==null?void 0:G.source}}};var U,Z,$;v.parameters={...v.parameters,docs:{...(U=v.parameters)==null?void 0:U.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value ?? "");
  return <Shell>
      <EnterMobileNumber {...args} value={value} onChange={v => {
      action("onChange")(v);
      setValue(v);
    }} />
    </Shell>;
}`,...($=(Z=v.parameters)==null?void 0:Z.docs)==null?void 0:$.source}}};var K,Q,X;b.parameters={...b.parameters,docs:{...(K=b.parameters)==null?void 0:K.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value ?? "");
  return <Shell>
      <EnterMobileNumber {...args} value={value} onChange={v => {
      action("onChange")(v);
      setValue(v);
    }} />
    </Shell>;
}`,...(X=(Q=b.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};var Y,J,ee;C.parameters={...C.parameters,docs:{...(Y=C.parameters)==null?void 0:Y.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value ?? "");
  return <Shell>
      <EnterMobileNumber {...args} value={value} onChange={v => {
      action("onChange")(v);
      setValue(v);
    }} />
    </Shell>;
}`,...(ee=(J=C.parameters)==null?void 0:J.docs)==null?void 0:ee.source}}};var te,ae,ne;f.parameters={...f.parameters,docs:{...(te=f.parameters)==null?void 0:te.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value ?? "");
  return <Shell>
      <EnterMobileNumber {...args} value={value} onChange={v => {
      action("onChange")(v);
      setValue(v);
    }} />
    </Shell>;
}`,...(ne=(ae=f.parameters)==null?void 0:ae.docs)==null?void 0:ne.source}}};var oe,re,se;_.parameters={..._.parameters,docs:{...(oe=_.parameters)==null?void 0:oe.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value ?? "");
  return <Shell>
      <EnterMobileNumber {...args} value={value} onChange={v => {
      action("onChange")(v);
      setValue(v);
    }} />
    </Shell>;
}`,...(se=(re=_.parameters)==null?void 0:re.docs)==null?void 0:se.source}}};var le,ie,ue;S.parameters={...S.parameters,docs:{...(le=S.parameters)==null?void 0:le.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value ?? "");
  return <Shell>
      <EnterMobileNumber {...args} value={value} onChange={v => {
      action("onChange")(v);
      setValue(v);
    }} />
    </Shell>;
}`,...(ue=(ie=S.parameters)==null?void 0:ie.docs)==null?void 0:ue.source}}};var ce,de,me;M.parameters={...M.parameters,docs:{...(ce=M.parameters)==null?void 0:ce.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value ?? "");
  return <Shell>
      <EnterMobileNumber {...args} value={value} onChange={v => {
      action("onChange")(v);
      setValue(v);
    }} />
    </Shell>;
}`,...(me=(de=M.parameters)==null?void 0:de.docs)==null?void 0:me.source}}};var pe,he,ge;N.parameters={...N.parameters,docs:{...(pe=N.parameters)==null?void 0:pe.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value ?? "");
  return <Shell>
      <EnterMobileNumber {...args} value={value} onChange={v => {
      action("onChange")(v);
      setValue(v);
    }} />
    </Shell>;
}`,...(ge=(he=N.parameters)==null?void 0:he.docs)==null?void 0:ge.source}}};var ve,be,Ce;x.parameters={...x.parameters,docs:{...(ve=x.parameters)==null?void 0:ve.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value ?? "");
  return <Shell>
      <EnterMobileNumber {...args} value={value} onChange={v => {
      action("onChange")(v);
      setValue(v);
    }} />
    </Shell>;
}`,...(Ce=(be=x.parameters)==null?void 0:be.docs)==null?void 0:Ce.source}}};var fe,_e,Se;V.parameters={...V.parameters,docs:{...(fe=V.parameters)==null?void 0:fe.docs,source:{originalSource:`() => {
  const [value, setValue] = useState("");
  const [touched, setTouched] = useState(false);
  const error = touched && value.length === 0 ? INDIAN_MOBILE_REQUIRED_ERROR : touched && value.length === 10 && !isValidIndianMobile(value) ? INDIAN_MOBILE_FORMAT_ERROR : touched && value.length > 0 && value.length < 10 ? INDIAN_MOBILE_FORMAT_ERROR : "";
  return <Shell>
      <EnterMobileNumber value={value} onChange={v => {
      action("onChange")(v);
      setValue(v);
    }} error={error} showContacts inputProps={{
      onBlur: () => setTouched(true)
    }} onContactsClick={action("onContactsClick")} />
      <p style={{
      marginTop: 12,
      fontSize: 12,
      color: "var(--text-neutral-moderate)"
    }}>
        Blur the field to run validation (story demo).
      </p>
    </Shell>;
}`,...(Se=(_e=V.parameters)==null?void 0:_e.docs)==null?void 0:Se.source}}};const Tt=["Default","WithContacts","FilledValid","WithInputModeSwitch","NameModeDefault","NameModeFilled","Disabled","Loading","ErrorRequired","ErrorInvalidFormat","AssistiveOnly","ValidateOnBlur"];export{x as AssistiveOnly,h as Default,_ as Disabled,N as ErrorInvalidFormat,M as ErrorRequired,v as FilledValid,S as Loading,C as NameModeDefault,f as NameModeFilled,V as ValidateOnBlur,g as WithContacts,b as WithInputModeSwitch,Tt as __namedExportsOrder,Et as default};
