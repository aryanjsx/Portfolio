"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const GITHUB_USERNAME = "aryanjsx";
const PROFILE_URL = `https://api.github.com/users/${GITHUB_USERNAME}`;
const REPOS_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=stars&per_page=12&direction=desc`;
const EXCLUDED_REPOS = ["Arythm-Proxy"];

export default function GithubActivity() {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      try {
        const [profileRes, reposRes] = await Promise.all([fetch(PROFILE_URL), fetch(REPOS_URL)]);

        if (!profileRes.ok || !reposRes.ok) {
          throw new Error(
            profileRes.status === 403
              ? "GitHub API rate limit reached. Try again later."
              : `GitHub API error (${profileRes.status})`,
          );
        }

        const [profileData, reposData] = await Promise.all([profileRes.json(), reposRes.json()]);

        if (!cancelled) {
          setProfile(profileData);
          const sorted = Array.isArray(reposData)
            ? reposData
                .filter((r) => !r.fork && !EXCLUDED_REPOS.includes(r.name))
                .sort((a, b) => b.stargazers_count - a.stargazers_count)
                .slice(0, 6)
            : [];
          setRepos(sorted);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
          setLoading(false);
        }
      }
    }

    fetchData();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) return <p className="state">Loading GitHub activity…</p>;

  if (error) return <p className="state">GitHub data unavailable. {error}</p>;

  return (
    <>
      <div className="gh-summary">
        {profile.avatar_url && (
          <Image
            src={profile.avatar_url}
            alt={profile.name || GITHUB_USERNAME}
            width={44}
            height={44}
            className="gh-summary__avatar"
          />
        )}
        <div>
          <a className="link" href={profile.html_url} target="_blank" rel="noopener noreferrer">
            @{profile.login}
          </a>
          <p className="gh-summary__stats">
            {profile.public_repos} public repos · {profile.followers} followers
          </p>
        </div>
      </div>

      {repos.length > 0 && (
        <ul className="entries entries--tight">
          {repos.map((repo) => (
            <li key={repo.id}>
              <a className="entry entry--link" href={repo.html_url} target="_blank" rel="noopener noreferrer">
                <div className="entry__head">
                  <h3 className="entry__title mono">{repo.name}</h3>
                  <span className="entry__meta">
                    {[repo.language, `★ ${repo.stargazers_count}`].filter(Boolean).join(" · ")}
                  </span>
                </div>
                {repo.description && <p className="entry__sub">{repo.description}</p>}
              </a>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
