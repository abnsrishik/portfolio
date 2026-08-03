"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import profileData from "@/data/profile.json";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-background relative z-10">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-8 font-mono tracking-tight">
              About <span className="text-primary">Me</span>
            </h2>
            <div className="space-y-6 text-muted-foreground leading-relaxed text-lg">
              <p>{profileData.aboutMe}</p>
              <p>{profileData.professionalSummary}</p>
              <p>{profileData.personalStory}</p>
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden border border-border/50 relative bg-muted/30 backdrop-blur-sm">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-background to-background" />
              <div className="absolute inset-0 flex items-center justify-center">
                 <Image
                   src={profileData.avatarUrl}
                   alt={profileData.name}
                   width={400}
                   height={400}
                   className="w-full h-full object-cover mix-blend-luminosity opacity-80 hover:mix-blend-normal hover:opacity-100 transition-all duration-500"
                 />
              </div>
            </div>
            
            <div className="absolute -z-10 -bottom-4 -right-4 w-full h-full border border-primary/20 rounded-2xl" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}