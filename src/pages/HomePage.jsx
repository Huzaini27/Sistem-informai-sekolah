import {
  ArrowRight,
  BookOpen,
  Building2,
  CalendarCheck,
  GraduationCap,
  UsersRound,
} from "lucide-react";
import PublicHeader from "../components/PublicHeader";

export default function HomePage({ navigate }) {
  const stats = [
    ["1.248", "Siswa Aktif", UsersRound],
    ["86", "Tenaga Pendidik", GraduationCap],
    ["36", "Rombel Belajar", Building2],
    ["18", "Ekstrakurikuler", CalendarCheck],
  ];
  return (
    <div className="public-page">
      <PublicHeader active="home" navigate={navigate} />
      <section className="hero">
        <div className="hero-orb one" />
        <div className="hero-orb two" />
        <div className="hero-copy">
          <span className="pill">Sekolah Unggul, Berkarakter, dan Berprestasi</span>
          <h1>
            Membangun Generasi
            <br />
            <em>Cerdas & Berintegritas</em>
          </h1>
          <p>
            Selamat datang di Sistem Informasi Akademik SMA Negeri 1 Gerung. Akses informasi
            sekolah, kegiatan akademik, dan layanan siswa dalam satu portal.
          </p>
          <div className="hero-actions">
            <button className="button" onClick={() => navigate("login")}>
              Masuk ke Portal <ArrowRight size={18} />
            </button>
            <button className="button button-ghost" onClick={() => navigate("contact")}>
              Hubungi Sekolah
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="crest">
            <BookOpen size={64} />
            <strong>SMAN 1</strong>
            <span>GERUNG</span>
          </div>
          <div className="floating-card fc-one">
            <b>Akreditasi</b>
            <strong>A</strong>
          </div>
          <div className="floating-card fc-two">
            <CalendarCheck />
            <span>
              <b>Portal Terpadu</b>
              <small>Informasi real-time</small>
            </span>
          </div>
        </div>
      </section>
      <section className="stats-section">
        <div className="section-intro">
          <span>SEKOLAH KITA</span>
          <h2>Angka yang menceritakan perjalanan kami</h2>
        </div>
        <div className="stats-grid">
          {stats.map(([number, label, Icon]) => (
            <article key={label}>
              <span>
                <Icon size={23} />
              </span>
              <strong>{number}</strong>
              <p>{label}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="home-info">
        <span className="info-label">TENTANG KAMI</span>
        <div>
          <h2>Pendidikan bermutu untuk masa depan gemilang.</h2>
          <p>
            SMA Negeri 1 Gerung berkomitmen menciptakan lingkungan belajar yang inklusif, inovatif,
            dan berpusat pada potensi setiap siswa.
          </p>
        </div>
      </section>
      <footer className="public-footer">
        © 2025 SMA Negeri 1 Gerung · Sistem Informasi Akademik
      </footer>
    </div>
  );
}
