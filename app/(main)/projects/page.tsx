import { AnimatedCounter } from "@/components/animations/animated-counter";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/reveal";
import { Button } from "@/components/Button";
import Container from "@/components/Container";
import ContactSection from "@/components/home/ContactSection";
import PageHero from "@/components/PageHero";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectsPagination from "@/components/projects/ProjectsPagination";
import { SectionHeader } from "@/components/SectionHeader";
import { getPublishedProjects } from "@/lib/api/projects";
import { siteUrl } from "@/lib/site-url";
import type { Metadata } from "next";

type ProjectsPageProps = {
  searchParams: Promise<{
    page?: string;
  }>;
};

export async function generateMetadata({
  searchParams,
}: ProjectsPageProps): Promise<Metadata> {
  const params = await searchParams;

  const page = Math.max(
    1,
    Number.parseInt(params.page || "1", 10) || 1,
  );

  const isFirstPage = page === 1;

  const title = isFirstPage
    ? "Waterproofing & Flooring Projects in Bangladesh | Enviroshield"
    : `Waterproofing & Flooring Projects — Page ${page} | Enviroshield`;

  const description = isFirstPage
    ? "Explore Enviroshield projects featuring waterproofing, waterproofing paint, heatproofing, epoxy and PU flooring, injection grouting, expansion joint sealing, sports flooring, polished concrete, 3D epoxy flooring, floor hardener, and ETP coating across Bangladesh."
    : `Explore more Enviroshield projects involving waterproofing, flooring, heatproofing, injection grouting, and protective coatings in Bangladesh. Browse project examples on page ${page}.`;

  const canonical = isFirstPage
    ? `${siteUrl}/projects`
    : `${siteUrl}/projects?page=${page}`;

  return {
    title,
    description,

    keywords: [
      "Enviroshield projects",
      "waterproofing projects Bangladesh",
      "waterproofing paint projects",
      "heatproofing projects",
      "epoxy flooring projects",
      "PU flooring projects",
      "injection grouting projects",
      "expansion joint sealing projects",
      "sports flooring projects",
      "polished concrete projects",
      "3D epoxy flooring projects",
      "floor hardener projects",
      "ETP coating projects",
      "protective coating projects Bangladesh",
      "commercial waterproofing projects",
      "industrial flooring projects",
    ],

    alternates: {
      canonical,
    },

    robots: {
      index: true,
      follow: true,
    },

    openGraph: {
      title,
      description,
      type: "website",
      url: canonical,
      images: [
        {
          url: "/images/page banners/projects-banner.png",
          width: 1200,
          height: 630,
          alt: "Enviroshield completed waterproofing, flooring and protective coating projects",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/page banners/projects-banner.png"],
    },
  };
}

const masonryHeights = [
  "h-[500px]",
  "h-[400px]",
  "h-[450px]",
  "h-[420px]",
  "h-[520px]",
  "h-[400px]",
  "h-[470px]",
  "h-[430px]",
  "h-[500px]",
] as const;

export default async function ProjectsPage({
  searchParams,
}: ProjectsPageProps) {
  const params = await searchParams;

  const page = Math.max(
    1,
    Number.parseInt(params.page || "1", 10) || 1,
  );

  const result = await getPublishedProjects({
    page,
    limit: 12,
  });

  const projects = result.data;
  const total = result.meta.total;

  const stats = [
    { value: total, suffix: "+", label: "Projects completed" },
    { value: 17, suffix: "+", label: "Years of experience" },
    { value: 99, suffix: "%", label: "Customer satisfaction" },
  ];

  return (
    <>
      <PageHero
        eyebrow="OUR PROJECTS"
        title="Projects built to perform."
        text="Discover how Enviroshield applies specialized waterproofing, flooring, insulation, grouting, and protective coating systems to residential, commercial, and industrial projects."
        image="/images/page banners/projects-banner.png"
        imageAlt="Enviroshield completed project"
      />

      {/* STATS */}
      {total > 0 && (
        <section
          aria-label="Projects at a glance"
          className="bg-blue text-white"
        >
          <Container>
            <div className="grid grid-cols-3 max-[700px]:grid-cols-1">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="border-l border-white/20 px-8 py-12 first:border-l-0 max-[700px]:border-l-0 max-[700px]:border-t max-[700px]:px-0 max-[700px]:py-8 max-[700px]:first:border-t-0"
                >
                  <div className="mb-2 text-[clamp(40px,4.4vw,60px)] font-extrabold leading-none tracking-[-0.05em]">
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                    />
                  </div>

                  <p className="text-[14px] text-white/80">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* PROJECTS */}
      <section
        aria-labelledby="projects-page-heading"
        className="py-[112px] max-[900px]:py-20 max-[600px]:py-16"
      >
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              eyebrow="SELECTED WORK"
              title="Solutions brought to life."
              text="Take a look at some of the projects where Enviroshield's waterproofing, flooring, insulation, and protective coating solutions have been put into practice."
              headingId="projects-page-heading"
            />

            {projects.length > 0 && (
              <span className="mb-6 inline-flex shrink-0 items-center rounded-full border border-line bg-mist/80 px-4 py-1.5 text-xs font-semibold text-ink/80">
                Showing{" "}
                <strong className="mx-1 font-bold text-navy">
                  {projects.length}
                </strong>{" "}
                {projects.length === 1 ? "project" : "projects"} out of{" "}
                <strong className="mx-1 font-bold text-navy">
                  {total}
                </strong>{" "}
                {total === 1 ? "project" : "projects"}
              </span>
            )}
          </div>

          {projects.length > 0 ? (
            <>
              <StaggerContainer
                key={`projects-grid-page-${page}`}
                className="mt-12 columns-[320px] gap-[18px]"
              >
                {projects.map((project, index) => {
                  const height =
                    masonryHeights[index % masonryHeights.length];

                  return (
                    <StaggerItem
                      key={project._id}
                      className={`mb-[18px] break-inside-avoid ${height} max-[600px]:h-[400px]`}
                    >
                      <ProjectCard project={project} index={index} />
                    </StaggerItem>
                  );
                })}
              </StaggerContainer>

              {/* PAGINATION */}
              <ProjectsPagination
                currentPage={result.meta.page}
                totalPages={result.meta.totalPages}
              />
            </>
          ) : (
            <div className="mt-12 rounded-[18px] border border-line bg-mist px-6 py-16 text-center max-[600px]:px-5 max-[600px]:py-12">
              <h3 className="text-[28px] font-extrabold tracking-[-0.03em] text-navy max-[600px]:text-[24px]">
                No projects available
              </h3>

              <p className="mx-auto mt-3 max-w-[560px] text-[14px] leading-[1.7] text-ink">
                We&apos;re currently updating our project portfolio.
                Please check back soon or contact our team if you need
                assistance.
              </p>

              <div className="mt-7">
                <Button href="/contact" color="orange">Talk to our team</Button>
              </div>
            </div>
          )}
        </Container>
      </section>

      <ContactSection />
    </>
  );
}
