import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import "./style.css";

type Category = "Fashion" | "Cooking";
type ErrorBoundaryState = { failed: boolean };

class ErrorBoundary extends React.Component<React.PropsWithChildren, ErrorBoundaryState> {
  state: ErrorBoundaryState = { failed: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <main className="fatal-error">
          <span>Etwas ist schiefgegangen</span>
          <h1>Die Seite konnte nicht vollständig geladen werden.</h1>
          <p>Bitte lade die Seite neu. Bereits veröffentlichte Beiträge bleiben erhalten.</p>
          <button onClick={() => location.reload()}>Seite neu laden</button>
        </main>
      );
    }
    return this.props.children;
  }
}

type Post = {
  slug: string;
  category: Category;
  title: string;
  excerpt: string;
  date: string;
  publishedAt?: string;
  updatedAt?: string;
  image: string;
  gallery?: string[];
  readTime: string;
  content: string[];
  materials?: string[];
  difficulty?: string;
  projectStatus?: string;
  fabricAmount?: string;
  patternSource?: string;
  careInstructions?: string;
  recipe?: {
    duration: string;
    prepTime?: string;
    cookTime?: string;
    servings: string;
    dietaryTags?: string[];
    ingredients: string[];
    steps: string[];
  };
};
type AdminPost = Post & {
  id: number;
  status: "draft" | "published";
};

function isPost(value: unknown): value is Post {
  if (value === null || typeof value !== "object") return false;
  const post = value as Partial<Post>;
  return (
    typeof post.slug === "string" &&
    typeof post.title === "string" &&
    typeof post.excerpt === "string" &&
    typeof post.image === "string" &&
    typeof post.date === "string" &&
    typeof post.readTime === "string" &&
    Array.isArray(post.content) &&
    post.content.every((paragraph) => typeof paragraph === "string") &&
    (post.category === "Fashion" || post.category === "Cooking")
  );
}

function isAdminPost(value: unknown): value is AdminPost {
  if (!isPost(value)) return false;
  const post = value as Partial<AdminPost>;
  return (
    typeof post.id === "number" &&
    Number.isInteger(post.id) &&
    (post.status === "draft" || post.status === "published")
  );
}
const posts: Post[] = [
  {
    slug: "zeitlose-basics",
    category: "Fashion",
    title: "Zeitlose Basics für jeden Tag",
    excerpt: "Ein erster Beispielbeitrag über vielseitige Lieblingsteile und persönliche Looks.",
    date: "15. Mai 2026",
    publishedAt: "2026-05-15",
    readTime: "4 Min.",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1400&q=85",
    content: [
      "Dieser Beitrag ist ein Platzhalter für Nellis erstes Fashion-Projekt. Später kann hier die Geschichte hinter einem Entwurf, einem selbstgenähten Kleidungsstück oder einem besonderen Look stehen.",
      "Zu jedem Beitrag können mehrere Fotos, kleine Bildunterschriften und persönliche Notizen ergänzt werden. Das Layout ist bereits darauf vorbereitet.",
    ],
  },
  {
    slug: "cremige-pilz-pasta",
    category: "Cooking",
    title: "Cremige Pilz-Pasta mit frischen Kräutern",
    excerpt: "Ein unkompliziertes Lieblingsgericht für gemütliche Abende.",
    date: "12. Mai 2026",
    publishedAt: "2026-05-12",
    readTime: "25 Min.",
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1400&q=85",
    content: [
      "Dieses Beispiel zeigt, wie ein späterer Rezeptbeitrag aufgebaut sein kann: mit einer kurzen persönlichen Einleitung, übersichtlichen Zutaten und einzelnen Zubereitungsschritten.",
    ],
    recipe: {
      duration: "25 Minuten",
      servings: "2 Portionen",
      ingredients: [
        "250 g Pasta",
        "250 g Pilze",
        "1 kleine Zwiebel",
        "150 ml Kochsahne",
        "frische Kräuter, Salz und Pfeffer",
      ],
      steps: [
        "Pasta nach Packungsangabe kochen.",
        "Pilze und Zwiebel goldbraun anbraten.",
        "Sahne und etwas Pastawasser hinzufügen.",
        "Pasta unterheben, abschmecken und mit Kräutern servieren.",
      ],
    },
  },
  {
    slug: "fruehlingsideen",
    category: "Fashion",
    title: "Frühlingsideen, die bleiben",
    excerpt: "Farben, Stoffe und Formen für eine kleine saisonale Ideensammlung.",
    date: "8. Mai 2026",
    publishedAt: "2026-05-08",
    readTime: "3 Min.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Eine ruhige Sammlung aus Inspirationen, Skizzen und ersten Gedanken. Hier könnten später Moodboards und Fotos aus dem Entstehungsprozess erscheinen.",
    ],
  },
  {
    slug: "beerenkuchen",
    category: "Cooking",
    title: "Beerenkuchen mit Honig & Zitrone",
    excerpt: "Fruchtig, frisch und genau richtig für einen langen Sonntagnachmittag.",
    date: "5. Mai 2026",
    publishedAt: "2026-05-05",
    readTime: "55 Min.",
    image:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Auch Backideen erhalten später eine eigene, gut lesbare Rezeptansicht mit Zutaten, Zubereitung und persönlichen Tipps.",
    ],
  },
  {
    slug: "ruhiger-kleiderschrank",
    category: "Fashion",
    title: "Mein Guide für einen ruhigen Kleiderschrank",
    excerpt: "Weniger Teile, mehr Kombinationen und ein Stil, der wirklich zu einem passt.",
    date: "1. Mai 2026",
    publishedAt: "2026-05-01",
    readTime: "5 Min.",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85",
    content: [
      "Dieser Beispieltext zeigt eine längere Fashion-Geschichte. Später kann Nelli hier eigene Erfahrungen, Tipps oder die Entwicklung eines Projekts teilen.",
    ],
  },
  {
    slug: "fruehlingssalat",
    category: "Cooking",
    title: "Lauwarmer Frühlingssalat",
    excerpt: "Knackiges Gemüse, frische Kräuter und ein leichtes Zitronendressing.",
    date: "28. April 2026",
    publishedAt: "2026-04-28",
    readTime: "20 Min.",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=85",
    content: ["Ein weiterer Platzhalter für die spätere Rezeptesammlung."],
  },
];
const fallbackImage =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 800'%3E%3Crect width='1200' height='800' fill='%2317191a'/%3E%3Cpath d='M370 525l145-155 105 105 75-80 135 130H370z' fill='%234a3b2b'/%3E%3Ccircle cx='735' cy='285' r='45' fill='%23c99a49'/%3E%3Ctext x='600' y='650' text-anchor='middle' fill='%23f2e9dc' font-family='serif' font-size='42'%3ENellis Fashion %26 Food Blog%3C/text%3E%3C/svg%3E";
const allowedImageTypes = new Set(["image/jpeg", "image/png", "image/webp"]);
const maxSelectedUploadBytes = 38 * 1024 * 1024;
const saveErrorMessages: Record<string, string> = {
  "invalid image": "Mindestens eine Bilddatei ist beschädigt oder hat ein ungültiges Format.",
  "missing image": "Bitte ein Titelbild auswählen.",
  "content too long": "Mindestens ein Textfeld ist länger als erlaubt.",
  "invalid fields": "Bitte alle Pflichtfelder vollständig ausfüllen.",
  request_too_large: "Der Upload ist zu groß. Bitte kleinere oder weniger Bilder auswählen.",
  "database unavailable":
    "Die Datenbank ist gerade nicht erreichbar. Bitte später erneut versuchen.",
};
const passwordErrorMessages: Record<string, string> = {
  invalid_current: "Das aktuelle Passwort ist nicht korrekt.",
  too_short: "Das neue Passwort muss mindestens 12 Zeichen lang sein.",
  too_long: "Das neue Passwort darf höchstens 128 Zeichen lang sein.",
  unchanged: "Das neue Passwort muss sich vom aktuellen Passwort unterscheiden.",
  invalid: "Die Passwortangaben konnten nicht verarbeitet werden.",
};

