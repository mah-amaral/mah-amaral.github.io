# mah-amaral.github.io

Site de portfólio de Matheus Amaral, analista de dados em transição para ciência de dados.

**Site publicado:** <https://mah-amaral.github.io>

## Conceito visual: caderno de bancada

O site imita um caderno de laboratório misturado a um relatório técnico. Cada projeto é uma figura numerada (Fig. 02, Fig. 03…), e os estudos de caso seguem a ordem de um relatório: contexto, problema, abordagem, solução, resultados e aprendizados.

- **Paleta:** papel `#f5f2ea`, tinta grafite `#1d2330` e um único destaque, o vermelho-óxido `#a83a1a`, como uma caneta de correção. No modo escuro, o papel vira grafite `#15181d` e o destaque fica `#ec8a63`.
- **Tipografia:** Newsreader (títulos), IBM Plex Sans (texto) e IBM Plex Mono (rótulos, datas e tecnologias), pelo Google Fonts.
- **Imagens:** prints reais dos projetos, sempre das versões com dados sintéticos, em WebP com duas larguras (800 e 1600 px).
- **Interações:** sublinhado que engrossa no hover, moldura das figuras em vermelho ao passar o mouse e seta que anda nos botões. Tudo é desligado quando o sistema pede menos movimento.
- **Modo claro e escuro:** segue o sistema, e o botão no topo fixa a escolha neste navegador.

## Estrutura

```
index.html                    página inicial: início, sobre, projetos, competências, trajetória e contato
projetos/<projeto>/index.html estudo de caso de cada projeto principal
assets/css/site.css           todo o estilo, com as cores em variáveis no :root
assets/js/site.js             botão de tema (única parte em JavaScript)
assets/img/                   prints em WebP (nome-800.webp e nome-1600.webp)
assets/og.png                 imagem de compartilhamento (1200 × 630)
curriculo/                    currículo em PDF, sem telefone
404.html, robots.txt, sitemap.xml
.github/workflows/pages.yml   deploy no GitHub Pages
```

## Como ver localmente

Na pasta do projeto:

```bash
python -m http.server 8080
```

Depois, abra <http://localhost:8080>. Os caminhos começam com `/`, então abrir o `index.html` direto no navegador não carrega o estilo.

## Publicação

Todo push na branch `main` dispara o workflow `.github/workflows/pages.yml`. Ele copia só os arquivos do site para `_site/`, confere se todos os links internos (`href` e `src` começando com `/`) apontam para arquivos que existem e publica no GitHub Pages. Se um link estiver quebrado, nada é publicado.

## Como adicionar um projeto

1. **Imagens:** tire os prints em 1440 × 900 (com zoom 2×, para ficarem nítidos) e gere as duas larguras em WebP:

   ```python
   from PIL import Image
   im = Image.open("print.png").convert("RGB")
   for w in (800, 1600):
       im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(f"assets/img/meu-projeto-{w}.webp", quality=78, method=6)
   ```

2. **Card na página inicial:** em `index.html`, copie um `<article class="card">` da seção `#projetos`, troque a imagem, o número da figura, o título, o problema, as tecnologias e os links. Para um projeto menor, sem estudo de caso, acrescente uma linha `<li>` no "Registro de tratamento de dados".
3. **Estudo de caso:** copie a pasta `projetos/level-code/`, renomeie e reescreva as seis seções. Atualize o link "Próximo" no fim do estudo de caso anterior.
4. **Sitemap:** acrescente o endereço novo em `sitemap.xml`.
5. Faça o push. O workflow confere os links e publica.
