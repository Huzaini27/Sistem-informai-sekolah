import { ArrowLeft, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { useState } from "react";
import Brand from "../components/Brand";

export default function LoginPage({ navigate, onLogin }) {
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState("");
  const submit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (!form.get("identity") || !form.get("password")) {
      setError("NIS atau Kata Sandi Salah");
      return;
    }
    setError("");
    onLogin();
  };
  return (
    <div className="login-page">
      <section className="login-art">
        <button className="back-link" onClick={() => navigate("home")}>
          <ArrowLeft size={17} /> Kembali ke Beranda
        </button>
        <div className="login-message">
          <Brand light />
          <h1>Satu portal untuk semua kebutuhan akademikmu.</h1>
          <p>Akses jadwal, pengumuman, data akademik, dan informasi sekolah dengan lebih mudah.</p>
        </div>
        <div className="login-quote">
          <span>“</span>
          <p>
            Pendidikan adalah paspor menuju masa depan, karena hari esok adalah milik mereka yang
            mempersiapkannya hari ini.
          </p>
        </div>
      </section>
      <section className="login-form-wrap">
        <form className="login-form" onSubmit={submit}>
          <span className="mobile-brand">
            <Brand />
          </span>
          <p className="eyebrow">SELAMAT DATANG KEMBALI</p>
          <h2>Masuk ke Portal</h2>
          <p>Silakan masukkan akun yang telah terdaftar.</p>
          {error && <div className="form-error">{error}</div>}
          <label>
            NIS / Email
            <div className="input-icon">
              <Mail size={18} />
              <input name="identity" placeholder="Masukkan NIS atau email" />
            </div>
          </label>
          <label>
            Kata Sandi
            <div className="input-icon">
              <LockKeyhole size={18} />
              <input
                name="password"
                type={visible ? "text" : "password"}
                placeholder="Masukkan kata sandi"
              />
              <button type="button" onClick={() => setVisible(!visible)}>
                {visible ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </label>
          <div className="form-options">
            <label>
              <input type="checkbox" /> Ingat saya
            </label>
            <button type="button">Lupa kata sandi?</button>
          </div>
          <button className="button login-submit">Masuk ke Portal</button>
          <small className="demo-hint">Mode demo: isi kedua kolom dengan data apa pun.</small>
        </form>
      </section>
    </div>
  );
}
