import { defineConfig } from "blume";
import { pagefind } from "blume/search";

const isProd = process.env.GITHUB_ACTIONS === "true";

export default defineConfig({
  title: "Transformer. Jp.",
  description: "Documentation powered by Blume.",

  // 1. Pagefindに日本語サイトとして認識させる（CJK単語分割の有効化）
  i18n: {
    defaultLocale: "ja",
    locales: [{ code: "ja", label: "日本語" }],
  },

  // 2. HTMLのH2見出し構造をセクション単位でインデックス化するPagefindを有効化
  search: pagefind(),

  deployment: {
    base: isProd ? "/transformer" : "",
    site: isProd 
      ? "https://at5224.github.io" 
      : "http://localhost:4321",
  },
});
