import Image from "next/image";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import AboutCopy from "@/components/looks/about-copy";
import LookContactForm from "@/components/looks/contact-form";
import LookFrame from "@/components/looks/look-frame";
import { experiencesData, links, projectsData, skillsData } from "@/lib/data";
import { profile } from "@/lib/profile";

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-look-sans",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-look-mono",
});

function Index({ children }: { children: string }) {
  return (
    <p className="font-look-mono text-[11px] uppercase tracking-[0.22em] text-[#c6a15b]">
      {children}
    </p>
  );
}

export default function Ink() {
  return (
    <LookFrame
      slug="ink"
      className={`${sans.variable} ${mono.variable} bg-[#0c0c0b] font-look-sans text-[#ece7df] selection:bg-[#c6a15b] selection:text-[#0c0c0b]`}
    >
      <div className="lg:grid lg:grid-cols-[16.5rem_1fr]">
        <aside className="border-b border-white/10 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:border-b-0 lg:border-r lg:border-white/10">
          <div className="flex items-center justify-between px-5 py-5 lg:block lg:px-8 lg:pt-10">
            <a href="#home">
              <span className="block text-lg">Gurkirat</span>
              <span className="mt-1 block font-look-mono text-[11px] uppercase tracking-[0.18em] text-[#9a9488]">
                {profile.location}
              </span>
            </a>
            <a
              href="#contact"
              className="border border-[#c6a15b] px-3 py-1.5 font-look-mono text-[11px] uppercase tracking-[0.16em] text-[#c6a15b] lg:hidden"
            >
              Contact
            </a>
          </div>
          <nav className="flex min-w-0 flex-wrap gap-x-4 gap-y-2 px-5 pb-4 text-sm text-[#b7b1a6] lg:mt-12 lg:flex-col lg:flex-nowrap lg:gap-3 lg:px-8 lg:pb-0">
            {links.map((link) => (
              <a key={link.hash} href={link.hash} className="shrink-0 hover:text-[#ece7df]">
                {link.name}
              </a>
            ))}
          </nav>
          <div className="mt-auto hidden px-8 pb-10 lg:block">
            <a
              href={profile.resume}
              className="font-look-mono text-[11px] uppercase tracking-[0.16em] text-[#c6a15b]"
            >
              Resume
            </a>
            <ul className="mt-4 space-y-2 text-sm text-[#9a9488]">
              {profile.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="hover:text-[#ece7df]">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <main className="px-5 py-14 sm:px-10 lg:px-16 lg:py-20">
          <div className="max-w-3xl">
            <section id="home" className="scroll-mt-24">
              <div className="grid items-start gap-8 sm:grid-cols-[1fr_12.5rem]">
                <div>
                  <Index>01 — Intro</Index>
                  <h1 className="mt-6 max-w-full text-4xl font-normal leading-[1.05] tracking-[-0.03em] sm:text-6xl">
                    Gurkirat Singh
                    <span className="block">Guliani</span>
                  </h1>
                  <p className="mt-6 max-w-xl text-lg leading-8 text-[#b7b1a6]">
                    {profile.role} with {profile.years} of experience. Software
                    engineer at Amazon, building Gen AI systems and real-time
                    pipelines with Apache Flink.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a href="#contact" className="bg-[#c6a15b] px-5 py-2.5 text-sm text-[#1a140c]">
                      Contact
                    </a>
                    <a
                      href={profile.resume}
                      className="border border-white/20 px-5 py-2.5 text-sm text-[#ece7df] hover:border-[#c6a15b]"
                    >
                      Resume
                    </a>
                  </div>
                </div>
                <div className="relative order-first aspect-[4/5] w-36 overflow-hidden border border-white/15 sm:order-none sm:w-full">
                  <Image
                    src={profile.portrait}
                    alt="Gurkirat Singh Guliani"
                    fill
                    priority
                    sizes="200px"
                    className="object-cover object-[center_18%]"
                  />
                </div>
              </div>
            </section>

            <section id="about" className="scroll-mt-24 mt-24 border-t border-white/10 pt-12">
              <Index>02 — About</Index>
              <AboutCopy
                className="mt-6 space-y-5 text-[17px] leading-8 text-[#d4cfc4]"
                emphasisClassName="text-[#ece7df]"
                linkClassName="text-[#c6a15b] underline underline-offset-4"
              />
            </section>

            <section id="projects" className="scroll-mt-24 mt-24 border-t border-white/10 pt-12">
              <Index>03 — Projects</Index>
              <div className="mt-8 space-y-14">
                {projectsData.map((project, index) => (
                  <article key={project.title}>
                    <p className="font-look-mono text-xs text-[#9a9488]">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h2 className="mt-2 text-3xl tracking-[-0.02em]">
                      <a href={project.url} target="_blank" rel="noopener noreferrer" className="hover:text-[#c6a15b]">
                        {project.title}
                      </a>
                    </h2>
                    <p className="mt-3 max-w-xl leading-7 text-[#b7b1a6]">{project.description}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="border border-white/15 px-2 py-1 font-look-mono text-[11px] text-[#c6a15b]"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                    <div className="relative mt-6 aspect-[16/10] overflow-hidden border border-white/10">
                      <Image
                        src={project.imageUrl}
                        alt={project.title}
                        fill
                        sizes="(min-width: 1024px) 48vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section id="skills" className="scroll-mt-24 mt-24 border-t border-white/10 pt-12">
              <Index>04 — Skills</Index>
              <ul className="mt-6 grid grid-cols-2 border-l border-t border-white/10 sm:grid-cols-3">
                {skillsData.map((skill) => (
                  <li
                    key={skill}
                    className="border-b border-r border-white/10 px-4 py-4 text-sm text-[#d4cfc4]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </section>

            <section id="experience" className="scroll-mt-24 mt-24 border-t border-white/10 pt-12">
              <Index>05 — Experience</Index>
              <ol className="mt-6">
                {experiencesData.map((item) => (
                  <li key={item.title} className="border-t border-white/10 py-6">
                    <p className="font-look-mono text-xs text-[#c6a15b]">{item.date}</p>
                    <h2 className="mt-2 text-xl">{item.title}</h2>
                    <p className="mt-1 text-sm text-[#9a9488]">{item.location}</p>
                    <p className="mt-3 max-w-xl leading-7 text-[#b7b1a6]">{item.description}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section id="contact" className="scroll-mt-24 mt-24 border-t border-white/10 pt-12">
              <Index>06 — Contact</Index>
              <a
                href={`mailto:${profile.email}`}
                className="mt-5 block whitespace-nowrap text-xl text-[#ece7df] sm:text-2xl"
              >
                {profile.email}
              </a>
              <p className="mt-3 text-[#9a9488]">Or leave a message. It comes straight to me.</p>
              <div className="max-w-lg">
                <LookContactForm
                  labelClassName="block font-look-mono text-[11px] uppercase tracking-[0.16em] text-[#9a9488]"
                  inputClassName="mt-2 w-full border border-white/15 bg-white/[0.03] px-4 py-3 text-[#ece7df] outline-none transition placeholder:text-white/30 focus:border-[#c6a15b]"
                  buttonClassName="w-full bg-[#c6a15b] px-5 py-3 text-sm text-[#1a140c] disabled:opacity-60 sm:w-fit"
                />
              </div>
              <ul className="mt-10 flex flex-wrap gap-x-4 gap-y-2 text-sm text-[#9a9488] lg:hidden">
                {profile.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className="hover:text-[#ece7df]">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-16 text-sm text-[#6f6a62]">© {profile.name}</p>
            </section>
          </div>
        </main>
      </div>
    </LookFrame>
  );
}
