import React from "react";

import Button from "../../pods-components/Button/Button";
import { ReactComponent as AddIcon } from "../../assets/ultra-icons/system/action/add.svg";
import { ReactComponent as SecurityShieldIcon } from "../../assets/ultra-icons/system/content/security_shield.svg";

import axisBankLogo from "../../pods-components/PassbookTile/story-assets/bank-axis.png";

import s from "./PaymentFlowInstrumentSheet.module.scss";

const bankOfMaharashtraLogo =
  "https://www.figma.com/api/mcp/asset/e0f5e01d-ffbb-4d4f-8e30-a9dbbe209628";
const hdfcBankLogo =
  "https://www.figma.com/api/mcp/asset/1501e721-6dc5-4406-bfbf-f33b3c5d2bd9";
const selectedCircleBg =
  "https://www.figma.com/api/mcp/asset/0abcb738-85dd-4b52-8b74-7a42d393c0d3";
const selectedCircleTick =
  "https://www.figma.com/api/mcp/asset/67f428be-1673-47da-a7da-f43bd88f118b";
const radioOffIcon =
  "https://www.figma.com/api/mcp/asset/9d50b1ec-a0cd-4d36-a72b-c1b872d71269";
const rupayCardLogo =
  "https://www.figma.com/api/mcp/asset/e7927440-18a9-4215-bdd4-aa08e9622dbc";
const upiFooterLogo =
  "https://www.figma.com/api/mcp/asset/e988b76e-1e46-4d3c-9e13-50a7ceefefeb";

export interface PaymentFlowInstrumentSheetProps {
  amount?: string;
  onPay?: () => void;
  onCheckBalance?: (instrument: string) => void;
  onLinkBankAccount?: () => void;
  onAddCard?: () => void;
}

interface BankOptionProps {
  logoSrc: string;
  logoAlt: string;
  title: string;
  selected?: boolean;
  onCheckBalance?: () => void;
}

const BankOption: React.FC<BankOptionProps> = ({
  logoSrc,
  logoAlt,
  title,
  selected = false,
  onCheckBalance,
}) => {
  return (
    <div
      className={`${s.bankOption} ${selected ? s.bankOptionSelected : ""}`}
      role="group"
      aria-label={title}
    >
      <div className={s.bankOptionBody}>
        <div className={s.bankLogoWrap}>
          <img src={logoSrc} alt={logoAlt} className={s.bankLogo} />
        </div>

        <div className={s.bankMeta}>
          <p className={s.bankTitle}>{title}</p>
          <button
            type="button"
            className={s.bankLink}
            onClick={onCheckBalance}
          >
            Check Balance
          </button>
        </div>
      </div>

      <span className={s.bankSelection} aria-hidden>
        {selected ? (
          <span className={s.selectedIcon}>
            <img src={selectedCircleBg} alt="" className={s.selectedCircleBg} />
            <img
              src={selectedCircleTick}
              alt=""
              className={s.selectedCircleTick}
            />
          </span>
        ) : (
          <img src={radioOffIcon} alt="" className={s.radioOffIcon} />
        )}
      </span>
    </div>
  );
};

const PaymentFlowInstrumentSheet: React.FC<PaymentFlowInstrumentSheetProps> = ({
  amount = "30,000",
  onPay,
  onCheckBalance,
  onLinkBankAccount,
  onAddCard,
}) => {
  return (
    <div className={s.root} data-testid="payment-flow-instrument-sheet">
      <div className={s.backdrop} aria-hidden />

      <div className={s.sheet}>
        <span className={s.dragHandle} aria-hidden />

        <h2 className={s.title}>{`Pay ₹${amount} from`}</h2>

        <div className={s.sheetBody}>
          <BankOption
            logoSrc={axisBankLogo}
            logoAlt="Axis Bank"
            title="Axis Bank 4253"
            selected
            onCheckBalance={() => onCheckBalance?.("axis-bank-4253")}
          />

          <BankOption
            logoSrc={bankOfMaharashtraLogo}
            logoAlt="Bank of Maharashtra"
            title="Bank of Maharashtra 4253"
            onCheckBalance={() => onCheckBalance?.("bank-of-maharashtra-4253")}
          />

          <BankOption
            logoSrc={hdfcBankLogo}
            logoAlt="HDFC Bank"
            title="HDFC Bank 4253"
            onCheckBalance={() => onCheckBalance?.("hdfc-bank-4253")}
          />

          <button
            type="button"
            className={s.linkAccountCard}
            onClick={onLinkBankAccount}
          >
            <span className={s.linkAccountIconWrap}>
              <AddIcon aria-hidden className={s.linkAccountIcon} />
            </span>
            <span className={s.linkAccountLabel}>Link new bank account</span>
          </button>

          <button
            type="button"
            className={s.creditCardOption}
            onClick={onAddCard}
          >
            <span className={s.creditCardLogoWrap} aria-hidden>
              <span className={s.creditCardVisual}>
                <span className={s.creditCardChip} />
                <img
                  src={rupayCardLogo}
                  alt=""
                  className={s.creditCardRupayLogo}
                />
              </span>
            </span>

            <span className={s.creditCardMeta}>
              <span className={s.creditCardTitle}>
                Pay with Rupay Credit Card
              </span>
              <span className={s.creditCardLink}>Add Card</span>
            </span>
          </button>
        </div>

        <div className={s.sheetFooter}>
          <Button
            type="filled"
            size="large"
            label={`Pay Securely ₹${amount}`}
            LeadingIcon={<SecurityShieldIcon aria-hidden />}
            onClick={onPay}
          />

          <div className={s.upiPoweredBy}>
            <span className={s.upiPoweredByText}>Powered by</span>
            <img
              src={upiFooterLogo}
              alt="UPI"
              className={s.upiPoweredByLogo}
              width={33}
              height={12}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentFlowInstrumentSheet;
