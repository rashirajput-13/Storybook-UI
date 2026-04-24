import React from "react";

import Avatar from "../../pods-components/Avatar/Avatar";
import Badge from "../../pods-components/Badge/Badge";
import Button from "../../pods-components/Button/Button";
import Card from "../../pods-components/Card/Card";
import { PassbookTileRow } from "../../pods-components/PassbookTile";
import { passbookStoryAssets } from "../../pods-components/PassbookTile/passbookStoryAssets";
import { ReactComponent as SearchIcon } from "../../assets/ultra-icons/system/action/search.svg";
import { ReactComponent as FilterIcon } from "../../assets/ultra-icons/system/action/filter.svg";
import { ReactComponent as BackArrow } from "../../assets/ultra-icons/system/nav/arrow_with_tail_left.svg";
import { ReactComponent as ChevronRightIcon } from "../../assets/ultra-icons/system/nav/chevron_right.svg";
import { ReactComponent as CartIcon } from "../../assets/ultra-icons/system/action/cart.svg";

import avatar01Img from "../../pods-components/PassbookMonthCard/story-assets/passbook-month-contact-avatar-01.png";
import avatar03Img from "../../pods-components/PassbookMonthCard/story-assets/passbook-month-contact-avatar-03.png";
import bankAxisBadgeImg from "../../pods-components/PassbookMonthCard/story-assets/passbook-month-bank-axis.png";
import bankOperatorBadgeImg from "../../pods-components/PassbookMonthCard/story-assets/passbook-month-bank-operator-badge.png";
import passbookAddBankFooter from "./story-assets/passbook-add-bank-footer-final.png";
import passbookPortfolioGoldBar from "./story-assets/passbook-portfolio-gold-bar.png";
import passbookPortfolioGoldCoin from "./story-assets/passbook-portfolio-gold-coin.png";
import passbookPortfolioPaytmMoney from "./story-assets/passbook-portfolio-paytm-money.png";
import passbookPortfolioSilver from "./story-assets/passbook-portfolio-silver.png";
import passbookRupayFooter from "./story-assets/passbook-rupay-footer-final.png";
import passbookUpiLiteFooter from "./story-assets/passbook-upi-lite-footer-final.png";

import s from "./Passbook.module.scss";

export interface PassbookProps {
  onInteract?: (target: string) => void;
}

type HistoryRow = {
  id: string;
  name: string;
  subtitle: string;
  amount: string;
  amountTone?: "default" | "credit";
  bankLogo: string;
  avatar:
    | { type: "profile"; src: string }
    | { type: "initials"; initials: string }
    | { type: "icon"; kind: "grocery" };
  tag?: {
    label: string;
  };
};

const historyRows: HistoryRow[] = [
  {
    id: "sumit",
    name: "Sumit Gupta",
    subtitle: "3 mins ago",
    amount: "- ₹400",
    bankLogo: bankAxisBadgeImg,
    avatar: { type: "profile", src: avatar01Img },
    tag: { label: "🎁 Gift" },
  },
  {
    id: "aba-grocery",
    name: "ABA Grocery",
    subtitle: "4 hrs ago",
    amount: "- ₹344",
    bankLogo: bankAxisBadgeImg,
    avatar: { type: "icon", kind: "grocery" },
    tag: { label: "🍔 Food" },
  },
  {
    id: "rajeev",
    name: "Rajeev Kumar",
    subtitle: "22 Jan",
    amount: "+₹312",
    amountTone: "credit",
    bankLogo: bankOperatorBadgeImg,
    avatar: { type: "profile", src: avatar03Img },
    tag: { label: "✌️Money Transfer" },
  },
  {
    id: "natasha",
    name: "Natasha",
    subtitle: "13 Jan",
    amount: "- ₹400",
    bankLogo: bankOperatorBadgeImg,
    avatar: { type: "initials", initials: "N" },
    tag: { label: "🎁 Gift" },
  },
];

const HistoryTag: React.FC<NonNullable<HistoryRow["tag"]>> = ({ label }) => {
  return (
    <Badge
      context="primary"
      muted
      label={label}
      customClass={s.historyBadge}
    />
  );
};

const renderHistoryAvatar = (avatar: HistoryRow["avatar"]) => {
  if (avatar.type === "profile") {
    return (
      <Avatar
        type="profile"
        size="regular"
        avatarProfile={{ imageURL: avatar.src }}
      />
    );
  }

  if (avatar.type === "initials") {
    return (
      <Avatar
        type="initials"
        size="regular"
        avatarInitials={{ initials: avatar.initials, initialsColor: "water" }}
      />
    );
  }

  return (
    <div className={s.groceryAvatar} aria-hidden>
      <CartIcon />
    </div>
  );
};

