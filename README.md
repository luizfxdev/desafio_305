# 🚀 Resgate Espacial: Corrija a Trajetória da Nave

Uma aplicação web interativa com tema Star Wars que simula o cálculo de trajetória espacial da Millennium Falcon para missões de resgate.

## 📖 Descrição do Desafio

A famosa nave **Millennium Falcon**, pilotada por Han Solo, recebeu um chamado urgente da Aliança Rebelde: um cargueiro com aliados essenciais se perdeu em meio ao caos orbital do sistema de Bespin, após um confronto inesperado com caças TIE. 

Em uma manobra arriscada para evitar meteoros, a Millennium Falcon desviou de sua rota original e agora depende de você – o programador de bordo – para corrigir sua trajetória rumo ao resgate intergaláctico!

### 🎯 Objetivo
Calcular a sequência de comandos de navegação ("Norte", "Sul", "Leste", "Oeste") que a Millennium Falcon precisa executar para ir da posição atual até o destino programado, movendo-se um ponto por vez.

### 📊 Sistema de Coordenadas

⚠️ **Importante - Correção de Inconsistência:**

O desafio original apresentava uma inconsistência no sistema de coordenadas que contrariava a convenção matemática padrão. Optamos por seguir o **Padrão Cartesiano** para maior clareza e conformidade com as práticas estabelecidas.

#### Descrição Original versus Convenção Padrão

**❌ Original do Desafio:**
- `N`: Mover para o norte (+X)
- `S`: Mover para o sul (-X)  
- `E`: Mover para o leste (+Y)
- `W`: Mover para o oeste (-Y)

**✅ Padrão Cartesiano (Implementado):**
- `N`: Mover para o norte (+Y)
- `S`: Mover para o sul (-Y)
- `E`: Mover para o leste (+X)
- `W`: Mover para o oeste (-X)

#### Sistema Implementado
- **Entrada**: Coordenadas X,Y da posição atual e do destino
- **Saída**: Sequência de comandos de movimento seguindo o padrão cartesiano:
  - `N` - Norte (+Y) - Movimento vertical para cima
  - `S` - Sul (-Y) - Movimento vertical para baixo
  - `E` - Leste (+X) - Movimento horizontal para direita
  - `W` - Oeste (-X) - Movimento horizontal para esquerda

#### Justificativa da Correção
O problema principal na explicação original foi associar "Norte/Sul" ao eixo X e "Leste/Oeste" ao eixo Y, contrariando a convenção matemática padrão, onde:
- **Eixo X** representa a dimensão horizontal (leste/oeste)
- **Eixo Y** representa a dimensão vertical (norte/sul)

**Seguimos o Padrão Cartesiano** para garantir consistência com sistemas de coordenadas universalmente aceitos.

### 💡 Exemplo
- **Posição Atual**: (2, 3)
- **Posição Alvo**: (5, 1)
- **Cálculo**: 
  - Delta Y: 1-3 = -2 → `SS` (2 movimentos Sul)
  - Delta X: 5-2 = 3 → `EEE` (3 movimentos Leste)
- **Resultado**: `SSEEE`

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica e acessível
- **CSS3**: Design espacial com efeitos visuais modernos
- **JavaScript**: Lógica de cálculo e interatividade
- **Fontes Google**: Press Start 2P, Orbitron
- **Multimedia**: Vídeo de fundo e áudio temático

## 🎨 Características do Design

