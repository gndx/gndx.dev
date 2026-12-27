import type { Locale } from './config';

export const ui = {
  es: {
    nav: { home: 'Inicio', about: 'Acerca', services: 'Servicios', stack: 'Stack', courses: 'Cursos', mentoring: 'Mentoría' },
    labels: {
      blog: 'Blog',
      tags: 'Tags',
      categories: 'Categorías',
      viewAll: 'Ver todos',
      scheduleSession: 'Agendar una sesión',
      tagPrefix: 'Tag',
      categoryPrefix: 'Categoría',
      postsWithTag: 'Ver posts con el tag',
      postsWithCategory: 'Artículos de la categoría'
    }
  },
  en: {
    nav: { home: 'Home', about: 'About', services: 'Services', stack: 'Stack', courses: 'Courses', mentoring: 'Mentoring' },
    labels: {
      blog: 'Blog',
      tags: 'Tags',
      categories: 'Categories',
      viewAll: 'View all',
      scheduleSession: 'Book a session',
      tagPrefix: 'Tag',
      categoryPrefix: 'Category',
      postsWithTag: 'View posts with tag',
      postsWithCategory: 'Articles in this category'
    }
  },
  pt: {
    nav: { home: 'Início', about: 'Sobre', services: 'Serviços', stack: 'Stack', courses: 'Cursos', mentoring: 'Mentoria' },
    labels: {
      blog: 'Blog',
      tags: 'Tags',
      categories: 'Categorias',
      viewAll: 'Ver todos',
      scheduleSession: 'Agendar sessão',
      tagPrefix: 'Tag',
      categoryPrefix: 'Categoria',
      postsWithTag: 'Ver posts com a tag',
      postsWithCategory: 'Artigos da categoria'
    }
  }
} as const;

export const getUi = (locale: Locale) => ui[locale];
