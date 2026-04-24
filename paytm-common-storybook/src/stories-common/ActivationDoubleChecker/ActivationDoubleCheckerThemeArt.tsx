import React from "react";

import ppFooterLightImg from "./story-assets/pp-footer@2x.png";

import darkImg1Main from "./story-assets/dark-src/dark-img-1-main.png";
import darkImg2Main from "./story-assets/dark-src/dark-img-2-main.png";
import darkImg2Callout from "./story-assets/dark-src/dark-img-2-callout.png";
import darkImg3Main from "./story-assets/dark-src/dark-img-3-main.png";
import darkImg3Callout from "./story-assets/dark-src/dark-img-3-callout.png";
import darkImg4Main from "./story-assets/dark-src/dark-img-4-main.png";
import darkImg4Callout from "./story-assets/dark-src/dark-img-4-callout.png";

import ppFooterDarkEllipse from "./story-assets/dark-src/pp-footer-dark-ellipse.svg";
import ppFooterDarkLeftLines from "./story-assets/dark-src/pp-footer-dark-left-lines.svg";
import ppFooterDarkRightLines from "./story-assets/dark-src/pp-footer-dark-right-lines.svg";
import ppFooterDarkLogo from "./story-assets/dark-src/pp-footer-dark-logo.svg";
import ppFooterDarkPoweredBy from "./story-assets/dark-src/pp-footer-dark-powered-by.svg";
import ppFooterDarkProtect from "./story-assets/dark-src/pp-footer-dark-protect.svg";
import ppFooterDarkShield from "./story-assets/dark-src/pp-footer-dark-shield.svg";

export type ActivationDoubleCheckerThemeMode = "light" | "dark";

interface DarkHeroArtProps {
  step: 1 | 2 | 3 | 4;
  className?: string;
  alt: string;
}

interface PpFooterArtProps {
  themeMode?: ActivationDoubleCheckerThemeMode;
  className?: string;
}

interface LayerStyle {
  left: string;
  top: string;
  width: string;
  height: string;
}

const DARK_SURFACE_LEVEL_1 = "#1C1C1E";

const HERO_SIZE = {
  1: { width: 376, height: 439 },
  2: { width: 376, height: 449 },
  3: { width: 376, height: 437 },
  4: { width: 376, height: 437 },
} as const;

function toPercent(value: number, total: number): string {
  return `${(value / total) * 100}%`;
}

function toLayerStyle(
  width: number,
  height: number,
  x: number,
  y: number,
  w: number,
  h: number,
): LayerStyle {
  return {
    left: toPercent(x, width),
    top: toPercent(y, height),
    width: toPercent(w, width),
    height: toPercent(h, height),
  };
}

function renderDarkHeroStep(step: 1 | 2 | 3 | 4) {
  switch (step) {
    case 1:
      return {
        mainSrc: darkImg1Main,
        mainWrapStyle: toLayerStyle(376, 439, 21, 0, 331, 439),
        mainImgStyle: {
          position: "absolute" as const,
          left: "0%",
          top: "-0.06%",
          width: "100%",
          height: "113.1%",
          maxWidth: "none" as const,
        },
        calloutSrc: undefined,
        calloutStyle: undefined,
        gradientStyle: {
          left: toPercent(1, 376),
          top: toPercent(345, 439),
          width: toPercent(375, 376),
          height: toPercent(151, 439),
          background:
            "linear-gradient(180deg, rgba(28,28,30,0) 0%, #1C1C1E 40.408%, #1C1C1E 89.764%, #1C1C1E 100%)",
        },
      };
    case 2:
      return {
        mainSrc: darkImg2Main,
        mainWrapStyle: toLayerStyle(376, 449, 0, 11, 308, 438),
        mainImgStyle: {
          position: "absolute" as const,
          left: "-17.91%",
          top: "0%",
          width: "117.97%",
          height: "124.43%",
          maxWidth: "none" as const,
        },
        calloutSrc: darkImg2Callout,
        calloutStyle: toLayerStyle(376, 449, 178, 1, 190, 175),
        gradientStyle: {
          left: toPercent(1, 376),
          top: toPercent(356, 449),
          width: toPercent(375, 376),
          height: toPercent(151, 449),
          background:
            "linear-gradient(180deg, rgba(28,28,30,0) 0%, #1C1C1E 40.408%, #1C1C1E 89.764%, #1C1C1E 100%)",
        },
      };
    case 3:
      return {
        mainSrc: darkImg3Main,
        mainWrapStyle: toLayerStyle(376, 437, 169, 28, 207, 409),
        mainImgStyle: {
          position: "absolute" as const,
          left: "-38.81%",
          top: "0%",
          width: "177.13%",
          height: "134.47%",
          maxWidth: "none" as const,
        },
        calloutSrc: darkImg3Callout,
        calloutStyle: toLayerStyle(376, 437, 11, 55, 165, 215),
        gradientStyle: {
          left: toPercent(1, 376),
          top: toPercent(316, 437),
          width: toPercent(375, 376),
          height: toPercent(177, 437),
          background:
            "linear-gradient(180deg, rgba(28,28,30,0) 0%, #1C1C1E 56.426%, #1C1C1E 89.764%, #1C1C1E 100%)",
        },
      };
    case 4:
    default:
      return {
        mainSrc: darkImg4Main,
        mainWrapStyle: toLayerStyle(376, 437, 0, 30, 265, 407),
        mainImgStyle: {
          position: "absolute" as const,
          left: "-24.53%",
          top: "0%",
          width: "124.53%",
          height: "121.62%",
          maxWidth: "none" as const,
        },
        calloutSrc: darkImg4Callout,
        calloutStyle: toLayerStyle(376, 437, 195, 17, 165, 131),
        gradientStyle: {
          left: toPercent(1, 376),
          top: toPercent(316, 437),
          width: toPercent(375, 376),
          height: toPercent(177, 437),
          background:
            "linear-gradient(180deg, rgba(28,28,30,0) 0%, #1C1C1E 56.426%, #1C1C1E 89.764%, #1C1C1E 100%)",
        },
      };
  }
}

