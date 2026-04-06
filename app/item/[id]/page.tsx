"use client";

import Image from "next/image";
import Link from "next/link";
import { menuData } from "@/data/menu";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import { use } from "react";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ItemDetailsPage({ params }: PageProps) {
  const { id } = use(params);
  
  // Find item by ID across all categories
  let foundItem = null;
  let foundCategory = null;
  
  for (const cat of menuData) {
    const item = cat.items.find((i) => i.id === id);
    if (item) {
      foundItem = item;
      foundCategory = cat;
      break;
    }
  }

  if (!foundItem || !foundCategory) {
    notFound();
  }

  return (
    <div className="py-32 bg-background min-h-screen">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col lg:flex-row gap-20 items-start">
          {/* Item Image */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <div className="relative aspect-square overflow-hidden border-8 border-primary/10 shadow-2xl skew-y-2">
              <Image
                src={foundItem.image}
                alt={foundItem.name}
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                priority
              />
            </div>
          </motion.div>

          {/* Item Info */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-1/2"
          >
            <div className="mb-12">
              <Link 
                href={`/menu/${foundCategory.slug}`}
                className="text-primary text-[10px] uppercase tracking-[0.5em] font-black hover:text-foreground transition-colors mb-4 block italic"
              >
                &larr; {foundCategory.name}
              </Link>
              <h1 className="text-5xl md:text-8xl font-serif mt-6 mb-4 tracking-tighter uppercase italic leading-none">
                {foundItem.name}
              </h1>
              <div className="flex items-baseline gap-4 mt-6">
                <span className="text-4xl font-serif text-primary italic">
                  {foundItem.price} <span className="text-sm font-sans not-italic">DH</span>
                </span>
                <div className="h-px flex-1 bg-foreground/5" />
              </div>
            </div>

            <p className="text-xl text-foreground/60 leading-relaxed mb-16 font-medium italic">
              {foundItem.description}
            </p>

            {foundItem.ingredients && foundItem.ingredients.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mb-16 bg-muted/50 p-10 border-l-8 border-primary"
              >
                <h4 className="text-[10px] uppercase tracking-[0.4em] font-black text-foreground mb-8 italic">Composition de l&apos;Excellence :</h4>
                <ul className="grid sm:grid-cols-2 gap-y-6 gap-x-12">
                  {foundItem.ingredients.map((ingredient, index) => (
                    <li key={index} className="flex items-center gap-4 text-sm text-foreground/70 font-bold uppercase tracking-tight">
                      <span className="w-2 h-2 bg-primary rotate-45 shrink-0" />
                      {ingredient}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}

            <div className="flex flex-col sm:flex-row gap-6 pt-4">
              <Link 
                href="/categories" 
                className="px-12 py-5 bg-primary text-white text-[10px] font-black uppercase tracking-[0.4em] hover:bg-foreground transition-all text-center -skew-x-12"
              >
                <span className="skew-x-12 inline-block italic">Commander maintenant</span>
              </Link>
              <Link 
                href={`/menu/${foundCategory.slug}`}
                className="px-12 py-5 border-2 border-foreground/10 text-[10px] font-black uppercase tracking-[0.4em] hover:bg-primary hover:text-white hover:border-primary transition-all text-center -skew-x-12"
              >
                <span className="skew-x-12 inline-block italic">Explorer la Collection</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
