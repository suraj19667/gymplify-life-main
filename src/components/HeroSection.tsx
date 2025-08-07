import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Dumbbell, TrendingUp, Users } from "lucide-react";

const HeroSection = () => {
  const stats = [
    { icon: Users, label: "Active Members", value: "2,500+" },
    { icon: Dumbbell, label: "Equipment Items", value: "150+" },
    { icon: TrendingUp, label: "Success Rate", value: "95%" },
  ];

  return (
    <section id="home" className="gym-hero-section min-h-screen flex items-center pt-16">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Hero Content */}
          <div className="space-y-8 animate-gym-slide-up">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                Transform Your
                <span className="block gym-text-gradient">Fitness Journey</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl">
                Join the ultimate gym management experience. Track your progress, 
                manage memberships, and achieve your fitness goals with our comprehensive platform.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="gym" size="lg" className="text-lg px-8 py-4">
                Get Started Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 py-4 border-primary/30 hover:border-primary">
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <stat.icon className="h-8 w-8 text-primary mx-auto mb-2 animate-gym-pulse" />
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative">
            <div className="gym-card p-8 rounded-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent"></div>
              <div className="relative z-10">
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold">Management Dashboard</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-background/50 rounded-lg">
                      <span>Active Members</span>
                      <span className="text-primary font-bold">2,487</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-background/50 rounded-lg">
                      <span>Monthly Revenue</span>
                      <span className="text-success font-bold">$24,750</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-background/50 rounded-lg">
                      <span>Equipment Status</span>
                      <span className="text-warning font-bold">98% Active</span>
                    </div>
                  </div>
                  <Button variant="gym" className="w-full">
                    Access Dashboard
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;