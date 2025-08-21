export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">About Nox Raven</h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Professional digital marketing team collaborating" 
              className="rounded-xl shadow-2xl"
            />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Mission & Approach</h3>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              At Nox Raven, we believe every business deserves a powerful digital presence that drives real growth. Our mission is to transform your digital landscape through cutting-edge website development and strategic local SEO optimization.
            </p>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              We're not just another digital agency—we're your long-term growth partners. Our results-driven approach combines technical excellence with creative innovation to deliver measurable outcomes that matter to your bottom line.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">15+</div>
                <div className="text-gray-600">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">98%</div>
                <div className="text-gray-600">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
