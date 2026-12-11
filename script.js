document.addEventListener('DOMContentLoaded', () => {

  const page2 = document.getElementById('page2');
  const buttonForPage2 = document.getElementById('buttonforpage2');
  const page2CloseBtn = document.getElementById('page2close');

  buttonForPage2.addEventListener('click', () => {
    const isCollapsed = page2.classList.contains('collapsed');

    if (isCollapsed) {
      page2.classList.remove('collapsed');
      setTimeout(() => {
        page2.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 150);
    } else {
      page2.classList.add('collapsed');
    }
  });

  page2CloseBtn.addEventListener('click', () => {
    page2.classList.add('collapsed');
  });


  const countdownEl = document.getElementById('onethousandminusseven');
  if (countdownEl) {
    const lines = [];
    for (let i = 0; i < 4; i++) {
      lines.push('1000-7 1000-7');
    }
    countdownEl.innerHTML = lines.join('<br>');
  }


  const numbers645El = document.getElementById('sixfortyfives');
  if (numbers645El) {
    const lines = [];
    for (let i = 0; i < 5; i++) {
      if (i === 1) {
        lines.push('<span class="redtext">645</span> 645 645 645');
      } else {
        lines.push('645 645 645 645');
      }
    }
    numbers645El.innerHTML = lines.join('<br>');
  }
});