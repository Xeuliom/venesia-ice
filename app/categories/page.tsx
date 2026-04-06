"use client";

import Image from "next/image";
import Link from "next/link";
import { menuData } from "@/data/menu";
import { motion } from "framer-motion";

export default function CategoriesPage() {
  return (
    <div className="py-32 bg-background min-h-screen">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <h1 className="text-6xl md:text-9xl font-serif mb-6 uppercase tracking-tighter">Nos <span className="text-primary">Collections</span></h1>
          <p className="text-xl text-foreground/50 max-w-2xl mx-auto font-medium">
            Une sélection audacieuse pour les amateurs de goûts intenses et de design pur.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-10">
          {menuData.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <Link 
                href={`/menu/${category.slug}`}
                className="group flex flex-col gap-4"
              >
                <div className="relative aspect-video overflow-hidden border border-foreground/10 group-hover:border-primary transition-all duration-500 rounded-sm">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0 brightness-75 group-hover:brightness-100"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent group-hover:from-black/20 transition-all duration-500" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h2 className="text-xl md:text-2xl font-serif text-white group-hover:text-primary transition-colors uppercase italic leading-none drop-shadow-lg">
                      {category.name}
                    </h2>
                  </div>
                </div>
                <div className="flex items-center justify-between px-2">
                  <span className="text-[9px] uppercase tracking-[0.3em] font-black text-foreground/40 group-hover:text-primary transition-colors">Explorer &rarr;</span>
                  <div className="w-12 h-px bg-foreground/20 group-hover:bg-primary transition-all duration-300 transform scale-x-0 origin-right group-hover:scale-x-100" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
