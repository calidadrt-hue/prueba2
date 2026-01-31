document.addEventListener('DOMContentLoaded', () => {

    // Toggle Chatbot
    const chatBtn = document.getElementById('chatBtn');
    const chatWindow = document.getElementById('chatWindow');
    const chatInput = document.getElementById('chatInput');
    const chatBody = document.getElementById('chatBody');

    chatBtn.addEventListener('click', () => {
        chatWindow.classList.toggle('hidden');
    });

    // Respuesta simple del Chatbot
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && chatInput.value.trim() !== "") {
            const userText = chatInput.value;
            renderMessage(userText, 'user');
            chatInput.value = "";

            // Lógica de respuesta de PEPIS
            setTimeout(() => {
                let response = "¡Qué interesante! PEPIS lo revisará pronto.";
                if (userText.toLowerCase().includes("pep")) response = "El PEP es la guía de nuestra carrera. ¿Quieres proponer un cambio?";
                renderMessage(response, 'bot');
            }, 1000);
        }
    });

    function renderMessage(text, sender) {
        const msg = document.createElement('p');
        msg.style.marginBottom = "10px";
        msg.style.textAlign = sender === 'user' ? 'right' : 'left';
        msg.innerHTML = `<strong>${sender === 'user' ? 'Tú' : 'PEPIS'}:</strong> ${text}`;
        chatBody.appendChild(msg);
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    // Manejo de Formulario
    const socialForm = document.getElementById('socialForm');
    socialForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert("¡Gracias por tu propuesta! PEPIS ha recibido la información y se presentará al comité de Ingeniería de Sistemas.");
        socialForm.reset();
    });
});
