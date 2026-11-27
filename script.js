//====================  Navbar Responsive JS===============

        // ১. এলিমেন্টগুলো সিলেক্ট করা
        const navbar = document.getElementById('navbar');
        const hamburger = document.getElementById('hamburger');
        const navLinks = document.getElementById('navLinks');
        const searchBtn = document.getElementById('searchBtn');
        const searchBox = document.getElementById('searchBox');
        const hamburgerIcon = hamburger.querySelector('i');

        // ২. স্ক্রল ইফেক্ট (Sticky Navbar Animation)
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // ৩. মোবাইল মেনু টগল (Open/Close Mobile Menu)
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // আইকন পরিবর্তন (Bars থেকে Cross চিহ্ন)
            if (navLinks.classList.contains('active')) {
                hamburgerIcon.classList.remove('fa-bars');
                hamburgerIcon.classList.add('fa-times');
            } else {
                hamburgerIcon.classList.remove('fa-times');
                hamburgerIcon.classList.add('fa-bars');
            }
        });

        // ৪. সার্চ বক্স টগল (Search Input Show/Hide)
        searchBtn.addEventListener('click', () => {
            searchBox.classList.toggle('active');
        });

//====================  Contact us section JS===============

document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    const fullName = document.getElementById('fullName');
    const email = document.getElementById('email');
    const message = document.getElementById('message');

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    const formSuccess = document.getElementById('formSuccess');
    const submitBtn = document.getElementById('submitBtn');

    // ইমেইল ভ্যালিডেশন ফাংশন
    function isValidEmail(emailValue) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(emailValue);
    }

    // ফর্ম সাবমিট ইভেন্ট
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // পেজ রিলোড হওয়া বন্ধ করবে

        let isFormValid = true;

        // ১. নাম চেক করা
        if (fullName.value.trim() === '') {
            nameError.textContent = 'Please enter your full name.';
            fullName.style.borderColor = '#d9534f';
            isFormValid = false;
        } else {
            nameError.textContent = '';
            fullName.style.borderColor = '#ebdadd';
        }

        // ২. ইমেইল চেক করা
        if (email.value.trim() === '') {
            emailError.textContent = 'Please enter your email address.';
            email.style.borderColor = '#d9534f';
            isFormValid = false;
        } else if (!isValidEmail(email.value.trim())) {
            emailError.textContent = 'Please enter a valid email address.';
            email.style.borderColor = '#d9534f';
            isFormValid = false;
        } else {
            emailError.textContent = '';
            email.style.borderColor = '#ebdadd';
        }

        // ৩. মেসেজ চেক করা
        if (message.value.trim().length < 10) {
            messageError.textContent = 'Please write a message (at least 10 characters).';
            message.style.borderColor = '#d9534f';
            isFormValid = false;
        } else {
            messageError.textContent = '';
            message.style.borderColor = '#ebdadd';
        }

        // সব তথ্য সঠিক হলে সাবমিট সিমুলেশন
        if (isFormValid) {
            submitBtn.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.innerHTML = '<span>Send Message</span> <i class="fas fa-paper-plane"></i>';
                submitBtn.disabled = false;
                formSuccess.style.display = 'flex';
                contactForm.reset();

                // ৫ সেকেন্ড পর সাকসেস মেসেজ হাইড হবে
                setTimeout(() => {
                    formSuccess.style.display = 'none';
                }, 5000);
            }, 1000);
        }
    });
});


//====================smoothly browse for JS===============

document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-links li a");
    const navMenu = document.getElementById("navLinks");
    const hamburgerIcon = document.querySelector("#hamburger i");
    const scrollTopBtn = document.getElementById("scrollTopBtn");

    // ১. স্মুথ স্ক্রল এবং মোবাইলে লিংকে ক্লিক করলে মেনু অটো-ক্লোজ হওয়া
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            const targetId = this.getAttribute("href");
            if (targetId === "#") return;

            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                e.preventDefault();
                targetSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

                // মোবাইল মেনু খোলা থাকলে তা বন্ধ করে দেবে
                if (navMenu && navMenu.classList.contains("active")) {
                    navMenu.classList.remove("active");
                    if (hamburgerIcon) {
                        hamburgerIcon.classList.remove("fa-times");
                        hamburgerIcon.classList.add("fa-bars");
                    }
                }
            }
        });
    });

    // ২. স্ক্রল করার সময় Active Section হাইলাইট ও Back-to-Top বাটন দেখানো
    window.addEventListener("scroll", () => {
        let currentSection = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 130;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute("id");
            }
        });

        // ন্যাভবারের অ্যাক্টিভ লিংক আপডেট
        navLinks.forEach(link => {
            link.classList.remove("active-link");
            if (link.getAttribute("href") === `#${currentSection}`) {
                link.classList.add("active-link");
            }
        });

        // ৩০০ পিক্সেল নিচে নামলে Scroll-to-Top বাটন দেখাবে
        if (scrollTopBtn) {
            if (window.scrollY > 300) {
                scrollTopBtn.classList.add("show");
            } else {
                scrollTopBtn.classList.remove("show");
            }
        }
    });

    // ৩. Scroll-to-Top বাটনে ক্লিক করলে একদম ওপরে চলে যাবে
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }
});



