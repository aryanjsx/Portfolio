"use client";

import { useState, useEffect } from "react";
import { npmPackagesList } from "../../data/npmPackages";

const NPM_REGISTRY = "https://registry.npmjs.org";
const NPM_DOWNLOADS = "https://api.npmjs.org/downloads/point/last-week";
const PYPI_API = "https://pypi.org/pypi";

export default function NpmStats() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchNpmPackage(pkg) {
      const [metaRes, dlRes] = await Promise.allSettled([
        fetch(`${NPM_REGISTRY}/${encodeURIComponent(pkg.name)}`),
        fetch(`${NPM_DOWNLOADS}/${encodeURIComponent(pkg.name)}`),
      ]);

      const meta = metaRes.status === "fulfilled" && metaRes.value.ok ? await metaRes.value.json() : null;
      const dl = dlRes.status === "fulfilled" && dlRes.value.ok ? await dlRes.value.json() : null;

      return {
        name: pkg.name,
        displayName: pkg.displayName,
        description: meta?.description || pkg.description,
        version: meta ? meta["dist-tags"]?.latest || "—" : "—",
        weeklyDownloads: dl?.downloads ?? null,
        repository: pkg.repository,
        registry: "npm",
        registryUrl: `https://www.npmjs.com/package/${encodeURIComponent(pkg.name)}`,
      };
    }

    async function fetchPypiPackage(pkg) {
      const res = await fetch(`${PYPI_API}/${encodeURIComponent(pkg.name)}/json`).catch(() => null);
      const meta = res && res.ok ? await res.json() : null;

      return {
        name: pkg.name,
        displayName: pkg.displayName,
        description: meta?.info?.summary || pkg.description,
        version: meta?.info?.version || "—",
        weeklyDownloads: null,
        repository: pkg.repository,
        registry: "pypi",
        registryUrl: `https://pypi.org/project/${encodeURIComponent(pkg.name)}/`,
      };
    }

    async function fetchAll() {
      try {
        const results = await Promise.all(
          npmPackagesList.map((pkg) => (pkg.registry === "pypi" ? fetchPypiPackage(pkg) : fetchNpmPackage(pkg))),
        );
        if (!cancelled) {
          setPackages(results);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
          setLoading(false);
        }
      }
    }

    fetchAll();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) return <p className="state">Loading packages…</p>;

  if (error) return <p className="state">Registry data unavailable. {error}</p>;

  return (
    <ul className="entries entries--tight">
      {packages.map((pkg) => {
        const isPypi = pkg.registry === "pypi";
        const meta = [
          isPypi ? "PyPI" : "npm",
          pkg.version !== "—" ? `v${pkg.version}` : null,
          pkg.weeklyDownloads !== null ? `${pkg.weeklyDownloads.toLocaleString()}/wk` : null,
        ].filter(Boolean);
        return (
          <li key={pkg.name}>
            <a className="entry entry--link" href={pkg.registryUrl} target="_blank" rel="noopener noreferrer">
              <div className="entry__head">
                <h3 className="entry__title">{pkg.displayName || pkg.name}</h3>
                <span className="entry__meta">{meta.join(" · ")}</span>
              </div>
              <p className="entry__sub">{pkg.description}</p>
              <p className="entry__tech mono">{pkg.name}</p>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
