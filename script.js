// Modal para janela flutuante do botão de "mais informações"
document.addEventListener('DOMContentLoaded', function() {
  const modal = document.getElementById('modalInformacoes');
  const btnInfo = document.querySelector('.botao-informacoes');
  const spanFechar = document.querySelector('.fechar-modal');
  
  // Abre o modal ao clicar no botão
  btnInfo.addEventListener('click', function(e) {
    e.preventDefault();
    modal.style.display = 'block';
  });
  
  // Fecha o modal ao clicar no X
  spanFechar.addEventListener('click', function() {
    modal.style.display = 'none';
  });
});



// Destacar dia atual na tabela de horários
document.addEventListener('DOMContentLoaded', function() {
    const diasSemana = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
    const hoje = new Date().getDay(); 
    
    const celulas = document.querySelectorAll('.horario-funcionamento td');
    
    celulas.forEach(celula => {
        if (diasSemana[hoje] === celula.textContent.trim()) {
            celula.classList.add('dia-atual');
            if (celula.nextElementSibling) {
                celula.nextElementSibling.classList.add('dia-atual');
            }
        }
    });
});

// Mostrar/ocultar botão quando rolar a página
window.addEventListener('scroll', function() {
    const btnTopo = document.getElementById('btnTopo');
    if (window.pageYOffset > 300) {
        btnTopo.classList.add('visivel');
    } else {
        btnTopo.classList.remove('visivel');
    }
});

document.getElementById('btnTopo').addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});