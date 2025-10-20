import { motion } from "framer-motion";
import { Brain, Zap } from "lucide-react";

const TechnologySection = () => {
  const technologies = [
    {
      icon: Zap,
      label: "Next.js",
      description: "Lightning-fast performance",
    },
    {
      icon: Brain,
      label: "AI",
      description: "Advanced machine learning",
    },
  ];

  return (
    <section className="py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          {/* Section Title */}
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Built with Advanced Technology
          </h2>
          <p className="text-2xl text-accent font-semibold mb-6">
            Powered by Industry-Leading AI
          </p>
          <p className="text-lg text-muted-foreground mb-16 max-w-2xl mx-auto leading-relaxed">
            Skillyst combines cutting-edge AI models and robust cloud infrastructure to
            deliver accurate resume analysis and ATS optimization.
          </p>

          {/* Technology Icons */}
          <div className="flex items-center justify-center gap-12 mb-12">
            {technologies.map((tech, index) => (
              <motion.div
                key={tech.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                whileHover={{ scale: 1.05 }}
                className="flex flex-col items-center gap-4"
              >
                <div className="w-24 h-24 rounded-2xl bg-gradient-primary/10 border border-primary/20 flex items-center justify-center backdrop-blur-sm hover:bg-gradient-primary/20 transition-all">
                  <tech.icon className="w-12 h-12 text-primary" />
                </div>
                <div className="text-center">
                  <p className="font-semibold text-lg">{tech.label}</p>
                  <p className="text-sm text-muted-foreground">{tech.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom Text */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-muted-foreground max-w-2xl mx-auto"
          >
            Our platform leverages modern technologies to provide the most accurate and
            reliable resume analysis available.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default TechnologySection;
