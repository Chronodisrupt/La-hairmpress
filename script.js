import { setupAnimations, setupParallax } from './animations.js';

document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();

    renderServices();
    renderProducts();
    renderTestimonials();
    setupBeforeAfterSlider();

    window.addEventListener('scroll', () => {
        const nav = document.getElementById('navbar');
        if (window.scrollY > 80) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    setupAnimations();
    setupParallax();
});

const services = [
    { title: "Protective Hairstyles", desc: "Twists, flat twists, finger coils, twist outs, and fold & tucks crafted for longevity.", icon: "shield" },
    { title: "Hair Treatments", desc: "Premium apothecary rituals for both natural and permed hair textures.", icon: "droplets" },
    { title: "Hair Locking", desc: "Expert cultivation and maintenance for natural and permed hair.", icon: "anchor" },
    { title: "Bridal Hair Styling", desc: "Bespoke ethereal designs for your most radiant celebration.", icon: "sparkles" },
    { title: "Wig Making", desc: "Custom-made couture units built for protection and versatility.", icon: "crown" },
    { title: "Hair Revamp / Laundry", desc: "Breathe new life into your existing units with professional restoration.", icon: "refresh-cw" },
    { title: "Braiding", desc: "Intricate patterns and tension-free techniques for ultimate scalp health.", icon: "layers" },
    { title: "Crochet Installation", desc: "Seamless texture-matching for a lightweight, transformative look.", icon: "scissors" },
    { title: "Braided Wig Making", desc: "Handcrafted braided units that offer style without the sit-time.", icon: "wand-2" }
];

const products = [
    { name: "Raw Human Hair", price: "250.00", category: "Ethically Sourced", img: "https://r2-bucket.flowith.net/f/9695daacc1a392d1/luxury_wig_product_photography_index_4.jpeg" },
    { name: "Human Hair Blend", price: "145.00", category: "Premium Hybrid", img: "https://images.unsplash.com/photo-1595475884562-073c30d45670?q=80&w=800" },
    { name: "Crochet Braids & Twists", price: "85.00", category: "Artisan Fibers", img: "https://images.unsplash.com/photo-1620331311520-246422fd82f9?q=80&w=800" },
    { name: "Natural Hair Products", price: "60.00", category: "Empress Rituals", img: "https://r2-bucket.flowith.net/f/9f6d1abc7f4488be/premium_hair_products_collection_index_5.jpeg" }
];

const testimonials = [
    { name: "Omowunmi Adebisi", text: "This is one of the best salons in Ibadan for natural hair. She’s so gentle with my hair and treats it like one should treat natural hair. I haven’t had any other salon in Ibadan do this so If you are someone looking for where your natural hair can be pampered as it should, definitely contact La’hairmpress. And oh, she offers home services too!" },
    { name: "Oluwatooni Yinka-Kareem", text: "There's a reason why I'm a repeat client at La'Hairmpress! It's her customer relation and the fact that Layo of La'Hairmpress knows what she's doing!!!" },
    { name: "Taiwo Bello", text: "Has to be the best natural hair salon I have been too! I'm currently on locs and the way La'Hairmpress handles my hair is just absolutely incredible. Love it! Would recommend to anyone that wants the best out of their natural hair" }
];

function renderServices() {
    const grid = document.getElementById('services-grid');
    if (!grid) return;
    grid.innerHTML = services.map(s => `
        <div class="service-card scroll-reveal">
            <div>
                <i data-lucide="${s.icon}" class="service-icon w-10 h-10 mb-10 text-[#D4AF37] transition-all duration-700"></i>
                <h3 class="text-2xl font-serif mb-5">${s.title}</h3>
                <p class="text-sm opacity-80 leading-relaxed font-light">${s.desc}</p>
            </div>
            <button class="service-link mt-10 text-[9px] uppercase tracking-[0.3em] font-bold border-b border-stone-200 pb-2 self-start transition-all duration-300">
                Learn More
            </button>
        </div>
    `).join('');
    lucide.createIcons();
}

function renderProducts() {
    const grid = document.getElementById('products-grid');
    if (!grid) return;
    grid.innerHTML = products.map(p => `
        <div class="product-card scroll-reveal">
            <div class="product-visual aspect-[4/5] mb-6 overflow-hidden relative group">
                <img src="${p.img}" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="${p.name}">
                <div class="product-overlay flex items-center justify-center">
                    <button class="bg-white text-[#3C2A21] px-8 py-3 text-[10px] uppercase tracking-widest font-bold translate-y-10 group-hover:translate-y-0 transition-all duration-500">Shop Now</button>
                </div>
            </div>
            <div class="flex justify-between items-start">
                <div>
                    <h4 class="font-serif text-xl mb-1">${p.name}</h4>
                    <p class="text-stone-400 text-[10px] uppercase tracking-widest">${p.category}</p>
                </div>
                <span class="text-[#D4AF37] font-medium">$${p.price}</span>
            </div>
        </div>
    `).join('');
}

function setupBeforeAfterSlider() {
    const container = document.querySelector('.ba-slider-container');
    const afterImg = document.querySelector('.ba-image-after');
    const handle = document.querySelector('.ba-handle');

    if (!container) return;

    const moveSlider = (e) => {
        let x = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
        let rect = container.getBoundingClientRect();
        let position = ((x - rect.left) / rect.width) * 100;

        if (position < 0) position = 0;
        if (position > 100) position = 100;

        afterImg.style.clipPath = `inset(0 0 0 ${position}%)`;
        handle.style.left = `${position}%`;
    };

    container.addEventListener('mousemove', moveSlider);
    container.addEventListener('touchmove', moveSlider);
}

let activeTestimonial = 0;
function renderTestimonials() {
    const container = document.getElementById('testimonial-slider');
    if (!container) return;
    
    function update() {
        const t = testimonials[activeTestimonial];
        container.innerHTML = `
            <div class="testimonial-slide active text-center px-6 max-w-2xl opacity-0 translate-y-4 transition-all duration-1000" id="current-testimonial">
                <p class="text-2xl lg:text-3xl italic font-serif leading-relaxed mb-10 text-white">"${t.text}"</p>
                <div class="w-12 h-[1px] bg-[#D4AF37] mx-auto mb-6"></div>
                <p class="uppercase tracking-[0.4em] text-[10px] font-bold text-[#D4AF37]">${t.name}</p>
            </div>
        `;
        
        setTimeout(() => {
            const el = document.getElementById('current-testimonial');
            if (el) el.classList.remove('opacity-0', 'translate-y-4');
        }, 100);

        activeTestimonial = (activeTestimonial + 1) % testimonials.length;
    }

    update();
    setInterval(update, 6000);
}
