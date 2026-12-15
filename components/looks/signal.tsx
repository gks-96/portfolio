import Image from "next/image";
import { Space_Grotesk } from "next/font/google";
import AboutCopy from "@/components/looks/about-copy";
import LookContactForm from "@/components/looks/contact-form";
import LookFrame from "@/components/looks/look-frame";
import { experiencesData, links, projectsData, skillsData } from "@/lib/data";
import { profile } from "@/lib/profile";

const sans = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-look-sans",
});

export default function Signal() {
  return (
    <LookFrame
      slug="signal"
      className={`${sans.variable} bg-white font-look-sans text-[#0a0a0a] selection:bg-[#d63c30] selection:text-white`}
    >
      <header className="sticky top-0 z-30 border-b-2 border-black bg-white">
        <div className="flex flex-col gap-3 px-5 py-3 md:flex-row md:items-center md:justify-between md:px-10 md:py-4">
          <a href="#home" className="text-sm font-semibold tracking-tight">
            GURKIRAT
          </a>
          <nav className="flex min-w-0 flex-wrap gap-x-4 gap-y-1 text-[12px] uppercase tracking-[0.14em]">
            {links.map((link) => (
              <a key={link.hash} href={link.hash} className="hover:text-[#d63c30]">
                {link.name}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="px-5 md:px-10">
        <section id="home" className="scroll-mt-20 grid gap-10 border-b-2 border-black py-12 lg:grid-cols-[1.5fr_0.7fr] lg:items-end lg:py-16">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#d63c30]">
              01 — {profile.location}
            </p>
            <h1 className="mt-3 max-w-full text-[clamp(3.25rem,13vw,7.5rem)] font-semibold leading-[0.82] tracking-[-0.05em]">
              GURKIRAT
              <span className="block">GULIANI</span>
            </h1>
          </div>
          <div className="border-t-2 border-black pt-5 lg:border-l-2 lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="text-lg leading-7">
              {profile.role} with {profile.years} of experience. Software engineer
              at Amazon, working on Gen AI and Apache Flink.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#contact" className="bg-black px-4 py-2 text-sm text-white">
                Contact
              </a>
              <a href={profile.resume} className="border-2 border-black px-4 py-2 text-sm">
                Resume
              </a>
            </div>
            <ul className="mt-6 space-y-1 text-sm">
              {profile.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-black/30 underline-offset-4 hover:decoration-[#d63c30]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about" className="scroll-mt-20 grid gap-8 border-b-2 border-black py-14 lg:grid-cols-[10rem_1fr]">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#d63c30]">02 — About</p>
          <div className="grid gap-10 lg:grid-cols-[16rem_1fr] lg:items-start">
            <div className="relative aspect-[4/5] max-w-[16rem] overflow-hidden bg-neutral-100">
              <Image
                src={profile.portrait}
                alt="Gurkirat Singh Guliani"
                fill
                sizes="256px"
                className="object-cover object-[center_18%]"
              />
            </div>
            <AboutCopy
              className="space-y-5 text-[17px] leading-8"
              emphasisClassName="font-semibold"
              linkClassName="underline decoration-[#d63c30] underline-offset-4"
            />
          </div>
        </section>

        <section id="projects" className="scroll-mt-20 border-b-2 border-black py-14">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#d63c30]">03 — Projects</p>
          <div className="mt-6 border-t-2 border-black">
            {projectsData.map((project, index) => (
              <article
                key={project.title}
                className="grid items-center gap-6 border-b border-black py-8 last:border-b-0 md:grid-cols-[4.5rem_1fr_14rem]"
              >
                <p className="text-sm font-medium text-[#d63c30]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div>
                  <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">
                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="hover:text-[#d63c30]">
                      {project.title}
                    </a>
                  </h2>
                  <p className="mt-2 max-w-xl text-sm leading-6">{project.description}</p>
                  <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-neutral-500">
                    {project.tags.join("  ·  ")}
                  </p>
                </div>
                <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100">
                  <Image
                    src={project.imageUrl}
                    alt={project.title}
                    fill
                    sizes="224px"
                    className="object-cover"
                  />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="scroll-mt-20 border-b-2 border-black py-14">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#d63c30]">04 — Skills</p>
          <ul className="mt-6 grid grid-cols-2 border-l border-t border-black sm:grid-cols-3 lg:grid-cols-4">
            {skillsData.map((skill) => (
              <li key={skill} className="border-b border-r border-black px-4 py-4 text-sm font-medium">
                {skill}
              </li>
            ))}
          </ul>
        </section>

        <section id="experience" className="scroll-mt-20 border-b-2 border-black py-14">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#d63c30]">05 — Experience</p>
          <ol className="mt-6 border-t-2 border-black">
            {experiencesData.map((item) => (
              <li
                key={item.title}
                className="grid gap-2 border-b border-black py-6 md:grid-cols-12 md:gap-6"
              >
                <p className="text-sm md:col-span-3">{item.date}</p>
                <div className="md:col-span-4">
                  <h2 className="font-medium">{item.title}</h2>
                  <p className="text-sm text-neutral-600">{item.location}</p>
                </div>
                <p className="text-sm leading-6 md:col-span-5">{item.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="contact" className="scroll-mt-20 grid gap-10 py-14 lg:grid-cols-[1fr_24rem]">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#d63c30]">06 — Contact</p>
            <h2 className="mt-3 text-5xl font-semibold tracking-[-0.04em] sm:text-7xl">Write.</h2>
            <a href={`mailto:${profile.email}`} className="mt-6 block whitespace-nowrap text-lg underline underline-offset-4">
              {profile.email}
            </a>
          </div>
          <LookContactForm
            labelClassName="block text-[11px] font-medium uppercase tracking-[0.16em]"
            inputClassName="mt-2 w-full border-2 border-black bg-white px-4 py-3 text-base outline-none placeholder:text-neutral-400 focus:bg-neutral-50"
            buttonClassName="w-full bg-[#d63c30] px-5 py-3 text-sm font-medium text-white disabled:opacity-60 sm:w-fit"
          />
          <p className="text-sm text-neutral-500 lg:col-span-2">© {profile.name}</p>
        </section>
      </main>
    </LookFrame>
  );
}
