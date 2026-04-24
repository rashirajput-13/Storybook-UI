import React from "react";
import type { Meta, StoryFn } from "@storybook/react";
import { action } from "storybook/actions";

import { getFigmaLinkHTML } from "../utils";
import Passbook from "./Passbook";

const figmaUrl =
  "https://www.figma.com/design/eIa5DhxECirZ91M0nC0p6s/%F0%9F%8F%88-Cursor-DS_Setup?node-id=359-2839&m=dev";

export default {
  title: "PODS Vertical flows/Payments/Passbook",
  component: Passbook,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
${getFigmaLinkHTML(figmaUrl, "Cursor DS Setup — Passbook (359:2839)")}
<h4 style="padding-top:10px;margin-top:0px">Intent</h4>
<p>User can check balances, browse portfolio items, and scan payment history from a single passbook screen.</p>
<h4 style="padding-top:10px;margin-top:0px">Fidelity</h4>
<ul>
<li>Uses the existing passbook story rasters and month-card rasters already prepared at 3x resolution.</li>
<li>Both horizontal card strips are actually scrollable in the screen, matching the Figma behavior.</li>
<li>Reuses PODS building blocks where they fit: Card, Button, Avatar, and the horizontal PassbookTileRow scroller.</li>
</ul>
`,
      },
    },
  },
} as Meta<typeof Passbook>;

const storyShell = (child: React.ReactNode) => (
  <div
    style={{
      margin: "0 auto",
      width: "100%",
      maxWidth: 376,
      minHeight: "100vh",
      boxSizing: "border-box",
      background: "var(--chips-background-offset-weak)",
    }}
  >
    {child}
  </div>
);

export const Default: StoryFn = () =>
  storyShell(
    <Passbook
      onInteract={(target) => action("passbook-interaction")(target)}
    />,
  );
