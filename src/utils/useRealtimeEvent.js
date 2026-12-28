import { useEffect, useRef } from "react";

let sharedSource = null;
const listeners = new Map(); // eventName -> Set<callback>

const getEventsUrl = () => {
  const base = String(import.meta.env.VITE_BASE_URL || "").replace(/\/+$/, "");
  return `${base}/events`;
};

const ensureEventSource = () => {
  if (sharedSource || typeof window === "undefined") return sharedSource;

  const es = new EventSource(getEventsUrl());
  const eventTypes = ["products:updated", "settings:updated", "reviews:updated"];

  for (const evt of eventTypes) {
    es.addEventListener(evt, (messageEvent) => {
      let data = {};
      try {
        data = messageEvent.data ? JSON.parse(messageEvent.data) : {};
      } catch {
        data = {};
      }
      const cbs = listeners.get(evt);
      if (cbs) {
        for (const cb of cbs) {
          cb(data);
        }
      }
    });
  }

  sharedSource = es;
  return sharedSource;
};

/**
 * Subscribe to a backend Server-Sent Event in real time.
 */
export const useRealtimeEvent = (eventName, handler) => {
  const handlerRef = useRef(handler);
  useEffect(() => {
    handlerRef.current = handler;
  }, [handler]);

  useEffect(() => {
    ensureEventSource();
    if (!listeners.has(eventName)) {
      listeners.set(eventName, new Set());
    }
    const set = listeners.get(eventName);
    const listener = (data) => handlerRef.current?.(data);
    set.add(listener);

    return () => {
      set.delete(listener);
    };
  }, [eventName]);
};
