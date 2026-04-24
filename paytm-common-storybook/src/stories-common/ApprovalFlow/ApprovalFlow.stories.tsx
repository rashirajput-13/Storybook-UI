import React, { useState } from "react";
import type { Meta, StoryFn } from "@storybook/react";
import { action } from "storybook/actions";

import { getFigmaLinkHTML } from "../utils";
import ApprovalFlow from "./ApprovalFlow";
import ApprovalPaymentAllowed from "./ApprovalPaymentAllowed";
import ApprovalShareable from "./ApprovalShareable";

const figmaUrl =
  "https://www.figma.com/design/eIa5DhxECirZ91M0nC0p6s/%F0%9F%8F%88-Cursor-DS_Setup?node-id=355-42341&m=dev";
const figmaAllowedUrl =
  "https://www.figma.com/design/eIa5DhxECirZ91M0nC0p6s/%F0%9F%8F%88-Cursor-DS_Setup?node-id=356-44920&m=dev";
const figmaShareableUrl =
  "https://www.figma.com/design/eIa5DhxECirZ91M0nC0p6s/%F0%9F%8F%88-Cursor-DS_Setup?node-id=356-44943&m=dev";

export default {
  title: "PODS Vertical flows/Payments/Approval flow",
  component: ApprovalFlow,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
${getFigmaLinkHTML(figmaUrl, "Cursor DS Setup — Approval flow / Approval screen (355:42341)")}
${getFigmaLinkHTML(figmaAllowedUrl, "Cursor DS Setup — Payment allowed success state (356:44920)")}
${getFigmaLinkHTML(figmaShareableUrl, "Cursor DS Setup — Approval shareable follow-up (356:44943)")}
<h4 style="padding-top:10px;margin-top:0px">Intent</h4>
<p>User reviews a risky payment request on behalf of a trusted contact and can either allow the payment or decline it.</p>
<h4 style="padding-top:10px;margin-top:0px">Fidelity</h4>
<ul>
<li>Matches the Figma structure with the Paytm header, double-check title, expiry pill, requester card, recipient/amount summary card, warning note, and bottom PP footer.</li>
<li>On allow-payment, the flow transitions to the green Figma success screen with the centered ticker and confirmation copy.</li>
<li>That success state then advances to the shareable Double Check education screen with the hero artwork, badge, spread CTA, and PP footer.</li>
<li>Reuses PODS Button, shared PP footer art, and existing payment assets from nearby flows.</li>
</ul>
`,
      },
    },
  },
} as Meta<typeof ApprovalFlow>;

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

const ApprovalFlowSequence: React.FC = () => {
  const [phase, setPhase] = useState<"review" | "allowed" | "shareable">(
    "review",
  );

  if (phase === "shareable") {
    return storyShell(
      <ApprovalShareable
        onBack={() => setPhase("allowed")}
        onShare={action("spread the word")}
      />,
    );
  }

  if (phase === "allowed") {
    return storyShell(
      <ApprovalPaymentAllowed
        autoAdvanceMs={5000}
        onAutoAdvance={() => setPhase("shareable")}
      />,
    );
  }

  return storyShell(
    <ApprovalFlow
      onClose={action("close")}
      onCall={action("call papa")}
      onAllowPayment={() => {
        action("allow payment")();
        setPhase("allowed");
      }}
      onDecline={action("looks risky decline")}
    />,
  );
};

export const Default: StoryFn = () => <ApprovalFlowSequence />;

export const PaymentAllowedOnly: StoryFn = () =>
  storyShell(
    <ApprovalPaymentAllowed />,
  );

export const ShareableOnly: StoryFn = () =>
  storyShell(
    <ApprovalShareable
      onBack={action("back")}
      onShare={action("spread the word")}
    />,
  );
