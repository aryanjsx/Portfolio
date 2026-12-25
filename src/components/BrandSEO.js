const platforms = [
  { name: "GitHub", handle: "aryanjsx", url: "https://github.com/aryanjsx" },
  { name: "LinkedIn", handle: "aryanjsx", url: "https://www.linkedin.com/in/aryanjsx" },
  { name: "npm", handle: "~aryanjsx", url: "https://www.npmjs.com/~aryanjsx" },
  { name: "Medium", handle: "@aryanjsx", url: "https://aryanjsx.medium.com" },
  { name: "Dev.to", handle: "aryanjsx", url: "https://dev.to/aryanjsx" },
  { name: "Daily.dev", handle: "aryanjsx", url: "https://app.daily.dev/aryanjsx" },
  { name: "Docker Hub", handle: "aryanjsx", url: "https://hub.docker.com/u/aryanjsx" },
  { name: "LeetCode", handle: "aryanjsx", url: "https://leetcode.com/u/aryanjsx" },
  { name: "PyPI", handle: "aryanjsx", url: "https://pypi.org/user/aryanjsx/" },
  { name: "HackerRank", handle: "aryanjsx", url: "https://www.hackerrank.com/profile/aryanjsx" },
  { name: "GeeksforGeeks", handle: "aryanjsx", url: "https://auth.geeksforgeeks.org/user/aryanjsx/practice" },
  { name: "CodeChef", handle: "aryanjsx", url: "https://www.codechef.com/users/aryanjsx" },
  { name: "CodeForces", handle: "aryanjsx", url: "https://codeforces.com/profile/aryanjsx" },
  { name: "Pinterest", handle: "aryanjsx", url: "https://in.pinterest.com/aryanjsx/" },
];

export default function BrandSEO() {
  return (
    <section className="visually-hidden" aria-hidden="true">
      <h2>About Aryan Kumar</h2>
      <p>
        Aryan Kumar is a Data Engineer building AWS ETL/ELT pipelines with Python, PySpark, SQL, Amazon S3, AWS Glue, Amazon Redshift, Athena, Lambda, Kinesis, and CloudWatch.
      </p>
      <h3>Find Aryan Kumar on</h3>
      <ul>
        {platforms.map((p) => (
          <li key={p.name}>
            <a href={p.url} target="_blank" rel="noopener noreferrer" tabIndex={-1}>
              {p.name} — {p.handle}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
