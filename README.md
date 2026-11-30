# Estilo Livre — Barbearia

Projeto fictício de uma página institucional para uma barbearia, desenvolvido com **HTML5, CSS3 e Bootstrap 5.3**. O visual utiliza preto, laranja e branco, com foco em uma experiência moderna e responsiva.

## Estrutura do projeto

```text
estilo-livre/
├── index.html
├── README.md
└── css/
    └── style.css
```

## Seções incluídas

- **Home:** banner de destaque, apresentação da marca e botões de chamada para ação.
- **Sobre Nós:** texto institucional, proposta da barbearia e números ilustrativos.
- **Serviços:** cards responsivos para corte, barba, combo e acabamento.
- **Depoimentos:** carrossel Bootstrap com três depoimentos fictícios.
- **Contato:** formulário com nome, e-mail e mensagem, além de endereço, telefone e horário fictícios.

## Tecnologias e recursos

- HTML5 semântico.
- Bootstrap 5.3.3 via CDN: Navbar responsiva, grid, cards estilizados com CSS, utilitários e Carousel.
- Bootstrap Icons via CDN.
- CSS próprio em `css/style.css`, com variáveis de cores, tipografia, estados de interação e media queries.
- Google Fonts: Barlow Condensed e Inter.
- Imagens ilustrativas carregadas do Unsplash.

## Como executar

1. Baixe ou clone este projeto.
2. Abra a pasta `estilo-livre`.
3. Abra o arquivo `index.html` no navegador.

Para uma experiência melhor durante o desenvolvimento, use a extensão **Live Server** no Visual Studio Code e clique em “Go Live”.

> É necessário estar conectado à internet para carregar Bootstrap, Bootstrap Icons, Google Fonts e as imagens externas.

## Responsividade e testes

O layout usa o sistema de grid do Bootstrap (`container`, `row`, `col-*`) e classes utilitárias (`d-flex`, `gap-*`, `align-items-center`, `text-center`, entre outras). O CSS possui ajustes específicos para telas menores que 992px e 576px.

Para testar no Chrome:
1. Abra o site.
2. Pressione `F12` ou `Ctrl + Shift + I`.
3. Ative a barra de dispositivos com `Ctrl + Shift + M`.
4. Teste larguras de celular (por exemplo, 375px), tablet (768px) e desktop (1366px).
5. Confira o menu recolhido, a disposição dos cards, o carrossel e o formulário.

## Personalização

- Edite os textos, preços e dados de contato em `index.html`.
- Altere as cores principais no início de `css/style.css`, nas variáveis `--black`, `--orange` e `--white`.
- Troque as URLs do Unsplash pelas imagens desejadas.

## Observações

- Nome, endereço, telefone, preços e depoimentos são fictícios.
- O formulário está pronto visualmente, mas não envia mensagens. Para receber contatos, conecte-o a um backend ou serviço de formulários e configure o atributo `action`.
- Os links de redes sociais são exemplos e precisam ser substituídos pelos perfis reais, caso o projeto seja adaptado.

## Licença

Projeto educacional de demonstração. Você pode adaptar os arquivos para fins de estudo.


## Lógica com JavaScript

O arquivo `js/script.js` adiciona interatividade à página:

- **Navbar dinâmica:** altera o fundo e o espaçamento do menu quando a página é rolada.
- **Menu mobile:** fecha o menu recolhido depois que o visitante seleciona uma seção.
- **Navegação ativa:** destaca no menu a seção que está aparecendo na tela, usando `IntersectionObserver`.
- **Validação do contato:** verifica nome, formato do e-mail e mensagem antes de aceitar o formulário; destaca campos inválidos e mostra uma confirmação.
- **Ano automático:** atualiza o ano exibido no rodapé.

### Sobre o formulário

A confirmação é apenas demonstrativa. O JavaScript valida os campos no navegador, mas não envia os dados por e-mail nem salva as mensagens. Para isso, é necessário conectar um backend ou serviço de formulários.
