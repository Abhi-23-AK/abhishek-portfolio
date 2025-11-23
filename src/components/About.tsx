import { Card } from "@/components/ui/card";
import { Code, Lightbulb, Trophy } from "lucide-react";

const About = () => {
  const cards = [
    {
      icon: Code,
      title: "Full Stack Developer",
      description: "Building robust applications with Django and modern web technologies",
    },
    {
      icon: Lightbulb,
      title: "AI Solutions",
      description: "Creating intelligent systems with TensorFlow and machine learning",
    },
    {
      icon: Trophy,
      title: "Hackathon Winner",
      description: "Top 5 finalist with 6+ hackathons participated",
    },
  ];

  return (
    <section id="about" className="py-20 px-6 bg-green-soft/30">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">About Me</h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            I'm a final-year Information Science Engineering student with hands-on experience in
            Python Full Stack Development, Django, and AI-based solutions. I've built multiple
            real-world applications and participated in 6+ hackathons. I enjoy creating impactful
            solutions that merge full-stack engineering and AI.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {cards.map((card, index) => (
            <Card
              key={index}
              className="p-8 bg-card hover:card-shadow-hover transition-all duration-300 card-shadow border-none"
            >
              <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-6">
                <card.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{card.title}</h3>
              <p className="text-muted-foreground">{card.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
