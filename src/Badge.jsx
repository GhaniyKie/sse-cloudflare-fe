const colors = {
  online: "#15803d",
  reboot: "#ca8a04",
  offline: "#6b7280",
};

export default function Badge({ status }) {
  const s = status || "offline";
  return (
    <span
      style={{
        display: "inline-block",
        fontSize: "0.7rem",
        fontWeight: 600,
        textTransform: "uppercase",
        letterSpacing: "0.04em",
        padding: "0.15rem 0.45rem",
        borderRadius: 4,
        color: "#fff",
        background: colors[s] || colors.offline,
      }}
    >
      {s}
    </span>
  );
}
