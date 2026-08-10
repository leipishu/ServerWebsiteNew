document.addEventListener('DOMContentLoaded', () => {

    const grid = document.getElementById('galleryGrid');
    const modal = document.getElementById('modal');
    const modalImage = document.getElementById('modalImage');
    const modalDescription = document.getElementById('modalDescription');
    const modalClose = document.getElementById('modalClose');
    const modalDownload = document.getElementById('modalDownload');
    const modalPrev = document.getElementById('modalPrev');
    const modalNext = document.getElementById('modalNext');
    const themeCheckbox = document.getElementById('themeCheckbox');
    const siteTitle = document.getElementById('siteTitle');
    const searchInput = document.getElementById('searchInput');
    const searchWrapper = document.getElementById('searchWrapper');
    const searchToggle = document.getElementById('searchToggle');

    let images = [];
    let currentIndex = 0;
    let isDownloading = false;
    let allCards = [];
    let noResultEl = null;

    async function loadConfig() {
        try {
            const resp = await fetch('config.json');
            if (!resp.ok) throw new Error('无法加载 config.json');
            return await resp.json();
        } catch (err) {
            console.error('加载配置失败：', err);
            return {
                title: '图片集（示例）',
                images: [
                    { url: 'https://picsum.photos/400/300?random=1', description: '示例图片 1' },
                    { url: 'https://picsum.photos/400/300?random=2', description: '示例图片 2' }
                ]
            };
        }
    }

    // ----- 串行加载 -----
    function renderGallerySerial(imageList) {
        grid.innerHTML = '';
        allCards = [];

        noResultEl = document.createElement('div');
        noResultEl.className = 'no-result';
        noResultEl.textContent = '没有找到匹配的图片';
        grid.appendChild(noResultEl);

        if (!imageList.length) {
            const emptyMsg = document.createElement('p');
            emptyMsg.style.cssText = 'grid-column:1/-1;text-align:center;padding:60px 0;color:var(--text-muted);';
            emptyMsg.textContent = '暂无图片，请在 config.json 中添加。';
            grid.appendChild(emptyMsg);
            return;
        }

        const cardContexts = [];

        imageList.forEach((item, index) => {
            const card = document.createElement('div');
            card.className = 'gallery-card';
            card.dataset.index = index;

            const wrap = document.createElement('div');
            wrap.className = 'image-wrap';

            const img = document.createElement('img');
            img.alt = item.description || `图片 ${index+1}`;
            img.dataset.src = item.url;
            img.style.opacity = '0';

            const spinner = document.createElement('div');
            spinner.className = 'spinner';

            const errorOverlay = document.createElement('div');
            errorOverlay.className = 'error-overlay';
            errorOverlay.innerHTML = `
                <div class="error-icon">⚠️</div>
                <div class="error-text">加载失败</div>
                <button class="retry-btn">重试</button>
            `;

            wrap.appendChild(img);
            wrap.appendChild(spinner);
            wrap.appendChild(errorOverlay);
            card.appendChild(wrap);

            if (item.description) {
                const desc = document.createElement('div');
                desc.className = 'card-description';
                desc.textContent = item.description;
                card.appendChild(desc);
            }

            card.addEventListener('click', () => openModal(index));
            grid.appendChild(card);
            allCards.push(card);

            cardContexts.push({
                wrap,
                img,
                spinner,
                errorOverlay,
                item,
                loaded: false
            });
        });

        function loadCard(context) {
            const { wrap, img, spinner, errorOverlay, item } = context;
            const url = item.url;

            errorOverlay.classList.remove('visible');
            spinner.style.display = 'block';
            img.style.opacity = '0';

            const tempImg = new Image();
            tempImg.onload = () => {
                img.src = url;
                img.style.opacity = '1';
                wrap.classList.add('loaded');
                spinner.style.display = 'none';
                context.loaded = true;
                loadNext();
            };
            tempImg.onerror = () => {
                console.warn('加载失败:', url);
                errorOverlay.classList.add('visible');
                spinner.style.display = 'none';
                const retryBtn = errorOverlay.querySelector('.retry-btn');
                retryBtn.onclick = (e) => {
                    e.stopPropagation();
                    loadCard(context);
                };
                loadNext();
            };
            tempImg.src = url;
        }

        let loadIndex = 0;
        function loadNext() {
            while (loadIndex < cardContexts.length && cardContexts[loadIndex].loaded) {
                loadIndex++;
            }
            if (loadIndex >= cardContexts.length) {
                performSearch(searchInput.value);
                return;
            }
            loadCard(cardContexts[loadIndex]);
        }

        loadNext();
    }

    // ----- 搜索过滤 -----
    function performSearch(query) {
        const trimmed = query.trim().toLowerCase();
        let hasVisible = false;

        allCards.forEach(card => {
            const descEl = card.querySelector('.card-description');
            const descText = descEl ? descEl.textContent.toLowerCase() : '';
            const match = trimmed === '' || descText.includes(trimmed);
            card.style.display = match ? 'flex' : 'none';
            if (match) hasVisible = true;
        });

        if (noResultEl) {
            if (allCards.length > 0 && !hasVisible) {
                noResultEl.classList.add('visible');
            } else {
                noResultEl.classList.remove('visible');
            }
        }
    }

    // ----- 搜索展开/收起 -----
    function toggleSearch(expand) {
        if (expand) {
            searchWrapper.classList.add('expanded');
            searchInput.focus();
        } else {
            searchWrapper.classList.remove('expanded');
            searchInput.blur();
        }
    }

    // ----- 模态框控制 -----
    function openModal(index) {
        if (index < 0 || index >= images.length) return;
        currentIndex = index;
        const item = images[currentIndex];
        modalImage.src = item.url;
        modalImage.alt = item.description || `图片 ${currentIndex+1}`;
        modalDescription.textContent = item.description || '';
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        modalDownload.disabled = false;
        modalDownload.innerHTML = '<i class="fas fa-download"></i>';
    }

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    function showPrev() {
        if (currentIndex > 0) openModal(currentIndex - 1);
    }

    function showNext() {
        if (currentIndex < images.length - 1) openModal(currentIndex + 1);
    }

    // ----- 下载 -----
    async function downloadCurrentImage() {
        if (isDownloading) return;
        const item = images[currentIndex];
        if (!item) return;

        const url = item.url;
        const fileName = url.substring(url.lastIndexOf('/') + 1).split('?')[0] || 'image.jpg';

        isDownloading = true;
        modalDownload.disabled = true;
        modalDownload.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';

        try {
            const response = await fetch(url, { mode: 'cors' });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const blob = await response.blob();
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = fileName;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(a.href);
            modalDownload.innerHTML = '<i class="fas fa-check"></i>';
            setTimeout(() => {
                modalDownload.innerHTML = '<i class="fas fa-download"></i>';
                modalDownload.disabled = false;
                isDownloading = false;
            }, 1200);
        } catch (err) {
            console.warn('fetch下载失败，尝试打开新窗口:', err);
            const win = window.open(url, '_blank');
            if (!win) {
                alert('下载失败，请右键图片选择“图片另存为”');
            }
            modalDownload.innerHTML = '<i class="fas fa-download"></i>';
            modalDownload.disabled = false;
            isDownloading = false;
        }
    }

    // ----- 主题切换 -----
    function setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        themeCheckbox.checked = (theme === 'dark');
    }

    function toggleTheme() {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        setTheme(next);
    }

    function initTheme() {
        const saved = localStorage.getItem('theme');
        let theme;
        if (saved) {
            theme = saved;
        } else {
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            theme = prefersDark ? 'dark' : 'light';
        }
        setTheme(theme);
    }

    // ----- 键盘事件 -----
    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('active')) return;
        if (e.key === 'Escape') closeModal();
        if (e.key === 'ArrowLeft') showPrev();
        if (e.key === 'ArrowRight') showNext();
    });

    // ----- 事件绑定 -----
    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    modalDownload.addEventListener('click', downloadCurrentImage);
    modalPrev.addEventListener('click', showPrev);
    modalNext.addEventListener('click', showNext);
    themeCheckbox.addEventListener('change', toggleTheme);

    // 搜索切换
    searchToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const isExpanded = searchWrapper.classList.contains('expanded');
        if (isExpanded) {
            // 如果已展开，且输入框为空，则收起
            if (searchInput.value.trim() === '') {
                toggleSearch(false);
            } else {
                // 否则清空搜索并收起
                searchInput.value = '';
                performSearch('');
                toggleSearch(false);
            }
        } else {
            toggleSearch(true);
        }
    });

    // 输入框失去焦点时，若为空则收起
    searchInput.addEventListener('blur', () => {
        setTimeout(() => {
            if (searchInput.value.trim() === '') {
                toggleSearch(false);
            }
        }, 150);
    });

    // 实时搜索
    searchInput.addEventListener('input', (e) => {
        performSearch(e.target.value);
    });

    // 按 ESC 键收起搜索并清空
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            searchInput.value = '';
            performSearch('');
            toggleSearch(false);
        }
    });

    // ----- 启动 -----
    initTheme();

    loadConfig().then(config => {
        if (config.title) {
            siteTitle.textContent = config.title;
            document.title = config.title;
        }
        if (config.images && config.images.length) {
            images = config.images;
            renderGallerySerial(images);
        } else {
            grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;padding:60px 0;color:var(--text-muted);">暂无图片，请在 config.json 中添加。</p>';
        }
    });

});