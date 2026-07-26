/* ==========================================================================
   ANIMATION.JS — GSAP + ScrollTrigger scroll animations
   Works across: index.html, reviews.html, contact.html, FAQ.html
   Every animation is guarded (checks element exists) so this single file
   can be safely included on every page without throwing errors.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {

    // Bail out gracefully if GSAP didn't load (e.g. no internet / CDN blocked)
    if (typeof gsap === "undefined") {
        console.warn("GSAP not found — animations skipped.");
        return;
    }

    // Register ScrollTrigger if it loaded; otherwise we just skip scroll-based bits
    const hasScrollTrigger = typeof ScrollTrigger !== "undefined";
    if (hasScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
    } else {
        console.warn("GSAP ScrollTrigger not found — scroll animations skipped. Load ScrollTrigger.min.js before animation.js.");
    }

    // Respect users who prefer less motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    gsap.defaults({ ease: "power3.out" });

    /* Small helper: only build a ScrollTrigger reveal if the trigger element exists */
    const reveal = (targets, vars = {}, triggerEl = null, scrollVars = {}) => {
        const els = gsap.utils.toArray(targets);
        if (!els.length) return;

        const tweenVars = {
            opacity: 0,
            y: 40,
            duration: 0.9,
            stagger: 0.15,
            ...vars
        };

        if (hasScrollTrigger) {
            tweenVars.scrollTrigger = {
                trigger: triggerEl || els[0],
                start: "top 85%",
                toggleActions: "play none none reverse",
                ...scrollVars
            };
        }

        gsap.from(els, tweenVars);
    };

    /* ============================================================
       1. HERO SECTION (index.html) — plays on load, not on scroll
       ============================================================ */
    const heroContent = document.querySelector(".hero-content");
    if (heroContent) {
        const heroTl = gsap.timeline({ delay: 0.3 });
        const heroHeading = heroContent.querySelector("h1");
        const heroPara = heroContent.querySelector("p");
        const heroBtn = heroContent.querySelector(".hero-btn");

        if (heroHeading) heroTl.from(heroHeading, { opacity: 0, y: 30, duration: 1 });
        if (heroPara) heroTl.from(heroPara, { opacity: 0, y: 20, duration: 0.8 }, "-=0.5");
        if (heroBtn) heroTl.from(heroBtn, { opacity: 0, y: 20, scale: 0.9, duration: 0.6 }, "-=0.4");
    }

    /* ============================================================
       2. REVIEW TEASER SECTION (index.html)
       ============================================================ */
    const teaserHeading = document.querySelector("#review-teaser h2");
    if (teaserHeading) {
        reveal(teaserHeading, { y: 30, duration: 0.8 });
    }

    const teaserCard = document.querySelector(".review-teaser-card");
    if (teaserCard) {
        reveal(teaserCard, { y: 50, scale: 0.97, duration: 1 });
    }

    /* ============================================================
   3. ABOUT US SECTION (index.html)
   ============================================================ */
const aboutImg = document.querySelector("#aboutus .main-img");
const aboutText = document.querySelector("#aboutus .about-text-content");

if (aboutImg) {
    gsap.from(aboutImg, {
        opacity: 0,
        duration: 0.8,
        scrollTrigger: hasScrollTrigger ? {
            trigger: "#aboutus",
            start: "top 80%",
            toggleActions: "play none none reverse"
        } : undefined
    });
}

if (aboutText) {
    const aboutChildren = aboutText.children.length ? aboutText.children : [aboutText];
    gsap.from(aboutChildren, {
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: hasScrollTrigger ? {
            trigger: "#aboutus",
            start: "top 80%",
            toggleActions: "play none none reverse"
        } : undefined
    });
}
    /* ============================================================
       4. SERVICES SECTION (index.html)
       ============================================================ */
    const serviceHeader = document.querySelector(".service-header");
    const serviceDesc = document.querySelector(".service-desc");
    if (serviceHeader) {
        reveal([serviceHeader, serviceDesc].filter(Boolean), { y: 30, duration: 0.8 });
    }

    // Each category block: heading fades up, then its carousel scales+fades in
    document.querySelectorAll("#service .category-block").forEach((block) => {
        const heading = block.querySelector("h3");
        const carousel = block.querySelector(".carousel");

        const tl = gsap.timeline({
            scrollTrigger: hasScrollTrigger ? {
                trigger: block,
                start: "top 80%",
                toggleActions: "play none none reverse"
            } : undefined
        });

        if (heading) tl.from(heading, { opacity: 0, y: 25, duration: 0.7 });
        if (carousel) tl.from(carousel, { opacity: 0, y: 40, scale: 0.96, duration: 0.8 }, heading ? "-=0.3" : 0);
    });

    /* ============================================================
       5. CUSTOM GIFT SHOWCASE SECTION (index.html)
       ============================================================ */
    const giftVideo = document.querySelector(".video-frame-wrap");
    const giftContentCol = document.querySelector(".custom-gift-section .col-lg-7");

    if (giftVideo) {
        gsap.from(giftVideo, {
            opacity: 0,
            x: -50,
            scale: 0.92,
            duration: 1,
            scrollTrigger: hasScrollTrigger ? {
                trigger: ".custom-gift-section",
                start: "top 70%",
                toggleActions: "play none none reverse"
            } : undefined
        });
    }

    if (giftContentCol) {
        const giftItems = [
            giftContentCol.querySelector(".badge"),
            giftContentCol.querySelector("h2"),
            giftContentCol.querySelector("p"),
            ...giftContentCol.querySelectorAll("ul li"),
            giftContentCol.querySelector("a.btn")
        ].filter(Boolean);

        gsap.from(giftItems, {
            opacity: 0,
            x: 50,
            duration: 0.7,
            stagger: 0.12,
            scrollTrigger: hasScrollTrigger ? {
                trigger: ".custom-gift-section",
                start: "top 70%",
                toggleActions: "play none none reverse"
            } : undefined
        });
    }

    /* ============================================================
       6. FAQ SECTION (index.html AND FAQ.html — same markup pattern)
       ============================================================ */
    document.querySelectorAll(".faq-section").forEach((section) => {
        const badge = section.querySelector(".badge");
        const heading = section.querySelector("h2");
        const desc = section.querySelector("p.text-secondary");
        const items = section.querySelectorAll(".accordion-item");
        const exploreBtn = section.querySelector(".btn-explore-more");

        const headerEls = [badge, heading, desc].filter(Boolean);
        if (headerEls.length) {
            gsap.from(headerEls, {
                opacity: 0,
                y: 25,
                duration: 0.7,
                stagger: 0.1,
                scrollTrigger: hasScrollTrigger ? {
                    trigger: section,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                } : undefined
            });
        }

        if (items.length) {
            gsap.from(items, {
                opacity: 0,
                y: 30,
                duration: 0.6,
                stagger: 0.1,
                scrollTrigger: hasScrollTrigger ? {
                    trigger: items[0],
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                } : undefined
            });
        }

        if (exploreBtn) {
            gsap.from(exploreBtn, {
                opacity: 0,
                y: 20,
                duration: 0.6,
                scrollTrigger: hasScrollTrigger ? {
                    trigger: exploreBtn,
                    start: "top 90%",
                    toggleActions: "play none none reverse"
                } : undefined
            });
        }
    });

    /* ============================================================
       7. FOOTER (index.html)
       ============================================================ */
    const footerBrand = document.querySelector(".footer-brand");
    const footerCols = document.querySelectorAll(".footer-col");

    if (footerBrand || footerCols.length) {
        const footerEls = [footerBrand, ...footerCols].filter(Boolean);
        gsap.from(footerEls, {
            opacity: 0,
            y: 30,
            duration: 0.8,
            stagger: 0.1,
            scrollTrigger: hasScrollTrigger ? {
                trigger: ".site-footer",
                start: "top 90%",
                toggleActions: "play none none reverse"
            } : undefined
        });
    }

