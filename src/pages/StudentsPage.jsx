import { Download, Search, SlidersHorizontal, UsersRound } from "lucide-react";
import { useState } from "react";
import PortalLayout from "../components/PortalLayout";
import { students } from "../data";

export default function StudentsPage(props) {
  const [query, setQuery] = useState("");
  const [classFilter, setClassFilter] = useState("Semua Kelas");
  const filtered = students.filter(
    (student) =>
      (classFilter === "Semua Kelas" || student[2] === classFilter) &&
      `${student[0]} ${student[1]}`.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <PortalLayout {...props} title="Data Siswa" eyebrow="DATA AKADEMIK">
      <p className="heading-note">
        Daftar siswa aktif SMA Negeri 1 Gerung tahun pelajaran 2025/2026.
      </p>
      <div className="student-stat">
        <span>
          <UsersRound />
        </span>
        <div>
          <small>Total Siswa Aktif</small>
          <strong>
            1.248 <i>siswa</i>
          </strong>
        </div>
        <p>
          <b>+32 siswa</b> dari tahun lalu
        </p>
      </div>
      <section className="table-card">
        <div className="table-tools">
          <div className="table-search wide">
            <Search size={18} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari berdasarkan nama atau NIS..."
            />
          </div>
          <div className="select-wrap">
            <SlidersHorizontal size={16} />
            <select value={classFilter} onChange={(e) => setClassFilter(e.target.value)}>
              <option>Semua Kelas</option>
              {[...new Set(students.map((s) => s[2]))].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <button className="button button-outline">
            <Download size={17} /> Unduh Data
          </button>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>NO</th>
                <th>NIS</th>
                <th>NAMA SISWA</th>
                <th>KELAS</th>
                <th>JENIS KELAMIN</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((student, i) => (
                <tr key={student[0]}>
                  <td>{String(i + 1).padStart(2, "0")}</td>
                  <td>
                    <b>{student[0]}</b>
                  </td>
                  <td>
                    <div className="student-name">
                      <span>
                        {student[1]
                          .split(" ")
                          .map((x) => x[0])
                          .join("")
                          .slice(0, 2)}
                      </span>
                      <strong>{student[1]}</strong>
                    </div>
                  </td>
                  <td>{student[2]}</td>
                  <td>{student[3]}</td>
                  <td>
                    <span className="status">{student[4]}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="table-footer">
          Menampilkan {filtered.length} dari 1.248 siswa{" "}
          <span>
            ‹ <b>1</b> 2 3 ··· 125 ›
          </span>
        </div>
      </section>
    </PortalLayout>
  );
}
