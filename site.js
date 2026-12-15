const header = document.querySelector('.site-header');
const menu = header.querySelector('.menu-toggle');
const products = header.querySelector('.products-toggle');
const links = header.querySelector('.dropdown');

function toggleProducts(open) {
    products.setAttribute('aria-expanded', String(open));
    links.hidden = !open;
}

function toggleMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    if (!open) toggleProducts(false);
}

menu.hidden = products.hidden = false;
menu.addEventListener('click', () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true'));
products.addEventListener('click', () => toggleProducts(links.hidden));
document.addEventListener('click', event => {
    if (!event.target.closest('.nav-products')) toggleProducts(false);
    if (!header.contains(event.target) || event.target.closest('a')) toggleMenu(false);
});
header.addEventListener('focusout', event => {
    if (!header.contains(event.relatedTarget)) toggleMenu(false);
    else if (!event.relatedTarget.closest('.nav-products')) toggleProducts(false);
});
header.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (!links.hidden) {
        toggleProducts(false);
        products.focus();
    } else if (menu.getAttribute('aria-expanded') === 'true') {
        toggleMenu(false);
        menu.focus();
    }
});
window.matchMedia('(max-width: 800px)').addEventListener('change', () => toggleMenu(false));

// Slides change only on request. Hidden slides stay out of the tab order.
const hero = document.querySelector('.hero');
if (hero) {
    const slides = hero.querySelectorAll('.slide');
    const selectors = hero.querySelectorAll('.selectors button');
    let active = 0;
    function showSlide(index) {
        active = (index + slides.length) % slides.length;
        slides.forEach((slide, i) => {
            slide.hidden = active !== i;
            selectors[i].setAttribute('aria-pressed', String(i === active));
        });
    }
    hero.querySelector('.controls').hidden = false;
    selectors.forEach((button, i) => button.addEventListener('click', () => showSlide(i)));
    hero.querySelector('.next').addEventListener('click', () => showSlide(active + 1));
    hero.querySelector('.previous').addEventListener('click', () => showSlide(active - 1));
    hero.addEventListener('keydown', event => {
        if (!event.target.closest('.controls')) return;
        if (event.key === 'ArrowLeft') showSlide(active - 1);
        if (event.key === 'ArrowRight') showSlide(active + 1);
    });
    let touch;
    hero.addEventListener('touchstart', event => {
        touch = event.touches.length === 1 ? event.touches[0] : null;
    }, {passive: true});
    hero.addEventListener('touchend', event => {
        if (!touch) return;
        const dx = event.changedTouches[0].clientX - touch.clientX;
        const dy = event.changedTouches[0].clientY - touch.clientY;
        if (Math.abs(dx) > 55 && Math.abs(dx) > 2 * Math.abs(dy)) showSlide(active + (dx < 0 ? 1 : -1));
        touch = null;
    });
}

const game = document.querySelector('.word-game');
if (game) {
    const buttons = game.querySelectorAll('button');
    const picture = game.querySelector('img');
    const caption = game.querySelector('p');
    game.querySelector('[role="group"]').hidden = false;
    caption.textContent = 'Tortoise · Try changing the last letter';
    buttons.forEach(button => button.addEventListener('click', () => {
        buttons.forEach(option => option.setAttribute('aria-pressed', String(option === button)));
        const animal = button.dataset.animal;
        picture.src = 'assets/images/' + animal + '.webp';
        picture.alt = animal === 'elephant' ? 'An elephant' : 'A tortoise';
        game.querySelector('strong').textContent = 'ആ' + button.textContent;
        caption.textContent = animal === 'elephant' ? 'Elephant' : 'Tortoise';
    }));
}
