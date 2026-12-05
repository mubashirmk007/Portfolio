import { profile } from "@/data/content";
import ContactForm from "./ContactForm";

const link = "text-white underline decoration-violet decoration-2 underline-offset-4 hover:text-violet-soft";

export default function Contact() {
  return (
    <section id="contact" className="relative px-6 py-28 md:px-[7vw] md:py-40">
      <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-display text-[clamp(2.2rem,5vw,4.5rem)] font-semibold leading-[1.05]">
            Let&apos;s build
            <br />
            <span className="text-violet-soft">something</span>
          </h2>
          <p className="mt-6 max-w-[40ch] text-white/75">
            Hiring for a full stack or frontend role, or have a project in mind? Send a message and I&apos;ll reply.
          </p>
          <dl className="mt-10 space-y-5 text-sm">
            <div>
              <dt className="eyebrow">Email</dt>
              <dd className="mt-1">
                <a className={link} href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Phone</dt>
              <dd className="mt-1">
                <a className={link} href={profile.phoneHref}>
                  {profile.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow">LinkedIn</dt>
              <dd className="mt-1">
                <a className={`${link} break-all`} href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  {profile.linkedinLabel}
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow">GitHub</dt>
              <dd className="mt-1">
                <a className={link} href={profile.github} target="_blank" rel="noopener noreferrer">
                  {profile.githubLabel}
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Based in</dt>
              <dd className="mt-1 text-white/85">{profile.location}</dd>
            </div>
          </dl>
        </div>

        <div className="relative lg:col-span-7 lg:pl-10">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
