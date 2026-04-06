"use client";

import Image from "next/image";
import Link from "next/link";
import { menuData } from "@/data/menu";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import { use } from "react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function MenuPage({ params }: PageProps) {
  const { slug } = use(params);
  const category = menuData.find((cat) => cat.slug === slug);

  if (!category) {
    notFound();
  }

  return (
    <div className="flex flex-col">
      {/* Category Banner */}
      <section className="relative h-[50vh] w-full flex items-center justify-center overflow-hidden bg-black">
        <motion.div
           initial={{ scale: 1.1, opacity: 0 }}
           animate={{ scale: 1, opacity: 0.5 }}
           transition={{ duration: 1 }}
           className="absolute inset-0"
        >
          <Image
            src={category.image}
            alt={category.name}
            fill
            className="object-cover grayscale"
            priority
            sizes="100vw"
          />
        </motion.div>
        <div className="container relative z-10 mx-auto px-4 text-center">
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-6xl md:text-9xl font-serif text-white mb-6 italic uppercase tracking-tighter"
          >
            {category.name}
          </motion.h1>
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: "100px" }}
            className="h-2 bg-primary mx-auto mb-6"
          />
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-lg text-white/70 max-w-2xl mx-auto font-medium italic"
          >
            {category.description}
          </motion.p>
        </div>
      </section>

      {/* Item List */}
      <section className="py-32 bg-background">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid gap-12">
            {category.items.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <Link 
                  href={`/item/${item.id}`}
                  className="group flex flex-col md:flex-row gap-12 items-center pb-12 border-b border-foreground/5 hover:border-primary transition-colors"
                >
                  <div className="relative w-full md:w-64 aspect-square overflow-hidden border-4 border-foreground/5 group-hover:border-primary transition-all duration-500">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 30vw"
                    />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <div className="flex flex-col md:flex-row justify-between items-baseline mb-6 gap-4">
                      <h3 className="text-4xl font-serif group-hover:text-primary transition-colors uppercase italic leading-none">
                        {item.name}
                      </h3>
                      <span className="text-3xl font-serif text-primary whitespace-nowrap italic">
                        {item.price} <span className="text-xs font-sans not-italic ml-1">DH</span>
                      </span>
                    </div>
                    <p className="text-lg text-foreground/50 leading-relaxed line-clamp-3 mb-8 font-medium">
                      {item.description}
                    </p>
                    <div className="flex items-center justify-center md:justify-start gap-4 text-[10px] uppercase tracking-[0.4em] font-black text-foreground group-hover:text-primary transition-all">
                      <span>Détails de l&apos;œuvre</span> <span className="text-lg">&rarr;</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-32 text-center">
            <Link 
              href="/categories" 
              className="px-12 py-5 bg-foreground text-background text-[10px] font-black uppercase tracking-[0.5em] hover:bg-primary transition-all duration-500 -skew-x-12 inline-block"
            >
              <span className="skew-x-12 inline-block italic">Retour aux Collections</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
