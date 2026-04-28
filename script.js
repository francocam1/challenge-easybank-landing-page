const btnMenu =document.querySelector('.main-header__btn-menu');
const nav =document.querySelector('.main-header__nav');
const imgBtn = document.getElementById('btn-menu');

btnMenu.addEventListener('click', () => {
    console.log("¡Click detectado, perro!");
    nav.classList.toggle('main-header__nav--active')

    if(nav.classList.contains('main-header__nav--active')){
        imgBtn.src = 'images/icon-close.svg';
    } else {
        imgBtn.src = 'images/icon-hamburger.svg'
    }





});