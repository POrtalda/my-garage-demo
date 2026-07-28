import { useState } from "react";
import usePwaInstall from "../../hooks/usePwaInstall";

export default function PwaInstallButton() {
  const {
    canInstall,
    installApp,
    isInstalled,
    isIos,
  } = usePwaInstall();

  const [showIosHelp, setShowIosHelp] = useState(false);
  const [isInstalling, setIsInstalling] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (!canInstall && !isIos) {
    return null;
  }

  const handleInstall = async () => {
    if (isIos && !canInstall) {
      setShowIosHelp(true);
      return;
    }

    try {
      setIsInstalling(true);
      await installApp();
    } finally {
      setIsInstalling(false);
    }
  };

  return (
    <>
      <button
        type="button"
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2.5 font-extrabold text-blue-700 transition-[transform,background-color,border-color,color] duration-200 hover:-translate-y-px hover:border-blue-500/30 hover:bg-blue-500/15 dark:border-blue-300/20 dark:bg-blue-300/10 dark:text-blue-100 dark:hover:border-blue-300/30 dark:hover:bg-blue-300/15 motion-reduce:transition-none motion-reduce:hover:translate-y-0 max-[420px]:px-3"
        onClick={handleInstall}
        disabled={isInstalling}
      >
        <span aria-hidden="true">↓</span>
        {isInstalling ? "Installazione..." : "Installa app"}
      </button>

      {showIosHelp && (
        <div
          className="fixed inset-0 z-[2000] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-ios-title"
          onClick={() => setShowIosHelp(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl dark:border-white/10 dark:bg-slate-900 dark:text-slate-50"
            onClick={(event) => event.stopPropagation()}
          >
            <h2
              id="pwa-ios-title"
              className="text-xl font-black tracking-tight"
            >
              Installa My Garage
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
              Su iPhone e iPad apri My Garage con Safari, tocca
              Condividi e scegli “Aggiungi alla schermata Home”.
            </p>

            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm">
              <li>Apri questa pagina in Safari.</li>
              <li>Tocca il pulsante Condividi.</li>
              <li>Scegli “Aggiungi alla schermata Home”.</li>
              <li>Conferma premendo “Aggiungi”.</li>
            </ol>

            <button
              type="button"
              className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-blue-600 px-4 py-2.5 font-extrabold text-white transition-colors hover:bg-blue-700"
              onClick={() => setShowIosHelp(false)}
            >
              Ho capito
            </button>
          </div>
        </div>
      )}
    </>
  );
}
