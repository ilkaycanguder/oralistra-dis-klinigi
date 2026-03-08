"use client";

import React from "react";
import {
  Stethoscope,
  Sparkles,
  Activity,
  Bone,
  AlignCenter,
  Smile,
} from "lucide-react";

const Services: React.FC = () => {
  const services = [
    {
      icon: <Stethoscope className='h-4 w-4 text-[var(--neon-blue)]' />,
      title: "Diş Muayenesi",
      description:
        "Düzenli kontroller ile olası problemleri erken dönemde tespit ediyoruz.",
    },
    {
      icon: <Sparkles className='h-4 w-4 text-[var(--neon-blue)]' />,
      title: "Diş Beyazlatma",
      description:
        "Klinik ortamda kontrollü beyazlatma ile aydınlık ve homojen bir gülüş.",
    },
    {
      icon: <Activity className='h-4 w-4 text-[var(--neon-blue)]' />,
      title: "Kanal Tedavisi",
      description:
        "Ağrılı dişleri, kök kanal tedavisi ile çekime gerek kalmadan koruyoruz.",
    },
    {
      icon: <Bone className='h-4 w-4 text-[var(--neon-blue)]' />,
      title: "İmplant Tedavisi",
      description:
        "Doğal diş görünümüne sahip, konforlu çiğneme sağlayan implant uygulamaları.",
    },
    {
      icon: <AlignCenter className='h-4 w-4 text-[var(--neon-blue)]' />,
      title: "Ortodonti (Braket)",
      description:
        "Çocuk ve yetişkinlere özel braket veya şeffaf plak tedavi seçenekleri.",
    },
    {
      icon: <Smile className='h-4 w-4 text-[var(--neon-blue)]' />,
      title: "Diş Temizliği",
      description:
        "Diş taşı temizliği ve parlatma ile daha sağlıklı diş eti ve ferah nefes.",
    },
  ];

  return (
    <section
      id='hizmetler'
      aria-labelledby='hizmetler-baslik'
      className='border-t border-[var(--border)] pt-12'
    >
      <div className='mb-10 text-center'>
        <div className='mx-auto mb-4 h-0.5 w-12 bg-[var(--neon-blue)]' />
        <p className='text-xs font-semibold uppercase tracking-[0.25em] text-[var(--neon-blue)]'>
          Hizmetler
        </p>
        <h2
          id='hizmetler-baslik'
          className='mt-2 font-heading text-2xl font-semibold text-[var(--text-primary)] md:text-3xl'
        >
          Uzmanlık Alanlarımız
        </h2>
        <p className='mt-2 text-sm text-[var(--text-secondary)] md:text-base'>
          Fonksiyonel, estetik ve uzun ömürlü tedavi seçeneklerini ileri
          teknoloji ile bir araya getiriyoruz.
        </p>
      </div>
      <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
        {services.map((item) => (
          <div
            key={item.title}
            className='rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--neon-blue)_40%,transparent)] hover:shadow-[0_0_25px_var(--neon-glow)]'
          >
            <div className='mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--neon-blue)]/10'>
              {item.icon}
            </div>
            <h3 className='mb-2 text-sm font-semibold text-[var(--text-primary)] md:text-base'>
              {item.title}
            </h3>
            <p className='text-xs leading-relaxed text-[var(--text-secondary)] md:text-sm'>
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;

