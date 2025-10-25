import { DollarSign, TrendingUp, Shield, Zap } from "lucide-react";

const benefits = [
  {
    icon: DollarSign,
    title: "Reduce Infrastructure Costs",
    description: "Save up to 60% on infrastructure costs with optimized resource allocation and automated scaling. Pay only for what you use with our intelligent workload distribution.",
    points: [
      "Automatic resource optimization",
      "Reduced hardware requirements",
      "Lower operational expenses",
      "Predictable monthly billing"
    ],
    image: "right"
  },
  {
    icon: TrendingUp,
    title: "Scale Effortlessly",
    description: "Handle traffic spikes and business growth with confidence. Our auto-scaling infrastructure adapts to your needs in real-time, ensuring optimal performance 24/7.",
    points: [
      "Automatic horizontal scaling",
      "Zero-downtime deployments",
      "Global load balancing",
      "Instant capacity expansion"
    ],
    image: "left"
  },
  {
    icon: Shield,
    title: "Enterprise-Grade Security",
    description: "Protect your applications with SOC 2 compliant infrastructure. Built-in security scanning, automated patching, and continuous compliance monitoring keep your data safe.",
    points: [
      "SOC 2 Type II certified",
      "Automated security patches",
      "Network isolation & encryption",
      "24/7 threat monitoring"
    ],
    image: "right"
  },
  {
    icon: Zap,
    title: "Deploy Faster",
    description: "Accelerate your development cycle with automated CI/CD pipelines. Deploy new features in minutes, not hours, with our streamlined container orchestration.",
    points: [
      "Automated deployment pipelines",
      "Instant rollback capabilities",
      "Blue-green deployments",
      "Built-in staging environments"
    ],
    image: "left"
  }
];

export function BenefitsSection() {
  return (
    <section className="py-20 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Why Small to Mid-Size Businesses Choose CloudScale
          </h2>
          <p className="text-lg text-muted-foreground">
            Enterprise-grade infrastructure without the enterprise complexity or cost. Built specifically for growing businesses.
          </p>
        </div>

        {/* Benefits List */}
        <div className="space-y-24">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                benefit.image === "left" ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Content */}
              <div className={benefit.image === "left" ? "lg:order-2" : ""}>
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-6">
                  <benefit.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                  {benefit.title}
                </h3>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  {benefit.description}
                </p>
                <ul className="space-y-3">
                  {benefit.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                      </div>
                      <span className="text-foreground">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Visual */}
              <div className={benefit.image === "left" ? "lg:order-1" : ""}>
                <div className="relative aspect-square bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl p-8 border border-primary/20">
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000000' fill-opacity='1' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
                    }} />
                  </div>
                  
                  {/* Icon Display */}
                  <div className="relative h-full flex items-center justify-center">
                    <div className="w-48 h-48 bg-card rounded-2xl shadow-2xl flex items-center justify-center border border-card-border">
                      <benefit.icon className="w-24 h-24 text-primary" strokeWidth={1.5} />
                    </div>
                  </div>

                  {/* Floating Stat */}
                  <div className="absolute -bottom-4 -right-4 bg-card border border-card-border rounded-xl p-4 shadow-xl">
                    <div className="text-3xl font-bold text-primary">
                      {index === 0 ? "60%" : index === 1 ? "10x" : index === 2 ? "100%" : "5x"}
                    </div>
                    <div className="text-xs text-muted-foreground whitespace-nowrap">
                      {index === 0 ? "Cost Savings" : index === 1 ? "Faster Scaling" : index === 2 ? "Compliant" : "Deploy Speed"}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
