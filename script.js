let projetos = [
    {
        nome: "Voe Alto",
        imagem: "images/voealto.png",
        link: "https://drive.google.com/file/d/1zS0aCLUP3NiYvetV92IfDQP3B0cMCFBl/view"
    },
    {
        nome: "Ilumina",
        imagem: "images/ilumina.png",
        link: "https://drive.google.com/file/d/13YCuPf5Jx0XC8mLEqIuEqUOHcnMuxUW4/view"
    },
    {
        nome: "Siraas",
        imagem: "images/siraas.png",
        link: "https://github.com/Gabrielle0905/SIRAAS"
    },
    {
        nome: "Sphera",
        imagem: "images/sphera.png",
        link: "https://github.com/Minerva2025/Minerva"
    },
    {
        nome: "Planejados pela Fé",
        imagem: "images/planejados.png",
        link: "https://github.com/Gabrielle0905/Planejados_pela_Fe"
    }
];

function carregarProjetos() {
    const projetosSalvos = localStorage.getItem('projetos');
    if (projetosSalvos) {
        projetos = JSON.parse(projetosSalvos);
    }
    renderizarProjetos();
}

function salvarProjetos() {
    localStorage.setItem('projetos', JSON.stringify(projetos));
}

function renderizarProjetos() {
    const container = document.querySelector('.projetos');
    if (!container) return;
    
    const cards = container.querySelectorAll('.projetocard');
    cards.forEach(card => card.remove());
    
    projetos.forEach(projeto => {
        const card = document.createElement('div');
        card.className = 'projetocard';
        card.innerHTML = `
            <a href="${projeto.link}" target="_blank">
                <img src="${projeto.imagem}" alt="${projeto.nome}">
                ${projeto.nome}
            </a>
        `;
        container.insertBefore(card, container.querySelector('h4'));
    });
}

const modalAdd = document.getElementById('modal-add');
const btnAdd = document.querySelector('.adicionar');
const fecharModal = document.querySelector('.fechar-modal');

btnAdd.addEventListener('click', () => {
    const senha = prompt("Digite a senha para adicionar projetos:");
    
    if (senha === "gabinovaes") {
        modalAdd.style.display = 'block';
    } else {
        alert("Senha incorreta! Você não pode adicionar projetos.");
    }
});

fecharModal.addEventListener('click', () => {
    modalAdd.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modalAdd) {
        modalAdd.style.display = 'none';
    }
});

const formAdd = document.getElementById('form-add-projeto');

formAdd.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nome = document.getElementById('add-nome').value;
    const imagemFile = document.getElementById('add-imagem').files[0];
    const link = document.getElementById('add-link').value;

    if (!imagemFile) {
        alert('Selecione uma imagem para o projeto!');
        return;
    }
    
    const reader = new FileReader();
    reader.readAsDataURL(imagemFile);
    
    reader.onload = function() {
        const novoProjeto = {
            nome: nome,
            imagem: reader.result,
            link: link
        };
        
        projetos.push(novoProjeto);
        salvarProjetos();
        renderizarProjetos();
        
        formAdd.reset();
        modalAdd.style.display = 'none';
        
        alert('Projeto adicionado com sucesso!');
    };
    
    reader.onerror = function() {
        alert('Erro ao carregar a imagem. Tente novamente.');
    };
});

carregarProjetos();

const btnApagar = document.querySelector('.apagar');

btnApagar.addEventListener('click', () => {
    const senha = prompt("Digite a senha para apagar projetos:");
    
    if (senha !== "gabinovaes") {
        alert("Senha incorreta!");
        return;
    }
    
    let lista = "Escolha o número do projeto para apagar:\n\n";
    projetos.forEach((projeto, index) => {
        lista += `${index + 1} - ${projeto.nome}\n`;
    });
    
    const escolha = prompt(lista);
    
    if (!escolha) return;  
    
    const index = parseInt(escolha) - 1;
    
    if (index >= 0 && index < projetos.length) {
        const confirmacao = confirm(`Tem certeza que quer apagar "${projetos[index].nome}"?`);
        
        if (confirmacao) {
            projetos.splice(index, 1);  
            salvarProjetos();            
            renderizarProjetos();        
            alert("Projeto apagado com sucesso!");
        }
    } else {
        alert("Número inválido!");
    }
});

let idiomaAtual = 'en';

