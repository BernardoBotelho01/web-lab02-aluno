// ===== Classe =====
class Aluno {
constructor(nome, idade, curso, notaFinal) {
this.nome = nome;
this.idade = idade;
this.curso = curso;
this.notaFinal = notaFinal;
}
isAprovado() { return this.notaFinal >= 7; }
toString() {
const situacao = this.isAprovado() ? 'Aprovado' : 'Reprovado';
return `${this.nome} | ${this.curso} | Idade: ${this.idade} | Nota: ${this.notaFinal} | ${situacao}`;
}
}

// ===== Estado em memória =====
let alunos = [];
let indiceEmEdicao = null; // null = criando; número = editando

document.addEventListener('DOMContentLoaded', () => {
// Elementos
const formAluno = document.getElementById('formAluno');
const campoNome = document.getElementById('nome');
const campoIdade = document.getElementById('idade');
const campoCurso = document.getElementById('curso');
const campoNota = document.getElementById('nota');

const buttonSalvar = document.getElementById('buttonSalvar');
const buttonCancelarEdicao = document.getElementById('buttonCancelarEdicao');

const corpoTabela = document.getElementById('corpoTabela');

const buttonAprovados = document.getElementById('buttonAprovados');
const buttonMediaNotas = document.getElementById('buttonMediaNotas');
const buttonMediaIdades = document.getElementById('buttonMediaIdades');
const buttonNomesOrdem = document.getElementById('buttonNomesOrdem');
const buttonQtdPorCurso = document.getElementById('buttonQtdPorCurso');
const saidaRelatorios = document.getElementById('saidaRelatorios');

// Helpers
const limparFormulario = () => {
formAluno.reset();
indiceEmEdicao = null;
buttonSalvar.textContent = 'Cadastrar';
buttonCancelarEdicao.style.display = 'none';
};

const preencherFormularioParaEdicao = (aluno) => {
campoNome.value = aluno.nome;
campoIdade.value = aluno.idade;
campoCurso.value = aluno.curso;
campoNota.value = aluno.notaFinal;
buttonSalvar.textContent = 'Atualizar';
buttonCancelarEdicao.style.display = 'inline-block';
};

const renderizarTabela = () => {
if (alunos.length === 0) {
corpoTabela.innerHTML = '<tr><td colspan="6">Nenhum aluno cadastrado.</td></tr>';
return;
}
corpoTabela.innerHTML = alunos.map((a, i) => {
const situacao = a.isAprovado() ? 'Aprovado' : 'Reprovado';
return `
<tr>
<td>${a.nome}</td>
<td>${a.idade}</td>
<td>${a.curso}</td>
<td>${a.notaFinal}</td>
<td>${situacao}</td>
<td>
<button data-acao="editar" data-indice="${i}">Editar</button>
<button data-acao="excluir" data-indice="${i}">Excluir</button>
</td>
</tr>
`;
}).join('');
};

// Eventos
formAluno.addEventListener('submit', (evento) => {
evento.preventDefault();

const nome = campoNome.value.trim();
const idade = Number(campoIdade.value);
const curso = campoCurso.value;
const notaFinal = Number(campoNota.value);

if (!nome || !curso || Number.isNaN(idade) || Number.isNaN(notaFinal)) {
alert('Preencha todos os campos corretamente.');
return;
}

const novoAluno = new Aluno(nome, idade, curso, notaFinal);

if (indiceEmEdicao === null) {
alunos.push(novoAluno);
alert('Aluno cadastrado!');
console.log('SALVAR:', novoAluno.toString());
} else {
alunos[indiceEmEdicao] = novoAluno;
alert('Aluno atualizado!');
console.log('ATUALIZAR:', novoAluno.toString());
}

limparFormulario();
renderizarTabela();
});

buttonCancelarEdicao.addEventListener('click', () => {
limparFormulario();
console.log('Edição cancelada');
});

corpoTabela.addEventListener('click', (evento) => {
const alvo = evento.target;
const acao = alvo.getAttribute('data-acao');
const indice = Number(alvo.getAttribute('data-indice'));
if (!acao || Number.isNaN(indice)) return;

if (acao === 'editar') {
indiceEmEdicao = indice;
preencherFormularioParaEdicao(alunos[indice]);
console.log('EDITAR:', alunos[indice].toString());
}

if (acao === 'excluir') {
const alunoExcluido = alunos[indice];
alunos = alunos.filter((_, i) => i !== indice);
alert('Aluno excluído!');
console.log('EXCLUIR:', alunoExcluido ? alunoExcluido.toString() : '');
if (indiceEmEdicao === indice) limparFormulario();
renderizarTabela();
}
});

// Relatórios
buttonAprovados.addEventListener('click', () => {
const aprovados = alunos.filter(a => a.isAprovado());
saidaRelatorios.textContent = aprovados.length
? aprovados.map(a => a.toString()).join('\n')
: 'Nenhum aluno aprovado.';
});

buttonMediaNotas.addEventListener('click', () => {
if (alunos.length === 0) { saidaRelatorios.textContent = 'Sem alunos.'; return; }
const soma = alunos.reduce((acc, a) => acc + a.notaFinal, 0);
const media = soma / alunos.length;
saidaRelatorios.textContent = `Média das notas: ${media.toFixed(2)}`;
});

buttonMediaIdades.addEventListener('click', () => {
if (alunos.length === 0) { saidaRelatorios.textContent = 'Sem alunos.'; return; }
const soma = alunos.reduce((acc, a) => acc + a.idade, 0);
const media = soma / alunos.length;
saidaRelatorios.textContent = `Média das idades: ${media.toFixed(2)}`;
});

buttonNomesOrdem.addEventListener('click', () => {
if (alunos.length === 0) { saidaRelatorios.textContent = 'Sem alunos.'; return; }
const nomesOrdenados = alunos
.map(a => a.nome)
.sort((a, b) => a.localeCompare(b, 'pt-BR'));
saidaRelatorios.textContent = `Nomes em ordem alfabética:\n- ${nomesOrdenados.join('\n- ')}`;
});

buttonQtdPorCurso.addEventListener('click', () => {
if (alunos.length === 0) { saidaRelatorios.textContent = 'Sem alunos.'; return; }
const contagem = alunos.reduce((acc, a) => {
acc[a.curso] = (acc[a.curso] || 0) + 1;
return acc;
}, {});
const linhas = Object.entries(contagem)
.sort((a, b) => a[0].localeCompare(b[0], 'pt-BR'))
.map(([curso, qtd]) => `${curso}: ${qtd}`);
saidaRelatorios.textContent = `Quantidade por curso:\n- ${linhas.join('\n- ')}`;
});

// Primeira renderização
renderizarTabela();
});