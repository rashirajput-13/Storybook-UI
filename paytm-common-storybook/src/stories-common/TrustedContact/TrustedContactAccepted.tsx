import React, { useEffect } from "react";

import acceptedTickerImg from "./story-assets/trusted-contact-accepted-ticker.svg";

import s from "./TrustedContactAccepted.module.scss";

export interface TrustedContactAcceptedProps {
  requesterName?: string;
  autoAdvanceMs?: number;
  onAutoAdvance?: () => void;
}

const TrustedContactAccepted: React.FC<TrustedContactAcceptedProps> = ({
  requesterName = "Papa",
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
    <div className={s.root} data-testid="trusted-contact-accepted-screen">
      <div className={s.tickerWrap} aria-hidden>
        <img
          src={acceptedTickerImg}
          alt=""
          className={s.tickerImg}
          width={271}
          height={271}
        />
      </div>

      <div className={s.copy}>
        <p className={s.eyebrow}>Invitation Accepted</p>
        <h1 className={s.title}>
          Now you are {requesterName}&rsquo;s Double Checker
        </h1>
      </div>
    </div>
  );
};

export default TrustedContactAccepted;
