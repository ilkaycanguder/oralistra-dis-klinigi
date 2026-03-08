"use client";

import React from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className='mt-10 border-t border-[var(--border)] bg-[var(--bg-secondary)] px-6 py-8 text-sm text-[var(--text-secondary)] md:px-8 md:py-10'>
      <div className='mx-auto flex max-w-5xl flex-col gap-8 md:flex-row md:justify-between'>
        <div className='space-y-3 md:w-1/3'>
          <div className='font-heading text-lg font-semibold tracking-[0.25em] text-[var(--neon-blue)]'>
            ORALISTRA
          </div>
          <p className='text-xs text-[var(--text-secondary)]'>
            Modern teknoloji ve deneyimli hekim kadrosu ile, ağız ve diş
            sağlığınız için güvenilir ve şeffaf bir tedavi deneyimi sunuyoruz.
          </p>
        </div>
        <div className='space-y-2 md:w-1/3'>
          <div className='text-xs font-semibold uppercase tracking-wide text-[var(--text-primary)]'>
            Hızlı Linkler
          </div>
          <div className='flex flex-col gap-1 text-xs'>
            <a
              href='#hizmetler'
              className='text-[var(--text-secondary)] hover:text-[var(--neon-blue)]'
            >
              Hizmetler
            </a>
            <a
              href='#fiyatlar'
              className='text-[var(--text-secondary)] hover:text-[var(--neon-blue)]'
            >
              Fiyatlar
            </a>
            <a
              href='#galeri'
              className='text-[var(--text-secondary)] hover:text-[var(--neon-blue)]'
            >
              Galeri
            </a>
            <a
              href='#randevu'
              className='text-[var(--text-secondary)] hover:text-[var(--neon-blue)]'
            >
              Randevu Al
            </a>
          </div>
        </div>
        <div className='space-y-3 md:w-1/3'>
          <div className='text-xs font-semibold uppercase tracking-wide text-[var(--text-primary)]'>
            İletişim
          </div>
          <div className='space-y-1 text-xs'>
            <div className='flex items-start gap-2 text-[var(--text-secondary)]'>
              <MapPin className='mt-0.5 h-3.5 w-3.5 text-[var(--neon-blue)]' />
              <span>Bağdat Caddesi No: 123, Kadıköy / İstanbul</span>
            </div>
            <div className='flex items-center gap-2 text-[var(--text-secondary)]'>
              <Phone className='h-3.5 w-3.5 text-[var(--neon-blue)]' />
              <span>0 (212) 555 00 00</span>
            </div>
            <div className='flex items-center gap-2 text-[var(--text-secondary)]'>
              <Mail className='h-3.5 w-3.5 text-[var(--neon-blue)]' />
              <span>info@oralistra.com</span>
            </div>
            <div className='flex items-center gap-2 text-[var(--text-secondary)]'>
              <Clock className='h-3.5 w-3.5 text-[var(--neon-blue)]' />
              <span>Hafta içi 09:00 - 19:00, Cumartesi 10:00 - 17:00</span>
            </div>
          </div>
        </div>
      </div>
      <div className='mt-6 border-t border-[var(--border)] pt-4 text-center text-[11px] text-[var(--text-secondary)]'>
        © {new Date().getFullYear()} Oralistra Diş Kliniği. Tüm hakları saklıdır.
      </div>
    </footer>
  );
};

export default Footer;

