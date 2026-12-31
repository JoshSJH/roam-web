import { Mail, MapPin, MessageCircle } from "lucide-react";
import { PageIntro } from "../components/ui/PageIntro";
import { EnquiryForm } from "../components/ui/EnquiryForm";
export function Contact() {
  return (
    <>
      <PageIntro
        eyebrow="Get in touch"
        title={
          <>
            A question. An idea.
            <br /> A simple <em>hello.</em>
          </>
        }
      >
        <p>
          There’s always a place to start a conversation. Explore how you’ll be
          able to connect with Vimaan Suan Foundation.
        </p>
      </PageIntro>
      <section
        className="container contact-methods"
        aria-label="Contact channels pending verification"
      >
        {[
          {
            Icon: Mail,
            title: "Email & phone",
            text: "Official email and telephone details are awaiting confirmation with VSF.",
          },
          {
            Icon: MessageCircle,
            title: "Social channels",
            text: "Verified social media links will be added here. No unverified accounts are linked.",
          },
          {
            Icon: MapPin,
            title: "Location & visits",
            text: "The address and any visitor arrangements will be shared once approved.",
          },
        ].map(({ Icon, title, text }) => (
          <article key={title}>
            <Icon size={24} strokeWidth={1.3} aria-hidden="true" />
            <h2>{title}</h2>
            <p>{text}</p>
            <span className="pending-tag">Details pending</span>
          </article>
        ))}
      </section>
      <section className="section container form-layout">
        <aside className="prose form-aside">
          <p className="eyebrow">Let’s connect</p>
          <h2>
            Kindness starts
            <br /> with a <em>conversation.</em>
          </h2>
          <p>
            Questions about the foundation, adoption or ways to help will have a
            home here.
          </p>
          <p>
            For now, this is an interactive design preview. No messages are
            sent, and there is no monitored inbox behind this form.
          </p>
          <div className="content-note">
            <strong>Before sending becomes available</strong>
            <p>
              VSF will confirm the official contact channels, privacy notice and
              secure form destination.
            </p>
          </div>
        </aside>
        <EnquiryForm kind="contact" />
      </section>
    </>
  );
}
