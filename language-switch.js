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
            selectDate: 'Select a date.',
            noSlots: 'No available time slots.',
            selectAvailable: 'Select an available date.',
            loading: 'Loading...',
            loadingNotice: 'Loading notice...',
            loadingImages: 'Loading images...',
            loadingProfile: 'Loading profile description...',
            loadingCalendar: 'Loading calendar...',
            unableCalendar: 'Unable to load the calendar.',
            noticeUnavailable: 'Notice unavailable.',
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
            notice: '公告',
            calendar: '日历',
            available: '可预约',
            today: '今天',
            selectDate: '请选择日期。',
            noSlots: '没有可预约时间。',
            selectAvailable: '请选择可预约日期。',
            loading: '加载中...',
            loadingNotice: '正在加载公告...',
            loadingImages: '正在加载图片...',
            loadingProfile: '正在加载个人简介...',
            loadingCalendar: '正在加载日历...',
            unableCalendar: '无法加载日历。',
            noticeUnavailable: '公告暂时无法获取。',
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
            selectDate: 'एक तारीख चुनें।',
            noSlots: 'कोई उपलब्ध समय स्लॉट नहीं है।',
            selectAvailable: 'उपलब्ध तारीख चुनें।',
            loading: 'लोड हो रहा है...',
            loadingNotice: 'सूचना लोड हो रही है...',
            loadingImages: 'तस्वीरें लोड हो रही हैं...',
            loadingProfile: 'प्रोफ़ाइल विवरण लोड हो रहा है...',
            loadingCalendar: 'कैलेंडर लोड हो रहा है...',
            unableCalendar: 'कैलेंडर लोड नहीं हो सका।',
            noticeUnavailable: 'सूचना उपलब्ध नहीं है।',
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
            '加载中...': dictionary.loading,
            'लोड हो रहा है...': dictionary.loading,
            'Loading calendar...': dictionary.loadingCalendar,
            '正在加载日历...': dictionary.loadingCalendar,
            'कैलेंडर लोड हो रहा है...': dictionary.loadingCalendar,
            'Loading documents...': dictionary.loadingDocuments,
            '正在读取文档列表...': dictionary.loadingDocuments,
            'दस्तावेज़ सूची लोड हो रही है...': dictionary.loadingDocuments,
            'Select a date.': dictionary.selectDate,
            '请选择日期。': dictionary.selectDate,
            'एक तारीख चुनें।': dictionary.selectDate,
            'No available time slots.': dictionary.noSlots,
            '没有可预约时间。': dictionary.noSlots,
            'कोई उपलब्ध समय स्लॉट नहीं है।': dictionary.noSlots,
            'Select an available date.': dictionary.selectAvailable,
            '请选择可预约日期。': dictionary.selectAvailable,
            'उपलब्ध तारीख चुनें।': dictionary.selectAvailable,
            'Unable to load the calendar.': dictionary.unableCalendar,
            '无法加载日历。': dictionary.unableCalendar,
            'कैलेंडर लोड नहीं हो सका।': dictionary.unableCalendar,
            'Open booking page': dictionary.openBooking,
            '打开预约页面': dictionary.openBooking,
            'बुकिंग पेज खोलें': dictionary.openBooking,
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

        const contentTranslations = [
            {
                en: 'Computer Engineering @ University of Waterloo',
                zh: '滑铁卢大学计算机工程专业',
                hi: 'वाटरलू विश्वविद्यालय में कंप्यूटर इंजीनियरिंग'
            },
            { en: '1st Place Overall', zh: '总成绩第一名', hi: 'कुल मिलाकर प्रथम स्थान' },
            { en: '🏆 1st Place Overall', zh: '🏆 总成绩第一名', hi: '🏆 कुल मिलाकर प्रथम स्थान' },
            { en: 'Project Captain', zh: '项目负责人', hi: 'परियोजना टीम प्रमुख' },
            {
                en: 'AI-driven internship matching and resume optimization platform. Led a team of 4 to victory at EngHacks 2026.',
                zh: 'AI 驱动的实习匹配与简历优化平台。我带领 4 人团队在 EngHacks 2026 中获胜。',
                hi: 'AI-आधारित इंटर्नशिप मैचिंग और रिज़्यूमे ऑप्टिमाइज़ेशन प्लेटफ़ॉर्म। 4 सदस्यीय टीम का नेतृत्व करके EngHacks 2026 में जीत हासिल की।'
            },
            { en: '1st Place @ EngHacks 2026', zh: 'EngHacks 2026 总成绩第一名', hi: 'EngHacks 2026 में प्रथम स्थान' },
            { en: 'Mechanical Design', zh: '机械设计', hi: 'मैकेनिकल डिज़ाइन' },
            {
                en: 'Collaborated with 2025 Summer Intern',
                zh: '与 2025 年暑期实习生合作',
                hi: '2025 के ग्रीष्मकालीन इंटर्न के साथ सहयोग'
            },
            { en: 'Mechanical Claw Design', zh: '机械爪设计', hi: 'मैकेनिकल क्लॉ डिज़ाइन' },
            {
                en: 'Precision 3D modeling and stress analysis of a robotic gripper using CATIA V5.',
                zh: '使用 CATIA V5 对机器人夹爪进行精密 3D 建模与应力分析。',
                hi: 'CATIA V5 का उपयोग करके रोबोटिक ग्रिपर का सटीक 3D मॉडलिंग और स्ट्रेस विश्लेषण।'
            },
            {
                en: 'Precision 3D modeling and stress analysis of a robotic gripper.',
                zh: '机器人夹爪的精密 3D 建模与应力分析。',
                hi: 'रोबोटिक ग्रिपर का सटीक 3D मॉडलिंग और स्ट्रेस विश्लेषण।'
            },
            { en: 'Computer Vision', zh: '计算机视觉', hi: 'कंप्यूटर विज़न' },
            { en: 'AI Cargo Scanning System', zh: 'AI 货物扫描系统', hi: 'AI कार्गो स्कैनिंग सिस्टम' },
            {
                en: 'Real-time logistics detection system developed using OpenCV and Python.',
                zh: '使用 OpenCV 和 Python 开发的实时物流检测系统。',
                hi: 'OpenCV और Python से विकसित रियल-टाइम लॉजिस्टिक्स डिटेक्शन सिस्टम।'
            },
            { en: 'Game Dev', zh: '游戏开发', hi: 'गेम डेवलपमेंट' },
            { en: '2D Platformer Game', zh: '2D 平台游戏', hi: '2D प्लेटफ़ॉर्म गेम' },
            {
                en: 'Unity-based WebGL game demo featuring a custom physics engine and level mechanics.',
                zh: '基于 Unity WebGL 的游戏演示，包含自定义物理引擎和关卡机制。',
                hi: 'कस्टम फ़िज़िक्स इंजन और लेवल मैकेनिक्स वाला Unity-आधारित WebGL गेम डेमो।'
            },
            {
                en: 'Unity-based WebGL game demo featuring custom physics and level mechanics.',
                zh: '基于 Unity WebGL 的游戏演示，包含自定义物理效果和关卡机制。',
                hi: 'कस्टम फ़िज़िक्स और लेवल मैकेनिक्स वाला Unity-आधारित WebGL गेम डेमो।'
            },
            { en: 'Utility Tool', zh: '实用工具', hi: 'उपयोगिता टूल' },
            { en: 'Grade Calculator', zh: '成绩计算器', hi: 'ग्रेड कैलकुलेटर' },
            {
                en: 'Academic performance tracking and projection tool tailored for UW engineering students.',
                zh: '面向滑铁卢大学工程专业学生的学业成绩跟踪与预测工具。',
                hi: 'UW इंजीनियरिंग छात्रों के लिए शैक्षणिक प्रदर्शन ट्रैकिंग और अनुमान टूल।'
            },
            {
                en: 'Academic performance tracking and projection tool for engineering students.',
                zh: '面向工程专业学生的学业成绩跟踪与预测工具。',
                hi: 'इंजीनियरिंग छात्रों के लिए शैक्षणिक प्रदर्शन ट्रैकिंग और अनुमान टूल।'
            },
            {
                en: 'CATIA V5 Modeling Showcase (Assisted by 2025 Summer Intern)',
                zh: 'CATIA V5 建模展示（与 2025 年暑期实习生合作）',
                hi: 'CATIA V5 मॉडलिंग प्रस्तुति (2025 के ग्रीष्मकालीन इंटर्न के सहयोग से)'
            },
            {
                en: 'Your browser does not support the video tag.',
                zh: '你的浏览器不支持 video 视频标签。',
                hi: 'आपका ब्राउज़र video टैग का समर्थन नहीं करता।'
            },
            {
                en: 'Computer Engineering student interested in solving real-world engineering problems through software engineering, CAD, and manufacturing automation.',
                zh: '计算机工程在读，擅长结合软件工程、CAD 与制造自动化解决真实工程问题。',
                hi: 'कंप्यूटर इंजीनियरिंग का विद्यार्थी; सॉफ़्टवेयर इंजीनियरिंग, CAD और मैन्युफैक्चरिंग ऑटोमेशन से वास्तविक इंजीनियरिंग समस्याएँ हल करने में रुचि।'
            },
            {
                en: 'Core Focus',
                zh: '核心方向',
                hi: 'मुख्य विशेषज्ञताएँ'
            },
            {
                en: 'Backend Development · Engineering Automation · AI Tools',
                zh: '后端开发 · 工程自动化 · AI 工具',
                hi: 'बैकएंड डेवलपमेंट · इंजीनियरिंग ऑटोमेशन · AI टूल्स'
            },
            { en: 'Cross-disciplinary Experience', zh: '跨领域经验', hi: 'बहु-विषयक अनुभव' },
            {
                en: 'CAD Data Processing · CATIA V5 · Software Integration',
                zh: 'CAD 数据处理 · CATIA V5 · 软件集成',
                hi: 'CAD डेटा प्रोसेसिंग · CATIA V5 · सॉफ़्टवेयर इंटीग्रेशन'
            },
            { en: 'Education', zh: '教育背景', hi: 'शिक्षा' },
            { en: 'BASc Computer Engineering', zh: '计算机工程学士（BASc）', hi: 'BASc कंप्यूटर इंजीनियरिंग' },
            { en: 'Location', zh: '工作地点', hi: 'कार्य स्थान' },
            { en: 'Waterloo, Ontario, Canada', zh: '加拿大安大略省滑铁卢', hi: 'वाटरलू, ओंटारियो, कनाडा' },
            {
                en: 'KnowYi Technologies Inc. · Full-stack Engineer',
                zh: 'KnowYi Technologies Inc. · 全栈工程师',
                hi: 'KnowYi Technologies Inc. · फुल-स्टैक इंजीनियर'
            },
            {
                en: '2026.04 — Present · Remote',
                zh: '2026.04 — 至今 · 远程',
                hi: '2026.04 — वर्तमान · दूरस्थ',
                source: '2026.04 — 至今 · Remote'
            },
            {
                en: 'Contributed to early CAD automation work by testing complex STEP models, organizing and validating datasets, and collaborating on delivery with Git.',
                zh: '参与 CAD 自动化早期探索，测试复杂 STEP 模型、整理与验证数据集，并使用 Git 协作交付。',
                hi: 'CAD ऑटोमेशन के शुरुआती कार्य में योगदान दिया; जटिल STEP मॉडल का परीक्षण किया, डेटासेट व्यवस्थित और सत्यापित किए, तथा Git के साथ सहयोगी डिलीवरी की।'
            },
            {
                en: 'RP Technology Limited · Engineer Intern',
                zh: 'RP Technology Limited · 工程实习生',
                hi: 'RP Technology Limited · इंजीनियरिंग इंटर्न'
            },
            {
                en: 'Created CATIA V5 parametric and assembly models from technical drawings, and developed Visual Studio CATIA add-ins and macro workflows to automate engineering tasks for client needs.',
                zh: '基于技术图纸完成 CATIA V5 参数化与装配建模，并开发 Visual Studio CATIA 插件及宏流程，面向客户需求自动化工程工作。',
                hi: 'तकनीकी ड्रॉइंग के आधार पर CATIA V5 पैरामीट्रिक और असेंबली मॉडल बनाए; ग्राहक की ज़रूरतों के अनुसार इंजीनियरिंग कार्यों को स्वचालित करने के लिए Visual Studio CATIA ऐड-इन और मैक्रो वर्कफ़्लो विकसित किए।'
            },
            { en: 'Email', zh: '邮箱', hi: 'ईमेल' },
            { en: 'LinkedIn', zh: '领英', hi: 'लिंक्डइन' },
            { en: 'GitHub', zh: 'GitHub', hi: 'गिटहब' },
            { en: 'Notice', zh: '公告', hi: 'सूचना', ja: 'お知らせ' },
            { en: 'Loading notice...', zh: '正在加载公告...', hi: 'सूचना लोड हो रही है...' },
            { en: 'Loading images...', zh: '正在加载图片...', hi: 'तस्वीरें लोड हो रही हैं...' },
            { en: 'Loading profile description...', zh: '正在加载个人简介...', hi: 'प्रोफ़ाइल विवरण लोड हो रहा है...' },
            { en: 'No images available.', zh: '暂无图片。', hi: 'कोई तस्वीर उपलब्ध नहीं है।' },
            { en: 'Images unavailable.', zh: '暂时无法加载图片。', hi: 'तस्वीरें उपलब्ध नहीं हैं।' },
            { en: 'No notice available', zh: '暂无公告', hi: 'कोई सूचना उपलब्ध नहीं है' },
            { en: 'Notice unavailable.', zh: '公告暂时无法获取。', hi: 'सूचना उपलब्ध नहीं है।' },
            {
                en: "Unable to check next month's availability.",
                zh: '暂时无法检查下个月的可预约情况。',
                hi: 'अगले महीने की उपलब्धता जाँची नहीं जा सकी।'
            },
            {
                en: 'Showing saved calendar data; it may be out of date.',
                zh: '正在显示缓存的日历数据，内容可能已过期。',
                hi: 'सहेजा गया कैलेंडर दिखाया जा रहा है; जानकारी पुरानी हो सकती है।'
            },
            {
                en: 'Reservation details are temporarily unavailable.',
                zh: '暂时无法获取预约详情。',
                hi: 'बुकिंग विवरण फ़िलहाल उपलब्ध नहीं हैं।'
            },
            {
                en: 'Could not refresh reservation details; showing saved data.',
                zh: '无法刷新预约详情，正在显示缓存数据。',
                hi: 'बुकिंग विवरण रीफ़्रेश नहीं हो सके; सहेजा गया डेटा दिखाया जा रहा है।'
            },
            {
                en: 'Document list is temporarily unavailable.',
                zh: '文档列表暂时无法读取，请稍后再试',
                hi: 'दस्तावेज़ सूची अभी उपलब्ध नहीं है'
            },
            { en: '公开文档', zh: '公开文档', hi: 'सार्वजनिक दस्तावेज़' },
            { en: 'Today · Available', zh: '今天 · 可预约', hi: 'आज · उपलब्ध' }
        ];
        contentTranslations.forEach(translation => {
            const localized = translation[lang] || translation.en;
            Object.values(translation).forEach(phrase => {
                exactMap[phrase] = localized;
            });
        });

        const translateStaticContent = () => {
            document.querySelectorAll('body *').forEach(element => {
                if (element.children.length === 0) {
                    const value = element.textContent.trim();
                    const remainingMatch = value.match(/^(?:(\d+) remaining|剩余 (\d+) 人|(\d+) स्थान शेष)$/);
                    if (remainingMatch) {
                        const count = remainingMatch[1] || remainingMatch[2] || remainingMatch[3];
                        element.textContent = lang === 'zh'
                            ? `剩余 ${count} 人`
                            : lang === 'hi'
                                ? `${count} स्थान शेष`
                                : `${count} remaining`;
                    } else if (Object.prototype.hasOwnProperty.call(exactMap, value)) {
                        element.textContent = exactMap[value];
                    }
                }
            });

            const weekdays = document.querySelectorAll('.calendar-weekdays span');
            weekdays.forEach((element, index) => {
                if (dictionary.weekday[index]) element.textContent = dictionary.weekday[index];
            });

            const monthInput = document.getElementById('calendarMonth');
            const monthDisplay = document.getElementById('calendarMonthDisplay');
            if (monthInput && monthDisplay && monthInput.value) {
                const [year, month] = monthInput.value.split('-').map(Number);
                if (year && month) {
                    const locale = lang === 'zh' ? 'zh-CN' : lang === 'hi' ? 'hi-IN' : 'en-US';
                    monthDisplay.textContent = new Intl.DateTimeFormat(locale, {
                        year: 'numeric',
                        month: 'long'
                    }).format(new Date(year, month - 1, 1));
                }
            }
        };
        window.translateStaticContent = translateStaticContent;
        translateStaticContent();

        const attributeTranslations = [
            { en: 'Open navigation menu', zh: '打开导航菜单', hi: 'नेविगेशन मेनू खोलें' },
            { en: 'Close navigation menu', zh: '关闭导航菜单', hi: 'नेविगेशन मेनू बंद करें' },
            { en: 'Main navigation', zh: '主导航', hi: 'मुख्य नेविगेशन' },
            { en: 'Page sections', zh: '页面导航', hi: 'पेज अनुभाग' },
            { en: 'Activity notice', zh: '活动公告', hi: 'गतिविधि सूचना' },
            { en: 'Notice', zh: '公告', hi: 'सूचना' },
            { en: 'Language', zh: '语言', hi: 'भाषा' },
            { en: 'Choose language', zh: '选择语言', hi: 'भाषा चुनें' },
            { en: 'Close notice', zh: '关闭公告', hi: 'सूचना बंद करें' },
            { en: 'Close notice bar', zh: '关闭公告栏', hi: 'सूचना बार बंद करें' },
            { en: 'Previous month', zh: '上个月', hi: 'पिछला महीना' },
            { en: 'Next month', zh: '下个月', hi: 'अगला महीना' },
            { en: 'Month', zh: '月份', hi: 'महीना', ja: '対象月' },
            { en: 'Sissie Qu home', zh: 'Sissie Qu 首页', hi: 'Sissie Qu होम' }
        ];
        const attributeMap = {};
        attributeTranslations.forEach(translation => {
            const localized = translation[lang] || translation.en;
            Object.values(translation).forEach(phrase => {
                attributeMap[phrase] = localized;
            });
        });
        document.querySelectorAll('[aria-label]').forEach(element => {
            const value = element.getAttribute('aria-label');
            if (Object.prototype.hasOwnProperty.call(attributeMap, value)) {
                element.setAttribute('aria-label', attributeMap[value]);
            }
        });

        document.querySelectorAll('img[alt]').forEach(image => {
            const match = image.alt.match(/^(?:CATIA V5 Design|CATIA V5 设计图|CATIA V5 डिज़ाइन) (\d+)$/);
            if (match) {
                image.alt = lang === 'zh'
                    ? `CATIA V5 设计图 ${match[1]}`
                    : lang === 'hi'
                        ? `CATIA V5 डिज़ाइन ${match[1]}`
                        : `CATIA V5 Design ${match[1]}`;
            } else if (['Zoomed View', '放大图片', 'विस्तृत दृश्य'].includes(image.alt)) {
                image.alt = lang === 'zh' ? '放大图片' : lang === 'hi' ? 'विस्तृत दृश्य' : 'Zoomed View';
            }
        });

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
