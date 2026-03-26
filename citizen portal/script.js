function switchTab(id) {
  const ids = ['lodge', 'track', 'services'];
  document.querySelectorAll('.tab').forEach((t, i) => {
    t.classList.toggle('active', ids[i] === id);
  });
  document.querySelectorAll('.section').forEach(s => {
    s.classList.toggle('active', s.id === id);
  });
}

function submitComplaint() {
  const ref = 'REF-2024-' + Math.floor(1000 + Math.random() * 9000);
  const successBox = document.getElementById('success');
  const refNum = document.getElementById('refnum');
  successBox.style.display = 'block';
  refNum.textContent = 'Reference number: ' + ref + ' — We will respond within 5 business days.';
}