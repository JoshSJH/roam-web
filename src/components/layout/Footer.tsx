import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { Brand } from "./Header";
import { site } from "../../config/site";
export function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Brand footer />
            <p>
              For the dogs.
              <br />
              For a kinder tomorrow.
            </p>
          </div>
          <div>
            <h2>Find your way</h2>
            <nav aria-label="Footer navigation">
              {site.navigation.map((item) => (
                <Link to={item.href} key={item.label}>
                  {item.label}
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              ))}
            </nav>
          </div>
          <div className="footer-contact">
            <h2>Let’s stay connected</h2>
            <p>
              Official contact details and social links will be added once
              confirmed with VSF.
            </p>
            <span className="footer-pending">Contact information pending</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Vimaan Suan Foundation</span>
          <span>Website in collaboration with Project ROAM</span>
        </div>
        <p className="review-notice">
          Design preview · Payments and form submissions are unavailable.
          Official content and photographs are pending foundation approval.
        </p>
      </div>
    </footer>
  );
}
