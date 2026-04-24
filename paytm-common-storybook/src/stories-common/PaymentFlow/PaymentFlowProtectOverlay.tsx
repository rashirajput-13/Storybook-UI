import React from "react";

import Button from "../../pods-components/Button/Button";
import { ReactComponent as CloseIcon } from "../../assets/ultra-icons/system/nav/close.svg";
import merchantImg from "./story-assets/payment-flow-protect-merchant.png";
import footerImg from "./story-assets/payment-flow-protect-footer-overlay.png";

import s from "./PaymentFlowProtectOverlay.module.scss";

export interface PaymentFlowProtectOverlayProps {
  onClose?: () => void;
  onCancel?: () => void;
  onDoubleCheck?: () => void;
  helperName?: string;
  payeeName?: string;
  amount?: string;
}

const PaymentFlowProtectOverlayHero: React.FC = () => {
  return (
    <div
      className={s.hero}
      role="img"
      aria-label="Illustration of an unknown contact on a phone screen"
    >
      <img
        src={merchantImg}
        alt=""
        aria-hidden
        className={s.heroImg}
        width={936}
        height={540}
      />
    </div>
  );
};

const PaymentFlowProtectOverlay: React.FC<PaymentFlowProtectOverlayProps> = ({
  onClose,
  onCancel,
  onDoubleCheck,
  helperName = "Amit",
  payeeName = "Aakash Sinha",
  amount = "₹30,000",
}) => {
  return (
    <div className={s.root} data-testid="payment-flow-protect-overlay">
      <div className={s.inner}>
        <section className={s.modal}>
          <button
            type="button"
            aria-label="Close"
            className={s.dismissButton}
            onClick={onClose}
          >
            <CloseIcon aria-hidden />
          </button>

          <div className={s.modalBody}>
            <PaymentFlowProtectOverlayHero />

            <div className={s.content}>
              <h2 className={s.title}>
                Akash Sinha&apos;s mobile number is not saved in your phone
              </h2>

              <section className={s.infoCard}>
                <div className={s.infoRow}>
                  <span className={s.infoLabel}>Sending money to</span>
                  <span className={s.infoValue}>{payeeName}</span>
                </div>
                <div className={s.infoRow}>
                  <span className={s.infoLabel}>Amount</span>
                  <span className={s.infoValue}>{amount}</span>
                </div>
              </section>

              <div className={s.actions}>
                <Button
                  type="filled"
                  size="large"
                  label={`Double check with ${helperName}`}
                  onClick={onDoubleCheck}
                />

                <button
                  type="button"
                  className={s.secondaryAction}
                  onClick={onCancel}
                >
                  Cancel Payment
                </button>
              </div>
            </div>
          </div>
        </section>

        <div className={s.footerWrap}>
          <img
            src={footerImg}
            alt="Powered by Paytm Protect"
            className={s.footerArt}
            width={374}
            height={124}
          />
        </div>
      </div>
    </div>
  );
};

export default PaymentFlowProtectOverlay;
