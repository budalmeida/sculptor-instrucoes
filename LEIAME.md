# Sculptor · site de instruções

Site estático (HTML + CSS + JS, sem build) com os vídeos de uso do painel, organizados em módulos e seções.

- `conteudo.js`: a única coisa a editar. Cada seção tem `estado` ("pronto" ou "em-breve"), `fonte` (YouTube, Google Drive ou .mp4) e `avisos` (pontos do vídeo em que o sistema ainda vai mudar, com o tempo em segundos).
- `videos/`: os .mp4. Limite do GitHub: 100 MB por arquivo e 1 GB no site todo.
- Para ver no computador: `python -m http.server` nesta pasta e abrir http://localhost:8000. (O servidor do Python não deixa pular no vídeo; no GitHub Pages funciona.)
- `noindex`: o site pede aos buscadores que não o listem, mas quem tiver o link entra.
