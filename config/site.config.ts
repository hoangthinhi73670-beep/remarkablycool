/**
 * 网站配置（由 new-site.mjs 生成，可随时手动调整）
 */

import { SiteConfig } from '@/types/article';

export const siteConfig: SiteConfig = {
  name: 'RemarkablyCool',

  description: 'Unusually good gift ideas, cool gadgets and niche gift guides from RemarkablyCool.',

  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://remarkablycool.com',

  contactEmail: 'contact@example.com',

  categories: [
    {
      id: 'category-1',
      name: 'Top Gift Picks',
      slug: 'top-gifts',
      description: 'Top Gift Picks articles and buying advice',
    },
    {
      id: 'category-2',
      name: 'Gift Guides',
      slug: 'gift-guides',
      description: 'Gift Guides articles and buying advice',
    },
    {
      id: 'category-3',
      name: 'Cool Gadgets',
      slug: 'cool-gadgets',
      description: 'Cool Gadgets articles and buying advice',
    },
    {
      id: 'category-4',
      name: 'Experience Gifts',
      slug: 'experience-gifts',
      description: 'Experience Gifts articles and buying advice',
    },
    {
      id: 'category-5',
      name: 'Gifts for Kids',
      slug: 'gifts-for-kids',
      description: 'Gifts for Kids articles and buying advice',
    },
  ],
};


/** 分类 slug → 展示名（文章卡片/标签等处避免直接显示 slug） */
export function categoryName(slug: string): string {
  const matched = siteConfig.categories.find(
    (c) => c.slug.toLowerCase() === String(slug).toLowerCase()
  );
  return matched ? matched.name : String(slug);
}
