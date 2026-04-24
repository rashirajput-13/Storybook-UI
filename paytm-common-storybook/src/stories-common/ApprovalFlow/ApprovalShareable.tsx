import React from "react";

import Badge from "../../pods-components/Badge/Badge";
import Button from "../../pods-components/Button/Button";
import { ReactComponent as BackArrow } from "../../assets/ultra-icons/system/nav/arrow_with_tail_left.svg";
import { ReactComponent as ShareAndroidIcon } from "../../assets/ultra-icons/system/action/share_android.svg";
import { ReactComponent as SecurityShieldIcon } from "../../assets/ultra-icons/system/content/security_shield.svg";
import {
  PpFooterArt,
  type ActivationDoubleCheckerThemeMode,
} from "../ActivationDoubleChecker/ActivationDoubleCheckerThemeArt";

import paytmHeaderLogo from "../ActivationDoubleChecker/story-assets/paytm-header-logo@2x.png";
import headerLightImg from "../TrustedContact/story-assets/trusted-contact-shareable-header-light.png";
import headerDarkImg from "../TrustedContact/story-assets/trusted-contact-shareable-header-dark.png";

import s from "./ApprovalShareable.module.scss";

export interface ApprovalShareableProps {
  onBack?: () => void;
  onShare?: () => void;
  requesterName?: string;
  themeMode?: ActivationDoubleCheckerThemeMode;
}

const ApprovalShareable: React.FC<ApprovalShareableProps> = ({
  onBack,
  onShare,
  requesterName = "Papa",
  themeMode = "light",
}) => {
  const heroSrc = themeMode === "dark" ? headerDarkImg : headerLightImg;

  return (
    <div className={s.root} data-testid="approval-shareable-screen">
      <header className={s.header}>
        <button
          type="button"
          aria-label="Back"
          className={s.backBtn}
          onClick={onBack}
        >
          <BackArrow aria-hidden />
        </button>
        <img
          src={paytmHeaderLogo}
          alt="Paytm"
          className={s.logo}
          width={75}
          height={23}
        />
      </header>

      <main className={s.main}>
        <section className={s.hero}>
          <img
            src={heroSrc}
            alt=""
            aria-hidden
            className={s.heroImage}
            width={375}
            height={252}
          />
        </section>

        <section className={s.content}>
          <Badge
            context="positive"
            muted
            label="Double Check Activated"
            LeadingIcon={<SecurityShieldIcon aria-hidden />}
            customClass={s.badge}
          />

          <h1 className={s.title}>
            Thank you for keeping {requesterName} safe from scams
          </h1>

          <Button
            type="filled"
            size="large"
            label="Spread the Word"
            LeadingIcon={<ShareAndroidIcon aria-hidden />}
            onClick={onShare}
            customClass={s.shareBtn}
          />

          <p className={s.footerCopy}>
            Your cousins &amp; friends can keep their loved ones safe from scams
            with DoubleCheck.
          </p>
        </section>
      </main>

      <footer className={s.footer}>
        <PpFooterArt themeMode={themeMode} className={s.footerImg} />
      </footer>
    </div>
  );
};

export default ApprovalShareable;
