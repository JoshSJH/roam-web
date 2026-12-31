import { ArrowUpRight, Heart, HandHeart, Leaf } from "lucide-react";
import { Link } from "react-router";
import { PageIntro } from "../components/ui/PageIntro";
import { SiteImage } from "../components/ui/SiteImage";
export function About() {
  return (
    <>
      <PageIntro
        eyebrow="Get to know VSF"
        title={
          <>
            A little kindness.
            <br /> A world of <em>possibility.</em>
          </>
        }
      >
        <p>Get to know Vimaan Suan Foundation and its focus on dogs.</p>
      </PageIntro>
      <div className="container page-wide-image">
        <SiteImage image="aboutHero" priority />
      </div>
      <section className="section container editorial-grid">
        <div>
          <p className="eyebrow">The foundation’s story</p>
          <h2>
            Every connection
            <br /> has a <em>beginning.</em>
          </h2>
        </div>
        <div className="prose">
          <p>
            Dogs are at the heart of Vimaan Suan Foundation. This is a welcoming
            place to learn about VSF and explore ways to get involved.
          </p>
          <p>
            We’re working with the foundation to bring its story here in its own
            words.
          </p>
          <div className="content-note">
            <strong>Foundation background · awaiting confirmation</strong>
            <p>
              History, mission, team information and details of the foundation’s
              activities will be added after review with VSF.
            </p>
          </div>
        </div>
      </section>
      <section className="values-section section">
        <div className="container">
          <p className="eyebrow">The spirit of this website</p>
          <h2>
            Compassion, with <em>care.</em>
          </h2>
          <p className="section-subtitle">
            These themes guide this prototype. VSF’s official mission and values
            are still to be confirmed.
          </p>
          <div className="values-grid">
            {[
              {
                Icon: Heart,
                title: "A compassionate welcome",
                text: "A warm introduction for anyone interested in dogs and animal welfare.",
              },
              {
                Icon: HandHeart,
                title: "Thoughtful connections",
                text: "Clear paths to learn about adoption, support and getting in touch.",
              },
              {
                Icon: Leaf,
                title: "An honest story",
                text: "Space for verified information and photographs supplied by the foundation.",
              },
            ].map(({ Icon, title, text }) => (
              <article key={title}>
                <Icon size={27} strokeWidth={1.3} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section container editorial-grid image-editorial">
        <SiteImage image="aboutWork" />
        <div className="prose">
          <p className="eyebrow">Closer to the work</p>
          <h2>
            Real moments.
            <br /> <em>Real connections.</em>
          </h2>
          <p>
            Photographs and approved stories will offer a closer look at the
            foundation’s work with dogs.
          </p>
          <p>
            We’ll share specific initiatives here once their details have been
            confirmed.
          </p>
          <Link className="text-link" to="/contact">
            Connect with VSF <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <section className="page-cta">
        <div className="container">
          <div>
            <p className="eyebrow">Find your way to help</p>
            <h2>
              Make a little room
              <br /> for <em>kindness.</em>
            </h2>
          </div>
          <div className="cta-actions">
            <Link className="button button-primary" to="/adopt">
              Explore adoption <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <Link className="text-link" to="/donate">
              Support the foundation{" "}
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
