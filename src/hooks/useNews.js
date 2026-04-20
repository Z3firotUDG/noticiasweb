// hooks/useNews.js
import {
  featuredArticle,
  politicsNews,
  economyNews,
  sportsNews,
} from "../Data/mockNews";

export default function useNews() {
  return {
    featured: featuredArticle,
    politics: politicsNews,
    economy: economyNews,
    sports: sportsNews,
  };
}
