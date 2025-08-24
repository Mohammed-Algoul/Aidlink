
const btnS = document.getElementById('submitbtn');
const tableBodyS = document.querySelector('#mytable tbody');
let idx = parseInt(localStorage.getItem('submit_index') || '1', 10);

function addRowS({username, phone, organization, aidType, link, description}){
  const tr = document.createElement('tr');
  const linkHTML = `<a href="${link}" target="_blank" rel="noopener">${link}</a>`;
  tr.innerHTML = `<td>${idx}</td><td>${username}</td><td>${phone}</td><td>${organization}</td><td>${aidType}</td><td>${linkHTML}</td><td>${description || ''}</td>`;
  tableBodyS.appendChild(tr);
  idx++;
  localStorage.setItem('submit_index', idx.toString());
}

function saveRowS(data){
  const list = JSON.parse(localStorage.getItem('submit_rows') || '[]');
  list.push(data);
  localStorage.setItem('submit_rows', JSON.stringify(list));
}

function loadRowsS(){
  const list = JSON.parse(localStorage.getItem('submit_rows') || '[]');
  list.forEach(addRowS);
}

document.addEventListener('DOMContentLoaded', loadRowsS);

if(btnS){
  btnS.addEventListener('click', (event) => {
    event.preventDefault();
    const username = document.getElementById('username').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const organization = document.getElementById('organization').value.trim();
    const aidType = document.getElementById('aidType').selectedOptions[0]?.text || '';
    const link = document.getElementById('link').value.trim();
    const description = document.getElementById('description').value.trim();
    if(!username || !phone || !organization || !aidType || !link){
      alert('رجاءً أكمل البيانات المطلوبة.');
      return;
    }
    addRowS({username, phone, organization, aidType, link, description});
    saveRowS({username, phone, organization, aidType, link, description});
    document.getElementById('submitForm')?.reset();
  });
}
