import Image from "next/image";
import { Fraunces, Outfit } from "next/font/google";
import AboutCopy from "@/components/looks/about-copy";
import LookContactForm from "@/components/looks/contact-form";
import LookFrame from "@/components/looks/look-frame";
import { experiencesData, links, projectsData, skillsData } from "@/lib/data";
import { profile } from "@/lib/profile";

const serif = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-look-serif",
});

const sans = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-look-sans",
});

const label =
  "text-[11px] font-medium uppercase tracking-[0.22em] text-[#6e2f2a]";

export default function Editorial({ preview = true }: { preview?: boolean } = {}) {
  return (
    <LookFrame
      slug="editorial"
      preview={preview}
      className={`${serif.variable} ${sans.variable} bg-[#f3efe6] font-look-sans text-[#1a1814] selection:bg-[#6e2f2a] selection:text-[#f3efe6]`}
    >
      <div className="mx-auto max-w-[68rem] px-5 sm:px-8">
        <header className="flex flex-col gap-5 border-b border-[#e3d8c8] py-6 sm:flex-row sm:items-end sm:justify-between">
          <a href="#home" className="font-look-serif text-2xl italic">
            Gurkirat
          </a>
          <nav className="flex w-full min-w-0 flex-wrap gap-x-5 gap-y-2 text-sm text-[#5c564c] sm:w-auto">
            {links.map((link) => (
              <a key={link.hash} href={link.hash} className="hover:text-[#1a1814]">
                {link.name}
              </a>
            ))}
          </nav>
        </header>

        <section id="home" className="grid items-end gap-12 py-16 sm:py-24 lg:grid-cols-[1.35fr_0.75fr] scroll-mt-8">
          <div>
            <p className={label}>Software engineer · {profile.location}</p>
            <h1 className="mt-5 font-look-serif text-5xl font-medium leading-[0.95] tracking-[-0.03em] sm:text-7xl">
              Gurkirat
              <span className="mt-1 block italic font-normal">Singh Guliani</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-[#3c3832]">
              {profile.role} with {profile.years} of experience. Currently at
              Amazon, working on Gen AI initiatives and real-time data pipelines
              with Apache Flink.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="bg-[#6e2f2a] px-5 py-2.5 text-sm text-[#f7f1e8] transition hover:bg-[#582622]"
              >
                Contact
              </a>
              <a
                href={profile.resume}
                className="border border-[#1a1814] px-5 py-2.5 text-sm transition hover:bg-[#1a1814] hover:text-[#f3efe6]"
              >
                Resume
              </a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-4 gap-y-2 text-sm text-[#5c564c]">
              {profile.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-[#d5c9b6] underline-offset-4 hover:text-[#1a1814]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden lg:max-w-none">
            <Image
              src={profile.portrait}
              alt="Gurkirat Singh Guliani"
              fill
              priority
              sizes="(min-width: 1024px) 30vw, 80vw"
              className="object-cover object-[center_18%]"
            />
          </div>
        </section>

        <section id="about" className="scroll-mt-8 border-t border-[#e3d8c8] py-16 sm:py-24">
          <div className="grid gap-8 lg:grid-cols-[12rem_1fr]">
            <p className={label}>About</p>
            <AboutCopy
              className="max-w-2xl space-y-6 font-look-serif text-xl leading-9 text-[#2a261f]"
              emphasisClassName="font-medium"
              linkClassName="underline decoration-[#6e2f2a] underline-offset-4"
            />
          </div>
        </section>

        <section id="projects" className="scroll-mt-8 border-t border-[#e3d8c8] py-16 sm:py-20">
          <p className={label}>Projects</p>
          <div className="mt-8">
            {projectsData.map((project, index) => (
              <article
                key={project.title}
                className="grid items-center gap-8 border-t border-[#e3d8c8] py-12 md:grid-cols-2"
              >
                <div className={index % 2 === 1 ? "md:order-2" : ""}>
                  <h2 className="font-look-serif text-4xl leading-tight">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[#e3d8c8] underline-offset-[6px] hover:text-[#6e2f2a] hover:decoration-[#6e2f2a]"
                    >
                      {project.title}
                    </a>
                  </h2>
                  <p className="mt-4 max-w-md leading-7 text-[#3c3832]">{project.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.16em] text-[#6b645b]">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-block text-[11px] font-medium uppercase tracking-[0.16em] text-[#6e2f2a] underline underline-offset-4"
                  >
                    View project
                  </a>
                </div>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`relative block aspect-[16/10] overflow-hidden bg-[#e7e0d4] ${
                    index % 2 === 1 ? "md:order-1" : ""
                  }`}
                >
                  <Image
                    src={project.imageUrl}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 40vw, 100vw"
                    className="object-cover"
                  />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="scroll-mt-8 border-t border-[#e3d8c8] py-16 sm:py-20">
          <div className="grid gap-8 lg:grid-cols-[12rem_1fr]">
            <p className={label}>Skills</p>
            <p className="max-w-3xl font-look-serif text-2xl leading-10 sm:text-3xl sm:leading-[2.8rem]">
              {skillsData.join("  ·  ")}
            </p>
          </div>
        </section>

        <section id="experience" className="scroll-mt-8 border-t border-[#e3d8c8] py-16 sm:py-20">
          <p className={label}>Experience</p>
          <ol className="mt-8">
            {experiencesData.map((item) => (
              <li
                key={item.title}
                className="grid gap-2 border-t border-[#e3d8c8] py-7 md:grid-cols-[11rem_1fr] md:gap-10"
              >
                <p className="text-sm text-[#6b645b]">{item.date}</p>
                <div>
                  <h2 className="font-look-serif text-2xl">{item.title}</h2>
                  <p className="mt-1 text-sm text-[#6b645b]">{item.location}</p>
                  <p className="mt-3 max-w-2xl leading-7 text-[#3c3832]">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="contact" className="scroll-mt-8 border-t border-[#e3d8c8] py-16 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-[1fr_22rem] lg:items-start">
            <div className="min-w-0" style={{ containerType: "inline-size" }}>
              <p className={label}>Contact</p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-4 block whitespace-nowrap font-look-serif leading-none tracking-[-0.03em]"
                style={{ fontSize: "clamp(1.05rem, 5.2cqi, 2.7rem)" }}
              >
                {profile.email}
              </a>
              <p className="mt-4 max-w-md text-[#5c564c]">
                Write directly, or send a note through the form.
              </p>
            </div>
            <LookContactForm
              labelClassName="block text-[11px] uppercase tracking-[0.18em] text-[#6b645b]"
              inputClassName="mt-2 w-full border border-[#d9d0c3] bg-white/70 px-4 py-3 text-base text-[#1a1814] outline-none transition placeholder:text-[#9a9186] focus:border-[#6e2f2a]"
              buttonClassName="w-full bg-[#1a1814] px-5 py-3 text-sm text-[#f3efe6] transition hover:bg-[#6e2f2a] disabled:opacity-60 sm:w-fit"
            />
          </div>
          <p className="mt-20 text-sm text-[#8a8175]">© {profile.name}</p>
        </section>
      </div>
    </LookFrame>
  );
}
