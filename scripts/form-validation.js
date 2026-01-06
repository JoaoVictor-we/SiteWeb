// ============================================
// VALIDAÇÃO DE FORMULÁRIO
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const formulario = document.getElementById('formularioContato');
    
    if (!formulario) return;

    // Regras de validação
    const validacoes = {
        nome: {
            validar: (valor) => valor.trim().length >= 3,
            mensagem: 'Nome deve ter pelo menos 3 caracteres'
        },
        email: {
            validar: (valor) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor),
            mensagem: 'Email inválido'
        },
        telefone: {
            validar: (valor) => /^($$?\d{2}$$?\s?)?\d{4,5}-?\d{4}$/.test(valor),
            mensagem: 'Telefone inválido. Use o formato: (11) 99999-9999'
        },
        empresa: {
            validar: (valor) => valor.trim().length >= 2,
            mensagem: 'Empresa deve ter pelo menos 2 caracteres'
        },
        servico: {
            validar: (valor) => valor !== '' && valor !== null,
            mensagem: 'Selecione um serviço'
        },
        mensagem: {
            validar: (valor) => valor.trim().length >= 10,
            mensagem: 'Mensagem deve ter pelo menos 10 caracteres'
        },
        aceitar: {
            validar: (valor) => valor === true,
            mensagem: 'Você deve concordar com os termos'
        }
    };

    // Adicionar listeners aos campos para validação em tempo real
    Object.keys(validacoes).forEach(campo => {
        const elemento = document.getElementById(campo);
        
        if (elemento) {
            elemento.addEventListener('blur', () => {
                validarCampo(campo);
            });

            elemento.addEventListener('input', () => {
                if (elemento.classList.contains('invalido')) {
                    validarCampo(campo);
                }
            });

            elemento.addEventListener('change', () => {
                validarCampo(campo);
            });
        }
    });

    // Validação individual de campo
    function validarCampo(nomeCampo) {
        const elemento = document.getElementById(nomeCampo);
        const erroElemento = document.getElementById(`erro${capitalizar(nomeCampo)}`);
        
        let valor = elemento.value;
        
        // Para checkbox, validar se está marcado
        if (elemento.type === 'checkbox') {
            valor = elemento.checked;
        }

        const validacao = validacoes[nomeCampo];
        const isValido = validacao.validar(valor);

        if (!isValido) {
            elemento.classList.add('invalido');
            if (erroElemento) {
                erroElemento.textContent = validacao.mensagem;
                erroElemento.classList.add('visivel');
            }
            return false;
        } else {
            elemento.classList.remove('invalido');
            if (erroElemento) {
                erroElemento.textContent = '';
                erroElemento.classList.remove('visivel');
            }
            return true;
        }
    }

    // Validação de todos os campos
    function validarTodosCampos() {
        let todosValidos = true;

        Object.keys(validacoes).forEach(campo => {
            if (!validarCampo(campo)) {
                todosValidos = false;
            }
        });

        return todosValidos;
    }

    // Envio do formulário
    formulario.addEventListener('submit', function(event) {
        event.preventDefault();

        // Validar todos os campos
        if (!validarTodosCampos()) {
            console.log('❌ Formulário contém erros. Corrija os campos destacados.');
            return;
        }

        console.log('✅ Todos os campos foram validados com sucesso!');

        // Recuperar dados do formulário
        const dadosFormulario = new FormData(formulario);
        const params = new URLSearchParams();

        for (let [chave, valor] of dadosFormulario) {
            params.append(chave, valor);
        }

        console.log('=== DADOS DO FORMULÁRIO ===');
        for (let [chave, valor] of params) {
            console.log(`${chave}: ${valor}`);
        }
        console.log('============================');

        // Redirecionar com método GET (simular envio)
        // Em produção, você enviaria para um servidor
        const urlComDados = `${window.location.pathname}?${params.toString()}`;
        window.location.href = urlComDados;
    });

    // Função auxiliar para capitalizar strings
    function capitalizar(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    // Função para exibir dados recebidos via GET (chamada pelo main.js)
    window.exibirDadosRecebidos = function() {
        const urlParams = new URLSearchParams(window.location.search);
        
        if (urlParams.size > 0) {
            const dados = {};
            
            for (let [chave, valor] of urlParams) {
                dados[chave] = valor;
            }

            console.log('📨 Dados recebidos do formulário:', dados);
            
            return dados;
        }

        return null;
    };
});
