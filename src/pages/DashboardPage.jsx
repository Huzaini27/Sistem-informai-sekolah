import { ArrowRight, BookOpen, CalendarDays, Clock3, Megaphone, TrendingUp } from "lucide-react";
import PortalLayout from "../components/PortalLayout";
import { announcements, schedule } from "../data";

export default function DashboardPage(props) {
  return (
    <PortalLayout {...props} title="Selamat pagi, Aulia!" eyebrow="Senin, 15 September 2025">
      <p className="heading-note">Berikut ringkasan kegiatan akademikmu hari ini.</p>
      <div className="summary-grid">
        <article>
          <span className="summary-icon blue">
            <BookOpen />
          </span>
          <div>
            <small>Mata Pelajaran Hari Ini</small>
            <strong>4 Pelajaran</strong>
            <p>07.15 – 14.15 WITA</p>
          </div>
        </article>
        <article>
          <span className="summary-icon violet">
            <TrendingUp />
          </span>
          <div>
            <small>Rata-rata Nilai</small>
            <strong>87.5</strong>
            <p className="positive">↑ 2.4 dari semester lalu</p>
          </div>
        </article>
        <article>
          <span className="summary-icon orange">
            <Megaphone />
          </span>
          <div>
            <small>Pengumuman Baru</small>
            <strong>3 Informasi</strong>
            <p>Belum dibaca</p>
          </div>
        </article>
      </div>
      <div className="dashboard-grid">
        <section className="card">
          <div className="card-head">
            <div>
              <h3>Jadwal Hari Ini</h3>
              <p>Senin, 15 September 2025</p>
            </div>
            <button onClick={() => props.navigate("schedule")}>
              Lihat Jadwal Lengkap <ArrowRight size={15} />
            </button>
          </div>
          <div className="mini-schedule">
            {schedule.Senin.slice(0, 3).map((item, i) => (
              <article key={item[1]}>
                <div className={`subject-num c${i}`}>{String(i + 1).padStart(2, "0")}</div>
                <div>
                  <strong>{item[1]}</strong>
                  <span>{item[2]}</span>
                </div>
                <p>
                  <Clock3 size={14} /> {item[0]}
                  <small>{item[3]}</small>
                </p>
              </article>
            ))}
          </div>
        </section>
        <section className="card">
          <div className="card-head">
            <div>
              <h3>Pengumuman Terbaru</h3>
              <p>Informasi penting sekolah</p>
            </div>
            <button onClick={() => props.navigate("announcements")}>
              Lihat Semua <ArrowRight size={15} />
            </button>
          </div>
          <div className="mini-announcements">
            {announcements.slice(0, 3).map((item) => (
              <article key={item.title}>
                <span className={`category ${item.category.toLowerCase()}`}>{item.category}</span>
                <strong>{item.title}</strong>
                <small>{item.date}</small>
              </article>
            ))}
          </div>
        </section>
      </div>
      <section className="quick-banner">
        <span>
          <CalendarDays />
        </span>
        <div>
          <strong>Semester Ganjil 2025/2026</strong>
          <p>Minggu efektif ke-9 dari 18 minggu pembelajaran</p>
        </div>
        <div className="progress">
          <i />
        </div>
        <b>50%</b>
      </section>
    </PortalLayout>
  );
}
