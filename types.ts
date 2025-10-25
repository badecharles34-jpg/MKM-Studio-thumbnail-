
export interface Testimonial {
    quote: string;
    name: string;
    channel: string;
    avatarUrl: string;
}

export enum PortfolioCategory {
    GAMING = 'Gaming',
    EDUCATION = 'Éducation',
    FINANCE = 'Finance',
    ENTERTAINMENT = 'Divertissement',
}

export interface PortfolioItem {
    id: number;
    title: string;
    category: PortfolioCategory;
    imageUrl: string;
    videoUrl?: string;
}
