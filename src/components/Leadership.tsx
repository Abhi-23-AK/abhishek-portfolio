import { Card } from "@/components/ui/card";
import { Users, Target, Award, TrendingUp } from "lucide-react";

const Leadership = () => {
  const responsibilities = [
    {
      icon: Users,
      title: "Team Lead of Code Catalyst",
      description: "Led a cross-functional team in developing innovative solutions",
    },
    {
      icon: Target,
      title: "Project Coordination",
      description: "Coordinated tasks, prototype development, and team presentations",
    },
    {
      icon: Award,
      title: "Top 5 at CMRIT",
      description: "Successfully led team to Top 5 finalist position at CMRIT Hackathon",
    },
    {
      icon: TrendingUp,
      title: "Technical Execution",
      description: "Managed full technical stack from concept to implementation",
    },
  ];

  return (
    <section id="leadership" className="py-20 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Leadership</h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground">
            Leading teams to build innovative solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {responsibilities.map((item, index) => (
            <Card
              key={index}
              className="p-8 bg-card card-shadow border-none hover:card-shadow-hover transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Leadership;
