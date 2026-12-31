import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Heart,
  Home as HomeIcon,
  MessageCircle,
} from "lucide-react";
import { SiteImage } from "../components/ui/SiteImage";
import { Link } from "react-router";
export function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-heading">
        <SiteImage image="homeHero" className="hero-image" priority />
        <div className="hero-content container">
          <p className="eyebrow hero-eyebrow">
            <span /> Small acts. Meaningful change.
          </p>
          <h1 id="hero-heading">
            Every dog deserves
            <br /> a <em>second chance.</em>
          </h1>
          <p className="hero-description">
            A place in your heart.
            <br />A chance at a new beginning.
          </p>
          <div className="hero-actions">
            <Link className="button button-ivory" to="/adopt">
              Find out about adoption{" "}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <Link className="button button-outline-light" to="/donate">
              Support VSF <Heart size={17} aria-hidden="true" />
            </Link>
          </div>
          <a className="hero-discover" href="#about">
            <span className="circle-arrow">
              <ArrowDown size={17} aria-hidden="true" />
            </span>{" "}
            Get to know us
          </a>
        </div>
      </section>
      <section
        id="ways-to-help"
        className="help-section section"
        aria-labelledby="help-heading"
      >
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">There’s a place for you here</p>
              <h2 id="help-heading">
                Different ways.
                <br className="mobile-break" /> The same <em>kindness.</em>
              </h2>
            </div>
            <p>
              A home, a little support, a conversation.
              <br />
              Find the way that feels right for you.
            </p>
          </div>
          <div className="help-grid">
            <article className="help-card">
              <div className="card-top">
                <HomeIcon strokeWidth={1.3} size={28} aria-hidden="true" />
                <span>01 / A NEW BEGINNING</span>
              </div>
              <h3>Open your home.</h3>
              <p>
                Thinking about welcoming a dog into your life? Start by learning
                more about adoption through VSF.
              </p>
              <Link className="text-link" to="/adopt">
                Explore adoption <ArrowUpRight size={19} aria-hidden="true" />
              </Link>
            </article>
            <article className="help-card help-card-featured">
              <div className="card-top">
                <Heart strokeWidth={1.3} size={28} aria-hidden="true" />
                <span>02 / A LITTLE SUPPORT</span>
              </div>
              <h3>Give with heart.</h3>
              <p>
                Interested in supporting the foundation? Discover how you’ll be
                able to lend a helping hand.
              </p>
              <Link className="text-link" to="/donate">
                Support the foundation{" "}
                <ArrowUpRight size={19} aria-hidden="true" />
              </Link>
            </article>
            <article className="help-card">
              <div className="card-top">
                <MessageCircle strokeWidth={1.3} size={28} aria-hidden="true" />
                <span>03 / A CONVERSATION</span>
              </div>
              <h3>Say hello.</h3>
              <p>
                Have a question or an idea to share? Find out how to connect
                with Vimaan Suan Foundation.
              </p>
              <Link className="text-link" to="/contact">
                Let’s connect <ArrowUpRight size={19} aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </section>
      <section
        id="about"
        className="section container introduction"
        aria-labelledby="intro-heading"
      >
        <div className="intro-image-wrap">
          <SiteImage image="homeIntroduction" />
          <span className="image-footnote">
            Room for a real moment. A real story.
          </span>
        </div>
        <div className="intro-copy">
          <p className="eyebrow">Hello, we’re Vimaan Suan Foundation</p>
          <h2 id="intro-heading">
            Kindness begins
            <br />
            with <em>connection.</em>
          </h2>
          <p>
            Welcome to Vimaan Suan Foundation. Our focus is dogs, and this is a
            place to discover the foundation and explore ways to get involved.
          </p>
          <p>
            Whether you’re thinking about adoption or looking for a way to help,
            we’re glad you’re here.
          </p>
          <Link className="text-link" to="/about">
            Get to know VSF <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <section
        className="section container work-section"
        aria-labelledby="work-heading"
      >
        <div className="work-copy">
          <p className="eyebrow">Closer to the foundation</p>
          <h2 id="work-heading">
            The stories behind
            <br />
            the <em>second chances.</em>
          </h2>
          <p>
            Meet the foundation through the moments, people and dogs that make
            up its story.
          </p>
          <div className="editorial-note">
            <span className="note-line" />
            <p>
              Stories and details of the foundation’s work will be shared here
              after confirmation with VSF.
            </p>
          </div>
          <Link className="text-link" to="/about">
            Discover the foundation{" "}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <SiteImage image="homeWork" />
      </section>
      <section
        id="cats"
        className="cats-section"
        aria-labelledby="cats-heading"
      >
        <div className="container cats-inner">
          <SiteImage image="homeCats" />
          <div className="cats-copy">
            <p className="eyebrow">Different paws. Shared compassion.</p>
            <h2 id="cats-heading">
              A little space
              <br />
              for our <em>feline friends.</em>
            </h2>
            <p>
              Alongside our work with VSF, Project ROAM also collaborates with
              an independent cat welfare organisation.
            </p>
            <p>
              We’re making room for their story, while keeping their identity
              distinctly their own.
            </p>
            <span className="partner-pending">
              Partner name & details to be confirmed
            </span>
            <Link className="text-link" to="/cats">
              About our cat welfare partner{" "}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      <section
        className="closing-section container"
        aria-labelledby="closing-heading"
      >
        <span className="eyebrow">One small step can be a beginning</span>
        <h2 id="closing-heading">
          Make room for <em>kindness.</em>
        </h2>
        <Link className="button button-primary" to="/adopt">
          Explore adoption <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </section>
    </>
  );
}
