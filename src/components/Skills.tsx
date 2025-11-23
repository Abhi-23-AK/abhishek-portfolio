import { Card } from "@/components/ui/card";

const Skills = () => {
  const skills = [
    { name: "Python", icon: "🐍" },
    { name: "Django", icon: "🎯" },
    { name: "HTML", icon: "🌐" },
    { name: "CSS", icon: "🎨" },
    { name: "JavaScript", icon: "⚡" },
    { name: "SQL", icon: "🗄️" },
    { name: "TensorFlow", icon: "🤖" },
    { name: "Pandas", icon: "🐼" },
    { name: "NumPy", icon: "🔢" },
    { name: "Power BI", icon: "📊" },
    { name: "Tableau", icon: "📈" },
    { name: "GitHub", icon: "📦" },
    { name: "VS Code", icon: "💻" },
    { name: "Postman", icon: "📮" },
    { name: "Agile", icon: "🔄" },
  ];

  return (
    <section id="skills" className="py-20 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Skills</h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {skills.map((skill, index) => (
            <Card
              key={index}
              className="p-6 bg-card hover:bg-secondary hover:card-shadow-hover transition-all duration-300 card-shadow border-none text-center"
            >
              <div className="text-4xl mb-3">{skill.icon}</div>
              <p className="font-semibold text-foreground">{skill.name}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
