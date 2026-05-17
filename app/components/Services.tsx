import { Container } from "./Container";
import { ServicesCards } from "./ServicesCards";

export function Services() {
  return (
    <section id="services" className="relative overflow-x-clip overflow-y-visible bg-[#f9f9f9] pb-14 pt-0 sm:pb-16">
      <div
        aria-hidden
        className="bg-gradient-to-t from-[#7A3DE2] to-[#43217C] pointer-events-none absolute inset-x-0 top-0 z-0 h-[240px]"
      />

      <Container className="relative z-10 min-w-0">
        <h2 className="mx-auto max-w-[920px] pt-10 text-center text-base font-bold leading-8 text-white sm:pt-11 sm:text-lg sm:leading-9 lg:pt-12 lg:text-[20px] lg:leading-[2.5rem]">
          موانع رایج در دریافت خدمات تولید محتوا برای کسب‌وکارها
        </h2>

        <div className="mt-5 min-w-0 overflow-visible sm:mt-6 lg:mt-7">
          <ServicesCards />
        </div>
      </Container>
    </section>
  );
}
