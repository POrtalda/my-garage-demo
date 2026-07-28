import { registerSW } from "virtual:pwa-register";

export const updateServiceWorker = registerSW({
  immediate: true,
  onRegisterError(error) {
    console.error("Registrazione PWA non riuscita:", error);
  },
});
