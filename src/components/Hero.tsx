import { Button } from "@/components/ui/button";
import { Github, Linkedin } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpg";

const Hero = () => {
  return (
    <section id="home" className="pt-32 pb-20 px-6">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Text */}
          <div className="space-y-6">
            <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-tight">
              Abhishek K
            </h1>
            <p className="text-xl md:text-2xl text-primary font-medium">
              Python Full Stack Developer • AI Enthusiast
            </p>
            <p className="text-lg text-muted-foreground max-w-xl">
              "Building Modern Full-Stack Applications and AI-Powered Solutions."
            </p>
            <div className="flex gap-4 pt-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-accent text-primary-foreground"
                onClick={() => window.open("https://github.com/Abhi-23-AK", "_blank")}
              >
                <Github className="mr-2 h-5 w-5" />
                GitHub
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-primary text-primary hover:bg-secondary"
                onClick={() => window.open("https://linkedin.com", "_blank")}
              >
                <Linkedin className="mr-2 h-5 w-5" />
                LinkedIn
              </Button>
            </div>
          </div>

          {/* Right side - Photo with green shapes */}
          <div className="relative">
            <div className="absolute -top-8 -right-8 w-64 h-64 green-shape rounded-full blur-3xl opacity-30"></div>
            <div className="absolute -bottom-8 -left-8 w-48 h-48 green-shape rounded-full blur-3xl opacity-20"></div>
            <div className="relative">
              <img
                src={profilePhoto}
                alt="Abhishek K"
                className="w-full max-w-md mx-auto rounded-[2.5rem] shadow-2xl relative z-10"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
