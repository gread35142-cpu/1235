document.addEventListener('DOMContentLoaded', () => {
    
    // 1. 滾動淡入動畫
    const scrollElements = document.querySelectorAll(".scroll-element");

    const elementInView = (el, dividend = 1.15) => {
        const elementTop = el.getBoundingClientRect().top;
        return (
            elementTop <=
            (window.innerHeight || document.documentElement.clientHeight) / dividend
        );
    };

    const displayScrollElement = (element) => {
        element.classList.add("scrolled");
    };

    const handleScrollAnimation = () => {
        scrollElements.forEach((el) => {
            if (elementInView(el, 1.15)) {
                displayScrollElement(el);
            }
        })
    }

    // 初始化與監聽
    handleScrollAnimation();
    window.addEventListener("scroll", () => {
        handleScrollAnimation();
    });

    // 2. 平滑捲動 (Smooth Scroll)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target){
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
// 監聽卷動事件
window.addEventListener('scroll', () => { 
    const progressBar = document.querySelector('.scroll-progress-bar'); 
    const scrollTop = window.scrollY; // 卷動高度
    const docHeight = document.documentElement.scrollHeight - window.innerHeight; // 全部高度 \
    const progress = (scrollTop / docHeight) * 100; progressBar.style.height = progress + '%';
 });
 // ==========================================
    // Hero 主視覺自動輪播
    // ==========================================
    const slides = document.querySelectorAll('.hero-slide');
    const slideInterval = 5000; // 切換時間：5000毫秒 = 5秒 (你可以自己改)
    let currentSlide = 0;

    function nextSlide() {
        // 1. 移除目前圖片的 active 狀態
        slides[currentSlide].classList.remove('active');
        
        // 2. 計算下一張圖片的編號 (如果到最後一張了，就回到第一張，用餘數 % 來計算)
        currentSlide = (currentSlide + 1) % slides.length;
        
        // 3. 幫下一張圖片加上 active 狀態
        slides[currentSlide].classList.add('active');
    }

    // 設定定時器，每隔 slideInterval 的時間就執行一次 nextSlide 函式
    // 只有當圖片超過 1 張時才啟動輪播
    if (slides.length > 1) {
        setInterval(nextSlide, slideInterval);
    }
    // ==========================================
    // 變色龍背景特效 (Chameleon Background)
    // ==========================================
    const sections = document.querySelectorAll('section, header, footer');
    
    window.addEventListener('scroll', () => {
        // 取得視窗中間的位置
        const scrollPosition = window.scrollY + window.innerHeight / 2;

        sections.forEach(section => {
            // 算出這個區塊的頂部和底部位置
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            // 如果目前的捲動位置剛好在這個區塊內
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                
                // 1. 抓取該區塊設定的顏色
                const newColor = section.getAttribute('data-bg');
                const theme = section.getAttribute('data-theme');

                // 2. 改變 Body 背景色
                if (newColor) {
                    document.body.style.backgroundColor = newColor;
                }

                // 3. 切換文字顏色 (深色/淺色模式)
                if (theme === 'dark') {
                    document.body.classList.add('dark-mode');
                } else {
                    document.body.classList.remove('dark-mode');
                }
            }
        });
    });
    // ==========================================
    // 六角形戰術游標 (Sci-Fi Cursor)
    // ==========================================
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorHex = document.querySelector('.cursor-hex');

    // 1. 讓小圓點即時跟著滑鼠
    document.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        // 小圓點直接設定位置
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // 六角形用動畫延遲跟隨 (更有機械感)
        cursorHex.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });

    // 2. 懸停效果偵測
    // 抓出所有可以點擊的東西 (a 連結, button 按鈕, hotspot 標記)
    const hoverables = document.querySelectorAll('a, button, .hotspot, .issue-box, .menu-trigger');

    hoverables.forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
    });
    // ==========================================
    // 開場動畫 (Loading)
    // ==========================================
    window.addEventListener('load', () => {
        // 等待所有圖片載入完成後，延遲 0.5秒 再打開布幕
        setTimeout(() => {
            document.body.classList.add('loaded');
        }, 500);
    });

// ==========================================
// Floating Gallery (滑鼠軌跡照片牆 - 自己的照片版)
// ==========================================

document.addEventListener('DOMContentLoaded', () => {

    // ★ 這裡請換成你資料夾裡真正的照片檔名！
    // 建議把照片都放在 images 資料夾，檔名取簡單一點 (p1.jpg, p2.jpg...)
    const galleryImages = [
        "../image/hero.jpeg",
        "../image/hero2.jpg",
        "../image/hero3.jpeg",
        "../image/hero4.jpeg",
        "../image/hero5.jpeg",
        "../image/hero6.jpeg",
        "../image/hero7.jpeg",
        "../image/hero8.jpg",
        "../image/hero9.jpg",
        "../image/hero10.jpg",
        "../image/hero11.jpg",
        "../image/hero12.jpg",
        "../image/hero13.jpg",
        "../image/hero14.jpg",
        "../image/hero15.jpg",
        "../image/hero16.jpg",
        "../image/hero17.jpg",
        "../image/hero18.jpg",
        // 照片越多越好，重複也沒關係
    ];

    const gallerySection = document.getElementById('floating-gallery-section');
    const galleryContainer = document.getElementById('gallery-container');

    let lastX = 0;
    let lastY = 0;

    if (gallerySection && galleryContainer) {
        gallerySection.addEventListener('mousemove', (e) => {
            const rect = gallerySection.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const distance = Math.hypot(x - lastX, y - lastY);

            // 如果覺得照片還是出太慢，把 100 改成 60
            if (distance > 150) {
                createGalleryImage(x, y);
                lastX = x;
                lastY = y;
            }
        });
    }

    function createGalleryImage(x, y) {
        const img = document.createElement('img');
        
        // 隨機選照片
        img.src = galleryImages[Math.floor(Math.random() * galleryImages.length)];
        img.classList.add('trail-img');

        img.style.left = `${x}px`;
        img.style.top = `${y}px`;

        // 大小設定 (可以隨意調整)
        const size = Math.random() * 80 + 150; // 150px ~ 230px
        img.style.width = `${size}px`;

        img.style.zIndex = Math.floor(Math.random() * 10);

        galleryContainer.appendChild(img);

        // ★ 關鍵：縮短成 1.2 秒 (1200毫秒) 就移除
        setTimeout(() => {
            img.remove();
        }, 1200); 
    }
});
// ==========================================
// Sticky Footer 高度計算 (讓滾動更自然)
// ==========================================
function updateFooterHeight() {
    const footer = document.getElementById('contact');
    const mainContent = document.getElementById('main-content');
    
    if (footer && mainContent) {
        // 取得 Footer 的實際高度
        const footerHeight = footer.offsetHeight;
        
        // 這一行通常不需要，因為 position: sticky 會自動佔位
        // 但如果遇到 footer 蓋住內容，可以打開下面這行：
        // mainContent.style.marginBottom = `${footerHeight}px`;
    }
}

// 監聽視窗變形，隨時調整
window.addEventListener('resize', updateFooterHeight);
window.addEventListener('load', updateFooterHeight);