import data from "./books.json";

export interface Chapter {
  title: string;
  summary: string;
  takeaway: string;
}

export interface Book {
  id: number;
  title: string;
  author: string;
  category: string;
  summary: string;
  chapters: Chapter[];
}

export const BOOKS = data as Book[];

export const CATEGORIES = [...new Set(BOOKS.map((b) => b.category))];
