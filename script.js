const nota1 = document.querySelector('#nota1');
const nota2 = document.querySelector('#nota2');
const limpar1 = document.querySelector('#limpar1');
const limpar2 = document.querySelector('#limpar2');
const contador1 = document.querySelector('#caracteres-nota1');
const contador2 = document.querySelector('#caracteres-nota2');
const exportarBtn = document.querySelector('#exportar');

// Nota 1: persistente (localStorage)
function salvarNota1() {
    localStorage.setItem('nota1', nota1.value);
}
// Nota 2: temporária (sessionStorage)
function salvarNota2() {
    sessionStorage.setItem('nota2', nota2.value);
}
// Carregar notas ao abrir a página
function carregarNotas() {
    // Carrega apenas a Nota 1 do localStorage
    nota1.value = localStorage.getItem('nota1') || '';
    // Nota 2 deve começar vazia sempre
    nota2.value = sessionStorage.getItem('nota2') || '';
}
// Contar caracteres de cada nota
function contarCaracteres() {
    contador1.textContent = nota1.value.length;
    contador2.textContent = nota2.value.length;
}
// Limpar Nota 1
function limparNota1() {
    nota1.value = '';
    localStorage.removeItem('nota1');
    contarCaracteres();
}
// Limpar Nota 2
function limparNota2() {
    nota2.value = '';
    sessionStorage.removeItem('nota2');
    contarCaracteres();
}
// Exportar Nota 1 em .txt
function exportarNota1() {
    const texto = nota1.value || 'Nenhuma anotação encontrada.';
    const blob = new Blob([texto], { type: 'text/plain' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'nota1.txt';
    link.click();
    URL.revokeObjectURL(link.href);
}
// --- Eventos ---
nota1.addEventListener('input', () => {
    salvarNota1();
    contarCaracteres();
});

nota2.addEventListener('input', () => {
    salvarNota2();
    contarCaracteres();
});

limpar1.addEventListener('click', limparNota1);
limpar2.addEventListener('click', limparNota2);
exportarBtn.addEventListener('click', exportarNota1);

// Ao carregar a página
window.addEventListener('load', () => {
    carregarNotas(); // Nota 2 sempre limpa
    contarCaracteres();
});

