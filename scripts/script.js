document.addEventListener('DOMContentLoaded', () => {
    //
    // swiper作成
    //
    const swiper = new Swiper(".swiper", {
        centeredSlides: true,         // スライドを常に中央に
        loop: true,
        speed: 500,
        // スライドの表示枚数
        slidesPerView: 1,
        breakpoints: {
            // PC表示では画像を3枚に
            768: {
                slidesPerView: 3,
            },
        },
        spaceBetween: 0,     // ← ここで空白をゼロに
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        // もし JS オプションで幅を指定したい場合:
        // width: 1200,
    });

    //
    // lightbox：スライダー画像をクリックしたら大きな画像を開く
    //
    const thumbs = document.querySelectorAll('.swiper-slide img');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImage');

    // サムネイルクリックで開く
    thumbs.forEach(img => {
        img.addEventListener('click', () => {
            lightboxImg.src = img.src; // <img>タグのsrc属性の値(つまり、画像URL)を取得;
            lightboxImg.alt = img.alt ?? '';
            lightbox.style.display = 'flex';
            document.body.style.overflow = 'hidden';
            // 元の画面のスクロール禁止
            lightbox.tabIndex = -1;
            // キーボードフォーカス可能にするが、Tabキーでの通常のフォーカス移動の対象には入れない 
            lightbox.focus();

            // 初期状態を反映させてから拡大開始
            requestAnimationFrame(() => {
                lightboxImg.classList.add('show');
            });
        });
    });

    // レイヤ or 画像のクリックで閉じる
    lightbox.addEventListener('click', () => closeLightbox());

    // Esc キーで閉じる
    document.addEventListener('keydown', (e) => {
        if (!lightbox.hasAttribute('hidden') && (e.key === 'Escape' || e.key === 'Esc')) {
            closeLightbox();
        }
    });

    function closeLightbox() {
        // 開いている状態から閉じるアニメーション状態に移行
        lightboxImg.classList.remove('show');
        lightboxImg.classList.add('closing');

        // アニメ終了後に完全に非表示となるようイベントハンドラを登録
        lightboxImg.addEventListener('transitionend', handleCloseEnd, { once: true });
    }

    // アニメーション後、完全非表示
    function handleCloseEnd() {
        lightboxImg.classList.remove('closing');
        lightbox.style.display = 'none';
        document.body.style.overflow = '';
        lightbox.removeAttribute('tabindex');
    }
});
