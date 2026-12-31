# Escola de Piscineiros

Página de vendas estática, responsiva e otimizada para buscadores, sem dependências de execução.

## Pré-visualização local

Execute `node build.mjs` na raiz e sirva a pasta `dist` por um servidor HTTP (por exemplo, `python3 -m http.server 8000 --directory dist`).

## Publicação na Vercel

Importe este repositório. As configurações de compilação e saída estão em `vercel.json`. O script gera HTML estático, robots.txt e sitemap.xml. Configure a variável de ambiente `SITE_URL` com o domínio definitivo, incluindo https://, se ele for diferente do domínio de produção fornecido pela Vercel. Use um único domínio canônico.

## Revisão comercial

Os links de compra mantêm o identificador informado. Os preços, garantia, formato de aulas e vídeos foram reutilizados do repositório anterior da Escola de Piscineiros; confirme as condições atuais do produtor/checkout antes de publicar. Não foram inventados nomes ou avaliações de alunos. O site é de divulgação comercial; os vídeos são incorporados sob demanda do YouTube. Revise as páginas institucionais e de privacidade antes da publicação definitiva.
