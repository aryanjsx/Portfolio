"use client";

import { useState, useEffect } from "react";

const RSS_URL = "https://api.rss2json.com/v1/api.json?rss_url=https://aryanjsx.medium.com/feed";

function isSafeUrl(url) {
  if (!url || typeof url !== "string") return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function stripHtml(html) {
  if (!html) return "";
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export default function BlogPosts({ limit = 4 }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchPosts() {
      try {
        const res = await fetch(RSS_URL);
        if (!res.ok) throw new Error(`RSS feed error (${res.status})`);

        const data = await res.json();

        if (data.status !== "ok" || !Array.isArray(data.items)) {
          throw new Error("No articles found");
        }

        if (!cancelled) {
          setPosts(data.items.slice(0, limit));
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
          setLoading(false);
        }
      }
    }

    fetchPosts();
    return () => {
      cancelled = true;
    };
  }, [limit]);

  if (loading) return <p className="state">Loading articles…</p>;

  if (error || posts.length === 0) return <p className="state">No articles yet. Technical writing coming soon.</p>;

  return (
    <ul className="entries entries--tight">
      {posts.map((post) => {
        const excerpt = stripHtml(post.description);
        return (
          <li key={post.guid || post.link}>
            <a
              className="entry entry--link"
              href={isSafeUrl(post.link) ? post.link : "#"}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="entry__head">
                <h3 className="entry__title">{post.title}</h3>
                <time className="entry__meta">
                  {new Date(post.pubDate).toLocaleDateString("en-US", { year: "numeric", month: "short" })}
                </time>
              </div>
              <p className="entry__sub">
                {excerpt.slice(0, 150)}
                {excerpt.length > 150 ? "…" : ""}
              </p>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
