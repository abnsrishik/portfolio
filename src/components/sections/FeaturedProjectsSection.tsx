"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, ArrowRight } from "lucide-react";
import { GithubIcon } from "@/components/icons/BrandIcons";
import Link from "next/link";
import projectsData from "@/data/projects.json";

export default function FeaturedProjectsSection() {
  const featuredProjects = projectsData.filter(p => p.featured).slice(0, 4);

  return (
    <section id="projects" className="py-24 bg-background relative z-10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-mono tracking-tight mb-4">
              Featured <span className="text-primary">Work</span>
            </h2>
            <p className="text-muted-foreground max-w-xl">
              A selection of projects that showcase my focus on engineering quality, AI integration, and scalable architecture.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Button asChild variant="ghost" className="interactive hover:bg-primary/10">
              <Link href="/projects">
                View All Projects <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="group h-full flex flex-col bg-muted/5 border-border/50 hover:border-primary/50 transition-all duration-300 overflow-hidden relative">
                <div className="h-48 w-full bg-gradient-to-br from-primary/10 via-background to-primary/5 relative overflow-hidden">
                   <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent group-hover:scale-150 transition-transform duration-700 ease-out" />
                   <div className="absolute bottom-4 left-4 font-mono text-xs text-primary/50 uppercase tracking-widest z-10">
                     {project.category}
                   </div>
                </div>

                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">
                      {project.title}
                    </CardTitle>
                    <div className="flex gap-2">
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors interactive p-1">
                        <GithubIcon className="h-5 w-5" />
                        <span className="sr-only">GitHub</span>
                      </a>
                      {project.liveDemoUrl && (
                        <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors interactive p-1">
                          <ExternalLink className="h-5 w-5" />
                          <span className="sr-only">Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground text-sm line-clamp-3 mb-6">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.slice(0, 4).map(tech => (
                      <Badge key={tech} variant="outline" className="bg-background/50 text-xs">
                        {tech}
                      </Badge>
                    ))}
                    {project.techStack.length > 4 && (
                      <Badge variant="outline" className="bg-background/50 text-xs">
                        +{project.techStack.length - 4}
                      </Badge>
                    )}
                  </div>
                </CardContent>

                <CardFooter className="pt-0">
                  <Button asChild variant="link" className="px-0 text-primary interactive">
                    <Link href={`/projects/${project.id}`}>
                      Read Case Study <ArrowRight className="ml-1 h-3 w-3" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}