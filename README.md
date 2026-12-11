# Amigo Secreto Natalino 🎄

Aplicação web simples para cadastrar participantes e sortear pares de amigo secreto. A interface e a lógica são executadas no navegador: não há backend nem armazenamento persistente.

## Arquitetura da aplicação

O projeto é composto por três arquivos principais:

- `index.html`: estrutura da página, formulário, lista de participantes, controles do sorteio e referências aos estilos e scripts.
- `css/css.css`: estilos próprios para o tema natalino e para os elementos da interface.
- `js/script.js`: estado dos participantes e regras para cadastro, remoção, limpeza, validação e sorteio.

O fluxo começa no HTML, que carrega o Bootstrap 5.3.2 pela CDN, os estilos locais e, ao final do documento, o JavaScript da aplicação. O script seleciona elementos pelo `id` e atualiza a lista, o contador, os alertas e os resultados diretamente no DOM.

Os nomes ficam em um array em memória. Ao adicionar, a aplicação remove espaços nas extremidades, exige pelo menos dois caracteres e impede duplicatas comparando nomes sem diferenciar maiúsculas, minúsculas ou acentos. Para sortear, embaralha duas cópias da lista e associa os nomes por posição, repetindo a tentativa caso alguém seja associado a si mesmo. Se as tentativas se esgotarem, usa uma permutação circular para evitar esse caso.

## Interface e experiência do usuário

- **Layout:** cabeçalho, área principal em duas colunas (participantes e sorteio) e rodapé. A lista tem rolagem própria quando ultrapassa sua altura máxima.
- **Responsividade:** a grade do Bootstrap empilha as áreas em telas menores e as apresenta lado a lado a partir do breakpoint `lg`.
- **Design:** tema natalino com tons de verde e vermelho, detalhes dourados, cartões e ícones em emoji.
- **Acessibilidade:** há hierarquia de títulos, formulário HTML, controles com texto e validações nativas no campo (`required` e `minlength`). O código analisado não define rótulo explícito para o campo, regiões de anúncio acessíveis para alertas/resultados ou outros recursos específicos de acessibilidade.

## Requisitos

- Git, para clonar o repositório.
- Navegador moderno com JavaScript habilitado.
- Acesso à internet para carregar o Bootstrap 5.3.2 da CDN jsDelivr.

Não é necessário instalar Node.js, dependências locais ou configurar um servidor backend.

## Instalação e execução

Clone o repositório e entre na pasta:

```bash
git clone https://github.com/Gushiros/Sorteio-Amigo-Secreto.git
cd Sorteio-Amigo-Secreto
```

Abra `index.html` diretamente em um navegador. Como alternativa, sirva a pasta com qualquer servidor HTTP estático; o projeto não define um servidor próprio.

Ou então é possível usar a aplicação pelo link: https://gushiros.github.io/Sorteio-Amigo-Secreto/

## Como utilizar

1. Digite o nome de uma pessoa no campo **Nome do participante** e selecione **+ Adicionar**.
2. Repita para cadastrar os demais participantes. Nomes com menos de dois caracteres ou já cadastrados (desconsiderando caixa e acentos) não são aceitos.
3. Use o botão **✕** ao lado de um nome para removê-lo. Para limpar a lista inteira, selecione **Limpar** e confirme.
4. Com pelo menos duas pessoas, selecione **Sortear Amigo Secreto!** para gerar os pares.

O sorteio apresenta todos os pares na tela. Os dados não são salvos: recarregar ou fechar a página apaga a lista. Para sortear novamente sem recadastrar, use o botão de sorteio outra vez.

## Scripts disponíveis

Não há `package.json`, scripts npm ou comandos de automação configurados. O arquivo `js/script.js` é carregado pelo navegador e implementa as interações da aplicação; não precisa ser executado manualmente.

## Dependências principais

- [Bootstrap 5.3.2](https://getbootstrap.com/), carregado via jsDelivr: grade responsiva, utilitários visuais e componentes/estilos da interface.
- JavaScript nativo do navegador: manipulação do DOM, validações e lógica do sorteio.

Não foi identificado outro gerenciador ou biblioteca no código analisado.

## Possíveis melhorias

- **Código:** separar responsabilidades em módulos e adicionar testes automatizados para cadastro, remoção e geração de pares.
- **Performance:** a aplicação é pequena e não apresenta uma necessidade de otimização evidente; evitar dependências ou processamento adicionais sem uma demanda concreta.
- **UX/UI:** permitir revelar os resultados individualmente ou compartilhá-los em privado, em vez de mostrar todos os pares na mesma tela; adicionar persistência se desejado.
- **Acessibilidade:** associar um `<label>` ao campo, adicionar foco visível, nomes acessíveis aos botões de remoção e regiões `aria-live` para alertas e resultados; verificar contraste dos estados dos botões.
- **Segurança:** nomes são interpolados em `innerHTML`. Criar elementos DOM e definir texto com `textContent` evita que entradas sejam interpretadas como marcação HTML.
- **Escalabilidade:** se o uso passar a exigir múltiplas pessoas, sessões ou armazenamento, introduzir backend, persistência e uma estratégia de distribuição apropriada.


## Autor

**Gushiros**. O repositório está publicado em [Gushiros/Sorteio-Amigo-Secreto](https://github.com/Gushiros/Sorteio-Amigo-Secreto).

## Agradecimentos

A interface utiliza [Bootstrap](https://getbootstrap.com/) e carrega seus arquivos pela CDN [jsDelivr](https://www.jsdelivr.com/)
## Observações técnicas

- A aplicação é puramente frontend: HTML, CSS e JavaScript executados no navegador, sem API ou servidor próprio.
- O sorteio usa `Math.random()`, apropriado para uma interação casual, mas não projetado para aleatoriedade criptograficamente segura.
- Embora a página evite que alguém tire a si mesmo, ela exibe todos os pares simultaneamente. Isso pode não ser adequado quando os resultados precisam permanecer secretos entre os participantes, necessitando que haja álguem que fique de fora da brincadeira e repasse a relações do sorteio para cada membro
- A dependência de Bootstrap vem de uma CDN; sem conexão, os estilos e o bundle do Bootstrap não serão carregados.
