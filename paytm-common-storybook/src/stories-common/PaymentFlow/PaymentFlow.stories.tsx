import React, { useState } from "react";
import type { Meta, StoryFn } from "@storybook/react";
import { action } from "storybook/actions";

import { getFigmaLinkHTML } from "../utils";
import PaymentFlowEnterAmount from "./PaymentFlowEnterAmount";
import PaymentFlowInstrumentSheet from "./PaymentFlowInstrumentSheet";
import PaymentFlowProtectOverlay from "./PaymentFlowProtectOverlay";

const figmaUrl =
  "https://www.figma.com/design/eIa5DhxECirZ91M0nC0p6s/%F0%9F%8F%88-Cursor-DS_Setup?node-id=298-17953&t=MMYrMCblwrGGlDQI-1";
const overlayFigmaUrl =
  "https://www.figma.com/design/eIa5DhxECirZ91M0nC0p6s/%F0%9F%8F%88-Cursor-DS_Setup?node-id=329-34953&m=dev";
const instrumentSheetFigmaUrl =
  "https://www.figma.com/design/eIa5DhxECirZ91M0nC0p6s/%F0%9F%8F%88-Cursor-DS_Setup?node-id=354-37932&m=dev";

export default {
  title: "PODS Vertical flows/Payments/Payment flow",
  component: PaymentFlowEnterAmount,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
${getFigmaLinkHTML(figmaUrl, "Cursor DS Setup — Payment flow / Enter amount (298:17953)")}
<h4 style="padding-top:10px;margin-top:0px">Intent</h4>
<p>User verifies the payee and enters the payment amount before proceeding in the payment flow.</p>
<h4 style="padding-top:10px;margin-top:0px">Fidelity</h4>
<ul>
<li>Matches the Figma layout with the top navigation row, initials avatar, verified payee block, centered amount section, add-message chip, full-width proceed CTA, and custom 4-row keypad.</li>
<li>Reuses PODS Avatar and Button where they map directly, and uses exported Figma assets for the verified badge and delete-key glyph.</li>
</ul>
`,
      },
    },
  },
} as Meta<typeof PaymentFlowEnterAmount>;

const storyShell = (child: React.ReactNode) => (
  <div
    style={{
      margin: "0 auto",
      width: "100%",
      maxWidth: 376,
      minHeight: "100vh",
      boxSizing: "border-box",
      background: "var(--surface-level-1)",
    }}
  >
    {child}
  </div>
);

export const EnterAmount: StoryFn = () =>
  storyShell(<PaymentFlowFlowStory />);

export const OverlayOnly: StoryFn = () =>
  storyShell(
    <div style={{ position: "relative", minHeight: "100vh" }}>
      <PaymentFlowProtectOverlay
        onClose={action("dismiss overlay")}
        onCancel={action("cancel payment")}
        onDoubleCheck={action("double check with Amit")}
      />
    </div>,
  );

OverlayOnly.parameters = {
  docs: {
    description: {
      story: getFigmaLinkHTML(
        overlayFigmaUrl,
        "Cursor DS Setup — Payment flow / Protect overlay (329:34953)",
      ),
    },
  },
};

export const InstrumentSheet: StoryFn = () =>
  storyShell(
    <div style={{ position: "relative", minHeight: "100vh" }}>
      <PaymentFlowEnterAmount
        onBack={action("back")}
        onMore={action("more options")}
        onAddMessage={action("add message")}
        onProceed={action("proceed")}
      />
      <PaymentFlowInstrumentSheet
        onPay={action("pay securely")}
        onCheckBalance={(instrument) => action("check balance")(instrument)}
        onLinkBankAccount={action("link new bank account")}
        onAddCard={action("add card")}
      />
    </div>,
  );

InstrumentSheet.parameters = {
  docs: {
    description: {
      story: getFigmaLinkHTML(
        instrumentSheetFigmaUrl,
        "Cursor DS Setup — Payment flow / Instrument sheet (354:37932)",
      ),
    },
  },
};

const PaymentFlowFlowStory: React.FC = () => {
  const [showOverlay, setShowOverlay] = useState(false);

  return (
    <div style={{ position: "relative", minHeight: "100vh" }}>
      <PaymentFlowEnterAmount
        onBack={action("back")}
        onMore={action("more options")}
        onAddMessage={action("add message")}
        onProceed={() => {
          action("proceed")();
          setShowOverlay(true);
        }}
      />

      {showOverlay ? (
        <PaymentFlowProtectOverlay
          onClose={() => setShowOverlay(false)}
          onCancel={() => setShowOverlay(false)}
          onDoubleCheck={action("double check with Amit")}
        />
      ) : null}
    </div>
  );
};
