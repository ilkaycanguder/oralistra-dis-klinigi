"use client";

import React, { useState } from "react";
import { db } from "../../lib/firebase";
import { collection, addDoc } from "firebase/firestore";

type AppointmentFormState = {
  fullName: string;
  phone: string;
  email: string;
  serviceType: string;
  date: string;
  time: string;
  note: string;
};

const SERVICE_OPTIONS: { id: string; label: string }[] = [
  { id: "dis-muayenesi", label: "Diş Muayenesi" },
  { id: "dis-beyazlatma", label: "Diş Beyazlatma" },
  { id: "kanal-tedavisi", label: "Kanal Tedavisi" },
  { id: "implant", label: "İmplant" },
  { id: "ortodonti", label: "Ortodonti (Telsiz / Şeffaf Plak)" },
  { id: "dis-temizligi", label: "Diş Taşı Temizliği" },
];

const AppointmentForm: React.FC = () => {
  const [form, setForm] = useState<AppointmentFormState>({
    fullName: "",
    phone: "",
    email: "",
    serviceType: "",
    date: "",
    time: "",
    note: "",
  });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");

  const formatPhone = (rawValue: string): string => {
    const digits = rawValue.replace(/\D/g, "").slice(0, 11);

    const part1 = digits.slice(0, 4);
    const part2 = digits.slice(4, 7);
    const part3 = digits.slice(7, 9);
    const part4 = digits.slice(9, 11);

    let result = part1;
    if (part2) {
      result += ` ${part2}`;
    }
    if (part3) {
      result += ` ${part3}`;
    }
    if (part4) {
      result += ` ${part4}`;
    }

    return result;
  };

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePhoneChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(event.target.value);
    setForm((prev) => ({
      ...prev,
      phone: formatted,
    }));
  };

  const handleScrollToAppointment = () => {
    const section = document.getElementById("randevu");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage("");

    if (
      !form.fullName ||
      !form.phone ||
      !form.serviceType ||
      !form.date ||
      !form.time
    ) {
      setErrorMessage("Lütfen zorunlu alanları doldurunuz.");
      return;
    }

    const phonePattern = /^0\d{3} \d{3} \d{2} \d{2}$/;
    if (!phonePattern.test(form.phone)) {
      setErrorMessage(
        "Lütfen telefon numarasını 0538 824 53 38 formatında giriniz.",
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        fullName: form.fullName,
        phone: form.phone,
        email: form.email,
        serviceType: form.serviceType,
        date: form.date,
        time: form.time,
        note: form.note,
        olusturmaTarihi: new Date().toISOString(),
      };

      await addDoc(collection(db, "randevular"), payload);

      const response = await fetch("/api/randevu", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Randevu isteği API üzerinden iletilemedi.");
      }

      setForm({
        fullName: "",
        phone: "",
        email: "",
        serviceType: "",
        date: "",
        time: "",
        note: "",
      });
      setIsSuccess(true);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Randevu alınırken beklenmeyen bir hata oluştu.";
      setErrorMessage(message);
      // eslint-disable-next-line no-console
      console.error("RANDEVU_HATASI:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <main className='min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]'>
        <div className='mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center px-4'>
          <div className='mb-10 text-center'>
            <p className='text-xs font-medium uppercase tracking-[0.25em] text-[var(--neon-blue)]'>
              Oralistra Diş Kliniği
            </p>
          </div>
          <div className='w-full max-w-xl rounded-3xl border border-[var(--border)] bg-[var(--bg-card)] p-10 shadow-md shadow-[0_0_30px_rgba(0,212,255,0.08)]'>
            <div className='mb-6 flex items-center justify-center'>
              <div className='flex h-14 w-14 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-500/10 text-emerald-400'>
                <CheckIcon />
              </div>
            </div>
            <h1 className='mb-3 text-center text-3xl font-semibold text-[var(--text-primary)] font-heading md:text-4xl'>
              Randevunuz Alındı
            </h1>
            <p className='mb-6 text-center text-sm leading-relaxed text-[var(--text-secondary)]'>
              Randevu talebiniz başarıyla oluşturuldu. Uygun tarih ve saat
              bilgisini netleştirmek için en kısa sürede sizinle telefonla
              iletişime geçeceğiz.
            </p>
            <div className='mb-2 text-center text-xs text-[var(--text-secondary)]'>
              Çalışma saatlerimiz: Hafta içi 09:00 - 19:00, Cumartesi 10:00 -
              17:00
            </div>
            <div className='mt-6 flex flex-col items-center gap-3 md:flex-row md:justify-center'>
              <button
                type='button'
                onClick={() => setIsSuccess(false)}
                className='inline-flex min-w-[160px] items-center justify-center rounded-full border border-[var(--border)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-all duration-300 hover:border-[var(--neon-blue)] hover:text-[var(--neon-blue)] hover:shadow-[0_0_20px_var(--neon-glow)]'
              >
                Ana Sayfaya Dön
              </button>
              <button
                type='button'
                onClick={handleScrollToAppointment}
                className='inline-flex min-w-[160px] items-center justify-center rounded-full bg-[var(--neon-blue)] px-5 py-2.5 text-sm font-semibold text-black transition-all duration-300 hover:bg-[#33ddff] hover:shadow-[0_0_20px_var(--neon-glow)]'
              >
                Yeni Randevu Oluştur
              </button>
            </div>
          </div>
          <div className='mt-10 text-xs text-[var(--text-secondary)]'>
            © {new Date().getFullYear()} Oralistra Diş Kliniği
          </div>
        </div>
      </main>
    );
  }

  return (
    <section
      id='randevu'
      aria-labelledby='randevu-baslik'
      className='border-t border-[var(--border)] pt-10'
    >
      <div className='mx-auto max-w-2xl'>
        <div className='mb-8 text-center'>
          <div className='mx-auto mb-4 h-0.5 w-12 bg-[var(--neon-blue)]' />
          <p className='text-xs font-semibold uppercase tracking-[0.25em] text-[var(--neon-blue)]'>
            Randevu
          </p>
          <h2
            id='randevu-baslik'
            className='mt-2 font-heading text-2xl font-semibold text-[var(--text-primary)] md:text-3xl'
          >
            Randevu Talebi Oluşturun
          </h2>
          <p className='mt-2 text-sm text-[var(--text-secondary)] md:text-base'>
            İletişim bilgileriniz bize ulaştıktan sonra, uygun tarih ve saat
            için sizi en kısa sürede arayarak randevunuzu netleştiriyoruz.
          </p>
        </div>

        {errorMessage && (
          <div className='mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400'>
            {errorMessage}
          </div>
        )}

        <div className='rounded-3xl bg-[#111827] border border-[#1E293B] p-6 shadow-xl md:p-8'>
          <form onSubmit={handleSubmit} className='grid gap-4 md:grid-cols-2'>
            <div className='md:col-span-1'>
              <label
                htmlFor='fullName'
                className='mb-1.5 block text-xs font-medium text-slate-400 uppercase tracking-wide'
              >
                Ad Soyad *
              </label>
              <input
                id='fullName'
                name='fullName'
                type='text'
                value={form.fullName}
                onChange={handleChange}
                required
                className='w-full rounded-xl border-2 border-[#1E293B] bg-[#0D1421] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 transition-colors duration-200 focus:border-[#00D4FF] focus:bg-[#0D1421] [color-scheme:dark]'
              />
            </div>

            <div className='md:col-span-1'>
              <label
                htmlFor='phone'
                className='mb-1.5 block text-xs font-medium text-slate-400 uppercase tracking-wide'
              >
                Telefon *
              </label>
              <input
                id='phone'
                name='phone'
                type='tel'
                value={form.phone}
                onChange={handlePhoneChange}
                required
                placeholder='05xx xxx xx xx'
                inputMode='numeric'
                maxLength={14}
                pattern='0[0-9]{3} [0-9]{3} [0-9]{2} [0-9]{2}'
                className='w-full rounded-xl border-2 border-[#1E293B] bg-[#0D1421] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 transition-colors duration-200 focus:border-[#00D4FF] focus:bg-[#0D1421] [color-scheme:dark]'
              />
            </div>

            <div className='md:col-span-2'>
              <label
                htmlFor='email'
                className='mb-1.5 block text-xs font-medium text-slate-400 uppercase tracking-wide'
              >
                E-posta
              </label>
              <input
                id='email'
                name='email'
                type='email'
                value={form.email}
                onChange={handleChange}
                placeholder='ornek@eposta.com'
                className='w-full rounded-xl border-2 border-[#1E293B] bg-[#0D1421] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 transition-colors duration-200 focus:border-[#00D4FF] focus:bg-[#0D1421] [color-scheme:dark]'
              />
            </div>

            <div className='md:col-span-2'>
              <label
                htmlFor='serviceType'
                className='mb-1.5 block text-xs font-medium text-slate-400 uppercase tracking-wide'
              >
                Hizmet Türü *
              </label>
              <select
                id='serviceType'
                name='serviceType'
                value={form.serviceType}
                onChange={handleChange}
                required
                className='w-full rounded-xl border-2 border-[#1E293B] bg-[#0D1421] px-4 py-3 text-sm text-white outline-none transition-colors duration-200 focus:border-[#00D4FF] appearance-none cursor-pointer'
              >
                <option value=''>Seçiniz</option>
                {SERVICE_OPTIONS.map((option) => (
                  <option key={option.id} value={option.label}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor='date'
                className='mb-1.5 block text-xs font-medium text-slate-400 uppercase tracking-wide'
              >
                İstenen Tarih *
              </label>
              <input
                id='date'
                name='date'
                type='date'
                value={form.date}
                onChange={handleChange}
                required
                className='w-full rounded-xl border-2 border-[#1E293B] bg-[#0D1421] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 transition-colors duration-200 focus:border-[#00D4FF] focus:bg-[#0D1421] [color-scheme:dark]'
              />
            </div>

            <div>
              <label
                htmlFor='time'
                className='mb-1.5 block text-xs font-medium text-slate-400 uppercase tracking-wide'
              >
                İstenen Saat *
              </label>
              <input
                id='time'
                name='time'
                type='time'
                value={form.time}
                onChange={handleChange}
                required
                className='w-full rounded-xl border-2 border-[#1E293B] bg-[#0D1421] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 transition-colors duration-200 focus:border-[#00D4FF] focus:bg-[#0D1421] [color-scheme:dark]'
              />
            </div>

            <div className='md:col-span-2'>
              <label
                htmlFor='note'
                className='mb-1.5 block text-xs font-medium text-slate-400 uppercase tracking-wide'
              >
                Not (opsiyonel)
              </label>
              <textarea
                id='note'
                name='note'
                rows={4}
                value={form.note}
                onChange={handleChange}
                placeholder='Ağrı, hassasiyet, kullandığınız ilaçlar vb. hakkında kısa bir not ekleyebilirsiniz.'
                className='w-full rounded-xl border-2 border-[#1E293B] bg-[#0D1421] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 transition-colors duration-200 focus:border-[#00D4FF] resize-none'
              />
            </div>

            <div className='md:col-span-2 flex flex-col gap-3 pt-2'>
              <p className='text-xs text-[var(--text-secondary)]'>
                Formu göndererek KVKK kapsamında kişisel verilerinizin, randevu
                oluşturma ve bilgilendirme amacıyla işlenmesini kabul etmiş
                olursunuz.
              </p>
              <button
                type='submit'
                disabled={isSubmitting}
                className='mt-2 w-full rounded-xl bg-[#00D4FF] px-6 py-4 text-sm font-bold text-black shadow-lg transition-all duration-300 hover:bg-[#00D4FF]/90 hover:shadow-[0_0_25px_rgba(0,212,255,0.3)] disabled:cursor-not-allowed disabled:opacity-40'
              >
                {isSubmitting ? "Gönderiliyor..." : "Randevu Al"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

function CheckIcon() {
  return (
    <svg
      className='h-6 w-6'
      viewBox='0 0 24 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M5 13L9 17L19 7'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
}

export default AppointmentForm;

