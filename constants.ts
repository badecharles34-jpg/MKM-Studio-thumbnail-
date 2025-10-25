
import { Testimonial, PortfolioItem, PortfolioCategory } from './types';

export const NAV_LINKS = [
    { name: 'Accueil', path: '/' },
    { name: 'À propos', path: '/about' },
    { name: 'Tarifs', path: '/pricing' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Contact', path: '/contact' },
];

export const TESTIMONIALS: Testimonial[] = [
    {
        quote: "MKM Studio a transformé ma chaîne. Le CTR a grimpé de 50% en un mois grâce à leurs miniatures. Incroyable !",
        name: "Alex Gaming",
        channel: "Chaîne Gaming 1M+ abonnés",
        avatarUrl: "https://picsum.photos/id/1011/100/100"
    },
    {
        quote: "Professionnalisme et rapidité. Les designs sont toujours modernes et parfaitement adaptés à ma niche éducative.",
        name: "Sophie Éduque",
        channel: "Chaîne Éducative 250k+ abonnés",
        avatarUrl: "https://picsum.photos/id/1027/100/100"
    },
    {
        quote: "Le pack agence est parfait pour mon rythme de publication. Qualité constante et un souci du détail qui fait la différence.",
        name: "Julien Invest",
        channel: "Chaîne Finance 500k+ abonnés",
        avatarUrl: "https://picsum.photos/id/1005/100/100"
    }
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
    { id: 1, title: 'Stratégies de Croissance Explosive', category: PortfolioCategory.FINANCE, imageUrl: 'https://picsum.photos/seed/finance1/600/400', videoUrl: '#' },
    { id: 2, title: 'Le Secret des Planètes Lointaines', category: PortfolioCategory.EDUCATION, imageUrl: 'https://picsum.photos/seed/edu1/600/400', videoUrl: '#' },
    { id: 3, title: 'Gameplay Épique: Boss Final', category: PortfolioCategory.GAMING, imageUrl: 'https://picsum.photos/seed/game1/600/400', videoUrl: '#' },
    { id: 4, title: 'Challenge: 24h sans Dormir', category: PortfolioCategory.ENTERTAINMENT, imageUrl: 'https://picsum.photos/seed/ent1/600/400', videoUrl: '#' },
    { id: 5, title: 'Maîtriser React en 10 heures', category: PortfolioCategory.EDUCATION, imageUrl: 'https://picsum.photos/seed/edu2/600/400', videoUrl: '#' },
    { id: 6, title: 'Investir en Crypto pour les Nuls', category: PortfolioCategory.FINANCE, imageUrl: 'https://picsum.photos/seed/finance2/600/400', videoUrl: '#' },
    { id: 7, title: 'Le Let\'s Play le plus Drôle', category: PortfolioCategory.GAMING, imageUrl: 'https://picsum.photos/seed/game2/600/400', videoUrl: '#' },
    { id: 8, title: 'On a Testé les Pires Gadgets', category: PortfolioCategory.ENTERTAINMENT, imageUrl: 'https://picsum.photos/seed/ent2/600/400', videoUrl: '#' },
    { id: 9, title: 'Découverte du Monde Quantique', category: PortfolioCategory.EDUCATION, imageUrl: 'https://picsum.photos/seed/edu3/600/400', videoUrl: '#' },
];
