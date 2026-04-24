import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{t as c}from"./design-tokens-B_GFCzWe.js";import{c as h}from"./utils-DeMylK9-.js";import{c as j}from"./classNames-BKbzXw1d.js";import{useMDXComponents as N}from"./index-CKsXmE65.js";import"./iframe-D-eDQpsI.js";import"./preload-helper-Dp1pzeXC.js";const v={display1:{displayName:"Display 1"},display2:{displayName:"Display 2"},display3:{displayName:"Display 3"},display4:{displayName:"Display 4"},title1:{displayName:"Title 1"},title2:{displayName:"Title 2"},title3:{displayName:"Title 3"},title4:{displayName:"Title 4"},body:{},subtext:{},caption:{},"tab-bar":{displayName:"Tab Bar"},overline1:{displayName:"overline 1"},overline2:{displayName:"overline 2"}},C="_typeContainer_pu5rz_5",S="_section_pu5rz_5",D="_weightSection_pu5rz_5",H="_sectionBody_pu5rz_5",O="_weightContainer_pu5rz_5",k="_weightName_pu5rz_5",B="_scaleSection_pu5rz_5",E="_scaleTable_pu5rz_5",F="_sectionHeading_pu5rz_48",M="_weightDemoContainer_pu5rz_91",a={typeContainer:C,section:S,weightSection:D,sectionBody:H,weightContainer:O,weightName:k,scaleSection:B,scaleTable:E,sectionHeading:F,weightDemoContainer:M},y=()=>{var g,d,u,m;const n=s=>{var i;return((i=v[s])==null?void 0:i.displayName)||h(s)},t=s=>{let i=Object.entries(s).map(([l,o={}])=>{var p,f;return[(f=(p=l==null?void 0:l.split("-"))==null?void 0:p.map(($,T)=>T>0?h($):$))==null?void 0:f.join(""),o.value]});return Object.fromEntries(i)};return e.jsxs("div",{className:a.typeContainer,children:[e.jsxs("section",{className:j(a.section,a.scaleSection),children:[e.jsx("label",{className:a.sectionHeading,children:"Type Scale"}),e.jsx("div",{className:a.sectionBody,children:e.jsxs("table",{className:a.scaleTable,children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Scale Category"}),e.jsx("th",{children:"Size"}),e.jsx("th",{children:"Line Height"}),e.jsx("th",{children:"Tracking"})]})}),e.jsx("tbody",{children:Object.entries((d=(g=c)==null?void 0:g.typography)==null?void 0:d.scale).map(([s,i])=>e.jsxs("tr",{children:[e.jsx("td",{style:{...t(i),fontWeight:700},children:n(s)}),e.jsx("td",{children:i["font-size"].value.replace("px","")}),e.jsx("td",{children:i["line-height"].value.replace("px","")}),e.jsx("td",{children:parseFloat(i["letter-spacing"].value.replace("px",""))/1})]}))})]})})]}),e.jsxs("section",{className:j(a.section,a.weightSection),children:[e.jsx("label",{className:a.sectionHeading,children:"Type Weight"}),e.jsx("div",{className:a.sectionBody,children:Object.entries((m=(u=c)==null?void 0:u.typography)==null?void 0:m.weight).map(([s,i])=>{var l,o;return e.jsxs("div",{className:a.weightContainer,children:[e.jsx("label",{className:a.weightName,children:h(s)}),e.jsx("div",{className:a.weightDemoContainer,children:Object.entries((o=(l=c)==null?void 0:l.typography)==null?void 0:o.scale).map(([x,p])=>e.jsx("label",{style:{...t(p),fontWeight:i.value},children:`${n(x)} - ${p["font-size"].value.replace("px","")}/${p["line-height"].value.replace("px","")}`}))})]})})})]})]})};y.__docgenInfo={description:"",methods:[],displayName:"Typography"};function b(n){const t={code:"code",h1:"h1",h2:"h2",h3:"h3",h4:"h4",p:"p",pre:"pre",...N(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(t.h1,{id:"typography",children:"Typography"}),`
`,e.jsxs(t.h4,{id:"figma-click-here",children:["Figma: ",e.jsx("a",{target:"_blank",href:"https://www.figma.com/design/AbqiH2M4TIrtrGCpjscVZ4/Styles?node-id=1923-40&t=gkQFqB8Pofa9yqud-0",children:"Click here"})]}),`
`,e.jsx(t.h2,{id:"how-to-use-typography-",children:"How to use Typography ?"}),`
`,e.jsxs(t.p,{children:[`You can either refer the typography from the canvas tab and create your own css / s(a|c)ss files
or you can use the exported `,e.jsx(t.code,{children:"_typography.scss"})," file from ",e.jsx(t.code,{children:"paytm_common_ui"})," with the below approach"]}),`
`,e.jsx(t.h3,{id:"npm",children:"NPM"}),`
`,e.jsxs(t.p,{children:["You can import the ",e.jsx(t.code,{children:"_typography.scss"})," file from ",e.jsx(t.code,{children:"paytm_common_ui"})," to any of your ",e.jsx(t.code,{children:"scss"})," file like below"]}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-css",children:`@import "~@paytm-h5-common/paytm_common_ui/styles/typography";
`})}),`
`,e.jsxs(t.p,{children:["And then you can use all the variables defined in ",e.jsx(t.code,{children:"_typography.scss"})," in your app"]}),`
`,e.jsxs(t.h3,{id:"variables-defined-in-_typographyscss",children:["Variables defined in ",e.jsx(t.code,{children:"_typography.scss"})]}),`
`,e.jsxs(t.p,{children:[`Please note that the variable names follow the below scheme
`,e.jsx(t.code,{children:"typography-groupName-typeName-property"})]}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-css",children:`
/**
 * Do not edit directly
 * Generated on Thu, 27 Jun 2024 09:56:32 GMT
 */

$typography-scale-display1-font-size: 42px !default;
$typography-scale-display1-line-height: 48px !default;
$typography-scale-display1-letter-spacing: 0px !default;
$typography-scale-display2-font-size: 36px !default;
$typography-scale-display2-line-height: 40px !default;
$typography-scale-display2-letter-spacing: 0px !default;
$typography-scale-display3-font-size: 32px !default;
$typography-scale-display3-line-height: 36px !default;
$typography-scale-display3-letter-spacing: 0 !default;
$typography-scale-title1-font-size: 24px !default;
$typography-scale-title1-line-height: 28px !default;
$typography-scale-title1-letter-spacing: 0px !default;
$typography-scale-title2-font-size: 20px !default;
$typography-scale-title2-line-height: 24px !default;
$typography-scale-title2-letter-spacing: 0px !default;
$typography-scale-title3-font-size: 18px !default;
$typography-scale-title3-line-height: 24px !default;
$typography-scale-title3-letter-spacing: 0px !default;
$typography-scale-title4-font-size: 16px !default;
$typography-scale-title4-line-height: 20px !default;
$typography-scale-title4-letter-spacing: 0px !default;
$typography-scale-body-font-size: 14px !default;
$typography-scale-body-line-height: 20px !default;
$typography-scale-body-letter-spacing: 0px !default;
$typography-scale-subtext-font-size: 12px !default;
$typography-scale-subtext-line-height: 16px !default;
$typography-scale-subtext-letter-spacing: 0px !default;
$typography-scale-caption-font-size: 10px !default;
$typography-scale-caption-line-height: 12px !default;
$typography-scale-caption-letter-spacing: 0px !default;
$typography-weight-bold: 700 !default;
$typography-weight-semibold: 600 !default;
$typography-weight-medium: 500 !default;
$typography-weight-regular: 400 !default;

$typography: (
  'typography': (
    'scale': (
      'display1': (
        'font-size': $typography-scale-display1-font-size,
        'line-height': $typography-scale-display1-line-height,
        'letter-spacing': $typography-scale-display1-letter-spacing
      ),
      'display2': (
        'font-size': $typography-scale-display2-font-size,
        'line-height': $typography-scale-display2-line-height,
        'letter-spacing': $typography-scale-display2-letter-spacing
      ),
      'display3': (
        'font-size': $typography-scale-display3-font-size,
        'line-height': $typography-scale-display3-line-height,
        'letter-spacing': $typography-scale-display3-letter-spacing
      ),
      'title1': (
        'font-size': $typography-scale-title1-font-size,
        'line-height': $typography-scale-title1-line-height,
        'letter-spacing': $typography-scale-title1-letter-spacing
      ),
      'title2': (
        'font-size': $typography-scale-title2-font-size,
        'line-height': $typography-scale-title2-line-height,
        'letter-spacing': $typography-scale-title2-letter-spacing
      ),
      'title3': (
        'font-size': $typography-scale-title3-font-size,
        'line-height': $typography-scale-title3-line-height,
        'letter-spacing': $typography-scale-title3-letter-spacing
      ),
      'title4': (
        'font-size': $typography-scale-title4-font-size,
        'line-height': $typography-scale-title4-line-height,
        'letter-spacing': $typography-scale-title4-letter-spacing
      ),
      'body': (
        'font-size': $typography-scale-body-font-size,
        'line-height': $typography-scale-body-line-height,
        'letter-spacing': $typography-scale-body-letter-spacing
      ),
      'subtext': (
        'font-size': $typography-scale-subtext-font-size,
        'line-height': $typography-scale-subtext-line-height,
        'letter-spacing': $typography-scale-subtext-letter-spacing
      ),
      'caption': (
        'font-size': $typography-scale-caption-font-size,
        'line-height': $typography-scale-caption-line-height,
        'letter-spacing': $typography-scale-caption-letter-spacing
      )
    ),
    'weight': (
      'bold': $typography-weight-bold,
      'semibold': $typography-weight-semibold,
      'medium': $typography-weight-medium,
      'regular': $typography-weight-regular
    )
  )
);

`})})]})}function L(n={}){const{wrapper:t}={...N(),...n.components};return t?e.jsx(t,{...n,children:e.jsx(b,{...n})}):b(n)}const V={title:"PODS Typography/Typography",component:y,parameters:{docs:{page:L}}},X=n=>e.jsx(y,{...n}),r=X.bind({});var _,z,w;r.parameters={...r.parameters,docs:{...(_=r.parameters)==null?void 0:_.docs,source:{originalSource:"args => <Typography {...args} />",...(w=(z=r.parameters)==null?void 0:z.docs)==null?void 0:w.source}}};const J=["Default"];export{r as Default,J as __namedExportsOrder,V as default};
