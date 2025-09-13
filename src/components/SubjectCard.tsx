import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Clock, Trophy, Users } from "lucide-react";

interface SubjectCardProps {
  title: string;
  description: string;
  image: string;
  progress: number;
  totalLessons: number;
  completedLessons: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedTime: string;
  studentCount: number;
  achievements: number;
}

const SubjectCard = ({
  title,
  description,
  image,
  progress,
  totalLessons,
  completedLessons,
  difficulty,
  estimatedTime,
  studentCount,
  achievements
}: SubjectCardProps) => {
  const getDifficultyColor = (level: string) => {
    switch (level) {
      case 'Beginner': return 'bg-success text-success-foreground';
      case 'Intermediate': return 'bg-warning text-warning-foreground';
      case 'Advanced': return 'bg-destructive text-destructive-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <Card className="group hover:shadow-educational-lg transition-smooth overflow-hidden bg-gradient-card border-0">
      {/* Subject Image */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
        />
        <div className="absolute top-4 left-4">
          <Badge className={getDifficultyColor(difficulty)}>
            {difficulty}
          </Badge>
        </div>
        <div className="absolute top-4 right-4">
          <Badge variant="outline" className="bg-white/90 text-primary border-white/50">
            {achievements} 🏆
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        <div>
          <h3 className="text-2xl font-bold text-foreground mb-2">{title}</h3>
          <p className="text-muted-foreground leading-relaxed">{description}</p>
        </div>

        {/* Progress Section */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-foreground">
              Progress: {completedLessons}/{totalLessons} lessons
            </span>
            <span className="text-sm font-bold text-primary">{progress}%</span>
          </div>
          <Progress value={progress} className="h-2 bg-muted">
            <div 
              className="h-full bg-gradient-primary rounded-full transition-all duration-500 animate-progress" 
              style={{ width: `${progress}%` }}
            />
          </Progress>
        </div>

        {/* Meta Information */}
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{estimatedTime}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{studentCount.toLocaleString()} students</span>
          </div>
        </div>

        {/* Action Button */}
        <Button 
          variant={progress > 0 ? "educational" : "hero"} 
          className="w-full mt-4"
          size="lg"
        >
          {progress > 0 ? 'Continue Learning' : 'Start Learning'}
        </Button>
      </div>
    </Card>
  );
};

export default SubjectCard;