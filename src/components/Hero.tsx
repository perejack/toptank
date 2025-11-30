import { motion } from "framer-motion";
import { ArrowRight, Droplets } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-tanks.jpg";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-hero py-20 md:py-32">
      {/* Background Pattern */}
      <div className="pointer-events-none absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.7) 1px, transparent 0)",
            backgroundSize: "36px 36px",
          }}
        />
      </div>

      <div className="container relative mx-auto px-4">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] xl:gap-20">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative space-y-6 rounded-3xl bg-gradient-to-br from-slate-950/80 via-slate-900/80 to-slate-900/40 p-6 shadow-[0_40px_80px_rgba(15,23,42,0.85)] backdrop-blur-xl md:p-10"
          >
            <div className="pointer-events-none absolute -left-16 top-0 hidden h-40 w-40 rounded-full bg-accent/20 blur-3xl sm:block" />
            <div className="pointer-events-none absolute -bottom-10 right-0 h-40 w-40 rounded-full bg-cyan-500/20 blur-3xl" />
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center space-x-2 rounded-full bg-accent/20 px-5 py-2.5 backdrop-blur-sm border border-accent/30"
            >
              <Droplets className="h-5 w-5 text-accent" />
              <span className="text-sm font-semibold text-accent">Premium Water Storage Solutions</span>
            </motion.div>

            <div className="space-y-3">
              <h1 className="font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl md:text-6xl lg:text-6xl">
                Reliable Water Tanks
                <span className="block text-3xl font-semibold text-white/80 sm:text-4xl md:text-5xl">
                  for Homes & Businesses
                </span>
              </h1>
              <h2 className="font-display text-lg font-semibold uppercase tracking-[0.25em] text-accent/90 sm:text-sm">
                <span className="bg-gradient-accent bg-clip-text text-transparent">Built to Last. Engineered for Africa.</span>
              </h2>
            </div>

            <p className="max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
              Kenya's most trusted provider of premium water storage solutions. From 100L to 15,000L 
              capacity tanks, we deliver unmatched reliability and durability for every need.
            </p>

            <div className="flex flex-col gap-4 pt-6 sm:flex-row">
              <Button
                size="lg"
                className="group bg-accent text-accent-foreground shadow-glow transition-all hover:scale-105 hover:shadow-[0_0_50px_hsl(48_95%_55%/0.5)]"
                asChild
              >
                <a href="#products">
                  Browse Products
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white/30 bg-white/5 text-white backdrop-blur-sm hover:bg-white/15 hover:border-white/50"
                asChild
              >
                <a href="https://wa.me/254739588226">
                  Get a Quote
                </a>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
              <div className="space-y-1">
                <div className="font-display text-4xl font-bold text-accent drop-shadow-[0_0_15px_rgba(255,214,0,0.5)]">10+</div>
                <div className="text-sm text-white/70 font-medium">Years Experience</div>
              </div>
              <div className="space-y-1">
                <div className="font-display text-4xl font-bold text-accent drop-shadow-[0_0_15px_rgba(255,214,0,0.5)]">5000+</div>
                <div className="text-sm text-white/70 font-medium">Happy Customers</div>
              </div>
              <div className="space-y-1">
                <div className="font-display text-4xl font-bold text-accent drop-shadow-[0_0_15px_rgba(255,214,0,0.5)]">100%</div>
                <div className="text-sm text-white/70 font-medium">Quality Guaranteed</div>
              </div>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.25, duration: 0.9, ease: "easeOut" }}
            className="relative flex items-center justify-center"
          >
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 w-full max-w-xl rounded-[32px] border border-white/10 bg-slate-900/40 p-3 shadow-[0_30px_80px_rgba(15,23,42,0.85)] backdrop-blur-xl"
            >
              <div className="relative overflow-hidden rounded-[26px]">
                <img
                  src={heroImage}
                  alt="Top Tank water storage solutions"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-slate-950/40 via-transparent to-accent/10" />
              </div>

              {/* Floating badge on image */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="absolute bottom-5 left-5 inline-flex items-center gap-3 rounded-2xl bg-slate-950/80 px-4 py-3 text-xs font-medium text-white shadow-lg backdrop-blur-xl sm:text-sm"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-slate-950 shadow-md">
                  <Droplets className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/60">Installed nationwide</p>
                  <p className="text-sm font-semibold">Over 5,000+ tanks in service</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Decorative Elements */}
            <div className="pointer-events-none absolute -right-10 -top-6 h-40 w-40 rounded-full bg-accent/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-cyan-400/20 blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
