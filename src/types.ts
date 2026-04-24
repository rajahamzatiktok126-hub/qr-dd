/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  imageUrl: string;
  content: string;
  author: string;
}

export type Category = 'General' | 'Politics' | 'Sports' | 'Technology' | 'Entertainment';
