(function() {
  let dataAtual = new Date();
  const feriados = {
    '1-1': 'Ano Novo',
    '25-12': 'Natal',
    '7-9': 'Independência do Brasil',
    '15-11': 'Proclamação da República',
    '1-5': 'Dia do Trabalho',
    '12-10': 'Nossa Senhora Aparecida',
    '2-11': 'Finados'
  };

  let lembretes = JSON.parse(localStorage.getItem('lembretes')) || {};

  // Elementos do DOM
  const mesAnoEl = document.getElementById('mes-ano');
  const diasTbody = document.getElementById('dias-calendario');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const lembreteModal = document.getElementById('lembreteModal');
  const lembreteInput = document.getElementById('lembreteInput');
  const btnExcluir = document.getElementById('btnExcluir');
  const toastEl = document.getElementById('toast');

  function getNomeMes(mes) {
    const nomes = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
                   'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
    return nomes[mes];
  }

  function renderCalendario() {
    const mes = dataAtual.getMonth();
    const ano = dataAtual.getFullYear();
    const hoje = new Date();

    mesAnoEl.textContent = `${getNomeMes(mes)} ${ano}`;
    diasTbody.innerHTML = '';

    const primeiroDia = new Date(ano, mes, 1).getDay();
    const diasNoMes = new Date(ano, mes + 1, 0).getDate();

    let linha = document.createElement('tr');

    for (let i = 0; i < primeiroDia; i++) {
      linha.appendChild(document.createElement('td'));
    }

    for (let dia = 1; dia <= diasNoMes; dia++) {
      if (linha.children.length === 7) {
        diasTbody.appendChild(linha);
        linha = document.createElement('tr');
      }

      const td = document.createElement('td');
      td.textContent = dia;

      const data = `${dia}-${mes + 1}-${ano}`;
      td.onclick = () => abrirModal(data);

      if (lembretes[data]) {
        td.classList.add('tem-lembrete');
      }

      if (`${dia}-${mes + 1}` in feriados) {
        td.classList.add('feriado');
        td.setAttribute('data-feriado', feriados[`${dia}-${mes + 1}`]);
      }

      const diaSemana = new Date(ano, mes, dia).getDay();
      if (diaSemana === 0 || diaSemana === 6) {
        td.classList.add('fim-de-semana');
      }

      if (dia === hoje.getDate() && mes === hoje.getMonth() && ano === hoje.getFullYear()) {
        td.classList.add('dia-atual');
      }

      linha.appendChild(td);
    }

    if (linha.children.length > 0) diasTbody.appendChild(linha);
  }

  function mudarMes(valor) {
    dataAtual.setMonth(dataAtual.getMonth() + valor);
    renderCalendario();
  }

  function abrirModal(data) {
    modalBackdrop.classList.add('visivel');
    lembreteModal.classList.add('visivel');

    lembreteInput.dataset.date = data;
    lembreteInput.value = lembretes[data] || '';

    if (lembretes[data]) {
      btnExcluir.style.display = 'inline-block';
    } else {
      btnExcluir.style.display = 'none';
    }
  }

  function fecharModal() {
    modalBackdrop.classList.remove('visivel');
    lembreteModal.classList.remove('visivel');
  }

  function salvarLembrete() {
    const data = lembreteInput.dataset.date;
    const texto = lembreteInput.value.trim();
    if (texto) {
      lembretes[data] = texto;
      mostrarToast('Lembrete salvo com sucesso!');
    } else {
      delete lembretes[data];
      mostrarToast('Lembrete removido.');
    }
    localStorage.setItem('lembretes', JSON.stringify(lembretes));
    fecharModal();
    renderCalendario();
  }

  function excluirLembrete() {
    const data = lembreteInput.dataset.date;
    delete lembretes[data];
    localStorage.setItem('lembretes', JSON.stringify(lembretes));
    mostrarToast('Lembrete excluído com sucesso!');
    fecharModal();
    renderCalendario();
  }

  function alternarModoEscuro() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('modoEscuro', document.body.classList.contains('dark-mode'));
  }

  function mostrarToast(mensagem) {
      toastEl.textContent = mensagem;
      toastEl.className = "toast show";
      setTimeout(() => {
          toastEl.className = toastEl.className.replace("show", "");
      }, 3000);
  }

  // Expor funções para o escopo global para serem acessíveis pelo HTML (onclick)
  window.mudarMes = mudarMes;
  window.abrirModal = abrirModal;
  window.fecharModal = fecharModal;
  window.salvarLembrete = salvarLembrete;
  window.excluirLembrete = excluirLembrete;
  window.alternarModoEscuro = alternarModoEscuro;

  // Event listener para carregar o calendário
  window.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('modoEscuro') === 'true') {
      document.body.classList.add('dark-mode');
    }
    renderCalendario();
  });
})();
