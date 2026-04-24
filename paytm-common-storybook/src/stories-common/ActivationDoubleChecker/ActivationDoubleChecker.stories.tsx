import React from "react";
import type { Meta, StoryFn } from "@storybook/react";
import { action } from "storybook/actions";

import { getFigmaLinkHTML } from "../utils";
import ActivationDoubleChecker from "./ActivationDoubleChecker";
import ActivationDoubleCheckerFlow from "./ActivationDoubleCheckerFlow";
import ContactPickerDoubleChecker from "./ContactPickerDoubleChecker";
import RequestDoubleChecker from "./RequestDoubleChecker";

const figmaUrl =
  "https://www.figma.com/design/eIa5DhxECirZ91M0nC0p6s/%F0%9F%8F%88-DS_Setup?node-id=233-11150&m=dev";
const figmaUrlStep2 =
  "https://www.figma.com/design/eIa5DhxECirZ91M0nC0p6s/%F0%9F%8F%88-DS_Setup?node-id=233-12379&m=dev";
const figmaUrlStep3 =
  "https://www.figma.com/design/eIa5DhxECirZ91M0nC0p6s/%F0%9F%8F%88-DS_Setup?node-id=233-16122&m=dev";
const figmaUrlStep4 =
  "https://www.figma.com/design/eIa5DhxECirZ91M0nC0p6s/%F0%9F%8F%88-DS_Setup?node-id=233-17372&m=dev";
const figmaUrlPicker =
  "https://www.figma.com/design/eIa5DhxECirZ91M0nC0p6s/%F0%9F%8F%88-DS_Setup?node-id=233-6735&m=dev";
const figmaUrlRequest =
  "https://www.figma.com/design/eIa5DhxECirZ91M0nC0p6s/%F0%9F%8F%88-DS_Setup?node-id=233-7318&m=dev";
const figmaUrlRequestWaiting =
  "https://www.figma.com/design/eIa5DhxECirZ91M0nC0p6s/%F0%9F%8F%88-DS_Setup?node-id=258-2299&m=dev";

export default {
  title: "PODS Vertical flows/Payments/Activation double checker",
  component: ActivationDoubleChecker,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
${getFigmaLinkHTML(figmaUrl, "DS Setup — Screen 101 / Step 1 (233:11150)")}
${getFigmaLinkHTML(figmaUrlStep2, "DS Setup — Screen 102 / Step 2 (233:12379)")}
${getFigmaLinkHTML(figmaUrlStep3, "DS Setup — Screen 103 / Step 3 (233:16122)")}
${getFigmaLinkHTML(figmaUrlStep4, "DS Setup — Screen 104 / Step 4 (233:17372)")}
${getFigmaLinkHTML(figmaUrlPicker, "DS Setup — Screen 105 / Contact Picker (233:6735)")}
${getFigmaLinkHTML(figmaUrlRequest, "DS Setup — Screen 106 / Request (233:7318)")}
${getFigmaLinkHTML(figmaUrlRequestWaiting, "DS Setup — Screen 107 / Request sent — waiting (258:2299)")}
<h4 style="padding-top:10px;margin-top:0px">Intent</h4>
<p>Four-step activation carousel → contact picker → request confirmation. Full end-to-end Double Check activation flow.</p>
<h4 style="padding-top:10px;margin-top:0px">Interaction</h4>
<ul>
<li><strong>Swipe left/right</strong> — navigate carousel steps 1–4</li>
<li><strong>Activate Double Check</strong> CTA — slides in contact picker from the right</li>
<li><strong>Tap a suggestion/contact</strong> — slides in the request screen (Screen 106)</li>
<li><strong>Send Request</strong> — opens the waiting screen (Screen 107); back returns to Screen 106</li>
<li><strong>Back</strong> — navigates back through screens</li>
</ul>
`,
      },
    },
  },
} as Meta<typeof ActivationDoubleChecker>;

const storyShell = (child: React.ReactNode) => (
  <div
    style={{
      margin: "0 auto",
      width: "100%",
      maxWidth: 376,
      minHeight: "100vh",
      boxSizing: "border-box",
      background: "var(--surface-level-4)",
    }}
  >
    {child}
  </div>
);

export const Default: StoryFn = () => (
  <ActivationDoubleCheckerFlow
    onLogStep1Back={action("back")}
    onSendRequest={action("send request")}
  />
);
Default.storyName = "Activation Flow (swipe)";

export const Step1Only: StoryFn = () =>
  storyShell(
    <ActivationDoubleChecker
      step={1}
      onBack={action("back")}
      onActivate={action("activate double check")}
    />,
  );
Step1Only.storyName = "Step 1 — Intro";

export const Step2Only: StoryFn = () =>
  storyShell(
    <ActivationDoubleChecker
      step={2}
      onBack={action("back")}
      onActivate={action("activate double check")}
    />,
  );
Step2Only.storyName = "Step 2 — Double Check";

export const Step3Only: StoryFn = () =>
  storyShell(
    <ActivationDoubleChecker
      step={3}
      onBack={action("back")}
      onActivate={action("activate double check")}
    />,
  );
Step3Only.storyName = "Step 3 — Trusted Contact";

export const Step4Only: StoryFn = () =>
  storyShell(
    <ActivationDoubleChecker
      step={4}
      onBack={action("back")}
      onActivate={action("activate double check")}
    />,
  );
Step4Only.storyName = "Step 4 — Regular Payments";

export const ContactPickerOnly: StoryFn = () =>
  storyShell(
    <ContactPickerDoubleChecker
      onBack={action("back")}
      onSelectContact={action("select contact")}
    />,
  );
ContactPickerOnly.storyName = "Screen 105 — Contact Picker (isolated)";

export const RequestScreen: StoryFn = () =>
  storyShell(
    <RequestDoubleChecker
      contactName="Amit Beta"
      onBack={action("back")}
      onSendRequest={action("send request")}
    />,
  );
RequestScreen.storyName = "Screen 106 — Request Double Checker";

export const RequestWaitingScreen: StoryFn = () =>
  storyShell(
    <RequestDoubleChecker
      contactName="Amit Beta"
      initialPhase="waiting"
      countdownInitialSeconds={300}
      onBack={action("back")}
      onSendRequest={action("send request")}
      onCallContact={action("call contact")}
      onResendRequest={action("resend request")}
    />,
  );
RequestWaitingScreen.storyName = "Screen 107 — Waiting for acceptance";
