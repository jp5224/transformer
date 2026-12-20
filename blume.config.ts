import { defineConfig } from "blume";
import { pagefind } from "blume/search";

// GitHub Actions上（デプロイ時）かどうかの判定
const isProd = process.env.GITHUB_ACTIONS === "true";

export default defineConfig({
  title: "Transformer. Jp.",
  description: "Documentation powered by Blume.",

  // 1. 日本語検索に対応させるための言語設定
  i18n: {
    defaultLocale: "ja",
    locales: [{ code: "ja", label: "日本語" }],
  },

  // 2. HTMLのH2見出し構造を直接インデックス化するPagefindを有効化
  search: pagefind(),

  deployment: {
    base: isProd ? "/transformer" : "",
    site: isProd 
      ? "https://at5224.github.io" 
      : "http://localhost:4321",
  },
});
