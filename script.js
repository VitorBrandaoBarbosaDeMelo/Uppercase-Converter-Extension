document.getElementById('convertBtn').addEventListener('click', () => {
    const input = document.getElementById('textInput');
    const resultDiv = document.getElementById('result');
    
    // Transforma o valor em caixa alta
    const upperText = input.value.toUpperCase();
    
    // Exibe o resultado
    resultDiv.innerText = upperText;
});

function upper(text){

    return text.toUpperCase();
}

