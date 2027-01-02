import { useEffect, useMemo, useState } from "react";
import { GAMES, VISIBLE_GAMES, GAME_CATEGORIES, type GameCategory, type GameInfo } from "./data/games";
import { BOOKS, CATEGORIES, type Book } from "./data/books";
import { useProgress, type Progress } from "./progress";

type StatusFilter = "semua" | "terbuka" | "terkunci";

const NEO = VISIBLE_GAMES[0];
const gameById = (id: string) => GAMES.find((g) => g.id === id)!;
const KAZE = gameById("kaze-pedang-angin");
const pad = (n: number) => String(n).padStart(2, "0");

function Icon({ n, s = 18 }: { n: string; s?: number }) {
  const common = { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  switch (n) {
    case "arrow":
      return <svg {...common}><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>;
    case "book":
      return <svg {...common}><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" /><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5" /></svg>;
    case "lock":
      return <svg {...common}><rect x="5" y="11" width="14" height="9" rx="2.5" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>;
    case "search":
      return <svg {...common}><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></svg>;
    case "close":
      return <svg {...common}><path d="M6 6l12 12M18 6 6 18" /></svg>;
    default:
      return null;
  }
}

function Banner({ game, eager = false, className }: { game: GameInfo; eager?: boolean; className?: string }) {
  return (
    <picture className={className}>
      <source srcSet={game.imageWebp} type="image/webp" />
      <img src={game.image} alt={game.imageAlt} width={1080} height={640} loading={eager ? "eager" : "lazy"} decoding="async" draggable={false} />
    </picture>
  );
}

/* ---------- Nav ---------- */
function Nav({ opened, total }: { opened: number; total: number }) {
  return (
    <header className="nav">
      <a className="brand" href="#top" aria-label="Semuaide GitHub, ke atas">
        <span className="brand-mark" aria-hidden><i /><i /><i /></span>
        Semuaide GitHub
      </a>
      <a className="nav-pill" href="#rak">
        Rak Buku <span className="nav-count mono">{opened}/{total}</span>
      </a>
    </header>
  );
}

/* ---------- 1. Hero ---------- */
function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap hero-copy">
        <span className="badge-line">{VISIBLE_GAMES.length} GAME · 3 KATEGORI</span>
        <h1 id="hero-title" className="display">Main seru.<br />Pulang bawa buku.</h1>
        <p className="sub">Mainkan {VISIBLE_GAMES.length} game langsung dari browser tanpa instal. Setiap ronde membuka ringkasan buku best-seller dunia lengkap dengan sampul aslinya.</p>
        <div className="cta-bar">
          <span className="cta-label"><span className="mono">01</span><i aria-hidden>·</i>{NEO.name}</span>
          <a className="cta-btn" href={NEO.url}>Main Sekarang <Icon n="arrow" s={17} /></a>
        </div>
      </div>
      <div className="wrap hero-visual-wrap">
        <div className="hero-visual">
          <div className="hero-glow" aria-hidden />
          <div className="hero-frame">
            <div className="win-bar">
              <span className="dots" aria-hidden><i /><i /><i /></span>
              <span className="mono win-title">neo-tokyo-survivor</span>
              <span className="mono win-live"><i /> LIVE</span>
            </div>
            <Banner game={NEO} eager className="hero-img" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 2. Feature (Diam / Hidup) ---------- */
function Feature({ progress }: { progress: Progress }) {
  const [alive, setAlive] = useState(true);
  const total = BOOKS.length;
  return (
    <section className={"feature" + (alive ? " is-alive" : " is-still")} aria-labelledby="feature-title">
      <div className="wrap">
        <div className="feature-head">
          <div className="feature-top">
            <span className="kicker mono">02 — FITUR</span>
            <div className="toggle" role="group" aria-label="Gerakan tampilan">
              <button type="button" className={!alive ? "on" : ""} aria-pressed={!alive} onClick={() => setAlive(false)}>Diam</button>
              <button type="button" className={alive ? "on" : ""} aria-pressed={alive} onClick={() => setAlive(true)}>Hidup</button>
            </div>
          </div>
          <h2 id="feature-title" className="display">{VISIBLE_GAMES.length} dunia.<br />Satu rak buku.</h2>
          <p className="feature-note">Bukan cuma main. Setiap ronde, menang atau kalah, meninggalkan buku di rak yang sama. Nyalakan untuk melihatnya bergerak.</p>
        </div>

        <div className="stage">
          <div className="stage-art">
            <Banner game={KAZE} className="stage-img" />
            <span className="glass glass-a"><b className="mono">{progress.unique.length} / {total}</b> Buku Terbuka</span>
            <span className="glass glass-b"><b className="mono">{VISIBLE_GAMES.length}</b> Game</span>
          </div>

          <div className="callout co-1"><span className="co-pill"><i />Skill otomatis</span><span className="co-line" /></div>
          <div className="callout co-2"><span className="co-pill"><i />{BOOKS.length} sampul asli</span><span className="co-line" /></div>
          <div className="callout co-3"><span className="co-line" /><span className="co-pill"><i />Kalah tetap dapat buku</span></div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 3. Games ---------- */
function GameCard({ game, unlocked, index }: { game: GameInfo; unlocked: number; index: number }) {
  return (
    <article className={"game-card" + (game.category === "Horor 3D" ? " is-horror" : "")}>
      <a className="game-banner" href={game.url} aria-label={`Main ${game.name}`} tabIndex={-1}>
        <Banner game={game} />
        <span className="game-index mono">{pad(index + 1)}</span>
        <span className={"game-cat-badge" + (game.category === "Horor 3D" ? " is-horror" : "")}>{game.category}</span>
      </a>
      <div className="game-body">
        <div className="game-meta">
          <span className="mono game-no">{pad(index + 1)} / {pad(VISIBLE_GAMES.length)}</span>
          <span className="game-unlocked mono"><Icon n="book" s={13} /> {unlocked} / {game.bookTotal} buku</span>
        </div>
        <h3>{game.name}</h3>
        <p className="hook">{game.hook}</p>
        <div className="game-foot">
          <div className="tags">{game.pills.map((p) => <span key={p} className="tag">{p}</span>)}</div>
          <a className="play-btn" href={game.url}>Main Sekarang <Icon n="arrow" s={16} /></a>
        </div>
      </div>
    </article>
  );
}

function Games({ progress }: { progress: Progress }) {
  const [activeCat, setActiveCat] = useState<"Semua" | GameCategory>("Semua");

  const counts = useMemo(() => {
    const map: Record<string, number> = { Semua: VISIBLE_GAMES.length };
    for (const g of VISIBLE_GAMES) map[g.category] = (map[g.category] ?? 0) + 1;
    return map;
  }, []);

  const visibleGames = useMemo(
    () => (activeCat === "Semua" ? VISIBLE_GAMES : VISIBLE_GAMES.filter((g) => g.category === activeCat)),
    [activeCat]
  );

  return (
    <section className="games" id="game" aria-labelledby="games-title">
      <div className="wrap">
        <div className="games-head">
          <span className="kicker mono">03 — DAFTAR {VISIBLE_GAMES.length} GAME</span>
          <h2 id="games-title" className="display">Pilih duniamu.</h2>
          <p className="sub-dark">Pilih salah satu dari {VISIBLE_GAMES.length} game dan langsung main di browser: {counts["Aksi & Arkade"] ?? 0} game Aksi &amp; Arkade, {counts["Horor 3D"] ?? 0} game Horor 3D, dan {counts["Santai & Puzzle"] ?? 0} game Santai &amp; Puzzle.</p>
          <div className="game-filters" role="tablist" aria-label="Filter kategori game">
            {GAME_CATEGORIES.filter((c) => (counts[c] ?? 0) > 0).map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={activeCat === c}
                className={"gf-pill" + (activeCat === c ? " on" : "") + (c === "Horor 3D" ? " is-horror" : "")}
                onClick={() => setActiveCat(c)}
              >
                {c} <span className="gf-count mono">{counts[c] ?? 0}</span>
              </button>
            ))}
          </div>
        </div>
        <div className={"cards" + (activeCat !== "Semua" && visibleGames.length <= 2 ? " cards-small" : "")}>
          {visibleGames.map((g) => {
            const globalIdx = VISIBLE_GAMES.indexOf(g);
            return (
              <GameCard key={g.id} game={g} index={globalIdx} unlocked={progress.byGame[g.id]?.length ?? 0} />
            );
          })}
        </div>
        <div className="games-end">
          <p className="soon mono" aria-live="polite">{activeCat === "Semua" ? VISIBLE_GAMES.length + " GAME SIAP DIMAINKAN" : "MENAMPILKAN " + visibleGames.length + " DARI " + VISIBLE_GAMES.length + " GAME · " + activeCat.toUpperCase()}</p>
          {activeCat !== "Semua" && (
            <button type="button" className="gf-pill" onClick={() => setActiveCat("Semua")}>Lihat semua {VISIBLE_GAMES.length} game</button>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------- 4. Rak Buku Gabungan ---------- */
function Cover({ book, locked }: { book: Book; locked: boolean }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={"cover" + (locked ? " is-locked" : "")}>
      {!failed ? (
        <img src={`./covers/${book.id}.jpg`} alt={locked ? `Sampul terkunci ${book.title}` : `Sampul ${book.title}`} loading="lazy" decoding="async" draggable={false} onError={() => setFailed(true)} />
      ) : (
        <div className="cover-fallback"><b>{book.title}</b></div>
      )}
      {locked && <span className="lock-badge"><Icon n="lock" s={14} /></span>}
    </div>
  );
}

function Shelf({ progress, onRead }: { progress: Progress; onRead: (b: Book) => void }) {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<StatusFilter>("semua");
  const [cat, setCat] = useState("Semua");

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return BOOKS.filter((b) => {
      const open = (progress.sources[b.id]?.length ?? 0) > 0;
      if (status === "terbuka" && !open) return false;
      if (status === "terkunci" && open) return false;
      if (cat !== "Semua" && b.category !== cat) return false;
      if (!needle) return true;
      return (b.title + " " + b.author + " " + b.category).toLowerCase().includes(needle);
    });
  }, [q, status, cat, progress]);

  const opened = progress.unique.length;
  const total = BOOKS.length;
  const pct = total ? Math.round((opened / total) * 100) : 0;

  return (
    <section className="rak" id="rak" aria-labelledby="rak-title">
      <div className="wrap">
        <div className="rak-intro">
          <span className="kicker mono light">04 — PUSTAKA ({BOOKS.length} BUKU)</span>
          <h2 id="rak-title" className="display">Rak Buku Gabungan.</h2>
          <p className="sub">Koleksi ini berisi {BOOKS.length} buku. Buku yang kamu buka dari {VISIBLE_GAMES.length} game yang tersedia otomatis muncul di rak ini.</p>
        </div>

        <div className="window">
          <div className="win-bar dark">
            <span className="dots" aria-hidden><i /><i /><i /></span>
            <span className="mono win-title">semuaide-github / rak-buku</span>
            <span className="mono win-live">{opened}/{total}</span>
          </div>

          <div className="window-body">
            <div className="rak-progress">
              <div className="rak-progress-top">
                <p className="rak-count"><b>{opened}</b> <span>/ {total} Buku Terbuka</span></p>
                <span className="mono rak-pct">{pct}%</span>
              </div>
              <div className="bar" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={opened} aria-label={`${opened} dari ${total} buku terbuka`}>
                <span style={{ width: `${Math.max(pct, opened > 0 ? 4 : 0)}%` }} />
              </div>
              <div className="breakdown-groups">
                {GAME_CATEGORIES.filter((c): c is GameCategory => c !== "Semua" && VISIBLE_GAMES.some((g) => g.category === c)).map((c) => {
                  const group = VISIBLE_GAMES.filter((g) => g.category === c);
                  return (
                    <div className="breakdown-group" key={c}>
                      <h3 className="breakdown-title mono">{c} <span>{group.length} game</span></h3>
                      <div className="breakdown">
                        {group.map((g) => (
                          <span key={g.id} className="pill-count" style={{ ["--accent" as string]: g.accent }}>
                            <i />{g.shortName}<b className="mono">{progress.byGame[g.id]?.length ?? 0}</b>
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <label className="search">
              <Icon n="search" s={17} />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari judul, penulis, atau kategori" aria-label="Cari buku" />
              {q && <button type="button" className="clear" onClick={() => setQ("")} aria-label="Hapus pencarian"><Icon n="close" s={15} /></button>}
            </label>

            <div className="seg" role="tablist" aria-label="Filter status buku">
              {([["semua", "Semua"], ["terbuka", "Terbuka"], ["terkunci", "Terkunci"]] as const).map(([id, label]) => (
                <button key={id} role="tab" aria-selected={status === id} className={status === id ? "on" : ""} onClick={() => setStatus(id)}>{label}</button>
              ))}
            </div>

            <div className="cats" aria-label="Filter kategori">
              {["Semua", ...CATEGORIES.filter((category) => BOOKS.some((b) => b.category === category))].map((c) => (
                <button key={c} className={"cat" + (cat === c ? " on" : "")} onClick={() => setCat(c)}>{c}</button>
              ))}
            </div>

            {list.length === 0 ? (
              <p className="empty">Tidak ada buku yang cocok. Coba kata atau filter lain.</p>
            ) : (
              <div className="grid">
                {list.map((b) => {
                  const src = progress.sources[b.id] ?? [];
                  const locked = src.length === 0;
                  return (
                    <button
                      key={b.id}
                      className={"book" + (locked ? " locked" : "")}
                      onClick={() => { if (!locked) onRead(b); }}
                      aria-disabled={locked}
                      aria-label={locked ? `${b.title} masih terkunci` : `Baca ${b.title}`}
                    >
                      <Cover book={b} locked={locked} />
                      <span className="book-title">{b.title}</span>
                      <span className="book-author">{b.author}</span>
                      <span className="sources">
                        {locked ? (
                          <span className="src locked-src"><Icon n="lock" s={10} /> Terkunci</span>
                        ) : (
                          src.map((gid) => {
                            const g = gameById(gid);
                            return <span key={gid} className="src" style={{ ["--accent" as string]: g.accent }}><i />{g.shortName}</span>;
                          })
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Reader ---------- */
function Reader({ book, sources, onClose }: { book: Book; sources: string[]; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div className="sheet-wrap" onClick={onClose}>
      <div className="sheet" role="dialog" aria-modal="true" aria-label={book.title} onClick={(e) => e.stopPropagation()}>
        <div className="grip" />
        <button className="sheet-x" onClick={onClose} aria-label="Tutup"><Icon n="close" s={17} /></button>
        <div className="sheet-scroll">
          <div className="sheet-head">
            <div className="sheet-cover">
              <img src={`./covers/${book.id}.jpg`} alt={`Sampul ${book.title}`} />
            </div>
            <div>
              <span className="tag">{book.category}</span>
              <h2>{book.title}</h2>
              <p className="author">{book.author}</p>
              <div className="sources">
                {sources.map((gid) => {
                  const g = gameById(gid);
                  return <span key={gid} className="src" style={{ ["--accent" as string]: g.accent }}><i />{g.shortName}</span>;
                })}
              </div>
            </div>
          </div>
          <p className="summary">{book.summary}</p>
          <h3 className="chap-h"><Icon n="book" s={16} /> Kerangka &amp; Ringkasan Bab</h3>
          <ol className="chapters">
            {book.chapters.map((c, i) => (
              <li key={i}>
                <span className="ch-n mono">{pad(i + 1)}</span>
                <div>
                  <h4>{c.title}</h4>
                  <p>{c.summary}</p>
                  {c.takeaway && <p className="take"><b>Inti:</b> {c.takeaway}</p>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

/* ---------- 5. CTA + footer ---------- */
function FinalCta() {
  return (
    <section className="final" aria-labelledby="final-title">
      <div className="wrap final-inner">
        <h2 id="final-title" className="display">Mulai sekarang.</h2>
        <p className="final-sub">Satu ronde singkat, satu buku baru di rak.</p>
        <div className="cta-bar dark-bar">
          <span className="cta-label"><span className="mono">01</span><i aria-hidden>·</i>{NEO.name}</span>
          <a className="cta-btn" href={NEO.url}>Main Neo-Tokyo <Icon n="arrow" s={17} /></a>
        </div>
      </div>
      <footer className="footer">
        <div className="wrap footer-inner">
          <span>Semuaide GitHub · {VISIBLE_GAMES.length} Game · {VISIBLE_GAMES.filter((g) => g.category === "Horor 3D").length} Horor Adaptif · {BOOKS.length} Buku</span>
        </div>
      </footer>
    </section>
  );
}

export default function App() {
  const progress = useProgress();
  const [reading, setReading] = useState<Book | null>(null);

  useEffect(() => {
    if (location.hash === "#rak") {
      requestAnimationFrame(() => document.getElementById("rak")?.scrollIntoView());
    }
  }, []);

  return (
    <div className="page">
      <Nav opened={progress.unique.length} total={BOOKS.length} />
      <main>
        <Hero />
        <Feature progress={progress} />
        <Games progress={progress} />
        <Shelf progress={progress} onRead={setReading} />
        <FinalCta />
      </main>
      {reading && <Reader book={reading} sources={progress.sources[reading.id] ?? []} onClose={() => setReading(null)} />}
    </div>
  );
}
