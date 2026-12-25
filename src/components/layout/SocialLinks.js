import {
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
  FaXTwitter,
  FaInstagram,
  FaHackerrank,
  FaMedium,
} from "react-icons/fa6";
import { SiCodechef, SiLeetcode, SiGeeksforgeeks } from "react-icons/si";
import { socialMediaLinks } from "../../data/socialMedia";

export const PRIMARY_SOCIALS = [
  { href: socialMediaLinks.github, Icon: FaGithub, label: "GitHub" },
  { href: socialMediaLinks.linkedin, Icon: FaLinkedinIn, label: "LinkedIn" },
  { href: `mailto:${socialMediaLinks.gmail}`, Icon: FaEnvelope, label: "Email" },
  { href: socialMediaLinks.twitter, Icon: FaXTwitter, label: "X (Twitter)" },
  { href: socialMediaLinks.medium, Icon: FaMedium, label: "Medium" },
];

export const ALL_SOCIALS = [
  ...PRIMARY_SOCIALS,
  { href: socialMediaLinks.instagram, Icon: FaInstagram, label: "Instagram" },
  { href: socialMediaLinks.leetcode, Icon: SiLeetcode, label: "LeetCode" },
  { href: socialMediaLinks.hackerrank, Icon: FaHackerrank, label: "HackerRank" },
  { href: socialMediaLinks.codechef, Icon: SiCodechef, label: "CodeChef" },
  { href: socialMediaLinks.gfg, Icon: SiGeeksforgeeks, label: "GeeksforGeeks" },
];

export default function SocialLinks({ links = PRIMARY_SOCIALS, className = "" }) {
  return (
    <ul className={`socials ${className}`} aria-label="Social links">
      {links.map(({ href, Icon, label }) => (
        <li key={label}>
          <a
            href={href}
            className="socials__link"
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
          >
            <Icon aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
