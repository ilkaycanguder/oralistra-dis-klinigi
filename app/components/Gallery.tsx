"use client";

import React from "react";
import Image from "next/image";
import { MapPin, Users, Smile, Shield } from "lucide-react";

const Gallery: React.FC = () => {
  return (
    <section
      id='galeri'
      aria-labelledby='galeri-baslik'
      className='border-t border-[var(--border)] pt-10'
    >
      <div className='mb-8 text-center'>
        <div className='mx-auto mb-4 h-0.5 w-12 bg-[var(--neon-blue)]' />
        <p className='text-xs font-semibold uppercase tracking-[0.25em] text-[var(--neon-blue)]'>
          Galeri
        </p>
        <h2
          id='galeri-baslik'
          className='mt-2 font-heading text-2xl font-semibold text-[var(--text-primary)] md:text-3xl'
        >
          Kliniğimizden Kareler
        </h2>
        <p className='mt-2 text-sm text-[var(--text-secondary)] md:text-base'>
          Modern tasarımlı kliniğimizde, konforlu bir ortamda tedavi
          olabilirsiniz.
        </p>
      </div>
      <div className='grid gap-6 md:grid-cols-2'>
        <div className='group relative min-h-64 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] shadow-md transition-all duration-300 hover:border-[color-mix(in_srgb,var(--neon-blue)_40%,transparent)] hover:shadow-[0_0_25px_var(--neon-glow)]'>
          <Image
            src='/gallery/our_clinic.png'
            alt='Oralistra Diş Kliniği iç mekânı'
            fill
            sizes='{min-width: 768px} 50vw, 100vw'
            className='object-cover'
          />
          <div className='absolute inset-0 bg-black/40' />
          <div className='absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-primary)]/80 px-3 py-1 text-xs text-[var(--text-secondary)] backdrop-blur'>
            <MapPin className='h-3.5 w-3.5 text-[var(--neon-blue)]' />
            <span>Kliniğimiz</span>
          </div>
        </div>
        <div className='group relative min-h-64 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] shadow-md transition-all duration-300 hover:border-[color-mix(in_srgb,var(--neon-blue)_40%,transparent)] hover:shadow-[0_0_25px_var(--neon-glow)]'>
          <Image
            src='/gallery/waiting_area.png'
            alt='Bekleme alanı'
            fill
            sizes='{min-width: 768px} 50vw, 100vw'
            className='object-cover'
          />
          <div className='absolute inset-0 bg-black/40' />
          <div className='absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-primary)]/80 px-3 py-1 text-xs text-[var(--text-secondary)] backdrop-blur'>
            <Users className='h-3.5 w-3.5 text-[var(--neon-blue)]' />
            <span>Bekleme Alanı</span>
          </div>
        </div>
        <div className='group relative min-h-64 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] shadow-md transition-all duration-300 hover:border-[color-mix(in_srgb,var(--neon-blue)_40%,transparent)] hover:shadow-[0_0_25px_var(--neon-glow)]'>
          <Image
            src='/gallery/before_after.png'
            alt='Tedavi öncesi ve sonrası sonuçlar'
            fill
            sizes='{min-width: 768px} 50vw, 100vw'
            className='object-cover'
          />
          <div className='absolute inset-0 bg-black/40' />
          <div className='absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-primary)]/80 px-3 py-1 text-xs text-[var(--text-secondary)] backdrop-blur'>
            <Smile className='h-3.5 w-3.5 text-[var(--neon-blue)]' />
            <span>Tedavi Sonrası</span>
          </div>
        </div>
        <div className='group relative min-h-64 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] shadow-md transition-all duration-300 hover:border-[color-mix(in_srgb,var(--neon-blue)_40%,transparent)] hover:shadow-[0_0_25px_var(--neon-glow)]'>
          <Image
            src='/gallery/sterilazyon.png'
            alt='Sterilizasyon ve hijyen alanı'
            fill
            sizes='{min-width: 768px} 50vw, 100vw'
            className='object-cover'
          />
          <div className='absolute inset-0 bg-black/40' />
          <div className='absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-primary)]/80 px-3 py-1 text-xs text-[var(--text-secondary)] backdrop-blur'>
            <Shield className='h-3.5 w-3.5 text-[var(--neon-blue)]' />
            <span>Sterilizasyon Alanı</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
