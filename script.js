document.addEventListener('DOMContentLoaded', () => {
  const checkboxes = document.querySelectorAll('input[type="checkbox"]');

  checkboxes.forEach(cb => {
    const key = `day${cb.dataset.day}-block${cb.dataset.block}`;
    cb.checked = localStorage.getItem(key) === 'true';
    toggleCompleted(cb);

    cb.addEventListener('change', () => {
      localStorage.setItem(key, cb.checked);
      toggleCompleted(cb);
      updateProgress();
    });
  });

  function toggleCompleted(cb) {
    if (cb.checked) {
      cb.parentElement.classList.add('completed');
    } else {
      cb.parentElement.classList.remove('completed');
    }
  }

  function updateProgress() {
    const total = checkboxes.length;
    const completed = document.querySelectorAll('input[type="checkbox"]:checked').length;
    const percent = Math.round((completed / total) * 100);
    const bar = document.getElementById('progressBar');
    bar.style.width = percent + '%';
    bar.textContent = percent + '%';
  }

  updateProgress();
});
