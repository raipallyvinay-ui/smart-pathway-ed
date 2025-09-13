import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Target, Calendar, Award } from "lucide-react";

const ProgressDashboard = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Track Your Learning Journey
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real-time insights into your progress, strengths, and areas for improvement.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Progress Card */}
          <Card className="lg:col-span-2 p-8 bg-gradient-card border-0 shadow-educational-md">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold text-foreground">Weekly Progress</h3>
                <Badge className="bg-success text-success-foreground">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  +12% this week
                </Badge>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {weeklyStats.map((stat, index) => (
                  <div key={index} className="text-center space-y-2">
                    <div className="text-3xl font-bold text-primary">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                    <Progress value={stat.percentage} className="h-2" />
                  </div>
                ))}
              </div>

              {/* Subject Progress */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-foreground">Subject Mastery</h4>
                {subjectProgress.map((subject, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-foreground">{subject.name}</span>
                      <span className="text-sm text-primary font-bold">{subject.progress}%</span>
                    </div>
                    <Progress value={subject.progress} className="h-2" />
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Side Stats */}
          <div className="space-y-6">
            {sideStats.map((stat, index) => (
              <Card key={index} className="p-6 bg-gradient-card border-0 shadow-educational-sm hover:shadow-educational-md transition-smooth">
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-full ${stat.iconBg}`}>
                    <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                </div>
              </Card>
            ))}

            {/* Achievements */}
            <Card className="p-6 bg-gradient-accent border-0 text-white">
              <div className="text-center space-y-4">
                <Award className="w-12 h-12 mx-auto" />
                <div>
                  <div className="text-2xl font-bold">Level 7</div>
                  <div className="text-accent-foreground/80">Learning Explorer</div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm">Next level in 2 lessons</div>
                  <Progress value={80} className="h-2 bg-white/20" />
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

const weeklyStats = [
  { value: "24", label: "Lessons Completed", percentage: 85 },
  { value: "18h", label: "Study Time", percentage: 72 },
  { value: "92%", label: "Accuracy Rate", percentage: 92 }
];

const subjectProgress = [
  { name: "Mathematics", progress: 85 },
  { name: "Science", progress: 72 },
  { name: "Languages", progress: 64 },
  { name: "History", progress: 58 }
];

const sideStats = [
  {
    icon: Target,
    value: "15",
    label: "Daily Streak",
    iconBg: "bg-primary/10",
    iconColor: "text-primary"
  },
  {
    icon: Calendar,
    value: "3",
    label: "Goals This Month",
    iconBg: "bg-secondary/10",
    iconColor: "text-secondary"
  },
  {
    icon: TrendingUp,
    value: "2.5x",
    label: "Learning Speed",
    iconBg: "bg-success/10",
    iconColor: "text-success"
  }
];

export default ProgressDashboard;