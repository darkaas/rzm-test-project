"use client";

import { useState } from "react";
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
  const [services, setServices] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // پاک کردن خطای همون فیلد موقع تایپ
    if (name !== "description" && errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const toggleService = (service: string) => {
    setServices((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    );
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    // validation نام
    if (!form.name.trim()) {
      newErrors.name = "نام و نام خانوادگی الزامی است";
    }

    // validation ایمیل
    if (!form.email.trim()) {
      newErrors.email = "ایمیل الزامی است";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "فرمت ایمیل معتبر نیست (مثال: name@domain.com)";
    }

    // validation شماره تماس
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
    console.log("اطلاعات فرم:", { ...form, services });
    
    setIsSubmitting(false);
    
    // اختیاری: پاک کردن فرم بعد ارسال
    // setForm(initialForm);
    // setServices([]);
  };

  return (
    <section id="contact" className="w-full bg-[#f9f9f9] py-14 sm:py-16 lg:py-20">
      <Container>
        <header className="mb-8 text-center sm:mb-3">
          <h2 className="text-[18px] font-bold text-[#141414] sm:text-[20px]">
            فرم دریافت مشاوره
          </h2>
          <p className="mx-auto mt-3 text-[14px] font-semibold leading-7 text-[#303030] sm:text-[16px] sm:leading-8">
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
                icon={<UserIcon />}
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
                icon={<MailIcon />}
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
                icon={<PhoneIcon />}
              />
            </div>

            <fieldset className="border-0 p-0">
              <legend className="mb-4 block w-full text-center text-[13px] font-medium text-[#444444] sm:text-[14px]">
                نوع سرویس(های) مورد نظر خود را انتخاب کنید.
              </legend>
              <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
                {serviceOptions.map((service) => {
                  const selected = services.includes(service);
                  return (
                    <button
                      key={service}
                      type="button"
                      onClick={() => toggleService(service)}
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[12px] text-[#555555] transition sm:text-[13px] ${
                        selected
                          ? "border-brand/40 bg-[#f5f0ff] text-brand"
                          : "border-[#e8e8e8] bg-[#f7f7f7] hover:border-gray-300"
                      }`}
                    >
                      <span
                        className={`size-3.5 shrink-0 rounded-full border-2 ${
                          selected
                            ? "border-brand bg-brand"
                            : "border-[#cccccc] bg-white"
                        }`}
                        aria-hidden
                      />
                      {service}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div>
              <label
                htmlFor="description"
                className="mb-3 block text-center text-[13px] font-medium text-[#444444] sm:text-[14px]"
              >
                در مورد درخواست خود برای ما بنویسید.
              </label>
              <textarea
                id="description"
                name="description"
                rows={5}
                value={form.description}
                onChange={handleChange}
                placeholder="توضیحات (اختیاری)"
                className="min-h-[140px] w-full resize-y rounded-xl border border-[#e8e8e8] bg-white px-4 py-3 text-[14px] text-[#333333] outline-none transition placeholder:text-[#aaaaaa] focus:border-brand focus:ring-1 focus:ring-brand"
              />
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="mx-auto block w-full max-w-md rounded-full bg-[#2b2b2b] py-3.5 text-[14px] font-semibold text-white transition hover:bg-[#1f1f1f] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? "در حال ارسال..." : "ثبت درخواست"}
            </button>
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
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  icon: React.ReactNode;
}) {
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
          className={`h-12 w-full rounded-xl border bg-white py-2 pl-4 pr-11 text-[14px] text-[#333333] outline-none transition placeholder:text-[#aaaaaa] focus:border-brand focus:ring-1 focus:ring-brand ${
            error ? "border-red-500" : "border-[#e8e8e8]"
          }`}
        />
        <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-[#d4a5a5]">
          {icon}
        </span>
      </div>
      {error && <p className="mt-1.5 text-right text-[12px] text-red-500">{error}</p>}
    </div>
  );
}

function UserIcon() {
  return (
    <svg className="size-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg className="size-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg className="size-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path
        strokeLinecap="round"
        d="M3 5a2 2 0 012-2h2.28a1 1 0 01.95.68l1.2 3.6a1 1 0 01-.5 1.16l-1.4.93a13 13 0 006.36 6.36l.93-1.4a1 1 0 011.16-.5l3.6 1.2a1 1 0 01.68.95V19a2 2 0 01-2 2h-1C9.72 21 3 14.28 3 6V5z"
      />
    </svg>
  );
}