import { Card } from "@/components/ui/card";
import { Trophy, Users, Code, Award } from "lucide-react";

const Achievements = () => {
  const achievements = [
    {
      icon: Trophy,
      title: "Top 5 Finalist",
      description: "Secured Top 5 position at CMRIT Hackathon among 100+ teams",
    },
    {
      icon: Users,
      title: "6+ Hackathons",
      description: "Participated in multiple prestigious hackathons across Bangalore",
    },
    {
      icon: Code,
      title: "AI/ML Projects",
      description: "Built multiple production-ready AI-powered applications",
    },
    {
      icon: Award,
      title: "Ideathon Winner",
      description: "Shortlisted twice after clearing competitive ideathon rounds",
    },
  ];

  return (
    <section id="achievements" className="py-20 px-6 bg-green-soft/30">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Achievements</h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => (
            <Card
              key={index}
              className="p-6 bg-card card-shadow border-none hover:card-shadow-hover transition-all duration-300 text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mx-auto mb-4">
                <achievement.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{achievement.title}</h3>
              <p className="text-sm text-muted-foreground">{achievement.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
