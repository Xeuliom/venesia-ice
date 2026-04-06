"use client";

import Image from "next/image";
import Link from "next/link";
import { menuData } from "@/data/menu";
import { motion } from "framer-motion";
import { useRef } from "react";

export default function Home() {
  const bestSellersRef = useRef<HTMLDivElement>(null);
  const glacierRef = useRef<HTMLDivElement>(null);

  const scroll = (ref: React.RefObject<HTMLDivElement | null>, direction: "left" | "right") => {
    if (ref.current) {
      const scrollAmount = 400;
      ref.current.scrollBy({ left: direction === "left" ? -scrollAmount : scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <div className="flex flex-col bg-black">
      {/* Hero Section */}
      <section className="relative h-[90vh] w-full flex items-center justify-center overflow-hidden bg-black">
        <motion.div 
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.6 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src="/images/hero.png"
            alt="Venezia Ice Hero"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        </motion.div>
        
        <div className="container relative z-10 mx-auto px-4 text-center">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-6xl md:text-9xl font-logo text-white mb-6 drop-shadow-2xl tracking-tighter">
              VENEZIA <span className="text-primary ">ICE</span>
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-2xl text-white/90 max-w-2xl mx-auto mb-12 font-medium tracking-tight"
          >
            L&apos;expérience glacée la plus <span className="text-primary font-bold">VIBRANTE</span> de la ville.
          </motion.p>
          
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col md:flex-row gap-6 justify-center"
          >
            <Link 
              href="/categories" 
              className="px-10 py-5 bg-primary text-white font-serif font-bold uppercase tracking-widest hover:bg-white hover:text-primary transition-all duration-500 -skew-x-12"
            >
              <span className="skew-x-12 inline-block">Découvrir la Carte</span>
            </Link>
            <Link 
              href="#a-propos" 
              className="px-10 py-5 border-2 border-white text-white font-serif font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-500 -skew-x-12"
            >
              <span className="skew-x-12 inline-block">Notre Univers</span>
            </Link>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="w-px h-16 bg-primary" />
        </motion.div>
      </section>

      {/* Featured Categories */}
      <section className="py-32 bg-white text-black">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-24"
          >
            <h2 className="text-[10px] uppercase tracking-[0.6em] text-primary font-black mb-6 italic">Signature Venezia</h2>
            <h2 className="text-5xl md:text-8xl font-serif leading-none italic uppercase">LA <span className="text-primary italic">CARTE</span></h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {menuData.slice(0, 8).map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <Link href={`/menu/${category.slug}`} className="group relative aspect-video overflow-hidden block border border-black/5 hover:border-primary transition-all duration-500 rounded-sm">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0 brightness-75 group-hover:brightness-100"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent group-hover:from-black/40 transition-all duration-500" />
                  
                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <h4 className="text-white text-xl font-serif mb-2 group-hover:text-primary transition-colors uppercase italic leading-tight drop-shadow-md">
                      {category.name}
                    </h4>
                    <div className="w-8 h-px bg-primary transition-all duration-500 group-hover:w-full" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Link 
              href="/categories" 
              className="inline-block px-14 py-5 bg-black text-white text-[10px] uppercase tracking-[0.5em] font-black hover:bg-primary transition-all -skew-x-12"
            >
              <span className="skew-x-12 inline-block italic">Voir toute la carte &rarr;</span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Best-Sellers Slider */}
      <section className="py-32 bg-black text-white overflow-hidden relative border-t border-white/5">
        <div className="container mx-auto px-4 mb-20 flex justify-between items-end">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-[10px] uppercase tracking-[0.6em] text-primary font-black mb-4 italic">Bestsellers</h2>
            <h2 className="text-5xl md:text-7xl font-serif italic uppercase leading-none">SÉLECTION <span className="text-primary italic">GOURMANDE</span></h2>
          </motion.div>
          <div className="flex gap-4 mb-2">
            <button 
              onClick={() => scroll(bestSellersRef, "left")}
              className="p-5 border-2 border-white/10 hover:border-primary hover:text-primary transition-all rounded-full bg-white/5 active:scale-95"
            >
              &larr;
            </button>
            <button 
              onClick={() => scroll(bestSellersRef, "right")}
              className="p-5 border-2 border-white/10 hover:border-primary hover:text-primary transition-all rounded-full bg-white/5 active:scale-95"
            >
              &rarr;
            </button>
          </div>
        </div>

        <div className="relative">
          <motion.div 
            ref={bestSellersRef}
            className="flex gap-10 px-4 md:px-[10vw] pb-12 overflow-x-auto no-scrollbar scroll-smooth cursor-grab active:cursor-grabbing"
          >
            {menuData.flatMap(cat => cat.items).filter(item => 
              ["bg_signature", "cp_havana", "pd_brunch", "ps_frutti", "sp_fondant"].includes(item.id)
            ).map((item, idx) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="shrink-0 w-[320px] md:w-[500px] group"
              >
                <div className="relative aspect-square mb-8 overflow-hidden rounded-sm border border-white/10 group-hover:border-primary transition-all duration-500 shadow-2xl">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
                  />
                  <div className="absolute top-6 right-6 bg-primary text-white text-xs font-black px-6 py-3 -skew-x-12 shadow-lg">
                    <span className="skew-x-12 inline-block italic">{item.price} MAD</span>
                  </div>
                </div>
                <h3 className="text-3xl font-serif italic uppercase mb-3 group-hover:text-primary transition-colors text-white">{item.name}</h3>
                <p className="text-xs text-white/40 uppercase tracking-[0.2em] font-black line-clamp-1">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Category Specific (Glacier) Slider */}
      <section className="py-32 bg-[#050505] text-white overflow-hidden relative border-t border-white/5">
        <div className="container mx-auto px-4 mb-20 flex justify-between items-end">
          <div className="flex gap-4 mb-2">
            <button 
              onClick={() => scroll(glacierRef, "left")}
              className="p-5 border-2 border-white/10 hover:border-primary hover:text-primary transition-all rounded-full bg-white/5 active:scale-95"
            >
              &larr;
            </button>
            <button 
              onClick={() => scroll(glacierRef, "right")}
              className="p-5 border-2 border-white/10 hover:border-primary hover:text-primary transition-all rounded-full bg-white/5 active:scale-95"
            >
              &rarr;
            </button>
          </div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-right"
          >
            <h2 className="text-[10px] uppercase tracking-[0.6em] text-primary font-black mb-4 italic text-right">Signature Artisanale</h2>
            <h2 className="text-5xl md:text-7xl font-serif italic uppercase text-white leading-none">L&apos;UNIVERS <span className="text-primary italic">GLACIER</span></h2>
          </motion.div>
        </div>

        <div className="relative">
          <motion.div 
            ref={glacierRef}
            className="flex gap-10 px-4 md:px-[10vw] pb-12 overflow-x-auto no-scrollbar scroll-smooth cursor-grab active:cursor-grabbing"
          >
            {menuData.find(cat => cat.id === "l-art-de-la-glace")?.items.map((item, idx) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="shrink-0 w-[300px] md:w-[450px] border border-white/10 p-10 bg-white/5 backdrop-blur-md group hover:bg-primary transition-all duration-500 rounded-sm shadow-xl"
              >
                <div className="relative aspect-video mb-10 overflow-hidden rounded-sm grayscale group-hover:grayscale-0 transition-all duration-700 shadow-2xl border border-white/5">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-2xl font-serif italic uppercase mb-4 text-white group-hover:text-white">{item.name}</h3>
                <div className="flex justify-between items-center mt-8">
                  <span className="text-lg font-serif italic text-primary group-hover:text-white transition-colors">{item.price > 0 ? `${item.price} MAD` : "Carte"}</span>
                  <Link href="/menu/l-art-de-la-glace" className="text-xs uppercase tracking-[0.4em] font-black group-hover:translate-x-2 transition-all p-3 bg-white/5 rounded-sm">Détails &rarr;</Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="a-propos" className="py-32 bg-black text-white">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 w-full"
          >
            <div className="relative aspect-square -rotate-2 border-8 border-primary p-4 shadow-2xl">
               <Image
                src="/images/hero.png"
                alt="Artisan"
                fill
                className="object-cover brightness-75 scale-105"
              />
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <h2 className="text-xs uppercase tracking-[0.6em] text-primary font-black mb-8 italic">L&apos;Héritage</h2>
            <h3 className="text-6xl md:text-8xl font-serif mb-12 leading-none italic uppercase">Plus qu&apos;une <span className="text-primary italic">glace</span>, un style.</h3>
            <p className="text-2xl text-white/80 mb-10 font-medium leading-relaxed italic">
              Venezia Ice redéfinit l&apos;art du glacier. Nous fusionnons la rigueur artisanale italienne avec une esthétique audacieuse et contemporaine. 
            </p>
            <p className="text-xl text-white/50 mb-14 leading-relaxed">
              Chaque parfum est une déclaration, chaque bouchée est une explosion de saveurs pensée pour ceux qui ne font aucun compromis sur le goût ni sur le style.
            </p>
            <Link 
              href="/categories" 
              className="inline-block px-14 py-6 bg-primary text-white font-serif font-bold uppercase tracking-widest hover:bg-white hover:text-primary transition-all duration-500 -skew-x-12"
            >
              <span className="skew-x-12 inline-block italic">Nous Rejoindre</span>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
