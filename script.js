document.addEventListener('DOMContentLoaded', () => {
    const btnCalcular = document.getElementById('btn-calcular');
    const resultadoBox = document.getElementById('resultado');
    const barraProgresso = document.getElementById('progresso');
    const textoResultado = document.getElementById('texto-resultado');

    btnCalcular.addEventListener('click', () => {
        let scoreTotal = 0;
        
        // Captura todos os checkboxes selecionados
        const checkboxes = document.querySelectorAll('.form-group input[type="checkbox"]');
        
        checkboxes.forEach((checkbox) => {
            if (checkbox.checked) {
                scoreTotal += parseInt(checkbox.value);
            }
        });

        // Mostra a caixa de resultados removendo a classe 'hidden'
        resultadoBox.classList.remove('hidden');

        // Atualiza a largura da barra de progresso dinamicamente
        barraProgresso.style.width = scoreTotal + '%';

        // Altera o texto baseado na pontuação
        if (scoreTotal === 0) {
            textoResultado.textContent = "0% - Seu agro precisa iniciar a transição sustentável!";
            barraProgresso.style.backgroundColor = "#e53935"; // Vermelho
        } else if (scoreTotal <= 50) {
            textoResultado.textContent = `${scoreTotal}% - Bom começo! Mas ainda há muito espaço para o equilíbrio ambiental.`;
            barraProgresso.style.backgroundColor = "#ffb300"; // Amarelo/Laranja
        } else if (scoreTotal <= 80) {
            textoResultado.textContent = `${scoreTotal}% - Ótimo nível! Sua produção já respeita fortemente o meio ambiente.`;
            barraProgresso.style.backgroundColor = "#7cb342"; // Verde Claro
        } else {
            textoResultado.textContent = `${scoreTotal}% - Excelente! Referência em Agro Forte e Futuro Sustentável!`;
            barraProgresso.style.backgroundColor = "#2e7d32"; // Verde Escuro
        }
    });
});