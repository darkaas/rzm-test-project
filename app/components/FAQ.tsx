"use client";

import { useState } from "react";
import { Container } from "./Container";

const faqItems = [
  {
    question: "مراحل طراحی وب سایت چیست؟",
    answer:
      "ابتدا نیازسنجی و تحلیل انجام می‌شود، سپس طراحی رابط کاربری، توسعه، تست و در نهایت راه‌اندازی و پشتیبانی.",
  },
  {
    question: "چقدر زمان می‌برد تا وب‌سایت آماده شود؟",
    answer:
      "بسته به پیچیدگی پروژه معمولاً بین ۴ تا ۱۲ هفته زمان نیاز است؛ پس از بررسی دقیق، زمان‌بندی شفاف اعلام می‌شود.",
  },
  {
    question: "آیا پشتیبانی پس از تحویل پروژه دارید؟",
    answer:
      "بله، پشتیبانی فنی و به‌روزرسانی‌های دوره‌ای طبق قرارداد در اختیار شما قرار می‌گیرد.",
  },
  {
    question: "هزینه طراحی وب‌سایت چگونه محاسبه می‌شود؟",
    answer:
      "بر اساس تعداد صفحات، امکانات موردنیاز و سطح طراحی برآورد می‌شود؛ مشاوره اولیه برای برآورد هزینه رایگان است.",
  },
  {
    question: "آیا سایت برای موبایل هم بهینه می‌شود؟",
    answer:
      "بله، تمامی پروژه‌ها به‌صورت واکنش‌گرا برای موبایل، تبلت و دسکتاپ طراحی می‌شوند.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="about" className="w-full bg-[#FCFCFC] py-12 sm:py-14 lg:py-16">
      <Container>
        <div className="rounded-2xl bg-white px-6 py-8 shadow-[var(--shadow-form)] sm:px-10 sm:py-10 lg:px-12 lg:py-12">
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.36fr)_minmax(0,1fr)] lg:gap-12 xl:gap-16">
            <div className="text-right lg:pe-2">
              <p className="text-[18px] font-bold leading-none text-center sm:text-[32px] sm:text-right">
                FAQ
              </p>
              <p className="mt-3 text-[16px] font-bold text-center leading-[1.4] text-[#1a1a1a] sm:text-right sm:mt-4 sm:text-[24px] sm:leading-[1.35] ">
                سوالات متداولی که از ما می‌پرسید
              </p>
              <p className="mt-4 text-[14px] hidden sm:block font-medium leading-[1.85] text-[#666666] sm:mt-5 sm:text-[16px] sm:leading-8">
                سوالات متداولی که ممکن است نیاز شما نیز باشند در اینجا پاسخ داده شده
                اند:
              </p>
            </div>

            <div className="flex flex-col gap-2.5 sm:gap-3">
              {faqItems.map((item, index) => {
                const isOpen = openIndex === index;
                return (
                  <div
                    key={item.question}
                    className="overflow-hidden rounded-lg border border-[#e5e5e5] bg-white"
                  >
                    <button
                      type="button"
                      className="flex w-full items-center cursor-pointer justify-between gap-4 px-4 py-3.5 text-right sm:px-5 sm:py-4"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                    >
                      <span className="flex-1 text-[12px] font-normal leading-7 text-[#1a1a1a] sm:text-[16px]">
                        {item.question}
                      </span>
                      <PlusToggle open={isOpen} />
                    </button>
                    {isOpen ? (
                      <div className="border-t border-[#eeeeee] px-4 pb-3.5 pt-1 sm:px-5 sm:pb-4">
                        <p className="text-[13px] leading-7 text-[#666666] sm:text-[14px] sm:leading-8">
                          {item.answer}
                        </p>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function PlusToggle({ open }: { open: boolean }) {
  return (
    <span
      className="flex size-8 shrink-0 items-center justify-center rounded-full border border-[#d8d8d8] text-[#999999] sm:size-9"
      aria-hidden
    >
      <span
        className={`block text-lg font-light leading-none transition-transform duration-200 sm:text-xl
           
        `
        // ${open ? "rotate-45" : ""}
        }
      >
        {open ?
          '-' : '+'}
      </span>
    </span>
  );
}
