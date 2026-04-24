import React, { useState } from "react";
import type { Meta, StoryFn } from "@storybook/react";
import { action } from "storybook/actions";

import { getFigmaLinkHTML } from "../utils";
import TrustedContact from "./TrustedContact";
import TrustedContactAccepted from "./TrustedContactAccepted";
import TrustedContactShareable from "./TrustedContactShareable";

const figmaUrl =
  "https://www.figma.com/design/eIa5DhxECirZ91M0nC0p6s/%F0%9F%8F%88-Cursor-DS_Setup?node-id=296-7035&m=dev";
const figmaAcceptedUrl =
  "https://www.figma.com/design/eIa5DhxECirZ91M0nC0p6s/%F0%9F%8F%88-Cursor-DS_Setup?node-id=296-9949&m=dev";
const figmaShareableUrl =
  "https://www.figma.com/design/eIa5DhxECirZ91M0nC0p6s/%F0%9F%8F%88-Cursor-DS_Setup?node-id=296-8253&m=dev";

export default {
  title: "PODS Vertical flows/Payments/Trusted contact",
  component: TrustedContact,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
${getFigmaLinkHTML(figmaUrl, "Cursor DS Setup — Trusted contact screen (296:7035)")}
${getFigmaLinkHTML(figmaAcceptedUrl, "Cursor DS Setup — Invitation accepted (296:9949)")}
${getFigmaLinkHTML(figmaShareableUrl, "Cursor DS Setup — Double Checker sharable (296:8253)")}
<h4 style="padding-top:10px;margin-top:0px">Intent</h4>
<p>Trusted contact accepts the request, sees the confirmation screen, then automatically moves to the shareable Double Check education screen.</p>
<h4 style="padding-top:10px;margin-top:0px">Fidelity</h4>
<ul>
<li>Matches the Figma frame structure: status bar, centered Paytm logo, hero title/pill, request card, helper panel, and PP footer.</li>
<li>Uses the exported Figma avatar and helper illustration assets for the exact visual treatment.</li>
<li>The primary CTA transitions to the green accepted-state confirmation screen and auto-advances after 5 seconds to the shareable follow-up screen.</li>
</ul>
`,
      },
    },
  },
} as Meta<typeof TrustedContact>;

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

const TrustedContactFlow: React.FC = () => {
  const [phase, setPhase] = useState<"invite" | "accepted" | "shareable">(
    "invite",
  );

  if (phase === "shareable") {
    return storyShell(
      <TrustedContactShareable
        onBack={() => setPhase("accepted")}
        onShare={action("spread the word")}
      />,
    );
  }

  if (phase === "accepted") {
    return storyShell(
      <TrustedContactAccepted
        autoAdvanceMs={5000}
        onAutoAdvance={() => setPhase("shareable")}
      />,
    );
  }

  return storyShell(
    <TrustedContact
      onClose={action("close")}
      onAgree={() => {
        action("agree to double check")();
        setPhase("accepted");
      }}
      onDecline={action("decline")}
      onCall={action("call requester")}
    />,
  );
};

const TrustedContactFlowAcceptedOnly: React.FC = () => {
  const [phase, setPhase] = useState<"accepted" | "shareable">("accepted");

  if (phase === "shareable") {
    return <TrustedContactShareable onShare={action("spread the word")} />;
  }

  return (
    <TrustedContactAccepted
      autoAdvanceMs={5000}
      onAutoAdvance={() => setPhase("shareable")}
    />
  );
};

export const Default: StoryFn = () => <TrustedContactFlow />;

export const AcceptedOnly: StoryFn = () =>
  storyShell(<TrustedContactFlowAcceptedOnly />);

export const ShareableOnly: StoryFn = () =>
  storyShell(
    <TrustedContactShareable
      onBack={action("back")}
      onShare={action("spread the word")}
    />,
  );
