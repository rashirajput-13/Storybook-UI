import React from "react";

import Button from "../../pods-components/Button/Button";
import { ReactComponent as CloseIcon } from "../../assets/ultra-icons/system/nav/close.svg";
import { ReactComponent as PhoneFillIcon } from "../../assets/ultra-icons/system/social/phone_fill.svg";
import { ReactComponent as PendingThemedIcon } from "../../assets/ultra-icons/system/status/pending_themed.svg";
import {
  PpFooterArt,
  type ActivationDoubleCheckerThemeMode,
} from "../ActivationDoubleChecker/ActivationDoubleCheckerThemeArt";

import paytmHeaderLogo from "../ActivationDoubleChecker/story-assets/paytm-header-logo@2x.png";
import papaAvatarImg from "../TrustedContact/story-assets/trusted-contact-papa-avatar.png";

import s from "./ApprovalFlow.module.scss";

export interface ApprovalFlowProps {
  onClose?: () => void;
  onCall?: () => void;
  onAllowPayment?: () => void;
  onDecline?: () => void;
  requesterName?: string;
  requesterPhone?: string;
  requestExpiresLabel?: string;
  recipientName?: string;
  amount?: string;
  warningLabel?: string;
  themeMode?: ActivationDoubleCheckerThemeMode;
}

const ApprovalFlow: React.FC<ApprovalFlowProps> = ({
  onClose,
  onCall,
  onAllowPayment,
  onDecline,
  requesterName = "Papa",
  requesterPhone = "098100 98100",
  requestExpiresLabel = "Request expires in 5:00",
  recipientName = "Aakash Sinha",
  amount = "₹30,000",
  warningLabel = "Aakash sinha is not saved in Papa’s contacts",
  themeMode = "light",
}) => {
  return (
    <div className={s.root} data-testid="approval-flow-screen">
      <header className={s.header}>
        <img
          src={paytmHeaderLogo}
          alt="Paytm"
          className={s.logo}
          width={75}
          height={23}
        />
        <button
          type="button"
          aria-label="Close"
          className={s.closeBtn}
          onClick={onClose}
        >
          <CloseIcon aria-hidden />
        </button>
      </header>

      <main className={s.main}>
        <section className={s.heroCopy}>
          <h1 className={s.title}>
            {requesterName} wants you to{" "}
            <span className={s.titleHighlight}>Double Check</span> this
            payments
          </h1>
          <div className={s.expiryPill}>{requestExpiresLabel}</div>
        </section>

        <section className={s.requestCard}>
          <div className={s.requestHeader}>
            <div className={s.requestIdentity}>
              <div className={s.avatarWrap}>
                <img
                  src={papaAvatarImg}
                  alt=""
                  className={s.avatarImg}
                  width={48}
                  height={48}
                />
              </div>

              <div className={s.requestMeta}>
                <span className={s.requestEyebrow}>Verification Request from</span>
                <span className={s.requestName}>{requesterName}</span>
                <span className={s.requestPhone}>{requesterPhone}</span>
              </div>
            </div>

            <button
              type="button"
              aria-label={`Call ${requesterName}`}
              className={s.callBtn}
              onClick={onCall}
            >
              <PhoneFillIcon aria-hidden />
            </button>
          </div>
        </section>

        <section className={s.reviewCard}>
          <div className={s.reviewRows}>
            <div className={s.reviewRow}>
              <span className={s.reviewLabel}>Sending money to</span>
              <span className={s.reviewValue}>{recipientName}</span>
            </div>
            <div className={s.reviewRow}>
              <span className={s.reviewLabel}>Amount</span>
              <span className={s.reviewValue}>{amount}</span>
            </div>
          </div>

          <div className={s.actions}>
            <Button
              type="filled"
              size="large"
              label="Allow Payment"
              onClick={onAllowPayment}
              customClass={s.allowAction}
            />
            <Button
              type="filled"
              size="large"
              label="Looks Risky. Decline!"
              onClick={onDecline}
              customClass={s.declineAction}
            />
          </div>
        </section>

        <div className={s.warningRow}>
          <PendingThemedIcon aria-hidden className={s.warningIcon} />
          <span className={s.warningText}>{warningLabel}</span>
        </div>
      </main>

      <footer className={s.footer}>
        <PpFooterArt themeMode={themeMode} className={s.footerImg} />
      </footer>
    </div>
  );
};

export default ApprovalFlow;
