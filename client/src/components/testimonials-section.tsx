import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Sarah Foster",
      role: "Restaurant Owner",
      initials: "SF",
      content: "Nox Raven transformed our online presence completely. Our website traffic increased by 300% and we're getting more reservations than ever. Their local SEO work is phenomenal!"
    },
    {
      name: "Michael Johnson",
      role: "Law Firm Partner",
      initials: "MJ",
      content: "Professional, responsive, and results-driven. The team at Nox Raven delivered exactly what they promised. Our firm now ranks #1 for key local searches."
    },
    {
      name: "Emily Parker",
      role: "Retail Business Owner",
      initials: "EP",
      content: "Outstanding work from start to finish. The new website not only looks amazing but has significantly increased our online sales. Highly recommend!"
    }
  ];

  return (
    <section className="py-20 bg-off-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-white shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold">{testimonial.initials}</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-gray-600 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 italic">"{testimonial.content}"</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