const BankBalanceCard: React.FC<{
  bankId: string;
  logoSrc: string;
  logoAlt: string;
  title: string;
  subtitle: string;
  onInteract?: (target: string) => void;
}> = ({ bankId, logoSrc, logoAlt, title, subtitle, onInteract }) => {
  return (
    <Card customClass={s.bankCard}>
      <div className={s.bankCardTop}>
        <div className={s.bankIdentity}>
          <img src={logoSrc} alt={logoAlt} className={s.bankLogo} />
          <span className={s.bankName}>{title}</span>
        </div>
        <p className={s.bankSubtitle}>{subtitle}</p>
      </div>

      <button
        type="button"
        className={s.historyLink}
        onClick={() => onInteract?.(`history-${bankId}`)}
      >
        <span>View History</span>
        <ChevronRightIcon aria-hidden />
      </button>

      <Button
        type="tonal"
        size="small"
        label="Check Balance"
        onClick={() => onInteract?.(`balance-${bankId}`)}
        customClass={s.balanceBtn}
      />
    </Card>
  );
};

const GraphicActionCard: React.FC<{
  actionId: string;
  label: string;
  footer: React.ReactNode;
  onInteract?: (target: string) => void;
}> = ({ actionId, label, footer, onInteract }) => {
  const lines = label.split("\n");

  return (
    <button
      type="button"
      className={s.graphicCard}
      onClick={() => onInteract?.(actionId)}
    >
      <div className={s.graphicCardMain}>
        <div className={s.graphicAddLeading} aria-hidden>
          <img
            src={passbookStoryAssets.graphicAddCircleBlue}
            alt=""
            className={s.graphicAddCircleImg}
          />
          <span className={s.graphicAddIcon} />
        </div>
        <div className={s.graphicLabel}>
          {lines.map((line) => (
            <p key={line} className={s.graphicLabelLine}>
              {line}
            </p>
          ))}
        </div>
      </div>
      <div className={s.graphicFooter}>{footer}</div>
    </button>
  );
};

const PortfolioCard: React.FC<{
  portfolioId: string;
  title: string;
  value: string;
  visual: "coins" | "balance" | "mutual-fund" | "silver";
  width?: "default" | "wide";
  onInteract?: (target: string) => void;
}> = ({ portfolioId, title, value, visual, width = "default", onInteract }) => {
  const visualSrc =
    visual === "coins"
      ? passbookPortfolioGoldCoin
      : visual === "balance"
        ? passbookPortfolioGoldBar
        : visual === "mutual-fund"
          ? passbookPortfolioPaytmMoney
          : passbookPortfolioSilver;

  return (
    <button
      type="button"
      className={`${s.portfolioCard} ${
        width === "wide" ? s.portfolioCardWide : ""
      }`}
      onClick={() => onInteract?.(`portfolio-${portfolioId}`)}
    >
      <div className={s.portfolioVisualWrap}>
        <img src={visualSrc} alt="" aria-hidden className={s.portfolioVisualImg} />
      </div>
      <div className={s.portfolioText}>
        <p className={s.portfolioTitle}>{title}</p>
        <p className={s.portfolioValue}>{value}</p>
      </div>
    </button>
  );
};

