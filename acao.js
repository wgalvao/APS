        function alterarTema(){
            var cartao = document.getElementById('idCartao');

            if (cartao.classList.contains('modo-escuro')){
                cartao.classList.remove('modo-escuro')
            } else {
                cartao.classList.add('modo-escuro')
            }

        }