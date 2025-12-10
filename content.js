function getChatNumber() {
    let contactElements = document.querySelectorAll(
        "header div[role='button']"
    );
    contactElements = contactElements[contactElements.length - 1];

    if (!contactElements) return null;

    contactElements = contactElements.querySelector("span[dir='auto']");
    const phone = contactElements.innerText;
    return formatPhoneNumber(phone);
}

function formatPhoneNumber(phone) {
    return phone.replace(/\D/g, "");
}

async function sendProposal(phone, status) {
    const apiUrl = CONFIG.API_URL;
    const payload = { phone, status };
    let statusTranslate = "";

    if (status === "research_started") statusTranslate = "Pesquisa Iniciada";
    if (status === "research_completed") statusTranslate = "Pesquisa Concluida";
    if (status === "sent") statusTranslate = "Enviado";
    if (status === "proposal") statusTranslate = "Ouviu a Proposta";
    if (status === "accept") statusTranslate = "Aceitou o Teste";
    if (status === "active") statusTranslate = "Ativou o Robô";

    try {
        const response = await fetch(apiUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        });

        if (!response.ok) {
            throw new Error(`Erro na API: ${response.statusText}`);
        }

        alert(`Status alterado para "${statusTranslate}" com sucesso!`);
    } catch (error) {
        console.error(
            `Erro ao alterar status para "${statusTranslate}":`,
            error
        );
        alert(`ERRO AO ALTERAR STATUS!`);
    }
}

