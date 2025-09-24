// Fonction pour afficher les informations des langues
function afficherInfo(point, idInfo) {
    // Cacher toutes les infobulles d'abord
    const infos = document.querySelectorAll('.info-bulle');
    infos.forEach(info => {
        info.style.opacity = '0';
    });
    
    // Afficher l'infobulle correspondante
    const info = document.getElementById(idInfo);
    const rect = point.getBoundingClientRect();
    const carteRect = document.getElementById('carte-monde').getBoundingClientRect();
    
    info.style.top = (rect.top - carteRect.top + 30) + 'px';
    info.style.left = (rect.left - carteRect.left) + 'px';
    info.style.opacity = '1';
}

// Cacher les infobulles quand on quitte la carte
document.getElementById('carte-monde').addEventListener('mouseleave', function() {
    const infos = document.querySelectorAll('.info-bulle');
    infos.forEach(info => {
        info.style.opacity = '0';
    });
});

// Simulation de lecture de sons
function jouerSon(origine) {
    alert("Toutes mes excuses mais je ne dispose pas d'extraits musicaux d'/du "+ origine + " pour le moment.");
}

// Simulation de partage de culture
function partagerCulture() {
    const culture = document.getElementById('culture').value;
    const categorie = document.getElementById('categorie').value;
    const description = document.getElementById('description').value;
    
    if (culture && categorie && description) {
        alert("Merci d'avoir partagé un élément de la culture " + culture + " !");
        // Réinitialiser le formulaire
        document.getElementById('culture').value = '';
        document.getElementById('categorie').value = '';
        document.getElementById('description').value = '';
    } else {
        alert("Veuillez remplir tous les champs du formulaire.");
    }
}

// Navigation fluide
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        window.scrollTo({
            top: targetElement.offsetTop - 60,
            behavior: 'smooth'
        });
    });
});

// Animation au défilement
function animerAuDefilement() {
    const elements = document.querySelectorAll('.carte');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Initialiser l'opacité et la position des cartes
document.addEventListener('DOMContentLoaded', function() {
    const cartes = document.querySelectorAll('.carte');
    cartes.forEach(carte => {
        carte.style.opacity = '0';
        carte.style.transform = 'translateY(20px)';
        carte.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    window.addEventListener('scroll', animerAuDefilement);
    // Déclencher une première fois au chargement
    animerAuDefilement();
});