//====================  Navbar Responsive JS===============
document.addEventListener("DOMContentLoaded", () => {
    // আপনার Python FastAPI Backend Endpoint
    const AI_BACKEND_URL = "http://127.0.0";

    const launcherBtn = document.getElementById("launcherBtn");
    const closeChatBtn = document.getElementById("closeChatBtn");
    const clearChatBtn = document.getElementById("clearChatBtn");
    const chatWindow = document.getElementById("chatWindow");
    const launcherBadge = document.getElementById("launcherBadge");
    const chatForm = document.getElementById("chatForm");
    const chatInput = document.getElementById("chatInput");
    const chatMessages = document.getElementById("chatMessages");

    // ১. চ্যাট উইন্ডো ওপেন/ক্লোজ করা
    function toggleChatWindow() {
        chatWindow.classList.toggle("active");
        launcherBtn.classList.toggle("is-open");

        if (chatWindow.classList.contains("active")) {
            launcherBadge.style.opacity = "0";
            launcherBadge.style.pointerEvents = "none";
            chatInput.focus();
        } else {
            launcherBadge.style.opacity = "1";
            launcherBadge.style.pointerEvents = "auto";
        }
    }

    launcherBtn.addEventListener("click", toggleChatWindow);
    closeChatBtn.addEventListener("click", toggleChatWindow);

    // ২. চ্যাট হিস্ট্রি ক্লিয়ার করা
    clearChatBtn.addEventListener("click", () => {
        chatMessages.innerHTML = `
            <div class="message bot-msg">
                Chat cleared! ✨ How else can I assist you with your skincare or makeup routine today?
            </div>
        `;
    });

    // ৩. স্ক্রিনে মেসেজ রেন্ডার করা
    function appendMessage(text, sender) {
        const msgDiv = document.createElement("div");
        msgDiv.className = `message ${sender === "user" ? "user-msg" : "bot-msg"}`;
        msgDiv.innerHTML = text;
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // ৪. টাইপিং ডটস অ্যানিমেশন কন্ট্রোল
    function showTyping() {
        const typingDiv = document.createElement("div");
        typingDiv.className = "typing-dots";
        typingDiv.id = "typingDots";
        typingDiv.innerHTML = "<span></span><span></span><span></span>";
        chatMessages.appendChild(typingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function hideTyping() {
        const typingDiv = document.getElementById("typingDots");
        if (typingDiv) typingDiv.remove();
    }

    // ৫. স্মার্ট ফলব্যাক AI রেসপন্স (যদি Python সার্ভার অফলাইন থাকে)
    function getSmartFallbackReply(query) {
        const q = query.toLowerCase();
        if (q.includes("oily") || q.includes("acne")) {
            return "For oily & acne-prone skin, start with our <strong>Rosewater Foam Cleanser ($24)</strong> followed by lightweight <strong>Invisible Mineral SPF 50 ($29)</strong> to control shine without clogging pores! 💧";
        } else if (q.includes("vitamin c") || q.includes("glow") || q.includes("dark")) {
            return "Our #1 bestseller <strong>Vitamin C Radiance Serum ($34)</strong> fades dark spots and boosts natural glow within 2 weeks. Apply 3 drops every morning before sunscreen! ✨";
        } else if (q.includes("dry") || q.includes("hydrat")) {
            return "For deep 24-hour hydration, try our <strong>Hyaluronic Barrier Cream ($38)</strong>. It repairs dry skin overnight with ceramides! 🌸";
        } else if (q.includes("sunscreen") || q.includes("spf")) {
            return "Our <strong>Invisible Mineral SPF 50 ($29)</strong> leaves zero white cast and feels weightless under makeup! ☀️";
        } else {
            return "I'd love to help! You can take our <strong>60-second AI Skin Quiz</strong> on this page or ask me about cleansers, serums, moisturizers, or makeup shades. 💖";
        }
    }

    // ৬. AI ব্যাকএন্ডে মেসেজ পাঠানো
    async function handleUserQuery(userText) {
        if (!userText.trim()) return;

        appendMessage(userText, "user");
        
        // কুইক চিপস থাকলে হাইড করা
        const chips = document.getElementById("quickChips");
        if (chips) chips.style.display = "none";

        showTyping();

        try {
            // আপনার Python FastAPI সার্ভারে রিকোয়েস্ট পাঠানো হচ্ছে
            const response = await fetch(AI_BACKEND_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: userText })
            });

            if (!response.ok) throw new Error("Backend offline");

            const data = await response.json();
            hideTyping();
            appendMessage(data.reply, "bot");

        } catch (error) {
            // ব্যাকএন্ড চালু না থাকলে স্মার্ট ফলব্যাক উত্তর দেখাবে
            setTimeout(() => {
                hideTyping();
                const fallbackReply = getSmartFallbackReply(userText);
                appendMessage(fallbackReply, "bot");
            }, 800);
        }
    }

    // ৭. ফর্ম সাবমিট ও কুইক চিপস ইভেন্ট
    chatForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = chatInput.value;
        chatInput.value = "";
        handleUserQuery(text);
    });

    document.querySelectorAll(".chip-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const msg = btn.getAttribute("data-msg");
            handleUserQuery(msg);
        });
    });
});



//====================  Navbar Responsive JS===============

//====================  Navbar Responsive JS===============
