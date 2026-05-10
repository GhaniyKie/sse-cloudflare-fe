import { useEffect, useRef, useState } from "react";
import { apiUrl } from "./api.js";

/**
 * Subscribes to GET /api/items/events; merges { id -> status } from snapshot + events.
 */
export function useStatusStream() {
  const [statusById, setStatusById] = useState({});
  const ref = useRef(statusById);
  ref.current = statusById;

  useEffect(() => {
    const url = apiUrl("/api/items/events");
    const es = new EventSource(url);

    const onStatus = (ev) => {
      try {
        const { id, status } = JSON.parse(ev.data);
        if (!id) return;
        setStatusById((prev) => ({ ...prev, [id]: status }));
      } catch {
        /* ignore */
      }
    };

    es.addEventListener("status", onStatus);
    es.onerror = () => {
      /* browser auto-reconnects */
    };

    return () => {
      es.removeEventListener("status", onStatus);
      es.close();
    };
  }, []);

  return statusById;
}
