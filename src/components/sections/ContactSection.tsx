"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, ArrowRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/BrandIcons";
import { useState } from "react";
import profileData from "@/data/profile.json";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const contactEmail =
    (profileData as { email?: string; socials?: { email?: string } }).email ??
    profileData.socials?.email ??
    "rishikcr72401@gmail.com";

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name}\n${form.email}`);
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-24 bg-muted/10 relative z-10 border-t border-border/50">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold font-mono tracking-tight mb-6">
              Let&#39;s build <br />
              <span className="text-primary">something great.</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-md">
              I&#39;m currently open for new opportunities. Whether you have a question or just want to say hi, I&#39;ll try my best to get back to you!
            </p>

            <div className="flex flex-col gap-4">
              <a href={`mailto:${contactEmail}`} className="flex items-center gap-4 group interactive w-fit">
                <div className="w-12 h-12 rounded-full border border-border/50 flex items-center justify-center group-hover:border-primary/50 group-hover:bg-primary/5 transition-all">
                  <Mail className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-mono uppercase tracking-wider">Email</p>
                  <p className="text-foreground font-medium group-hover:text-primary transition-colors">{contactEmail}</p>
                </div>
              </a>

              <a
                href={profileData.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group interactive w-fit"
              >
                <div className="w-12 h-12 rounded-full border border-border/50 flex items-center justify-center group-hover:border-primary/50 group-hover:bg-primary/5 transition-all">
                  <GithubIcon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-mono uppercase tracking-wider">GitHub</p>
                  <p className="text-foreground font-medium group-hover:text-primary transition-colors">@abnsrishik</p>
                </div>
              </a>

              <a
                href={profileData.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group interactive w-fit"
              >
                <div className="w-12 h-12 rounded-full border border-border/50 flex items-center justify-center group-hover:border-primary/50 group-hover:bg-primary/5 transition-all">
                  <LinkedinIcon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-mono uppercase tracking-wider">LinkedIn</p>
                  <p className="text-foreground font-medium group-hover:text-primary transition-colors">/in/abnsrishik</p>
                </div>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-background border border-border/50 rounded-2xl p-8"
          >
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-foreground">Name</label>
                <Input
                  id="name"
                  name="name"
                  placeholder="John Doe"
                  className="bg-muted/30 interactive"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-foreground">Email</label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                  className="bg-muted/30 interactive"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-foreground">Message</label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="How can I help you?"
                  className="min-h-[120px] bg-muted/30 interactive"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                />
              </div>
              <Button type="submit" className="w-full interactive group">
                Send Message
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}