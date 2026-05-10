import { Outlet, Link } from "react-router-dom";

export default function App() {
  return (
    <div style={{ fontFamily: "system-ui", maxWidth: 1040, margin: "1.5rem auto", padding: "0 1rem" }}>
      <header style={{ marginBottom: "1.25rem" }}>
        <h1 style={{ fontSize: "1.15rem", fontWeight: 600 }}>PoC SSE + Cloudflare</h1>
        <nav>
          <Link to="/">Fleet</Link>
        </nav>
      </header>
      <Outlet />
    </div>
  );
}
