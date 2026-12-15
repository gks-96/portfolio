import Image from "next/image";
import { Figtree } from "next/font/google";
import ClearDarkClass from "@/components/looks/clear-dark-class";
import LookContactForm from "@/components/looks/contact-form";
import { experiencesData, projectsData, skillsData } from "@/lib/data";
import { profile } from "@/lib/profile";

const sans = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const links = [
  { label: "Contact", href: "#contact" },
  { label: "Resume", href: profile.resume },
  ...profile.links,
];

export const metadata = {
  title: "Gurkirat Singh Guliani",
  description:
    "Software engineer at Amazon. Full-stack developer with 5 years of experience, working on Gen AI and Apache Flink.",
};

export default function PreviewPage() {
  return (
    <div className={`${sans.className} min-h-screen bg-white text-[#1c1917]`}>
      <ClearDarkClass />
      <main className="mx-auto max-w-[44rem] px-6 pb-24 pt-16 sm:pt-24">
        <header className="flex flex-col gap-8 sm:flex-row sm:items-center sm:gap-12">
          <div className="relative aspect-[4/5] w-36 shrink-0 overflow-hidden sm:w-44">
            <Image
              src={profile.portrait}
              alt="Gurkirat Singh Guliani"
              fill
              priority
              sizes="176px"
              className="object-cover object-[center_18%]"
            />
          </div>
          <div>
            <h1 className="text-[2rem] font-medium leading-[1.15] tracking-[-0.02em] sm:text-4xl">
              Gurkirat Singh Guliani
            </h1>
            <p className="mt-2 text-[#6d3a72]">Software engineer at Amazon</p>
            <p className="mt-4 max-w-md leading-7 text-[#4a453f]">
              Full-stack developer with {profile.years} of experience. I work on
              Gen AI initiatives and real-time data pipelines with Apache Flink.
            </p>
            <p className="mt-5 text-sm leading-7">
              {links.map((link, index) => (
                <span key={link.href}>
                  {index > 0 && <span className="text-[#c4beb6]"> · </span>}
                  <a
                    href={link.href}
                    className="underline decoration-[#e4d5e6] underline-offset-4 hover:decoration-[#6d3a72]"
                    {...(link.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {link.label}
                  </a>
                </span>
              ))}
            </p>
          </div>
        </header>

        <section id="experience" className="mt-20">
          <h2 className="text-sm font-medium text-[#6d3a72]">Experience</h2>
          <ol className="mt-4">
            {experiencesData.map((item) => (
              <li key={item.title} className="border-t border-[#ece7e2] py-6">
                <div className="sm:grid sm:grid-cols-[9.5rem_1fr] sm:gap-6">
                  <p className="text-sm text-[#8a837b]">{item.date}</p>
                  <div>
                    <h3 className="font-medium">{item.title}</h3>
                    <p className="mt-0.5 text-sm text-[#8a837b]">{item.location}</p>
                    <p className="mt-2 text-sm leading-6 text-[#4a453f]">{item.description}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="projects" className="mt-16">
          <h2 className="text-sm font-medium text-[#6d3a72]">Selected work</h2>
          <ol className="mt-4">
            {projectsData.map((project) => (
              <li
                key={project.title}
                className="grid grid-cols-[4.5rem_1fr] items-center gap-4 border-t border-[#ece7e2] py-5 sm:grid-cols-[6.5rem_1fr] sm:gap-6"
              >
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative aspect-[4/3] overflow-hidden bg-[#f3f0ec]"
                >
                  <Image
                    src={project.imageUrl}
                    alt=""
                    fill
                    sizes="104px"
                    className="object-cover object-top"
                  />
                </a>
                <div>
                  <h3 className="font-medium">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[#e4d5e6] underline-offset-4 hover:decoration-[#6d3a72]"
                    >
                      {project.title}
                    </a>
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-[#4a453f]">{project.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="about" className="mt-16 max-w-prose">
          <h2 className="text-sm font-medium text-[#6d3a72]">About</h2>
          <div className="mt-4 space-y-4 leading-7 text-[#3f3a36]">
            <p>
              I&apos;m a software engineer at Amazon, building systems at scale around
              Gen AI and Apache Flink. I have a master&apos;s in computer science from
              the University of Washington, where I was named a{" "}
              <a
                href="https://www.washington.edu/husky100/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#e4d5e6] underline-offset-4 hover:decoration-[#6d3a72]"
              >
                Husky 100
              </a>
              .
            </p>
            <p>
              Before that I was a research assistant, working with linguists on
              open-source software to help preserve endangered languages. My core
              stack is Java, Spring Boot, and Apache Kafka. Outside of work I&apos;m
              on a cricket field, a football pitch, or out for a run.
            </p>
          </div>
        </section>

        <section id="skills" className="mt-16">
          <h2 className="text-sm font-medium text-[#6d3a72]">Skills</h2>
          <p className="mt-4 leading-7 text-[#3f3a36]">{skillsData.join("  ·  ")}</p>
        </section>

        <section id="contact" className="mt-16">
          <h2 className="text-sm font-medium text-[#6d3a72]">Contact</h2>
          <a
            href={`mailto:${profile.email}`}
            className="mt-4 block whitespace-nowrap text-[15px] underline decoration-[#e4d5e6] underline-offset-4 sm:text-base"
          >
            {profile.email}
          </a>
          <div className="mt-6 max-w-md">
            <LookContactForm
              labelClassName="block text-sm text-[#6f6860]"
              inputClassName="mt-1.5 w-full rounded-md border border-[#e3ddd6] bg-white px-3 py-2.5 text-base text-[#1c1917] outline-none transition placeholder:text-[#b3aba3] focus:border-[#6d3a72]"
              buttonClassName="rounded-md bg-[#1c1917] px-4 py-2.5 text-sm text-white disabled:opacity-60"
            />
          </div>
        </section>
      </main>
    </div>
  );
}