function addFloatingButtons() {
    const existingResearchStartedButton = document.querySelector(
        "#customFloatingButtonResearchStarted"
    );
    const existingResearchCompletedButton = document.querySelector(
        "#customFloatingButtonResearchCompleted"
    );
    const existingProposalButton = document.querySelector(
        "#customFloatingButtonProposal"
    );
    const existingAcceptButton = document.querySelector(
        "#customFloatingButtonAccept"
    );
    const existingActiveButton = document.querySelector(
        "#customFloatingButtonActive"
    );
    const existingSentButton = document.querySelector(
        "#customFloatingButtonSent"
    );
    const existingErrorButton = document.querySelector(
        "#customFloatingButtonError"
    );

    let chatNumber = getChatNumber();

    if (!chatNumber) {
        if (existingResearchStartedButton)
            existingResearchStartedButton.remove();
        if (existingResearchCompletedButton)
            existingResearchCompletedButton.remove();
        if (existingProposalButton) existingProposalButton.remove();
        if (existingAcceptButton) existingAcceptButton.remove();
        if (existingActiveButton) existingActiveButton.remove();
        if (existingSentButton) existingSentButton.remove();

        if (!existingErrorButton) {
            const buttonError = document.createElement("button");
            buttonError.id = "customFloatingButtonError";
            buttonError.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-help"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>
      `;
            buttonError.title = "Número de telefone não encontrado";
            buttonError.style = `
                position: fixed;
                bottom: 130px;
                right: 13px;
                padding: 8px;
                background: gray;
                color: white;
                border: none;
                cursor: pointer;
                border-radius: 8px;
                box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                font-size: 10px;
                z-index: 9999;
            `;

            buttonError.onclick = () => {
                alert("Número de telefone não encontrado!");
            };

            document.body.appendChild(buttonError);
        }
        return;
    }

    if (existingErrorButton) existingErrorButton.remove();

    if (
        existingProposalButton ||
        existingAcceptButton ||
        existingResearchCompletedButton ||
        existingResearchStartedButton ||
        existingActiveButton
    ) {
        return;
    }

    const ButtonResearchStarted = document.createElement("button");
    ButtonResearchStarted.id = "customFloatingButtonResearchStarted";
    ButtonResearchStarted.innerHTML = `
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-play"><polygon points="5 3 19 12 5 21 5 3"/></svg>
`;
    ButtonResearchStarted.title = "Status 'Pesquisa Iniciada'";
    ButtonResearchStarted.style = `
        position: fixed;
        bottom: 380px;
        right: 13px;
        padding: 8px;
        background:rgb(159, 180, 42);
        color: white;
        border: none;
        cursor: pointer;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        font-size: 10px;
        z-index: 9999;
    `;

    ButtonResearchStarted.onclick = () => {
        chatNumber = getChatNumber();
        if (chatNumber) {
            sendProposal(chatNumber, "research_started");
        } else {
            alert("Número de telefone inválido!");
        }
    };

    const ButtonResearchCompleted = document.createElement("button");
    ButtonResearchCompleted.id = "customFloatingButtonResearchCompleted";
    ButtonResearchCompleted.innerHTML = `
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check-circle"><path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z"/><path d="m9 12 2 2 4-4"/></svg>
`;
    ButtonResearchCompleted.title = "Status 'Pesquisa Concluida'";
    ButtonResearchCompleted.style = `
        position: fixed;
        bottom: 330px;
        right: 13px;
        padding: 8px;
        background:rgb(183, 14, 206);
        color: white;
        border: none;
        cursor: pointer;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        font-size: 10px;
        z-index: 9999;
    `;

    ButtonResearchCompleted.onclick = () => {
        chatNumber = getChatNumber();
        if (chatNumber) {
            sendProposal(chatNumber, "research_completed");
        } else {
            alert("Número de telefone inválido!");
        }
    };

    const buttonProposal = document.createElement("button");
    buttonProposal.id = "customFloatingButtonProposal";
    buttonProposal.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-file-check"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m9 15 2 2 4-4"/></svg>
  `;
    buttonProposal.title = "Status 'Ouviu a Proposta'";
    buttonProposal.style = `
        position: fixed;
        bottom: 230px;
        right: 13px;
        padding: 8px;
        background: #0dcaf0;
        color: white;
        border: none;
        cursor: pointer;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        font-size: 10px;
        z-index: 9999;
    `;

    buttonProposal.onclick = () => {
        chatNumber = getChatNumber();
        if (chatNumber) {
            sendProposal(chatNumber, "proposal");
        } else {
            alert("Número de telefone inválido!");
        }
    };

    const buttonAccept = document.createElement("button");
    buttonAccept.id = "customFloatingButtonAccept";
    buttonAccept.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-thumbs-up"><path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/></svg>
  `;
    buttonAccept.title = "Status 'Aceitou o Teste'";
    buttonAccept.style = `
    position: fixed;
    bottom: 180px;
    right: 13px;
    padding: 8px;
    background: #696cff;
    color: white;
    border: none;
    cursor: pointer;
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    font-size: 10px;
    z-index: 9999;
  `;

    buttonAccept.onclick = () => {
        chatNumber = getChatNumber();
        if (chatNumber) {
            sendProposal(chatNumber, "accept");
        } else {
            alert("Número de telefone inválido!");
        }
    };

    const buttonSent = document.createElement("button");
    buttonSent.id = "customFloatingButtonSent";
    buttonSent.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-forward"><polyline points="15 17 20 12 15 7"/><path d="M4 18v-2a4 4 0 0 1 4-4h12"/></svg>
  `;
    buttonSent.title = "Status 'Enviado'";
    buttonSent.style = `
    position: fixed;
    bottom: 280px;
    right: 13px;
    padding: 8px;
    background:rgb(105, 105, 105);
    color: white;
    border: none;
    cursor: pointer;
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    font-size: 10px;
    z-index: 9999;
  `;

    buttonSent.onclick = () => {
        chatNumber = getChatNumber();
        if (chatNumber) {
            sendProposal(chatNumber, "sent");
        } else {
            alert("Número de telefone inválido!");
        }
    };

    const buttonActive = document.createElement("button");
    buttonActive.id = "customFloatingButtonActive";
    buttonActive.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check"><path d="M20 6 9 17l-5-5"/></svg>
  `;
    buttonActive.title = "Status 'Ativou o Robô'";
    buttonActive.style = `
    position: fixed;
    bottom: 130px;
    right: 13px;
    padding: 8px;
    background: #198754;
    color: white;
    border: none;
    cursor: pointer;
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    font-size: 10px;
    z-index: 9999;
  `;

    buttonActive.onclick = () => {
        chatNumber = getChatNumber();
        if (chatNumber) {
            sendProposal(chatNumber, "active");
        } else {
            alert("Número de telefone inválido!");
        }
    };

    document.body.appendChild(ButtonResearchStarted);
    document.body.appendChild(ButtonResearchCompleted);
    document.body.appendChild(buttonProposal);
    document.body.appendChild(buttonAccept);
    document.body.appendChild(buttonActive);
    document.body.appendChild(buttonSent);
}

const observer = new MutationObserver(() => addFloatingButtons());
observer.observe(document.body, { childList: true, subtree: true });

addFloatingButtons();
