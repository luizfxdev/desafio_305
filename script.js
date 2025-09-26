// Elementos DOM
const currentXInput = document.getElementById('current-x');
const currentYInput = document.getElementById('current-y');
const targetXInput = document.getElementById('target-x');
const targetYInput = document.getElementById('target-y');
const corrigirBtn = document.getElementById('corrigir-btn');
const retornarBtn = document.getElementById('retornar-btn');
const resultSection = document.getElementById('result-section');
const calculationDetails = document.getElementById('calculation-details');
const finalResult = document.getElementById('final-result');
const themeAudio = document.getElementById('theme-audio');
const playAudioBtn = document.getElementById('play-audio');
const pauseAudioBtn = document.getElementById('pause-audio');

// Controles de áudio
playAudioBtn.addEventListener('click', () => {
  themeAudio.play().catch(e => console.log('Erro ao reproduzir áudio:', e));
});

pauseAudioBtn.addEventListener('click', () => {
  themeAudio.pause();
});

// Função principal para calcular a trajetória
function calculateTrajectory(currentPosition, targetPosition) {
  const [currentX, currentY] = currentPosition;
  const [targetX, targetY] = targetPosition;

  // Cálculo das diferenças
  const deltaX = targetX - currentX;
  const deltaY = targetY - currentY;

  let commands = '';
  let steps = [];

  // Movimentos no eixo Y (Norte/Sul) - PRIMEIRO
  if (deltaY > 0) {
    const northSteps = deltaY;
    commands += 'N'.repeat(northSteps);
    steps.push(`Mover ${northSteps} posições para o Norte (+Y): ${currentY} → ${targetY}`);
  } else if (deltaY < 0) {
    const southSteps = Math.abs(deltaY);
    commands += 'S'.repeat(southSteps);
    steps.push(`Mover ${southSteps} posições para o Sul (-Y): ${currentY} → ${targetY}`);
  } else {
    steps.push(`Posição Y já correta: ${currentY} = ${targetY}`);
  }

  // Movimentos no eixo X (Leste/Oeste) - SEGUNDO
  if (deltaX > 0) {
    const eastSteps = deltaX;
    commands += 'E'.repeat(eastSteps);
    steps.push(`Mover ${eastSteps} posições para o Leste (+X): ${currentX} → ${targetX}`);
  } else if (deltaX < 0) {
    const westSteps = Math.abs(deltaX);
    commands += 'W'.repeat(westSteps);
    steps.push(`Mover ${westSteps} posições para o Oeste (-X): ${currentX} → ${targetX}`);
  } else {
    steps.push(`Posição X já correta: ${currentX} = ${targetX}`);
  }

  return {
    commands: commands,
    steps: steps,
    deltaX: deltaX,
    deltaY: deltaY,
    totalSteps: Math.abs(deltaX) + Math.abs(deltaY)
  };
}

// Função para validar entrada
function validateInput() {
  const currentX = parseInt(currentXInput.value);
  const currentY = parseInt(currentYInput.value);
  const targetX = parseInt(targetXInput.value);
  const targetY = parseInt(targetYInput.value);

  if (isNaN(currentX) || isNaN(currentY) || isNaN(targetX) || isNaN(targetY)) {
    alert('⚠️ Por favor, preencha todas as coordenadas com números válidos!');
    return null;
  }

  return {
    current: [currentX, currentY],
    target: [targetX, targetY]
  };
}

