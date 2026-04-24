import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{C as t}from"./Card-DftyS1bX.js";import{g as x}from"./utils-Bj5k7orJ.js";import"./iframe-D-eDQpsI.js";import"./preload-helper-Dp1pzeXC.js";import"./utils-DeMylK9-.js";const y="_pageWash_bzqlo_19",S="_podsSectionTile_bzqlo_28",n={pageWash:y,podsSectionTile:S},{action:C}=__STORYBOOK_MODULE_ACTIONS__,f="\n### PODS layout rules (`.cursor/design.mdc`)\n\nReference **§8** (composition), **§9** (shell inset vs component roots), and **§11** (screen layout — card sections).\n\n| Topic | Rule |\n|-------|------|\n| **Padding** | Default shell uses **`padding-horizontal-3xl` / `vertical-3xl`** (`Card.module.scss`). Use **compact** top/bottom (**`unit-2`**) only for **list / row-stack** cards so row chrome is not doubled. |\n| **Radius (product)** | Section cards on neutral washes: **`number-semantics.radius.3xl`** — override via **`customClass`** (see **Section tile on page wash**). The library default is still **`radius-l`** on **`cardWrapper`**. |\n| **Border** | Default: **`1px` `--border-neutral-weak`**. On a **page wash** (`--surface-level-4`), **borderless** tiles use **fill + radius** only — **`border: none`** on **`customClass`** (§11 *Card — borderless section tiles on wash*). |\n| **Inset** | **Card** often **owns** inner horizontal inset; strip duplicate **ListItem** / **TextField** gutters when the card is the inset owner (§11 *Avoid double padding*). |\n| **Section chrome** | **SectionHeader** for the section label usually stays **outside** the card; avoid duplicating the screen H1 (§11 *Section titles*). |\n| **Lists** | Last **ListItem**: **`separator={false}`** or **`separator={index < length - 1}`** (§11 *List row dividers*). |\n",L={title:"PODS Components/Card",component:t,parameters:{docs:{description:{component:`${x("https://www.figma.com/design/rNVXA509yoVaGFQctML3JS/Components?node-id=255-2199&t=WP7dIHNEohJG5iLp-0")}${f}`}}}},v=r=>e.jsx(t,{...r,onClick:()=>{C("onClick")()},children:e.jsxs("div",{style:{textAlign:"center",color:"var(--text-neutral-strong)"},children:[e.jsx("h1",{style:{margin:0},children:"Card Heading"}),e.jsx("section",{children:"Card Body"})]})}),s=v.bind({}),b=r=>e.jsx("div",{className:n.pageWash,children:e.jsx(t,{...r,customClass:[n.podsSectionTile,r.customClass].filter(Boolean).join(" "),onClick:()=>{C("onClick")()},children:e.jsxs("div",{style:{textAlign:"center",color:"var(--text-neutral-strong)"},children:[e.jsx("h1",{style:{margin:0,fontSize:"1.125rem"},children:"Section tile"}),e.jsxs("p",{style:{margin:"0.5rem 0 0",color:"var(--text-neutral-moderate)"},children:["§11 pattern: ",e.jsx("code",{children:"radius-3xl"}),", no border, ",e.jsx("code",{children:"surface-level-1"})," on"," ",e.jsx("code",{children:"surface-level-4"})," wash."]})]})})}),o=b.bind({});var a,i,l,c,d;s.parameters={...s.parameters,docs:{...(a=s.parameters)==null?void 0:a.docs,source:{originalSource:`args => <Card {...args} onClick={() => {
  action("onClick")();
}}>
    <div style={{
    textAlign: "center",
    color: "var(--text-neutral-strong)"
  }}>
      <h1 style={{
      margin: 0
    }}>Card Heading</h1>
      <section>Card Body</section>
    </div>
  </Card>`,...(l=(i=s.parameters)==null?void 0:i.docs)==null?void 0:l.source},description:{story:"Library default: \\`border-neutral-weak\\` hairline and \\`radius-l\\` on \\`cardWrapper\\`. Product screens often override per §11 (see **Section tile on page wash**).",...(d=(c=s.parameters)==null?void 0:c.docs)==null?void 0:d.description}}};var p,m,u,h,g;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`args => <div className={storyStyles.pageWash}>
    <Card {...args} customClass={[storyStyles.podsSectionTile, args.customClass].filter(Boolean).join(" ")} onClick={() => {
    action("onClick")();
  }}>
      <div style={{
      textAlign: "center",
      color: "var(--text-neutral-strong)"
    }}>
        <h1 style={{
        margin: 0,
        fontSize: "1.125rem"
      }}>Section tile</h1>
        <p style={{
        margin: "0.5rem 0 0",
        color: "var(--text-neutral-moderate)"
      }}>
          §11 pattern: <code>radius-3xl</code>, no border, <code>surface-level-1</code> on{" "}
          <code>surface-level-4</code> wash.
        </p>
      </div>
    </Card>
  </div>`,...(u=(m=o.parameters)==null?void 0:m.docs)==null?void 0:u.source},description:{story:"§11 **Card corner radius** + **borderless section tiles on page wash** — recommended for category hubs, grouped content, and list bodies on \\`--surface-level-4\\`.",...(g=(h=o.parameters)==null?void 0:h.docs)==null?void 0:g.description}}};const D=["Default","SectionTileOnPageWash"];export{s as Default,o as SectionTileOnPageWash,D as __namedExportsOrder,L as default};
