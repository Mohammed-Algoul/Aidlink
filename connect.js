
const btn = document.getElementById('submitbtn');
const tableBody = document.querySelector('#mytable tbody');
let index = parseInt(localStorage.getItem('contact_index') || '1', 10);

function addRow({name, email, type, message}){
  const tr = document.createElement('tr');
  tr.innerHTML = `<td>${index}</td><td>${name}</td><td>${email}</td><td>${type}</td><td>${message}</td>`;
  tableBody.appendChild(tr);
  index++;
  localStorage.setItem('contact_index', index.toString());
}

function saveMessage(data){
  const list = JSON.parse(localStorage.getItem('contact_msgs') || '[]');
  list.push(data);
  localStorage.setItem('contact_msgs', JSON.stringify(list));
}

function loadMessages(){
  const list = JSON.parse(localStorage.getItem('contact_msgs') || '[]');
  list.forEach(addRow);
}

document.addEventListener('DOMContentLoaded', loadMessages);

if(btn){
  btn.addEventListener('click', (event) => {
    event.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const type = document.getElementById('type').selectedOptions[0]?.text || '';
    const message = document.getElementById('message').value.trim();

    if(!name || !email || !type || !message){
      alert('رجاءً أكمل جميع الحقول.');
      return;
    }
    addRow({name,email,type,message});
    saveMessage({name,email,type,message});
    document.getElementById('contactForm')?.reset();
    // Simple toast
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = 'تم إرسال رسالتك بنجاح.';
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
  });
}
