"use client";

const techStack = [
  "OpenAI",
  "Stripe",
  "Plaid",
  "Alpaca",
  "Polygon.io",
  "AWS",
  "Kubernetes",
  "PostgreSQL",
  "Redis",
  "Kafka",
  "Python",
  "TensorFlow",
  "GraphQL",
  "Docker",
  "GCP",
  "Snowflake",
];

export default function TechMarquee() {
  const duplicatedStack = [...techStack, ...techStack];

  return (
    <section className="relative py-16 bg-void overflow-hidden">
      {/* Gradient masks */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-void to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-void to-transparent z-10" />

      {/* Marquee container */}
      <div className="flex">
        {/* First set */}
        <div className="flex animate-marquee">
          {duplicatedStack.map((tech, index) => (
            <div
              key={`first-${index}`}
              className="flex items-center gap-8 px-8 whitespace-nowrap"
            >
              <span className="font-mono text-muted/60 text-sm tracking-wide">
                {tech}
              </span>
              <span className="w-1 h-1 rounded-full bg-white/30" />
            </div>
          ))}
        </div>

        {/* Second set (for seamless loop) */}
        <div className="flex animate-marquee">
          {duplicatedStack.map((tech, index) => (
            <div
              key={`second-${index}`}
              className="flex items-center gap-8 px-8 whitespace-nowrap"
            >
              <span className="font-mono text-muted/60 text-sm tracking-wide">
                {tech}
              </span>
              <span className="w-1 h-1 rounded-full bg-white/30" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
