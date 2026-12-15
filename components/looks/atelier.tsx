import Image from "next/image";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import AboutCopy from "@/components/looks/about-copy";
import LookContactForm from "@/components/looks/contact-form";
import LookFrame from "@/components/looks/look-frame";
import { experiencesData, links, projectsData, skillsData } from "@/lib/data";
import { profile } from "@/lib/profile";

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-look-serif",
});

const sans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-look-sans",
});

export default function Atelier() {
  return (
    <LookFrame
      slug="atelier"
      className={`${serif.variable} ${sans.variable} bg-[#f6f5f2] font-look-sans text-[#1c1c1a] selection:bg-[#2f4f4a] selection:text-[#f6f5f2]`}
    >
      <header className="sticky top-0 z-30 border-b border-[#e6e4de] bg-[#f6f5f2]/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-4">
          <a href="#home" className="font-look-serif text-xl">
            Gurkirat
          </a>
          <nav className="order-3 flex w-full flex-wrap justify-center gap-x-4 gap-y-2 text-sm text-[#5f5e59] sm:order-none sm:w-auto">
            {links.map((link) => (
              <a key={link.hash} href={link.hash} className="hover:text-[#1c1c1a]">
                {link.name}
              </a>
            ))}
          </nav>
          <a href="#contact" className="text-sm text-[#2f4f4a]">
            Contact
          </a>
        </div>
      </header>

      <main>
        <section id="home" className="scroll-mt-28 mx-auto max-w-3xl px-5 pb-20 pt-16 text-center sm:pt-24">
          <div className="relative mx-auto aspect-[4/5] w-36 overflow-hidden rounded-2xl sm:w-44">
            <Image
              src={profile.portrait}
              alt="Gurkirat Singh Guliani"
              fill
              priority
              sizes="176px"
              className="object-cover object-[center_18%]"
            />
          </div>
          <p className="mt-8 text-xs uppercase tracking-[0.22em] text-[#2f4f4a]">
            {profile.role} · {profile.years}
          </p>
          <h1 className="mt-5 font-look-serif text-4xl leading-[1.15] tracking-[-0.02em] sm:text-6xl sm:leading-[1.12]">
            I take ambiguous problems and turn them into clean, reliable systems.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-[#4e4d48]">
            {profile.name}. Software engineer at Amazon in {profile.location},
            focused on Gen AI initiatives and Apache Flink.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#contact"
              className="rounded-full bg-[#1c1c1a] px-5 py-2.5 text-sm text-[#f6f5f2]"
            >
              Contact
            </a>
            <a
              href={profile.resume}
              className="rounded-full border border-[#d7d4cc] px-5 py-2.5 text-sm"
            >
              Resume
            </a>
          </div>
        </section>

        <section id="about" className="scroll-mt-28 mx-auto max-w-2xl px-5 py-8">
          <h2 className="text-center font-look-serif text-3xl">About</h2>
          <AboutCopy
            className="mt-8 space-y-6 text-center text-[17px] leading-8 text-[#3a3935]"
            emphasisClassName="font-medium text-[#1c1c1a]"
            linkClassName="text-[#2f4f4a] underline underline-offset-4"
          />
        </section>

        <section id="projects" className="scroll-mt-28 mx-auto max-w-5xl px-5 py-20">
          <h2 className="text-center font-look-serif text-3xl">Projects</h2>
          <div className="mt-12 space-y-20">
            {projectsData.map((project) => (
              <article key={project.title}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-[#eceae4]">
                  <Image
                    src={project.imageUrl}
                    alt={project.title}
                    fill
                    sizes="(min-width: 1024px) 960px, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="mx-auto mt-6 max-w-2xl">
                  <h3 className="font-look-serif text-3xl">
                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="hover:text-[#2f4f4a]">
                      {project.title}
                    </a>
                  </h3>
                  <p className="mt-3 leading-7 text-[#4e4d48]">{project.description}</p>
                  <p className="mt-4 text-sm text-[#6d6c66]">{project.tags.join("  /  ")}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="scroll-mt-28 mx-auto max-w-3xl px-5 py-8 text-center">
          <h2 className="font-look-serif text-3xl">Skills</h2>
          <p className="mt-8 text-lg leading-9 text-[#3a3935]">{skillsData.join("   ·   ")}</p>
        </section>

        <section id="experience" className="scroll-mt-28 mx-auto max-w-2xl px-5 py-20">
          <h2 className="text-center font-look-serif text-3xl">Experience</h2>
          <ol className="mt-10">
            {experiencesData.map((item) => (
              <li key={item.title} className="border-t border-[#e6e4de] py-7">
                <p className="text-xs uppercase tracking-[0.18em] text-[#2f4f4a]">{item.date}</p>
                <h3 className="mt-2 font-look-serif text-2xl">{item.title}</h3>
                <p className="mt-1 text-sm text-[#6d6c66]">{item.location}</p>
                <p className="mt-3 leading-7 text-[#3a3935]">{item.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="contact" className="scroll-mt-28 mx-auto max-w-xl px-5 pb-20 pt-4 text-center">
          <h2 className="font-look-serif text-4xl">Contact</h2>
          <a
            href={`mailto:${profile.email}`}
            className="mt-4 block whitespace-nowrap text-[#2f4f4a]"
          >
            {profile.email}
          </a>
          <p className="mt-3 text-[#5f5e59]">Or send a note. I read every one.</p>
          <LookContactForm
            labelClassName="block text-left text-xs uppercase tracking-[0.16em] text-[#6d6c66]"
            inputClassName="mt-2 w-full rounded-2xl border border-[#e3e1db] bg-white px-4 py-3 text-base text-[#1c1c1a] outline-none transition placeholder:text-[#a3a29b] focus:border-[#2f4f4a]"
            buttonClassName="w-full rounded-full bg-[#2f4f4a] px-5 py-3 text-sm text-white disabled:opacity-60 sm:w-fit"
          />
          <ul className="mt-10 flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm text-[#5f5e59]">
            {profile.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className="hover:text-[#1c1c1a]">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-12 text-sm text-[#8d8c86]">© {profile.name}</p>
        </section>
      </main>
    </LookFrame>
  );
}
