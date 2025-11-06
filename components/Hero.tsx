export default function Hero() {
  return (
    <section className="relative min-h-screen bg-slate-900 overflow-hidden">
  {/* Animated background elements */}
  <div className="absolute inset-0 overflow-hidden">
    <div className="absolute top-20 left-10 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl animate-pulse"></div>
    <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-3xl"></div>
  </div>

  {/* Diagonal split design */}
  <div className="relative min-h-screen flex items-center">
    <div className="container mx-auto px-4 md:px-6 lg:px-8 py-24 md:py-32">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        
        {/* Left content */}
        <div className="relative z-10 animate-fade-in">
          {/* Trust badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 border border-teal-500/20 rounded-full mb-8 backdrop-blur-sm">
            <svg className="w-5 h-5 text-teal-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-sm font-medium text-teal-400">Award-Winning Creative Agency</span>
          </div>

          {/* Main headline */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 md:mb-8 max-w-4xl">
            We Turn Bold Ideas Into
            <span className="block mt-2 bg-gradient-to-r from-teal-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Unforgettable Brands
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl lg:text-2xl text-gray-300 mb-8 md:mb-10 max-w-2xl leading-relaxed">
            From strategy to execution, we craft compelling brand experiences that captivate audiences and drive measurable results for forward-thinking companies.
          </p>

          {/* Key benefits */}
          <div className="flex flex-col gap-3 mb-8 md:mb-10">
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0 w-6 h-6 bg-teal-500/20 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-gray-300 text-base md:text-lg">Full-service creative studio with 50+ industry awards</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0 w-6 h-6 bg-teal-500/20 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-gray-300 text-base md:text-lg">Collaborative process with transparent communication</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0 w-6 h-6 bg-teal-500/20 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-gray-300 text-base md:text-lg">Proven track record with Fortune 500 companies</span>
            </div>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 bg-teal-500 hover:bg-teal-600 text-white text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200">
              Start Your Project
            </button>
            <button className="px-8 py-4 border-2 border-white/20 text-white text-lg font-semibold rounded-lg hover:bg-white/10 backdrop-blur-sm transition-all duration-200">
              View Our Work
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 md:gap-12 mt-12 md:mt-16 pt-12 border-t border-white/10">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">200+</div>
              <div className="text-sm md:text-base text-gray-400">Projects Delivered</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">98%</div>
              <div className="text-sm md:text-base text-gray-400">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">15+</div>
              <div className="text-sm md:text-base text-gray-400">Years Experience</div>
            </div>
          </div>
        </div>

        {/* Right side - Image with creative overlay */}
        <div className="relative lg:block animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="relative">
            {/* Main image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl transform lg:rotate-2 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1600&h=900&fit=crop&q=80" 
                alt="Creative team collaborating on innovative brand strategy" 
                className="w-full h-[400px] md:h-[500px] lg:h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent"></div>
            </div>

            {/* Floating card 1 */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-2xl p-6 max-w-xs backdrop-blur-sm animate-fade-in" style={{ animationDelay: '0.4s' }}>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-teal-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">2-4 weeks</div>
                  <div className="text-sm text-gray-600">Average project timeline</div>
                </div>
              </div>
            </div>

            {/* Floating card 2 */}
            <div className="absolute -top-6 -right-6 bg-gradient-to-br from-teal-500 to-blue-600 rounded-xl shadow-2xl p-6 max-w-xs backdrop-blur-sm animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <div className="flex items-center gap-3 mb-2">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-white/20 border-2 border-white"></div>
                  <div className="w-8 h-8 rounded-full bg-white/20 border-2 border-white"></div>
                  <div className="w-8 h-8 rounded-full bg-white/20 border-2 border-white"></div>
                </div>
                <div className="text-white font-semibold">Expert Team</div>
              </div>
              <div className="text-white/90 text-sm">Designers, strategists & developers working in sync</div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-br from-teal-500/20 to-blue-500/20 rounded-2xl blur-3xl"></div>
          </div>
        </div>

      </div>
    </div>
  </div>

  {/* Bottom gradient fade */}
  <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-900 to-transparent"></div>
</section>
  );
}