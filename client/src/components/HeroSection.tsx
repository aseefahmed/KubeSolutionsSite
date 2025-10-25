import { ArrowRight, Shield, Clock, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-background to-card">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <div className="text-center lg:text-left">
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full mb-8">
              <Shield className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Enterprise-Grade Solutions</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground mb-6 leading-tight">
              Kubernetes & Container Solutions
              <span className="block text-primary mt-2">Built for SMBs</span>
            </h1>

            {/* Subheading */}
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Transform your infrastructure with enterprise-grade container orchestration. 
              Simplified management, automated scaling, and 24/7 support designed specifically for growing businesses.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <a href="#contact" data-testid="link-hero-get-started">
                <Button size="lg" className="text-base px-8" data-testid="button-hero-get-started">
                  Get Started
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </a>
              <a href="#solutions" data-testid="link-hero-view-solutions">
                <Button size="lg" variant="outline" className="text-base px-8" data-testid="button-hero-view-solutions">
                  View Solutions
                </Button>
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 sm:gap-8 pt-8 border-t border-border">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                <span className="text-sm font-semibold text-foreground">SOC 2 Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                <span className="text-sm font-semibold text-foreground">99.9% Uptime</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-primary" />
                <span className="text-sm font-semibold text-foreground">24/7 Support</span>
              </div>
            </div>
          </div>

          {/* Right Column - Visual */}
          <div className="relative hidden lg:block">
            <div className="relative aspect-square max-w-xl mx-auto">
              {/* Animated Container Nodes */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-full h-full">
                  {/* Central Node */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-primary rounded-2xl flex items-center justify-center shadow-2xl animate-pulse">
                    <div className="w-16 h-16 bg-primary-foreground rounded-lg opacity-30" />
                  </div>
                  
                  {/* Orbiting Nodes */}
                  {[0, 1, 2, 3, 4, 5].map((i) => {
                    const angle = (i * 60) * (Math.PI / 180);
                    const radius = 180;
                    const x = Math.cos(angle) * radius;
                    const y = Math.sin(angle) * radius;
                    
                    return (
                      <div
                        key={i}
                        className="absolute top-1/2 left-1/2 w-16 h-16 bg-card border-2 border-primary/30 rounded-xl shadow-lg"
                        style={{
                          transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                          animationDelay: `${i * 0.1}s`
                        }}
                      >
                        <div className="w-full h-full bg-primary/5 rounded-lg" />
                      </div>
                    );
                  })}

                  {/* Connection Lines */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ overflow: 'visible' }}>
                    {[0, 1, 2, 3, 4, 5].map((i) => {
                      const angle = (i * 60) * (Math.PI / 180);
                      const radius = 180;
                      const x1 = '50%';
                      const y1 = '50%';
                      const x2 = `calc(50% + ${Math.cos(angle) * radius}px)`;
                      const y2 = `calc(50% + ${Math.sin(angle) * radius}px)`;
                      
                      return (
                        <line
                          key={i}
                          x1={x1}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          stroke="hsl(var(--primary))"
                          strokeWidth="2"
                          strokeOpacity="0.2"
                          strokeDasharray="4 4"
                        />
                      );
                    })}
                  </svg>
                </div>
              </div>

              {/* Floating Stats */}
              <div className="absolute -top-4 -right-4 bg-card border border-card-border rounded-xl p-4 shadow-lg">
                <div className="text-2xl font-bold text-primary">500+</div>
                <div className="text-xs text-muted-foreground">Deployments</div>
              </div>
              
              <div className="absolute -bottom-4 -left-4 bg-card border border-card-border rounded-xl p-4 shadow-lg">
                <div className="text-2xl font-bold text-primary">99.9%</div>
                <div className="text-xs text-muted-foreground">Uptime SLA</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
