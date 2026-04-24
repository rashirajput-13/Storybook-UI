import React, { useCallback, useRef, useState } from "react";

import ActivationDoubleChecker from "./ActivationDoubleChecker";
import ContactPickerDoubleChecker from "./ContactPickerDoubleChecker";
import RequestDoubleChecker from "./RequestDoubleChecker";
import type { ActivationDoubleCheckerThemeMode } from "./ActivationDoubleCheckerThemeArt";

export interface ActivationDoubleCheckerFlowProps {
  /**
   * Called when the user taps back on activation step 1 (e.g. return to Paytm Protect).
   */
  onExitFromStep1?: () => void;
  /** Standalone demo: e.g. `action("back")` from a `.stories.tsx` file. */
  onLogStep1Back?: () => void;
  /** Fires when the user taps Send Request on screen 106. */
  onSendRequest?: () => void;
  /** Shared theme mode for image assets used across the flow. */
  themeMode?: ActivationDoubleCheckerThemeMode;
}

const TOTAL_STEPS = 4;
const SLIDE_DURATION_MS = 400;
const SWIPE_THRESHOLD = 50;
const STEPS = [1, 2, 3, 4] as const;

/**
 * Demo shell: carousel steps 1–4 → contact picker → request screen (matches Figma 101–106).
 */
export const ActivationDoubleCheckerFlow: React.FC<
  ActivationDoubleCheckerFlowProps
> = ({ onExitFromStep1, onLogStep1Back, onSendRequest, themeMode = "light" }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [dragOffset, setDragOffset] = useState(0);
  const [isSliding, setIsSliding] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const [showRequest, setShowRequest] = useState(false);
  const [selectedContact, setSelectedContact] = useState<{ name: string }>({
    name: "",
  });
  const dragStartRef = useRef<{ x: number; y: number; time: number } | null>(
    null,
  );
  const containerRef = useRef<HTMLDivElement>(null);

  const slideTo = useCallback(
    (next: number) => {
      if (next < 1 || next > TOTAL_STEPS || isSliding) return;
      setDragOffset(0);
      setIsSliding(true);
      setCurrentStep(next);
      setTimeout(() => setIsSliding(false), SLIDE_DURATION_MS);
    },
    [isSliding],
  );

  const openPicker = useCallback(() => {
    setShowPicker(true);
  }, []);

  const closePicker = useCallback(() => {
    setShowPicker(false);
  }, []);

  const openRequest = useCallback((contact: { name: string }) => {
    setSelectedContact(contact);
    setShowRequest(true);
  }, []);

  const closeRequest = useCallback(() => {
    setShowRequest(false);
  }, []);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (isSliding || showPicker) return;
      dragStartRef.current = { x: e.clientX, y: e.clientY, time: Date.now() };
      (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    },
    [isSliding, showPicker],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!dragStartRef.current || isSliding) return;
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dx) < 10) return;
      const clamped =
        (currentStep === 1 && dx > 0) ||
        (currentStep === TOTAL_STEPS && dx < 0)
          ? dx * 0.3
          : dx;
      setDragOffset(clamped);
    },
    [currentStep, isSliding],
  );

  const handlePointerUp = useCallback(() => {
    if (!dragStartRef.current) return;
    const elapsed = Date.now() - dragStartRef.current.time;
    const velocity = Math.abs(dragOffset) / Math.max(elapsed, 1);
    const shouldAdvance =
      Math.abs(dragOffset) > SWIPE_THRESHOLD || velocity > 0.5;

    if (shouldAdvance && dragOffset < 0 && currentStep < TOTAL_STEPS) {
      slideTo(currentStep + 1);
    } else if (shouldAdvance && dragOffset > 0 && currentStep > 1) {
      slideTo(currentStep - 1);
    } else {
      setDragOffset(0);
    }
    dragStartRef.current = null;
  }, [dragOffset, currentStep, slideTo]);

  const shellStyle: React.CSSProperties = {
    margin: "0 auto",
    width: "100%",
    maxWidth: 376,
    minHeight: "100vh",
    boxSizing: "border-box",
    background: "var(--surface-level-4)",
    overflow: "hidden",
    position: "relative",
    touchAction: "pan-y",
    cursor: showPicker ? "default" : "grab",
  };

  const containerWidth = containerRef.current?.clientWidth ?? 376;
  const baseTranslate = -((currentStep - 1) * containerWidth);
  const translateX = baseTranslate + dragOffset;
  const slideWrapStyle: React.CSSProperties = {
    display: "flex",
    width: `${TOTAL_STEPS * 100}%`,
    transition:
      isSliding || (!dragStartRef.current && dragOffset !== 0)
        ? `transform ${SLIDE_DURATION_MS}ms ease-in-out`
        : "none",
    transform: `translateX(${translateX}px)`,
    minHeight: "100vh",
    willChange: "transform",
  };

  const panelStyle: React.CSSProperties = {
    width: `${100 / TOTAL_STEPS}%`,
    flexShrink: 0,
  };

  const pickerOverlayStyle: React.CSSProperties = {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    minHeight: "100vh",
    zIndex: 10,
    overflowY: "auto",
  };

  const handleStep1Back = useCallback(() => {
    if (onExitFromStep1) {
      onExitFromStep1();
    } else {
      onLogStep1Back?.();
    }
  }, [onExitFromStep1, onLogStep1Back]);

  return (
    <div
      ref={containerRef}
      style={shellStyle}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <div style={slideWrapStyle}>
        {STEPS.map((step) => (
          <div key={step} style={panelStyle}>
            <ActivationDoubleChecker
              step={step}
              themeMode={themeMode}
              onBack={
                step === 1
                  ? handleStep1Back
                  : () => slideTo(currentStep - 1)
              }
              onActivate={openPicker}
            />
          </div>
        ))}
      </div>

      {showPicker && (
        <div style={pickerOverlayStyle}>
          <ContactPickerDoubleChecker
            onBack={closePicker}
            onSelectContact={(c) => openRequest(c)}
          />
        </div>
      )}

      {showRequest && (
        <div
          style={{
            ...pickerOverlayStyle,
            zIndex: 20,
          }}
        >
          <RequestDoubleChecker
            contactName={selectedContact.name}
            themeMode={themeMode}
            onBack={closeRequest}
            onSendRequest={onSendRequest}
          />
        </div>
      )}
    </div>
  );
};

export default ActivationDoubleCheckerFlow;
