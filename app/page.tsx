"use client";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Prices from "./components/Prices";
import Gallery from "./components/Gallery";
import AppointmentForm from "./components/AppointmentForm";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";

export default function Home() {
  return (
    <main>
      <Navbar />
      <div className='mx-auto flex max-w-6xl flex-col gap-24 px-4 pb-16 pt-10 md:pt-14'>
        <Hero />
        <Services />
        <Prices />
        <Gallery />
        <AppointmentForm />
      </div>
      <Footer />
      <Chatbot />
    </main>
  );
}
