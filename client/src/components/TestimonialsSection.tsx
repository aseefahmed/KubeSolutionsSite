import { Star, Quote } from "lucide-react";
import { Card } from "@/components/ui/card";
import { SiDocker, SiKubernetes, SiAmazonaws, SiMicrosoft, SiGoogle, SiIbm } from "react-icons/si";

const testimonials = [
  {
    quote: "CloudScale transformed our infrastructure in just 3 weeks. The automated scaling has saved us thousands in operational costs while improving our uptime to 99.9%.",
    author: "Sarah Chen",
    role: "CTO",
    company: "TechFlow Solutions",
    rating: 5
  },
  {
    quote: "As a small team, we needed enterprise-grade container orchestration without the complexity. CloudScale delivered exactly that. Their support team is exceptional.",
    author: "Michael Rodriguez",
    role: "Head of Engineering",
    company: "DataSync Inc",
    rating: 5
  },
  {
    quote: "The migration process was seamless. CloudScale's team handled everything from planning to execution. We're now deploying 10x faster than before.",
    author: "Emily Thompson",
    role: "VP of Technology",
    company: "FinanceHub",
    rating: 5
  }
];

const trustedBy = [
  { icon: SiDocker, name: "Docker" },
  { icon: SiKubernetes, name: "Kubernetes" },
  { icon: SiAmazonaws, name: "AWS" },
  { icon: SiMicrosoft, name: "Azure" },
  { icon: SiGoogle, name: "Google Cloud" },
  { icon: SiIbm, name: "IBM Cloud" }
];

export function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Trusted by Growing Businesses
          </h2>
          <p className="text-lg text-muted-foreground">
            Join hundreds of companies that have transformed their infrastructure with CloudScale
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-8 relative" data-testid={`card-testimonial-${index}`}>
              <div className="absolute top-8 right-8 opacity-10">
                <Quote className="w-16 h-16 text-primary" />
              </div>
              
              <div className="relative">
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-foreground mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>

                {/* Author */}
                <div className="border-t border-border pt-4">
                  <div className="font-semibold text-foreground">{testimonial.author}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.company}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Trusted Technologies */}
        <div className="border-t border-border pt-16">
          <h3 className="text-center text-lg font-semibold text-muted-foreground mb-12">
            WORKS WITH YOUR FAVORITE TECHNOLOGIES
          </h3>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-8 lg:gap-12">
            {trustedBy.map((tech, index) => (
              <div 
                key={index} 
                className="flex items-center justify-center grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-200"
                data-testid={`logo-${tech.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <tech.icon className="w-12 h-12" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
