export function setupAnimations() {
    gsap.registerPlugin(ScrollTrigger);


    const heroTl = gsap.timeline();
    heroTl.to(".fade-up", {
        opacity: 1,
        y: 0,
        duration: 1.8,
        stagger: 0.3,
        ease: "power4.out",
        delay: 0.2
    });


    const reveals = document.querySelectorAll('.scroll-reveal');
    reveals.forEach((el) => {
        gsap.fromTo(el, 
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 1.5,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%",
                    toggleActions: "play none none none"
                }
            }
        );
    });


    const images = document.querySelectorAll('.reveal-image');
    images.forEach(img => {
        gsap.fromTo(img, 
            { clipPath: "inset(0 0 100% 0)", scale: 1.1 },
            {
                clipPath: "inset(0 0 0% 0)",
                scale: 1,
                duration: 2.5,
                ease: "expo.inOut",
                scrollTrigger: {
                    trigger: img,
                    start: "top 80%"
                }
            }
        );
    });


    gsap.from(".product-card", {
        scrollTrigger: {
            trigger: "#products",
            start: "top 70%",
        },
        opacity: 0,
        y: 80,
        duration: 1.5,
        stagger: 0.2,
        ease: "power3.out"
    });


    gsap.from(".reveal-text", {
        scrollTrigger: {
            trigger: ".reveal-text",
            start: "top 90%",
        },
        opacity: 0,
        y: 40,
        duration: 2,
        ease: "power2.out"
    });
}

export function setupParallax() {

    gsap.to(".hero-parallax img", {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: 1
        }
    });


    const luxuryLines = document.querySelectorAll('.luxury-line-small');
    luxuryLines.forEach(line => {
        gsap.from(line, {
            width: 0,
            opacity: 0,
            duration: 2.5,
            ease: "power4.inOut",
            scrollTrigger: {
                trigger: line,
                start: "top 90%"
            }
        });
    });
}
