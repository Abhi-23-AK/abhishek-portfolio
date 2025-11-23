import { Card } from "@/components/ui/card";

const GitHub = () => {
  const username = "Abhi-23-AK";

  const statsCards = [
    {
      title: "GitHub Stats",
      src: `https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=buefy`,
    },
    {
      title: "GitHub Streak",
      src: `https://github-readme-streak-stats.herokuapp.com/?user=${username}&theme=buefy`,
    },
    {
      title: "Top Languages",
      src: `https://github-readme-stats.vercel.app/api/top-langs/?username=${username}&layout=compact&theme=buefy`,
    },
    {
      title: "GitHub Trophies",
      src: `https://github-profile-trophy.vercel.app/?username=${username}&theme=flat&margin-w=10`,
    },
    {
      title: "Profile Summary",
      src: `https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=${username}&theme=github`,
    },
    {
      title: "Contribution Graph",
      src: `https://github-readme-activity-graph.vercel.app/graph?username=${username}&theme=github`,
    },
  ];

  return (
    <section id="github" className="py-20 px-6 bg-green-soft/30">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">GitHub Showcase</h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground">
            My open-source contributions and coding activity
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {statsCards.map((stat, index) => (
            <Card
              key={index}
              className="p-6 bg-card card-shadow border-none hover:card-shadow-hover transition-all duration-300"
            >
              <h3 className="text-xl font-bold text-foreground mb-4">{stat.title}</h3>
              <div className="flex items-center justify-center">
                <img src={stat.src} alt={stat.title} className="w-full" />
              </div>
            </Card>
          ))}
        </div>

        <Card className="p-6 bg-card card-shadow border-none">
          <h3 className="text-xl font-bold text-foreground mb-4">Tech Stack</h3>
          <div className="flex items-center justify-center">
            <img
              src="https://skillicons.dev/icons?i=python,django,react,js,html,css,git,github,linux,vscode"
              alt="Tech Stack"
            />
          </div>
        </Card>
      </div>
    </section>
  );
};

export default GitHub;
