  export interface ProductVariant {
    name: string;
    nameEn: string;
    options: string[];
    isRequired?: boolean;
    optionPriceDeltas?: Record<string, number>;
    optionStock?: Record<string, number | null>;
    optionSkus?: Record<string, string | null>;
  }

  export type CategoryId =
    | 'Sex Toys' | 'Vibrators' | 'Male Toys' | 'Dildos' | 'Lingerie'
    | 'BDSM' | 'Holiday Collection' | 'New Arrivals'
    | 'Butt Plugs' | 'Anal Toys' | 'Bondage' | 'Sex Dolls'
    | 'Strap Ons' | 'Kegel Balls' | 'Sexual Enhancers' | 'Penis Pumps'
    | 'Cock Rings' | 'Masturbators' | 'Chastity' | 'Sex Machines'
    | 'Lubricants' | 'Poppers';

  export interface Product {
    legacyId?: string;
    slug?: string;
    categorySlug?: string;
    link?: string;
    id: string;
    sku?: string;
    currency?: string;
    updatedAt?: string;
    seoTitleEn?: string;
    seoTitleAr?: string;
    seoDescriptionEn?: string;
    seoDescriptionAr?: string;
    canonicalUrlOverride?: string;
    ogImageUrl?: string;
    name: string;
    nameEn: string;
    description: string;
    descriptionEn: string;
    price: number;
    /** Catalog "was" price. Shown only when it is higher than price; never computed. */
    compareAtPrice?: number;
    image: string;
    images?: string[];
    imageAltsEn?: string[];
    imageAltsAr?: string[];
    category: CategoryId;
    categories?: CategoryId[];
    rating: number;
    reviewsCount: number;
    stock: number;
    isNew?: boolean;
    variants?: ProductVariant[];
  }

  export interface CartItem {
    product: Product;
    quantity: number;
    selectedVariant?: Record<string, string>;
  }

  export interface CustomerInfo {
    name: string;
    phone: string;
    countryCode?: string;
    city: string;
    address: string;
    notes?: string;
  }

  export interface Order {
    id: string;
    isTestOrder?: boolean;
    items: CartItem[];
    customer: CustomerInfo;
    total: number;
    deliveryFee?: number;
    date: string;
    placedAt?: string;
    dateKey?: string;
    status: 'pending' | 'confirmed' | 'shipping' | 'delivered' | 'cancelled';
  }

  /** A recent approved customer review, resolved against the catalogue for the homepage block (1.8.11). */
  export interface HomeReview {
    id: string;
    author: string;
    rating: number;
    title?: string | null;
    body: string;
    verified: boolean;
    createdAt: string;
    productName: string;
    productNameAr: string;
    productHref: string;
  }

  export interface AdviceArticle {
    id: string;
    title: string;
    titleEn: string;
    content: string;
    contentEn: string;
    readTime: string;
    category: string;
    image: string;
    date: string;
  }
