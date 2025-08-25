"use strict";

  // モーダルを開く
  document.querySelectorAll('.openModal').forEach(button => {
    button.addEventListener('click', () => {
      const target = button.getAttribute('data-target');
      document.getElementById(target).style.display = 'block';
    });
  });

  // モーダルを閉じる
  document.querySelectorAll('.close').forEach(span => {
    span.addEventListener('click', () => {
      const target = span.getAttribute('data-target');
      document.getElementById(target).style.display = 'none';
    });
  });

  // 背景クリックで閉じる
  window.addEventListener('click', e => {
    if (e.target.classList.contains('modal')) {
      e.target.style.display = 'none';
    }
  });

  // lightbox //
  document.addEventListener('DOMContentLoaded', () => {
  const targets = document.querySelectorAll('.lightBoxTarget');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImage');

  // 開く
  targets.forEach(img => {
    img.addEventListener('click', () => {
      lightboxImg.src = img.dataset.large ?? img.src;
      lightboxImg.alt = img.alt ?? '';
      lightbox.style.display = 'flex';
      document.body.style.overflow = 'hidden'; // スクロール禁止

      requestAnimationFrame(() => {
        lightboxImg.classList.add('show');
      });
    });
  });

  // 背景クリックで閉じる
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Escキーで閉じる
  document.addEventListener('keydown', (e) => {
    if (lightbox.style.display === 'flex' && e.key === 'Escape') {
      closeLightbox();
    }
  });

  function closeLightbox() {
    lightboxImg.classList.remove('show');
    lightboxImg.classList.add('closing');

    // アニメーション終了後に完全非表示 & スクロール解除
    lightboxImg.addEventListener('transitionend', () => {
      lightboxImg.classList.remove('closing');
      lightbox.style.display = 'none';
      document.body.style.overflow = ''; // スクロール復帰
    }, { once: true });

    // 念のための保険（transitionend が発火しなかった場合）
    setTimeout(() => {
      if (lightbox.style.display !== 'none') {
        lightboxImg.classList.remove('closing');
        lightbox.style.display = 'none';
        document.body.style.overflow = ''; // 強制復帰
      }
    }, 600); // CSSのtransition時間 + α
  }
});