function showFallbackImage(event: React.SyntheticEvent<HTMLImageElement>) {
  const image = event.currentTarget;
  if (image.getAttribute("src") !== fallbackImage) image.src = fallbackImage;
}

function validateSelectedImages(formData: FormData, existingGalleryCount: number) {
  const files = [formData.get("image"), ...formData.getAll("gallery")].filter(
    (value): value is File => value instanceof File && value.size > 0,
  );
  if (files.some((file) => !allowedImageTypes.has(file.type))) {
    return "Bitte nur JPG-, PNG- oder WebP-Bilder auswählen.";
  }
  if (files.reduce((sum, file) => sum + file.size, 0) > maxSelectedUploadBytes) {
    return "Die ausgewählten Bilder dürfen zusammen höchstens 38 MB groß sein.";
  }
  const removedGalleryCount = formData.getAll("remove_gallery").length;
  const selectedGalleryCount = formData
    .getAll("gallery")
    .filter((value) => value instanceof File && value.size > 0).length;
  if (Math.max(0, existingGalleryCount - removedGalleryCount) + selectedGalleryCount > 8) {
    return "Pro Beitrag sind höchstens acht Galeriebilder möglich.";
  }
  return null;
}

function formatAdminTimestamp(value?: string) {
  if (!value) return "Zeitpunkt unbekannt";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Zeitpunkt unbekannt";
  return new Intl.DateTimeFormat("de-DE", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}
const labels = {
  DE: {
    home: "Startseite",
    about: "Über mich",
    latest: "Neueste Beiträge",
    discover: "Entdecken",
    journal: "Ein persönliches Journal für",
    hero: "Mode trifft Genuss",
  },
  EN: {
    home: "Home",
    about: "About",
    latest: "Latest stories",
    discover: "Discover",
    journal: "A personal journal for",
    hero: "Where fashion meets flavour",
  },
  PL: {
    home: "Start",
    about: "O mnie",
    latest: "Najnowsze wpisy",
    discover: "Odkryj",
    journal: "Osobisty dziennik",
    hero: "Moda spotyka smak",
  },
};
function navigate(path: string) {
  if (location.pathname === path && !location.search && !location.hash) return;
  history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
  window.scrollTo(0, 0);
  requestAnimationFrame(() => document.getElementById("main-content")?.focus());
}
const defaultSocialImage =
  "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85";

function updatePageMetadata(
  title: string,
  description: string,
  path: string,
  indexable = true,
  image = defaultSocialImage,
  type = "website",
) {
  document.title = title;
  const canonicalUrl = `https://nellos-world.de${path === "/" ? "/" : path}`;
  const imageUrl = image.startsWith("http") ? image : `https://nellos-world.de${image}`;
  const values = {
    'meta[name="description"]': description,
    'meta[property="og:type"]': type,
    'meta[property="og:title"]': title,
    'meta[property="og:description"]': description,
    'meta[property="og:url"]': canonicalUrl,
    'meta[property="og:image"]': imageUrl,
    'meta[name="twitter:title"]': title,
    'meta[name="twitter:description"]': description,
    'meta[name="twitter:image"]': imageUrl,
  };
  Object.entries(values).forEach(([selector, content]) => {
    document.querySelector<HTMLMetaElement>(selector)?.setAttribute("content", content);
  });
  document
    .querySelector<HTMLMetaElement>('meta[name="robots"]')
    ?.setAttribute("content", indexable ? "index, follow" : "noindex, follow");
  document
    .querySelector<HTMLLinkElement>('link[rel="canonical"]')
    ?.setAttribute("href", canonicalUrl);
}
function updateArticleStructuredData(post?: Post) {
  const existing = document.querySelector<HTMLScriptElement>("#article-structured-data");
  if (!post) {
    existing?.remove();
    return;
  }
  const script = existing ?? document.createElement("script");
  script.id = "article-structured-data";
  script.type = "application/ld+json";
  script.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    mainEntityOfPage: `https://nellos-world.de/beitrag/${post.slug}`,
    author: { "@type": "Person", name: "Nelli" },
    publisher: { "@type": "Organization", name: "Nellis Fashion & Food Blog" },
  });
  if (!existing) document.head.append(script);
}
function SiteLink({
  to,
  className,
  current,
  children,
}: {
  to: string;
  className?: string;
  current?: boolean;
  children: React.ReactNode;
}) {
  return (
    <a
      href={to}
      className={className}
      aria-current={current ? "page" : undefined}
      onClick={(e) => {
        if (
          e.defaultPrevented ||
          e.button !== 0 ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey
        ) {
          return;
        }
        e.preventDefault();
        navigate(to);
      }}
    >
      {children}
    </a>
  );
}
function Header({
  lang,
  setLang,
  path,
}: {
  lang: keyof typeof labels;
  setLang: (l: keyof typeof labels) => void;
  path: string;
}) {
  const [open, setOpen] = useState(false);
  const t = labels[lang];
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);
  return (
    <header>
      <SiteLink className="brand" to="/">
        Nellis Fashion &amp; Food Blog
      </SiteLink>
      <button
        className="menu"
        aria-label={open ? "Menü schließen" : "Menü öffnen"}
        aria-expanded={open}
        aria-controls="main-navigation"
        onClick={() => setOpen(!open)}
      >
        ☰
      </button>
      <nav id="main-navigation" className={open ? "open" : ""}>
        <SiteLink to="/" current={path === "/"}>
          {t.home}
        </SiteLink>
        <SiteLink to="/fashion" current={path === "/fashion"}>
          Fashion
        </SiteLink>
        <SiteLink to="/cooking" current={path === "/cooking"}>
          Cooking
        </SiteLink>
        <SiteLink to="/ueber-mich" current={path === "/ueber-mich"}>
          {t.about}
        </SiteLink>
      </nav>
      <div className="lang" role="group" aria-label="Sprache wählen">
        {(["DE", "EN", "PL"] as const).map((item, i) => (
          <React.Fragment key={item}>
            <button
              className={lang === item ? "active" : ""}
              lang={item.toLowerCase()}
              aria-label={{ DE: "Deutsch", EN: "English", PL: "Polski" }[item]}
              aria-pressed={lang === item}
              onClick={() => setLang(item)}
            >
              {item}
            </button>
            {i < 2 && <span aria-hidden="true">·</span>}
          </React.Fragment>
        ))}
      </div>
    </header>
  );
}
function PostCard({ post }: { post: Post }) {
  return (
    <SiteLink className="post-card" to={`/beitrag/${post.slug}`}>
      <img
        src={post.image}
        alt={`Titelbild zu „${post.title}“`}
        loading="lazy"
        decoding="async"
        onError={showFallbackImage}
      />
      <div className="post-meta">
        <b>{post.category}</b>
        <time dateTime={post.publishedAt}>{post.date}</time>
      </div>
      <h3>{post.title}</h3>
      <p>{post.excerpt}</p>
      <span className="read">Beitrag lesen →</span>
    </SiteLink>
  );
}
function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="title">
      <hr />
      <h2>{children}</h2>
      <hr />
    </div>
  );
}
function AboutTeaser() {
  return (
    <section className="about">
      <div>
        <small>Die Person hinter dem Blog</small>
        <h2>Über Nelli</h2>
        <p>
          Mode entwerfen, Neues ausprobieren und mit Liebe kochen – hier entsteht ein persönlicher
          Ort für all die Ideen, die nach und nach Wirklichkeit werden.
        </p>
        <SiteLink className="gold-link" to="/ueber-mich">
          Mehr erfahren →
        </SiteLink>
      </div>
    </section>
  );
}
function Home({ lang, items }: { lang: keyof typeof labels; items: Post[] }) {
  const t = labels[lang];
  return (
    <main>
      <section className="hero">
        <div className="hero-fashion" />
        <div className="hero-food" />
        <div className="hero-copy">
          <small>{t.journal}</small>
          <h1>{t.hero}</h1>
          <i aria-hidden="true">◇</i>
        </div>
      </section>
      <section className="categories">
        <SiteLink className="category fashion" to="/fashion">
          <span>♙</span>
          <h2>Fashion</h2>
          <p>Stil, Entwürfe &amp; persönliche Looks</p>
          <em>{t.discover}</em>
        </SiteLink>
        <SiteLink className="category cooking" to="/cooking">
          <span>♨</span>
          <h2>Cooking</h2>
          <p>Rezepte, Inspiration &amp; kulinarische Ideen</p>
          <em>{t.discover}</em>
        </SiteLink>
      </section>
      <section className="latest">
        <SectionTitle>{t.latest}</SectionTitle>
        <div className="grid">
          {items.map((p) => (
            <PostCard post={p} key={p.slug} />
          ))}
        </div>
        <p className="note">
          Die Sammlung enthält Beispielbeiträge. Eigene Beiträge werden im Redaktionsbereich
          ergänzt.
        </p>
      </section>
      <AboutTeaser />
    </main>
  );
}
function Listing({ category, items }: { category: Category; items: Post[] }) {
  const relevant = items.filter((p) => p.category === category);
  return (
    <main>
      <section className={`page-hero ${category.toLowerCase()}-hero`}>
        <small>Nellis Journal</small>
        <h1>{category}</h1>
        <p>
          {category === "Fashion"
            ? "Entwürfe, Nähprojekte, persönliche Looks und alles, was Nelli rund um Mode inspiriert."
            : "Lieblingsrezepte, neue Ideen und kleine Geschichten aus Nellis Küche."}
        </p>
      </section>
      <section className="listing">
        <SectionTitle>
          {category === "Fashion" ? "Fashion-Geschichten" : "Rezepte & Geschichten"}
        </SectionTitle>
        <div className="listing-grid">
          {relevant.map((p) => (
            <PostCard post={p} key={p.slug} />
          ))}
        </div>
        <div className="future">
          <span>＋</span>
          <h3>Hier wächst die Sammlung weiter</h3>
          <p>Neue Beiträge können später bequem mit Bildern und Texten ergänzt werden.</p>
        </div>
      </section>
    </main>
  );
}
function ShareButton({ post }: { post: Post }) {
  const [status, setStatus] = useState("");
  async function share() {
    const url = `https://nellos-world.de/beitrag/${post.slug}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: post.title, text: post.excerpt, url });
        setStatus("Beitrag geteilt");
      } else {
        await navigator.clipboard.writeText(url);
        setStatus("Link kopiert");
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setStatus("Teilen ist gerade nicht möglich");
    }
  }
  return (
    <div className="article-share">
      <button type="button" onClick={share}>
        Beitrag teilen
      </button>
      <span role="status" aria-live="polite">
        {status}
      </span>
    </div>
  );
}
function Article({
  post,
  related = [],
  isPreview = false,
}: {
  post: Post;
  related?: Post[];
  isPreview?: boolean;
}) {
  const isExample = posts.includes(post);
  const wasUpdated =
    post.updatedAt &&
    post.publishedAt &&
    new Date(post.updatedAt).getTime() - new Date(post.publishedAt).getTime() > 60_000;
  return (
    <main>
      <article className="article">
        <div className="article-head">
          <span>{post.category}</span>
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
          <div>
            <time dateTime={post.publishedAt}>{post.date}</time>
            <i aria-hidden="true">◇</i>
            <span>{post.readTime}</span>
            {wasUpdated && (
              <>
                <i aria-hidden="true">◇</i>
                <time dateTime={post.updatedAt}>
                  Aktualisiert{" "}
                  {new Intl.DateTimeFormat("de-DE", { dateStyle: "medium" }).format(
                    new Date(post.updatedAt!),
                  )}
                </time>
              </>
            )}
          </div>
        </div>
        <img
          className="article-image"
          src={post.image}
          alt={`Titelbild zu „${post.title}“`}
          fetchPriority="high"
          onError={showFallbackImage}
        />
        <div className="article-body">
          {post.content.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {post.recipe && (
            <div className="recipe">
              <div className="recipe-facts">
                {post.recipe.prepTime && (
                  <span>
                    <b>Vorbereitung</b>
                    {post.recipe.prepTime}
                  </span>
                )}
                {post.recipe.cookTime && (
                  <span>
                    <b>Kochzeit</b>
                    {post.recipe.cookTime}
                  </span>
                )}
                <span>
                  <b>Dauer</b>
                  {post.recipe.duration}
                </span>
                <span>
                  <b>Portionen</b>
                  {post.recipe.servings}
                </span>
              </div>
              {(post.recipe.dietaryTags?.length ?? 0) > 0 && (
                <div className="detail-tags">
                  {post.recipe.dietaryTags?.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              )}
              <div className="recipe-columns">
                <section>
                  <h2>Zutaten</h2>
                  <ul>
                    {post.recipe.ingredients.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </section>
                <section>
                  <h2>Zubereitung</h2>
                  <ol>
                    {post.recipe.steps.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ol>
                </section>
              </div>
            </div>
          )}
          {post.category === "Fashion" &&
            ((post.materials?.length ?? 0) > 0 ||
              post.difficulty ||
              post.projectStatus ||
              post.fabricAmount ||
              post.patternSource ||
              post.careInstructions) && (
              <div className="project-details">
                <div className="project-facts">
                  {post.projectStatus && (
                    <p>
                      <b>Projektstatus</b>
                      {post.projectStatus}
                    </p>
                  )}
                  {post.fabricAmount && (
                    <p>
                      <b>Stoffmenge</b>
                      {post.fabricAmount}
                    </p>
                  )}
                  {post.patternSource && (
                    <p>
                      <b>Schnitt &amp; Quelle</b>
                      {post.patternSource}
                    </p>
                  )}
                </div>
                {post.difficulty && (
                  <p>
                    <b>Schwierigkeitsgrad</b>
                    {post.difficulty}
                  </p>
                )}
                {(post.materials?.length ?? 0) > 0 && (
                  <>
                    <h2>Materialien</h2>
                    <ul>
                      {post.materials?.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </>
                )}
                {post.careInstructions && (
                  <p>
                    <b>Pflegehinweise</b>
                    {post.careInstructions}
                  </p>
                )}
              </div>
            )}
          {(post.gallery?.length ?? 0) > 0 ? (
            <div className="article-gallery">
              {post.gallery?.map((image, index) => (
                <img
                  src={image}
                  alt={`Galeriebild ${index + 1} zu „${post.title}“`}
                  loading="lazy"
                  decoding="async"
                  onError={showFallbackImage}
                  key={image}
                />
              ))}
            </div>
          ) : isExample ? (
            <div className="image-placeholders">
              <div>Weiteres Bild</div>
              <div>Detailaufnahme</div>
            </div>
          ) : null}
          {isExample && (
            <p className="editor-note">
              Beispielbeitrag – Texte und Bilder werden später durch Nellis eigene Inhalte ersetzt.
            </p>
          )}
          {related.length > 0 && (
            <section className="related-articles" aria-labelledby="related-articles-title">
              <h2 id="related-articles-title">Weitere Beiträge aus {post.category}</h2>
              <div>
                {related.map((item) => (
                  <PostCard post={item} key={item.slug} />
                ))}
              </div>
            </section>
          )}
          {!isPreview && (
            <>
              <ShareButton key={post.slug} post={post} />
              <SiteLink className="gold-link" to={`/${post.category.toLowerCase()}`}>
                ← Zurück zu {post.category}
              </SiteLink>
            </>
          )}
        </div>
      </article>
    </main>
  );
}
function About() {
  return (
    <main>
      <section className="page-hero about-hero">
        <small>Die Person hinter dem Blog</small>
        <h1>Über mich</h1>
        <p>Hier entsteht später Nellis persönliche Vorstellung.</p>
      </section>
      <section className="about-page">
        <div className="portrait-placeholder">
          <span>Foto folgt</span>
        </div>
        <div>
          <small>Hallo, ich bin Nelli</small>
          <h2>Mode, Genuss und Freude am Selbermachen.</h2>
          <p>
            Dieser Bereich ist bereits für ein persönliches Portrait und Nellis eigene Geschichte
            vorbereitet. Wenn Foto und Text feststehen, können sie direkt eingesetzt werden.
          </p>
          <p>
            Bis dahin zeigt die Seite bewusst, wo später persönliche Inhalte ihren Platz finden.
          </p>
        </div>
      </section>
    </main>
  );
}
function Redaktion() {
  const [logged, setLogged] = useState(false);
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [adminPosts, setAdminPosts] = useState<AdminPost[]>([]);
  const [editing, setEditing] = useState<AdminPost | null>(null);
  const [preview, setPreview] = useState<AdminPost | null>(null);
  const [adminQuery, setAdminQuery] = useState("");
  const [adminStatus, setAdminStatus] = useState<"all" | "published" | "draft">("all");
  const [adminCategory, setAdminCategory] = useState<"all" | Category>("all");
  const [adminSort, setAdminSort] = useState<"updated-desc" | "updated-asc" | "title">(
    "updated-desc",
  );
  const [category, setCategory] = useState<Category>("Fashion");
  const [busy, setBusy] = useState(false);
  const [pendingPostId, setPendingPostId] = useState<number | null>(null);
  const [dirty, setDirty] = useState(false);
  const [fieldLengths, setFieldLengths] = useState({ title: 0, excerpt: 0, content: 0 });
  const [selectedFiles, setSelectedFiles] = useState<{ image: File[]; gallery: File[] }>({
    image: [],
    gallery: [],
  });
  const [passwordDraft, setPasswordDraft] = useState({ newPassword: "", confirmation: "" });
  useEffect(() => {
    setFieldLengths({
      title: editing?.title?.length ?? 0,
      excerpt: editing?.excerpt?.length ?? 0,
      content: editing?.content?.join("\n\n").length ?? 0,
    });
    setSelectedFiles({ image: [], gallery: [] });
  }, [editing]);
  useEffect(() => {
    if (!preview) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPreview(null);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [preview]);
  async function load() {
    try {
      const response = await fetch("/api/admin/posts", { credentials: "include" });
      if (response.status === 401) {
        setLogged(false);
        return;
      }
      if (!response.ok) throw new Error();
      const data: unknown = await response.json();
      if (!Array.isArray(data)) throw new Error();
      setAdminPosts(data.filter(isAdminPost));
      setLogged(true);
    } catch {
      setMessage("Die Beitragsliste konnte nicht geladen werden. Bitte erneut versuchen.");
    }
  }
  function handleExpiredSession(response: Response) {
    if (response.status !== 401) return false;
    setLogged(false);
    setMessage("Die Sitzung ist abgelaufen. Bitte erneut anmelden.");
    return true;
  }
  useEffect(() => {
    load();
  }, []);
  useEffect(() => {
    const warnBeforeLeaving = (event: BeforeUnloadEvent) => {
      if (!dirty) return;
      event.preventDefault();
    };
    addEventListener("beforeunload", warnBeforeLeaving);
    return () => removeEventListener("beforeunload", warnBeforeLeaving);
  }, [dirty]);
  async function login(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setMessage("Anmeldung wird geprüft …");
    try {
      const r = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ password }),
      });
      if (r.ok) {
        setPassword("");
        setMessage("");
        await load();
      } else if (r.status === 429) {
        setMessage("Zu viele Versuche. Bitte in einigen Minuten erneut probieren.");
      } else if (r.status === 401) {
        setMessage("Das Passwort ist nicht korrekt.");
      } else {
        setMessage("Die Anmeldung ist gerade nicht möglich. Bitte erneut versuchen.");
      }
    } catch {
      setMessage("Die Anmeldung ist gerade nicht erreichbar. Bitte erneut versuchen.");
    } finally {
      setBusy(false);
    }
  }
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy || pendingPostId !== null) return;
    const form = e.currentTarget;
    const formData = new FormData(form);
    const uploadError = validateSelectedImages(formData, editing?.gallery?.length ?? 0);
    if (uploadError) {
      setMessage(uploadError);
      return;
    }
    setBusy(true);
    setMessage("Wird gespeichert …");
    try {
      const r = await fetch(editing ? `/api/admin/posts/${editing.id}` : "/api/admin/posts", {
        method: editing ? "PUT" : "POST",
        credentials: "include",
        body: formData,
      });
      if (r.ok) {
        form.reset();
        setFieldLengths({ title: 0, excerpt: 0, content: 0 });
        setDirty(false);
        setEditing(null);
        setCategory("Fashion");
        setSelectedFiles({ image: [], gallery: [] });
        setMessage(editing ? "Änderungen wurden gespeichert." : "Beitrag wurde gespeichert.");
        await load();
      } else if (!handleExpiredSession(r)) {
        const details = (await r.json().catch(() => null)) as { error?: string } | null;
        setMessage(
          (details?.error && Object.hasOwn(saveErrorMessages, details.error)
            ? saveErrorMessages[details.error]
            : undefined) ?? "Speichern fehlgeschlagen. Bitte Eingaben und Bilder prüfen.",
        );
      }
    } catch {
      setMessage("Speichern ist gerade nicht möglich. Die Eingaben bleiben erhalten.");
    } finally {
      setBusy(false);
    }
  }
  async function changePostStatus(post: AdminPost) {
    if (busy || pendingPostId !== null) return;
    setPendingPostId(post.id);
    setMessage("Beitragsstatus wird aktualisiert …");
    try {
      const response = await fetch(`/api/admin/posts/${post.id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          status: post.status === "published" ? "draft" : "published",
        }),
      });
      if (response.ok) {
        setMessage("Der Beitragsstatus wurde aktualisiert.");
        await load();
      } else if (!handleExpiredSession(response)) {
        setMessage("Der Beitragsstatus konnte nicht geändert werden.");
      }
    } catch {
      setMessage("Der Beitragsstatus konnte wegen eines Netzwerkfehlers nicht geändert werden.");
    } finally {
      setPendingPostId(null);
    }
  }
  async function deletePost(post: AdminPost) {
    if (busy || pendingPostId !== null || !confirm(`„${post.title}“ wirklich löschen?`)) return;
    setPendingPostId(post.id);
    setMessage("Beitrag wird gelöscht …");
    try {
      const response = await fetch(`/api/admin/posts/${post.id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (response.ok) {
        setMessage("Der Beitrag wurde gelöscht.");
        await load();
      } else if (!handleExpiredSession(response)) {
        setMessage("Der Beitrag konnte nicht gelöscht werden.");
      }
    } catch {
      setMessage("Der Beitrag konnte wegen eines Netzwerkfehlers nicht gelöscht werden.");
    } finally {
      setPendingPostId(null);
    }
  }
  if (!logged)
    return (
      <main className="editor">
        <section className="login-card">
          <span>Geschützter Bereich</span>
          <h1>Redaktion</h1>
          <p>Hier kann Nelli später Beiträge direkt vom Handy erstellen.</p>
          <form onSubmit={login} aria-busy={busy}>
            <label>
              Passwort
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </label>
            <button type="submit" disabled={busy}>
              {busy ? "Wird angemeldet …" : "Anmelden"}
            </button>
          </form>
          {message && (
            <p className="form-message" role="status" aria-live="polite">
              {message}
            </p>
          )}
        </section>
      </main>
    );
  const normalizedAdminQuery = adminQuery.trim().toLocaleLowerCase("de");
  const visibleAdminPosts = adminPosts
    .filter(
      (post) =>
        `${post.title} ${post.category}`.toLocaleLowerCase("de").includes(normalizedAdminQuery) &&
        (adminStatus === "all" || post.status === adminStatus) &&
        (adminCategory === "all" || post.category === adminCategory),
    )
    .sort((left, right) => {
      if (adminSort === "title") return left.title.localeCompare(right.title, "de");
      const leftTimestamp = new Date(left.updatedAt ?? left.publishedAt ?? "").getTime();
      const rightTimestamp = new Date(right.updatedAt ?? right.publishedAt ?? "").getTime();
      if (!Number.isFinite(leftTimestamp)) return Number.isFinite(rightTimestamp) ? 1 : 0;
      if (!Number.isFinite(rightTimestamp)) return -1;
      const difference = leftTimestamp - rightTimestamp;
      return adminSort === "updated-asc" ? difference : -difference;
    });
  return (
    <main className="editor">
      <div className="editor-head">
        <div>
          <span>Geschützter Bereich</span>
          <h1>{editing ? "Beitrag bearbeiten" : "Neuer Beitrag"}</h1>
        </div>
        <button
          disabled={busy || pendingPostId !== null}
          onClick={async () => {
            if (dirty && !confirm("Ungespeicherte Änderungen verwerfen und abmelden?")) return;
            try {
              const response = await fetch("/api/logout", {
                method: "POST",
                credentials: "include",
              });
              if (!response.ok) throw new Error();
              setLogged(false);
              setDirty(false);
              setEditing(null);
              setCategory("Fashion");
              setAdminPosts([]);
              setPasswordDraft({ newPassword: "", confirmation: "" });
              setMessage("");
            } catch {
              setMessage("Abmelden fehlgeschlagen. Bitte erneut versuchen.");
            }
          }}
        >
          Abmelden
        </button>
      </div>
      <form
        className="post-form"
        onSubmit={submit}
        onChange={() => setDirty(true)}
        aria-busy={busy}
        key={editing?.id ?? "new"}
      >
        <div className="form-grid">
          <label>
            Titel
            <input
              name="title"
              required
              maxLength={140}
              defaultValue={editing?.title ?? ""}
              onInput={(event) => {
                const length = event.currentTarget.value.length;
                setFieldLengths((lengths) => ({
                  ...lengths,
                  title: length,
                }));
              }}
            />
            <small className="field-count">{fieldLengths.title}/140 Zeichen</small>
          </label>
          <label>
            Kategorie
            <select
              name="category"
              defaultValue={editing?.category ?? "Fashion"}
              onChange={(e) => setCategory(e.target.value as Category)}
            >
              <option>Fashion</option>
              <option>Cooking</option>
            </select>
          </label>
        </div>
        <label>
          Kurzbeschreibung
          <textarea
            name="excerpt"
            rows={3}
            required
            maxLength={300}
            defaultValue={editing?.excerpt ?? ""}
            onInput={(event) => {
              const length = event.currentTarget.value.length;
              setFieldLengths((lengths) => ({
                ...lengths,
                excerpt: length,
              }));
            }}
          />
          <small className="field-count">{fieldLengths.excerpt}/300 Zeichen</small>
        </label>
        <label>
          Beitragstext
          <textarea
            name="content"
            rows={8}
            required
            maxLength={30000}
            placeholder="Absätze werden durch Leerzeilen getrennt."
            defaultValue={editing?.content?.join("\n\n") ?? ""}
            onInput={(event) => {
              const length = event.currentTarget.value.length;
              setFieldLengths((lengths) => ({
                ...lengths,
                content: length,
              }));
            }}
          />
          <small className="field-count">{fieldLengths.content}/30.000 Zeichen</small>
        </label>
        <div className="form-grid">
          <label>
            Titelbild
            <input
              name="image"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              required={!editing}
              onChange={(event) => {
                const selection = Array.from(event.currentTarget.files ?? []);
                setSelectedFiles((files) => ({
                  ...files,
                  image: selection,
                }));
              }}
            />
          </label>
          <label>
            Status
            <select name="status" defaultValue={editing?.status ?? "draft"}>
              <option value="draft">Als Entwurf speichern</option>
              <option value="published">Sofort veröffentlichen</option>
            </select>
          </label>
        </div>
        <label>
          Weitere Bilder (bis zu 8)
          <input
            name="gallery"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            onChange={(event) => {
              const selection = Array.from(event.currentTarget.files ?? []);
              setSelectedFiles((files) => ({
                ...files,
                gallery: selection,
              }));
            }}
          />
        </label>
        {selectedFiles.image.length + selectedFiles.gallery.length > 0 && (
          <p className="upload-summary" role="status">
            {selectedFiles.image.length + selectedFiles.gallery.length} Bild(er) ausgewählt ·{" "}
            {(
              [...selectedFiles.image, ...selectedFiles.gallery].reduce(
                (total, file) => total + file.size,
                0,
              ) /
              1024 /
              1024
            ).toFixed(1)}{" "}
            MiB insgesamt
          </p>
        )}
        {editing?.gallery && editing.gallery.length > 0 && (
          <div className="gallery-manager">
            {editing.gallery.map((image: string) => (
              <label key={image}>
                <img
                  src={image}
                  alt="Vorhandenes Galeriebild"
                  loading="lazy"
                  decoding="async"
                  onError={showFallbackImage}
                />
                <span>
                  <input type="checkbox" name="remove_gallery" value={image} /> Bild entfernen
                </span>
              </label>
            ))}
          </div>
        )}
        {category === "Cooking" ? (
          <div className="special-fields">
            <h3>Rezeptdetails</h3>
            <div className="form-grid">
              <label>
                Vorbereitungszeit
                <input
                  name="prep_time"
                  maxLength={50}
                  defaultValue={editing?.recipe?.prepTime ?? ""}
                  placeholder="z. B. 15 Minuten"
                />
              </label>
              <label>
                Koch- oder Backzeit
                <input
                  name="cook_time"
                  maxLength={50}
                  defaultValue={editing?.recipe?.cookTime ?? ""}
                  placeholder="z. B. 30 Minuten"
                />
              </label>
              <label>
                Gesamtdauer
                <input
                  name="duration"
                  maxLength={50}
                  defaultValue={editing?.recipe?.duration ?? ""}
                />
              </label>
              <label>
                Portionen
                <input
                  name="servings"
                  maxLength={50}
                  defaultValue={editing?.recipe?.servings ?? ""}
                />
              </label>
            </div>
            <label>
              Ernährungs-Tags – einer pro Zeile
              <textarea
                name="dietary_tags"
                rows={3}
                maxLength={1000}
                placeholder={"z. B. Vegetarisch\nGlutenfrei"}
                defaultValue={editing?.recipe?.dietaryTags?.join("\n") ?? ""}
              />
            </label>
            <label>
              Zutaten – eine pro Zeile
              <textarea
                name="ingredients"
                rows={6}
                maxLength={10000}
                defaultValue={editing?.recipe?.ingredients?.join("\n") ?? ""}
              />
            </label>
            <label>
              Zubereitung – ein Schritt pro Zeile
              <textarea
                name="steps"
                rows={6}
                maxLength={10000}
                defaultValue={editing?.recipe?.steps?.join("\n") ?? ""}
              />
            </label>
          </div>
        ) : (
          <div className="special-fields">
            <h3>Fashion-Projektdetails</h3>
            <div className="form-grid">
              <label>
                Projektstatus
                <select name="project_status" defaultValue={editing?.projectStatus ?? ""}>
                  <option value="">Keine Angabe</option>
                  <option>Idee</option>
                  <option>In Arbeit</option>
                  <option>Fertiggestellt</option>
                </select>
              </label>
              <label>
                Schwierigkeitsgrad
                <select name="difficulty" defaultValue={editing?.difficulty ?? ""}>
                  <option value="">Keine Angabe</option>
                  <option>Anfänger</option>
                  <option>Fortgeschritten</option>
                  <option>Anspruchsvoll</option>
                </select>
              </label>
              <label>
                Stoffmenge
                <input
                  name="fabric_amount"
                  maxLength={80}
                  defaultValue={editing?.fabricAmount ?? ""}
                  placeholder="z. B. 2,5 m"
                />
              </label>
              <label>
                Schnitt &amp; Quelle
                <input
                  name="pattern_source"
                  maxLength={200}
                  defaultValue={editing?.patternSource ?? ""}
                  placeholder="z. B. eigener Schnitt"
                />
              </label>
            </div>
            <label>
              Materialien – eines pro Zeile
              <textarea
                name="materials"
                rows={5}
                maxLength={10000}
                defaultValue={editing?.materials?.join("\n") ?? ""}
              />
            </label>
            <label>
              Pflegehinweise
              <textarea
                name="care_instructions"
                rows={3}
                maxLength={500}
                defaultValue={editing?.careInstructions ?? ""}
                placeholder="z. B. bei 30 °C im Schonwaschgang"
              />
            </label>
          </div>
        )}
        <div className="form-actions">
          <button className="primary" type="submit" disabled={busy || pendingPostId !== null}>
            {busy ? "Wird gespeichert …" : editing ? "Änderungen speichern" : "Beitrag speichern"}
          </button>
          {editing && (
            <button
              type="button"
              onClick={() => {
                if (dirty && !confirm("Ungespeicherte Änderungen wirklich verwerfen?")) return;
                setEditing(null);
                setCategory("Fashion");
                setDirty(false);
              }}
            >
              Abbrechen
            </button>
          )}
        </div>
        {message && (
          <p className="form-message" role="status" aria-live="polite">
            {message}
          </p>
        )}
      </form>
      <section className="admin-list" aria-busy={pendingPostId !== null}>
        <header className="admin-list-head">
          <h2>Gespeicherte Beiträge</h2>
          <p>
            {adminPosts.filter((post) => post.status === "published").length} veröffentlicht ·{" "}
            {adminPosts.filter((post) => post.status === "draft").length} Entwürfe ·{" "}
            {visibleAdminPosts.length} angezeigt
          </p>
          <label className="admin-search">
            <span>Beiträge durchsuchen</span>
            <input
              type="search"
              value={adminQuery}
              onChange={(event) => setAdminQuery(event.target.value)}
              placeholder="Titel oder Kategorie"
            />
          </label>
          <label className="admin-search">
            <span>Status filtern</span>
            <select
              value={adminStatus}
              onChange={(event) =>
                setAdminStatus(event.target.value as "all" | "published" | "draft")
              }
            >
              <option value="all">Alle Beiträge</option>
              <option value="published">Veröffentlicht</option>
              <option value="draft">Entwürfe</option>
            </select>
          </label>
          <label className="admin-search">
            <span>Kategorie filtern</span>
            <select
              value={adminCategory}
              onChange={(event) => setAdminCategory(event.target.value as "all" | Category)}
            >
              <option value="all">Alle Kategorien</option>
              <option value="Fashion">Fashion</option>
              <option value="Cooking">Cooking</option>
            </select>
          </label>
          <label className="admin-search">
            <span>Sortierung</span>
            <select
              value={adminSort}
              onChange={(event) =>
                setAdminSort(event.target.value as "updated-desc" | "updated-asc" | "title")
              }
            >
              <option value="updated-desc">Zuletzt geändert</option>
              <option value="updated-asc">Älteste Änderung</option>
              <option value="title">Titel A–Z</option>
            </select>
          </label>
          {(adminQuery || adminStatus !== "all" || adminCategory !== "all") && (
            <button
              className="admin-filter-reset"
              type="button"
              onClick={() => {
                setAdminQuery("");
                setAdminStatus("all");
                setAdminCategory("all");
              }}
            >
              Filter zurücksetzen
            </button>
          )}
        </header>
        {adminPosts.length === 0 ? (
          <p>Noch keine eigenen Beiträge vorhanden.</p>
        ) : visibleAdminPosts.length === 0 ? (
          <p>Keine Beiträge passen zu dieser Suche.</p>
        ) : (
          visibleAdminPosts.map((p) => (
            <div className="admin-post-row" key={p.id}>
              <div>
                <b>{p.title}</b>
                <span>{p.category}</span>
                <span>Zuletzt geändert: {formatAdminTimestamp(p.updatedAt)}</span>
                <span className={`status-badge ${p.status}`}>
                  {p.status === "published" ? "Veröffentlicht" : "Entwurf"}
                </span>
              </div>
              <div className="admin-actions">
                <button
                  disabled={pendingPostId !== null}
                  onClick={() => {
                    if (dirty && !confirm("Ungespeicherte Änderungen wirklich verwerfen?")) return;
                    setEditing(p);
                    setCategory(p.category);
                    setDirty(false);
                    window.scrollTo({ top: 0 });
                  }}
                >
                  Bearbeiten
                </button>
                <button disabled={pendingPostId !== null} onClick={() => setPreview(p)}>
                  Vorschau
                </button>
                <button disabled={pendingPostId !== null} onClick={() => changePostStatus(p)}>
                  {pendingPostId === p.id
                    ? "Wird aktualisiert …"
                    : p.status === "published"
                      ? "Zurückziehen"
                      : "Veröffentlichen"}
                </button>
                <button disabled={pendingPostId !== null} onClick={() => deletePost(p)}>
                  {pendingPostId === p.id ? "Bitte warten …" : "Löschen"}
                </button>
              </div>
            </div>
          ))
        )}
      </section>
      <section className="password-card">
        <h2>Passwort ändern</h2>
        <form
          aria-busy={busy}
          onSubmit={async (e) => {
            e.preventDefault();
            if (busy) return;
            const passwordForm = e.currentTarget;
            const form = new FormData(passwordForm);
            if (form.get("new") !== form.get("confirm")) {
              setMessage("Die neuen Passwörter stimmen nicht überein.");
              return;
            }
            setBusy(true);
            setMessage("Passwort wird geändert …");
            try {
              const response = await fetch("/api/admin/password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({ current: form.get("current"), new: form.get("new") }),
              });
              if (response.ok) {
                passwordForm.reset();
                setPasswordDraft({ newPassword: "", confirmation: "" });
                setMessage("Passwort wurde geändert.");
              } else if (!handleExpiredSession(response)) {
                const details = (await response.json().catch(() => null)) as {
                  error?: string;
                } | null;
                setMessage(
                  (details?.error && Object.hasOwn(passwordErrorMessages, details.error)
                    ? passwordErrorMessages[details.error]
                    : undefined) ?? "Passwortänderung fehlgeschlagen. Bitte erneut versuchen.",
                );
              }
            } catch {
              setMessage("Passwortänderung ist gerade nicht möglich. Bitte erneut versuchen.");
            } finally {
              setBusy(false);
            }
          }}
        >
          <div className="form-grid">
            <label>
              Aktuelles Passwort
              <input
                name="current"
                type="password"
                maxLength={256}
                autoComplete="current-password"
                required
              />
            </label>
            <label>
              Neues Passwort
              <input
                name="new"
                type="password"
                minLength={12}
                maxLength={128}
                autoComplete="new-password"
                value={passwordDraft.newPassword}
                onChange={(event) =>
                  setPasswordDraft((draft) => ({ ...draft, newPassword: event.target.value }))
                }
                required
              />
            </label>
            <label>
              Neues Passwort bestätigen
              <input
                name="confirm"
                type="password"
                minLength={12}
                maxLength={128}
                autoComplete="new-password"
                value={passwordDraft.confirmation}
                aria-invalid={
                  passwordDraft.confirmation.length > 0 &&
                  passwordDraft.newPassword !== passwordDraft.confirmation
                }
                onChange={(event) =>
                  setPasswordDraft((draft) => ({ ...draft, confirmation: event.target.value }))
                }
                required
              />
            </label>
          </div>
          <p className="password-hint" aria-live="polite">
            {passwordDraft.newPassword.length}/128 Zeichen
            {passwordDraft.confirmation &&
              (passwordDraft.newPassword === passwordDraft.confirmation
                ? " · Passwörter stimmen überein"
                : " · Passwörter stimmen noch nicht überein")}
          </p>
          <button
            type="submit"
            disabled={
              busy ||
              passwordDraft.newPassword.length < 12 ||
              passwordDraft.newPassword !== passwordDraft.confirmation
            }
          >
            {busy ? "Wird geändert …" : "Passwort ändern"}
          </button>
        </form>
      </section>
      {preview && (
        <div
          className="preview-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Beitragsvorschau"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setPreview(null);
          }}
        >
          <div>
            <button className="preview-close" autoFocus onClick={() => setPreview(null)}>
              Schließen
            </button>
            <Article post={preview} isPreview />
          </div>
        </div>
      )}
    </main>
  );
}
function NotFound() {
  return (
    <main className="not-found">
      <span>404</span>
      <h1>Diese Seite gibt es noch nicht.</h1>
      <SiteLink className="gold-link" to="/">
        Zur Startseite →
      </SiteLink>
    </main>
  );
}
function App() {
  const [path, setPath] = useState(location.pathname.replace(/\/$/, "") || "/");
  const [lang, setLang] = useState<keyof typeof labels>(() => {
    try {
      const saved = localStorage.getItem("lang");
      return saved === "DE" || saved === "EN" || saved === "PL" ? saved : "DE";
    } catch {
      return "DE";
    }
  });
  const [livePosts, setLivePosts] = useState<Post[]>([]);
  useEffect(() => {
    fetch("/api/posts")
      .then((r) => (r.ok ? r.json() : []))
      .then((data: unknown) => {
        if (!Array.isArray(data)) return;
        setLivePosts(data.filter(isPost));
      })
      .catch(() => {});
  }, []);
  useEffect(() => {
    const fn = () => setPath(location.pathname.replace(/\/$/, "") || "/");
    addEventListener("popstate", fn);
    return () => removeEventListener("popstate", fn);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang.toLowerCase();
    try {
      localStorage.setItem("lang", lang);
    } catch {
      // Language selection remains usable when browser storage is disabled.
    }
  }, [lang]);
  const items = [...livePosts, ...posts];
  useEffect(() => {
    const article = items.find((post) => `/beitrag/${post.slug}` === path);
    if (article) {
      updatePageMetadata(
        `${article.title} | Nellis Fashion & Food Blog`,
        article.excerpt,
        path,
        true,
        article.image,
        "article",
      );
      updateArticleStructuredData(article);
      return;
    }
    updateArticleStructuredData();
    const metadata: Record<string, [string, string]> = {
      "/": [
        "Nellis Fashion & Food Blog",
        "Nellis persönliches Journal für Fashion-Projekte, Rezepte und Geschichten rund um Mode und Genuss.",
      ],
      "/fashion": [
        "Fashion | Nellis Fashion & Food Blog",
        "Entwürfe, Nähprojekte, persönliche Looks und Inspiration rund um Mode.",
      ],
      "/cooking": [
        "Cooking | Nellis Fashion & Food Blog",
        "Lieblingsrezepte, kulinarische Ideen und Geschichten aus Nellis Küche.",
      ],
      "/ueber-mich": [
        "Über Nelli | Nellis Fashion & Food Blog",
        "Mehr über Nelli und ihre Leidenschaft für Mode, Design und Kochen.",
      ],
      "/redaktion": ["Redaktion | Nellis Fashion & Food Blog", "Geschützter Redaktionsbereich."],
    };
    const [title, description] = metadata[path] ?? [
      "Seite nicht gefunden | Nellis Fashion & Food Blog",
      "Die gewünschte Seite wurde nicht gefunden.",
    ];
    updatePageMetadata(title, description, path, path in metadata && path !== "/redaktion");
  }, [path, livePosts]);
  let page: React.ReactNode;
  if (path === "/") page = <Home lang={lang} items={items} />;
  else if (path === "/fashion") page = <Listing category="Fashion" items={items} />;
  else if (path === "/cooking") page = <Listing category="Cooking" items={items} />;
  else if (path === "/ueber-mich") page = <About />;
  else if (path === "/redaktion") page = <Redaktion />;
  else if (path.startsWith("/beitrag/")) {
    const post = items.find((p) => `/beitrag/${p.slug}` === path);
    const related = post
      ? items
          .filter((item) => item.category === post.category && item.slug !== post.slug)
          .slice(0, 2)
      : [];
    page = post ? <Article post={post} related={related} /> : <NotFound />;
  } else page = <NotFound />;
  return (
    <>
      <a className="skip-link" href="#main-content">
        Zum Inhalt springen
      </a>
      <Header lang={lang} setLang={setLang} path={path} />
      <div id="main-content" tabIndex={-1}>
        {page}
      </div>
      <footer>
        <span>Nellis Fashion &amp; Food Blog</span>
        <span>Fashion · Food · Geschichten</span>
        <span>© {new Date().getFullYear()}</span>
      </footer>
    </>
  );
}
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>,
);
