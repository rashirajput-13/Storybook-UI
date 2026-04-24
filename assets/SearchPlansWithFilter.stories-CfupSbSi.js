import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{R as ge,r as X}from"./iframe-D-eDQpsI.js";import{F as ve}from"./search-Di9ToDqA.js";import{F as fe}from"./dismiss-QZsymOt9.js";import{F as Se}from"./filter-CJS63RxE.js";import{L as Ce}from"./Loader-BB4jwPuL.js";import{t as F}from"./utils-DeMylK9-.js";import{c as x}from"./classNames-BKbzXw1d.js";import{g as _e}from"./utils-Bj5k7orJ.js";import"./preload-helper-Dp1pzeXC.js";const Fe="_input_oudmp_5",be="_infoSection_oudmp_13",ye="_filter_oudmp_13",xe="_filterLabel_oudmp_13",Te="_row_oudmp_21",Ve="_root_oudmp_33",we="_pill_oudmp_56",ke="_error_oudmp_75",Ne="_disabled_oudmp_81",We="_loading_oudmp_84",je="_searchIcon_oudmp_88",Ae="_clearButton_oudmp_129",Le="_loaderWrap_oudmp_160",qe="_filterIcon_oudmp_197",Ie="_errorText_oudmp_219",a={input:Fe,infoSection:be,filter:ye,filterLabel:xe,row:Te,root:Ve,pill:we,error:ke,disabled:Ne,loading:We,searchIcon:je,clearButton:Ae,loaderWrap:Le,filterIcon:qe,errorText:Ie},Z=({value:s,onChange:v,placeholder:f="Search plans",searchAriaLabel:S,disabled:C=!1,loading:_=!1,error:n="",assistiveText:b="",showAssistiveWhenNoError:ae=!0,customClass:re="",inputProps:te={},LeadingIcon:se,showClearButton:ne=!0,onClear:le,showFilter:oe=!0,filterLabel:ie="Filter",onFilterClick:ce,filterActive:ue=!1})=>{const y=X.useRef(null),de=S??f,{onChange:pe,...me}=te,he=()=>{v(""),F(le),requestAnimationFrame(()=>{var l;(l=y.current)==null||l.focus()})};return e.jsxs("div",{"data-testid":"search-plans-with-filter",className:x(a.root,re),role:"search",children:[e.jsxs("div",{className:a.row,children:[e.jsxs("div",{className:x(a.pill,{[a.error]:!!n,[a.disabled]:C&&!_,[a.loading]:_}),children:[e.jsx("span",{className:a.searchIcon,"aria-hidden":!0,children:se||e.jsx(ve,{})}),_?e.jsx("div",{className:a.loaderWrap,children:e.jsx(Ce,{type:"theme",size:"small"})}):e.jsxs(e.Fragment,{children:[e.jsx("input",{ref:y,"data-testid":"search-plans-input",className:a.input,type:"search",enterKeyHint:"search",autoComplete:"off",placeholder:f,disabled:C,value:s,"aria-label":de,"aria-invalid":!!n,onChange:l=>{F(pe,l),v(l.target.value)},...me}),ne&&!!s&&e.jsx("button",{type:"button","data-testid":"search-plans-clear",className:a.clearButton,disabled:C,"aria-label":"Clear search",onClick:he,children:e.jsx(fe,{})})]})]}),oe&&e.jsxs("button",{type:"button","data-testid":"search-plans-filter",className:a.filter,disabled:C||_,"aria-pressed":ue,onClick:()=>F(ce),children:[e.jsx("span",{className:a.filterIcon,children:e.jsx(Se,{})}),e.jsx("span",{className:a.filterLabel,children:ie})]})]}),(n||b&&ae&&!n)&&e.jsx("section",{className:a.infoSection,role:"note",children:n?e.jsx("span",{"data-testid":"search-plans-error",className:a.errorText,children:n}):e.jsx("span",{"data-testid":"search-plans-assistive",children:b})})]})},ee=ge.memo(Z);Z.__docgenInfo={description:"",methods:[],displayName:"SearchPlansWithFilter",props:{value:{required:!0,tsType:{name:"string"},description:""},onChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:""},placeholder:{required:!1,tsType:{name:"string"},description:"Shown as placeholder and default accessible name for the field.",defaultValue:{value:'"Search plans"',computed:!1}},searchAriaLabel:{required:!1,tsType:{name:"string"},description:"Overrides accessible name only (placeholder still used for visible hint)."},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},loading:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},error:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'""',computed:!1}},assistiveText:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'""',computed:!1}},showAssistiveWhenNoError:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"true",computed:!1}},customClass:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'""',computed:!1}},inputProps:{required:!1,tsType:{name:"InputHTMLAttributes",elements:[{name:"HTMLInputElement"}],raw:"InputHTMLAttributes<HTMLInputElement>"},description:"",defaultValue:{value:"{}",computed:!1}},LeadingIcon:{required:!1,tsType:{name:"ReactElement"},description:"Leading icon inside the pill; defaults to system search icon."},showClearButton:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"true",computed:!1}},onClear:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},showFilter:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"true",computed:!1}},filterLabel:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'"Filter"',computed:!1}},onFilterClick:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},filterActive:{required:!1,tsType:{name:"boolean"},description:"When filters are applied in the parent (e.g. sheet open or count &gt; 0).",defaultValue:{value:"false",computed:!1}}}};const Pe="_contentArea_q5f07_17",Be={contentArea:Pe},{action:r}=__STORYBOOK_MODULE_ACTIONS__,Ee="\n**Layout:** Same pattern as **PODS Components - New / EnterMobileNumber** — full width of the **content column**, pill search (**`unit-13`** height, **`radius-max`**), trailing **Filter** column (**52px**, icon + subtext), **not** inside **Card**.\n\n**Tokens:** Spacing, radius, **`body-bold`** input, semantic colors; focus ring via **`outline`** + **`--border-primary-strong`** (same focus-token note as Enter mobile).\n\n**Add Figma:** Replace the placeholder link below when the Gen-AI standardisation frame for this control exists.\n",Ye={title:"PODS Components - New/SearchPlansWithFilter",component:ee,parameters:{docs:{description:{component:`${_e("https://www.figma.com/design/e58GKvGTgkVs6jputDoINS/Design-Standardisation-for-Gen-AI","Figma file (node TBD)")}${Ee}`}}}},De=({children:s})=>e.jsx("div",{className:Be.contentArea,children:s}),t=s=>{const[v,f]=X.useState(s.value??"");return e.jsx(De,{children:e.jsx(ee,{...s,value:v,onChange:S=>{r("onChange")(S),f(S)}})})},o=t.bind({});o.args={value:"",onFilterClick:r("onFilterClick")};const i=t.bind({});i.args={value:"Unlimited 5G",onFilterClick:r("onFilterClick"),onClear:r("onClear")};const c=t.bind({});c.args={value:"",filterActive:!0,onFilterClick:r("onFilterClick")};const u=t.bind({});u.args={value:"",showFilter:!1};const d=t.bind({});d.args={value:"Family plan",disabled:!0,onFilterClick:r("onFilterClick")};const p=t.bind({});p.args={value:"",loading:!0,onFilterClick:r("onFilterClick")};const m=t.bind({});m.args={value:"",error:"Something went wrong. Try again.",onFilterClick:r("onFilterClick")};const h=t.bind({});h.args={value:"",assistiveText:"Search by plan name or benefit",error:"",onFilterClick:r("onFilterClick")};const g=t.bind({});g.args={value:"Annual",showClearButton:!1,onFilterClick:r("onFilterClick")};var T,V,w;o.parameters={...o.parameters,docs:{...(T=o.parameters)==null?void 0:T.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value ?? "");
  return <Shell>
      <SearchPlansWithFilter {...args} value={value} onChange={v => {
      action("onChange")(v);
      setValue(v);
    }} />
    </Shell>;
}`,...(w=(V=o.parameters)==null?void 0:V.docs)==null?void 0:w.source}}};var k,N,W;i.parameters={...i.parameters,docs:{...(k=i.parameters)==null?void 0:k.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value ?? "");
  return <Shell>
      <SearchPlansWithFilter {...args} value={value} onChange={v => {
      action("onChange")(v);
      setValue(v);
    }} />
    </Shell>;
}`,...(W=(N=i.parameters)==null?void 0:N.docs)==null?void 0:W.source}}};var j,A,L;c.parameters={...c.parameters,docs:{...(j=c.parameters)==null?void 0:j.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value ?? "");
  return <Shell>
      <SearchPlansWithFilter {...args} value={value} onChange={v => {
      action("onChange")(v);
      setValue(v);
    }} />
    </Shell>;
}`,...(L=(A=c.parameters)==null?void 0:A.docs)==null?void 0:L.source}}};var q,I,P;u.parameters={...u.parameters,docs:{...(q=u.parameters)==null?void 0:q.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value ?? "");
  return <Shell>
      <SearchPlansWithFilter {...args} value={value} onChange={v => {
      action("onChange")(v);
      setValue(v);
    }} />
    </Shell>;
}`,...(P=(I=u.parameters)==null?void 0:I.docs)==null?void 0:P.source}}};var B,E,D;d.parameters={...d.parameters,docs:{...(B=d.parameters)==null?void 0:B.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value ?? "");
  return <Shell>
      <SearchPlansWithFilter {...args} value={value} onChange={v => {
      action("onChange")(v);
      setValue(v);
    }} />
    </Shell>;
}`,...(D=(E=d.parameters)==null?void 0:E.docs)==null?void 0:D.source}}};var O,R,M;p.parameters={...p.parameters,docs:{...(O=p.parameters)==null?void 0:O.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value ?? "");
  return <Shell>
      <SearchPlansWithFilter {...args} value={value} onChange={v => {
      action("onChange")(v);
      setValue(v);
    }} />
    </Shell>;
}`,...(M=(R=p.parameters)==null?void 0:R.docs)==null?void 0:M.source}}};var H,G,$;m.parameters={...m.parameters,docs:{...(H=m.parameters)==null?void 0:H.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value ?? "");
  return <Shell>
      <SearchPlansWithFilter {...args} value={value} onChange={v => {
      action("onChange")(v);
      setValue(v);
    }} />
    </Shell>;
}`,...($=(G=m.parameters)==null?void 0:G.docs)==null?void 0:$.source}}};var K,Q,U;h.parameters={...h.parameters,docs:{...(K=h.parameters)==null?void 0:K.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value ?? "");
  return <Shell>
      <SearchPlansWithFilter {...args} value={value} onChange={v => {
      action("onChange")(v);
      setValue(v);
    }} />
    </Shell>;
}`,...(U=(Q=h.parameters)==null?void 0:Q.docs)==null?void 0:U.source}}};var z,Y,J;g.parameters={...g.parameters,docs:{...(z=g.parameters)==null?void 0:z.docs,source:{originalSource:`args => {
  const [value, setValue] = useState(args.value ?? "");
  return <Shell>
      <SearchPlansWithFilter {...args} value={value} onChange={v => {
      action("onChange")(v);
      setValue(v);
    }} />
    </Shell>;
}`,...(J=(Y=g.parameters)==null?void 0:Y.docs)==null?void 0:J.source}}};const Je=["Default","WithQuery","FilterActive","NoFilterColumn","Disabled","Loading","WithError","WithAssistive","NoClearButton"];export{o as Default,d as Disabled,c as FilterActive,p as Loading,g as NoClearButton,u as NoFilterColumn,h as WithAssistive,m as WithError,i as WithQuery,Je as __namedExportsOrder,Ye as default};
