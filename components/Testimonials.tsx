export default function Testimonials() {
  return (
    <section className="py-24 md:py-32 px-4 md:px-6 lg:px-8 bg-gradient-to-br from-gray-50 via-white to-blue-50/30 relative overflow-hidden">
  {/* Subtle background decoration */}
  <div className="absolute inset-0 opacity-30">
    <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl"></div>
    <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl"></div>
  </div>

  <div className="max-w-7xl mx-auto relative z-10">
    {/* Section Header */}
    <div className="text-center mb-16 md:mb-20">
      <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-6">
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
        Client Success Stories
      </div>
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
        Trusted by Industry Leaders
      </h2>
      <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
        Don't just take our word for it. See how we've helped businesses transform their creative vision into reality.
      </p>
    </div>

    {/* Testimonials Grid */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
      
      {/* Testimonial 1 */}
      <div className="bg-white p-8 md:p-10 lg:p-12 rounded-2xl border border-gray-200 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group">
        <div className="flex items-center gap-4 mb-4">
          <img 
            src="https://cdn.pixabay.com/photo/2021/06/11/12/26/woman-6328478_1280.jpg"
            alt="Sarah Chen"
            className="w-16 h-16 rounded-full object-cover ring-4 ring-blue-100 group-hover:ring-blue-200 transition-all"
          />
          <div>
            <div className="flex gap-1 text-yellow-400 text-lg mb-1">
              ⭐⭐⭐⭐⭐
            </div>
            <div className="text-xs text-gray-500 font-medium">5.0 out of 5</div>
          </div>
        </div>
        
        <blockquote className="text-base md:text-lg text-gray-700 leading-relaxed mb-6">
          "Catalyst Creative redesigned our entire brand identity and increased our website conversions by 47% in just three months. Their strategic approach to visual storytelling completely transformed how customers perceive our business."
        </blockquote>
        
        <div className="pt-6 border-t border-gray-100">
          <div className="font-bold text-gray-900 text-lg">Sarah Chen</div>
          <div className="text-sm text-gray-600 mt-1">VP of Marketing</div>
          <div className="text-sm text-gray-500">TechFlow Solutions</div>
        </div>
      </div>

      {/* Testimonial 2 */}
      <div className="bg-white p-8 md:p-10 lg:p-12 rounded-2xl border border-gray-200 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group">
        <div className="flex items-center gap-4 mb-4">
          <img 
            src="https://cdn.pixabay.com/photo/2019/11/03/05/11/portrait-4598664_1280.jpg"
            alt="Marcus Rodriguez"
            className="w-16 h-16 rounded-full object-cover ring-4 ring-teal-100 group-hover:ring-teal-200 transition-all"
          />
          <div>
            <div className="flex gap-1 text-yellow-400 text-lg mb-1">
              ⭐⭐⭐⭐⭐
            </div>
            <div className="text-xs text-gray-500 font-medium">5.0 out of 5</div>
          </div>
        </div>
        
        <blockquote className="text-base md:text-lg text-gray-700 leading-relaxed mb-6">
          "We needed a complete digital overhaul and Catalyst delivered beyond expectations. They built us a custom CMS that reduced our content publishing time from 2 hours to 15 minutes. The ROI was immediate and measurable."
        </blockquote>
        
        <div className="pt-6 border-t border-gray-100">
          <div className="font-bold text-gray-900 text-lg">Marcus Rodriguez</div>
          <div className="text-sm text-gray-600 mt-1">Founder & CEO</div>
          <div className="text-sm text-gray-500">Elevate Media Group</div>
        </div>
      </div>

      {/* Testimonial 3 */}
      <div className="bg-white p-8 md:p-10 lg:p-12 rounded-2xl border border-gray-200 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group">
        <div className="flex items-center gap-4 mb-4">
          <img 
            src="https://cdn.pixabay.com/photo/2021/01/04/10/37/icon-5887126_1280.jpg"
            alt="Emily Thompson"
            className="w-16 h-16 rounded-full object-cover ring-4 ring-blue-100 group-hover:ring-blue-200 transition-all"
          />
          <div>
            <div className="flex gap-1 text-yellow-400 text-lg mb-1">
              ⭐⭐⭐⭐⭐
            </div>
            <div className="text-xs text-gray-500 font-medium">5.0 out of 5</div>
          </div>
        </div>
        
        <blockquote className="text-base md:text-lg text-gray-700 leading-relaxed mb-6">
          "Their creative team produced a video campaign that generated 2.3 million views and directly led to a 65% increase in qualified leads. The attention to detail and understanding of our target audience was exceptional."
        </blockquote>
        
        <div className="pt-6 border-t border-gray-100">
          <div className="font-bold text-gray-900 text-lg">Emily Thompson</div>
          <div className="text-sm text-gray-600 mt-1">Chief Brand Officer</div>
          <div className="text-sm text-gray-500">Horizon Ventures</div>
        </div>
      </div>

      {/* Testimonial 4 */}
      <div className="bg-white p-8 md:p-10 lg:p-12 rounded-2xl border border-gray-200 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group">
        <div className="flex items-center gap-4 mb-4">
          <img 
            src="https://cdn.pixabay.com/photo/2020/09/18/19/27/laptop-5582775_1280.jpg"
            alt="David Park"
            className="w-16 h-16 rounded-full object-cover ring-4 ring-teal-100 group-hover:ring-teal-200 transition-all"
          />
          <div>
            <div className="flex gap-1 text-yellow-400 text-lg mb-1">
              ⭐⭐⭐⭐⭐
            </div>
            <div className="text-xs text-gray-500 font-medium">5.0 out of 5</div>
          </div>
        </div>
        
        <blockquote className="text-base md:text-lg text-gray-700 leading-relaxed mb-6">
          "Working with Catalyst was a game-changer for our product launch. They created an interactive experience that increased our demo requests by 89% and helped us close our Series A funding round ahead of schedule."
        </blockquote>
        
        <div className="pt-6 border-t border-gray-100">
          <div className="font-bold text-gray-900 text-lg">David Park</div>
          <div className="text-sm text-gray-600 mt-1">Head of Product</div>
          <div className="text-sm text-gray-500">Quantum Analytics</div>
        </div>
      </div>

      {/* Testimonial 5 */}
      <div className="bg-white p-8 md:p-10 lg:p-12 rounded-2xl border border-gray-200 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group">
        <div className="flex items-center gap-4 mb-4">
          <img 
            src="https://cdn.pixabay.com/photo/2021/02/12/07/03/icon-6007530_1280.jpg"
            alt="Jennifer Walsh"
            className="w-16 h-16 rounded-full object-cover ring-4 ring-blue-100 group-hover:ring-blue-200 transition-all"
          />
          <div>
            <div className="flex gap-1 text-yellow-400 text-lg mb-1">
              ⭐⭐⭐⭐⭐
            </div>
            <div className="text-xs text-gray-500 font-medium">5.0 out of 5</div>
          </div>
        </div>
        
        <blockquote className="text-base md:text-lg text-gray-700 leading-relaxed mb-6">
          "The mobile app they designed for us achieved 4.8 stars on the App Store within the first month. User engagement increased by 156% and our customer retention rate jumped from 42% to 78%. Absolutely phenomenal work."
        </blockquote>
        
        <div className="pt-6 border-t border-gray-100">
          <div className="font-bold text-gray-900 text-lg">Jennifer Walsh</div>
          <div className="text-sm text-gray-600 mt-1">Director of Digital Strategy</div>
          <div className="text-sm text-gray-500">Nexus Retail Group</div>
        </div>
      </div>

      {/* Testimonial 6 */}
      <div className="bg-white p-8 md:p-10 lg:p-12 rounded-2xl border border-gray-200 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group">
        <div className="flex items-center gap-4 mb-4">
          <img 
            src="https://cdn.pixabay.com/photo/2019/02/11/20/20/woman-3990680_1280.jpg"
            alt="Alex Morrison"
            className="w-16 h-16 rounded-full object-cover ring-4 ring-teal-100 group-hover:ring-teal-200 transition-all"
          />
          <div>
            <div className="flex gap-1 text-yellow-400 text-lg mb-1">
              ⭐⭐⭐⭐⭐
            </div>
            <div className="text-xs text-gray-500 font-medium">5.0 out of 5</div>
          </div>
        </div>
        
        <blockquote className="text-base md:text-lg text-gray-700 leading-relaxed mb-6">
          "Catalyst transformed our outdated website into a modern, conversion-focused platform. Our bounce rate dropped by 52% and average session duration tripled. The data-driven approach they took made all the difference."
        </blockquote>
        
        <div className="pt-6 border-t border-gray-100">
          <div className="font-bold text-gray-900 text-lg">Alex Morrison</div>
          <div className="text-sm text-gray-600 mt-1">Operations Manager</div>
          <div className="text-sm text-gray-500">Summit Consulting Partners</div>
        </div>
      </div>

    </div>

    {/* Bottom CTA */}
    <div className="text-center mt-16 md:mt-20">
      <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-gradient-to-r from-blue-600 to-teal-600 text-white px-8 py-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
        <div className="text-left">
          <div className="font-bold text-xl mb-1">Ready to join them?</div>
          <div className="text-blue-100 text-sm">Let's create something extraordinary together</div>
        </div>
        <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors whitespace-nowrap">
          Start Your Project
        </button>
      </div>
    </div>
  </div>
</section>
  );
}