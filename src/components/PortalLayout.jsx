import {
  Bell,
  CalendarDays,
  ChevronRight,
  LayoutDashboard,
  LogOut,
  Menu,
  Megaphone,
  Search,
  UserRound,
  UsersRound,
  X,
} from "lucide-react";
import Brand from "./Brand";

const menu = [
  ["dashboard", "Dashboard", LayoutDashboard],
  ["schedule", "Jadwal Pelajaran", CalendarDays],
  ["announcements", "Pengumuman", Megaphone],
  ["students", "Data Siswa", UsersRound],
  ["profile", "Profil Pengguna", UserRound],
];

export default function PortalLayout({
  route,
  navigate,
  logout,
  title,
  eyebrow,
  children,
  notificationsOpen,
  setNotificationsOpen,
}) {
  const toggleMenu = () => document.body.classList.toggle("menu-open");
  return (
    <div className="portal">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <Brand light />
        </div>
        <nav className="side-nav">
          <span className="nav-label">MENU UTAMA</span>
          {menu.map(([key, label, Icon]) => (
            <button
              key={key}
              className={
                route === key || (key === "profile" && route === "profile-saved") ? "active" : ""
              }
              onClick={() => {
                navigate(key);
                document.body.classList.remove("menu-open");
              }}
            >
              <Icon size={19} /> <span>{label}</span>
              {key === "announcements" && <b className="nav-badge">3</b>}
            </button>
          ))}
        </nav>
        <div className="sidebar-user">
          <div className="avatar">AR</div>
          <div>
            <strong>Aulia Rahma</strong>
            <span>Siswa · XI IPA 2</span>
          </div>
        </div>
        <button className="logout" onClick={logout}>
          <LogOut size={18} /> Keluar
        </button>
      </aside>
      <div className="mobile-scrim" onClick={() => document.body.classList.remove("menu-open")} />
      <main className="portal-main">
        <header className="topbar">
          <button className="icon-btn mobile-menu" onClick={toggleMenu} aria-label="Buka menu">
            <Menu />
          </button>
          <div className="top-search">
            <Search size={18} />
            <input placeholder="Cari informasi..." />
          </div>
          <div className="top-actions">
            <button
              className="icon-btn notification-button"
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              aria-label="Notifikasi"
            >
              <Bell size={20} />
              <span>3</span>
            </button>
            <button className="top-profile" onClick={() => navigate("profile")}>
              <div className="avatar small">AR</div>
              <span>Aulia Rahma</span>
              <ChevronRight size={16} />
            </button>
          </div>
        </header>
        <section className="page-content">
          <div className="page-heading">
            {eyebrow && <span>{eyebrow}</span>}
            <h1>{title}</h1>
          </div>
          {children}
        </section>
      </main>
      {notificationsOpen && (
        <aside className="notification-panel">
          <div className="panel-head">
            <div>
              <h3>Notifikasi</h3>
              <span>3 belum dibaca</span>
            </div>
            <button className="icon-btn" onClick={() => setNotificationsOpen(false)}>
              <X size={20} />
            </button>
          </div>
          <button className="mark-read">Tandai semua sudah dibaca</button>
          <div className="notification-list">
            {[
              [
                "Jadwal ujian telah diperbarui",
                "Periksa jadwal UTS semester ganjil.",
                "5 menit lalu",
              ],
              [
                "Pengumuman kegiatan sekolah",
                "Pendaftaran lomba Hari Olahraga Nasional dibuka.",
                "2 jam lalu",
              ],
              [
                "Pengingat administrasi",
                "Pembayaran komite paling lambat 20 September.",
                "Kemarin",
              ],
            ].map((item, i) => (
              <button
                key={item[0]}
                onClick={() => {
                  navigate("announcements");
                  setNotificationsOpen(false);
                }}
              >
                <i className={`notice-dot dot-${i}`} />
                <div>
                  <strong>{item[0]}</strong>
                  <p>{item[1]}</p>
                  <span>{item[2]}</span>
                </div>
              </button>
            ))}
          </div>
          <button className="panel-footer" onClick={() => navigate("announcements")}>
            Lihat semua pengumuman <ChevronRight size={16} />
          </button>
        </aside>
      )}
    </div>
  );
}