document.querySelector('.idioma').addEventListener('click', function() {
    if (idiomaAtual === 'en') {
        document.querySelector('.idioma').textContent = 'PT/ENG';
        
        document.querySelector('nav a[href="#home"]').textContent = 'Início';
        document.querySelector('nav a[href="#about"]').textContent = 'Sobre';
        document.querySelector('nav a[href="#abillities"]').textContent = 'Habilidades';
        document.querySelector('nav a[href="#portfolio"]').textContent = 'Portfólio';
        document.querySelector('nav a[href="#contact"]').textContent = 'Contato';
        
        document.querySelector('.subtitulo').textContent = 'Estudante de Análise e Desenvolvimento de Sistemas';
        
        document.querySelector('#about h2').textContent = 'Sobre mim';
        document.querySelector('#about p:first-of-type').innerHTML = 'Meu nome é Gabrielle Novaes Gonçalves, tenho 20 anos e me formei no Colégio Embraer Juarez Wanderley.';
        document.querySelector('#about p:last-of-type').innerHTML = 'Atualmente, sou estudante do 3º semestre de Análise e Desenvolvimento de Sistemas na Fatec em São José dos Campos - SP. Escolhi esta área porque acredito no potencial transformador da tecnologia e na importância da inovação para o futuro das empresas e da sociedade.';
        document.querySelector('.btn-cv').textContent = 'Baixar CV';
        
        document.querySelector('#abillities h2').textContent = 'Minhas Habilidades';
        document.querySelector('.hardskills h3').textContent = 'Hards Skills';
        
        const hardSkillsList = document.querySelector('.hardskills ul');
        if (hardSkillsList) {
            hardSkillsList.innerHTML = `
                <li>HTML</li>
                <li>CSS</li>
                <li>Python</li>
                <li>Java</li>
                <li>SQL</li>
            `;
        }
        
        document.querySelector('.softskills h3').textContent = 'Softs Skills';
        
        const softSkillsList = document.querySelector('.softskills ul');
        if (softSkillsList) {
            softSkillsList.innerHTML = `
                <li>Comunicação</li>
                <li>Proatividade</li>
                <li>Trabalho em Equipe</li>
                <li>Persistência</li>
                <li>Adaptabilidade</li>
            `;
        }
        
        document.querySelector('.certificados h2').textContent = 'Certificados';
        
        const certificadosList = document.querySelector('.certificados ol');
        if (certificadosList) {
            certificadosList.innerHTML = `
                <li>Fundamentos do Design Gráfico - Fundação Bradesco;</li>
                <li>Fundamentos de Marketing Digital - Senai;</li>
                <li>Curso Básico de Git - Cursa;</li>
                <li>IT Essentials 7 - Cisco;</li>
                <li>Introdução à Programação com Python - Santander Open Academy;</li>
                <li>Modelagem de Dados - Fundação Bradesco;</li>
                <li>Implementação de Bancos de Dados - Fundação Bradesco</li>
            `;
        }
        
        document.querySelector('#portfolio h2').textContent = 'Portfólio';
        document.querySelector('.projetos + h4').textContent = 'Clique e descubra os projetos';
        document.querySelector('.adicionar').textContent = 'Adicionar novo projeto (demo)';
        document.querySelector('.apagar').textContent = 'Apagar projeto (demo)'
        
        document.querySelector('#contact h2').textContent = 'Contato';
        
        idiomaAtual = 'pt';
        console.log('Agora é PT');
        
    } else {
        document.querySelector('.idioma').textContent = 'ENG/PT';
        
        document.querySelector('nav a[href="#home"]').textContent = 'Home';
        document.querySelector('nav a[href="#about"]').textContent = 'About';
        document.querySelector('nav a[href="#abillities"]').textContent = 'Abillities';
        document.querySelector('nav a[href="#portfolio"]').textContent = 'Portfolio';
        document.querySelector('nav a[href="#contact"]').textContent = 'Contact';
        
        document.querySelector('.subtitulo').textContent = 'Student of Systems Analysis and Development';
        
        document.querySelector('#about h2').textContent = 'About me';
        document.querySelector('#about p:first-of-type').innerHTML = 'My name is Gabrielle Novaes Gonçalves, I\'m 20 years old and I graduated from Colégio Embraer Juarez Wanderley.';
        document.querySelector('#about p:last-of-type').innerHTML = 'Actually, I\'m a 3rd semester student of System Analysis and Development at Fatec in São José dos Campos - SP. I chose this field because I believe in the transformative potential of technology and the importance of innovation for the future of businesses and society.';
        document.querySelector('.btn-cv').textContent = 'Download CV';
        
        document.querySelector('#abillities h2').textContent = 'My Abillities';
        document.querySelector('.hardskills h3').textContent = 'Hard Skills';
        
        const hardSkillsList = document.querySelector('.hardskills ul');
        if (hardSkillsList) {
            hardSkillsList.innerHTML = `
                <li>HTML</li>
                <li>CSS</li>
                <li>Python</li>
                <li>Java</li>
                <li>SQL</li>
            `;
        }
        
        document.querySelector('.softskills h3').textContent = 'Soft Skills';
        
        const softSkillsList = document.querySelector('.softskills ul');
        if (softSkillsList) {
            softSkillsList.innerHTML = `
                <li>Communication</li>
                <li>Proactivity</li>
                <li>Teamwork</li>
                <li>Persistence</li>
                <li>Adaptability</li>
            `;
        }
        
        document.querySelector('.certificados h2').textContent = 'Certificates';
        
        const certificadosList = document.querySelector('.certificados ol');
        if (certificadosList) {
            certificadosList.innerHTML = `
                <li>Fundamentals of Graphic Design - Bradesco Foundation;</li>
                <li>Fundamentals of Digital Marketing - Senai;</li>
                <li>Basic Git Course - Cursa;</li>
                <li>IT Essentials 7 - Cisco;</li>
                <li>Introduction to Programming with Python - Santander Open Academy;</li>
                <li>Data Modeling - Bradesco Foundation;</li>
                <li>Implementing Databases - Bradesco Foundation</li>
            `;
        }
        
        document.querySelector('#portfolio h2').textContent = 'Portfolio';
        document.querySelector('.projetos + h4').textContent = 'Click and discover the projects';
        document.querySelector('.adicionar').textContent = 'Add new skill (demo)';
document.querySelector('.apagar').textContent = 'Delete project (demo)';        
        
        document.querySelector('#contact h2').textContent = 'Contact me';
        
        idiomaAtual = 'en';
        console.log('Agora é EN');
    }
});
