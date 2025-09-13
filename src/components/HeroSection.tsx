import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Brain, Users, Target, Zap } from "lucide-react";
import heroImage from "@/assets/hero-education.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-gradient-hero overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 bg-white rounded-full animate-float" />
        <div className="absolute top-40 right-32 w-24 h-24 bg-white rounded-full animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-white rounded-full animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-white space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Adaptive Learning
                <span className="block bg-gradient-accent bg-clip-text text-transparent">
                  Platform
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
                Personalized education that adapts to every student's unique learning style, pace, and needs.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="lg" className="text-lg">
                Start Learning Today
              </Button>
              <Button variant="outline" size="lg" className="text-lg border-white/30 text-white hover:bg-white/10">
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-accent">98%</div>
                <div className="text-white/80">Student Success</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent">2.5x</div>
                <div className="text-white/80">Faster Learning</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent">50K+</div>
                <div className="text-white/80">Active Students</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="bg-gradient-card rounded-2xl p-8 shadow-educational-lg">
              <img 
                src={heroImage} 
                alt="Students learning with adaptive technology"
                className="w-full h-auto rounded-xl"
              />
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
          {features.map((feature, index) => (
            <Card key={index} className="bg-white/10 backdrop-blur-sm border-white/20 text-white p-6 hover:bg-white/20 transition-smooth">
              <feature.icon className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-white/80">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

const features = [
  {
    icon: Brain,
    title: "AI-Powered",
    description: "Advanced algorithms adapt to your learning style in real-time."
  },
  {
    icon: Target,
    title: "Personalized Paths",
    description: "Custom learning journeys tailored to your goals and pace."
  },
  {
    icon: Users,
    title: "Expert Content",
    description: "Curriculum designed by education professionals and subject experts."
  },
  {
    icon: Zap,
    title: "Instant Feedback",
    description: "Get immediate guidance and explanations as you learn."
  }
];

export default HeroSection;