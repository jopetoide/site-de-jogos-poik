document.addEventListener('DOMContentLoaded', () => {

    // --- LÓGICA DA BARRA DE BUSCA ---
    const searchInput = document.getElementById('searchInput');
    const productGrid = document.getElementById('productGrid');
    const productCards = productGrid.querySelectorAll('.product-card');

    searchInput.addEventListener('keyup', (event) => {
        const searchTerm = event.target.value.toLowerCase();
        productCards.forEach(card => {
            const cardTitle = card.dataset.title.toLowerCase();
            if (cardTitle.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });

    // --- LÓGICA DO MODAL ---

    // 1. Pegar os elementos do DOM
    const modal = document.getElementById('productModal');
    // Checamos se o modal existe na página antes de continuar
    if (modal) {
        const closeModalButton = modal.querySelector('.modal-close');
        const detailButtons = document.querySelectorAll('.buy-button');

        // 2. Função para abrir o modal e preencher os dados
        const openModal = (card) => {
            // Pegar os dados do card que foi clicado
            const imageSrc = card.querySelector('img').src;
            const title = card.querySelector('h3').innerText;
            const price = card.querySelector('.price').innerText;
            const seller = card.querySelector('.seller-info span').innerText;

            // Preencher o modal com os dados do card
            modal.querySelector('#modalImage').src = imageSrc;
            modal.querySelector('#modalTitle').innerText = title;
            modal.querySelector('#modalPrice').innerText = price;
            modal.querySelector('#modalSeller').innerText = seller;
            
            // Adicionar a classe 'active' para mostrar o modal com animação
            modal.classList.add('active');
        };

        // 3. Função para fechar o modal
        const closeModal = () => {
            modal.classList.remove('active');
        };

        // 4. Adicionar os Event Listeners (escutadores de eventos)
        
        // Para cada botão "Ver Detalhes"...
        detailButtons.forEach(button => {
            // Verificamos se o botão não está dentro do modal para evitar conflito
            if (!button.closest('.modal-content')) {
                button.addEventListener('click', (event) => {
                    // Encontra o 'product-card' pai do botão que foi clicado
                    const card = event.target.closest('.product-card');
                    openModal(card);
                });
            }
        });

        // Para o botão de fechar (X)
        closeModalButton.addEventListener('click', closeModal);

        // Para fechar o modal clicando no fundo escuro
        modal.addEventListener('click', (event) => {
            // Se o clique foi exatamente no fundo (e não no conteúdo do modal)...
            if (event.target === modal) {
                closeModal();
            }
        });
    }
});

// =========================================
// --- LÓGICA DO CONTADOR REGRESSIVO ---
// =========================================
document.addEventListener('DOMContentLoaded', () => {

    // --- Sua lógica de busca e modal continua aqui em cima ---

    // A nova lógica do contador começa aqui
    const countdownElement = document.getElementById('countdown');

    if (countdownElement) {
        // Define a data final da promoção (Ano, Mês(0-11), Dia, Hora, Minuto, Segundo)
        const targetDate = new Date(2025, 9, 25, 23, 59, 59).getTime();

        const updateCountdown = () => {
            const now = new Date().getTime();
            const distance = targetDate - now;

            // Se o tempo acabou
            if (distance < 0) {
                clearInterval(interval);
                countdownElement.innerHTML = "<h4 style='color:red;'>OFERTA ENCERRADA!</h4>";
                return;
            }

            // Cálculos de tempo
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            // Formata para sempre ter dois dígitos (ex: 09 em vez de 9)
            const format = (num) => num < 10 ? '0' + num : num;

            // Atualiza o HTML
            document.getElementById('days').innerText = format(days);
            document.getElementById('hours').innerText = format(hours);
            document.getElementById('minutes').innerText = format(minutes);
            document.getElementById('seconds').innerText = format(seconds);
        };

        // Atualiza o contador pela primeira vez
        updateCountdown();

        // Define um intervalo para atualizar o contador a cada 1 segundo
        const interval = setInterval(updateCountdown, 1000);
    }
    
    // O resto do seu código que estava dentro do 'DOMContentLoaded'
    // ...
});