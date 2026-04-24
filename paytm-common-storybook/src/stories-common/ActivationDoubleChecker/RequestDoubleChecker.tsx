import React, { useCallback, useEffect, useState } from "react";

import { ReactComponent as VerifiedShieldIcon } from "./story-assets/request-verified-shield.svg";
import { ReactComponent as ContactsGlyphIcon } from "./story-assets/icon_glyph_contacts_main.svg";
import { ReactComponent as PhoneIcon } from "../../assets/ultra-icons/system/social/phone.svg";
import { ReactComponent as WaitingStatusSuccessIcon } from "./story-assets/request-waiting-status-success.svg";
import { ReactComponent as WaitingStatusAwaitingRing } from "./story-assets/request-waiting-status-awaiting-ring.svg";
import { ReactComponent as WaitingStatusAwaitingDot } from "./story-assets/request-waiting-status-awaiting-dot.svg";
import { ReactComponent as WaitingStatusRadioOffIcon } from "./story-assets/request-waiting-status-radio-off.svg";
import { ReactComponent as WaitingTimelineLineTop } from "./story-assets/request-waiting-line-top.svg";
import { ReactComponent as WaitingTimelineLineBottom } from "./story-assets/request-waiting-line-bottom.svg";
import Button from "../../pods-components/Button/Button";
import { HeaderDefault, HeaderLogo } from "../../pods-components/Header/Header";

import defaultAvatarImg from "./story-assets/request-screen-avatar@2x.png";
import abilityAllowImg from "./story-assets/request-ability-allow@3x.png";
import abilityDenyImg from "./story-assets/request-ability-deny@3x.png";
import paytmHeaderLogo from "./story-assets/paytm-header-logo@2x.png";
import awaitingIllustrationImg from "./story-assets/request-waiting-awaiting-illustration.png";
import waitingHeroMainImg from "./story-assets/request-waiting-hero-main.jpg";
import {
  type ActivationDoubleCheckerThemeMode,
  PpFooterArt,
} from "./ActivationDoubleCheckerThemeArt";

import s from "./RequestDoubleChecker.module.scss";

interface AbilityItem {
  text: string;
  allowed: boolean;
}

const DEFAULT_ABILITIES: AbilityItem[] = [
  { text: "Double Check unusual payment", allowed: true },
  { text: "Stop a risky payment from happening", allowed: true },
  { text: "See your payments history", allowed: false },
  { text: "Make payments on your behalf", allowed: false },
];

export interface RequestDoubleCheckerProps {
  onBack?: () => void;
  onSendRequest?: () => void;
  /** Optional: e.g. `tel:` navigation or analytics. */
  onCallContact?: () => void;
  /** Optional: e.g. analytics; timer also resets to the initial countdown. */
  onResendRequest?: () => void;
  contactName: string;
  verifiedName?: string;
  verifiedInfo?: string;
  contactLabel?: string;
  phone?: string;
  /** Optional override; defaults to Figma-exported avatar frame (Screen 106). */
  avatarImgUrl?: string;
  abilities?: AbilityItem[];
  /** Storybook / tests: land on Screen 107 (waiting) on first paint. */
  initialPhase?: "form" | "waiting";
  /** Total seconds for the expiry chip when entering waiting (default 300 = 5:00). */
  countdownInitialSeconds?: number;
  /** Shared asset theme selection for PP footer and future dark-mode screens. */
  themeMode?: ActivationDoubleCheckerThemeMode;
}

