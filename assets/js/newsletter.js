// Gestion de la newsletter

document.addEventListener('DOMContentLoaded', function() {
    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterEmail = document.getElementById('newsletter-email');
    const newsletterSuccess = document.getElementById('newsletter-success');
    const newsletterError = document.getElementById('newsletter-error');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            if (newsletterSuccess) newsletterSuccess.classList.add('hidden');
            if (newsletterError) newsletterError.classList.add('hidden');

            const email = newsletterEmail ? newsletterEmail.value.trim() : '';
            
            if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                if (newsletterError) {
                    newsletterError.textContent = 'Veuillez entrer une adresse email valide';
                    newsletterError.classList.remove('hidden');
                }
                return;
            }

            // Aucun service d'envoi n'est branché : on prépare un email d'inscription
            // vers l'adresse officielle de l'UPL, que la personne n'a plus qu'à envoyer.
            const subject = encodeURIComponent("Inscription à la newsletter de l'UPL");
            const body = encodeURIComponent("Bonjour,\n\nJe souhaite recevoir la newsletter de l'Université Protestante de Lubumbashi à cette adresse : " + email + "\n\nMerci.");
            if (newsletterSuccess) {
                newsletterSuccess.textContent = "Votre messagerie s'ouvre : envoyez le message préparé à info@upl-univ.ac pour confirmer votre inscription.";
                newsletterSuccess.classList.remove('hidden');
            }
            window.location.href = 'mailto:info@upl-univ.ac?subject=' + subject + '&body=' + body;
        });
    }
});
