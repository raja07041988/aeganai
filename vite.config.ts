import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  server: {
    host: '0.0.0.0',
    port: 3000,
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        products: resolve(__dirname, 'products.html'),
        news: resolve(__dirname, 'news.html'),
        service: resolve(__dirname, 'service.html'),
        portfolio: resolve(__dirname, 'portfolio.html'),
        contact: resolve(__dirname, 'contact.html'),
        gallery: resolve(__dirname, 'gallery.html'),
        history: resolve(__dirname, 'history.html'),
        investors: resolve(__dirname, 'investors.html'),
        project: resolve(__dirname, 'project.html'),
        subsidy: resolve(__dirname, 'subsidy.html'),
        team: resolve(__dirname, 'team.html'),
        testimonial: resolve(__dirname, 'testimonial.html'),
        blog: resolve(__dirname, 'blog.html'),
        legacyBlog: resolve(__dirname, 'legacy-blog.html'),
        machinesBlog: resolve(__dirname, 'machines-blog.html'),
        oilBlog: resolve(__dirname, 'oil-blog.html'),
        woodenRotary: resolve(__dirname, 'Wooden-Rotary-Oil-Extraction-Machine.html'),
        steelRotary: resolve(__dirname, 'Steel-Rotary-Oil-Extraction-Machine.html'),
        lowHeightSteelRotary: resolve(__dirname, 'Low-Height-Steel-Rotary-Oil-Extraction-Machine.html'),
        stoneAndWood: resolve(__dirname, 'Stone-and-Wood-Oil-Extraction-Machine.html'),
        woodenOil: resolve(__dirname, 'Wooden-Oil-Extraction-Machine.html'),
        vegas: resolve(__dirname, 'Vegas.html'),
        notFound: resolve(__dirname, '404.html'),
      },
    },
  },
});

