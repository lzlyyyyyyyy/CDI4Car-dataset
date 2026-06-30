/* ============================================
   CDI4Car Dataset Platform - 交互脚本
   ============================================ */

(function () {
    'use strict';

    // ============================================
    // 多语言切换 (i18n)
    // ============================================

    let currentLang = 'en';

    function setLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('cdi4car-lang', lang);
        
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (i18n[key]) {
                el.textContent = i18n[key][lang];
            }
        });
        
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (i18n[key]) {
                el.placeholder = i18n[key][lang];
            }
        });
        
        document.querySelectorAll('[data-i18n-title]').forEach(el => {
            const key = el.getAttribute('data-i18n-title');
            if (i18n[key]) {
                el.title = i18n[key][lang];
            }
        });

        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === lang);
        });
    }

    const langSwitch = document.getElementById('langSwitch');
    if (langSwitch) {
        langSwitch.addEventListener('click', (e) => {
            if (e.target.classList.contains('lang-btn')) {
                setLanguage(e.target.dataset.lang);
            }
        });
    }

    const savedLang = localStorage.getItem('cdi4car-lang');
    setLanguage(savedLang || 'en');

    // ============================================
    // 导航栏滚动效果
    // ============================================

    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    function onScroll() {
        if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        updateActiveNavLink();
    }

    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.scrollY + 120;
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // 响应式菜单切换
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // 点击菜单项后关闭移动菜单
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });

    // ============================================
    // Hero 统计数字动画
    // ============================================

    const heroStats = document.getElementById('heroStats');

    function animateCount(el) {
        const target = parseInt(el.dataset.target, 10);
        const duration = 1800;
        const startTime = performance.now();

        function update(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = Math.floor(eased * target);
            el.textContent = value.toLocaleString();
            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.textContent = target.toLocaleString();
            }
        }

        requestAnimationFrame(update);
    }

    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const values = entry.target.querySelectorAll('.stat-value');
                values.forEach(val => animateCount(val));
                statObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    if (heroStats) {
        statObserver.observe(heroStats);
    }

    // ============================================
    // 数据集详情 Tabs
    // ============================================

    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.dataset.tab;
            tabButtons.forEach(b => b.classList.remove('active'));
            tabPanels.forEach(p => p.classList.remove('active'));
            btn.classList.add('active');
            const panel = document.querySelector(`.tab-panel[data-panel="${tabId}"]`);
            if (panel) panel.classList.add('active');
        });
    });

    // ============================================
    // 数据集申请表单提交 (FormSubmit)
    // ============================================

    const accessForm = document.getElementById('accessForm');
    if (accessForm) {
        accessForm.addEventListener('submit', (e) => {
            const formData = new FormData(accessForm);
            const name = formData.get('name') || '';
            const email = formData.get('email') || '';
            const institution = formData.get('institution') || '';
            const description = formData.get('description') || '';
            const agree = accessForm.querySelector('input[name="agree"]').checked;

            if (!name.trim() || !email.trim() || !institution.trim() || !description.trim()) {
                e.preventDefault();
                showToast(i18n['toast_fill_all'] ? i18n['toast_fill_all'][currentLang] : '请完整填写必填字段', 'error');
                return;
            }
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                e.preventDefault();
                showToast(i18n['toast_valid_email'] ? i18n['toast_valid_email'][currentLang] : '请输入有效的邮箱地址', 'error');
                return;
            }
            if (description.trim().length < 20) {
                e.preventDefault();
                showToast(i18n['toast_desc_short'] ? i18n['toast_desc_short'][currentLang] : '使用场景描述过于简短（不少于 20 字）', 'error');
                return;
            }
            if (!agree) {
                e.preventDefault();
                showToast(i18n['toast_agree_license'] ? i18n['toast_agree_license'][currentLang] : '请阅读并同意开源协议', 'warning');
                return;
            }

            const submitBtn = accessForm.querySelector('button[type="submit"]');
            const originalHTML = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<span>${i18n['toast_sending'] ? i18n['toast_sending'][currentLang] : '正在发送申请...'}</span>`;

            setTimeout(() => {
                showToast(i18n['toast_applied'] ? i18n['toast_applied'][currentLang] : '申请已成功发送！请留意您的邮箱，我们会在 1-3 个工作日内回复', 'success');
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalHTML;
            }, 1500);
        });
    }

    // ============================================
    // BibTeX 复制功能
    // ============================================

    const copyBtn = document.getElementById('copyBtn');
    const bibtexCode = document.getElementById('bibtexCode');

    if (copyBtn && bibtexCode) {
        copyBtn.addEventListener('click', async () => {
            const text = bibtexCode.textContent;
            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(text);
                } else {
                    const ta = document.createElement('textarea');
                    ta.value = text;
                    ta.style.position = 'fixed';
                    ta.style.opacity = '0';
                    document.body.appendChild(ta);
                    ta.select();
                    document.execCommand('copy');
                    document.body.removeChild(ta);
                }
                copyBtn.classList.add('copied');
                const copyBtnText = document.getElementById('copyBtnText');
                if (copyBtnText) copyBtnText.textContent = i18n['citation_copied'] ? i18n['citation_copied'][currentLang] : '已复制';
                showToast(i18n['toast_copied'] ? i18n['toast_copied'][currentLang] : 'BibTeX 已复制到剪贴板', 'success');
                setTimeout(() => {
                    copyBtn.classList.remove('copied');
                    if (copyBtnText) copyBtnText.textContent = i18n['citation_copy'] ? i18n['citation_copy'][currentLang] : '复制';
                }, 2000);
            } catch (err) {
                showToast(i18n['toast_copy_fail'] ? i18n['toast_copy_fail'][currentLang] : '复制失败，请手动选择复制', 'error');
            }
        });
    }

    // ============================================
    // 平滑滚动 (支持所有锚点)
    // ============================================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (!href || href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerOffset = 80;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerOffset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // Toast 提示系统
    // ============================================

    const toastEl = document.getElementById('toast');
    let toastTimer = null;

    function showToast(message, type = 'info') {
        if (!toastEl) return;
        if (toastTimer) clearTimeout(toastTimer);
        toastEl.textContent = message;
        toastEl.className = 'toast';
        toastEl.classList.add('show');
        if (type === 'success') toastEl.classList.add('success');
        if (type === 'error') toastEl.classList.add('error');
        toastTimer = setTimeout(() => {
            toastEl.classList.remove('show');
        }, 3000);
    }

    // ============================================
    // 功能卡片滚动动画
    // ============================================

    const animatedObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                animatedObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.feature-card, .ann-card, .sensor-card, .step, .stat-card, .license-card, .file-item, .dist-card, .deploy-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        animatedObserver.observe(el);
    });

})();
