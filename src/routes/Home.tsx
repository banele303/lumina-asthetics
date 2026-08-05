import React, { useState, useEffect } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, Star, Sparkles } from 'lucide-react';
import { services, teamMembers, testimonials, faqs, blogPosts } from '../mockData';

export const Home: React.FC = () => {
  // Stats Counters
  const [stats, setStats] = useState({ years: 0, treatments: 0, satisfaction: 0, providers: 0 });

  useEffect(() => {
    // Basic counter animation on mount
    const duration = 1500;
    const steps = 60;
    const interval = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setStats({
        years: Math.min(Math.floor((15 / steps) * step), 15),
        treatments: Math.min(Math.floor((50 / steps) * step), 50),
        satisfaction: Math.min(Math.floor((98 / steps) * step), 98),
        providers: Math.min(Math.floor((20 / steps) * step), 20),
      });

      if (step >= steps) {
        clearInterval(timer);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative overflow-x-hidden min-h-screen">
      {/* Background Blobs */}
      <div className="organic-blob bg-[#D4E2C5] w-[500px] h-[500px] top-[-100px] right-[-150px]" />
      <div className="organic-blob bg-[#E5D3D3] w-[600px] h-[600px] bottom-[10%] left-[-200px] [animation-delay:2s]" />
      <div className="organic-blob bg-[#D4E2C5] w-[400px] h-[400px] top-[40%] right-[-100px] [animation-delay:4s]" />

      {/* Hero Section */}
      <header className="relative min-h-screen flex items-center justify-between px-6 pt-24 pb-12 z-10 max-w-7xl mx-auto">
        <div className="w-full lg:w-[55%] flex flex-col items-start text-left pt-12">
          <div className="inline-block mb-8 animate-fade-in">
            <span className="px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.3em] border border-[#588157]/30 rounded-full text-[#588157] bg-white/20 backdrop-blur-md shadow-sm">
              Now offering Semaglutide Weight Loss
            </span>
          </div>
          <h1 className="text-6xl md:text-7xl lg:text-[5.5rem] font-light leading-[1.05] mb-8 text-[#344E41] tracking-tight font-serif">
            Radiate Confidence.<br />
            <span className="italic font-medium text-[#588157]">Naturally.</span>
          </h1>
          <p className="text-lg md:text-xl font-light max-w-xl mb-12 text-[#344E41]/80 leading-relaxed font-sans">
            Where advanced medical science meets holistic wellness. Experience bespoke aesthetic treatments tailored to your unique anatomy and beauty goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto">
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-primary px-10 py-4.5 text-[10px] font-bold uppercase tracking-[0.2em] rounded-full cursor-pointer flex items-center justify-center gap-3 transition-transform hover:scale-105 shadow-lg shadow-[#588157]/20"
            >
              <span>Explore Services</span>
              <ArrowRight size={14} />
            </a>
            <Link
              to="/shop"
              className="btn-outline px-10 py-4.5 text-[10px] font-bold uppercase tracking-[0.2em] rounded-full flex items-center justify-center gap-3 transition-all hover:bg-[#344E41]/5"
            >
              <span>Shop Skincare</span>
            </Link>
          </div>
          
          <div className="mt-16 flex items-center gap-6 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-12 h-12 rounded-full border-[3px] border-[#F9F7F2] overflow-hidden shadow-sm">
                  <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Client" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <div className="flex flex-col">
              <div className="flex text-[#588157] mb-1">
                {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <span className="text-[10px] font-semibold text-[#344E41]/70 uppercase tracking-widest">Loved by 1,000+ Clients</span>
            </div>
          </div>
        </div>

        {/* Hero Imagery - Right Side */}
        <div className="hidden lg:flex w-[45%] relative h-[80vh] min-h-[600px] items-center justify-end">
          <div className="relative w-[90%] h-[85%] bg-white/30 rounded-[3rem] p-4 backdrop-blur-sm border border-white/40 shadow-[0_20px_50px_rgba(88,129,87,0.1)]">
            <img
              src="/images/hero_treatment.jpg"
              className="w-full h-full object-cover rounded-[2.2rem]"
              alt="MedSpa Treatment Room"
            />
            
            {/* Floating Glass Card */}
            <div className="absolute -left-16 bottom-24 bg-white/85 backdrop-blur-md p-6 rounded-[2rem] shadow-xl border border-white/60 max-w-[240px] animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 bg-[#D4E2C5] rounded-full flex items-center justify-center text-[#344E41] shadow-inner">
                  <Sparkles size={20} />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-[#344E41] text-lg leading-none mb-1">Expert Care</h4>
                  <p className="text-[9px] uppercase tracking-widest text-[#588157] font-bold">Board Certified</p>
                </div>
              </div>
              <p className="text-xs text-[#344E41]/70 leading-relaxed font-light">Award-winning practitioners dedicated to your skin's vitality and natural beauty.</p>
            </div>
            
            {/* Subtle floating dot */}
            <div className="absolute top-12 -right-4 w-20 h-20 bg-[#D4E2C5] rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse" />
          </div>
        </div>
      </header>

      {/* Trust Marquee */}
      <div className="py-6 border-y border-[#588157]/20 bg-[#F9F7F2]/90 backdrop-blur-sm z-10 relative overflow-hidden">
        <div className="marquee">
          <div className="marquee-content text-2xl md:text-3xl font-light tracking-widest text-[#588157]/70 uppercase font-serif">
            <span>Botox & Dysport</span>
            <span>•</span>
            <span>Dermal Fillers</span>
            <span>•</span>
            <span>Laser Resurfacing</span>
            <span>•</span>
            <span>IV Therapy</span>
            <span>•</span>
            <span>Microneedling</span>
            <span>•</span>
            <span>Chemical Peels</span>
            <span>•</span>
          </div>
          <div className="marquee-content text-2xl md:text-3xl font-light tracking-widest text-[#588157]/70 uppercase font-serif" aria-hidden="true">
            <span>Botox & Dysport</span>
            <span>•</span>
            <span>Dermal Fillers</span>
            <span>•</span>
            <span>Laser Resurfacing</span>
            <span>•</span>
            <span>IV Therapy</span>
            <span>•</span>
            <span>Microneedling</span>
            <span>•</span>
            <span>Chemical Peels</span>
            <span>•</span>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <section className="py-20 px-6 relative z-10 bg-[#344E41] text-[#F9F7F2] shadow-inner">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <div>
            <h3 className="text-5xl md:text-6xl font-light mb-2 font-serif">{stats.years}+</h3>
            <p className="uppercase tracking-widest text-[10px] md:text-xs font-semibold text-[#A3B18A]">Years Experience</p>
          </div>
          <div>
            <h3 className="text-5xl md:text-6xl font-light mb-2 font-serif">{stats.treatments}K+</h3>
            <p className="uppercase tracking-widest text-[10px] md:text-xs font-semibold text-[#A3B18A]">Treatments Performed</p>
          </div>
          <div>
            <h3 className="text-5xl md:text-6xl font-light mb-2 font-serif">{stats.satisfaction}%</h3>
            <p className="uppercase tracking-widest text-[10px] md:text-xs font-semibold text-[#A3B18A]">Client Satisfaction</p>
          </div>
          <div>
            <h3 className="text-5xl md:text-6xl font-light mb-2 font-serif">{stats.providers}+</h3>
            <p className="uppercase tracking-widest text-[10px] md:text-xs font-semibold text-[#A3B18A]">Expert Providers</p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-xs font-bold uppercase tracking-[0.3em] mb-4 text-[#588157]">Our Offerings</p>
            <h2 className="text-5xl md:text-6xl font-light mb-6 text-[#344E41]">Curated Aesthetic Experiences</h2>
            <p className="max-w-2xl mx-auto text-[#344E41]/70 font-light text-lg">
              From subtle refinements to transformative wellness, our services are designed to enhance your natural architecture.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              return (
                <div
                  key={service.id}
                  className="glass group rounded-[2.5rem] hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-500 flex flex-col justify-between border border-[#588157]/15 p-5"
                  style={{ transitionDelay: `${index * 0.05}s` }}
                >
                  {/* Image Header with Zoom effect */}
                  <div className="relative h-52 overflow-hidden rounded-[1.8rem] bg-white/40">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1579684389782-64d84b5e901d?q=80&w=600&auto=format&fit=crop';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    
                    {/* Category Tag */}
                    <span className="absolute top-4 left-4 bg-[#F9F7F2]/95 backdrop-blur-md text-[#344E41] text-[9px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full border border-[#588157]/10">
                      {service.category}
                    </span>
                  </div>

                  {/* Details and Actions */}
                  <div className="pt-6 flex-grow flex flex-col justify-between">
                    <div>
                      <h3 className="text-3xl font-medium mb-3 text-[#344E41] font-serif leading-tight group-hover:text-[#588157] transition-colors duration-300">
                        {service.name}
                      </h3>
                      <p className="text-[#344E41]/75 mb-6 font-light leading-relaxed text-sm">
                        {service.description}
                      </p>
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t border-[#588157]/10">
                      <div className="flex flex-col">
                        <span className="text-[9px] uppercase tracking-wider text-[#344E41]/50 font-bold">Starts at</span>
                        <span className="text-lg font-serif font-semibold text-[#588157]">
                          R{service.price}
                        </span>
                      </div>
                      <Link
                        to="/book"
                        search={{ service: service.id }}
                        className="btn-primary px-5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5 transition-colors"
                      >
                        <span>Book</span>
                        <ArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-32 px-6 relative z-10 bg-[#F9F7F2]/60 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-xs font-bold uppercase tracking-[0.3em] mb-4 text-[#588157]">The Lumina Journey</p>
            <h2 className="text-5xl md:text-6xl font-light text-[#344E41]">Our 3-Step Process</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-12 left-[16.66%] right-[16.66%] h-[1px] bg-[#588157]/20" />

            <div className="text-center relative">
              <div className="w-24 h-24 mx-auto mb-8 rounded-full glass flex items-center justify-center text-3xl font-serif text-[#344E41] relative z-10 border border-[#588157]/20 shadow-md">
                01
              </div>
              <h3 className="text-3xl font-medium mb-4 text-[#344E41] font-serif">Consultation</h3>
              <p className="text-[#344E41]/75 font-light leading-relaxed max-w-sm mx-auto text-sm">
                We begin with a comprehensive assessment of your anatomy, concerns, and aesthetic goals to design a bespoke plan.
              </p>
            </div>
            <div className="text-center relative">
              <div className="w-24 h-24 mx-auto mb-8 rounded-full glass flex items-center justify-center text-3xl font-serif text-[#344E41] relative z-10 border border-[#588157]/20 shadow-md">
                02
              </div>
              <h3 className="text-3xl font-medium mb-4 text-[#344E41] font-serif">Treatment</h3>
              <p className="text-[#344E41]/75 font-light leading-relaxed max-w-sm mx-auto text-sm">
                Using cutting-edge technology, our master injectors and providers execute your plan with precision and artistry.
              </p>
            </div>
            <div className="text-center relative">
              <div className="w-24 h-24 mx-auto mb-8 rounded-full glass flex items-center justify-center text-3xl font-serif text-[#344E41] relative z-10 border border-[#588157]/20 shadow-md">
                03
              </div>
              <h3 className="text-3xl font-medium mb-4 text-[#344E41] font-serif">Aftercare</h3>
              <p className="text-[#344E41]/75 font-light leading-relaxed max-w-sm mx-auto text-sm">
                We provide ongoing support, follow-ups, and medical-grade skincare to ensure long-lasting, beautiful results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About / Philosophy Section */}
      <section id="about" className="py-32 px-6 relative z-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="rounded-[3rem] overflow-hidden shadow-2xl h-[650px] border border-[#588157]/20">
              <img
                src="/images/spa_interior.jpg"
                alt="Spa Interior Lobby"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 glass p-8 rounded-[2rem] hidden md:block border border-[#588157]/20 shadow-xl">
              <p className="text-5xl font-serif text-[#344E41] mb-1.5 font-semibold">100%</p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#588157]">Personalized Care</p>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] mb-4 text-[#588157]">The Lumina Difference</p>
            <h2 className="text-5xl font-light mb-8 leading-tight text-[#344E41]">
              Where medical expertise meets <span className="italic">tranquility</span>.
            </h2>
            <p className="text-[#344E41]/85 mb-6 font-light text-base leading-relaxed">
              Our board-certified providers blend artistry with the latest medical advancements. We don't just treat symptoms; we curate comprehensive wellness plans designed to evolve with you over time.
            </p>
            <ul className="space-y-4 mb-8 text-sm">
              <li className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 bg-[#588157] rounded-full" />
                <span className="text-[#344E41]/80">Board-Certified Medical Professionals</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 bg-[#588157] rounded-full" />
                <span className="text-[#344E41]/80">State-of-the-Art Technology & FDA-Approved Materials</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 bg-[#588157] rounded-full" />
                <span className="text-[#344E41]/80">Personalized Treatment Blueprints</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 bg-[#588157] rounded-full" />
                <span className="text-[#344E41]/80">Holistic Approach to Anti-Aging</span>
              </li>
            </ul>
            <a
              href="#team"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('team')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-outline px-8 py-4 text-xs font-bold uppercase tracking-widest rounded-full inline-block cursor-pointer"
            >
              Meet Our Team
            </a>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-32 px-6 relative z-10 bg-[#F9F7F2]/60 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-xs font-bold uppercase tracking-[0.3em] mb-4 text-[#588157]">The Experts</p>
            <h2 className="text-5xl md:text-6xl font-light text-[#344E41]">Meet Your Providers</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <div key={member.name} className="team-card group relative">
                <div className="overflow-hidden rounded-[2.5rem] mb-6 aspect-[4/5] shadow-lg border border-[#588157]/15">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="team-img w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <h3 className="text-3xl font-medium mb-1 text-[#344E41] font-serif">{member.name}</h3>
                <p className="text-[#588157] font-semibold uppercase tracking-widest text-[10px]">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-xs font-bold uppercase tracking-[0.3em] mb-4 text-[#588157]">Client Love</p>
            <h2 className="text-5xl md:text-6xl font-light text-[#344E41]">Real Results, Real Reviews</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="glass p-10 rounded-[2.5rem] flex flex-col justify-between border border-[#588157]/10 hover:shadow-xl transition-shadow duration-300"
              >
                <div>
                  <div className="flex gap-1 text-[#588157] mb-6">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-lg font-light italic mb-8 text-[#344E41]/90 leading-relaxed font-serif">
                    "{t.text}"
                  </p>
                </div>
                <div className="flex items-center gap-4 pt-4 border-t border-[#588157]/10">
                  <div className="w-12 h-12 rounded-full bg-[#A3B18A] flex items-center justify-center text-[#F9F7F2] font-serif text-xl font-medium">
                    {t.initial}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-[#344E41]">{t.name}</p>
                    <p className="text-xs text-[#344E41]/60 font-medium">{t.history}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 px-6 relative z-10 bg-[#F9F7F2]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-xs font-bold uppercase tracking-[0.3em] mb-4 text-[#588157]">Questions & Answers</p>
            <h2 className="text-5xl md:text-6xl font-light text-[#344E41] font-serif">Frequently Asked</h2>
          </div>
          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-white/40 rounded-3xl border border-[#588157]/20 overflow-hidden open:bg-white/60 transition-all duration-300">
                <summary className="flex justify-between items-center cursor-pointer p-8 text-xl font-medium text-[#344E41] font-serif select-none list-none [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="text-[#588157] group-open:-rotate-180 transition-transform duration-300">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                  </span>
                </summary>
                <div className="px-8 pb-8 text-[#344E41]/75 leading-relaxed">
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-32 px-6 relative z-10 bg-[#D4E2C5]/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] mb-4 text-[#588157]">Lumina Journal</p>
              <h2 className="text-5xl md:text-6xl font-light text-[#344E41] font-serif">Latest Insights</h2>
            </div>
            <button className="hidden md:flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#588157] hover:text-[#344E41] transition-colors pb-2 border-b border-[#588157]/30 hover:border-[#344E41]">
              View All Articles <ArrowRight size={14} />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article key={post.id} className="group flex flex-col glass rounded-[2.5rem] overflow-hidden border border-[#588157]/15 hover:-translate-y-2 transition-transform duration-500">
                <div className="relative h-64 overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                  <span className="absolute top-4 left-4 bg-white/90 backdrop-blur text-[#344E41] text-[9px] font-bold uppercase tracking-widest px-4 py-2 rounded-full">
                    {post.category}
                  </span>
                </div>
                <div className="p-8 flex-grow flex flex-col">
                  <div className="text-[10px] uppercase tracking-widest text-[#588157] font-semibold mb-3">{post.date}</div>
                  <h3 className="text-2xl font-serif text-[#344E41] font-medium leading-tight mb-4 group-hover:text-[#588157] transition-colors">{post.title}</h3>
                  <p className="text-sm text-[#344E41]/70 leading-relaxed flex-grow mb-6">{post.excerpt}</p>
                  <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#588157] mt-auto w-max group-hover:gap-3 transition-all">
                    Read Journal <ArrowRight size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 relative z-10 bg-[#344E41] text-[#F9F7F2] shadow-xl">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-7xl font-light mb-8 leading-tight font-serif">
            Ready to begin <span className="italic">your journey?</span>
          </h2>
          <p className="text-lg md:text-xl font-light max-w-2xl mx-auto mb-10 text-[#F9F7F2]/80 leading-relaxed">
            Book your personalized consultation today and discover what customized, medical-grade aesthetics can do for you.
          </p>
          <Link
            to="/book"
            search={{ service: undefined }}
            className="btn-light px-10 py-5 text-xs font-bold uppercase tracking-widest rounded-full inline-block"
          >
            Book Consultation
          </Link>
        </div>
      </section>
    </div>
  );
};
