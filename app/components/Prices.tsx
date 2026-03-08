"use client";

import React from "react";

const Prices: React.FC = () => {
  const items = [
    { name: "Diş Muayenesi", price: "₺500" },
    { name: "Diş Temizliği", price: "₺800" },
    { name: "Diş Beyazlatma (Klinik)", price: "₺3.500" },
    { name: "Dolgu (Kompozit)", price: "₺1.200" },
    { name: "Kanal Tedavisi", price: "₺4.500" },
    { name: "İmplant (Vida + Üst Yapı)", price: "₺15.000" },
    { name: "Ortodonti (Metal Braket)", price: "₺18.000" },
  ];

  return (
    <section
      id='fiyatlar'
      aria-labelledby='fiyatlar-baslik'
      className='-mx-4 border-t border-[var(--border)] bg-[var(--bg-secondary)] py-10 px-4'
    >
      <div className='mx-auto max-w-6xl'>
        <div className='mb-8 text-center'>
          <div className='mx-auto mb-4 h-0.5 w-12 bg-[var(--neon-blue)]' />
          <p className='text-xs font-semibold uppercase tracking-[0.25em] text-[var(--neon-blue)]'>
            Fiyatlar
          </p>
          <h2
            id='fiyatlar-baslik'
            className='mt-2 font-heading text-2xl font-semibold text-[var(--text-primary)] md:text-3xl'
          >
            Şeffaf ve Güncel Ücretler
          </h2>
          <p className='mt-2 text-xs text-[var(--text-secondary)] md:text-sm'>
            Aşağıdaki fiyatlar 2024 Türkiye koşullarına göre ortalama başlangıç
            ücretleridir.
          </p>
        </div>
        <div className='mx-auto max-w-3xl rounded-3xl border border-[var(--border)] bg-[var(--bg-card)] p-6 shadow-md shadow-[0_0_25px_rgba(0,0,0,0.6)] md:p-8'>
          <dl className='space-y-1 text-sm text-[var(--text-primary)]'>
            {items.map((item) => (
              <div
                key={item.name}
                className='flex items-center justify-between border-b border-[var(--border)] py-3 last:border-none last:pb-0'
              >
                <dt className='pr-2 text-sm text-[var(--text-secondary)]'>
                  {item.name}
                </dt>
                <dd className='pl-2 text-sm font-bold text-[var(--neon-blue)]'>
                  {item.price}
                </dd>
              </div>
            ))}
          </dl>
          <p className='mt-4 text-xs text-[var(--text-secondary)]'>
            * Fiyatlar, yapılacak detaylı muayene ve tedavi planlamasına göre
            değişkenlik gösterebilir. Nihai ücret, hekim bilgilendirmesi
            sonrası netleşir.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Prices;

