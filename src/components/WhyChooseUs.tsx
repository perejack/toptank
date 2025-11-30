import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Truck, ThumbsUp, Clock, Award, Headphones } from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "Quality Assurance",
    description: "KEBS certified products with 5-year warranty on all tanks",
  },
  {
    icon: Truck,
    title: "Free Delivery",
    description: "Complimentary delivery within Nairobi and its environs",
  },
  {
    icon: ThumbsUp,
    title: "Expert Installation",
    description: "Professional installation services by trained technicians",
  },
  {
    icon: Clock,
    title: "Fast Turnaround",
    description: "Quick order processing and same-day dispatch available",
  },
  {
    icon: Award,
    title: "10+ Years Experience",
    description: "Decade of excellence in water storage solutions",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Round-the-clock customer service and technical support",
  },
];

const WhyChooseUs = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="why-choose-us" ref={ref} className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="mb-4 inline-block rounded-full bg-primary-light px-4 py-2">
            <span className="text-sm font-semibold text-primary">Why Choose Us</span>
          </div>
          
          <h2 className="mb-4 font-display text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            Your Trusted Partner in Water Storage
          </h2>
          
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            We combine quality, reliability, and exceptional service to deliver 
            the best water storage solutions in Kenya.
          </p>
        </motion.div>

        {/* Reasons Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group rounded-2xl border border-border bg-card p-8 shadow-card transition-all hover-lift hover:border-primary"
            >
              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-transform group-hover:scale-110">
                <reason.icon className="h-8 w-8" />
              </div>
              
              <h3 className="mb-3 font-display text-xl font-bold text-foreground">
                {reason.title}
              </h3>
              
              <p className="text-muted-foreground">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="rounded-2xl bg-gradient-primary p-8 text-white md:p-12">
            <h3 className="mb-4 font-display text-2xl font-bold md:text-3xl">
              Ready to Get Started?
            </h3>
            <p className="mb-6 text-lg text-white/90">
              Contact us today for a free consultation and quote on your water storage needs.
            </p>
            <a
              href="https://wa.me/254739588226"
              className="inline-flex items-center rounded-lg bg-accent px-8 py-3 font-semibold text-accent-foreground shadow-glow transition-all hover:scale-105 hover:bg-accent/90"
            >
              Talk to Us on WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
