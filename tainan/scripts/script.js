"use strict";

  // モーダルを開く
  document.querySelectorAll('.openModal').forEach(button => {
    button.addEventListener('click', () => {
      const target = button.getAttribute('data-target');
      // document.getElementById(target).style.display = 'block';

      const modal = document.getElementById(target);
    if (modal) {
      modal.style.display = 'flex';
      // ★背景スクロール防止
      document.body.style.overflow = 'hidden';
    } else {
      // ★もしid一致するモーダルがない場合の対処
      console.warn(`モーダル要素が見つかりません: ${target}`);
    }
    });
  });

  // モーダルを閉じる
  document.querySelectorAll('.close').forEach(span => {
    span.addEventListener('click', () => {
      const target = span.getAttribute('data-target');
      // document.getElementById(target).style.display = 'none';

      const modal = document.getElementById(target);
    if (modal) {
      modal.style.display = 'none';
      // ★スクロール解除
      document.body.style.overflow = '';
    } else {
      console.warn(`モーダル要素が見つかりません: ${target}`);
    }
    });
  });

  // 背景クリックで閉じる
  window.addEventListener('click', e => {
    if (e.target.classList.contains('modal')) {
      e.target.style.display = 'none';

      // ★スクロール解除
    document.body.style.overflow = '';
    }
  });
  


  