// Função para exibir resultado detalhado
function displayResult(result, currentPos, targetPos) {
  const [currentX, currentY] = currentPos;
  const [targetX, targetY] = targetPos;

  // Detalhes do cálculo
  let calculationHTML = '';
  calculationHTML += `<div class="calculation-step"><strong>🎯 Missão:</strong> Navegar de (${currentX}, ${currentY}) para (${targetX}, ${targetY})</div>`;
  calculationHTML += `<div class="calculation-step"><strong>📊 Análise:</strong></div>`;
  calculationHTML += `<div class="calculation-step">• Delta X: ${targetX} - ${currentX} = ${result.deltaX}</div>`;
  calculationHTML += `<div class="calculation-step">• Delta Y: ${targetY} - ${currentY} = ${result.deltaY}</div>`;
  calculationHTML += `<div class="calculation-step"><strong>🧭 Comandos de Navegação:</strong></div>`;

  result.steps.forEach((step, index) => {
    calculationHTML += `<div class="calculation-step">• ${step}</div>`;
  });

  calculationHTML += `<div class="calculation-step"><strong>📏 Total de movimentos:</strong> ${result.totalSteps} passos</div>`;

  calculationDetails.innerHTML = calculationHTML;

  // Resultado final
  const finalResultHTML = `
        <h4>🚀 SEQUÊNCIA DE COMANDOS CALCULADA</h4>
        <div class="result-code">${result.commands || 'DESTINO ALCANÇADO'}</div>
        <p style="margin-top: 10px; font-size: 12px; color: #cccccc;">
            ${
              result.commands
                ? 'Transmita esta sequência para o computador de bordo da Millennium Falcon!'
                : 'A nave já está na posição correta!'
            }
        </p>
    `;

  finalResult.innerHTML = finalResultHTML;

  // Exibir seção de resultado com animação
  resultSection.classList.add('show');
  resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  // Adicionar efeito de pulso ao resultado
  finalResult.classList.add('pulse');
  setTimeout(() => {
    finalResult.classList.remove('pulse');
  }, 4000);
}

// Event listener para botão CORRIGIR
corrigirBtn.addEventListener('click', () => {
  const input = validateInput();
  if (!input) return;

  try {
    const result = calculateTrajectory(input.current, input.target);
    displayResult(result, input.current, input.target);

    // Efeito visual no botão
    corrigirBtn.style.transform = 'translateY(5px)';
    setTimeout(() => {
      corrigirBtn.style.transform = '';
    }, 150);
  } catch (error) {
    console.error('Erro no cálculo:', error);
    alert('❌ Erro interno no sistema de navegação! Tente novamente.');
  }
});

// Event listener para botão RETORNAR
retornarBtn.addEventListener('click', () => {
  // Limpar todos os campos
  currentXInput.value = '';
  currentYInput.value = '';
  targetXInput.value = '';
  targetYInput.value = '';

  // Ocultar resultado
  resultSection.classList.remove('show');

  // Efeito visual no botão
  retornarBtn.style.transform = 'translateY(5px)';
  setTimeout(() => {
    retornarBtn.style.transform = '';
  }, 150);

  // Focar no primeiro campo
  currentXInput.focus();
});

// Navegação por Enter
const inputs = [currentXInput, currentYInput, targetXInput, targetYInput];
inputs.forEach((input, index) => {
  input.addEventListener('keypress', e => {
    if (e.key === 'Enter') {
      if (index < inputs.length - 1) {
        inputs[index + 1].focus();
      } else {
        corrigirBtn.click();
      }
    }
  });
});

// Efeitos visuais nos inputs
inputs.forEach(input => {
  input.addEventListener('focus', () => {
    input.parentElement.style.transform = 'scale(1.02)';
  });

  input.addEventListener('blur', () => {
    input.parentElement.style.transform = 'scale(1)';
  });
});

// Exemplos pré-definidos para teste rápido - CORRIGIDOS
const examples = [
  { current: [2, 3], target: [5, 1], result: 'SSEEE' },
  { current: [0, 0], target: [3, 4], result: 'NNNNEEE' },
  { current: [4, 6], target: [1, 2], result: 'SSSSSWWW' }
];

// Função para carregar exemplo (pode ser usada para testes)
function loadExample(exampleIndex) {
  const example = examples[exampleIndex];
  if (example) {
    currentXInput.value = example.current[0];
    currentYInput.value = example.current[1];
    targetXInput.value = example.target[0];
    targetYInput.value = example.target[1];
  }
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
  // Focar no primeiro input
  currentXInput.focus();

  // Configurar volume do áudio
  themeAudio.volume = 0.3;

  console.log('🚀 Sistema de Navegação da Millennium Falcon inicializado!');
  console.log('📊 Exemplos disponíveis:', examples);
});

// Função utilitária para debug
function debugTrajectory(currentPos, targetPos) {
  console.log('🔍 Debug - Calculando trajetória:');
  console.log('Posição atual:', currentPos);
  console.log('Posição alvo:', targetPos);
  const result = calculateTrajectory(currentPos, targetPos);
  console.log('Resultado:', result);
  return result;
}
