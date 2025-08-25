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
  

// ページのHTML読み込み完了後に処理を開始
document.addEventListener('DOMContentLoaded', () => {
  // クリックで拡大表示させたい画像（.lightbox-target）をすべて取得
  const targets = document.querySelectorAll('.lightbox-target');
  // ライトボックス全体（背景を含む要素）
  const lightbox = document.getElementById('lightbox');
  // 拡大表示用の<img>要素
  const lightboxImg = document.getElementById('lightboxImage');

  // ==== 画像クリック時の処理 ====
  targets.forEach(img => {
    img.addEventListener('click', () => {
      // data-large属性があればそれを優先、なければ元画像のsrcを使う
      lightboxImg.src = img.dataset.large ?? img.src;
      // alt属性もコピー（アクセシビリティのため）
      lightboxImg.alt = img.alt ?? '';
      // ライトボックスを表示（flexで中央寄せ）
      lightbox.style.display = 'flex';
      // 背景スクロールを禁止
      document.body.style.overflow = 'hidden';

      // 次の描画タイミングで .show クラスを付与（CSSアニメーション開始）
      requestAnimationFrame(() => {
        lightboxImg.classList.add('show');
      });
    });
  });

  // ==== 背景クリックで閉じる ====
  lightbox.addEventListener('click', (e) => {
    // クリックされた要素が背景（lightboxそのもの）だったら閉じる
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // ==== Escキーで閉じる ====
  document.addEventListener('keydown', (e) => {
    // 表示中（display: flex）かつ押されたキーがEscapeなら閉じる
    if (lightbox.style.display === 'flex' && e.key === 'Escape') {
      closeLightbox();
    }
  });

  // ==== ライトボックスを閉じる処理 ====
  function closeLightbox() {
    // 表示中クラスを外し、閉じるアニメーションクラスを付与
    lightboxImg.classList.remove('show');
    lightboxImg.classList.add('closing');

    // CSSのアニメーション終了後に完全に非表示化
    lightboxImg.addEventListener('transitionend', () => {
      // 閉じるクラスを外す
      lightboxImg.classList.remove('closing');
      // ライトボックス全体を非表示
      lightbox.style.display = 'none';
      // 背景スクロールを復帰
      document.body.style.overflow = '';
    }, { once: true }); // 1回だけ実行

    // 万が一transitionendが発火しない場合の保険
    setTimeout(() => {
      if (lightbox.style.display !== 'none') {
        lightboxImg.classList.remove('closing');
        lightbox.style.display = 'none';
        document.body.style.overflow = '';
      }
    }, 600); // CSSのtransition時間 + 余裕時間
  }
});