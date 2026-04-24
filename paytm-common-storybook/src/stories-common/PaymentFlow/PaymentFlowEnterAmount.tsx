import React from "react";

import Avatar from "../../pods-components/Avatar/Avatar";
import Button from "../../pods-components/Button/Button";
import { ReactComponent as AddIcon } from "../../assets/ultra-icons/system/action/add.svg";
import { ReactComponent as BackArrowIcon } from "../../assets/ultra-icons/system/nav/arrow_with_tail_left.svg";
import { ReactComponent as MenuOverflowIcon } from "../../assets/ultra-icons/system/nav/menu_overflow.svg";
import { ReactComponent as DeleteKeyIcon } from "./story-assets/payment-flow-delete-key.svg";
import { ReactComponent as VerifiedBadgeIcon } from "./story-assets/payment-flow-verified-badge.svg";

import s from "./PaymentFlowEnterAmount.module.scss";

export interface PaymentFlowEnterAmountProps {
  onBack?: () => void;
  onMore?: () => void;
  onProceed?: () => void;
  onAddMessage?: () => void;
  amount?: string;
  amountLabel?: string;
  payeeName?: string;
  payeeSubtitle?: string;
  payeeIdentifier?: string;
}

const keypadRows = [
  ["1", "2", "3"],
  ["4", "5", "6"],
  ["7", "8", "9"],
] as const;

const PaymentFlowEnterAmount: React.FC<PaymentFlowEnterAmountProps> = ({
  onBack,
  onMore,
  onProceed,
  onAddMessage,
  amount = "30,000",
  amountLabel = "Rupees Thirty Thousand Only",
  payeeName = "Aakash Sinha",
  payeeSubtitle = "Paytm Verified Bank A/c Name, Linked on Paytm",
  payeeIdentifier = "9956782653",
}) => {
  return (
    <div className={s.root} data-testid="payment-flow-enter-amount">
      <div className={s.content}>
        <header className={s.header}>
          <button
            type="button"
            aria-label="Back"
            className={s.headerButton}
            onClick={onBack}
          >
            <BackArrowIcon aria-hidden />
          </button>
          <button
            type="button"
            aria-label="More options"
            className={s.headerButton}
            onClick={onMore}
          >
            <MenuOverflowIcon aria-hidden />
          </button>
        </header>

        <section className={s.payeeSection}>
          <Avatar
            type="initials"
            size="regular"
            avatarInitials={{ initials: "AS", initialsColor: "purpleChalk" }}
          />

          <div className={s.payeeMeta}>
            <div className={s.payeeNameRow}>
              <h1 className={s.payeeName}>{payeeName}</h1>
              <VerifiedBadgeIcon aria-hidden className={s.verifiedBadge} />
            </div>
            <p className={s.payeeSubtitle}>{payeeSubtitle}</p>
            <p className={s.payeeIdentifier}>{payeeIdentifier}</p>
          </div>
        </section>

        <section className={s.amountSection}>
          <div className={s.amountRow}>
            <span className={s.currencySymbol} aria-hidden>
              ₹
            </span>
            <span className={s.amountValue}>{amount}</span>
          </div>
          <p className={s.amountLabel}>{amountLabel}</p>
        </section>

        <div className={s.bottomCluster}>
          <button
            type="button"
            className={s.addMessageButton}
            onClick={onAddMessage}
          >
            <AddIcon aria-hidden className={s.addMessageIcon} />
            <span className={s.addMessageLabel}>Add message</span>
          </button>

          <Button
            type="filled"
            size="large"
            label="Proceed"
            onClick={onProceed}
          />

          <section className={s.keypad} aria-label="Amount keypad">
            {keypadRows.map((row) => (
              <div key={row.join("-")} className={s.keypadRow}>
                {row.map((key) => (
                  <button
                    key={key}
                    type="button"
                    className={s.keypadKey}
                    aria-label={`Key ${key}`}
                  >
                    <span className={s.keypadKeyLabel}>{key}</span>
                  </button>
                ))}
              </div>
            ))}

            <div className={s.keypadFooterRow}>
              <button
                type="button"
                className={`${s.keypadKey} ${s.plusKey}`}
                aria-label="Plus"
              >
                <span className={s.keypadKeyLabel}>+</span>
              </button>

              <button
                type="button"
                className={`${s.keypadKey} ${s.decimalKey}`}
                aria-label="Decimal"
              >
                <span className={s.keypadKeyLabel}>.</span>
              </button>

              <button
                type="button"
                className={`${s.keypadKey} ${s.zeroKey}`}
                aria-label="Key 0"
              >
                <span className={s.keypadKeyLabel}>0</span>
              </button>

              <button
                type="button"
                className={`${s.keypadKey} ${s.deleteKey}`}
                aria-label="Delete"
              >
                <span className={s.deleteKeyInner}>
                  <DeleteKeyIcon aria-hidden className={s.deleteKeyIcon} />
                </span>
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PaymentFlowEnterAmount;
