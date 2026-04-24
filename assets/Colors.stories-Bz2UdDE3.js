import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{t as k}from"./design-tokens-B_GFCzWe.js";import{c as j}from"./utils-DeMylK9-.js";import{c as _}from"./classNames-BKbzXw1d.js";import{useMDXComponents as y}from"./index-CKsXmE65.js";import"./iframe-D-eDQpsI.js";import"./preload-helper-Dp1pzeXC.js";const b={light:{"background-negative-strong":{color:"white"},"background-negative-weak":{color:"white"},"background-neutral-medium":{color:"white"},"background-neutral-strong":{color:"white"},"background-notice-weak":{color:"white"},"background-offset-medium":{color:"white"},"background-offset-strong":{color:"white"},"background-offset-weak":{color:"white"},"background-positive-weak":{color:"white"},"background-universal-dark":{color:"white"},"background-neutral-inverse":{border:!0},"background-universal-strong":{border:!0},"background-universal-inverse-strong":{color:"white"},"text-neutral-strong":{color:"white"},"text-neutral-medium":{color:"white"},"text-neutral-inverse":{border:!0},"text-neutral-variant":{color:"white"},"text-universal-strong":{border:!0},"text-universal-dark":{color:"white"},"text-universal-inverse-strong":{color:"white"},"surface-level-1":{border:!0},"surface-level-2":{border:!0},"surface-level-3":{border:!0},"surface-level-4":{color:"black"},"icon-neutral-strong":{color:"white"},"icon-neutral-medium":{color:"white"},"icon-neutral-inverse":{border:!0},"icon-neutral-moderate":{color:"white"},"icon-neutral-variant":{color:"white"},"icon-universal-strong":{border:!0},"icon-secondary-strong":{color:"white"},"icon-universal-inverse-strong":{color:"white"},"icon-universal-dark":{color:"white"},"border-neutral-strong":{color:"white"},"border-neutral-medium":{color:"white"},"border-neutral-inverse":{border:!0},"overlay-strong":{color:"white"},"brand-secondary-strong":{color:"white"},"brand-secondary":{color:"white"},"vivid-06-strong":{color:"white"},"vivid-07-strong":{color:"white"},"vivid-07-weak":{color:"white"},"vivid-06-weak":{color:"white"},"overlay-weak":{color:"white"},"extended-dull":{color:"white"},"selection-selection":{color:"white"},"negative-strong":{color:"white"},"button-background-pressed-primary":{color:"white"},"badge-icon-highlight":{color:"white"},"badge-text-highlight":{color:"white"}},dark:{"background-negative-strong":{color:"white"},"background-negative-weak":{color:"white"},"background-neutral-weak":{color:"white"},"background-notice-weak":{color:"white"},"background-offset-medium":{color:"white"},"background-offset-strong":{color:"white"},"background-offset-weak":{color:"white"},"background-offset-1-strong":{color:"white"},"background-offset-2-strong":{color:"white"},"background-offset-1-weak":{color:"white"},"background-offset-2-weak":{color:"white"},"background-offset-1-medium":{color:"white"},"background-offset-2-medium":{color:"white"},"background-positive-weak":{color:"white"},"background-primary-strong":{color:"white"},"background-primary-weak":{color:"white"},"background-universal-dark":{color:"white"},"background-neutral-inverse":{color:"white"},"background-universal-strong":{border:!0},"background-universal-inverse-strong":{color:"white"},"text-neutral-weak":{color:"white"},"text-neutral-inverse":{color:"white"},"text-universal-strong":{border:!0},"text-universal-inverse-strong":{color:"white"},"text-universal-dark":{color:"white"},"surface-level-1":{color:"white"},"surface-level-2":{color:"white"},"surface-level-3":{color:"white"},"surface-level-4":{color:"white"},"icon-neutral-weak":{color:"white"},"icon-neutral-inverse":{color:"white"},"icon-universal-strong":{border:!0},"icon-secondary-strong":{border:!0},"icon-universal-inverse-strong":{color:"white"},"icon-universal-dark":{color:"white"},"border-neutral-medium":{color:"white"},"border-neutral-weak":{color:"white"},"border-offset-1-strong":{color:"white"},"border-offset-2-strong":{color:"white"},"border-neutral-inverse":{color:"white"},"overlay-strong":{color:"white"},"overlay-weak":{color:"white"},"brand-primary-strong":{color:"white"},"brand-secondary":{color:"white"},"brand-secondary-strong":{color:"white"},"vivid-01-weak":{color:"white"},"vivid-02-weak":{color:"white"},"vivid-03-weak":{color:"white"},"vivid-03-strong":{color:"white"},"vivid-04-strong":{color:"white"},"vivid-07-strong":{color:"white"},"vivid-07-weak":{color:"white"},"vivid-06-weak":{color:"white"},"vivid-06-strong":{color:"white"},"vivid-05-strong":{color:"white"},"extended-dull":{color:"white"},"selection-selection":{color:"white"},"switch-track-enabled-off":{color:"white"},"switch-track-disabled-on":{color:"white"},"switch-track-disabled-off":{color:"white"},"primary-strong":{color:"white"},"primary-weak":{color:"white"},"negative-strong":{color:"white"},"button-background-pressed-primary":{color:"white"},"button-background-pressed-secondary":{color:"white"},"button-background-pressed-tertiary":{color:"white"},"button-background-pressed-tonal":{color:"white"},"segmented-control-background-surface":{color:"white"},"segmented-control-background-active":{color:"white"},"chips-background-offset-weak":{color:"white"},"chips-stroke-offset-weak":{color:"white"},"chips-text-disabled-weak":{color:"white"},"chips-icon-weak":{color:"white"}}},C="_colorsContainer_1uv1u_17",N="_sectionHeading_1uv1u_31",T="_themeHeader_1uv1u_36",S="_colorsRow_1uv1u_56",D="_colorCard_1uv1u_69",H="_colorName_1uv1u_87",E="_colorCode_1uv1u_91",O="_whiteText_1uv1u_99",M="_border_1uv1u_102",i={colorsContainer:C,sectionHeading:N,themeHeader:T,colorsRow:S,colorCard:D,colorName:H,colorCode:E,whiteText:O,border:M},P=n=>n&&typeof n=="object"&&"type"in n&&"value"in n,h=()=>{getComputedStyle(document.documentElement);const n=(r,a,s)=>{try{let o;const c=k["color-semantics"][s];if(r==="button"||r==="badge"||r==="switch"||r==="segmented-control"||r==="chips"){const d=a.split("-");let m=c[r];for(let f=0;f<d.length-1;f++)m=m[d[f]];o=m[d[d.length-1]].value}else o=c[r][a].value;if(o.startsWith("#"))return o;const[,l,g]=o.split(".");return k["color-primitives"][l][g.replace("}","")].value}catch(o){return console.error(`Error getting color value for ${r} ${a} ${s}:`,o),"#000000"}},t=(r,a,s)=>{var c,l;const o=n(r,a,s);return e.jsxs("div",{style:{background:o},className:_(i.colorCard,{[i.whiteText]:((c=b[s][`${r}-${a}`])==null?void 0:c.color)==="white",[i.border]:(l=b[s][`${r}-${a}`])==null?void 0:l.border}),children:[e.jsx("label",{className:i.colorName,children:a}),e.jsx("label",{className:i.colorCode,children:o})]})},x=r=>{const a=[],s=(o,c=[])=>{P(o)?a.push([c.join("-"),o.value]):Object.entries(o).forEach(([l,g])=>{s(g,[...c,l])})};return s(r),a};return e.jsx("div",{className:i.colorsContainer,children:Object.entries(k["color-semantics"].light).map(([r,a],s)=>{if(r==="number-primitives"||r==="number-semantics")return null;const o=x(a);return e.jsxs("section",{children:[e.jsx("label",{className:i.sectionHeading,children:j(r)}),e.jsxs("div",{className:i.themeHeader,children:[e.jsx("label",{children:"Light"}),e.jsx("label",{children:"Dark"})]}),o.map(([c],l)=>e.jsxs("div",{className:i.colorsRow,children:[t(r,c,"light"),t(r,c,"dark")]},`${s}-${l}`))]},r)})})};h.__docgenInfo={description:"",methods:[],displayName:"Colors"};function $(n){const t={code:"code",h1:"h1",h2:"h2",h3:"h3",h4:"h4",p:"p",pre:"pre",...y(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(t.h1,{id:"colors",children:"Colors"}),`
`,e.jsxs(t.h4,{id:"figma-click-here",children:["Figma: ",e.jsx("a",{target:"_blank",href:"https://www.figma.com/file/AbqiH2M4TIrtrGCpjscVZ4/%F0%9F%93%A6-Design-Tokens?node-id=349%3A1189&mode=dev",children:"Click here"})]}),`
`,e.jsx(t.h2,{id:"how-to-use-colors-",children:"How to use Colors ?"}),`
`,e.jsx(t.p,{children:"There are multiples ways for you to use PODS colors"}),`
`,e.jsx(t.h3,{id:"1-css-variables-recommended-approach-comes-with-auto-theming",children:"1. CSS Variables (Recommended approach. Comes with auto-theming)"}),`
`,e.jsx(t.h4,{id:"a-if-you-are-using-any-of-the-pods-components",children:"a. If you are using any of the PODS components"}),`
`,e.jsxs(t.p,{children:["Color variables will be automatically added to the ",e.jsx(t.code,{children:":root"})," of your document."]}),`
`,e.jsx(t.h4,{id:"b-if-you-are-not-using-any-pods-components",children:"b. If you are not using any PODS components"}),`
`,e.jsx(t.p,{children:"If you want to just import these color tokens without using any of the PODS components, then you can import the tokens alone"}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-css",children:`import "@paytm-h5-common/paytm_common_ui/styles/variables.css"
`})}),`
`,e.jsx(t.p,{children:"These variables will automatically switch its valuebased on the current theme that you are using"}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-css",children:`
--background-primary-strong
--background-primary-medium
--background-primary-weak
--background-negative-strong
--background-negative-weak
--background-notice-strong
--background-notice-weak
--background-positive-strong
--background-positive-weak
--background-offset-1-strong
--background-offset-1-medium
--background-offset-1-weak
--background-offset-2-strong
--background-offset-2-medium
--background-offset-2-weak
--background-neutral-strong
--background-neutral-medium
--background-neutral-weak
--background-neutral-inverse
--background-universal-light
--background-universal-dark
--text-neutral-strong
--text-neutral-moderate
--text-neutral-medium
--text-neutral-weak
--text-neutral-inverse
--text-primary-strong
--text-primary-medium
--text-positive-strong
--text-negative-strong
--text-notice-strong
--text-universal-dark
--text-universal-light
--text-primary-variant
--surface-level-1
--surface-level-2
--surface-level-3
--surface-level-4
--icon-neutral-strong
--icon-neutral-moderate
--icon-neutral-medium
--icon-neutral-weak
--icon-neutral-inverse
--icon-primary-strong
--icon-primary-medium
--icon-positive-strong
--icon-notice-strong
--icon-negative-strong
--icon-universal-dark
--icon-universal-light
--icon-primary-variant
--border-neutral-strong
--border-neutral-medium
--border-neutral-weak
--border-neutral-inverse
--border-primary-strong
--border-primary-medium
--border-positive-strong
--border-notice-strong
--border-negative-strong
--border-offset-1-strong
--border-offset-1-medium
--border-offset-2-strong
--border-offset-2-medium
--border-primary-variant
--overlay-strong
--overlay-weak
--brand-primary
--brand-secondary
--button-background-pressed-primary
--button-background-pressed-secondary
--button-background-pressed-tertiary
--button-background-pressed-tonal
--segmented-control-background-surface
--segmented-control-background-active
--badge-icon-highlight
--badge-background-highlight
--badge-text-highlight
--chips-background-offset-weak
--chips-stroke-offset-weak
--chips-text-disabled-weak
--chips-icon-weak
--switch-disable-thumb
--pastel-01-strong
--pastel-01-weak
--pastel-02-strong
--pastel-02-weak
--pastel-03-strong
--pastel-03-weak
--pastel-04-strong
--pastel-04-weak
--pastel-05-strong
--pastel-05-weak
--pastel-06-strong
--pastel-06-weak
--pastel-07-strong
--pastel-07-weak
--pastel-08-strong
--pastel-08-weak
--pastel-09-strong
--pastel-09-weak
--pastel-10-strong
--pastel-10-weak
--pastel-11-strong
--pastel-11-weak
--pastel-12-strong
--pastel-12-weak
`})}),`
`,e.jsx(t.h3,{id:"2-scss-variables",children:"2. SCSS Variables"}),`
`,e.jsxs(t.p,{children:["You can use the exported ",e.jsx(t.code,{children:"_colors.scss"})," file from ",e.jsx(t.code,{children:"paytm_common_ui"}),` with the below approach. Please note that these variables are just
static values and you will need to manage theming support on your own if you use this.`]}),`
`,e.jsx(t.h4,{id:"npm",children:"NPM"}),`
`,e.jsxs(t.p,{children:["You can import the ",e.jsx(t.code,{children:"_colors.scss"})," file from ",e.jsx(t.code,{children:"paytm_common_ui"})," to any of your ",e.jsx(t.code,{children:"scss"})," file like below"]}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-css",children:`@import "~@paytm-h5-common/paytm_common_ui/styles/colors";
`})}),`
`,e.jsxs(t.p,{children:["And then you can use all the variables defined in ",e.jsx(t.code,{children:"_colors.scss"})," in your app"]}),`
`,e.jsxs(t.h3,{id:"variables-defined-in-_colorsscss",children:["Variables defined in ",e.jsx(t.code,{children:"_colors.scss"})]}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-css",children:`
/**
 * Do not edit directly
 * Generated on Tue, 18 Nov 2025 05:59:50 GMT
 */

$color-semantics-light-background-primary-strong: #004299 !default;
$color-semantics-light-background-primary-medium: #1576db !default;
$color-semantics-light-background-primary-weak: #dfedff !default;
$color-semantics-light-background-negative-strong: #e12e3a !default;
$color-semantics-light-background-negative-weak: #ffd1d1 !default;
$color-semantics-light-background-notice-strong: #ffa905 !default;
$color-semantics-light-background-notice-weak: #fff2cc !default;
$color-semantics-light-background-positive-strong: #158939 !default;
$color-semantics-light-background-positive-weak: #dbf0e2 !default;
$color-semantics-light-background-offset-1-strong: #e8e1e1 !default;
$color-semantics-light-background-offset-1-medium: #f5f0f0 !default;
$color-semantics-light-background-offset-1-weak: #fafafa !default;
$color-semantics-light-background-offset-2-strong: #d8e7f7 !default;
$color-semantics-light-background-offset-2-medium: #ecf2f8 !default;
$color-semantics-light-background-offset-2-weak: #f5f8fa !default;
$color-semantics-light-background-neutral-strong: #101010 !default;
$color-semantics-light-background-neutral-medium: #7e7e7e !default;
$color-semantics-light-background-neutral-weak: #ebebeb !default;
$color-semantics-light-background-neutral-inverse: #ffffff !default;
$color-semantics-light-background-universal-light: #ffffff !default;
$color-semantics-light-background-universal-dark: #101010 !default;
$color-semantics-light-text-neutral-strong: #282828 !default;
$color-semantics-light-text-neutral-moderate: #414244 !default;
$color-semantics-light-text-neutral-medium: #7e7e7e !default;
$color-semantics-light-text-neutral-weak: #cacaca !default;
$color-semantics-light-text-neutral-inverse: #ffffff !default;
$color-semantics-light-text-primary-strong: #004299 !default;
$color-semantics-light-text-primary-medium: #1576db !default;
$color-semantics-light-text-positive-strong: #158939 !default;
$color-semantics-light-text-negative-strong: #e12e3a !default;
$color-semantics-light-text-notice-strong: #ffa905 !default;
$color-semantics-light-text-universal-dark: #101010 !default;
$color-semantics-light-text-universal-light: #ffffff !default;
$color-semantics-light-text-primary-variant: #004299 !default;
$color-semantics-light-surface-level-1: #ffffff !default;
$color-semantics-light-surface-level-2: #ffffff !default;
$color-semantics-light-surface-level-3: #fafafa !default;
$color-semantics-light-surface-level-4: #f5f5f5 !default;
$color-semantics-light-icon-neutral-strong: #282828 !default;
$color-semantics-light-icon-neutral-moderate: #414244 !default;
$color-semantics-light-icon-neutral-medium: #7e7e7e !default;
$color-semantics-light-icon-neutral-weak: #cacaca !default;
$color-semantics-light-icon-neutral-inverse: #ffffff !default;
$color-semantics-light-icon-primary-strong: #004299 !default;
$color-semantics-light-icon-primary-medium: #1576db !default;
$color-semantics-light-icon-positive-strong: #158939 !default;
$color-semantics-light-icon-notice-strong: #ffa905 !default;
$color-semantics-light-icon-negative-strong: #e12e3a !default;
$color-semantics-light-icon-universal-dark: #282828 !default;
$color-semantics-light-icon-universal-light: #ffffff !default;
$color-semantics-light-icon-primary-variant: #004299 !default;
$color-semantics-light-border-neutral-strong: #282828 !default;
$color-semantics-light-border-neutral-medium: #7e7e7e !default;
$color-semantics-light-border-neutral-weak: #ebebeb !default;
$color-semantics-light-border-neutral-inverse: #ffffff !default;
$color-semantics-light-border-primary-strong: #004299 !default;
$color-semantics-light-border-primary-medium: #1576db !default;
$color-semantics-light-border-positive-strong: #158939 !default;
$color-semantics-light-border-notice-strong: #ffa905 !default;
$color-semantics-light-border-negative-strong: #e12e3a !default;
$color-semantics-light-border-offset-1-strong: #e8e1e1 !default;
$color-semantics-light-border-offset-1-medium: #f5f0f0 !default;
$color-semantics-light-border-offset-2-strong: #d8e7f7 !default;
$color-semantics-light-border-offset-2-medium: #ecf2f8 !default;
$color-semantics-light-border-primary-variant: #004299 !default;
$color-semantics-light-overlay-strong: #101010b3 !default;
$color-semantics-light-overlay-weak: #10101021 !default;
$color-semantics-light-brand-primary: #00b8f5 !default;
$color-semantics-light-brand-secondary: #012a72 !default;
$color-semantics-light-button-background-pressed-primary: #414244 !default;
$color-semantics-light-button-background-pressed-secondary: #f5f5f5 !default;
$color-semantics-light-button-background-pressed-tertiary: #f5f8fa !default;
$color-semantics-light-button-background-pressed-tonal: #f5f8fa !default;
$color-semantics-light-segmented-control-background-surface: #ebebeb !default;
$color-semantics-light-segmented-control-background-active: #ffffff !default;
$color-semantics-light-badge-icon-highlight: #382808 !default;
$color-semantics-light-badge-background-highlight: #ffd78c !default;
$color-semantics-light-badge-text-highlight: #382808 !default;
$color-semantics-light-chips-background-offset-weak: #f5f5f5 !default;
$color-semantics-light-chips-stroke-offset-weak: #dfe0e2 !default;
$color-semantics-light-chips-text-disabled-weak: #ffffff !default;
$color-semantics-light-chips-icon-weak: #ffffff !default;
$color-semantics-light-switch-disable-thumb: #ffffff !default;
$color-semantics-light-pastel-01-strong: #4d49b8 !default;
$color-semantics-light-pastel-01-weak: #e6e5ff !default;
$color-semantics-light-pastel-02-strong: #326691 !default;
$color-semantics-light-pastel-02-weak: #d5e7f6 !default;
$color-semantics-light-pastel-03-strong: #147361 !default;
$color-semantics-light-pastel-03-weak: #baf3e9 !default;
$color-semantics-light-pastel-04-strong: #009954 !default;
$color-semantics-light-pastel-04-weak: #c0ffbe !default;
$color-semantics-light-pastel-05-strong: #3e5513 !default;
$color-semantics-light-pastel-05-weak: #cedcb4 !default;
$color-semantics-light-pastel-06-strong: #97770c !default;
$color-semantics-light-pastel-06-weak: #feebac !default;
$color-semantics-light-pastel-07-strong: #6f503c !default;
$color-semantics-light-pastel-07-weak: #ffe0bc !default;
$color-semantics-light-pastel-08-strong: #a52b2b !default;
$color-semantics-light-pastel-08-weak: #ffdddd !default;
$color-semantics-light-pastel-09-strong: #b83380 !default;
$color-semantics-light-pastel-09-weak: #ffceea !default;
$color-semantics-light-pastel-10-strong: #84161d !default;
$color-semantics-light-pastel-10-weak: #f9c9cc !default;
$color-semantics-light-pastel-11-strong: #7649b8 !default;
$color-semantics-light-pastel-11-weak: #f0e6ff !default;
$color-semantics-light-pastel-12-strong: #a749b8 !default;
$color-semantics-light-pastel-12-weak: #f1d5f6 !default;
$color-semantics-dark-background-primary-strong: #006fbf !default;
$color-semantics-dark-background-primary-medium: #45a1ff !default;
$color-semantics-dark-background-primary-weak: #104167 !default;
$color-semantics-dark-background-negative-strong: #e12e3a !default;
$color-semantics-dark-background-negative-weak: #33080a !default;
$color-semantics-dark-background-notice-strong: #ffa905 !default;
$color-semantics-dark-background-notice-weak: #382808 !default;
$color-semantics-dark-background-positive-strong: #158939 !default;
$color-semantics-dark-background-positive-weak: #06260b !default;
$color-semantics-dark-background-offset-1-strong: #3b3535 !default;
$color-semantics-dark-background-offset-1-medium: #302c2c !default;
$color-semantics-dark-background-offset-1-weak: #181616 !default;
$color-semantics-dark-background-offset-2-strong: #313B45 !default;
$color-semantics-dark-background-offset-2-medium: #383C40 !default;
$color-semantics-dark-background-offset-2-weak: #252729 !default;
$color-semantics-dark-background-neutral-strong: #ffffff !default;
$color-semantics-dark-background-neutral-medium: #8b8c8c !default;
$color-semantics-dark-background-neutral-weak: #282828 !default;
$color-semantics-dark-background-neutral-inverse: #1b1b1b !default;
$color-semantics-dark-background-universal-light: #ffffff !default;
$color-semantics-dark-background-universal-dark: #101010 !default;
$color-semantics-dark-text-neutral-strong: #ffffff !default;
$color-semantics-dark-text-neutral-moderate: #ebebeb !default;
$color-semantics-dark-text-neutral-medium: #8b8c8c !default;
$color-semantics-dark-text-neutral-weak: #414244 !default;
$color-semantics-dark-text-neutral-inverse: #282828 !default;
$color-semantics-dark-text-primary-strong: #006fbf !default;
$color-semantics-dark-text-primary-medium: #45a1ff !default;
$color-semantics-dark-text-positive-strong: #158939 !default;
$color-semantics-dark-text-negative-strong: #e12e3a !default;
$color-semantics-dark-text-notice-strong: #ffa905 !default;
$color-semantics-dark-text-universal-dark: #101010 !default;
$color-semantics-dark-text-universal-light: #ffffff !default;
$color-semantics-dark-text-primary-variant: #45a1ff !default;
$color-semantics-dark-surface-level-1: #1C1C1E !default;
$color-semantics-dark-surface-level-2: #202020 !default;
$color-semantics-dark-surface-level-3: #1b1b1b !default;
$color-semantics-dark-surface-level-4: #101010 !default;
$color-semantics-dark-icon-neutral-strong: #ffffff !default;
$color-semantics-dark-icon-neutral-moderate: #ebebeb !default;
$color-semantics-dark-icon-neutral-medium: #8b8c8c !default;
$color-semantics-dark-icon-neutral-weak: #414244 !default;
$color-semantics-dark-icon-neutral-inverse: #282828 !default;
$color-semantics-dark-icon-primary-strong: #006fbf !default;
$color-semantics-dark-icon-primary-medium: #45a1ff !default;
$color-semantics-dark-icon-positive-strong: #158939 !default;
$color-semantics-dark-icon-notice-strong: #ffa905 !default;
$color-semantics-dark-icon-negative-strong: #e12e3a !default;
$color-semantics-dark-icon-universal-dark: #282828 !default;
$color-semantics-dark-icon-universal-light: #ffffff !default;
$color-semantics-dark-icon-primary-variant: #45a1ff !default;
$color-semantics-dark-border-neutral-strong: #ffffff !default;
$color-semantics-dark-border-neutral-medium: #8b8c8c !default;
$color-semantics-dark-border-neutral-weak: #282828 !default;
$color-semantics-dark-border-neutral-inverse: #101010 !default;
$color-semantics-dark-border-primary-strong: #006fbf !default;
$color-semantics-dark-border-primary-medium: #45a1ff !default;
$color-semantics-dark-border-positive-strong: #158939 !default;
$color-semantics-dark-border-notice-strong: #ffa905 !default;
$color-semantics-dark-border-negative-strong: #e12e3a !default;
$color-semantics-dark-border-offset-1-strong: #3b3535 !default;
$color-semantics-dark-border-offset-1-medium: #302c2c !default;
$color-semantics-dark-border-offset-2-strong: #313B45 !default;
$color-semantics-dark-border-offset-2-medium: #383C40 !default;
$color-semantics-dark-border-primary-variant: #45a1ff !default;
$color-semantics-dark-overlay-strong: #101010e3 !default;
$color-semantics-dark-overlay-weak: #10101063 !default;
$color-semantics-dark-pastel-01-strong: #e6e5ff !default;
$color-semantics-dark-pastel-01-weak: #4d49b8 !default;
$color-semantics-dark-pastel-02-strong: #d5e7f6 !default;
$color-semantics-dark-pastel-02-weak: #326691 !default;
$color-semantics-dark-pastel-03-strong: #baf3e9 !default;
$color-semantics-dark-pastel-03-weak: #147361 !default;
$color-semantics-dark-pastel-04-strong: #c0ffbe !default;
$color-semantics-dark-pastel-04-weak: #009954 !default;
$color-semantics-dark-pastel-05-strong: #cedcb4 !default;
$color-semantics-dark-pastel-05-weak: #3e5513 !default;
$color-semantics-dark-pastel-06-strong: #feebac !default;
$color-semantics-dark-pastel-06-weak: #97770c !default;
$color-semantics-dark-pastel-07-strong: #ffe0bc !default;
$color-semantics-dark-pastel-07-weak: #6f503c !default;
$color-semantics-dark-pastel-08-strong: #ffdddd !default;
$color-semantics-dark-pastel-08-weak: #a52b2b !default;
$color-semantics-dark-pastel-09-strong: #ffceea !default;
$color-semantics-dark-pastel-09-weak: #b83380 !default;
$color-semantics-dark-pastel-10-strong: #f9c9cc !default;
$color-semantics-dark-pastel-10-weak: #84161d !default;
$color-semantics-dark-pastel-11-strong: #f0e6ff !default;
$color-semantics-dark-pastel-11-weak: #7649b8 !default;
$color-semantics-dark-pastel-12-strong: #f1d5f6 !default;
$color-semantics-dark-pastel-12-weak: #a749b8 !default;
$color-semantics-dark-brand-primary: #00b8f5 !default;
$color-semantics-dark-brand-secondary: #012a72 !default;
$color-semantics-dark-button-background-pressed-primary: #414244 !default;
$color-semantics-dark-button-background-pressed-secondary: #383C40 !default;
$color-semantics-dark-button-background-pressed-tertiary: #383C40 !default;
$color-semantics-dark-button-background-pressed-tonal: #313B45 !default;
$color-semantics-dark-segmented-control-background-surface: #414244 !default;
$color-semantics-dark-segmented-control-background-active: #101010 !default;
$color-semantics-dark-badge-icon-highlight: #ffe4b2 !default;
$color-semantics-dark-badge-background-highlight: #8c5d03 !default;
$color-semantics-dark-badge-text-highlight: #ffe4b2 !default;
$color-semantics-dark-chips-background-offset-weak: #202020 !default;
$color-semantics-dark-chips-stroke-offset-weak: #414244 !default;
$color-semantics-dark-chips-text-disabled-weak: #414244 !default;
$color-semantics-dark-chips-icon-weak: #414244 !default;
$color-semantics-dark-switch-disable-thumb: #8b8c8c !default;

$colors: (
  'color-semantics': (
    'light': (
      'background': (
        'primary-strong': $color-semantics-light-background-primary-strong,
        'primary-medium': $color-semantics-light-background-primary-medium,
        'primary-weak': $color-semantics-light-background-primary-weak,
        'negative-strong': $color-semantics-light-background-negative-strong,
        'negative-weak': $color-semantics-light-background-negative-weak,
        'notice-strong': $color-semantics-light-background-notice-strong,
        'notice-weak': $color-semantics-light-background-notice-weak,
        'positive-strong': $color-semantics-light-background-positive-strong,
        'positive-weak': $color-semantics-light-background-positive-weak,
        'offset-1-strong': $color-semantics-light-background-offset-1-strong,
        'offset-1-medium': $color-semantics-light-background-offset-1-medium,
        'offset-1-weak': $color-semantics-light-background-offset-1-weak,
        'offset-2-strong': $color-semantics-light-background-offset-2-strong,
        'offset-2-medium': $color-semantics-light-background-offset-2-medium,
        'offset-2-weak': $color-semantics-light-background-offset-2-weak,
        'neutral-strong': $color-semantics-light-background-neutral-strong,
        'neutral-medium': $color-semantics-light-background-neutral-medium,
        'neutral-weak': $color-semantics-light-background-neutral-weak,
        'neutral-inverse': $color-semantics-light-background-neutral-inverse,
        'universal-light': $color-semantics-light-background-universal-light,
        'universal-dark': $color-semantics-light-background-universal-dark
      ),
      'text': (
        'neutral-strong': $color-semantics-light-text-neutral-strong,
        'neutral-moderate': $color-semantics-light-text-neutral-moderate,
        'neutral-medium': $color-semantics-light-text-neutral-medium,
        'neutral-weak': $color-semantics-light-text-neutral-weak,
        'neutral-inverse': $color-semantics-light-text-neutral-inverse,
        'primary-strong': $color-semantics-light-text-primary-strong,
        'primary-medium': $color-semantics-light-text-primary-medium,
        'positive-strong': $color-semantics-light-text-positive-strong,
        'negative-strong': $color-semantics-light-text-negative-strong,
        'notice-strong': $color-semantics-light-text-notice-strong,
        'universal-dark': $color-semantics-light-text-universal-dark,
        'universal-light': $color-semantics-light-text-universal-light,
        'primary-variant': $color-semantics-light-text-primary-variant
      ),
      'surface': (
        'level-1': $color-semantics-light-surface-level-1,
        'level-2': $color-semantics-light-surface-level-2,
        'level-3': $color-semantics-light-surface-level-3,
        'level-4': $color-semantics-light-surface-level-4
      ),
      'icon': (
        'neutral-strong': $color-semantics-light-icon-neutral-strong,
        'neutral-moderate': $color-semantics-light-icon-neutral-moderate,
        'neutral-medium': $color-semantics-light-icon-neutral-medium,
        'neutral-weak': $color-semantics-light-icon-neutral-weak,
        'neutral-inverse': $color-semantics-light-icon-neutral-inverse,
        'primary-strong': $color-semantics-light-icon-primary-strong,
        'primary-medium': $color-semantics-light-icon-primary-medium,
        'positive-strong': $color-semantics-light-icon-positive-strong,
        'notice-strong': $color-semantics-light-icon-notice-strong,
        'negative-strong': $color-semantics-light-icon-negative-strong,
        'universal-dark': $color-semantics-light-icon-universal-dark,
        'universal-light': $color-semantics-light-icon-universal-light,
        'primary-variant': $color-semantics-light-icon-primary-variant
      ),
      'border': (
        'neutral-strong': $color-semantics-light-border-neutral-strong,
        'neutral-medium': $color-semantics-light-border-neutral-medium,
        'neutral-weak': $color-semantics-light-border-neutral-weak,
        'neutral-inverse': $color-semantics-light-border-neutral-inverse,
        'primary-strong': $color-semantics-light-border-primary-strong,
        'primary-medium': $color-semantics-light-border-primary-medium,
        'positive-strong': $color-semantics-light-border-positive-strong,
        'notice-strong': $color-semantics-light-border-notice-strong,
        'negative-strong': $color-semantics-light-border-negative-strong,
        'offset-1-strong': $color-semantics-light-border-offset-1-strong,
        'offset-1-medium': $color-semantics-light-border-offset-1-medium,
        'offset-2-strong': $color-semantics-light-border-offset-2-strong,
        'offset-2-medium': $color-semantics-light-border-offset-2-medium,
        'primary-variant': $color-semantics-light-border-primary-variant
      ),
      'overlay': (
        'strong': $color-semantics-light-overlay-strong,
        'weak': $color-semantics-light-overlay-weak
      ),
      'brand': (
        'primary': $color-semantics-light-brand-primary,
        'secondary': $color-semantics-light-brand-secondary
      ),
      'button': (
        'background': (
          'pressed': (
            'primary': $color-semantics-light-button-background-pressed-primary,
            'secondary': $color-semantics-light-button-background-pressed-secondary,
            'tertiary': $color-semantics-light-button-background-pressed-tertiary,
            'tonal': $color-semantics-light-button-background-pressed-tonal
          )
        )
      ),
      'segmented-control': (
        'background': (
          'surface': $color-semantics-light-segmented-control-background-surface,
          'active': $color-semantics-light-segmented-control-background-active
        )
      ),
      'badge': (
        'icon': (
          'highlight': $color-semantics-light-badge-icon-highlight
        ),
        'background': (
          'highlight': $color-semantics-light-badge-background-highlight
        ),
        'text': (
          'highlight': $color-semantics-light-badge-text-highlight
        )
      ),
      'chips': (
        'background': (
          'offset': (
            'weak': $color-semantics-light-chips-background-offset-weak
          )
        ),
        'stroke': (
          'offset': (
            'weak': $color-semantics-light-chips-stroke-offset-weak
          )
        ),
        'text': (
          'disabled': (
            'weak': $color-semantics-light-chips-text-disabled-weak
          )
        ),
        'icon': (
          'weak': $color-semantics-light-chips-icon-weak
        )
      ),
      'switch': (
        'disable': (
          'thumb': $color-semantics-light-switch-disable-thumb
        )
      ),
      'pastel': (
        '01-strong': $color-semantics-light-pastel-01-strong,
        '01-weak': $color-semantics-light-pastel-01-weak,
        '02-strong': $color-semantics-light-pastel-02-strong,
        '02-weak': $color-semantics-light-pastel-02-weak,
        '03-strong': $color-semantics-light-pastel-03-strong,
        '03-weak': $color-semantics-light-pastel-03-weak,
        '04-strong': $color-semantics-light-pastel-04-strong,
        '04-weak': $color-semantics-light-pastel-04-weak,
        '05-strong': $color-semantics-light-pastel-05-strong,
        '05-weak': $color-semantics-light-pastel-05-weak,
        '06-strong': $color-semantics-light-pastel-06-strong,
        '06-weak': $color-semantics-light-pastel-06-weak,
        '07-strong': $color-semantics-light-pastel-07-strong,
        '07-weak': $color-semantics-light-pastel-07-weak,
        '08-strong': $color-semantics-light-pastel-08-strong,
        '08-weak': $color-semantics-light-pastel-08-weak,
        '09-strong': $color-semantics-light-pastel-09-strong,
        '09-weak': $color-semantics-light-pastel-09-weak,
        '10-strong': $color-semantics-light-pastel-10-strong,
        '10-weak': $color-semantics-light-pastel-10-weak,
        '11-strong': $color-semantics-light-pastel-11-strong,
        '11-weak': $color-semantics-light-pastel-11-weak,
        '12-strong': $color-semantics-light-pastel-12-strong,
        '12-weak': $color-semantics-light-pastel-12-weak
      )
    ),
    'dark': (
      'background': (
        'primary-strong': $color-semantics-dark-background-primary-strong,
        'primary-medium': $color-semantics-dark-background-primary-medium,
        'primary-weak': $color-semantics-dark-background-primary-weak,
        'negative-strong': $color-semantics-dark-background-negative-strong,
        'negative-weak': $color-semantics-dark-background-negative-weak,
        'notice-strong': $color-semantics-dark-background-notice-strong,
        'notice-weak': $color-semantics-dark-background-notice-weak,
        'positive-strong': $color-semantics-dark-background-positive-strong,
        'positive-weak': $color-semantics-dark-background-positive-weak,
        'offset-1-strong': $color-semantics-dark-background-offset-1-strong,
        'offset-1-medium': $color-semantics-dark-background-offset-1-medium,
        'offset-1-weak': $color-semantics-dark-background-offset-1-weak,
        'offset-2-strong': $color-semantics-dark-background-offset-2-strong,
        'offset-2-medium': $color-semantics-dark-background-offset-2-medium,
        'offset-2-weak': $color-semantics-dark-background-offset-2-weak,
        'neutral-strong': $color-semantics-dark-background-neutral-strong,
        'neutral-medium': $color-semantics-dark-background-neutral-medium,
        'neutral-weak': $color-semantics-dark-background-neutral-weak,
        'neutral-inverse': $color-semantics-dark-background-neutral-inverse,
        'universal-light': $color-semantics-dark-background-universal-light,
        'universal-dark': $color-semantics-dark-background-universal-dark
      ),
      'text': (
        'neutral-strong': $color-semantics-dark-text-neutral-strong,
        'neutral-moderate': $color-semantics-dark-text-neutral-moderate,
        'neutral-medium': $color-semantics-dark-text-neutral-medium,
        'neutral-weak': $color-semantics-dark-text-neutral-weak,
        'neutral-inverse': $color-semantics-dark-text-neutral-inverse,
        'primary-strong': $color-semantics-dark-text-primary-strong,
        'primary-medium': $color-semantics-dark-text-primary-medium,
        'positive-strong': $color-semantics-dark-text-positive-strong,
        'negative-strong': $color-semantics-dark-text-negative-strong,
        'notice-strong': $color-semantics-dark-text-notice-strong,
        'universal-dark': $color-semantics-dark-text-universal-dark,
        'universal-light': $color-semantics-dark-text-universal-light,
        'primary-variant': $color-semantics-dark-text-primary-variant
      ),
      'surface': (
        'level-1': $color-semantics-dark-surface-level-1,
        'level-2': $color-semantics-dark-surface-level-2,
        'level-3': $color-semantics-dark-surface-level-3,
        'level-4': $color-semantics-dark-surface-level-4
      ),
      'icon': (
        'neutral-strong': $color-semantics-dark-icon-neutral-strong,
        'neutral-moderate': $color-semantics-dark-icon-neutral-moderate,
        'neutral-medium': $color-semantics-dark-icon-neutral-medium,
        'neutral-weak': $color-semantics-dark-icon-neutral-weak,
        'neutral-inverse': $color-semantics-dark-icon-neutral-inverse,
        'primary-strong': $color-semantics-dark-icon-primary-strong,
        'primary-medium': $color-semantics-dark-icon-primary-medium,
        'positive-strong': $color-semantics-dark-icon-positive-strong,
        'notice-strong': $color-semantics-dark-icon-notice-strong,
        'negative-strong': $color-semantics-dark-icon-negative-strong,
        'universal-dark': $color-semantics-dark-icon-universal-dark,
        'universal-light': $color-semantics-dark-icon-universal-light,
        'primary-variant': $color-semantics-dark-icon-primary-variant
      ),
      'border': (
        'neutral-strong': $color-semantics-dark-border-neutral-strong,
        'neutral-medium': $color-semantics-dark-border-neutral-medium,
        'neutral-weak': $color-semantics-dark-border-neutral-weak,
        'neutral-inverse': $color-semantics-dark-border-neutral-inverse,
        'primary-strong': $color-semantics-dark-border-primary-strong,
        'primary-medium': $color-semantics-dark-border-primary-medium,
        'positive-strong': $color-semantics-dark-border-positive-strong,
        'notice-strong': $color-semantics-dark-border-notice-strong,
        'negative-strong': $color-semantics-dark-border-negative-strong,
        'offset-1-strong': $color-semantics-dark-border-offset-1-strong,
        'offset-1-medium': $color-semantics-dark-border-offset-1-medium,
        'offset-2-strong': $color-semantics-dark-border-offset-2-strong,
        'offset-2-medium': $color-semantics-dark-border-offset-2-medium,
        'primary-variant': $color-semantics-dark-border-primary-variant
      ),
      'overlay': (
        'strong': $color-semantics-dark-overlay-strong,
        'weak': $color-semantics-dark-overlay-weak
      ),
      'pastel': (
        '01-strong': $color-semantics-dark-pastel-01-strong,
        '01-weak': $color-semantics-dark-pastel-01-weak,
        '02-strong': $color-semantics-dark-pastel-02-strong,
        '02-weak': $color-semantics-dark-pastel-02-weak,
        '03-strong': $color-semantics-dark-pastel-03-strong,
        '03-weak': $color-semantics-dark-pastel-03-weak,
        '04-strong': $color-semantics-dark-pastel-04-strong,
        '04-weak': $color-semantics-dark-pastel-04-weak,
        '05-strong': $color-semantics-dark-pastel-05-strong,
        '05-weak': $color-semantics-dark-pastel-05-weak,
        '06-strong': $color-semantics-dark-pastel-06-strong,
        '06-weak': $color-semantics-dark-pastel-06-weak,
        '07-strong': $color-semantics-dark-pastel-07-strong,
        '07-weak': $color-semantics-dark-pastel-07-weak,
        '08-strong': $color-semantics-dark-pastel-08-strong,
        '08-weak': $color-semantics-dark-pastel-08-weak,
        '09-strong': $color-semantics-dark-pastel-09-strong,
        '09-weak': $color-semantics-dark-pastel-09-weak,
        '10-strong': $color-semantics-dark-pastel-10-strong,
        '10-weak': $color-semantics-dark-pastel-10-weak,
        '11-strong': $color-semantics-dark-pastel-11-strong,
        '11-weak': $color-semantics-dark-pastel-11-weak,
        '12-strong': $color-semantics-dark-pastel-12-strong,
        '12-weak': $color-semantics-dark-pastel-12-weak
      ),
      'brand': (
        'primary': $color-semantics-dark-brand-primary,
        'secondary': $color-semantics-dark-brand-secondary
      ),
      'button': (
        'background': (
          'pressed': (
            'primary': $color-semantics-dark-button-background-pressed-primary,
            'secondary': $color-semantics-dark-button-background-pressed-secondary,
            'tertiary': $color-semantics-dark-button-background-pressed-tertiary,
            'tonal': $color-semantics-dark-button-background-pressed-tonal
          )
        )
      ),
      'segmented-control': (
        'background': (
          'surface': $color-semantics-dark-segmented-control-background-surface,
          'active': $color-semantics-dark-segmented-control-background-active
        )
      ),
      'badge': (
        'icon': (
          'highlight': $color-semantics-dark-badge-icon-highlight
        ),
        'background': (
          'highlight': $color-semantics-dark-badge-background-highlight
        ),
        'text': (
          'highlight': $color-semantics-dark-badge-text-highlight
        )
      ),
      'chips': (
        'background': (
          'offset': (
            'weak': $color-semantics-dark-chips-background-offset-weak
          )
        ),
        'stroke': (
          'offset': (
            'weak': $color-semantics-dark-chips-stroke-offset-weak
          )
        ),
        'text': (
          'disabled': (
            'weak': $color-semantics-dark-chips-text-disabled-weak
          )
        ),
        'icon': (
          'weak': $color-semantics-dark-chips-icon-weak
        )
      ),
      'switch': (
        'disable': (
          'thumb': $color-semantics-dark-switch-disable-thumb
        )
      )
    )
  )
);

`})})]})}function V(n={}){const{wrapper:t}={...y(),...n.components};return t?e.jsx(t,{...n,children:e.jsx($,{...n})}):$(n)}const z={title:"PODS Colors/Colors",component:h,parameters:{docs:{page:V}}},R=n=>e.jsx(h,{...n}),u=R.bind({});var p,w,v;u.parameters={...u.parameters,docs:{...(p=u.parameters)==null?void 0:p.docs,source:{originalSource:"args => <Colors {...args} />",...(v=(w=u.parameters)==null?void 0:w.docs)==null?void 0:v.source}}};const W=["Default"];export{u as Default,W as __namedExportsOrder,z as default};
