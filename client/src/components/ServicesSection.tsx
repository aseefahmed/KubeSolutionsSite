import { Server, Boxes, Cloud, Cog, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";

const services = [
  {
    icon: Server,
    title: "Kubernetes Management",
    description: "Enterprise-grade K8s orchestration with automated deployment, scaling, and updates. Simplify cluster management with our intuitive dashboard.",
    features: ["Auto-scaling", "Load balancing", "Health monitoring"]
  },
  {
    icon: Boxes,
    title: "Container Orchestration",
    description: "Seamless container deployment and management across multiple environments. Deploy faster with zero-downtime updates and rollbacks.",
    features: ["Multi-cloud support", "CI/CD integration", "Resource optimization"]
  },
  {
    icon: Cloud,
    title: "Cloud Migration",
    description: "Smooth transition to cloud-native infrastructure with minimal disruption. Expert guidance through every step of your migration journey.",
    features: ["Migration planning", "Data transfer", "Performance tuning"]
  },
  {
    icon: Cog,
    title: "DevOps Consulting",
    description: "Transform your development workflow with expert DevOps practices. Accelerate delivery with automated CI/CD pipelines and best practices.",
    features: ["Pipeline automation", "Security scanning", "Performance optimization"]
  }
];

export function ServicesSection() {
  return (
    <section id="services" className="py-20 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Comprehensive Solutions for Modern Infrastructure
          </h2>
          <p className="text-lg text-muted-foreground">
            From Kubernetes management to full DevOps transformation, we provide end-to-end solutions tailored for small to mid-size businesses.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="p-8 hover-elevate active-elevate-2 transition-all duration-200 cursor-pointer group"
              data-testid={`card-service-${index}`}
            >
              <div className="mb-6">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {service.description}
                </p>
              </div>
              
              <div className="space-y-2 mb-6">
                {service.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                    <span className="text-xs text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              <a href="#contact" data-testid={`link-learn-more-${index}`}>
                <button className="text-sm font-semibold text-primary hover:text-primary/80 transition-colors flex items-center gap-1 group/link" data-testid={`button-learn-more-${index}`}>
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </button>
              </a>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">Need a custom solution?</p>
          <a href="#contact" data-testid="link-custom-solution">
            <button className="px-8 py-3 bg-primary text-primary-foreground rounded-md font-semibold hover-elevate active-elevate-2 border border-primary-border" data-testid="button-custom-solution">
              Talk to an Expert
            </button>
          </a>
        </div>
      </div>
    </section>
  );
}
