import { Linkedin, Github, Globe } from "lucide-react";
import team1 from "@/assets/team-1.jpg";
import team2 from "@/assets/team-2.jpg";
import team3 from "@/assets/team-3.jpg";
import team4 from "@/assets/team-4.jpg";

const Team = () => {
  const team = [
    {
      image: team1,
      name: "Michael Chen",
      position: "CEO & Founder",
      social: {
        linkedin: "#",
        github: "#",
        website: "#",
      },
    },
    {
      image: team2,
      name: "Sarah Williams",
      position: "Creative Director",
      social: {
        linkedin: "#",
        github: "#",
        website: "#",
      },
    },
    {
      image: team3,
      name: "David Rodriguez",
      position: "Lead Developer",
      social: {
        linkedin: "#",
        github: "#",
        website: "#",
      },
    },
    {
      image: team4,
      name: "Emily Taylor",
      position: "Marketing Manager",
      social: {
        linkedin: "#",
        github: "#",
        website: "#",
      },
    },
  ];

  return (
    <section id="team" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <h2 className="text-3xl lg:text-5xl font-bold text-primary mb-6">
            Meet Our <span className="text-accent">Team</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Our talented team of professionals is dedicated to bringing your vision to life with creativity and expertise.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className="group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden rounded-2xl shadow-card hover:shadow-hover transition-smooth">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-80 object-cover transition-smooth group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-smooth flex items-end justify-center pb-6">
                  <div className="flex space-x-4">
                    <a
                      href={member.social.linkedin}
                      className="w-10 h-10 rounded-full bg-primary-foreground flex items-center justify-center hover:bg-accent transition-smooth"
                      aria-label="LinkedIn"
                    >
                      <Linkedin size={18} className="text-primary" />
                    </a>
                    <a
                      href={member.social.github}
                      className="w-10 h-10 rounded-full bg-primary-foreground flex items-center justify-center hover:bg-accent transition-smooth"
                      aria-label="GitHub"
                    >
                      <Github size={18} className="text-primary" />
                    </a>
                    <a
                      href={member.social.website}
                      className="w-10 h-10 rounded-full bg-primary-foreground flex items-center justify-center hover:bg-accent transition-smooth"
                      aria-label="Website"
                    >
                      <Globe size={18} className="text-primary" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="mt-4 text-center">
                <h3 className="text-xl font-bold text-primary">{member.name}</h3>
                <p className="text-muted-foreground">{member.position}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
