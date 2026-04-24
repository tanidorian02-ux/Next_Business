'use client';

import { testimonials } from '@/components/home/homeData';

type HomeTestimonialsProps = {
  activeTestimonial: number;
  onSelect: (index: number) => void;
};

export function HomeTestimonials({
  activeTestimonial,
  onSelect,
}: HomeTestimonialsProps) {
  return (
    <section className="bg-white px-6 py-24 text-[#080808] md:py-32">
      <div className="mx-auto max-w-4xl text-center">
        <div className="relative mx-auto h-[420px] md:h-[390px] lg:h-[380px]">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className={`absolute inset-0 flex flex-col items-center transition-opacity duration-500 ease-out ${
                index === activeTestimonial ? 'opacity-100' : 'pointer-events-none opacity-0'
              }`}
            >
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="mx-auto h-24 w-24 rounded-full border-[1.5px] border-[#C9A84C] object-cover"
              />
              <blockquote className="mx-auto mt-10 max-w-[1400px] text-sm leading-[1.75] text-[#C9A84C] md:text-lg">
                {testimonial.quote}
              </blockquote>
              <p className="mt-8 font-display text-2xl tracking-tight text-[#C9A84C] md:text-3xl">
                {testimonial.name}
                <span className="font-body text-[18px] tracking-[0.08em] text-[#080808]">
                  , {testimonial.company}
                </span>
              </p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex items-center justify-center gap-3">
          {testimonials.map((item, index) => (
            <button
              key={item.name}
              type="button"
              onClick={() => onSelect(index)}
              className={`h-3 w-3 rounded-full border border-[#C9A84C] ${
                index === activeTestimonial ? 'bg-[#C9A84C]' : 'bg-white'
              }`}
              aria-label={`Afficher ${item.name}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
