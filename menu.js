// menu.js - Control del menú hamburguesa

document.addEventListener('DOMContentLoaded', function() {
    // Elementos del DOM
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const sidebar = document.querySelector('.sidebar');
    const mobileOverlay = document.querySelector('.mobile-overlay');
    const closeSidebar = document.querySelector('.close-sidebar');
    const navItems = document.querySelectorAll('.nav-item');
    
    // Función para abrir el menú
    function openMenu() {
        hamburgerMenu.classList.add('active');
        sidebar.classList.add('active');
        mobileOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    // Función para cerrar el menú
    function closeMenu() {
        hamburgerMenu.classList.remove('active');
        sidebar.classList.remove('active');
        mobileOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    // Eventos del menú hamburguesa
    if (hamburgerMenu) {
        hamburgerMenu.addEventListener('click', function(e) {
            e.stopPropagation();
            if (sidebar.classList.contains('active')) {
                closeMenu();
            } else {
                openMenu();
            }
        });
    }
    
    // Evento para cerrar con el botón X
    if (closeSidebar) {
        closeSidebar.addEventListener('click', closeMenu);
    }
    
    // Evento para cerrar al hacer clic en el overlay
    if (mobileOverlay) {
        mobileOverlay.addEventListener('click', closeMenu);
    }
    
    // Evento para cerrar al hacer clic en un item del menú (en móviles)
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                closeMenu();
            }
        });
    });
    
    // Evento para cerrar el menú al hacer clic fuera
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768 && 
            sidebar.classList.contains('active') &&
            !sidebar.contains(e.target) && 
            !hamburgerMenu.contains(e.target)) {
            closeMenu();
        }
    });
    
    // Evento para cerrar con la tecla ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && sidebar.classList.contains('active')) {
            closeMenu();
        }
    });
    
    // Ajustar menú al cambiar tamaño de ventana
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            // En pantallas grandes, asegurar que el menú esté visible
            sidebar.classList.remove('active');
            hamburgerMenu.classList.remove('active');
            mobileOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // Inicializar estado según tamaño de pantalla
    if (window.innerWidth > 768) {
        sidebar.classList.remove('active');
    }
});