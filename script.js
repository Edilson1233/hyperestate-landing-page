const menu = document.getElementById('menu');
const navlinks = document.querySelector('.navlinks');

menu.addEventListener('click', () => {
    navlinks.classList.toggle('open');
    const icon = menu.querySelector('i');
    icon.className = navlinks.classList.contains('open')
        ? 'fa-solid fa-xmark'
        : 'fa-solid fa-bars';
});

navlinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navlinks.classList.remove('open');
        menu.querySelector('i').className = 'fa-solid fa-bars';
    });
});

