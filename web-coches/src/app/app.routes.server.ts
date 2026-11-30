import { RenderMode, ServerRoute } from '@angular/ssr';
import noticiasData from '../../public/assets/data/noticias.json';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'noticias/:id',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      const { portada, noticias } = noticiasData;
      return [portada, ...noticias].map(noticia => ({ id: noticia.id }));
    }
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
