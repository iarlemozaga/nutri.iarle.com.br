"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Feedbacks from "@/components/Feedbacks";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
    const mainRef = useRef<HTMLElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        // Hero entrance
        gsap.from(".hero-badge", { opacity: 0, y: 30, duration: 0.8 });
        gsap.from(".hero h1", { opacity: 0, y: 40, duration: 1, delay: 0.2, ease: "back.out(0.6)" });
        gsap.from(".hero p", { opacity: 0, y: 20, duration: 0.8, delay: 0.4 });
        gsap.from(".btn-group", { opacity: 0, y: 30, duration: 0.8, delay: 0.6 });

        // Floating shapes
        gsap.to(".shape-1", { x: 40, y: -20, duration: 12, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.to(".shape-2", { x: -30, y: 30, duration: 15, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.to(".shape-3", { x: 20, y: 25, duration: 10, repeat: -1, yoyo: true });

        // Scroll reveals
        const fadeElements = [".service-card", ".portfolio-item", ".feedbacks-member", ".contact-wrapper"];
        fadeElements.forEach(selector => {
            gsap.fromTo(selector,
                        { opacity: 0, y: 50 },
                        {
                            opacity: 1,
                            y: 0,
                            duration: 0.9,
                            stagger: 0.12,
                            scrollTrigger: {
                                trigger: selector,
                                start: "top 85%",
                                toggleActions: "play none none none",
                            }
                        }
            );
        });

        gsap.from(".section-title", {
            scrollTrigger: { trigger: ".section-title", start: "top 85%" },
            opacity: 0,
            x: -40,
            duration: 0.7,
        });
        gsap.from(".section-sub", {
            scrollTrigger: { trigger: ".section-sub", start: "top 88%" },
            opacity: 0,
            x: -30,
            duration: 0.6,
        });

        // Header background on scroll
        ScrollTrigger.create({
            start: "top -10",
            onUpdate: (self) => {
                const header = document.querySelector('header');
                if (header) {
                    header.style.background = self.progress > 0 ? "rgba(5,5,5,0.85)" : "rgba(5,5,5,0.7)";
                }
            }
        });

        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    }, []);

    return (
        <main ref={mainRef}>
        <Header />
        <Hero />
        <Services />
     {/*<Portfolio />*/}
        <Feedbacks />
        <Contact />
        <Footer />
        </main>
    );
}
