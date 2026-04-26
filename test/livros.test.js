import { recebeIdRetornaTitulo } from '../src/livros.js'
import assert from 'node:assert';

describe('Testando funções de livros', function () {
    it('Validar se a busca por id retorna titulo corretamente ', function () {
        //arrange
        const idPassado = 4;
        const nomeDoLivro = 'A Tríade da Competência';
        //act
        const retornaNomeDoLivro = recebeIdRetornaTitulo(idPassado);
        //assert
        assert.equal(retornaNomeDoLivro, nomeDoLivro)
    })

    it('Validar que um erro é lançado quando o id é undefined', function () {
        const idLivroVazio = undefined;

        assert.throws(
            function () { recebeIdRetornaTitulo(idLivroVazio) },
            { message: 'Id não foi informado ou é menor ou igual a zero, informe novamente.' }
        )

    })

    it('Validar que um erro é lançado quando o id do livro é igual a zero', function () {
        const idLivroZero = 0;

        assert.throws(
            function () { recebeIdRetornaTitulo(idLivroZero) },
            { message: 'Id não foi informado ou é menor ou igual a zero, informe novamente.' }
        )

    })

    it('Validar que um erro é lançado quando o id do livro é menor do que zero', function () {
        const idLivro = -1;

        assert.throws(
            function () { recebeIdRetornaTitulo(idLivro) },
            { message: 'Id não foi informado ou é menor ou igual a zero, informe novamente.' }
        )

    })

    it('Validar que um erro é lançado quando o id do livro não foi encontrado', function () {
        const idLivro = 999;

        assert.throws(
            function () { recebeIdRetornaTitulo(idLivro) },
            { message: 'Id não encontrado' }
        )

    })

})