function loginUser(){
  const user = (document.getElementById('user')||{}).value?.trim().toLowerCase();
  const pass = (document.getElementById('pass')||{}).value||'';
  const creds = {
    ceo:'ceo123',
    sales:'sales123',
    inventory:'inv123',
    marketing:'mkt123',
    operations:'ops123'
  };
  if(!user || !pass){ alert('Enter username & password'); return; }
  if(creds[user] && creds[user]===pass){
    sessionStorage.setItem('tf_user', user);
    // role same as user for this simple flow
    window.location.href = `${user}_dashboard.html`;
  } else {
    alert('Invalid credentials');
  }
}

function checkAuth(allowedRoles){
  const u = sessionStorage.getItem('tf_user');
  if(!u) return false;
  return allowedRoles.includes(u);
}

function doLogout(){
  sessionStorage.clear();
  window.location.href = 'index.html';
}
