$(document).ready(function() {
    function formatarMoeda(valor) {
        const num = parseFloat(valor) || 0;
        return 'R$ ' + num.toFixed(2).replace('.', ',');
    }

    function calcularTotal() {
        const precoLanche = parseFloat($('#select-lanche').val()) || 0;
        
        let somaAdicionais = 0;
        $('.check-adicional:checked').each(function() {
            somaAdicionais += parseFloat($(this).val()) || 0;
        });
        
        let qtd = parseInt($('#input-qtd').val()) || 1;
        if (qtd < 1) qtd = 1;
        let taxaEntrega = parseFloat($('#select-entrega').val()) || 0;
        
        const subtotal = (precoLanche + somaAdicionais) * qtd;
        
        let desconto = 0;
        const cupom = ($('#input-cupom').val() || '').toUpperCase().trim();
        const $feedback = $('#feedback-cupom');
        if (cupom === 'COXA10') {
            desconto = subtotal * 0.10;
            $feedback.attr('class', 'form-text text-success fw-bold').text('Cupom COXA10 aplicado: 10% de desconto no subtotal.');
        } else if (cupom === 'FRETEGRATIS') {
            desconto = taxaEntrega;
            $feedback.attr('class', 'form-text text-success fw-bold').text('Cupom FRETEGRATIS aplicado: taxa de entrega zerada.');
        } else if (cupom !== '') {
            $feedback.attr('class', 'form-text text-danger').text('Cupom inválido. Tente COXA10 ou FRETEGRATIS.');
        } else {
            $feedback.attr('class', 'form-text').text('Cupons: COXA10 (10% no subtotal) ou FRETEGRATIS (entrega grátis).');
        }
        
        const totalGeral = (subtotal + taxaEntrega) - desconto;
        
        $('#resumo-subtotal').text(formatarMoeda(subtotal));
        $('#resumo-entrega').text(formatarMoeda(taxaEntrega));
        $('#resumo-desconto').text('- ' + formatarMoeda(desconto));
        
        const $totalGeral = $('#total-geral');
        if ($totalGeral.length > 0) {
            $totalGeral.text(formatarMoeda(totalGeral));
            $totalGeral.removeClass('anima-valor');
            void $totalGeral[0].offsetWidth; 
            $totalGeral.addClass('anima-valor');
        }

        salvarRascunho();
    }

    function salvarRascunho() {
        let adicionaisMarcados = [];
        $('.check-adicional:checked').each(function() {
            adicionaisMarcados.push($(this).attr('id'));
        });

        const pedido = {
            lanche: $('#select-lanche').val(),
            qtd: $('#input-qtd').val(),
            adicionais: adicionaisMarcados,
            entrega: $('#select-entrega').val(),
            cupom: $('#input-cupom').val()
        };
        
        localStorage.setItem('rascunho_pedido', JSON.stringify(pedido));
    }

    function carregarRascunho() {
        const dadosSalvos = localStorage.getItem('rascunho_pedido');
        
        if (dadosSalvos) {
            try {
                const pedido = JSON.parse(dadosSalvos);
                
                if (pedido.lanche) $('#select-lanche').val(pedido.lanche);
                if (pedido.qtd) $('#input-qtd').val(pedido.qtd);
                if (pedido.entrega) $('#select-entrega').val(pedido.entrega);
                if (pedido.cupom) $('#input-cupom').val(pedido.cupom);
                
                if (Array.isArray(pedido.adicionais)) {
                    pedido.adicionais.forEach(function(id) {
                        $('#' + id).prop('checked', true);
                    });
                }
            } catch (e) {}
        }
        
        calcularTotal();
    }

    // Finalizar: salva o pedido no LocalStorage (restaurado com F5)
    $('#btn-finalizar').on('click', function() {
        if ($('#select-lanche').val() === "0" || !$('#select-lanche').val()) {
            alert('Selecione um lanche antes de finalizar o pedido!');
            return;
        }
        salvarRascunho();
        localStorage.setItem('pedido_finalizado', JSON.stringify({
            total: $('#total-geral').text(),
            data: new Date().toLocaleString('pt-BR')
        }));
        $('#status-rascunho').html('<i class="bi bi-cloud-check-fill"></i> Pedido salvo no navegador');
        alert('Golaço! Pedido de ' + $('#total-geral').text() + ' salvo no navegador com sucesso!');
    });

    // Limpar: remove o rascunho e volta aos valores iniciais
    $('#btn-limpar').on('click', function() {
        localStorage.removeItem('rascunho_pedido');
        $('#select-lanche').val("0");
        $('#input-qtd').val("1");
        $('#select-entrega').val("0.00");
        $('#input-cupom').val("");
        $('.check-adicional').prop('checked', false);
        calcularTotal();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Botões de incremento e decremento da quantidade
    $('#btn-mais').on('click', function() {
        const qtd = parseInt($('#input-qtd').val()) || 1;
        $('#input-qtd').val(qtd + 1);
        calcularTotal();
    });
    $('#btn-menos').on('click', function() {
        const qtd = parseInt($('#input-qtd').val()) || 1;
        $('#input-qtd').val(Math.max(1, qtd - 1));
        calcularTotal();
    });

    $('#select-lanche, #select-entrega, .check-adicional').on('change', calcularTotal);
    $('#input-qtd, #input-cupom').on('input change', calcularTotal);

    carregarRascunho();
});