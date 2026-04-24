import React, { useEffect } from "react";

import successTickerImg from "../TrustedContact/story-assets/trusted-contact-accepted-ticker.svg";

import s from "./ApprovalPaymentAllowed.module.scss";

export interface ApprovalPaymentAllowedProps {
  requesterName?: string;
  autoAdvanceMs?: number;
  onAutoAdvance?: () => void;
}

const ApprovalPaymentAllowed: React.FC<ApprovalPaymentAllowedProps> = ({
  requesterName = "papa",
  autoAdvanceMs,
  onAutoAdvance,
}) => {
  useEffect(() => {
    if (!autoAdvanceMs || !onAutoAdvance) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      onAutoAdvance();
    }, autoAdvanceMs);

    return () => window.clearTimeout(timeoutId);
  }, [autoAdvanceMs, onAutoAdvance]);

  return (
    <div className={s.root} data-testid="approval-payment-allowed-screen">
      <div className={s.tickerWrap} aria-hidden>
        <img
          src={successTickerImg}
          alt=""
          className={s.tickerImg}
          width={271}
          height={271}
        />
      </div>

      <div className={s.copy}>
        <p className={s.eyebrow}>Payment Allowed</p>
        <h1 className={s.title}>
          You have allowed {requesterName}&rsquo;s Payment request
        </h1>
      </div>
    </div>
  );
};

export default ApprovalPaymentAllowed;
