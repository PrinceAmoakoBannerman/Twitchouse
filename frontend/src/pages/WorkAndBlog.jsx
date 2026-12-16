// Our Work (case studies) and Blog pages.
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { mediaUrl, useApi } from "../api.js";
import { CASE_STUDIES } from "../content.js";
import { useSeo } from "../seo.js";
import Icon from "../components/Icon.jsx";
import { CaseCard, PageHero, caseImage } from "../components/Blocks.jsx";

export function OurWork() {
  useSeo("Our Work", "Case studies of Twitchouse Africa campaigns, activations and events.");
  const { data: items } = useApi("case-studies/", CASE_STUDIES);
  const categories = ["All", ...new Set(items.map((i) => i.category))];
  const [filter, setFilter] = useState("All");
  const shown = filter === "All" ? items : items.filter((i) => i.category === filter);

  return (
    <>
      <PageHero title="Our Work" text="A selection of activations, events and campaigns we have delivered for our clients." />
      <section className="section">
        <div className="container">
          <div className="filters" role="group" aria-label="Filter by category">
            {categories.map((c) => (
              <button key={c} className={c === filter ? "chip chip-on" : "chip"} aria-pressed={c === filter} onClick={() => setFilter(c)}>{c}</button>
            ))}
          </div>
          <div className="grid-3">{shown.map((c) => <CaseCard key={c.slug} item={c} />)}</div>
        </div>
      </section>
    </>
  );
}

function Paragraphs({ text }) {
  if (!text) return null;
  return text.split(/\n\s*\n/).map((p, i) => <p key={i}>{p}</p>);
}

export function CaseStudy() {
  const { slug } = useParams();
  const fallback = CASE_STUDIES.find((c) => c.slug === slug) || null;
  const { data: item, loading } = useApi(`case-studies/${slug}/`, fallback);
  useSeo(item?.title || "Case study", item ? `${item.client}: ${item.category}` : undefined);

  if (!item) return loading ? <div className="container section">Loading...</div> : <PageHero title="Project not found" crumb="Our Work" />;

  return (
    <>
      <PageHero title={item.title} crumb="Our Work" text={`${item.client} · ${item.category}`} />
      <section className="section">
        <div className="container narrow prose">
          {caseImage(item)
            ? <img src={caseImage(item)} alt={item.title} className="wide-img case-hero-img" />
            : <div className="facets wide-img case-cover"><span>{item.client}</span></div>}
          {!item.challenge && !item.activity && !item.result && <p className="lead">Full project details and photos will be published here soon.</p>}
          {item.challenge && <><h2>The challenge</h2><Paragraphs text={item.challenge} /></>}
          {item.activity && <><h2>What we did</h2><Paragraphs text={item.activity} /></>}
          {item.result && <><h2>The result</h2><Paragraphs text={item.result} /></>}
          {item.photos?.length > 0 && (
            <div className="gallery">
              {item.photos.map((p, i) => <figure key={i}><img src={mediaUrl(p.image)} alt={p.caption || item.title} loading="lazy" />{p.caption && <figcaption>{p.caption}</figcaption>}</figure>)}
            </div>
          )}
          <p><Link to="/our-work" className="text-link">Back to all work <Icon name="arrow" size={16} /></Link></p>
          <div className="cta-panel"><h2>Planning something similar?</h2><Link to="/contact" className="btn btn-primary btn-lg">Talk to us</Link></div>
        </div>
      </section>
    </>
  );
}

function formatDate(d) {
  return d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "";
}

export function Blog() {
  useSeo("Blog", "News, insights and campaign stories from Twitchouse Africa.");
  const [category, setCategory] = useState("");
  const { data: categories } = useApi("blog-categories/", []);
  const { data: posts, loading } = useApi(category ? `blog/?category=${category}` : "blog/", []);

  return (
    <>
      <PageHero title="Blog" text="News, insights and stories from our campaigns." />
      <section className="section">
        <div className="container">
          {categories.length > 0 && (
            <div className="filters" role="group" aria-label="Filter by category">
              <button className={!category ? "chip chip-on" : "chip"} aria-pressed={!category} onClick={() => setCategory("")}>All</button>
              {categories.map((c) => (
                <button key={c.slug} className={category === c.slug ? "chip chip-on" : "chip"} aria-pressed={category === c.slug} onClick={() => setCategory(c.slug)}>{c.name}</button>
              ))}
            </div>
          )}
          {!loading && posts.length === 0 && <p className="muted">No articles have been published yet. Please check back soon.</p>}
          <div className="grid-3">
            {posts.map((p) => (
              <article key={p.slug} className="case-card">
                {p.cover_image ? <img src={mediaUrl(p.cover_image)} alt="" className="case-img" loading="lazy" /> : <div className="case-img case-img-empty facets" aria-hidden="true" />}
                <div className="case-body">
                  <p className="case-meta">{p.category?.name || "Article"} · {formatDate(p.published_at)}</p>
                  <h3>{p.title}</h3>
                  {p.excerpt && <p>{p.excerpt}</p>}
                  <Link to={`/blog/${p.slug}`} className="text-link">Read more <Icon name="arrow" size={16} /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function ShareLinks({ title }) {
  const url = encodeURIComponent(window.location.href);
  const text = encodeURIComponent(title);
  return (
    <div className="share">
      <span>Share:</span>
      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}`} target="_blank" rel="noopener noreferrer">LinkedIn</a>
      <a href={`https://twitter.com/intent/tweet?url=${url}&text=${text}`} target="_blank" rel="noopener noreferrer">X</a>
      <a href={`https://wa.me/?text=${text}%20${url}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${url}`} target="_blank" rel="noopener noreferrer">Facebook</a>
    </div>
  );
}

export function BlogPost() {
  const { slug } = useParams();
  const { data: post, loading, error } = useApi(`blog/${slug}/`, null);
  useSeo(post?.title || "Blog", post?.meta_description || post?.excerpt);

  if (loading) return <div className="container section">Loading...</div>;
  if (error || !post) return <PageHero title="Article not found" crumb="Blog" />;

  return (
    <>
      <PageHero title={post.title} crumb="Blog" text={`${post.category?.name || "Article"} · ${formatDate(post.published_at)}`} />
      <section className="section">
        <article className="container narrow prose">
          {post.cover_image && <img src={mediaUrl(post.cover_image)} alt="" className="wide-img" />}
          <Paragraphs text={post.body} />
          {post.author_name && <p className="muted">By {post.author_name}</p>}
          <ShareLinks title={post.title} />
          <p><Link to="/blog" className="text-link">Back to the blog <Icon name="arrow" size={16} /></Link></p>
        </article>
      </section>
    </>
  );
}
