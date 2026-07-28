import { useEffect, useState } from "react";

const isStandaloneMode = () => {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true
  );
};

const isIosDevice = () => {
  return /iphone|ipad|ipod/i.test(window.navigator.userAgent);
};

export default function usePwaInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(isStandaloneMode);
  const [isIos, setIsIos] = useState(isIosDevice);

  useEffect(() => {
    const handleBeforeInstallPrompt = (event) => {
      event.preventDefault();
      setDeferredPrompt(event);
      setIsInstalled(false);
    };

    const handleAppInstalled = () => {
      setDeferredPrompt(null);
      setIsInstalled(true);
    };

    const displayModeQuery = window.matchMedia("(display-mode: standalone)");

    const handleDisplayModeChange = () => {
      setIsInstalled(isStandaloneMode());
    };

    window.addEventListener(
      "beforeinstallprompt",
      handleBeforeInstallPrompt
    );
    window.addEventListener("appinstalled", handleAppInstalled);
    displayModeQuery.addEventListener("change", handleDisplayModeChange);

    setIsIos(isIosDevice());
    setIsInstalled(isStandaloneMode());

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );
      window.removeEventListener("appinstalled", handleAppInstalled);
      displayModeQuery.removeEventListener(
        "change",
        handleDisplayModeChange
      );
    };
  }, []);

  const installApp = async () => {
    if (!deferredPrompt) {
      return {
        outcome: "unavailable",
      };
    }

    await deferredPrompt.prompt();

    const choiceResult = await deferredPrompt.userChoice;

    setDeferredPrompt(null);

    return choiceResult;
  };

  return {
    canInstall: Boolean(deferredPrompt),
    installApp,
    isInstalled,
    isIos,
  };
}
