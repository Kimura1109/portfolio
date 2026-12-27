import { createClient } from "microcms-js-sdk";

export const client = createClient({
  serviceDomain: process.env.MICROCMS_SERVICE_DOMAIN,
  apiKey: process.env.MICROCMS_API_KEY,
});

// 非公開にするブログ記事のID（一覧・個別ページ・サイトマップから除外）
export const HIDDEN_BLOG_IDS = ["7-zw8nn7c", "k5g-0h9xq8i6"];
