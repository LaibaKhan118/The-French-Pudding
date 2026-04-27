import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Phone, ChevronRight, Info, AlertCircle, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const WHATSAPP_NUMBER = "923338915200";

const generateWhatsAppLink = (text: string = "Hi! I'd like to place a pudding order") => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
};

const products = [
  {
    name: "Classic Caramel",
    tag: "Signature",
    desc: "Our original — silky smooth egg custard baked and inverted over a rich golden caramel. Pure, timeless, deeply satisfying.",
    layers: ["Caramel", "Custard"],
    prices: [
      { size: "¼ slice", pcs: "2 pieces", price: "400" },
      { size: "½ pudding", pcs: "4 pieces", price: "750" },
      { size: "¾ pudding", pcs: "6 pieces", price: "1,100" },
      { size: "Whole", pcs: "8 pieces", price: "1,600", featured: true },
    ],
    image: "/images/classic-caramel.png"
  },
  {
    name: "Jelly Crown",
    tag: "Layered",
    desc: "A vibrant jelly base cradles the classic caramel custard — a stunning three-layer dessert as beautiful as it is delicious.",
    layers: ["Caramel", "Custard", "Jelly"],
    prices: [
      { size: "¼ slice", pcs: "2 pieces", price: "475" },
      { size: "½ pudding", pcs: "4 pieces", price: "900" },
      { size: "¾ pudding", pcs: "6 pieces", price: "1,300" },
      { size: "Whole", pcs: "8 pieces", price: "1,800", featured: true },
    ],
    image: "/images/jelly-crown.png"
  },
  {
    name: "Pudding Royale",
    tag: "Premium",
    desc: "The indulgent choice — caramel custard crowns a soft sponge cake base. A complete dessert experience in every slice. Perfect for celebrations.",
    layers: ["Caramel", "Custard", "Sponge cake"],
    prices: [
      { size: "¼ slice", pcs: "2 pieces", price: "575" },
      { size: "½ pudding", pcs: "4 pieces", price: "1,100" },
      { size: "¾ pudding", pcs: "6 pieces", price: "1,600" },
      { size: "Whole", pcs: "8 pieces", price: "2,200", featured: true },
    ],
    image: "/images/pudding-royale.png"
  }
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function Home() {
  const { scrollYProgress } = useScroll();
  const yHero = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const floatingOpacity = useTransform(scrollYProgress, [0, 0.05, 0.08], [0, 0, 1]);

  return (
    <div className="bg-background min-h-screen text-foreground overflow-x-hidden">
      
      {/* Hero Section */}
      <section className="relative w-full h-[100dvh] flex flex-col items-center justify-center overflow-hidden">
        <motion.div 
          className="absolute inset-0 w-full h-full"
          style={{ y: yHero }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background z-10" />
          <img 
            src="/images/hero-caramel.png" 
            alt="Caramel pouring over pudding" 
            className="w-full h-full object-cover"
          />
        </motion.div>

        <div className="relative z-20 flex flex-col items-center text-center px-6 max-w-3xl mx-auto mt-20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-6 flex items-center justify-center gap-4 text-primary"
          >
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-primary" />
            <span className="uppercase tracking-[0.3em] text-xs font-medium">Handcrafted in Karachi</span>
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-primary" />
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="text-6xl md:text-8xl font-serif italic font-light tracking-tight text-white mb-6 leading-none"
          >
            The French <br />Pudding
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            className="text-lg md:text-xl text-muted-foreground font-light mb-12 max-w-lg"
          >
            Warm, intimate, deeply golden artisan caramel puddings. Freshly made to order for your special-occasion table.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          >
            <a 
              href={generateWhatsAppLink()} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full text-sm font-medium tracking-wide uppercase transition-transform hover:scale-105 hover:bg-primary/90 shadow-lg shadow-primary/20"
            >
              Order on WhatsApp <Phone className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 z-20 flex flex-col items-center gap-2 text-muted-foreground/60"
        >
          <span className="text-xs uppercase tracking-[0.2em]">Scroll to explore</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent" />
        </motion.div>
      </section>

      {/* Menu Section */}
      <section className="py-24 md:py-32 px-6 max-w-5xl mx-auto relative z-20 bg-background">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="text-center mb-16 md:mb-24"
        >
          <h2 className="text-4xl md:text-5xl text-white mb-4">Our Puddings</h2>
          <p className="text-muted-foreground font-light">Every pudding is a labor of love, requiring at least 24 hours notice.</p>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-12 md:space-y-24"
        >
          {products.map((product, idx) => (
            <motion.div 
              key={product.name} 
              variants={fadeUp}
              className={`flex flex-col md:flex-row gap-8 md:gap-16 items-center ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="w-full md:w-1/2 aspect-[4/5] md:aspect-square rounded-2xl overflow-hidden relative group">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-80" />
              </div>
              
              <div className="w-full md:w-1/2 flex flex-col items-start text-left">
                <div className="flex items-center gap-4 mb-4">
                  <h3 className="text-3xl md:text-4xl text-white">{product.name}</h3>
                  <span className="text-[10px] uppercase tracking-widest px-3 py-1 rounded-full border border-primary/30 text-primary bg-primary/10">
                    {product.tag}
                  </span>
                </div>
                
                <p className="text-muted-foreground mb-6 leading-relaxed text-sm md:text-base">
                  {product.desc}
                </p>

                <div className="flex flex-wrap items-center gap-2 mb-8">
                  {product.layers.map((layer, i) => (
                    <React.Fragment key={layer}>
                      <span className="text-xs uppercase tracking-wider text-primary border border-primary/20 bg-background px-3 py-1.5 rounded-full">
                        {layer}
                      </span>
                      {i < product.layers.length - 1 && (
                        <ChevronRight className="w-3 h-3 text-muted-foreground/50" />
                      )}
                    </React.Fragment>
                  ))}
                </div>

                <div className="w-full">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground mb-4 pb-2 border-b border-border">Pricing (PKR)</div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                    {product.prices.map(p => (
                      <div key={p.size} className={`flex flex-col p-3 rounded-xl border ${p.featured ? 'border-primary/50 bg-primary/5' : 'border-border bg-card'}`}>
                        <span className={`text-xs mb-1 ${p.featured ? 'text-primary' : 'text-muted-foreground'}`}>{p.size}</span>
                        <span className={`text-lg font-medium ${p.featured ? 'text-primary-foreground bg-primary rounded px-1 -mx-1 w-fit' : 'text-white'}`}>
                          {p.price}
                        </span>
                        <span className="text-[10px] text-muted-foreground mt-1">{p.pcs}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <a 
                  href={generateWhatsAppLink(`Hi! I'd like to order the ${product.name}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-sm uppercase tracking-widest text-primary hover:text-white transition-colors"
                >
                  Order {product.name}
                  <div className="w-8 h-[1px] bg-primary group-hover:w-12 group-hover:bg-white transition-all duration-300" />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* How to order & Info */}
      <section className="py-24 bg-card relative z-20">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
          >
            <h2 className="text-3xl text-white mb-8 border-b border-border pb-4">How to Order</h2>
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full border border-primary text-primary flex items-center justify-center font-serif italic text-lg">1</div>
                <div>
                  <h4 className="text-white text-lg mb-1 font-sans not-italic">Send a Message</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">Reach out to us exclusively on WhatsApp. We don't take orders through any other platform.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full border border-primary text-primary flex items-center justify-center font-serif italic text-lg">2</div>
                <div>
                  <h4 className="text-white text-lg mb-1 font-sans not-italic">Confirm Details</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">Let us know your desired pudding, size, and the delivery date. Remember, we need at least 24 hours notice.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full border border-primary text-primary flex items-center justify-center font-serif italic text-lg">3</div>
                <div>
                  <h4 className="text-white text-lg mb-1 font-sans not-italic">Delivery Setup</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">We will confirm your delivery charges based on your location in Karachi and finalize the order.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-serif italic text-lg">4</div>
                <div>
                  <h4 className="text-primary text-lg mb-1 font-sans not-italic">Enjoy</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">Your pudding is freshly made and delivered right to your table, ready to be devoured.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="flex flex-col justify-center"
          >
            <div className="bg-background border border-border rounded-2xl p-8 space-y-6">
              <h3 className="text-2xl text-white mb-2">Important Information</h3>
              
              <div className="flex gap-3 items-start text-sm">
                <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-muted-foreground"><strong className="text-white font-medium">Pre-orders only.</strong> Every pudding is freshly made to order. Orders must be placed AT LEAST 24 HOURS before desired delivery time.</p>
              </div>

              <div className="flex gap-3 items-start text-sm">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-muted-foreground"><strong className="text-white font-medium">Karachi delivery available.</strong> Delivery charges vary by location and are confirmed at the time of order.</p>
              </div>

              <div className="flex gap-3 items-start text-sm p-4 rounded-xl bg-destructive/10 border border-destructive/20">
                <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                <p className="text-muted-foreground">
                  <strong className="text-destructive font-medium">Allergen info:</strong> All puddings contain eggs and dairy. Pudding Royale additionally contains gluten (wheat flour). Please inform us of any allergies when ordering.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Artisan Image Break */}
      <section className="w-full h-[60vh] relative z-20">
        <img 
          src="/images/artisan-hands.png" 
          alt="Artisanal plating" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/40" />
      </section>

      {/* Footer */}
      <footer className="bg-background py-16 text-center relative z-20 border-t border-border px-6">
        <h2 className="text-4xl font-serif italic text-white mb-6">The French Pudding</h2>
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 text-sm text-muted-foreground mb-8">
          <span className="flex items-center gap-2"><Phone className="w-4 h-4 text-primary" /> WhatsApp 0333 891 5200</span>
          <span className="hidden md:inline text-border">|</span>
          <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" /> Karachi, Pakistan</span>
          <span className="hidden md:inline text-border">|</span>
          <span className="flex items-center gap-2"><Info className="w-4 h-4 text-primary" /> All prices in PKR</span>
        </div>
        <p className="text-xs text-muted-foreground/50 uppercase tracking-widest">Handcrafted to order. Never mass-produced.</p>
      </footer>

      {/* Floating WhatsApp Button — hidden over the hero so it doesn't cover the scroll indicator */}
      <motion.div 
        style={{ opacity: floatingOpacity }}
        className="fixed bottom-6 right-6 z-50 pointer-events-auto"
      >
        <a 
          href={generateWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-xl shadow-primary/20 hover:scale-110 transition-transform"
          aria-label="Order on WhatsApp"
        >
          <Phone className="w-6 h-6 fill-current" />
        </a>
      </motion.div>

    </div>
  );
}
