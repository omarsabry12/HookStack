import { Code, Smartphone, Palette, Layout, TrendingUp, Sparkles } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      icon: Code,
      title: "Web Development",
      description: "Custom websites and web applications built with modern technologies for optimal performance and user experience.",
    },
    {
      icon: Smartphone,
      title: "Mobile Apps",
      description: "Native and cross-platform mobile applications that deliver seamless experiences on iOS and Android devices.",
    },
    {
      icon: Palette,
      title: "Branding",
      description: "Comprehensive brand identity design including logos, color schemes, and brand guidelines that make you stand out.",
    },
    {
      icon: Layout,
      title: "UI/UX Design",
      description: "User-centered design solutions that combine aesthetics with functionality to create intuitive digital experiences.",
    },
    {
      icon: TrendingUp,
      title: "SEO & Marketing",
      description: "Strategic digital marketing and SEO optimization to increase visibility and drive meaningful traffic to your business.",
    },
    {
      icon: Sparkles,
      title: "Digital Strategy",
      description: "Data-driven strategies and consulting to help you navigate the digital landscape and achieve your business goals.",
    },
  ];

  return (
    <section id="services" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <h2 className="text-3xl lg:text-5xl font-bold text-primary mb-6">
            Our <span className="text-accent">Services</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            We offer comprehensive digital solutions tailored to your unique needs, helping your business succeed in the digital age.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="border-none shadow-card hover:shadow-hover transition-smooth hover:-translate-y-2 bg-card animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="flex ">
                  <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-4 transition-bounce hover:scale-110">
                    <service.icon className="w-8 h-8 text-primary" />
                  </div>
                </div>

                <CardTitle className="text-xl font-bold text-primary mb-3">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-base text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
