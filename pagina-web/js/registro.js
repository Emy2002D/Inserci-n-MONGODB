async function cargarUsuarios() {
  try {
    const res = await fetch('http://localhost:3000/api/usuarios');
    if (!res.ok) throw new Error('Error al cargar');

    const usuarios = await res.json();
    const lista = document.getElementById('lista-usuarios');
    lista.innerHTML = '';

    usuarios.forEach(user => {
      const li = document.createElement('li');
      li.className = 'list-group-item';
      li.textContent = `${user.nombre} (${user.correo}) - ${user.edad} años`;
      lista.appendChild(li);
    });
  } catch (err) {
    alert('❌ Error al cargar usuarios');
  }
}

cargarUsuarios();