//     /* ============================================================
//        8. REVIEWS PAGE (reviews.html) — hero on load, cards on scroll
//        ============================================================ */
//     const reviewsHeader = document.querySelector("header .container.py-4");
//     if (reviewsHeader) {
//         const headerTl = gsap.timeline({ delay: 0.2 });
//         const badge = reviewsHeader.querySelector(".badge");
//         const heading = reviewsHeader.querySelector("h1");
//         const para = reviewsHeader.querySelector("p");
//         const btn = reviewsHeader.querySelector("button");

//         [badge, heading, para, btn].forEach((el, i) => {
//             if (!el) return;
//             headerTl.from(el, { opacity: 0.9, y: 25, duration: 0.7 }, i === 0 ? 0 : "-=0.4");
//         });
//     }

//     const filterBtns = document.querySelectorAll("main .d-flex.flex-wrap .btn");
//     if (filterBtns.length) {
//         reveal(filterBtns, { y: 15, duration: 0.5, stagger: 0.08 }, filterBtns[0]);
//     }

//     // Review cards — batch reveal so cards animate as they individually enter view
//     const reviewCards = document.querySelectorAll(".review-card");
//     if (reviewCards.length) {
//         if (hasScrollTrigger) {
//             ScrollTrigger.batch(reviewCards, {
//                 start: "top 88%",
//                 onEnter: (batch) => gsap.from(batch, {
//                     opacity: 0,
//                     y: 40,
//                     scale: 0.96,
//                     duration: 0.6,
//                     stagger: 0.12
//                 }),
//                 once: true
//             });
//         } else {
//             gsap.from(reviewCards, { opacity: 0, y: 40, duration: 0.6, stagger: 0.1 });
//         }
//     }
//     window.addEventListener("load", () => {
//     ScrollTrigger.refresh();
// });

    /* ============================================================
       9. CONTACT PAGE (contact.html)
       ============================================================ */
    const contactHeadingWrap = document.querySelector(".contact-heading-wrap");
    const contactCard = document.querySelector(".contact-card");

    if (contactHeadingWrap) {
        reveal(contactHeadingWrap, { y: 25, duration: 0.7 });
    }

    if (contactCard) {
        const contactVisual = contactCard.querySelector(".contact-visual");
        const contactForm = contactCard.querySelector(".contact-form");

        const tl = gsap.timeline({
            scrollTrigger: hasScrollTrigger ? {
                trigger: contactCard,
                start: "top 80%",
                toggleActions: "play none none reverse"
            } : undefined
        });

        if (contactVisual) tl.from(contactVisual, { opacity: 0, x: -40, duration: 0.8 });
        if (contactForm) tl.from(contactForm, { opacity: 0, x: 40, duration: 0.8 }, contactVisual ? "-=0.5" : 0);
    }

    /* ============================================================
       10. PARTNER MARQUEE RIBBON (index.html) — fade the ribbon in
           (does NOT touch the existing CSS moveLeft/moveRight scroll)
       ============================================================ */
    const partnersRibbonWrap = document.querySelector(".partners-ribbon")?.closest(".container-fluid");
    if (partnersRibbonWrap) {
        reveal(partnersRibbonWrap, { y: 0, duration: 1 });
    }

    /* ============================================================
       Refresh ScrollTrigger once everything (images/video/fonts)
       has settled, so trigger positions stay accurate.
       ============================================================ */
    if (hasScrollTrigger) {
        window.addEventListener("load", () => ScrollTrigger.refresh());
    }

});
