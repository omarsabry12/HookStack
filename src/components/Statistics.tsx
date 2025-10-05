import { Briefcase, Users, Award, TrendingUp } from "lucide-react";

const Statistics = () => {
  const stats = [
    {
      icon: Briefcase,
      number: "120+",
      label: "Projects Completed",
    },
    {
      icon: Users,
      number: "80+",
      label: "Happy Clients",
    },
    {
      icon: TrendingUp,
      number: "10+",
      label: "Years of Experience",
    },
    {
      icon: Award,
      number: "5",
      label: "Awards Won",
    },
  ];

  return (
    <section className="py-20 lg:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-accent/20 mb-4 transition-bounce hover:scale-110">
                <stat.icon className="w-8 h-8 lg:w-10 lg:h-10 text-accent" />
              </div>
              <div className="text-3xl lg:text-5xl font-bold mb-2 text-accent">
                {stat.number}
              </div>
              <div className="text-sm lg:text-base text-primary-foreground/80 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
