import { greeting } from "../../data/greeting";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container footer__inner">
        <p className="footer__copy">
          © {new Date().getFullYear()} {greeting.full_name}
        </p>
        <SocialLinks />
      </div>
    </footer>
  );
}
