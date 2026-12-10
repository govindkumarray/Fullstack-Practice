document.addEventListener('DOMContentLoaded', () => {
    // 1. Horizontal Trending Carousel Navigation
    const container = document.getElementById('trendingContainer');
    const scrollLeftBtn = document.getElementById('scrollLeftBtn');
    const scrollRightBtn = document.getElementById('scrollRightBtn');

    if (container && scrollLeftBtn && scrollRightBtn) {
        const updateScrollButtons = () => {
            const maxScrollLeft = container.scrollWidth - container.clientWidth;
            scrollLeftBtn.classList.toggle('is-hidden', container.scrollLeft <= 4);
            scrollRightBtn.classList.toggle('is-hidden', container.scrollLeft >= maxScrollLeft - 4);
        };

        const getScrollStep = () => Math.max(container.clientWidth * 0.75, 240);

        scrollLeftBtn.addEventListener('click', () => {
            container.scrollBy({ left: -getScrollStep(), behavior: 'smooth' });
        });

        scrollRightBtn.addEventListener('click', () => {
            container.scrollBy({ left: getScrollStep(), behavior: 'smooth' });
        });

        container.addEventListener('scroll', updateScrollButtons, { passive: true });
        window.addEventListener('resize', updateScrollButtons);
        updateScrollButtons();
    }

    // 2. FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach((item) => {
        const btn = item.querySelector('.faq-question');
        if (!btn) return;

        btn.addEventListener('click', () => {
            const isOpen = item.classList.contains('open');
            faqItems.forEach((other) => {
                other.classList.remove('open');
                const otherBtn = other.querySelector('.faq-question');
                if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
            });

            if (!isOpen) {
                item.classList.add('open');
                btn.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // 3. Email CTA Form Validation
    const emailForms = document.querySelectorAll('.email-form');
    emailForms.forEach((form) => {
        const input = form.querySelector('.email');
        const feedback = form.parentElement?.querySelector('.form-feedback');

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!input || !feedback) return;

            const value = input.value.trim();
            const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

            if (!isValid) {
                feedback.textContent = 'Please enter a valid email address.';
                feedback.classList.remove('success');
                input.focus();
                return;
            }

            feedback.textContent = `Welcome! Ready to start membership for ${value}.`;
            feedback.classList.add('success');
        });
    });

    // 4. Sign In Modal
    const modal = document.getElementById('signInModal');
    const openSignInBtn = document.getElementById('openSignInBtn');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const modalForm = document.getElementById('modalSignInForm');
    const modalNote = document.getElementById('modalNote');

    const closeModal = () => {
        if (!modal) return;
        modal.hidden = true;
        if (modalNote) modalNote.textContent = '';
    };

    if (openSignInBtn && modal) {
        openSignInBtn.addEventListener('click', () => {
            modal.hidden = false;
            modal.querySelector('input')?.focus();
        });
    }

    closeModalBtn?.addEventListener('click', closeModal);

    modal?.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && !modal.hidden) {
            closeModal();
        }
    });

    modalForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!modalNote) return;
        const inputs = modalForm.querySelectorAll('input');
        const allFilled = Array.from(inputs).every((inp) => inp.value.trim().length > 0);
        if (!allFilled) {
            modalNote.style.color = '#ff6b6b';
            modalNote.textContent = 'Please enter both your email/mobile number and password.';
            return;
        }
        modalNote.style.color = '#46d369';
        modalNote.textContent = 'Demo preview: Sign In submitted!';
    });
});
