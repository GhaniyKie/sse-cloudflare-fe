import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { apiUrl } from "./api.js";
import { useStatusStream } from "./useStatusStream.js";
import Badge from "./Badge.jsx";

function sortById(a, b) {
  return Number(a.id) - Number(b.id);
}

export default function ItemList() {
  const [items, setItems] = useState([]);
  const [err, setErr] = useState(null);
  const statusById = useStatusStream();

  useEffect(() => {
    let cancelled = false;
    fetch(apiUrl("/api/items"))
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      })
      .then((data) => {
        if (!cancelled) setItems(Array.isArray(data) ? [...data].sort(sortById) : []);
      })
      .catch((e) => {
        if (!cancelled) setErr(String(e.message || e));
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const summary = useMemo(() => {
    let online = 0;
    let reboot = 0;
    let offline = 0;
    for (const it of items) {
      const s = statusById[it.id] ?? it.status;
      if (s === "online") online++;
      else if (s === "reboot") reboot++;
      else offline++;
    }
    return { online, reboot, offline, total: items.length };
  }, [items, statusById]);

  return (
    <section>
      <h2 style={{ fontSize: "1.05rem", marginBottom: "0.35rem" }}>Fleet</h2>
      <p style={{ fontSize: "0.82rem", color: "#555", marginBottom: "0.85rem", lineHeight: 1.45 }}>
        {summary.total} perangkat · badge live dari SSE <code style={{ fontSize: "0.78em" }}>/api/items/events</code>
      </p>

      {err && <p style={{ color: "#b91c1c", marginBottom: "0.75rem" }}>{err}</p>}

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "0.5rem 1rem",
          marginBottom: "1rem",
          padding: "0.65rem 0.85rem",
          background: "#f4f4f5",
          borderRadius: 8,
          fontSize: "0.8rem",
        }}
      >
        <span>
          <strong style={{ color: "#15803d" }}>{summary.online}</strong> online
        </span>
        <span>
          <strong style={{ color: "#ca8a04" }}>{summary.reboot}</strong> reboot
        </span>
        <span>
          <strong style={{ color: "#6b7280" }}>{summary.offline}</strong> offline
        </span>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
          gap: "0.65rem",
        }}
      >
        {items.map((it) => {
          const live = statusById[it.id] ?? it.status;
          return (
            <Link
              key={it.id}
              to={`/items/${it.id}`}
              style={{
                textDecoration: "none",
                color: "inherit",
                border: "1px solid #e4e4e7",
                borderRadius: 8,
                padding: "0.55rem 0.65rem",
                background: "#fafafa",
                display: "flex",
                flexDirection: "column",
                gap: 6,
                minHeight: 72,
                transition: "border-color 0.15s, box-shadow 0.15s",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                <span style={{ fontWeight: 600, fontSize: "0.82rem", letterSpacing: "0.02em" }}>{it.name}</span>
                <span style={{ fontSize: "0.68rem", color: "#71717a", fontVariantNumeric: "tabular-nums" }}>#{it.id}</span>
              </div>
              <div style={{ marginTop: "auto" }}>
                <Badge status={live} />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
