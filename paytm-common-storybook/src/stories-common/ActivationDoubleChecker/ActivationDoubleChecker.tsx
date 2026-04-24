import React from "react";

import Button from "../../pods-components/Button/Button";
import { HeaderLogo } from "../../pods-components/Header/Header";
import { triggerCallback } from "../../utils/utils";
import { ReactComponent as SecurityShieldIcon } from "../../assets/ultra-icons/system/content/security_shield.svg";

import heroImgStep1 from "./story-assets/double-check-hero.png";
import heroImgStep2 from "./story-assets/double-check-hero-step2.png";
import heroImgStep3 from "./story-assets/double-check-hero-step3.png";
import heroImgStep4 from "./story-assets/double-check-hero-step4.png";
import paytmHeaderLogo from "./story-assets/paytm-header-logo@2x.png";
import {
  ActivationDarkHeroArt,
  type ActivationDoubleCheckerThemeMode,
  PpFooterArt,
} from "./ActivationDoubleCheckerThemeArt";

import s from "./ActivationDoubleChecker.module.scss";

const SEGMENT_WEIGHT_CLASS = [
  s.progressSegW1,
  s.progressSegW2,
  s.progressSegW3,
  s.progressSegW4,
] as const;

const STEP_CONFIG = {
  1: {
    heroLightSrc: heroImgStep1,
    heroAlt: "Family illustration for Double Check",
    activeProgressIndex: 0,
    renderTitle: () => (
      <>
        <h1 className={s.title}>Paytm Double Check</h1>
        <p className={s.subtitle}>
          If a payment appears risky, it gets double checked by your trusted
          double checker
        </p>
      </>
    ),
  },
  2: {
    heroLightSrc: heroImgStep2,
    heroAlt: "Grandmother verifying payment with Double Check",
    activeProgressIndex: 1,
    renderTitle: () => (
      <h1 className={s.titleStep2}>
        <span className={s.titleHighlight}>Double check</span> risky payments
        with someone you trust
      </h1>
    ),
  },
  3: {
    heroLightSrc: heroImgStep3,
    heroAlt: "Trusted contact reviewing a risky payment",
    activeProgressIndex: 2,
    renderTitle: () => (
      <h1 className={s.titleStep2}>
        Trusted contact can{" "}
        <span className={s.titleHighlight}>Double Check</span> risky payments
        &amp; save you from scams
      </h1>
    ),
  },
  4: {
    heroLightSrc: heroImgStep4,
    heroAlt: "Payment reviewed and approved by Double Check",
    activeProgressIndex: 3,
    renderTitle: () => (
      <h1 className={s.titleStep2}>
        No extra check for regular payments.{" "}
        <span className={s.titleHighlight}>Double Check</span> kicks in only
        for Risky Payments
      </h1>
    ),
  },
} as const;

export interface ActivationDoubleCheckerProps {
  onBack?: () => void;
  onActivate?: () => void;
  /** Which step of the activation flow (1–4). Controls hero, title, and progress. */
  step?: 1 | 2 | 3 | 4;
  /** Asset theme selection; defaults to light until the flow opts into dark mode. */
  themeMode?: ActivationDoubleCheckerThemeMode;
}

const ActivationDoubleChecker: React.FC<ActivationDoubleCheckerProps> = ({
  onBack,
  onActivate,
  step = 1,
  themeMode = "light",
}) => {
  const cfg = STEP_CONFIG[step];

  return (
    <div className={s.root} data-testid="activation-double-checker">
      <div className={s.scroll}>
        <HeaderLogo
          showBack
          onBackClick={onBack}
          logo={paytmHeaderLogo}
        />

        <div
          className={s.progressRow}
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={4}
          aria-valuenow={cfg.activeProgressIndex + 1}
          aria-label="Activation progress"
        >
          {SEGMENT_WEIGHT_CLASS.map((wc, i) => (
            <div
              key={i}
              className={`${s.progressSeg} ${wc} ${
                i <= cfg.activeProgressIndex ? s.progressSegActive : ""
              }`}
            />
          ))}
        </div>

        {/* Figma Frame 2147224583 — no fill; hero PNG blends with shell bg (--surface-level-4). */}
        <div className={s.hero} aria-hidden={false}>
          <div className={s.heroImageWrap}>
            {themeMode === "dark" ? (
              <ActivationDarkHeroArt
                step={step}
                alt={cfg.heroAlt}
                className={s.heroImg}
              />
            ) : (
              <img
                className={s.heroImg}
                src={cfg.heroLightSrc}
                alt={cfg.heroAlt}
                decoding="async"
              />
            )}
          </div>
        </div>

        {/* Figma Frame 2147224577 — fill Surface level 1. */}
        <div className={s.contentFrame}>
          <main className={s.main}>
            {cfg.renderTitle()}
            <div className={s.cta}>
              <Button
                type="filled"
                size="large"
                label="Activate Double Check"
                LeadingIcon={<SecurityShieldIcon aria-hidden />}
                onClick={() => triggerCallback(onActivate)}
              />
            </div>
          </main>
        </div>

        <footer className={s.footer}>
          <PpFooterArt themeMode={themeMode} className={s.footerImg} />
        </footer>
      </div>
    </div>
  );
};

export default React.memo(ActivationDoubleChecker);
