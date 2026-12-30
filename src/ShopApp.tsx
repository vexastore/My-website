'use client';
import React from 'react';
import { ShopProvider } from './context/ShopContext';
import { AppContent } from './App';
import { Product } from './types';
import type { StoreLocale } from '@/lib/storeLocaleShared';
import type { CategoryEditorial } from './utils/category-editorial';
import type { HomeReview } from './types';

interface ShopAppProps {
  initialProducts?: Product[];
  initialCategory?: string;
  initialCategorySlug?: string;
  initialView?: 'shop' | 'checkout' | 'admin' | 'orders' | 'about' | 'product';
  initialProductSlug?: string;
  seoHeading?: string;
  /** Supabase category guide + FAQs for the current category route. */
  categoryEditorial?: CategoryEditorial | null;
  /** Newest approved customer reviews for the homepage block. */
  homeReviews?: HomeReview[];
  initialLocale?: StoreLocale;
  seoContent?: React.ReactNode;
}

export function ShopApp({
  initialProducts,
  initialCategory,
  initialCategorySlug,
  initialView,
  initialProductSlug,
  seoHeading,
  categoryEditorial,
  homeReviews,
  initialLocale,
  seoContent,
}: ShopAppProps) {
  return (
    <ShopProvider
      initialProducts={initialProducts}
      initialCategory={initialCategory}
      initialCategorySlug={initialCategorySlug}
      initialView={initialView}
      initialProductSlug={initialProductSlug}
      seoHeading={seoHeading}
      categoryEditorial={categoryEditorial}
      homeReviews={homeReviews}
      initialLocale={initialLocale}
    >
      <AppContent seoContent={seoContent} />
    </ShopProvider>
  );
}
