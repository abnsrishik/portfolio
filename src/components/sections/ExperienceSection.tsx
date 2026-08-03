"use client";

import { motion } from "framer-motion";
import profileData from "@/data/profile.json";
import { Badge } from "@/components/ui/badge";

export default function ExperienceSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0, transition: { type: "spring" as const, stiffness: 100 } }
  };

  return (
    <section id="experience" className="py-24 bg-muted/10 relative z-10 border-y border-border/50">
      <div className="container mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-16 font-mono tracking-tight text-center"
        >
          Experience & <span className="text-primary">Skills</span>
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h3 className="text-xl font-semibold mb-8 text-foreground/80">Professional Journey</h3>
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-primary/30 before:to-transparent">
              {profileData.experience.map((exp, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: index * 0.1 }}
                  className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-primary/50 bg-background text-primary shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow shadow-primary/20 relative z-10">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl border border-border/50 bg-background/50 backdrop-blur-sm hover:border-primary/30 transition-colors">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2 gap-2">
                      <h4 className="font-bold text-lg">{exp.role}</h4>
                      <span className="text-sm text-primary font-mono bg-primary/10 px-2 py-1 rounded-md w-fit">{exp.duration}</span>
                    </div>
                    <p className="text-muted-foreground font-medium mb-3">{exp.company}</p>
                    <p className="text-sm text-muted-foreground/80 leading-relaxed">{exp.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div>
              <h3 className="text-xl font-semibold mb-8 text-foreground/80">Technical Arsenal</h3>
              {Object.entries(profileData.skills).map(([category, skills]) => (
                <div key={category} className="mb-6">
                  <h4 className="text-sm uppercase tracking-wider text-muted-foreground mb-3 font-mono">{category}</h4>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <motion.div key={skill} variants={itemVariants}>
                        <Badge variant="secondary" className="px-3 py-1.5 text-sm font-medium hover:bg-primary/20 hover:text-primary transition-colors cursor-default interactive">
                          {skill}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}