# Newaco Grupo SA — Conceito de Redesign

Redesign moderno e focado em conversão para [newacogrupo.com](https://newacogrupo.com/), feito como demo de prospecção.
Usa a identidade real do cliente (logo, fotos dos sectores, banner, marcas Oceano / SanoDia / FelizDia) tirada do site atual.

## Problemas do site atual corrigidos

| Site atual | Redesign |
|---|---|
| Hero preto: a imagem do banner aponta para `newacogrupo/...` (falta o `.com`) | Hero em tela cheia com a foto real do pescado |
| Só em inglês, num mercado lusófono | PT por padrão + botão EN (detecta o idioma do navegador e lembra a escolha) |
| Contadores todos a "0" | Números verdadeiros: 5 sectores, 8 linhas de produto, 3 marcas |
| "Frozen scomber" e "Salmon" com links mortos (`#`) | Grade de produtos clicável que preenche o pedido de cotação |
| Blog "Events" com posts de spam (casino, etc.) e parado desde ago/2025 | Removido da home |
| Frase solta sobre "arquitetura e design" | Removida |
| Cards "Rewards / Social / Global" sem texto | Pilares com texto curto |
| Dois endereços diferentes; telefone `00 2449 2824 3333` | Um endereço; telefone em formato internacional `+244 928 243 333` |
| Sem WhatsApp e sem formulário na home | Botão flutuante de WhatsApp + formulário de cotação B2B |
| Marcas sem nome | Oceano, SanoDia e FelizDia com nome e alt |
| Sem meta description / dados estruturados | Meta, Open Graph e JSON-LD `Organization` |

Além disso: header fixo que fica sólido ao rolar, menu mobile, animações ao rolar (respeitam `prefers-reduced-motion`), imagens em WebP e lazy-load, HTML/CSS/JS estáticos sem build.

## Estrutura

```
index.html            Página única
assets/css/style.css  Estilos (variáveis CSS na raiz: cores, fontes)
assets/js/script.js   Header, menu mobile, reveal, PT/EN, seletor de produtos, formulário
assets/images/        Logo, banner, fotos dos sectores, marcas (do site real)
```

## Rodar localmente

```bash
cd newaco && python3 -m http.server 8080
```

## Confirmar com o cliente antes de publicar

- **Telefone/WhatsApp:** `+244 928 243 333` foi deduzido de `00 2449 2824 3333`. Confirmar se é esse número e se tem WhatsApp.
- **Endereço:** usado o visível no site (Torre Imporáfrica B). O link do mapa no site atual aponta para outro endereço (Rua Cirilo da Conceição e Silva).
- **Textos dos pilares e descrições dos sectores** foram escritos para o conceito. Validar com o cliente.
- **Formulário:** sem backend. Abre o email do visitante com o pedido pronto para `info@newacogrupo.com`. Pode ser ligado a um CRM/endpoint depois.
- O LinkedIn oficial está como `newaco-gropo` (com erro de digitação no próprio slug); mantido porque é o URL real.
