import Brand from "./Brand";

export default function PublicHeader({ active, navigate }) {
  return (
    <header className="public-header">
      <Brand />
      <nav>
        <button className={active === "home" ? "active" : ""} onClick={() => navigate("home")}>
          Beranda
        </button>
        <button
          className={active === "contact" ? "active" : ""}
          onClick={() => navigate("contact")}
        >
          Kontak
        </button>
        <button className="button button-small" onClick={() => navigate("login")}>
          Masuk ke Portal
        </button>
      </nav>
    </header>
  );
}
