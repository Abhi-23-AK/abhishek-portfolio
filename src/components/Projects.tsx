import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "AI-Powered Cow Skin Disease Detection",
      description:
        "Advanced deep learning system using Inception V3 CNN model trained on 9000+ images for accurate detection and classification of cow skin diseases.",
      tech: ["CNN (Inception V3)", "Node.js", "Google Auth", "TensorFlow", "HTML/CSS/JS"],
      gradient: "from-green-400 to-emerald-500",
    },
    {
      title: "AI-Powered Eye Disease Detection",
      description:
        "Medical imaging AI system for early detection of eye diseases using deep learning models with Django backend and modern web interface.",
      tech: ["Python", "Django", "TensorFlow", "HTML/CSS/JS"],
      gradient: "from-emerald-400 to-teal-500",
    },
  ];

  return (
    <section id="projects" className="py-20 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Projects</h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground">
            AI-powered solutions making real-world impact
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="overflow-hidden card-shadow border-none hover:card-shadow-hover transition-all duration-300"
            >
              <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-4">{project.title}</h3>
                <p className="text-muted-foreground mb-6">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-secondary text-secondary-foreground text-sm rounded-full font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <Button variant="outline" className="border-primary text-primary hover:bg-secondary">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  View Project
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
