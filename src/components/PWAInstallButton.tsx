import React, {useEffect, useState} from 'react';
import {Download, PlusSquare, Share, Smartphone, X} from 'lucide-react';
import {usePWAInstall} from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'compact' | 'drawer' | 'hero' | 'footer';
  onAfterClick?: () => void;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'hero',
  onAfterClick,
}) => {
  const {isInstallable, isInstalled, isIOS, isMobileBrowser, install} =
    usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    if (!showGuide) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowGuide(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showGuide]);

  // Hide when already running inside installed standalone PWA
  if (isInstalled) {
    return null;
  }

  // Show when native prompt is ready, on iOS Safari, or on mobile browsers
  const canShow = isInstallable || isIOS || isMobileBrowser;
  if (!canShow) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      onAfterClick?.();
      return;
    }
    setShowGuide(true);
  };

  let buttonClass = '';
  let label = 'Install App';

  if (variant === 'compact') {
    buttonClass =
      'inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1.5 text-xs font-bold text-[#0369A1] transition-colors hover:bg-sky-100';
    label = 'Install';
  } else if (variant === 'drawer') {
    buttonClass =
      'flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#0284C7] bg-sky-50 px-5 py-2.5 text-sm font-bold text-[#075985] transition-colors hover:bg-sky-100';
    label = 'Install Mobile App';
  } else if (variant === 'footer') {
    buttonClass =
      'inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-xs font-semibold text-sky-200 transition-colors hover:border-sky-400 hover:text-white';
    label = 'Install App';
  } else {
    buttonClass =
      'inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20';
    label = 'Install Mobile App';
  }

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={buttonClass}
        aria-label="Install Godspeed Taxi Services app on your device"
      >
        {variant === 'drawer' ? (
          <Smartphone className="h-4 w-4 shrink-0" />
        ) : (
          <Download className="h-3.5 w-3.5 shrink-0" />
        )}
        <span>{label}</span>
      </button>

      {showGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-guide-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-sky-100 bg-white p-6 text-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold tracking-wide text-[#0369A1]">
                  Mobile Web App
                </p>
                <h3
                  id="pwa-install-guide-title"
                  className="mt-1 font-display text-lg font-extrabold text-slate-950"
                >
                  {isIOS
                    ? 'Install on iPhone / iPad'
                    : 'Add Godspeed Cab to Home Screen'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Close installation guide"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {isIOS ? (
              <ol className="mt-4 space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <Share className="mt-0.5 h-4 w-4 shrink-0 text-[#0369A1]" />
                  <span>
                    1. Tap the <strong>Share</strong> icon in your Safari
                    toolbar.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <PlusSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#0369A1]" />
                  <span>
                    2. Scroll down and tap <strong>Add to Home Screen</strong>,
                    then tap <strong>Add</strong>.
                  </span>
                </li>
              </ol>
            ) : (
              <ol className="mt-4 space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <Smartphone className="mt-0.5 h-4 w-4 shrink-0 text-[#0369A1]" />
                  <span>
                    1. Open your browser menu (<strong>⋮</strong> in Chrome or
                    browser settings).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <PlusSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#0369A1]" />
                  <span>
                    2. Tap <strong>Install app</strong> or{' '}
                    <strong>Add to Home screen</strong> for instant 1-tap cab
                    booking.
                  </span>
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-5 min-h-[44px] w-full rounded-xl bg-[#0369A1] py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#075985]"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
};
