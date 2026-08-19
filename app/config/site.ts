export interface HeroSlide {
    id: string;
    eyebrow: string;
    headline: string;
    body: string;
    /** Whether "Or Call Us" renders as a clickable tel: link vs. plain informational text. */
    callLinkEnabled: boolean;
}

export interface PracticeArea {
    id: string;
    name: string;
    slug: string;
    description: string;
    icon: string;
}

export interface NavLink {
    label: string;
    href: string;
}

export interface SiteConfig {
    url: string;
    firmName: string;
    wordmark: string;
    tagline: string;
    consultationPromise: string;
    description: string;
    phone: string;
    phoneHref: string;
    email: string;
    whatsappNumber: string;
    viberNumber: string;
    address: {
        line1: string;
        line2: string;
        line3: string;
        country: string;
    };
    geo: {
        latitude: number;
        longitude: number;
    };
    openingHours: {
        weekdays: string;
        weekend: string;
    };
    socialLinks: { platform: string; url: string }[];
    navLinks: NavLink[];
    quickLinks: NavLink[];
    heroSlides: HeroSlide[];
    practiceAreas: PracticeArea[];
    stats: { value: string; label: string }[];
}

export const siteConfig: SiteConfig = {
    url: "https://veracitylaw.swotaha.com",
    firmName: "Veracity Law",
    wordmark: "VERACITY LAW",
    tagline: "Trusted Counsel for Every Chapter of Your Business",
    consultationPromise: "Free Initial Consultation — Response Within 24 Hours",
    description:
        "Veracity Law is a full-service law firm in Kathmandu, Nepal, advising local businesses, multinational entities, and individuals across corporate, litigation, family, real estate, and immigration matters.",
    phone: "+9779863035671",
    phoneHref: "tel:+9779863035671",
    email: "sabinakhanal72@gmail.com",
    whatsappNumber: "+9779863035671",
    viberNumber: "+9779863035671",
    address: {
        line1: "Kupondole, Kathmandu, Nepal",
        line2: "Lalitpur, Kathmandu Valley",
        line3: "Nepal",
        country: "Nepal",
    },
    geo: {
        latitude: 27.68963875387156,
        longitude: 85.31709874500376,
        // latitude: 85.31709874500376,
        // longitude: 27.68963875387156,
    },
    openingHours: {
        weekdays: "Sun – Fri: 9:00 AM – 6:00 PM",
        weekend: "Saturday: Closed",
    },
    socialLinks: [
        { platform: "Facebook", url: "https://facebook.com/veracitylawnp" },
        {
            platform: "LinkedIn",
            url: "https://linkedin.com/company/veracity-law",
        },
    ],
    navLinks: [
        { label: "Home", href: "/" },
        { label: "About Us", href: "/#about" },
        { label: "Practice Area", href: "/#practice-areas" },
        { label: "Our Services", href: "/#practice-areas" },
        { label: "Articles", href: "/articles" },
        { label: "Contact", href: "/#contact" },
    ],
    quickLinks: [
        { label: "Home", href: "/" },
        { label: "About Us", href: "/#about" },
        { label: "Practice Area", href: "/#practice-areas" },
        { label: "Our Services", href: "/#practice-areas" },
        { label: "Articles", href: "/articles" },
        { label: "Contact", href: "/#contact" },
        { label: "Book Consultation", href: "/book-free-consultation" },
    ],
    heroSlides: [
        {
            id: "corporate",
            eyebrow: "Corporate & Commercial",
            headline: "Trusted Counsel for Every Chapter of Your Business",
            body: "From formation to complex transactions, we help Nepali and multinational businesses move forward with confidence.",
            callLinkEnabled: true,
        },
        {
            id: "family",
            eyebrow: "Family Law",
            headline: "Protecting Families Through Life's Hardest Moments",
            body: "Divorce, custody, and inheritance matters handled with discretion and care.",
            callLinkEnabled: false,
        },
        {
            id: "litigation",
            eyebrow: "Litigation",
            headline: "Two Decades of Litigation Experience in Nepal's Courts",
            body: "Rigorous preparation and steady advocacy at every level of the judicial system.",
            callLinkEnabled: true,
        },
    ],
    practiceAreas: [
        {
            id: "corporate-commercial",
            name: "Corporate & Commercial",
            slug: "corporate-commercial",
            description:
                "Structuring, contracts, and governance for growing businesses.",
            icon: "corporate",
        },
        {
            id: "litigation-dispute-resolution",
            name: "Litigation & Dispute Resolution",
            slug: "litigation-dispute-resolution",
            description:
                "Skilled advocacy before Nepal's courts and tribunals.",
            icon: "litigation",
        },
        {
            id: "family-law",
            name: "Family Law",
            slug: "family-law",
            description:
                "Divorce, custody, and inheritance handled with discretion.",
            icon: "family",
        },
        {
            id: "real-estate-property",
            name: "Real Estate & Property",
            slug: "real-estate-property",
            description:
                "Title due diligence, transactions, and land disputes.",
            icon: "real-estate",
        },
        {
            id: "intellectual-property",
            name: "Intellectual Property",
            slug: "intellectual-property",
            description: "Trademark, copyright, and IP enforcement.",
            icon: "ip",
        },
        {
            id: "immigration",
            name: "Immigration & Visa",
            slug: "immigration",
            description: "Visas, work permits, and residency guidance.",
            icon: "immigration",
        },
        {
            id: "labour-employment",
            name: "Labour & Employment",
            slug: "labour-employment",
            description: "Workplace policy, disputes, and compliance.",
            icon: "labour",
        },
        {
            id: "criminal-defense",
            name: "Criminal Defense",
            slug: "criminal-defense",
            description:
                "Representation at every stage of criminal proceedings.",
            icon: "criminal",
        },
    ],
    stats: [
        { value: "15+", label: "Years of Practice" },
        { value: "40+", label: "Advocates & Counsel" },
        { value: "1,200+", label: "Matters Resolved" },
        { value: "8", label: "Practice Areas" },
    ],
};
