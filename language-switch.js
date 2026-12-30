(function () {
    const translations = {
        en: {
            personal: 'Personal Profile',
            works: 'My Works',
            documents: 'Shared Documents',
            notice: 'Notice',
            calendar: 'Calendar',
            available: 'Available',
            today: 'Today',
            availableMeetings: 'Available for Meetings',
            selectDate: 'Select a date.',
            noSlots: 'No available time slots.',
            selectAvailable: 'Select an available date.',
            loading: 'Loading...',
            loadingCalendar: 'Loading calendar...',
            unableCalendar: 'Unable to load the calendar.',
            openBooking: 'Open booking page',
            profileGallery: 'Profile Gallery',
            publicDocuments: 'Shared Documents',
            publicDocumentList: 'Public document list',
            loadingDocuments: 'Loading documents...',
            noDocuments: 'No public documents.',
            documentUnavailable: 'Document list is temporarily unavailable.',
            viewDownload: 'View or download',
            backHome: 'Back to Home',
            weekday: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
        },
        zh: {
            personal: '个人介绍',
            works: '我的作品',
            documents: '文档共有',
            notice: 'お知らせ',
            calendar: '日历',
            available: '可预约',
            today: '今天',
            availableMeetings: '可预约会议',
            selectDate: '请选择日期。',
            noSlots: '没有可预约时间。',
            selectAvailable: '请选择可预约日期。',
            loading: '加载中...',
            loadingCalendar: '正在加载日历...',
            unableCalendar: '无法加载日历。',
            openBooking: '打开预约页面',
            profileGallery: '个人图片',
            publicDocuments: '文档共有',
            publicDocumentList: '公开文档列表',
            loadingDocuments: '正在读取文档列表...',
            noDocuments: '暂无公开文档',
            documentUnavailable: '文档列表暂时无法读取，请稍后再试',
            viewDownload: '查看或下载',
            backHome: '返回首页',
            weekday: ['日', '一', '二', '三', '四', '五', '六']
        },
        hi: {
            personal: 'व्यक्तिगत परिचय',
            works: 'मेरे काम',
            documents: 'साझा दस्तावेज़',
            notice: 'सूचना',
            calendar: 'कैलेंडर',
            available: 'उपलब्ध',
            today: 'आज',
            availableMeetings: 'मीटिंग के लिए उपलब्ध',
            selectDate: 'एक तारीख चुनें।',
            noSlots: 'कोई उपलब्ध समय स्लॉट नहीं है।',
            selectAvailable: 'उपलब्ध तारीख चुनें।',
            loading: 'लोड हो रहा है...',
            loadingCalendar: 'कैलेंडर लोड हो रहा है...',
            unableCalendar: 'कैलेंडर लोड नहीं हो सका।',
            openBooking: 'बुकिंग पेज खोलें',
            profileGallery: 'प्रोफ़ाइल गैलरी',
            publicDocuments: 'साझा दस्तावेज़',
            publicDocumentList: 'सार्वजनिक दस्तावेज़ सूची',
            loadingDocuments: 'दस्तावेज़ सूची लोड हो रही है...',
            noDocuments: 'कोई सार्वजनिक दस्तावेज़ नहीं है',
            documentUnavailable: 'दस्तावेज़ सूची अभी उपलब्ध नहीं है',
            viewDownload: 'देखें या डाउनलोड करें',
            backHome: 'होम पर वापस',
            weekday: ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि']
        }
    };

    const style = document.createElement('style');
    style.textContent = `
        .header-actions { display:flex; align-items:center; gap:8px; }
        .language-switch { position:relative; display:flex; align-items:center; }
        .language-dropdown {
            width:58px; height:38px; display:inline-flex; align-items:center; justify-content:center; gap:4px;
            border:1px solid rgba(255,255,255,.08); border-radius:10px;
            background:rgba(255,255,255,.04); cursor:pointer; padding:0 7px;
            color:white; line-height:1;
        }
        .language-dropdown:hover,
        .language-dropdown.open {
            border-color:rgba(96,165,250,.55);
            background:rgba(59,130,246,.12);
        }
        .language-chevron { font-size:11px; opacity:.75; transition:.18s ease; }
        .language-dropdown.open .language-chevron { transform:rotate(180deg); }
        .language-menu {
            position:absolute; top:44px; right:0; z-index:1300;
            min-width:170px; padding:6px;
            border:1px solid rgba(255,255,255,.08); border-radius:12px;
            background:rgba(12,12,16,.98); box-shadow:0 16px 40px rgba(0,0,0,.42);
            opacity:0; visibility:hidden; transform:translateY(-6px); transition:.18s ease;
        }
        .language-menu.open { opacity:1; visibility:visible; transform:translateY(0); }
        .language-option {
            width:100%; height:42px; display:flex; align-items:center; gap:10px;
            border:0; border-radius:8px; background:transparent; color:#cbd5e1;
            cursor:pointer; padding:0 10px; text-align:left; font-size:.82rem;
        }
        .language-option:hover,
        .language-option.active { color:white; background:rgba(59,130,246,.12); }
        .flag-icon { width:24px; height:16px; display:inline-flex; flex:0 0 24px; overflow:hidden; border-radius:2px; box-shadow:0 0 0 1px rgba(255,255,255,.18); }
        .flag-icon svg { width:24px; height:16px; display:block; }
        .language-option .option-name { margin-left:2px; }
        @media(max-width:640px) {
            .header-actions { gap:5px; }
            .language-dropdown { width:54px; height:34px; font-size:18px; border-radius:9px; }
            .language-menu { top:40px; min-width:160px; }
        }
    `;
    document.head.appendChild(style);

    function flagSvg(lang) {
        if (lang === 'zh') {
            return '<span class="flag-icon" aria-hidden="true"><svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="16" fill="#de2910"/><circle cx="6" cy="5" r="2.2" fill="#ffde00"/><circle cx="10" cy="2.8" r=".55" fill="#ffde00"/><circle cx="12" cy="5" r=".55" fill="#ffde00"/><circle cx="10.8" cy="7.7" r=".55" fill="#ffde00"/><circle cx="8.8" cy="8.7" r=".55" fill="#ffde00"/></svg></span>';
        }
        if (lang === 'hi') {
            return '<span class="flag-icon" aria-hidden="true"><svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="5.33" fill="#ff9933"/><rect y="5.33" width="24" height="5.34" fill="#fff"/><rect y="10.67" width="24" height="5.33" fill="#138808"/><circle cx="12" cy="8" r="1.75" fill="none" stroke="#000080" stroke-width=".5"/><circle cx="12" cy="8" r=".35" fill="#000080"/></svg></span>';
        }
        return '<span class="flag-icon" aria-hidden="true"><svg viewBox="0 0 24 16" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="16" fill="#b22234"/><g fill="#fff"><rect y="1.23" width="24" height="1.23"/><rect y="3.69" width="24" height="1.23"/><rect y="6.15" width="24" height="1.23"/><rect y="8.61" width="24" height="1.23"/><rect y="11.07" width="24" height="1.23"/><rect y="13.53" width="24" height="1.23"/></g><rect width="10.5" height="8.6" fill="#3c3b6e"/></svg></span>';
    }

    function getLanguage() {
        return localStorage.getItem('siteLanguage') || 'en';
    }

    function applyLanguage(lang) {
        const dictionary = translations[lang] || translations.en;
        localStorage.setItem('siteLanguage', lang);
        document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang === 'hi' ? 'hi' : 'en';

        const dropdownFlag = document.querySelector('.language-dropdown .dropdown-flag');
        if (dropdownFlag) dropdownFlag.innerHTML = flagSvg(lang);

        document.querySelectorAll('.language-option').forEach(button => {
            button.classList.toggle('active', button.dataset.lang === lang);
            button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
        });

        const exactMap = {
            '个人介绍': dictionary.personal,
            'व्यक्तिगत परिचय': dictionary.personal,
            'Personal Profile': dictionary.personal,
            '我的作品': dictionary.works,
            'मेरे काम': dictionary.works,
            'My Works': dictionary.works,
            '文档共有': dictionary.documents,
            'साझा दस्तावेज़': dictionary.documents,
            'Shared Documents': dictionary.documents,
            'お知らせ': dictionary.notice,
            'Notice': dictionary.notice,
            'सूचना': dictionary.notice,
            'Calendar': dictionary.calendar,
            '日历': dictionary.calendar,
            'कैलेंडर': dictionary.calendar,
            'Available': dictionary.available,
            '可预约': dictionary.available,
            'उपलब्ध': dictionary.available,
            'Today': dictionary.today,
            '今天': dictionary.today,
            'आज': dictionary.today,
            'Loading...': dictionary.loading,
            'Loading calendar...': dictionary.loadingCalendar,
            'Loading documents...': dictionary.loadingDocuments,
            '正在读取文档列表...': dictionary.loadingDocuments,
            'Select a date.': dictionary.selectDate,
            'No available time slots.': dictionary.noSlots,
            'Select an available date.': dictionary.selectAvailable,
            'Unable to load the calendar.': dictionary.unableCalendar,
            'Open booking page': dictionary.openBooking,
            'Profile Gallery': dictionary.profileGallery,
            '个人图片': dictionary.profileGallery,
            'प्रोफ़ाइल गैलरी': dictionary.profileGallery,
            'Public document list': dictionary.publicDocumentList,
            '公开文档列表': dictionary.publicDocumentList,
            'सार्वजनिक दस्तावेज़ सूची': dictionary.publicDocumentList,
            'No public documents.': dictionary.noDocuments,
            '暂无公开文档': dictionary.noDocuments,
            'कोई सार्वजनिक दस्तावेज़ नहीं है': dictionary.noDocuments,
            'View or download': dictionary.viewDownload,
            '查看或下载': dictionary.viewDownload,
            'देखें या डाउनलोड करें': dictionary.viewDownload,
            '返回首页': dictionary.backHome,
            'Back to Home': dictionary.backHome,
            'होम पर वापस': dictionary.backHome
        };

        document.querySelectorAll('body *').forEach(element => {
            if (element.children.length === 0) {
                const value = element.textContent.trim();
                if (exactMap[value]) element.textContent = exactMap[value];
            }
        });

        const weekdays = document.querySelectorAll('.calendar-weekdays span');
        weekdays.forEach((element, index) => {
            if (dictionary.weekday[index]) element.textContent = dictionary.weekday[index];
        });

        const slotTitle = document.getElementById('slotTitle');
        if (slotTitle) {
            const dateMatch = slotTitle.textContent.match(/\d{4}-\d{2}-\d{2}/);
            slotTitle.textContent = dateMatch
                ? `${dictionary.availableMeetings} — ${dateMatch[0]}`
                : dictionary.availableMeetings;
        }

        window.dispatchEvent(new CustomEvent('languagechange', { detail: { language: lang } }));
    }

    function insertLanguageSwitch() {
        const header = document.querySelector('.main-header');
        if (!header) return;
        let actions = header.querySelector('.header-actions');
        if (!actions) {
            actions = document.createElement('div');
            actions.className = 'header-actions';

            const switcher = document.createElement('div');
            switcher.className = 'language-switch';
            switcher.setAttribute('aria-label', 'Language');

            const options = [
                ['en', 'English'],
                ['zh', '中文'],
                ['hi', 'हिन्दी']
            ];
            const current = getLanguage();
            const currentLang = options.find(option => option[0] === current)?.[0] || 'en';

            const dropdown = document.createElement('button');
            dropdown.type = 'button';
            dropdown.className = 'language-dropdown';
            dropdown.setAttribute('aria-expanded', 'false');
            dropdown.setAttribute('aria-haspopup', 'menu');
            dropdown.setAttribute('aria-label', 'Choose language');
            dropdown.innerHTML =
                `<span class="dropdown-flag">${flagSvg(currentLang)}</span>` +
                `<span class="language-chevron" aria-hidden="true">▾</span>`;

            const menu = document.createElement('div');
            menu.className = 'language-menu';
            menu.setAttribute('role', 'menu');

            options.forEach(([lang, label]) => {
                const option = document.createElement('button');
                option.type = 'button';
                option.className = 'language-option';
                option.dataset.lang = lang;
                option.setAttribute('role', 'menuitem');
                option.setAttribute('aria-pressed', String(lang === current));
                option.innerHTML =
                    `${flagSvg(lang)}` +
                    `<span class="option-name">${label}</span>`;
                option.addEventListener('click', () => {
                    applyLanguage(lang);
                    dropdown.classList.remove('open');
                    menu.classList.remove('open');
                    dropdown.setAttribute('aria-expanded', 'false');
                });
                menu.appendChild(option);
            });

            dropdown.addEventListener('click', event => {
                event.stopPropagation();
                const open = !menu.classList.contains('open');
                dropdown.classList.toggle('open', open);
                menu.classList.toggle('open', open);
                dropdown.setAttribute('aria-expanded', String(open));
            });

            document.addEventListener('click', event => {
                if (!switcher.contains(event.target)) {
                    dropdown.classList.remove('open');
                    menu.classList.remove('open');
                    dropdown.setAttribute('aria-expanded', 'false');
                }
            });

            switcher.appendChild(dropdown);
            switcher.appendChild(menu);

            actions.appendChild(switcher);
            const menuButton = header.querySelector('.menu-toggle');
            if (menuButton) {
                actions.appendChild(menuButton);
            }
            header.appendChild(actions);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            insertLanguageSwitch();
            applyLanguage(getLanguage());
        });
    } else {
        insertLanguageSwitch();
        applyLanguage(getLanguage());
    }
})();
