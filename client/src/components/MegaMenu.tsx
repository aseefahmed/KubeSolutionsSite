import { useState } from "react";
import { 
  Boxes, 
  Cloud, 
  Cog, 
  FileText, 
  Users, 
  Building2, 
  Shield, 
  Zap,
  Database,
  Server,
  Network,
  GitBranch,
  BookOpen,
  GraduationCap,
  Newspaper,
  Calendar,
  Mail,
  Phone,
  MapPin
} from "lucide-react";

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MegaMenu({ isOpen, onClose }: MegaMenuProps) {
  if (!isOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40"
        onClick={onClose}
        data-testid="megamenu-overlay"
      />
      <div className="absolute top-full left-0 w-screen bg-card border-b border-card-border shadow-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-200">
        <div className="max-w-7xl mx-auto px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Solutions Column */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Boxes className="w-5 h-5 text-primary" />
                <h3 className="font-bold text-lg text-foreground">Solutions</h3>
              </div>
              <div className="space-y-4">
                <a href="#solutions" onClick={onClose} data-testid="link-kubernetes-management">
                  <div className="group rounded-md p-3 hover-elevate active-elevate-2 cursor-pointer">
                    <div className="flex items-start gap-3">
                      <Server className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-sm text-foreground mb-1">Kubernetes Management</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">Enterprise-grade K8s orchestration and automation</p>
                      </div>
                    </div>
                  </div>
                </a>
                <a href="#solutions" onClick={onClose} data-testid="link-container-orchestration">
                  <div className="group rounded-md p-3 hover-elevate active-elevate-2 cursor-pointer">
                    <div className="flex items-start gap-3">
                      <Boxes className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-sm text-foreground mb-1">Container Orchestration</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">Seamless deployment and scaling solutions</p>
                      </div>
                    </div>
                  </div>
                </a>
                <a href="#solutions" onClick={onClose} data-testid="link-cloud-migration">
                  <div className="group rounded-md p-3 hover-elevate active-elevate-2 cursor-pointer">
                    <div className="flex items-start gap-3">
                      <Cloud className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-sm text-foreground mb-1">Cloud Migration</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">Smooth transition to cloud-native infrastructure</p>
                      </div>
                    </div>
                  </div>
                </a>
                <a href="#solutions" onClick={onClose} data-testid="link-devops-consulting">
                  <div className="group rounded-md p-3 hover-elevate active-elevate-2 cursor-pointer">
                    <div className="flex items-start gap-3">
                      <Cog className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-sm text-foreground mb-1">DevOps Consulting</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">Expert guidance for CI/CD and automation</p>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            </div>

            {/* Services Column */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Zap className="w-5 h-5 text-primary" />
                <h3 className="font-bold text-lg text-foreground">Services</h3>
              </div>
              <div className="space-y-4">
                <a href="#services" onClick={onClose} data-testid="link-managed-services">
                  <div className="group rounded-md p-3 hover-elevate active-elevate-2 cursor-pointer">
                    <div className="flex items-start gap-3">
                      <Shield className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-sm text-foreground mb-1">Managed Services</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">24/7 monitoring and support for your infrastructure</p>
                      </div>
                    </div>
                  </div>
                </a>
                <a href="#services" onClick={onClose} data-testid="link-infrastructure-setup">
                  <div className="group rounded-md p-3 hover-elevate active-elevate-2 cursor-pointer">
                    <div className="flex items-start gap-3">
                      <Network className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-sm text-foreground mb-1">Infrastructure Setup</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">Custom infrastructure design and deployment</p>
                      </div>
                    </div>
                  </div>
                </a>
                <a href="#services" onClick={onClose} data-testid="link-security-compliance">
                  <div className="group rounded-md p-3 hover-elevate active-elevate-2 cursor-pointer">
                    <div className="flex items-start gap-3">
                      <Database className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-sm text-foreground mb-1">Security & Compliance</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">SOC 2 compliant security implementations</p>
                      </div>
                    </div>
                  </div>
                </a>
                <a href="#services" onClick={onClose} data-testid="link-performance-optimization">
                  <div className="group rounded-md p-3 hover-elevate active-elevate-2 cursor-pointer">
                    <div className="flex items-start gap-3">
                      <GitBranch className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-sm text-foreground mb-1">Performance Optimization</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">Fine-tune your containerized applications</p>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            </div>

            {/* Resources Column */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <BookOpen className="w-5 h-5 text-primary" />
                <h3 className="font-bold text-lg text-foreground">Resources</h3>
              </div>
              <div className="space-y-4">
                <a href="#resources" onClick={onClose} data-testid="link-documentation">
                  <div className="group rounded-md p-3 hover-elevate active-elevate-2 cursor-pointer">
                    <div className="flex items-start gap-3">
                      <FileText className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-sm text-foreground mb-1">Documentation</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">Comprehensive guides and API references</p>
                      </div>
                    </div>
                  </div>
                </a>
                <a href="#resources" onClick={onClose} data-testid="link-learning-center">
                  <div className="group rounded-md p-3 hover-elevate active-elevate-2 cursor-pointer">
                    <div className="flex items-start gap-3">
                      <GraduationCap className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-sm text-foreground mb-1">Learning Center</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">Tutorials and best practices for K8s</p>
                      </div>
                    </div>
                  </div>
                </a>
                <a href="#resources" onClick={onClose} data-testid="link-blog">
                  <div className="group rounded-md p-3 hover-elevate active-elevate-2 cursor-pointer">
                    <div className="flex items-start gap-3">
                      <Newspaper className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-sm text-foreground mb-1">Blog</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">Latest insights and industry trends</p>
                      </div>
                    </div>
                  </div>
                </a>
                <a href="#resources" onClick={onClose} data-testid="link-events">
                  <div className="group rounded-md p-3 hover-elevate active-elevate-2 cursor-pointer">
                    <div className="flex items-start gap-3">
                      <Calendar className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-sm text-foreground mb-1">Events & Webinars</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">Join our community events and workshops</p>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            </div>

            {/* Company Column */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Building2 className="w-5 h-5 text-primary" />
                <h3 className="font-bold text-lg text-foreground">Company</h3>
              </div>
              <div className="space-y-4">
                <a href="#about" onClick={onClose} data-testid="link-about">
                  <div className="group rounded-md p-3 hover-elevate active-elevate-2 cursor-pointer">
                    <div className="flex items-start gap-3">
                      <Users className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-sm text-foreground mb-1">About Us</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">Learn about our mission and values</p>
                      </div>
                    </div>
                  </div>
                </a>
                <a href="#contact" onClick={onClose} data-testid="link-contact">
                  <div className="group rounded-md p-3 hover-elevate active-elevate-2 cursor-pointer">
                    <div className="flex items-start gap-3">
                      <Mail className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-sm text-foreground mb-1">Contact Sales</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">Get in touch with our team</p>
                      </div>
                    </div>
                  </div>
                </a>
                <a href="#support" onClick={onClose} data-testid="link-support">
                  <div className="group rounded-md p-3 hover-elevate active-elevate-2 cursor-pointer">
                    <div className="flex items-start gap-3">
                      <Phone className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-sm text-foreground mb-1">Support</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">24/7 technical assistance available</p>
                      </div>
                    </div>
                  </div>
                </a>
                <a href="#careers" onClick={onClose} data-testid="link-careers">
                  <div className="group rounded-md p-3 hover-elevate active-elevate-2 cursor-pointer">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-sm text-foreground mb-1">Careers</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">Join our growing team</p>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom CTA Section */}
          <div className="mt-12 pt-8 border-t border-border">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <h4 className="font-bold text-foreground mb-2">Ready to transform your infrastructure?</h4>
                <p className="text-sm text-muted-foreground">Schedule a demo to see how CloudScale can help your business</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href="#contact" onClick={onClose} data-testid="link-megamenu-schedule-demo">
                  <button className="px-6 py-2.5 bg-primary text-primary-foreground rounded-md font-semibold hover-elevate active-elevate-2 border border-primary-border" data-testid="button-megamenu-schedule-demo">
                    Schedule Demo
                  </button>
                </a>
                <a href="#contact" onClick={onClose} data-testid="link-megamenu-contact-sales">
                  <button className="px-6 py-2.5 bg-background border border-border text-foreground rounded-md font-semibold hover-elevate active-elevate-2" data-testid="button-megamenu-contact-sales">
                    Contact Sales
                  </button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
