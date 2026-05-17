import { Container } from "./Container";
import { HeroIllustration } from "./HeroIllustration";

export function Hero() {
  return (
    <section id="home" className="bg-white pb-12 pt-8 sm:pb-16 sm:pt-10 lg:pb-20 lg:pt-14">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-20">
          <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:items-start lg:text-right">
            <h1 className="max-w-xl text-[26px] font-bold leading-[1.45] text-[#1a1a1a] sm:text-[30px] lg:text-[32px] lg:leading-[1.4] xl:text-[36px]">
              کمپین‌های بازاریابی و تبلیغاتی
            </h1>
            <p className="mt-5 max-w-lg text-[14px] leading-8 text-[#666666] sm:text-[15px] lg:mt-6">
              آیا به دنبال راهی مطمئن برای دیده شدن برندتان هستید؟ مشاوره رایگان ما به
              شما کمک می‌کند تا مسیر موفقیت را پیدا کنید. همین حالا قدم اول را بردارید!
            </p>
            <p className="mt-4 max-w-lg text-[13px] leading-7 text-[#888888] sm:text-[14px]">
              جهت دریافت مشاوره رایگان با شماره‌ی زیر تماس بگیرید
            </p>
            <a
              href="#contact"
              className="mt-7 inline-flex rounded-lg bg-brand px-8 py-3 text-[14px] font-semibold text-white transition hover:bg-brand-dark lg:mt-8"
            >
              دریافت مشاوره
            </a>
          </div>

          <div className="order-1 flex justify-center lg:order-2 lg:justify-center">
            <HeroIllustration />
          </div>
        </div>
      </Container>
    </section>
  );
}
