// Ao abrir o arquivo localmente, conservar os valores conferidos no HTML.
if (location.protocol === 'https:' || location.protocol === 'http:') {
  document.querySelectorAll('.quick [data-contar]').forEach(async indicador => {
    try {
      const resposta = await fetch(indicador.closest('a').href);
      if (!resposta.ok) return;
      const pagina = document.createElement('template');
      pagina.innerHTML = await resposta.text();
      const total = pagina.content.querySelectorAll(indicador.dataset.contar).length;
      if (total) indicador.textContent = String(total);
    } catch {
      // Uma falha de conexão mantém a contagem de referência.
    }
  });
}
