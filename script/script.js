
// Validação dos dados

const form = document.getElementById('form');
const campos = document.querySelectorAll('.required');
const spans = document.querySelectorAll('.span-required');
const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
const telRegex = /^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/;

form.addEventListener('submit', (event) =>{
    event.preventDefault();
    nameValidate();
    emailValidate();
    TelValidate();

    if (isFormValid()) {
        // Aqui o formulário será submetido manualmente
        form.submit();
    }
});

function setError(index){
    campos[index].style.border = '2px solid #e63636';
    spans[index].style.display = 'block';
}

function removeError(index){
    campos[index].style.border = '';
    spans[index].style.display = 'none';

}

function nameValidate(){
    if(campos[0].value.length < 8)
    {
        setError(0);
    }
    else
    {
        removeError(0);
    }
}

function emailValidate(){
    if(!emailRegex.test(campos[1].value))
    {
        setError(1);
    }
    else{
        removeError(1);
    }
}

function TelValidate(){
    if(!telRegex.test(campos[2].value))
    {
        setError(2);
    }
    else{
        removeError(2);
    }
}

//Função Validar para submeter formulario
function isFormValid() {
return (
    campos[0].value.length >= 3 &&
    emailRegex.test(campos[1].value) &&
    telRegex.test(campos[2].value)
);
}

// Contador
function formatarTelefone(value) {
    return value
        .replace(/\D/g, '') // Remove tudo que não for número
        .replace(/^(\d{2})(\d)/, '($1) $2') // DDD
        .replace(/(\d{5})(\d{4})$/, '$1-$2'); // Hífen final
}

campos[2].addEventListener('input', (e) => {
    const input = e.target;
    const valorOriginal = input.value;
    const cursorAntes = input.selectionStart;
    const apenasNumeros = valorOriginal.replace(/\D/g, '');
    const valorFormatado = formatarTelefone(valorOriginal);
    input.value = valorFormatado;
    const diferenca = valorFormatado.length - valorOriginal.length;

    let novaPosicao = cursorAntes + diferenca;
    if (novaPosicao < 0) novaPosicao = 0;
    if (novaPosicao > valorFormatado.length) novaPosicao = valorFormatado.length;
    input.setSelectionRange(novaPosicao, novaPosicao);
});



    