const Passbook: React.FC<PassbookProps> = ({ onInteract }) => {
  return (
    <div className={s.root} data-testid="passbook-screen">
      <div className={s.scroll}>
        <header className={s.header}>
          <button
            type="button"
            aria-label="Back"
            className={s.backBtn}
            onClick={() => onInteract?.("back")}
          >
            <BackArrow aria-hidden />
          </button>
          <h1 className={s.screenTitle}>Balance &amp; History</h1>
        </header>

        <section className={s.section}>
          <h2 className={s.sectionTitle}>Check Balance</h2>
          <PassbookTileRow customClass={s.horizontalRow}>
            <BankBalanceCard
              bankId="axis"
              logoSrc={passbookStoryAssets.bankAxis}
              logoAlt="Axis Bank"
              title="Axis Bank"
              subtitle="Savings A/c 2334"
              onInteract={onInteract}
            />
            <BankBalanceCard
              bankId="sbi"
              logoSrc={passbookStoryAssets.bankSbi}
              logoAlt="SBI Bank"
              title="SBI Bank"
              subtitle="Current A/c 2334"
              onInteract={onInteract}
            />
            <BankBalanceCard
              bankId="icici"
              logoSrc={passbookStoryAssets.bankIcici}
              logoAlt="ICICI Bank"
              title="ICICI Bank"
              subtitle="Savings A/c 2334"
              onInteract={onInteract}
            />
            <GraphicActionCard
              actionId="add-rupay-card"
              label={"Add Rupay\nCredit Card"}
              onInteract={onInteract}
              footer={
                <img
                  src={passbookRupayFooter}
                  alt=""
                  className={s.graphicFooterProvidedAsset}
                />
              }
            />
            <GraphicActionCard
              actionId="add-bank-account"
              label={"Add Bank\nAccount"}
              onInteract={onInteract}
              footer={
                <img
                  src={passbookAddBankFooter}
                  alt=""
                  className={s.graphicFooterProvidedAsset}
                />
              }
            />
            <GraphicActionCard
              actionId="activate-upi-lite"
              label={"Activate UPI\nLite"}
              onInteract={onInteract}
              footer={
                <img
                  src={passbookUpiLiteFooter}
                  alt=""
                  className={s.graphicFooterProvidedAsset}
                />
              }
            />
          </PassbookTileRow>
        </section>

        <section className={s.section}>
          <h2 className={s.sectionTitle}>Portfolio</h2>
          <PassbookTileRow customClass={s.portfolioRow}>
            <PortfolioCard
              portfolioId="gold-coins"
              title="Gold Coins"
              value="15,075"
              visual="coins"
              onInteract={onInteract}
            />
            <PortfolioCard
              portfolioId="gold-balance"
              title="Gold Balance"
              value="₹134"
              visual="balance"
              onInteract={onInteract}
            />
            <PortfolioCard
              portfolioId="mutual-fund"
              title="Mutual Fund SIP"
              value="Paytm Money"
              visual="mutual-fund"
              width="wide"
              onInteract={onInteract}
            />
            <PortfolioCard
              portfolioId="save-in-silver"
              title="Save in Silver"
              value="Start Now"
              visual="silver"
              onInteract={onInteract}
            />
          </PassbookTileRow>
        </section>

        <section className={s.section}>
          <div className={s.sectionHeader}>
            <h2 className={s.sectionTitle}>Payment History</h2>
            <div className={s.historyActions}>
              <button
                type="button"
                aria-label="Search payment history"
                className={s.iconBtn}
                onClick={() => onInteract?.("search-history")}
              >
                <SearchIcon aria-hidden />
              </button>
              <button
                type="button"
                aria-label="Filter payment history"
                className={s.iconBtn}
                onClick={() => onInteract?.("filter-history")}
              >
                <FilterIcon aria-hidden />
              </button>
            </div>
          </div>

          <Card customClass={s.historyCard}>
            <button
              type="button"
              className={s.historyCardHeader}
              onClick={() => onInteract?.("open-june-history")}
            >
              <span className={s.monthTitle}>June 2025</span>
              <span className={s.monthHeaderTrailing}>
                <span className={s.totalSpentBlock}>
                  <span className={s.totalSpentLabel}>Total Spent</span>
                  <span className={s.totalSpentValue}>₹99,28,758</span>
                </span>
                <ChevronRightIcon aria-hidden className={s.monthChevron} />
              </span>
            </button>

            <ul className={s.historyList}>
              {historyRows.map((row) => (
                <li key={row.id} className={s.historyRow}>
                  <button
                    type="button"
                    className={s.historyRowBtn}
                    onClick={() => onInteract?.(`history-row-${row.id}`)}
                  >
                    <div className={s.historyLeading}>
                      {renderHistoryAvatar(row.avatar)}
                    </div>
                    <div className={s.historyMain}>
                      <div className={s.historyTexts}>
                        <p className={s.historyName}>{row.name}</p>
                        <div className={s.historyMeta}>
                          <span className={s.historySubtitle}>{row.subtitle}</span>
                          {row.tag ? <HistoryTag {...row.tag} /> : null}
                        </div>
                      </div>
                      <div className={s.historyTrailing}>
                        <p
                          className={`${s.historyAmount} ${
                            row.amountTone === "credit" ? s.creditAmount : ""
                          }`}
                        >
                          {row.amount}
                        </p>
                        <div className={s.historySource}>
                          <span className={s.historySourceLabel}>From</span>
                          <img
                            src={row.bankLogo}
                            alt=""
                            className={s.historyBankLogo}
                          />
                        </div>
                      </div>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default Passbook;
