## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)


# Instruções do Projeto

- A especificação completa e o contrato de implementação do MVP estão em `SPEC.md`. Siga rigorosamente a árvore de pastas, tokens, esquemas e regras descritas lá.
- Mantenha `output: 'static'` no `astro.config.mjs` e carregue a integração `keystatic()` apenas em modo `dev` (`process.argv.includes('dev')`), garantindo zero rotas sob demanda e zero JavaScript de React no build de produção.
- Toda consulta à coleção `posts` deve passar exclusivamente pelos helpers de `src/lib/posts.ts` (`getPublishedPosts`, `isPublished`), respeitando `draft: false` e `date <= hoje` no fuso `America/Sao_Paulo`.
- Antes de concluir qualquer tarefa, rode `npm run check` e `npm run build` e corrija qualquer erro de tipagem ou build.