export const ActivationDarkHeroArt: React.FC<DarkHeroArtProps> = ({
  step,
  className,
  alt,
}) => {
  const heroSize = HERO_SIZE[step];
  const art = renderDarkHeroStep(step);

  return (
    <div
      className={className}
      role="img"
      aria-label={alt}
      style={{
        position: "relative",
        width: "100%",
        aspectRatio: `${heroSize.width} / ${heroSize.height}`,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          overflow: "hidden",
          ...art.mainWrapStyle,
        }}
      >
        <img src={art.mainSrc} alt="" aria-hidden style={art.mainImgStyle} />
      </div>

      {art.calloutSrc && art.calloutStyle ? (
        <img
          src={art.calloutSrc}
          alt=""
          aria-hidden
          style={{
            position: "absolute",
            objectFit: "cover",
            ...art.calloutStyle,
          }}
        />
      ) : null}

      <div
        aria-hidden
        style={{
          position: "absolute",
          pointerEvents: "none",
          ...art.gradientStyle,
        }}
      />
    </div>
  );
};

const DarkPpFooterArt: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div
      className={className}
      role="img"
      aria-label="Powered by Paytm Protect"
      style={{
        position: "relative",
        width: "100%",
        aspectRatio: "376 / 70",
        overflow: "hidden",
        backgroundColor: "#4F6572",
        backgroundImage:
          "radial-gradient(circle, rgba(255,255,255,0.4) 1.2px, transparent 1.2px)",
        backgroundSize: "11.14px 10.47px",
      }}
    >
      <img
        src={ppFooterDarkEllipse}
        alt=""
        aria-hidden
        style={{
          position: "absolute",
          left: "-21.94%",
          top: "-80.59%",
          width: "139.36%",
          height: "391.43%",
          opacity: 0.5,
          maxWidth: "none",
        }}
      />
      <img
        src={ppFooterDarkLeftLines}
        alt=""
        aria-hidden
        style={{
          position: "absolute",
          left: "-1.31%",
          top: "-40.53%",
          width: "36.94%",
          height: "203.84%",
          maxWidth: "none",
        }}
      />
      <img
        src={ppFooterDarkRightLines}
        alt=""
        aria-hidden
        style={{
          position: "absolute",
          right: "-1.31%",
          top: "-40.53%",
          width: "36.94%",
          height: "203.84%",
          transform: "scaleX(-1)",
          maxWidth: "none",
        }}
      />
      <img
        src={ppFooterDarkPoweredBy}
        alt=""
        aria-hidden
        style={{
          position: "absolute",
          left: "31.38%",
          top: "43.25%",
          width: "7.12%",
          height: "17.69%",
          maxWidth: "none",
        }}
      />
      <img
        src={ppFooterDarkShield}
        alt=""
        aria-hidden
        style={{
          position: "absolute",
          left: "39.38%",
          top: "40.03%",
          width: "3.32%",
          height: "21.72%",
          maxWidth: "none",
        }}
      />
      <img
        src={ppFooterDarkLogo}
        alt=""
        aria-hidden
        style={{
          position: "absolute",
          left: "43.69%",
          top: "40.34%",
          width: "11.26%",
          height: "18.4%",
          maxWidth: "none",
        }}
      />
      <img
        src={ppFooterDarkProtect}
        alt=""
        aria-hidden
        style={{
          position: "absolute",
          left: "55.77%",
          top: "43.25%",
          width: "12.84%",
          height: "15.49%",
          maxWidth: "none",
        }}
      />
    </div>
  );
};

export const PpFooterArt: React.FC<PpFooterArtProps> = ({
  themeMode = "light",
  className,
}) => {
  if (themeMode === "dark") {
    return <DarkPpFooterArt className={className} />;
  }

  return (
    <img
      src={ppFooterLightImg}
      alt="Powered by Paytm Protect"
      className={className}
      width={376}
      height={70}
    />
  );
};
