import { Target, Eye, Award, Users } from "lucide-react";
import aboutTeam from "@/assets/about-team.jpg";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To deliver innovative digital solutions that exceed expectations",
    },
    {
      icon: Eye,
      title: "Our Vision",
      description: "Becoming the leading digital agency trusted by global brands",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Committed to delivering high-quality work on every project",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Working closely with clients to bring their vision to life",
    },
  ];

  return (
    <section id="about" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="animate-fade-in">
            <img
              src={aboutTeam}
              alt="HookStack Team"
              className="rounded-2xl shadow-hover w-full h-auto"
            />
          </div>

          {/* Content */}
          <div className="animate-fade-in-up">
            <h2 className="text-3xl lg:text-5xl font-bold text-primary mb-6">
              About <span className="text-accent">HookStack</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Founded in 2015, HookStack is a creative digital agency passionate about crafting exceptional web experiences. We combine strategic thinking with cutting-edge technology to help businesses thrive in the digital landscape.
            </p>
            <p className="text-lg text-muted-foreground mb-10">
              Our multidisciplinary team of designers, developers, and strategists work collaboratively to deliver solutions that are not only beautiful but also functional and results-driven.
            </p>

            {/* Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-4 transition-smooth hover:translate-x-2"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                      <value.icon className="w-6 h-6 text-accent" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary mb-1">
                      {value.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
