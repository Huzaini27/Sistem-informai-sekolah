import { ArrowLeft, Clock3, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import PublicHeader from "../components/PublicHeader";

export default function ContactPage({ navigate }) {
  const [sent, setSent] = useState(false);
  return (
    <div className="public-page contact-page">
      <PublicHeader active="contact" navigate={navigate} />
      <section className="contact-hero">
        <span>HUBUNGI KAMI</span>
        <h1>Kami siap membantu Anda.</h1>
        <p>
          Punya pertanyaan mengenai informasi akademik atau layanan sekolah? Sampaikan melalui
          formulir berikut.
        </p>
      </section>
      <section className="contact-layout">
        <div className="contact-info">
          <span className="eyebrow">INFORMASI KONTAK</span>
          <h2>Mari terhubung dengan sekolah.</h2>
          <p>Tim administrasi kami akan menjawab pertanyaan Anda pada jam kerja sekolah.</p>
          {[
            [MapPin, "Alamat Sekolah", "Jl. Soekarno Hatta, Gerung, Lombok Barat, NTB 83363"],
            [Phone, "Telepon", "(0370) 681 234"],
            [Mail, "Email", "info@sman1gerung.sch.id"],
            [Clock3, "Jam Layanan", "Senin–Jumat, 07.00–15.00 WITA"],
          ].map(([Icon, title, text]) => (
            <article key={title}>
              <span>
                <Icon />
              </span>
              <div>
                <strong>{title}</strong>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
        <form
          className="contact-form"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
            e.currentTarget.reset();
          }}
        >
          <h3>Kirim Pesan</h3>
          <p>Isi formulir di bawah dan kami akan segera menghubungi Anda.</p>
          {sent && (
            <div className="success-alert compact">
              <CheckIcon /> Pesan berhasil dikirim. Terima kasih.
            </div>
          )}
          <div className="form-grid">
            <label>
              Nama Lengkap
              <input required placeholder="Masukkan nama Anda" />
            </label>
            <label>
              Email
              <input required type="email" placeholder="nama@email.com" />
            </label>
            <label className="full">
              Subjek
              <select>
                <option>Informasi Akademik</option>
                <option>Administrasi</option>
                <option>Lainnya</option>
              </select>
            </label>
            <label className="full">
              Pesan
              <textarea required placeholder="Tuliskan pesan Anda..." />
            </label>
          </div>
          <button className="button">
            <Send size={17} /> Kirim Pesan
          </button>
        </form>
      </section>
      <button className="back-home" onClick={() => navigate("home")}>
        <ArrowLeft size={16} /> Kembali ke Beranda
      </button>
    </div>
  );
}

function CheckIcon() {
  return <span className="mini-check">✓</span>;
}
