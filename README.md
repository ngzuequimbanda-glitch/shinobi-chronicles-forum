# Shinobi Chronicles · Fórum

Arquivos estáticos e preparação da nova skin permanente do RPG.

- `docs/`: arquivos destinados ao GitHub Pages.
- `docs/assets/`: integração com o fórum e correções do transporte de fichas.
- `src/ficha/`: cópia do código público atual do criador, para manutenção e futura migração.
- `tools/`: ferramentas locais de exportação e preparação.

## Situação da migração

O GitHub Pages hospeda HTML, CSS e JavaScript. A gravação dos registros completos continua no serviço existente, pois ele aceita a origem do fórum e ainda não permite a origem do GitHub. O criador em produção permanece no endereço atual até essa integração estar pronta.

A nova integração prepara fichas e pedidos com referência curta `R2`. Os dados completos são guardados e conferidos por leitura antes de preparar a postagem. Uma referência não equivale a aprovação: as decisões e a edição oficial continuam sob as permissões da equipe no fórum.

A integração já está instalada no módulo de fichas do fórum. A preparação acontece antes da validação de tamanho do editor, inclusive ao clicar em Pré-visualizar. O preparador anterior foi retirado do módulo para evitar a repetição de camadas.

Conferência no editor real, usando somente pré-visualização e dados sintéticos:

- Ficha de 518.994 caracteres: postagem preparada com 216 caracteres; história de 68.400 caracteres e 180 técnicas recuperadas integralmente.
- Pedido com aproximadamente 949 KB de dados JSON: resumo de 976 caracteres, com comprovante e painel de comparação.
- Nenhum tópico de teste foi publicado e nenhuma ficha oficial foi alterada por esses testes.

Os testes locais verificam leitura, preservação dos dados, falhas de armazenamento, edição de rascunhos, deduplicação de consultas e pausa após resposta 429. A redução das consultas não elimina eventuais indisponibilidades do provedor.

As fichas V1 e V2 existentes permanecem legíveis. Nenhum tópico é removido por estas ferramentas. Rascunhos salvos no navegador devem ser exportados com Backup antes de trocar de endereço.

## Skin

A página inicial do Pages apresenta uma proposta visual de skin neutra, escura e responsiva. É uma prévia: os números e a atividade da demonstração não são dados ao vivo do RPG. A instalação global deve acontecer depois da revisão visual e dos testes nos tópicos e no editor.

O banner e as artes finais de Konoha, Kiri e Suna foram enviados pelo proprietário. São exibidos inteiros, preservando os títulos das imagens. Os cartões ficam empilhados no celular. Não usar novas imagens geradas automaticamente; as especificações estão em `docs/skin/IMAGENS.md`.

Prévia: https://ngzuequimbanda-glitch.github.io/shinobi-chronicles-forum/
