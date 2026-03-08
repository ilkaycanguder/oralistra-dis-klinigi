"use client";

import React from "react";
import Image from "next/image";
import { Shield, Stethoscope, Sparkles, Award, Users } from "lucide-react";

const Hero: React.FC = () => {
  const handleScrollToAppointment = () => {
    const section = document.getElementById("randevu");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className='grid min-h-[70vh] gap-12 lg:min-h-screen lg:grid-cols-2 lg:items-center'>
      <div className='space-y-7'>
        <div className='inline-flex items-center rounded-full border border-[color-mix(in_srgb,var(--neon-blue)_40%,transparent)] bg-[color-mix(in_srgb,var(--neon-blue)_12%,transparent)] px-3 py-1 text-xs font-medium tracking-[0.25em] text-[var(--neon-blue)] uppercase'>
          İstanbul&apos;un Güvenilir Diş Kliniği
        </div>
        <h1 className='font-heading text-4xl font-semibold text-[var(--text-primary)] md:text-5xl lg:text-6xl leading-tight'>
          Sağlıklı
          <br />
          Gülüşler İçin
          <br />
          <span className='text-[var(--neon-blue)]'>Doğru Adres</span>
        </h1>
        <p className='max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] md:text-base'>
          Oralistra Diş Kliniği&apos;nde, dijital tanı sistemleri ve modern
          tedavi protokolleriyle gülüşünüzü teknolojinin gücüyle yeniden
          tasarlıyoruz. Her hasta için kişiselleştirilmiş, konfor odaklı ve
          şeffaf bir tedavi deneyimi sunuyoruz.
        </p>
        <div className='flex flex-wrap items-center gap-3'>
          <button
            type='button'
            onClick={handleScrollToAppointment}
            className='rounded-full bg-[var(--neon-blue)] px-6 py-3 text-sm font-bold text-black shadow-[0_0_20px_var(--neon-glow)] transition-all duration-300 hover:bg-[#33ddff]'
          >
            Randevu Al
          </button>
          <a
            href='#hizmetler'
            className='rounded-full border border-slate-600 px-6 py-3 text-sm font-semibold text-slate-200 transition-all duration-300 hover:border-[var(--neon-blue)] hover:text-[var(--neon-blue)] hover:shadow-[0_0_20px_var(--neon-glow)]'
          >
            Hizmetlerimiz
          </a>
        </div>
        <div className='mt-4 grid grid-cols-3 gap-4 rounded-3xl border border-[var(--border)] bg-[var(--bg-card)] p-4 shadow-sm shadow-[0_0_25px_rgba(15,23,42,0.8)] sm:max-w-md'>
          <div>
            <div className='font-heading text-xl font-bold text-[var(--neon-blue)] sm:text-2xl'>
              500+
            </div>
            <div className='text-[11px] text-[var(--text-secondary)]'>
              Mutlu Hasta
            </div>
          </div>
          <div>
            <div className='font-heading text-xl font-bold text-[var(--neon-blue)] sm:text-2xl'>
              10+
            </div>
            <div className='text-[11px] text-[var(--text-secondary)]'>
              Yıl Deneyim
            </div>
          </div>
          <div>
            <div className='font-heading text-xl font-bold text-[var(--neon-blue)] sm:text-2xl'>
              15+
            </div>
            <div className='text-[11px] text-[var(--text-secondary)]'>
              Uzman Hekim
            </div>
          </div>
        </div>
      </div>

      <div className='space-y-5'>
        <div className='relative h-64 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg-card)] shadow-md shadow-[0_0_30px_rgba(0,0,0,0.6)] sm:h-72 lg:h-80'>
          <Image
            src='/gallery/our_clinic.png'
            alt='Oralistra Diş Kliniği - İç mekan'
            fill
            sizes='{min-width: 1024px} 50vw, 100vw'
            className='object-cover'
            priority
          />
          <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent' />
          <div className='absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-[var(--border)] bg-black/60 px-3 py-1 text-xs text-[var(--text-secondary)] backdrop-blur'>
            <Shield className='h-3.5 w-3.5 text-[var(--neon-blue)]' />
            <span>Güvenli ve Hijyenik Klinik Ortamı</span>
          </div>
        </div>
        <div className='grid gap-4 sm:grid-cols-2'>
          <div className='rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-4 shadow-sm transition-all duration-300 hover:border-[color-mix(in_srgb,var(--neon-blue)_40%,transparent)] hover:shadow-[0_0_20px_var(--neon-glow)]'>
            <div className='mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--neon-blue)]/10'>
              <Stethoscope className='h-5 w-5 text-[var(--neon-blue)]' />
            </div>
            <div className='text-sm font-semibold text-[var(--text-primary)]'>
              Dijital Tanı
            </div>
            <p className='mt-1 text-[11px] leading-relaxed text-[var(--text-secondary)]'>
              Yüksek çözünürlüklü görüntüleme sistemleriyle hassas teşhis ve
              planlama.
            </p>
          </div>
          <div className='rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-4 shadow-sm transition-all duration-300 hover:border-[color-mix(in_srgb,var(--neon-blue)_40%,transparent)] hover:shadow-[0_0_20px_var(--neon-glow)]'>
            <div className='mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--neon-blue)]/10'>
              <Sparkles className='h-5 w-5 text-[var(--neon-blue)]' />
            </div>
            <div className='text-sm font-semibold text-[var(--text-primary)]'>
              Estetik Odaklı
            </div>
            <p className='mt-1 text-[11px] leading-relaxed text-[var(--text-secondary)]'>
              Yüz oranlarınıza uygun, doğal görünümlü ve estetik gülüş tasarımı.
            </p>
          </div>
          <div className='rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-4 shadow-sm transition-all duration-300 hover:border-[color-mix(in_srgb,var(--neon-blue)_40%,transparent)] hover:shadow-[0_0_20px_var(--neon-glow)]'>
            <div className='mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--neon-blue)]/10'>
              <Award className='h-5 w-5 text-[var(--neon-blue)]' />
            </div>
            <div className='text-sm font-semibold text-[var(--text-primary)]'>
              Kaliteli Malzeme
            </div>
            <p className='mt-1 text-[11px] leading-relaxed text-[var(--text-secondary)]'>
              Uzun ömürlü ve biyouyumlu materyallerle tedavi güvenliği.
            </p>
          </div>
          <div className='rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-4 shadow-sm transition-all duration-300 hover:border-[color-mix(in_srgb,var(--neon-blue)_40%,transparent)] hover:shadow-[0_0_20px_var(--neon-glow)]'>
            <div className='mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--neon-blue)]/10'>
              <Users className='h-5 w-5 text-[var(--neon-blue)]' />
            </div>
            <div className='text-sm font-semibold text-[var(--text-primary)]'>
              Kişiye Özel Planlama
            </div>
            <p className='mt-1 text-[11px] leading-relaxed text-[var(--text-secondary)]'>
              İhtiyaçlarınıza göre şekillenen kapsamlı tedavi planları.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
