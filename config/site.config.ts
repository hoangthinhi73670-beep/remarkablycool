/**
 * 网站配置（由 new-site.mjs 生成，可随时手动调整）
 */

import { SiteConfig } from '@/types/article';

export const siteConfig: SiteConfig = {
  name: 'RemarkablyCool',

  description: 'Unusually good gift ideas, cool gadgets and niche gift guides from RemarkablyCool.',

  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://remarkablycool.com',

  contactEmail: 'info@remarkablycool.com',

  categories: [
    {
      id: 'category-1',
      name: 'Top Gift Picks',
      slug: 'top-gifts',
      description: 'Gifts people actually keep using',
    },
    {
      id: 'category-2',
      name: 'Gift Guides',
      slug: 'gift-guides',
      description: 'Matching the gift to the human',
    },
    {
      id: 'category-3',
      name: 'Cool Gadgets',
      slug: 'cool-gadgets',
      description: 'Gadgets reviewed for usefulness, not novelty',
    },
    {
      id: 'category-4',
      name: 'Experience Gifts',
      slug: 'experience-gifts',
      description: 'Experiences compared on memory-per-pound',
    },
    {
      id: 'category-5',
      name: 'Gifts for Kids',
      slug: 'gifts-for-kids',
      description: 'Kids gifts rated by play-per-pound',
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
