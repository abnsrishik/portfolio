"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

// Only include certs whose images are present in public/certs/.
// Add entries back here once you upload the missing images:
//   NPTL - Python for datascience certificate_page-0001.jpg
//   A.B.N.S_RISHIK_Hackathon_certificate_page-0001.jpg
//   A.B.N.S_RISHIK_certificate_page-0001.jpg
const certificates = [
  {
    name: "ShadowFox – Exceptional Performance",
    src: "/certs/ShadowFox Internship Certificate_page-0001.jpg",
  },
  {
    name: "IBM Design Thinking",
    src: "/certs/IBMDesign20260202-32-czh1xi_page-0001.jpg",
  },
  {
    name: "Certificate",
    src: "/certs/image.png",
  },
];

export default function CertificationsSection() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });

  // Reduced end value to match fewer items (3 vs original 5)
  const x = useTransform(scrollYProgress, [0, 1], ["10%", "-20%"]);

  return (
    <section ref={targetRef} className="py-24 bg-background relative z-10 overflow-hidden">
      <div className="container mx-auto px-6 mb-12">
        <h2 className="text-3xl md:text-4xl font-bold font-mono tracking-tight text-center">
          Certifications & <span className="text-primary">Achievements</span>
        </h2>
      </div>

      <div className="flex relative items-center w-[200vw] sm:w-[150vw] md:w-[120vw] h-[400px]">
        <motion.div style={{ x }} className="flex gap-8 px-8">
          {certificates.map((cert, i) => (
            <div
              key={i}
              className="relative w-[300px] h-[212px] md:w-[400px] md:h-[283px] rounded-xl overflow-hidden border border-border/50 group shrink-0 shadow-lg shadow-background/5"
            >
              <div className="absolute inset-0 bg-background/80 mix-blend-color z-10 group-hover:opacity-0 transition-opacity duration-500" />
              <Image
                src={cert.src}
                alt={cert.name}
                fill
                className="object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background/90 to-transparent z-20 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <p className="font-medium text-sm text-foreground">{cert.name}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
