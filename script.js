// Selecionando os elementos do DOM
const copyBtn = document.getElementById('copy-btn');
const responseText = document.getElementById('ready-response').innerText;
const toast = document.getElementById('toast');

// Adicionando o evento de clique ao botão
copyBtn.addEventListener('click', () => {
    // Copia o texto para a área de transferência
    navigator.clipboard.writeText(responseText).then(() => {
        // Exibe o balão de aviso (Toast)
        toast.style.display = 'block';
        
        // Esconde o aviso após 3 segundos
        setTimeout(() => {
            toast.style.display = 'none';
        }, 3000);
    }).catch(err => {
        console.error('Erro ao copiar texto: ', err);
    });
});