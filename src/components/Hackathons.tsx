import hackathonTeam from "@/assets/hackathon-team.jpg";

const Hackathons = () => {
  const achievements = [
    "Participated in 6+ hackathons across Bangalore",
    "Cleared 2 ideathon rounds, advanced to offline hackathons",
    "Strong idea pitching, teamwork, and prototype development",
    "Recognized for AI + full-stack problem solving",
  ];

  return (
    <section id="hackathons" className="py-20 px-6 bg-green-soft/30">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Hackathons</h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Team Photo */}
          <div className="relative">
            <div className="absolute -top-8 -left-8 w-64 h-64 green-shape rounded-full blur-3xl opacity-20"></div>
            <div className="absolute -bottom-8 -right-8 w-48 h-48 green-shape rounded-full blur-3xl opacity-30"></div>
            <img
              src={hackathonTeam}
              alt="Hackathon Team"
              className="w-full rounded-[2rem] shadow-2xl relative z-10"
            />
          </div>

          {/* Right - Text */}
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-foreground">
              Competitive Innovation & Team Leadership
            </h3>
            <ul className="space-y-4">
              {achievements.map((achievement, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                  <p className="text-lg text-muted-foreground">{achievement}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hackathons;
