import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Award, Users, Leaf } from "lucide-react";
import aboutImage from "@/assets/about-facility.jpg";

const features = [
  {
    icon: Shield,
    title: "Premium Quality",
    description: "UV-stabilized materials for long-lasting durability",
  },
  {
    icon: Award,
    title: "Certified Excellence",
    description: "KEBS certified products meeting international standards",
  },
  {
    icon: Users,
    title: "Expert Support",
    description: "Professional installation and after-sales service",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly",
    description: "100% food-grade, recyclable materials",
  },
];

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl shadow-card">
              <img
                src={aboutImage}
                alt="Top Tank manufacturing facility"
                className="h-full w-full object-cover"
              />
            </div>
            
            {/* Floating Badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-6 -top-6 rounded-xl bg-accent p-6 shadow-glow"
            >
              <div className="text-center">
                <div className="font-display text-4xl font-bold text-accent-foreground">10+</div>
                <div className="text-sm font-medium text-accent-foreground">Years</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="inline-block rounded-full bg-primary-light px-4 py-2">
              <span className="text-sm font-semibold text-primary">About Top Tank</span>
            </div>

            <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
              Kenya's Most Trusted Water Storage Provider
            </h2>

            <p className="text-lg text-muted-foreground">
              For over a decade, Top Tank has been at the forefront of providing premium water 
              storage solutions across Kenya. Our commitment to quality, innovation, and customer 
              satisfaction has made us the preferred choice for thousands of homes and businesses.
            </p>

            <p className="text-lg text-muted-foreground">
              Every tank is manufactured using cutting-edge technology and the highest quality 
              materials, ensuring durability, safety, and peace of mind for our customers.
            </p>

            {/* Features Grid */}
            <div className="grid gap-6 pt-6 sm:grid-cols-2">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="flex space-x-4"
                >
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
