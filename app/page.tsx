"use client";
import { useEffect, useState } from "react";
import Loader from "../components/Loader";
import PageTransition from "../components/PageTransition";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import VideoParallax from "../components/VideoParallax";
import Features from "../components/Features";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2200); // Set to 2200ms as specified in your guide

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Loader isLoading={loading} />
      
      {!loading && (
        <PageTransition>
          <Navbar />
          <Hero />
          <About />
          <VideoParallax />
          <Features />
          <Testimonials />
          <CTA />
          <Footer />
        </PageTransition>
      )}
    </>
  );
}