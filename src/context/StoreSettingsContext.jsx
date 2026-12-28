import { useState, useEffect, useCallback } from "react";
import api from "../utils/api.js";
import { useRealtimeEvent } from "../utils/useRealtimeEvent.js";
import {
  DEFAULT_PUBLIC_SETTINGS,
  StoreSettingsContext,
} from "./storeSettingsContextObj.js";

export const StoreSettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState(DEFAULT_PUBLIC_SETTINGS);

  const refreshSettings = useCallback(async () => {
    try {
      const res = await api.get("/settings/public");
      if (res.data?.data) {
        setSettings((prev) => ({
          ...prev,
          ...res.data.data,
        }));
      }
    } catch {
      // Keep default fallback settings
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get("/settings/public");
        if (!cancelled && res.data?.data) {
          setSettings((prev) => ({
            ...prev,
            ...res.data.data,
          }));
        }
      } catch {
        // Keep default fallback settings
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useRealtimeEvent("settings:updated", refreshSettings);

  return (
    <StoreSettingsContext.Provider value={{ settings, refreshSettings }}>
      {children}
    </StoreSettingsContext.Provider>
  );
};
