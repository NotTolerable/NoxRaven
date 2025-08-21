import { DollarSign, TrendingUp, MessageCircle, Settings } from "lucide-react";

export default function WhyChooseSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Why Choose Nox Raven?</h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center group">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary transition-colors">
              <DollarSign className="h-8 w-8 text-primary group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Transparent Pricing</h3>
            <p className="text-gray-600">
              No hidden fees or surprise costs. You know exactly what you're paying for upfront.
            </p>
          </div>
          
          <div className="text-center group">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary transition-colors">
              <TrendingUp className="h-8 w-8 text-primary group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">ROI-Focused Strategies</h3>
            <p className="text-gray-600">
              Every decision we make is driven by measurable results and return on investment.
            </p>
          </div>
          
          <div className="text-center group">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary transition-colors">
              <MessageCircle className="h-8 w-8 text-primary group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Fast Communication</h3>
            <p className="text-gray-600">
              Quick response times and clear communication throughout your project journey.
            </p>
          </div>
          
          <div className="text-center group">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary transition-colors">
              <Settings className="h-8 w-8 text-primary group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Technical Excellence</h3>
            <p className="text-gray-600">
              Cutting-edge technology and best practices ensure your website performs flawlessly.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
