import React from "react";

import Badge from "../../pods-components/Badge/Badge";
import Button from "../../pods-components/Button/Button";
import { ReactComponent as BackArrow } from "../../assets/ultra-icons/system/nav/arrow_with_tail_left.svg";
import { ReactComponent as ShareAndroidIcon } from "../../assets/ultra-icons/system/action/share_android.svg";
import { ReactComponent as SecurityShieldIcon } from "../../assets/ultra-icons/system/content/security_shield.svg";
import { ReactComponent as ThumbsUpIcon } from "../../assets/ultra-icons/system/toggle/thumbs_up.svg";
import type { ActivationDoubleCheckerThemeMode } from "../ActivationDoubleChecker/ActivationDoubleCheckerThemeArt";

import paytmHeaderLogo from "../ActivationDoubleChecker/story-assets/paytm-header-logo@2x.png";
import headerLightImg from "./story-assets/trusted-contact-shareable-header-light.png";
import headerDarkImg from "./story-assets/trusted-contact-shareable-header-dark.png";

import s from "./TrustedContactShareable.module.scss";

export interface TrustedContactShareableProps {
  onBack?: () => void;
  onShare?: () => void;
  requesterName?: string;
  themeMode?: ActivationDoubleCheckerThemeMode;
}

const TrustedContactShareable: React.FC<TrustedContactShareableProps> = ({
  onBack,
  onShare,
  requesterName = "Papa",
  themeMode = "light",
}) => {
  const heroSrc = themeMode === "dark" ? headerDarkImg : headerLightImg;

  return (
    <div className={s.root} data-testid="trusted-contact-shareable-screen">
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
            Thanks for helping {requesterName} fight digital scams
          </h1>

          <section className={s.infoCard}>
            <h2 className={s.infoTitle}>What happens next</h2>
            <div className={s.infoList}>
              <div className={s.infoItem}>
                <span className={s.infoIcon}>
                  <ThumbsUpIcon aria-hidden />
                </span>
                <span className={s.infoText}>
                  Paytm will monitor {requesterName}&rsquo;s payments
                </span>
              </div>
              <div className={s.infoItem}>
                <span className={s.infoIcon}>
                  <SecurityShieldIcon aria-hidden />
                </span>
                <span className={s.infoText}>
                  Risky payments require you to double-check
                </span>
              </div>
              <div className={s.infoItem}>
                <span className={s.infoIcon}>
                  <SecurityShieldIcon aria-hidden />
                </span>
                <span className={s.infoText}>
                  You can decline risky payments to prevent scams
                </span>
              </div>
            </div>
          </section>

          <Button
            type="filled"
            size="large"
            label="Spread the word"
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
    </div>
  );
};

export default TrustedContactShareable;
