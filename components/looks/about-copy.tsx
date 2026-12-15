type AboutCopyProps = {
  className?: string;
  emphasisClassName?: string;
  linkClassName?: string;
};

export default function AboutCopy({
  className = "",
  emphasisClassName = "font-medium",
  linkClassName = "underline",
}: AboutCopyProps) {
  return (
    <div className={className}>
      <p>
        I&apos;m a <span className={emphasisClassName}>Software Engineer at Amazon</span>{" "}
        building systems at scale — currently focused on{" "}
        <span className={emphasisClassName}>Gen AI initiatives</span> and real-time
        data pipelines using <span className={emphasisClassName}>Apache Flink</span>.
        I enjoy the challenge of taking ambiguous problems and turning them into
        clean, reliable systems that just work.
      </p>
      <p>
        I hold a Master&apos;s in{" "}
        <span className={emphasisClassName}>Computer Science</span> from the{" "}
        <span className={emphasisClassName}>University of Washington</span>, where I
        also had the privilege of being named a{" "}
        <a
          className={linkClassName}
          href="https://www.washington.edu/husky100/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Husky 100
        </a>{" "}
        — a recognition of students making an impact beyond the classroom.
        Before Amazon, I spent time as a{" "}
        <span className={emphasisClassName}>Research Assistant</span> working
        alongside linguists to help preserve endangered languages through
        open-source software.
      </p>
      <p>
        My <span className="italic">core stack</span> is{" "}
        <span className={emphasisClassName}>Java, Spring Boot, and Apache Kafka</span>,
        and I&apos;ve picked up <span className={emphasisClassName}>React</span> and{" "}
        <span className={emphasisClassName}>Next.js</span> along the way — enough
        to build things like this portfolio.
      </p>
      <p>
        <span className="italic">Outside of work</span>, you&apos;ll find me on a
        cricket field or a football pitch, or out for a run trying to clear my
        head.
      </p>
    </div>
  );
}
