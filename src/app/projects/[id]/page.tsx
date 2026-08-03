import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ExternalLink } from "lucide-react";
import projectsData from "@/data/projects.json";
import ProjectDetailClient from "./ProjectDetailClient";

const GithubIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path>
  </svg>
);

export function generateStaticParams() {
  return projectsData.map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = projectsData.find((p) => String(p.id) === id);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} | A.B.N.S. Rishik`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = projectsData.find((p) => String(p.id) === id);

  if (!project) {
    notFound();
  }

  const projectIndex = projectsData.findIndex((p) => String(p.id) === id);
  const prevProject = projectIndex > 0 ? projectsData[projectIndex - 1] : null;
  const nextProject =
    projectIndex < projectsData.length - 1 ? projectsData[projectIndex + 1] : null;

  return (
    <div className="pt-24 pb-24 bg-background min-h-screen">
      <div className="container mx-auto px-6">
        <Button asChild variant="ghost" className="mb-8 interactive hover:bg-primary/10">
          <Link href="/projects">
            <ArrowLeft className="mr-2 h-4 w-4" /> All Projects
          </Link>
        </Button>

        {/* Header */}
        <div className="max-w-4xl mb-16">
          <div className="flex flex-wrap gap-2 mb-6">
            <Badge variant="secondary">{project.category}</Badge>
            {project.featured && (
              <Badge className="bg-primary/20 text-primary border-primary/30">Featured</Badge>
            )}
            <Badge variant="outline">Complexity: {project.estimatedComplexity}</Badge>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-mono tracking-tight mb-6">
            {project.title}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild className="interactive">
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <GithubIcon className="mr-2 h-4 w-4" /> View on GitHub
              </a>
            </Button>
            {project.liveDemoUrl && (
              <Button asChild variant="outline" className="interactive">
                <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                </a>
              </Button>
            )}
          </div>
        </div>

        {/* Architecture diagram */}
        {project.suggestedArchitectureDiagram && (
          <div className="max-w-4xl mb-16">
            <div className="rounded-2xl bg-muted/5 border border-border/50 p-8">
              <h3 className="text-xs font-mono uppercase tracking-widest text-primary/60 mb-4">
                Architecture
              </h3>
              <p className="font-mono text-sm md:text-base text-muted-foreground leading-relaxed break-words">
                {project.suggestedArchitectureDiagram}
              </p>
            </div>
          </div>
        )}

        {/* Detailed sections */}
        <div className="max-w-4xl space-y-12">
          <ProjectDetailClient project={project} />

          {/* Tech stack */}
          <div>
            <h2 className="text-2xl font-bold font-mono mb-6">Tech Stack</h2>
            <div className="flex flex-wrap gap-3">
              {project.techStack.map((tech) => (
                <Badge key={tech} variant="secondary" className="px-3 py-1.5 text-sm">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          {/* Key features */}
          {project.keyFeatures.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold font-mono mb-6">Key Features</h2>
              <ul className="space-y-3">
                {project.keyFeatures.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <span className="text-primary font-mono text-sm mt-1">{String(i + 1).padStart(2, "0")}</span>
                    <span className="leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Problem / Solution */}
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4 text-primary/80 font-mono">The Problem</h3>
              <p className="text-muted-foreground leading-relaxed">{project.problemStatement}</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4 text-primary/80 font-mono">The Solution</h3>
              <p className="text-muted-foreground leading-relaxed">{project.solution}</p>
            </div>
          </div>

          {/* Challenges & Learnings */}
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4 text-primary/80 font-mono">Challenges</h3>
              <p className="text-muted-foreground leading-relaxed">{project.challenges}</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4 text-primary/80 font-mono">Learnings</h3>
              <p className="text-muted-foreground leading-relaxed">{project.learnings}</p>
            </div>
          </div>

          {/* Future improvements */}
          {project.futureImprovements && (
            <div>
              <h3 className="text-lg font-semibold mb-4 text-primary/80 font-mono">Future Improvements</h3>
              <p className="text-muted-foreground leading-relaxed">{project.futureImprovements}</p>
            </div>
          )}
        </div>

        {/* Prev/next navigation */}
        <div className="max-w-4xl mt-24 pt-8 border-t border-border/50 flex justify-between gap-4">
          {prevProject ? (
            <Button asChild variant="ghost" className="interactive hover:bg-primary/10">
              <Link href={`/projects/${prevProject.id}`}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                <span className="text-left">
                  <span className="block text-xs text-muted-foreground uppercase tracking-wider">Previous</span>
                  <span className="block">{prevProject.title}</span>
                </span>
              </Link>
            </Button>
          ) : (
            <div />
          )}
          {nextProject ? (
            <Button asChild variant="ghost" className="interactive hover:bg-primary/10 text-right">
              <Link href={`/projects/${nextProject.id}`}>
                <span className="text-right">
                  <span className="block text-xs text-muted-foreground uppercase tracking-wider">Next</span>
                  <span className="block">{nextProject.title}</span>
                </span>
                <ArrowLeft className="ml-2 h-4 w-4 rotate-180" />
              </Link>
            </Button>
          ) : (
            <div />
          )}
        </div>
      </div>
    </div>
  );
}
