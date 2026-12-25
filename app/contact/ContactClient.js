"use client";

import Image from "next/image";
import Link from "next/link";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import PageShell from "../../src/components/layout/PageShell";
import PageHero from "../../src/components/layout/PageHero";
import Section from "../../src/components/ui/Section";
import { greeting } from "../../src/data/greeting";
import { socialMediaLinks } from "../../src/data/socialMedia";
import { contactPageData } from "../../src/data/contact";

const CHANNELS = [
  { label: "LinkedIn", href: socialMediaLinks.linkedin },
  { label: "GitHub", href: socialMediaLinks.github },
  { label: "Medium", href: contactPageData.blogSection.link },
  { label: "X", href: socialMediaLinks.twitter },
  { label: "Instagram", href: socialMediaLinks.instagram },
  { label: "LeetCode", href: socialMediaLinks.leetcode },
  { label: "HackerRank", href: socialMediaLinks.hackerrank },
  { label: "CodeChef", href: socialMediaLinks.codechef },
  { label: "GeeksforGeeks", href: socialMediaLinks.gfg },
];

function displayUrl(href) {
  try {
    const url = new URL(href);
    return `${url.hostname.replace(/^www\./, "")}${url.pathname.replace(/\/$/, "")}`;
  } catch {
    return href;
  }
}

export default function ContactClient() {
  const { contactSection, blogSection } = contactPageData;

  return (
    <PageShell>
      <PageHero
        title="Contact"
        subtitle="Open to data engineering roles, freelance pipeline work and interesting collaborations. Email is the fastest way to reach me."
      >
        <div className="profile">
          <Image
            className="profile__photo"
            src={`/images/${contactSection.profile_image_path}`}
            alt={greeting.full_name}
            width={128}
            height={128}
            priority
          />
          <div>
            <p className="profile__name">{greeting.full_name}</p>
            <a className="link muted" href={`mailto:${greeting.mail}`}>
              {greeting.mail}
            </a>
          </div>
        </div>
      </PageHero>

      <Section id="elsewhere-title" title="Elsewhere">
        <ul className="channels">
          {CHANNELS.map((channel) => (
            <li key={channel.label}>
              <a className="channel" href={channel.href} target="_blank" rel="noopener noreferrer">
                <span className="channel__label">{channel.label}</span>
                <span className="channel__value">
                  {displayUrl(channel.href)} <FaArrowUpRightFromSquare aria-hidden="true" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="writing-title" title="Writing">
        <p className="muted">
          {blogSection.subtitle}{" "}
          <Link className="link" href="/writing">
            Read the articles
          </Link>
          .
        </p>
      </Section>
    </PageShell>
  );
}
