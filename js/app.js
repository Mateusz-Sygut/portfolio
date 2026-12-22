const leafT = (key) =>
    window.LEAF_I18N?.leafT?.(key) ?? key;

const escapeHtml = (text) => {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
};

const setFormMessage = (el, type, content, asHtml = false) => {
    el.className = `rounded-xl px-4 py-3 text-sm ${type}`;
    if (asHtml) el.innerHTML = content;
    else el.textContent = content;
};

document.addEventListener('DOMContentLoaded', () => {
    if (location.hash === '#projekty' && !document.getElementById('projekty')) {
        location.replace('projekty.html');
        return;
    }

    const navToggle = document.getElementById('navToggle');
    const navMenuMobile = document.getElementById('navMenuMobile');
    if (navToggle && navMenuMobile) {
        navToggle.addEventListener('click', () => navMenuMobile.classList.toggle('hidden'));
        navMenuMobile.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => navMenuMobile.classList.add('hidden'));
        });
    }

    const copyToast = document.getElementById('copyToast');
    let copyToastTimer = null;

    const copyText = async (text) => {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch {
            const area = document.createElement('textarea');
            area.value = text;
            area.setAttribute('readonly', '');
            area.style.position = 'fixed';
            area.style.left = '-9999px';
            document.body.appendChild(area);
            area.select();
            let ok = false;
            try {
                ok = document.execCommand('copy');
            } catch {
                ok = false;
            }
            area.remove();
            return ok;
        }
    };

    const showCopyToast = () => {
        if (!copyToast) return;
        copyToast.textContent = leafT('contact.copied');
        copyToast.classList.add('is-visible');
        clearTimeout(copyToastTimer);
        copyToastTimer = setTimeout(() => copyToast.classList.remove('is-visible'), 1600);
    };

    document.querySelectorAll('[data-copy]').forEach((button) => {
        button.addEventListener('click', async () => {
            const value = button.getAttribute('data-copy')?.trim();
            if (!value) return;
            if (await copyText(value)) showCopyToast();
        });
    });

    const clearLangBtn = document.getElementById('clearLangPref');
    const cookieStatus = document.getElementById('cookieStatus');
    clearLangBtn?.addEventListener('click', () => {
        localStorage.removeItem('leafLang');
        window.LEAF_I18N?.setLang?.('pl');
        if (cookieStatus) cookieStatus.textContent = leafT('cookies.cleared');
    });

    document.querySelectorAll('.offer-btn').forEach((button) => {
        button.addEventListener('click', () => {
            const title = button.closest('.offer-card')?.querySelector('h3')?.textContent?.trim();
            const subject = document.getElementById('temat');
            if (!title || !subject) return;
            subject.value = title;
        });
    });

    const sections = [...document.querySelectorAll('header[id], section[id]')];
    const navLinks = document.querySelectorAll('.nav-link');
    const page = document.body.dataset.page || 'home';
    let pinnedHref = null;
    let pinTimer = null;

    const hrefKey = (href) => {
        if (!href) return '';
        if (href === 'index.html' || href === './' || href === '/') return '#home';
        const hashAt = href.indexOf('#');
        if (hashAt >= 0) return href.slice(hashAt);
        return href;
    };

    const setActiveHref = (key) => {
        navLinks.forEach((link) => {
            link.classList.toggle('active', hrefKey(link.getAttribute('href')) === key);
        });
    };

    const spyMarker = () => {
        const nav = document.querySelector('.site-nav-inner');
        const navBottom = nav ? nav.getBoundingClientRect().bottom : 72;
        return navBottom + Math.min(120, Math.round(window.innerHeight * 0.16));
    };

    const currentSectionId = () => {
        if (!sections.length) return null;
        const nav = document.querySelector('.site-nav-inner');
        const viewTop = nav ? nav.getBoundingClientRect().bottom : 72;
        const viewBottom = window.innerHeight;
        const marker = spyMarker();
        let current = sections[0].id;
        let bestVisible = -1;
        let docked = null;
        for (const section of sections) {
            const rect = section.getBoundingClientRect();
            const visible = Math.max(0, Math.min(rect.bottom, viewBottom) - Math.max(rect.top, viewTop));
            if (visible > bestVisible) {
                bestVisible = visible;
                current = section.id;
            }
            if (rect.top >= viewTop - 16 && rect.top <= marker) docked = section.id;
        }
        if (docked) current = docked;
        const scrolledToEnd =
            window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
        if (scrolledToEnd) current = sections[sections.length - 1].id;
        return current;
    };

    const navHrefForSection = (id) => {
        if (id === 'uslugi') return '#home';
        if (id === 'dlaczego') return '#oferta';
        return id ? `#${id}` : '#home';
    };

    const highlightActiveSection = () => {
        if (page === 'projects') {
            setActiveHref('projekty.html');
            return;
        }
        if (page !== 'home') {
            setActiveHref('');
            return;
        }
        const current = currentSectionId();
        const currentNav = navHrefForSection(current);
        if (pinnedHref) {
            const pinnedId = pinnedHref.startsWith('#') ? pinnedHref.slice(1) : '';
            if (pinnedId && (current === pinnedId || currentNav === pinnedHref)) {
                pinnedHref = null;
                clearTimeout(pinTimer);
                pinTimer = null;
            } else {
                setActiveHref(pinnedHref.startsWith('#') ? navHrefForSection(pinnedHref.slice(1)) : pinnedHref);
                return;
            }
        }
        setActiveHref(currentNav);
    };

    const clearPin = () => {
        pinnedHref = null;
        clearTimeout(pinTimer);
        pinTimer = null;
        highlightActiveSection();
    };

    const pinHref = (href) => {
        pinnedHref = hrefKey(href);
        setActiveHref(pinnedHref);
        clearTimeout(pinTimer);
        pinTimer = setTimeout(clearPin, 3200);
    };

    const revealSections = () => {
        const top = window.scrollY;
        const bottom = top + window.innerHeight;
        document.querySelectorAll('section').forEach((section) => {
            const rect = section.getBoundingClientRect();
            const elTop = rect.top + window.scrollY;
            if (elTop + rect.height > top && elTop < bottom) {
                section.classList.add('section-visible');
            }
        });
    };

    let scrollRaf = null;
    const onScroll = () => {
        if (scrollRaf != null) return;
        scrollRaf = requestAnimationFrame(() => {
            scrollRaf = null;
            highlightActiveSection();
            revealSections();
        });
    };

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (!href || href === '#' || !href.startsWith('#') || href.length < 2) return;
            const target = document.getElementById(href.slice(1));
            if (!target) return;
            e.preventDefault();
            link.blur();
            pinHref(href);
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            history.pushState?.(null, '', href);
        });
    });

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('scrollend', () => {
        if (!pinnedHref) {
            highlightActiveSection();
            return;
        }
        const target = document.getElementById(pinnedHref.slice(1));
        if (!target || target.getBoundingClientRect().top <= spyMarker() + 24) {
            clearPin();
        }
    });
    window.addEventListener('resize', highlightActiveSection);
    window.addEventListener('wheel', () => {
        if (pinnedHref) clearPin();
    }, { passive: true });
    window.addEventListener('touchmove', () => {
        if (pinnedHref) clearPin();
    }, { passive: true });
    if (page === 'home' && location.hash.length > 1) pinHref(location.hash);
    highlightActiveSection();
    revealSections();

    const heroParallax = document.getElementById('heroParallax');
    if (heroParallax && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const movePx = 18;
        const tiltDeg = 3;
        let currentX = 0;
        let currentY = 0;
        let targetX = 0;
        let targetY = 0;
        let rafId = null;

        const updateTransform = () => {
            currentX += (targetX - currentX) * 0.14;
            currentY += (targetY - currentY) * 0.14;
            heroParallax.style.transform =
                `translate3d(${currentX * movePx}px, ${currentY * movePx}px, 0) ` +
                `rotateX(${-currentY * tiltDeg}deg) rotateY(${currentX * tiltDeg}deg)`;
            const idle =
                Math.abs(targetX - currentX) < 0.002 &&
                Math.abs(targetY - currentY) < 0.002 &&
                Math.abs(targetX) < 0.02 &&
                Math.abs(targetY) < 0.02;
            rafId = idle ? null : requestAnimationFrame(updateTransform);
        };

        document.addEventListener('mousemove', (e) => {
            targetX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
            targetY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
            if (rafId === null) rafId = requestAnimationFrame(updateTransform);
        });
        document.body.addEventListener('mouseleave', () => {
            targetX = 0;
            targetY = 0;
        });
    }

    const tablist = document.querySelector('.tech-tabs');
    if (tablist) {
        const tabs = [...tablist.querySelectorAll('[data-tech-tab]')];
        const panels = document.querySelectorAll('[data-tech-panel]');

        const activateTab = (id) => {
            tabs.forEach((tab) => {
                const selected = tab.getAttribute('data-tech-tab') === id;
                tab.setAttribute('aria-selected', String(selected));
                tab.tabIndex = selected ? 0 : -1;
            });
            panels.forEach((panel) => {
                panel.toggleAttribute('hidden', panel.getAttribute('data-tech-panel') !== id);
            });
        };

        tabs.forEach((tab) => {
            tab.addEventListener('click', () => activateTab(tab.getAttribute('data-tech-tab')));
            tab.addEventListener('keydown', (e) => {
                if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
                e.preventDefault();
                const index = tabs.indexOf(tab);
                let next = index;
                if (e.key === 'ArrowRight') next = (index + 1) % tabs.length;
                if (e.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
                if (e.key === 'Home') next = 0;
                if (e.key === 'End') next = tabs.length - 1;
                tabs[next].focus();
                activateTab(tabs[next].getAttribute('data-tech-tab'));
            });
        });
        activateTab('frontend');
    }

    const stackToggle = document.getElementById('stackToggle');
    const techShell = document.getElementById('techShell');
    if (stackToggle && techShell) {
        const phoneStack = window.matchMedia('(max-width: 767px)');
        let stackTouched = false;

        const setStackOpen = (open) => {
            stackToggle.setAttribute('aria-expanded', String(open));
            techShell.classList.toggle('is-collapsed', !open);
        };

        setStackOpen(!phoneStack.matches);
        stackToggle.addEventListener('click', () => {
            stackTouched = true;
            setStackOpen(stackToggle.getAttribute('aria-expanded') !== 'true');
        });
        phoneStack.addEventListener('change', (event) => {
            if (!event.matches) setStackOpen(true);
            else if (!stackTouched) setStackOpen(false);
        });
    }

    const form = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    const submitBtn = form?.querySelector('button[type="submit"]') ?? null;
    const tresc = document.getElementById('tresc');
    const charCount = document.getElementById('charCount');

    if (tresc && charCount) {
        tresc.addEventListener('input', () => {
            const length = tresc.value.length;
            charCount.textContent = `${length}/500`;
            charCount.classList.toggle('over-limit', length > 500);
        });
    }

    const consent = document.getElementById('zgoda');
    const captchaBox = document.getElementById('captchaBox');
    const captchaLabel = document.getElementById('captchaLabel');
    let captchaOk = false;
    let captchaTimer = null;

    const setCaptcha = (ok) => {
        captchaOk = ok;
        if (!captchaBox || !captchaLabel) return;
        captchaBox.dataset.state = ok ? 'ok' : 'verifying';
        captchaLabel.dataset.i18n = ok ? 'contact.captchaOk' : 'contact.captcha';
        captchaLabel.textContent = leafT(captchaLabel.dataset.i18n);
    };

    const startCaptcha = () => {
        window.clearTimeout(captchaTimer);
        setCaptcha(false);
        const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 200 : 1600;
        captchaTimer = window.setTimeout(() => setCaptcha(true), delay);
    };

    if (captchaBox) startCaptcha();
    document.getElementById('langPl')?.addEventListener('click', () => setCaptcha(captchaOk));
    document.getElementById('langEn')?.addEventListener('click', () => setCaptcha(captchaOk));
    document.getElementById('langPlMobile')?.addEventListener('click', () => setCaptcha(captchaOk));
    document.getElementById('langEnMobile')?.addEventListener('click', () => setCaptcha(captchaOk));

    if (form && formMessage) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const temat = document.getElementById('temat').value.trim();
            const message = document.getElementById('tresc').value.trim();

            const errors = [];
            if (!name) errors.push(leafT('form.err.name'));
            if (!email) errors.push(leafT('form.err.email'));
            else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push(leafT('form.err.emailInvalid'));
            if (!message) errors.push(leafT('form.err.body'));
            if (!consent?.checked) errors.push(leafT('form.err.consent'));
            if (!captchaOk) errors.push(leafT('form.err.captcha'));

            if (errors.length) {
                setFormMessage(
                    formMessage,
                    'alert-danger',
                    `<ul class="list-disc list-inside space-y-1">${errors
                        .map((err) => `<li>${escapeHtml(err)}</li>`)
                        .join('')}</ul>`,
                    true
                );
                return;
            }

            if (typeof window.supabase === 'undefined') {
                setFormMessage(formMessage, 'alert-danger', leafT('form.msg.supabaseClient'));
                return;
            }

            const url = window.SUPABASE_URL || '';
            const key = window.SUPABASE_ANON_KEY || '';
            if (!url || !key) {
                setFormMessage(formMessage, 'alert-danger', leafT('form.msg.supabaseKeys'));
                return;
            }

            window._supabaseClient ??= window.supabase.createClient(url, key);

            if (submitBtn) submitBtn.disabled = true;
            setFormMessage(formMessage, 'text-zinc-300', leafT('form.msg.sending'));

            try {
                const { error } = await window._supabaseClient.from('contact_messages').insert(
                    {
                        name,
                        email,
                        subject: temat,
                        message,
                    },
                    { returning: 'minimal' }
                );
                if (error) {
                    setFormMessage(formMessage, 'alert-danger', leafT('form.msg.fail'));
                } else {
                    setFormMessage(formMessage, 'alert-success', leafT('form.msg.ok'));
                    form.reset();
                    startCaptcha();
                    if (charCount) {
                        charCount.textContent = '0/500';
                        charCount.classList.remove('over-limit');
                    }
                }
            } catch {
                setFormMessage(formMessage, 'alert-danger', leafT('form.msg.net'));
            } finally {
                if (submitBtn) submitBtn.disabled = false;
            }
        });
    }
});
