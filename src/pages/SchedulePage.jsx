import { Clock3, MapPin, UserRound } from "lucide-react";
import { useState } from "react";
import PortalLayout from "../components/PortalLayout";
import { schedule } from "../data";

export default function SchedulePage(props) {
  const [day, setDay] = useState("Senin");
  return (
    <PortalLayout {...props} title="Jadwal Pelajaran" eyebrow="AKADEMIK">
      <p className="heading-note">
        Kelas XI IPA 2 <i /> Semester Ganjil 2025/2026
      </p>
      <div className="schedule-toolbar">
        <div>
          {Object.keys(schedule).map((item) => (
            <button
              className={day === item ? "active" : ""}
              onClick={() => setDay(item)}
              key={item}
            >
              {item}
            </button>
          ))}
        </div>
        <span>{schedule[day].length} mata pelajaran</span>
      </div>
      <section className="schedule-list">
        <div className="day-heading">
          <span>{day.slice(0, 3).toUpperCase()}</span>
          <div>
            <strong>{day}</strong>
            <small>{day === "Senin" ? "15 September 2025" : "Jadwal mingguan"}</small>
          </div>
        </div>
        {schedule[day].map((item, i) => (
          <article key={item[1]}>
            <div className="schedule-time">
              <Clock3 size={16} />
              <strong>{item[0]}</strong>
              <small>{i === 2 ? "90 menit" : "90 menit"}</small>
            </div>
            <span className={`subject-line l${i}`} />
            <div className="schedule-subject">
              <span>MATA PELAJARAN</span>
              <strong>{item[1]}</strong>
            </div>
            <div className="schedule-meta">
              <p>
                <UserRound size={16} />
                <span>
                  <small>Guru Pengampu</small>
                  <b>{item[2]}</b>
                </span>
              </p>
              <p>
                <MapPin size={16} />
                <span>
                  <small>Ruangan</small>
                  <b>{item[3]}</b>
                </span>
              </p>
            </div>
            <button className="detail-button">Lihat Detail</button>
          </article>
        ))}
      </section>
    </PortalLayout>
  );
}
