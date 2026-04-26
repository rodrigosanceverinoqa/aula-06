//1. Criar um vetor com 5 livros contendo as seguintes propriedades: ID, titulo, tema, preco.
//2. crie uma função que receba o id de um livro e retorne o seu título. Exemplo de chamada da função
//	buscarTituloDoLivroPor(99) -> titulo do Livro de ID 99
//3. Escreva um teste automatizado de unidade para testar a condição de busca do titulo por id.

const livros = [
    { id: 1, titulo: 'Gestão da Sala de Aula', tema: 'Educação', preco: 240.00 },
    { id: 2, titulo: 'Felicidade dá Lucro', tema: 'Auto ajuda', preco: 540.00 },
    { id: 3, titulo: 'Engenharia de software', tema: 'Tecnologia', preco: 340.00 },
    { id: 4, titulo: 'A Tríade da Competência', tema: 'Gestão', preco: 440.00 },
    { id: 5, titulo: 'O outro lado de mim', tema: 'Literatura', preco: 640.00 },
];

export function recebeIdRetornaTitulo(idLivros) {
    if (idLivros == undefined || idLivros <= 0) {
        throw new Error('Id não foi informado ou é menor ou igual a zero, informe novamente.')
    }


    for (let i = 0; i < livros.length; i++) {
        if (idLivros == livros[i].id) {
            return livros[i].titulo
        }

    }

    throw new Error('Id não encontrado')
};