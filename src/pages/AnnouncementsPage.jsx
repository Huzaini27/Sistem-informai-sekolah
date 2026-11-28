import { ArrowRight, CalendarDays, Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import PortalLayout from "../components/PortalLayout";
import { announcements } from "../data";

export default function AnnouncementsPage(props) {
  const [filter, setFilter] = useState("Semua");
  const [query, setQuery] = useState("");
  const [selectedAnnouncement, setSelectedAnnouncement] = useState(null);
  const normalizedQuery = query.trim().toLowerCase();
  const filtered = announcements.filter(
    (item) =>
      (filter === "Semua" || item.category === filter) &&
      `${item.title} ${item.text} ${item.category} ${item.date}`
        .toLowerCase()
        .includes(normalizedQuery),
  );

  useEffect(() => {
    if (!selectedAnnouncement) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setSelectedAnnouncement(null);
    };

    document.addEventListener("keydown", closeOnEscape);
    document.body.classList.add("modal-open");
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.classList.remove("modal-open");
    };
  }, [selectedAnnouncement]);

  return (
    <PortalLayout {...props} title="Pengumuman Sekolah" eyebrow="INFORMASI">
      <p className="heading-note">
        Temukan informasi akademik, kegiatan, dan administrasi terbaru.
      </p>
      <div className="filter-row">
        <div className="announcement-tabs">
          {["Semua", "Akademik", "Kegiatan", "Administrasi"].map((item) => (
            <button
              className={filter === item ? "active" : ""}
              onClick={() => setFilter(item)}
              key={item}
              type="button"
              aria-pressed={filter === item}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="table-search">
          <Search size={17} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari pengumuman..."
            aria-label="Cari pengumuman"
          />
          {query && (
            <button
              className="search-clear"
              type="button"
              onClick={() => setQuery("")}
              aria-label="Hapus pencarian"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>
      {filtered.length > 0 ? (
        <section className="announcement-grid" aria-live="polite">
          {filtered.map((item, i) => (
            <article
              key={item.title}
              className={
                i === 0 && filter === "Semua" && !normalizedQuery
                  ? "featured-announcement"
                  : ""
              }
            >
              <div>
                <span className={`category ${item.category.toLowerCase()}`}>
                  {item.category}
                </span>
                {i === 0 && filter === "Semua" && !normalizedQuery && (
                  <b className="important">PENTING</b>
                )}
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <footer>
                <span>
                  <CalendarDays size={15} /> {item.date}
                </span>
                <button type="button" onClick={() => setSelectedAnnouncement(item)}>
                  Baca selengkapnya <ArrowRight size={15} />
                </button>
              </footer>
            </article>
          ))}
        </section>
      ) : (
        <section className="announcement-empty" aria-live="polite">
          <Search size={28} />
          <h3>Pengumuman tidak ditemukan</h3>
          <p>Coba kata kunci lain atau pilih kategori yang berbeda.</p>
          <button
            type="button"
            className="button button-primary"
            onClick={() => {
              setQuery("");
              setFilter("Semua");
            }}
          >
            Tampilkan semua pengumuman
          </button>
        </section>
      )}

      {selectedAnnouncement && (
        <div
          className="announcement-modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedAnnouncement(null);
          }}
        >
          <section
            className="announcement-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="announcement-title"
          >
            <header>
              <span
                className={`category ${selectedAnnouncement.category.toLowerCase()}`}
              >
                {selectedAnnouncement.category}
              </span>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setSelectedAnnouncement(null)}
                aria-label="Tutup detail pengumuman"
              >
                <X size={20} />
              </button>
            </header>
            <h2 id="announcement-title">{selectedAnnouncement.title}</h2>
            <div className="announcement-modal-date">
              <CalendarDays size={16} />
              Dipublikasikan {selectedAnnouncement.date}
            </div>
            <p>{selectedAnnouncement.text}</p>
            <button
              type="button"
              className="button button-primary"
              onClick={() => setSelectedAnnouncement(null)}
            >
              Tutup
            </button>
          </section>
        </div>
      )}
    </PortalLayout>
  );
}
