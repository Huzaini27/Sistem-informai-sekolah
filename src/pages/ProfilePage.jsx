import { Camera, Check, Mail, MapPin, Phone, Save, UserRound } from "lucide-react";
import { useState } from "react";
import PortalLayout from "../components/PortalLayout";

export default function ProfilePage({ savedView, ...props }) {
  const [error, setError] = useState("");
  const submit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (!String(data.get("email")).includes("@")) {
      setError("Masukkan alamat email yang valid.");
      return;
    }
    props.navigate("profile-saved");
  };
  return (
    <PortalLayout
      {...props}
      route={savedView ? "profile-saved" : "profile"}
      title="Profil Pengguna"
      eyebrow="PENGATURAN AKUN"
    >
      <p className="heading-note">Kelola informasi pribadi dan data akunmu.</p>
      {savedView && (
        <div className="success-alert">
          <span>
            <Check size={20} />
          </span>
          <div>
            <strong>Perubahan profil berhasil disimpan</strong>
            <p>Informasi pribadimu telah diperbarui pada sistem.</p>
          </div>
          <button onClick={() => props.navigate("profile")}>Tutup</button>
        </div>
      )}
      <div className="profile-grid">
        <aside className="profile-card">
          <div className="profile-avatar">
            AR
            <button>
              <Camera size={17} />
            </button>
          </div>
          <h2>Aulia Rahma</h2>
          <p>Siswa · XI IPA 2</p>
          <span className="status">Siswa Aktif</span>
          <div className="profile-contact">
            <p>
              <Mail />
              aulia.rahma@email.com
            </p>
            <p>
              <Phone />
              0812 3456 7890
            </p>
            <p>
              <MapPin />
              Gerung, Lombok Barat
            </p>
          </div>
          <button className="button button-outline">
            <Camera size={17} /> Ubah Foto Profil
          </button>
          <small>Format JPG atau PNG. Maks. 2MB.</small>
        </aside>
        <form className="profile-form card" onSubmit={submit}>
          <div className="card-head">
            <div>
              <h3>Informasi Pribadi</h3>
              <p>Pastikan data yang kamu masukkan sudah benar.</p>
            </div>
            <span>
              <UserRound />
            </span>
          </div>
          {error && <div className="form-error">{error}</div>}
          <div className="form-grid">
            <label className="full">
              Nama Lengkap
              <input name="name" defaultValue="Aulia Rahma" />
            </label>
            <label>
              NIS
              <input name="nis" defaultValue="24002" readOnly />
            </label>
            <label>
              Kelas
              <select defaultValue="XI IPA 2">
                <option>XI IPA 2</option>
                <option>XI IPA 1</option>
              </select>
            </label>
            <label>
              Email
              <input name="email" defaultValue="aulia.rahma@email.com" />
            </label>
            <label>
              Nomor HP
              <input name="phone" defaultValue="0812 3456 7890" />
            </label>
            <label>
              Tempat Lahir
              <input defaultValue="Gerung" />
            </label>
            <label>
              Tanggal Lahir
              <input type="date" defaultValue="2008-04-12" />
            </label>
            <label className="full">
              Alamat Lengkap
              <textarea defaultValue="Jl. Soekarno Hatta No. 14, Gerung, Lombok Barat" />
            </label>
          </div>
          <footer className="form-footer">
            <button type="button" className="button button-outline">
              Batalkan
            </button>
            <button className="button">
              <Save size={17} /> Simpan Perubahan
            </button>
          </footer>
        </form>
      </div>
    </PortalLayout>
  );
}
