# 🎨 Mona Lisa Interativa

Projeto Alura - Recriação interativa da famosa pintura **Mona Lisa** de Leonardo da Vinci, com elementos visuais que respondem ao movimento do mouse.

## 🌟 Características

- ✨ **Olhos Interativos**: Os olhos acompanham o movimento do mouse em tempo real
- 🎨 **Cores Originais**: Paleta de cores baseada na obra original
- 📱 **Responsivo**: Funciona em diferentes tamanhos de tela
- 🖼️ **Canvas Graphics**: Desenhado inteiramente com HTML5 Canvas
- 🎭 **Detalhes Artísticos**: Rosto, cabelo, roupa, paisagem de fundo

## 📁 Estrutura do Projeto

```
alura1/
├── index.html      # Arquivo HTML principal
├── style.css       # Estilos da página
├── script.js       # Lógica e desenho com Canvas
└── README.md       # Este arquivo
```

## 🚀 Como Usar

1. Abra o arquivo `index.html` em seu navegador
2. Mova o mouse sobre a imagem da Mona Lisa
3. Observe os olhos acompanharem o movimento do seu cursor

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura da página e Canvas
- **CSS3**: Estilização e efeitos visuais
- **JavaScript**: Lógica interativa e cálculos matemáticos

## 🎯 Funcionalidades Técnicas

### Interatividade com Mouse
```javascript
- Rastreamento contínuo da posição do mouse
- Cálculo de ângulo para movimento da pupila
- Atualização em tempo real com requestAnimationFrame
```

### Elementos Desenhados
- Fundo com paisagem
- Rosto com sombreamento
- Cabelo com detalhes
- Olhos com pupilas móveis e reflexos
- Sobrancelhas expressivas
- Nariz e boca
- Roupa com textura
- Pescoço

## 📐 Paleta de Cores

| Elemento | Cor | Código |
|----------|-----|--------|
| Tom de pele | Bege | #D4A574 |
| Sombra pele | Marrom claro | #A0826D |
| Cabelo | Marrom escuro | #3E2723 |
| Lábios | Vermelho rosado | #C96B6B |
| Olho branco | Branco creme | #F5F5F0 |

## 💡 Como Funciona o Acompanhamento dos Olhos

1. O JavaScript rastreia a posição do mouse em tempo real
2. Para cada olho, calcula o ângulo entre a posição do olho e do mouse
3. A pupila se move ao longo desse ângulo, mantendo-se dentro do globo ocular
4. Um pequeno reflexo branco é adicionado para dar profundidade

### Código Principal
```javascript
const angle = Math.atan2(mouseY - eyeY, mouseX - eyeX);
const pupilDistance = eyeRadius - pupilRadius - 2;
const pupilX = eyeX + Math.cos(angle) * pupilDistance;
const pupilY = eyeY + Math.sin(angle) * pupilDistance;
```

## 🖌️ Customização

Você pode modificar as cores editando o objeto `colors` no arquivo `script.js`:

```javascript
const colors = {
    skinTone: '#D4A574',
    hairBrown: '#3E2723',
    lipColor: '#C96B6B',
    // ... mais cores
};
```

## 📝 Arquivos do Projeto

### index.html
- Estrutura HTML5
- Canvas com ID `monalisaCanvas`
- Referências aos arquivos CSS e JavaScript

### style.css
- Estilização responsiva
- Fundo com gradiente
- Efeito glassmorphism no container
- Cursor em forma de mira

### script.js
- Funções para desenhar cada elemento da Mona Lisa
- Rastreamento de mouse
- Animação contínua com `requestAnimationFrame`
- Cálculos de trigonometria para movimento dos olhos

## 👨‍💻 Autor

Projeto desenvolvido como atividade do curso Alura.

## 📝 Licença

Este projeto é um trabalho educacional e segue as normas de uso educacional.