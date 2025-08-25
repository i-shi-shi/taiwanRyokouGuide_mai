let elDrawerOpenBtn;
let elDrawerCloseBtn;
let elDrawerNavi;
let elDrawerNaviContainer;

document.addEventListener('DOMContentLoaded', () => {
    elDrawerOpenBtn = document.getElementById('drawerOpenBtn');
    elDrawerCloseBtn = document.getElementById('drawerCloseBtn');
    elDrawerNavi = document.getElementById('drawerNavi');
    elDrawerNaviContainer = document.getElementById('drawerNaviContainer');
    elDrawerNaviContainer.style.zIndex = '-1';

    // DrawerOpenBtnが押された場合
    elDrawerOpenBtn.addEventListener('click', function (event) {
        elDrawerNavi.classList.add('open');
        elDrawerNaviContainer.style.transition = 'z-index 0s ease 0s';
        elDrawerNaviContainer.style.zIndex = '1000';
        // eldrawerNaviContainer.style.pointerEvents = '';
    });

    // DrawerCloseBtnが押された場合
    elDrawerCloseBtn.addEventListener('click', function (event) {
        elDrawerNavi.classList.remove('open');
        elDrawerNaviContainer.style.transition = 'z-index 0s ease 0.5s';
        elDrawerNaviContainer.style.zIndex = '-1';
        // eldrawerNaviContainer.style.pointerEvents = 'none';
    });


    // DrawerNavi内のリンクが押されたらDrawerNaviを閉じる
    const links = document.querySelectorAll('#drawerNavi .drawerNaviLink');
    links.forEach(link => {
        link.addEventListener('click', event => {
            elDrawerNavi.classList.remove('open');
            elDrawerNaviContainer.style.transition = 'z-index 0s ease 0.5s';
            elDrawerNaviContainer.style.zIndex = '-1';
        });
    });

    // ローディング画面
    setTimeout(() => {
        document.getElementById('loading').style.display = 'none';
    }, 4200);
});