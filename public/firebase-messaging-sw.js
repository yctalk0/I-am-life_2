import { affirmationCategories } from '../src/lib/affirmations';

self.addEventListener('push', event => {
    const data = event.data.json();
    const { category } = data;

    const categoryData = affirmationCategories.find(cat => cat.name === category);
    if (!categoryData) {
        console.error('Invalid category:', category);
        return;
    }

    const affirmations = categoryData.affirmations;
    const randomAffirmation = affirmations[Math.floor(Math.random() * affirmations.length)];

    const options = {
        body: randomAffirmation,
        icon: '/icon-192x192.png',
        badge: '/badge-72x72.png'
    };

    event.waitUntil(
        self.registration.showNotification('Affirmation Station', options)
    );
});
