// Allow single skill selection
const skillBoxes = document.querySelectorAll('.skill-box');
let selectedSkill = null;

skillBoxes.forEach(box => {
  box.addEventListener('click', () => {
    if (selectedSkill) {
      selectedSkill.classList.remove('selected');
    }
    box.classList.add('selected');
    selectedSkill = box;
  });
});

// Allow single duration selection
const durationBoxes = document.querySelectorAll('.duration-box');
let selectedDuration = null;

durationBoxes.forEach(box => {
  box.addEventListener('click', () => {
    if (selectedDuration) {
      selectedDuration.classList.remove('selected');
    }
    box.classList.add('selected');
    selectedDuration = box;
  });
});

// Handle Start Interview button click
const startButton = document.querySelector('button');

startButton.addEventListener('click', () => {
  if (selectedSkill && selectedDuration) {
    const skill = selectedSkill.textContent;
    const duration = selectedDuration.textContent;
    alert(`Starting interview for:\n\nSkill: ${skill}\nDuration: ${duration}`);
    
    // You can redirect to the interview page here
    // window.location.href = 'interview.html';
  } else {
    alert('Please select a skill and duration first!');
  }
});

// FAQ toggle logic
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', function() {
    const item = btn.closest('.faq-item');
    item.classList.toggle('open');
    // Optionally close others:
    document.querySelectorAll('.faq-item').forEach(other => {
      if (other !== item) other.classList.remove('open');
    });
  });
});