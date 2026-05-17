"use client";

import { useState, ChangeEvent } from "react";
import { Container } from "./Container";

const serviceOptions = [
  "خدمات سئو",
  "طراحی وب سایت",
  "اتوماسیون و بازاریابی",
  "کمپین‌های بازاریابی و تبلیغاتی",
  "خدمات تولید محتوا",
] as const;

type FormFields = {
  name: string;
  email: string;
  phone: string;
  description: string;
};

type FormErrors = {
  name?: string;
  email?: string;
  phone?: string;
};

const initialForm: FormFields = {
  name: "",
  email: "",
  phone: "",
  description: "",
};

export function ConsultationForm() {
  const [form, setForm] = useState<FormFields>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [selectedService, setSelectedService] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (name !== "description" && errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const selectService = (service: string) => {
    setSelectedService(service);
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "نام و نام خانوادگی الزامی است";
    }

    if (!form.email.trim()) {
      newErrors.email = "ایمیل الزامی است";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "فرمت ایمیل معتبر نیست (مثال: name@domain.com)";
    }

    if (!form.phone.trim()) {
      newErrors.phone = "شماره تماس الزامی است";
    } else if (!/^09[0-9]{9}$/.test(form.phone)) {
      newErrors.phone = "شماره تماس معتبر نیست (مثال: 09123456789)";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log("فرم ارسال شد");
    console.log("اطلاعات فرم:", { ...form, selectedService });

    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="w-full bg-[#f9f9f9] py-14 sm:py-16 lg:py-20">
      <Container>
        <header className="mb-6 text-center sm:mb-8 lg:mb-10">
          <h2 className="text-[18px] font-bold leading-8 text-[#141414] sm:text-[20px] sm:leading-9">
            فرم دریافت مشاوره
          </h2>
          <p className="mx-auto mt-3 max-w-[300px] text-[14px] font-normal leading-[1.85] text-[#303030] sm:max-w-[640px] sm:text-[15px] sm:leading-8 lg:max-w-none lg:text-[16px]">
            برای ارتقای بیزینس خود به دنبال فرصتی ناب هستید؟ فرم زیر را تکمیل کنید تا
            مشاوران ما به صورت کاملاً رایگان شما را راهنمایی کنند.
          </p>
        </header>
        <div className="rounded-2xl bg-white px-6 py-8 shadow-[var(--shadow-form)] sm:px-10 sm:py-10 lg:px-12 lg:py-12">
          <div className="space-y-7 sm:space-y-8">
            <div className="grid gap-5 lg:grid-cols-3 lg:gap-6">
              <InputField
                id="name"
                name="name"
                label="نام و نام خانوادگی خود را وارد کنید"
                placeholder="نام و نام خانوادگی"
                value={form.name}
                onChange={handleChange}
                error={errors.name}
                icon='/profile-circle.png'
              />
              <InputField
                id="email"
                name="email"
                label="آدرس ایمیل خود را وارد کنید"
                placeholder="مثال: email@mail.com"
                type="email"
                value={form.email}
                onChange={handleChange}
                error={errors.email}
                icon="/mail.png"
              />
              <InputField
                id="phone"
                name="phone"
                label="شماره تماس خود را وارد کنید"
                placeholder="مثال: 09123456789"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                error={errors.phone}
                icon="/phone.png"
              />
            </div>

            <fieldset className="border-0 p-0">
              <legend className="mb-4 block w-full text-right text-[13px] font-medium text-[#444444] sm:text-[14px]">
                نوع سرویس مورد نظر خود را انتخاب کنید.
              </legend>
              <div className="flex flex-wrap justify-start gap-2 sm:gap-2.5">
                {serviceOptions.map((service) => {
                  const isSelected = selectedService === service;
                  return (
                    <button
                      key={service}
                      type="button"
                      onClick={() => selectService(service)}
                      className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border bg-white px-3 py-2 text-[13px] font-normal leading-snug text-[#555555] transition sm:px-3.5 sm:py-2.5 sm:text-[14px] ${
                        isSelected
                          ? "border-brand/45 bg-brand/5 text-brand"
                          : "border-[#e8e8e8] hover:border-[#d4d4d4]"
                      }`}
                    >
                      <span
                        className={`size-4 shrink-0 rounded-md border ${
                          isSelected
                            ? "border-brand bg-brand/15"
                            : "border-[#e0e0e0] bg-white"
                        }`}
                        aria-hidden
                      />
                      <span className="whitespace-nowrap">{service}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div>
              <label
                htmlFor="description"
                className="mb-4 block w-full text-right text-[13px] font-semibold text-[#1a1a1a] sm:text-[14px]"
              >
                در مورد درخواست خود برای ما بنویسید.
              </label>
              <textarea
                id="description"
                name="description"
                rows={6}
                value={form.description}
                onChange={handleChange}
                placeholder="توضیحات (اختیاری)"
                className="min-h-[160px] w-full resize-none rounded-xl border border-[#e8e8e8] bg-white px-4 py-3.5 text-right text-[14px] leading-7 text-[#333333] outline-none transition placeholder:text-right placeholder:text-[#aaaaaa] focus:border-brand focus:ring-1 focus:ring-brand"
              />
            </div>

            <div className="flex justify-center pt-1 sm:pt-2">
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="min-w-[200px] rounded-full bg-[#2b2b2b] px-12 py-3.5 text-[14px] font-semibold text-white cursor-pointer transition hover:bg-[#1f1f1f] disabled:cursor-not-allowed disabled:opacity-70 sm:min-w-[220px] sm:px-14"
              >
                {isSubmitting ? "در حال ارسال..." : "ثبت درخواست"}
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function InputField({
  id,
  name,
  label,
  placeholder,
  type = "text",
  value,
  onChange,
  error,
  icon,
}: {
  id: string;
  name: string;
  label: string;
  placeholder: string;
  type?: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  icon: string ;
}) {
  const isLtrValue = type === "email" || type === "tel";

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[12px] font-medium text-[#555555] sm:text-[13px]">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          dir={isLtrValue ? "ltr" : undefined}
          className={`h-12 w-full rounded-xl border bg-white py-2 pe-4  text-[14px] text-[#333333] outline-none transition placeholder:text-[#aaaaaa] focus:border-brand focus:ring-1 focus:ring-brand ${
            isLtrValue ? "text-left ps-4" : "text-right ps-11"
          } ${error ? "border-red-500" : "border-[#e8e8e8]"}`}
        />
        <span className="pointer-events-none absolute inset-y-0 start-3.5 flex w-5 items-center justify-center">
          {typeof icon === "string" ? (
            <img src={icon} alt="" className={`size-[18px] object-contain ${error ? "" : "brightness-0"} `} aria-hidden />
          ) : (
            icon
          )}
        </span>
      </div>
      {error && <p className="mt-1.5 text-right text-[12px] text-red-500">{error}</p>}
    </div>
  );
}