import React from "react";

import Button from "../../pods-components/Button/Button";
import { ReactComponent as CloseIcon } from "../../assets/ultra-icons/system/nav/close.svg";
import { ReactComponent as PhoneFillIcon } from "../../assets/ultra-icons/system/social/phone_fill.svg";
import { ReactComponent as SecurityShieldIcon } from "../../assets/ultra-icons/system/content/security_shield.svg";
import { ReactComponent as ThumbsUpIcon } from "../../assets/ultra-icons/system/toggle/thumbs_up.svg";
import {
  PpFooterArt,
  type ActivationDoubleCheckerThemeMode,
} from "../ActivationDoubleChecker/ActivationDoubleCheckerThemeArt";

import paytmHeaderLogo from "../ActivationDoubleChecker/story-assets/paytm-header-logo@2x.png";
import papaAvatarImg from "./story-assets/trusted-contact-papa-avatar.png";
import helpFigureImg from "./story-assets/trusted-contact-help-figure.png";
import { ReactComponent as HelpCheckRedIcon } from "./story-assets/trusted-contact-help-check-red.svg";
import { ReactComponent as HelpCheckGreenIcon } from "./story-assets/trusted-contact-help-check-green.svg";

import s from "./TrustedContact.module.scss";

export interface TrustedContactProps {
  onClose?: () => void;
  onAgree?: () => void;
  onDecline?: () => void;
  onCall?: () => void;
  requesterName?: string;
  requesterPhone?: string;
  requestExpiresLabel?: string;
  themeMode?: ActivationDoubleCheckerThemeMode;
}

const TrustedContact: React.FC<TrustedContactProps> = ({
  onClose,
  onAgree,
  onDecline,
  onCall,
  requesterName = "Papa",
  requesterPhone = "098100 98100",
  requestExpiresLabel = "Request expires in 5:00",
  themeMode = "light",
}) => {
  return (
    <div className={s.root} data-testid="trusted-contact-screen">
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
            <span className={s.titleHighlight}>Double Check</span> their risky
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
                <span className={s.requestEyebrow}>Request from</span>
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

          <div className={s.actions}>
            <Button
              type="filled"
              size="large"
              label="Agree to Double Check"
              LeadingIcon={<SecurityShieldIcon aria-hidden />}
              onClick={onAgree}
            />
            <Button
              type="link"
              size="large"
              label="Decline"
              onClick={onDecline}
            />
          </div>
        </section>
      </main>

      <div className={s.bottomCluster}>
        <section className={s.helpSection}>
          <div className={s.helpCopy}>
            <h2 className={s.helpTitle}>How you’ll help {requesterName}</h2>
            <div className={s.helpList}>
              <div className={s.helpItem}>
                <span className={s.helpIcon}>
                  <ThumbsUpIcon aria-hidden />
                </span>
                <span className={s.helpText}>
                  Review risky payments when requested
                </span>
              </div>
              <div className={s.helpItem}>
                <span className={s.helpIcon}>
                  <SecurityShieldIcon aria-hidden />
                </span>
                <span className={s.helpText}>
                  Protect them from payment scams
                </span>
              </div>
            </div>
          </div>

          <div className={s.helpArt} aria-hidden>
            <div className={s.helpChecks}>
              <HelpCheckRedIcon className={s.helpCheckIcon} />
              <HelpCheckGreenIcon className={s.helpCheckIcon} />
            </div>
            <div className={s.helpFigureFrame}>
              <img
                src={helpFigureImg}
                alt=""
                className={s.helpFigureImg}
                width={1024}
                height={1536}
              />
            </div>
            <span className={s.helpFade} />
          </div>
        </section>

        <footer className={s.footer}>
          <PpFooterArt themeMode={themeMode} className={s.footerImg} />
        </footer>
      </div>
    </div>
  );
};

export default TrustedContact;
