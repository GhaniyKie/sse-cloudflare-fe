import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { apiUrl } from "./api.js";
import { useStatusStream } from "./useStatusStream.js";
import Badge from "./Badge.jsx";

export default function ItemDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [err, setErr] = useState(null);
  const statusById = useStatusStream();

  useEffect(() => {
    let cancelled = false;
    setErr(null);
    setItem(null);
    fetch(apiUrl(`/api/items/${id}`))
      .then((r) => {
        if (r.status === 404) throw new Error("not found");
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      })
      .then((data) => {
        if (!cancelled) setItem(data);
      })
      .catch((e) => {
        if (!cancelled) setErr(String(e.message || e));
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  const live = item ? statusById[item.id] ?? item.status : null;

  return (
    <section>
      <p style={{ marginBottom: "0.75rem" }}>
        <Link to="/">← Fleet</Link>
      </p>
      <h2 style={{ fontSize: "1rem", marginBottom: "0.75rem" }}>Item (detail)</h2>
      {err && <p style={{ color: "#b91c1c" }}>{err}</p>}
      {item && (
        <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <span>
            <strong>{item.name}</strong> <span style={{ color: "#888" }}>({item.id})</span>
          </span>
          <Badge status={live} />
        </div>
      )}
    </section>
  );
}
