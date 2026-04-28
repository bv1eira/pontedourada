

        function confirmar() {

            let qtd = Number(document.getElementById('quantidade').value);
            let valorU = Number(document.getElementById('valorUnitario').value);


            let valorTotal = valorU * qtd;

            document.getElementById('valorTotal').value = valorTotal;
        }


