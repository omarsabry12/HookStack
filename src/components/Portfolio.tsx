import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

const Portfolio = () => {
  const projects = [
    {
      image: project1,
      title: "E-Commerce Platform",
      description: "Modern online shopping experience with seamless checkout and inventory management",
      category: "Web Development",
    },
    {
      image: project2,
      title: "FinTech Mobile App",
      description: "Secure banking application with intuitive interface and real-time transactions",
      category: "Mobile App",
    },
    {
      image: project3,
      title: "Brand Identity Design",
      description: "Complete brand overhaul including logo, guidelines, and marketing materials",
      category: "Branding",
    },
  ];

  return (
    <section id="portfolio" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <h2 className="text-3xl lg:text-5xl font-bold text-primary mb-6">
            Our <span className="text-accent">Portfolio</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Explore our latest projects and see how we've helped businesses achieve their digital goals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group overflow-hidden border-none shadow-card hover:shadow-hover transition-smooth animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover transition-smooth group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent opacity-0 group-hover:opacity-100 transition-smooth flex items-end justify-center pb-6">
                  <Button
                    variant="outline"
                    className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                  >
                    View Project
                    <ExternalLink className="ml-2" size={16} />
                  </Button>
                </div>
              </div>
              <div className="p-6">
                <span className="text-xs font-semibold text-accent uppercase tracking-wider">
                  {project.category}
                </span>
                <h3 className="text-xl font-bold text-primary mt-2 mb-3">
                  {project.title}
                </h3>
                <p className="text-muted-foreground">{project.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
