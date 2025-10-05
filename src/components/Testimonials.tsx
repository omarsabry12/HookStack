import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import client1 from "@/assets/client-1.jpg";
import client2 from "@/assets/client-2.jpg";
import client3 from "@/assets/client-3.jpg";

const Testimonials = () => {
  const testimonials = [
    {
      image: client1,
      name: "Robert Johnson",
      position: "CEO, TechVision Inc",
      quote: "HookStack transformed our digital presence completely. Their attention to detail and commitment to excellence is unmatched. Highly recommend!",
      rating: 5,
    },
    {
      image: client2,
      name: "Amanda Davis",
      position: "Founder, StyleHub",
      quote: "Working with HookStack was an absolute pleasure. They understood our vision and delivered beyond expectations. Our sales increased by 150%!",
      rating: 5,
    },
    {
      image: client3,
      name: "James Wilson",
      position: "CTO, FinanceFlow",
      quote: "The team's technical expertise and creative approach helped us launch our product successfully. Professional, responsive, and incredibly talented.",
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-20 lg:py-32 bg-[#FAFBFD]">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <h2 className="text-3xl lg:text-5xl font-bold text-primary mb-6">
            Client <span className="text-accent">Testimonials</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Don't just take our word for it. Here's what our clients have to say about working with us.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="border-none shadow-card hover:shadow-hover transition-smooth animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-bold text-primary">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.position}
                    </p>
                  </div>
                </div>
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-accent text-accent"
                    />
                  ))}
                </div>
                <p className="text-muted-foreground italic">
                  "{testimonial.quote}"
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
