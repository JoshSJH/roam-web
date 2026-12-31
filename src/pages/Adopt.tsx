import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { PageIntro } from "../components/ui/PageIntro";
import { SiteImage } from "../components/ui/SiteImage";
import { EnquiryForm } from "../components/ui/EnquiryForm";
export function Adopt() {
  return (
    <>
      <PageIntro
        eyebrow="Adoption through VSF"
        title={
          <>
            A place in your home.
            <br /> A place in your <em>heart.</em>
          </>
        }
      >
        <p>
          Thinking about welcoming a rescue dog into your life? Take a moment to
          explore what a new beginning could mean.
        </p>
      </PageIntro>
      <section className="container adoption-intro editorial-grid image-editorial">
        <SiteImage image="adoptIntroduction" priority />
        <div className="prose">
          <p className="eyebrow">A thoughtful beginning</p>
          <h2>
            A connection worth
            <br /> <em>taking time for.</em>
          </h2>
          <p>
            Adoption is a long-term commitment. Consider your home, daily
            routine and the time you can offer before taking the next step.
          </p>
          <p>
            VSF shares adoptable dog information through its social media. We
            won’t duplicate individual animal profiles here.
          </p>
          <div className="content-note">
            <strong>Official social links pending</strong>
            <p>
              We’ll add VSF’s verified accounts once confirmed. No unverified
              adoption links are included in this preview.
            </p>
          </div>
          <a className="text-link" href="#adoption-enquiry">
            Preview an enquiry <ArrowDown size={18} aria-hidden="true" />
          </a>
        </div>
      </section>
      <section className="section process-section">
        <div className="container">
          <p className="eyebrow">Thinking about the next step</p>
          <h2>
            Start with a little <em>understanding.</em>
          </h2>
          <p className="section-subtitle">
            A suggested journey for this website. VSF’s official process,
            eligibility criteria, fees and timelines are not yet confirmed.
          </p>
          <ol className="process-grid">
            <li>
              <span>01</span>
              <h3>Explore</h3>
              <p>
                Once verified links are available, discover dogs through VSF’s
                official social channels.
              </p>
            </li>
            <li>
              <span>02</span>
              <h3>Ask questions</h3>
              <p>
                Use the future enquiry form to introduce yourself and discuss
                your circumstances with VSF.
              </p>
            </li>
            <li>
              <span>03</span>
              <h3>Understand the next steps</h3>
              <p>
                Confirm the foundation’s requirements and process directly
                before making any adoption arrangements.
              </p>
            </li>
          </ol>
        </div>
      </section>
      <section id="adoption-enquiry" className="section container form-layout">
        <aside className="prose form-aside">
          <p className="eyebrow">A conversation, first</p>
          <h2>
            Tell us a little
            <br /> <em>about yourself.</em>
          </h2>
          <p>
            This form previews how an adoption enquiry could look. It does not
            reserve a dog, submit an application or contact VSF.
          </p>
          <div className="content-note">
            <strong>No animal listings here</strong>
            <p>
              Current dog information will remain with VSF’s own social
              accounts, keeping it in one place.
            </p>
          </div>
          <Link className="text-link" to="/contact">
            Other questions? <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </aside>
        <EnquiryForm kind="adoption" />
      </section>
    </>
  );
}