function formatCountdown(totalSeconds: number): string {
  const clamped = Math.max(0, totalSeconds);
  const m = Math.floor(clamped / 60);
  const sec = clamped % 60;
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

const RequestDoubleChecker: React.FC<RequestDoubleCheckerProps> = ({
  onBack,
  onSendRequest,
  onCallContact,
  onResendRequest,
  contactName,
  verifiedName = "Amit Khurana",
  verifiedInfo = "Paytm Verified Bank A/c Name, Linked on Paytm",
  contactLabel = "Amit Beta",
  phone = "(+91 99677828262)",
  avatarImgUrl,
  abilities = DEFAULT_ABILITIES,
  initialPhase = "form",
  countdownInitialSeconds = 300,
  themeMode = "light",
}) => {
  const [phase, setPhase] = useState<"form" | "waiting">(initialPhase);
  const [remainSec, setRemainSec] = useState(() => countdownInitialSeconds);

  const firstName = contactName.split(" ")[0].toLowerCase();
  const displayName = contactName.split(" ")[0];
  const avatarSrc = avatarImgUrl ?? defaultAvatarImg;

  useEffect(() => {
    if (phase !== "waiting") return;
    const id = window.setInterval(() => {
      setRemainSec((prev) => (prev <= 0 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  const handleSendRequest = useCallback(() => {
    onSendRequest?.();
    setRemainSec(countdownInitialSeconds);
    setPhase("waiting");
  }, [onSendRequest, countdownInitialSeconds]);

  const handleBackFromWaiting = useCallback(() => {
    setPhase("form");
  }, []);

  const handleBack = useCallback(() => {
    if (phase === "waiting") {
      handleBackFromWaiting();
      return;
    }
    onBack?.();
  }, [phase, handleBackFromWaiting, onBack]);

  const handleResendRequest = useCallback(() => {
    onResendRequest?.();
    setRemainSec(countdownInitialSeconds);
  }, [onResendRequest, countdownInitialSeconds]);

  if (phase === "waiting") {
    return (
      <div className={s.root} data-testid="request-double-checker-waiting">
        <div className={s.scroll}>
          <HeaderLogo
            showBack
            onBackClick={handleBack}
            logo={paytmHeaderLogo}
          />

          <div className={s.waitingHero}>
            <div className={s.waitingHeroGraphic} aria-hidden>
              <div className={s.waitingHeroRingOuter} />
              <div className={s.waitingHeroRingMiddle} />
              <div className={s.waitingHeroRingInner} />
              <div className={s.waitingHeroCore}>
                <img
                  src={waitingHeroMainImg}
                  alt=""
                  className={s.waitingHeroMainImg}
                  width={1179}
                  height={2556}
                />
                <div className={s.waitingHeroAvatarBadge}>
                  <img
                    src={avatarSrc}
                    alt=""
                    className={s.waitingHeroAvatarImg}
                    width={32}
                    height={32}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className={s.waitingTitleBlock}>
            <h1 className={s.waitingTitle}>
              Waiting for {contactLabel}
            </h1>
            <p className={s.waitingSubtitle}>
              We will notify your whenever they accept the request
            </p>
          </div>

          <div className={s.expiryPillWrap}>
            <span className={s.expiryPill} data-testid="request-expiry-pill">
              Request expires in {formatCountdown(remainSec)}
            </span>
          </div>

          <div className={s.timeline} data-testid="request-waiting-timeline">
            <div className={s.timelineStep}>
              <div className={s.timelineRail}>
                <div className={s.timelineIconWrap}>
                  <WaitingStatusSuccessIcon aria-hidden />
                </div>
                <div className={s.timelineSegBottom} aria-hidden>
                  <WaitingTimelineLineTop />
                </div>
              </div>
              <div className={s.timelineBody}>
                <span className={s.timelineTitle}>Request sent</span>
              </div>
            </div>

            <div className={s.timelineStep}>
              <div className={s.timelineRail}>
                <div className={s.timelineSegTop} aria-hidden>
                  <WaitingTimelineLineTop />
                </div>
                <div className={s.timelineIconWrap}>
                  <span className={s.timelineAwaitingIcon} aria-hidden>
                    <WaitingStatusAwaitingRing className={s.timelineAwaitingIconRing} />
                    <WaitingStatusAwaitingDot className={s.timelineAwaitingIconDot} />
                  </span>
                </div>
                <div className={s.timelineSegBottom} aria-hidden>
                  <WaitingTimelineLineBottom />
                </div>
              </div>
              <div className={`${s.timelineBody} ${s.timelineBodyAwaiting}`}>
                <span className={`${s.timelineTitle} ${s.timelineTitleAwaiting}`}>
                  Awaiting response
                </span>
                <div className={s.timelineAwaitingArt} aria-hidden>
                  <div className={s.timelineAwaitingArtFrame}>
                    <div className={s.timelineAwaitingArtCrop}>
                      <img
                        src={awaitingIllustrationImg}
                        alt=""
                        className={s.timelineAwaitingArtImg}
                        width={45}
                        height={62}
                      />
                    </div>
                  </div>
                  <span className={s.timelineAwaitingArtFade} />
                </div>
              </div>
            </div>

            <div className={s.timelineStep}>
              <div className={s.timelineRail}>
                <div className={s.timelineSegTop} aria-hidden>
                  <WaitingTimelineLineBottom />
                </div>
                <div className={s.timelineIconWrap}>
                  <WaitingStatusRadioOffIcon aria-hidden />
                </div>
              </div>
              <div className={s.timelineBody}>
                <span className={s.timelineTitle}>
                  Double Check Protection Activated
                </span>
              </div>
            </div>
          </div>

          <div className={s.waitingActions}>
            <Button
              type="tonal"
              size="large"
              label={`Call ${contactLabel}`}
              LeadingIcon={
                <PhoneIcon
                  aria-hidden
                  className={s.waitingCallBtnLeadingIcon}
                  width={24}
                  height={24}
                />
              }
              onClick={onCallContact}
            />
            <Button
              type="link"
              size="large"
              label="Resend Request"
              onClick={handleResendRequest}
            />
          </div>

          <div className={`${s.ppFooter} ${s.waitingFooter}`}>
            <PpFooterArt themeMode={themeMode} className={s.ppFooterImg} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={s.root}>
      <div className={s.scroll}>
        <div className={s.header}>
          <HeaderDefault
            size="large"
            showBack
            onBackClick={handleBack}
            customClass={s.headerBackOnly}
          />
          <div className={s.headerContent}>
            <h1 className={s.headerTitle}>
              <span className={s.headerLine1}>
                Request {displayName} to be your
              </span>
              <span className={s.headerLine2}>
                <span className={s.headerTitleHighlight}>Double Checker</span>
              </span>
            </h1>
          </div>
        </div>

        {/* Profile card — avatar from Figma export (80×80 @1x) */}
        <div className={s.profileSection}>
          <div className={s.avatarWrap}>
            <img
              src={avatarSrc}
              alt=""
              className={s.avatarImg}
              width={80}
              height={80}
            />
          </div>
          <div className={s.profileCard}>
            <div className={s.profileNameRow}>
              <span className={s.profileName}>{verifiedName}</span>
              <VerifiedShieldIcon
                className={s.verifiedIcon}
                aria-hidden
                width={20}
                height={20}
              />
            </div>
            <p className={s.profileInfo}>{verifiedInfo}</p>
            <div className={s.profilePhoneRow}>
              <ContactsGlyphIcon
                className={s.phoneIcon}
                aria-hidden
                width={16}
                height={16}
              />
              <span className={s.phoneLabel}>{contactLabel}</span>
              <span className={s.phoneNumber}>{phone}</span>
            </div>
          </div>
        </div>

        {/* Abilities card */}
        <div className={s.abilitiesCard}>
          <h2 className={s.abilitiesTitle}>
            What {firstName} can do
          </h2>
          <div className={s.abilitiesList}>
            {abilities.map((item, i) => (
              <div key={i} className={s.abilityRow}>
                <span className={s.abilityText}>{item.text}</span>
                {item.allowed ? (
                  <img
                    src={abilityAllowImg}
                    alt=""
                    className={s.abilityAllowedIcon}
                    width={24}
                    height={24}
                  />
                ) : (
                  <img
                    src={abilityDenyImg}
                    alt=""
                    className={s.abilityDeniedIcon}
                    width={24}
                    height={24}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Send Request — PODS Button */}
        <div className={s.buttonWrap}>
          <Button label="Send Request" onClick={handleSendRequest} />
        </div>

        {/* Disclaimer */}
        <p className={s.disclaimer}>
          You can disable Double Check anytime instantly
        </p>

        {/* PP Footer */}
        <div className={s.ppFooter}>
          <PpFooterArt themeMode={themeMode} className={s.ppFooterImg} />
        </div>
      </div>
    </div>
  );
};

export default React.memo(RequestDoubleChecker);
