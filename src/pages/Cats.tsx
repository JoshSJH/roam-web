import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { PageIntro } from "../components/ui/PageIntro";
import { SiteImage } from "../components/ui/SiteImage";
export function Cats() {
  return (
    <>
      <PageIntro
        eyebrow="Our independent cat welfare partner"
        title={
          <>
            Different paws.
            <br /> The same <em>compassion.</em>
          </>
        }
      >
        <p>
          A dedicated space for Project ROAM’s secondary animal welfare partner,
          a separate organisation focusing on cats.
        </p>
      </PageIntro>
      <div className="container page-wide-image">
        <SiteImage image="catsHero" priority />
      </div>
      <section className="section container editorial-grid">
        <div>
          <p className="eyebrow">Their own identity. Their own story.</p>
          <h2>
            A little room for
            <br /> our <em>feline friends.</em>
          </h2>
        </div>
        <div className="prose">
          <p>
            Vimaan Suan Foundation is our primary partner and focuses on dogs.
            Project ROAM also collaborates with a separate cat welfare
            organisation.
          </p>
          <p>
            This page gives that partner a space of its own. It does not imply
            that VSF operates the partner’s services or manages its cats.
          </p>
          <div className="content-note">
            <strong>Partner name and introduction pending</strong>
            <p>
              The partner’s official name, mission and approved introduction
              will be added when supplied.
            </p>
          </div>
        </div>
      </section>
      <section className="partner-details section">
        <div className="container">
          <p className="eyebrow">A story still to be shared</p>
          <h2>
            The details that make
            <br /> them <em>distinctly themselves.</em>
          </h2>
          <div className="partner-grid">
            <article>
              <span className="pending-tag">Awaiting partner information</span>
              <h3>Mission & activities</h3>
              <p>
                Approved details of the organisation’s work will be shared here.
                No activities or achievements have been assumed.
              </p>
            </article>
            <article>
              <span className="pending-tag">Awaiting partner information</span>
              <h3>Cat adoption</h3>
              <p>
                Adoption information and official next steps will be added after
                confirmation with the partner.
              </p>
            </article>
            <article>
              <span className="pending-tag">Awaiting verified links</span>
              <h3>Stay connected</h3>
              <p>
                Official social accounts and contact channels will appear here
                once supplied and verified.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="section container editorial-grid image-editorial">
        <SiteImage image="catsActivities" />
        <div className="prose">
          <p className="eyebrow">Space for their story</p>
          <h2>
            Small moments.
            <br /> <em>Shared kindness.</em>
          </h2>
          <p>
            Partner-supplied photographs and approved stories will bring this
            space to life.
          </p>
          <p>
            Until then, numbered image slots show where those real moments will
            belong.
          </p>
          <Link to="/about" className="text-link">
            Back to Vimaan Suan Foundation{" "}
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
