import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import SubjectCard from "@/components/SubjectCard";
import ProgressDashboard from "@/components/ProgressDashboard";
import AdaptiveQuiz from "@/components/AdaptiveQuiz";
import mathIcon from "@/assets/math-icon.jpg";
import scienceIcon from "@/assets/science-icon.jpg";
import languageIcon from "@/assets/language-icon.jpg";

const subjects = [
  {
    title: "Mathematics",
    description: "Master algebra, geometry, calculus, and more with AI-guided lessons that adapt to your learning pace.",
    image: mathIcon,
    progress: 65,
    totalLessons: 48,
    completedLessons: 31,
    difficulty: 'Intermediate' as const,
    estimatedTime: "3-4 months",
    studentCount: 12500,
    achievements: 8
  },
  {
    title: "Science",
    description: "Explore physics, chemistry, and biology through interactive experiments and personalized study paths.",
    image: scienceIcon,
    progress: 42,
    totalLessons: 52,
    completedLessons: 22,
    difficulty: 'Beginner' as const,
    estimatedTime: "4-5 months",
    studentCount: 9800,
    achievements: 5
  },
  {
    title: "Languages",
    description: "Learn new languages with AI-powered conversation practice and adaptive vocabulary building.",
    image: languageIcon,
    progress: 78,
    totalLessons: 36,
    completedLessons: 28,
    difficulty: 'Advanced' as const,
    estimatedTime: "2-3 months",
    studentCount: 15600,
    achievements: 12
  }
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main>
        <HeroSection />
        
        {/* Subjects Section */}
        <section id="courses" className="py-20 bg-background">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-4">
                Choose Your Learning Path
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Our AI adapts to your learning style and creates personalized pathways for optimal progress.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {subjects.map((subject, index) => (
                <SubjectCard key={index} {...subject} />
              ))}
            </div>
          </div>
        </section>

        <ProgressDashboard />
        <AdaptiveQuiz />
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <span className="text-primary font-bold">AL</span>
            </div>
            <span className="text-xl font-bold">AdaptLearn</span>
          </div>
          <p className="text-primary-foreground/80">
            © 2024 AdaptLearn. Personalizing education through adaptive technology.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
