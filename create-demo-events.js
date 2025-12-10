// Script to populate demo events for the Event Management System

const API_BASE = 'http://localhost:3000';

const demoEvents = [
    {
        title: "Conférence Tech Paris 2025",
        description: "La plus grande conférence technologique de France. Découvrez les dernières innovations en IA, Cloud et Cybersécurité avec des experts internationaux.",
        date: "2025-03-15",
        location: "Paris",
        capacity: 500
    },
    {
        title: "Festival de Musique d'Été",
        description: "Trois jours de musique live avec les meilleurs artistes français et internationaux. Ambiance garantie dans un cadre exceptionnel.",
        date: "2025-07-20",
        location: "Lyon",
        capacity: 2000
    },
    {
        title: "Salon du Livre",
        description: "Rencontrez vos auteurs préférés, participez à des ateliers d'écriture et découvrez les nouveautés littéraires de l'année.",
        date: "2025-04-10",
        location: "Marseille",
        capacity: 300
    },
    {
        title: "Marathon de Nice",
        description: "Participez au marathon annuel de Nice. Parcours magnifique le long de la Promenade des Anglais avec vue sur la Méditerranée.",
        date: "2025-05-05",
        location: "Nice",
        capacity: 1000
    },
    {
        title: "Exposition d'Art Moderne",
        description: "Découvrez les œuvres des artistes contemporains les plus prometteurs. Vernissage avec cocktail et rencontre avec les artistes.",
        date: "2025-06-01",
        location: "Bordeaux",
        capacity: 150
    },
    {
        title: "Hackathon Innovation",
        description: "48 heures de code intensif pour créer des solutions innovantes. Prix de 10 000€ pour les gagnants. Mentors experts disponibles.",
        date: "2025-04-25",
        location: "Toulouse",
        capacity: 200
    },
    {
        title: "Festival Gastronomique",
        description: "Dégustez les spécialités culinaires de toutes les régions de France. Ateliers de cuisine avec des chefs étoilés.",
        date: "2025-09-15",
        location: "Lyon",
        capacity: 800
    },
    {
        title: "Conférence Développement Durable",
        description: "Échanges sur les enjeux environnementaux et les solutions pour un avenir durable. Intervenants de renommée mondiale.",
        date: "2025-05-20",
        location: "Paris",
        capacity: 400
    }
];

async function createDemoEvents() {
    console.log('🚀 Création des événements de démonstration...\n');

    let successCount = 0;
    let errorCount = 0;

    for (const event of demoEvents) {
        try {
            const response = await fetch(`${API_BASE}/api/events`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(event)
            });

            const result = await response.json();

            if (result.success) {
                console.log(`✅ Créé: ${event.title} (ID: ${result.data.id})`);
                successCount++;
            } else {
                console.log(`❌ Erreur: ${event.title}`);
                errorCount++;
            }
        } catch (error) {
            console.log(`❌ Erreur de connexion: ${event.title}`);
            errorCount++;
        }

        // Small delay between requests
        await new Promise(resolve => setTimeout(resolve, 200));
    }

    console.log(`\n📊 Résumé:`);
    console.log(`   ✅ Succès: ${successCount}`);
    console.log(`   ❌ Erreurs: ${errorCount}`);
    console.log(`\n🎉 Terminé! Ouvrez index.html pour voir les événements.`);
}

// Run the script
createDemoEvents().catch(error => {
    console.error('❌ Erreur fatale:', error.message);
    process.exit(1);
});