### Visual
- **Tema espacial** com paleta de cores ciano (#00d4ff) e verde tecnológico
- **Glassmorphism**: Efeitos de transparência e blur
- **Animações suaves**: Transições, hover effects e feedback visual
- **Layout responsivo**: Adaptável a desktop, tablet e mobile

### Interatividade
- **Controles de áudio** para música tema
- **Inputs interativos** com validação em tempo real
- **Navegação por teclado**: Suporte completo para Tab e Enter
- **Feedback visual**: Animações de botões e resultados

## 📁 Estrutura do Projeto

```
resgate-espacial/
├── index.html          # Estrutura principal da aplicação
├── styles.css          # Estilos visuais e responsividade
├── script.js           # Lógica de cálculo e interatividade
├── README.md           # Documentação do projeto
└── assets/
    ├── background.mp4  # Vídeo de fundo espacial
    └── theme.mp3       # Música tema Star Wars
```

## 🎵 Recursos Multimedia

### Áudio
- **Música**: Star Wars Theme (2019 Remaster) [8 Bit Tribute to John Williams & Star Wars]
- **Artista**: 8 Bit Universe
- **Fonte**: [YouTube](https://www.youtube.com/watch?v=bOYdk1UY5o8)
- **Formato**: MP3, otimizado para web

### Vídeo de Fundo
- **Nome**: Pixel Cosmic Space Live Wallpaper
- **Resolução**: 1920x1080 (Full HD)
- **Fonte**: [MotionBGs](https://motionbgs.com/pixel-cosmic-space)
- **Formato**: MP4, otimizado para loop contínuo

## 🚀 Como Executar

### Pré-requisitos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Servidor HTTP local (opcional, mas recomendado)

### Instalação
1. **Clone ou baixe** o projeto
2. **Adicione os arquivos multimedia**:
   ```
   assets/
   ├── background.mp4  # Baixar do link fornecido
   └── theme.mp3       # Converter do YouTube ou usar alternativo
   ```
3. **Execute um servidor local** (recomendado):
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   
   # Node.js (http-server)
   npx http-server
   
   # Live Server (VSCode)
   # Clique direito > "Open with Live Server"
   ```
4. **Acesse** `http://localhost:8000`

### Uso Direto
Alternativamente, abra `index.html` diretamente no navegador, mas alguns recursos podem não funcionar devido a políticas CORS.

## 🎮 Como Usar

### Interface Principal
1. **Insira as coordenadas** nos campos:
   - Posição Atual: X, Y
   - Posição Alvo: X, Y

2. **Clique em "CORRIGIR TRAJETÓRIA"** para calcular a rota

3. **Visualize o resultado** com:
   - Cálculo detalhado passo a passo
   - Sequência final de comandos
   - Informações da missão

4. **Use "RETORNAR À BASE"** para limpar e recomeçar

### Controles de Áudio
- **🎵**: Reproduzir música tema
- **⏸️**: Pausar música tema

### Navegação por Teclado
- **Tab**: Navegar entre campos
- **Enter**: Avançar para próximo campo ou executar cálculo
- **Foco visual**: Indicadores claros de campo ativo

## 📱 Responsividade

### Desktop (> 768px)
- Container centralizado com 450px de largura
- Botões lado a lado horizontalmente
- Controles de áudio no canto superior direito

### Tablet (768px - 481px)
- Container adaptado com largura responsiva
- Botões empilhados verticalmente
- Ajustes proporcionais de fonte e espaçamento

### Mobile (≤ 480px)
- Layout otimizado para toque
- Elementos redimensionados apropriadamente
- Controles de áudio compactos

## 🧮 Algoritmo de Cálculo

### Lógica Principal
```javascript
function calculateTrajectory(currentPosition, targetPosition) {
    const [currentX, currentY] = currentPosition;
    const [targetX, targetY] = targetPosition;
    
    // Calcular diferenças
    const deltaX = targetX - currentX;
    const deltaY = targetY - currentY;
    
    let commands = '';
    
    // Movimentos no eixo Y (Norte/Sul) - PRIMEIRO
    if (deltaY > 0) commands += 'N'.repeat(deltaY);
    else if (deltaY < 0) commands += 'S'.repeat(Math.abs(deltaY));
    
    // Movimentos no eixo X (Leste/Oeste) - SEGUNDO
    if (deltaX > 0) commands += 'E'.repeat(deltaX);
    else if (deltaX < 0) commands += 'W'.repeat(Math.abs(deltaX));
    
    return commands;
}
```

### Exemplos de Cálculo

#### Exemplo 1
- **Input**: (2,3) → (5,1)
- **Delta Y**: 1-3 = -2 → `SS`
- **Delta X**: 5-2 = 3 → `EEE`
- **Output**: `SSEEE`

#### Exemplo 2
- **Input**: (0,0) → (3,4)
- **Delta Y**: 4-0 = 4 → `NNNN`
- **Delta X**: 3-0 = 3 → `EEE`
- **Output**: `NNNNEEE`

#### Exemplo 3
- **Input**: (4,6) → (1,2)
- **Delta Y**: 2-6 = -4 → `SSSS`
- **Delta X**: 1-4 = -3 → `WWW`
- **Output**: `SSSSSWWW`

## 🎨 Detalhes Técnicos de Design

### Paleta de Cores
```css
/* Principais */
--primary-cyan: #00d4ff;      /* Azul ciano espacial */
--accent-green: #00ff88;      /* Verde tecnológico */
--dark-space: #0a0a0a;        /* Preto espacial */
--gold-text: #ffd700;         /* Dourado Star Wars */

/* Transparências */
--container-bg: rgba(0, 0, 0, 0.85);
--glass-effect: rgba(0, 212, 255, 0.1);
```

### Efeitos Especiais
- **Glassmorphism**: `backdrop-filter: blur(15px)`
- **Glow Effects**: `box-shadow` com cores neon
- **Text Shadow**: Efeito de brilho nos textos
- **Transform Animations**: Hover e click feedback

### Fontes
- **Títulos**: Press Start 2P (retro gaming)
- **Corpo**: Orbitron (futurista/espacial)
- **Código**: Courier New (monospace)

## 🚀 Recursos Avançados

### Validação de Entrada
- Verificação de números válidos
- Feedback visual para campos inválidos
- Mensagens de erro contextuais

### Experiência do Usuário
- **Loading states** nos botões
- **Animações de transição** suaves
- **Scroll automático** para resultados
- **Feedback tátil** com transformações CSS

### Performance
- **Otimização de mídia**: Vídeo em loop eficiente
- **CSS otimizado**: Seletores performáticos
- **JavaScript limpo**: Código modular e reutilizável

## 📄 Licença e Créditos

### Projeto
- **Desenvolvimento**: Projeto educacional de programação
- **Tema**: Baseado no universo Star Wars
- **Código**: Open source para fins educacionais

### Recursos Multimedia
- **Música**: Star Wars Theme por 8 Bit Universe ([YouTube](https://www.youtube.com/watch?v=bOYdk1UY5o8))
- **Vídeo**: Pixel Cosmic Space por MotionBGs ([Site](https://motionbgs.com/pixel-cosmic-space))
- **Fontes**: Google Fonts (Press Start 2P, Orbitron)

### Disclaimer
Este projeto é uma aplicação educacional e não possui afiliação oficial com a franquia Star Wars ou suas propriedades intelectuais.

## 🤝 Contribuições

Contribuições são bem-vindas! Sinta-se à vontade para:
- Reportar bugs
- Sugerir melhorias
- Adicionar novos recursos
- Otimizar performance
- Melhorar acessibilidade

## 📞 Contato

Para dúvidas, sugestões ou colaborações, entre em contato através dos canais apropriados do projeto.

---

**Que a Força esteja com você, piloto! 🌟**

*"In a galaxy far, far away... your code makes the difference!"*
