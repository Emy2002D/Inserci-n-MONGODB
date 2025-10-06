async function cargarUsuarios() {
  const lista = document.getElementById('lista-usuarios');
  if (!lista) return; // ← evita el error si el elemento no existe

  try {
    const res = await fetch('http://localhost:3000/api/usuarios');
    if (!res.ok) throw new Error('Error al cargar');

    const usuarios = await res.json();
    lista.innerHTML = '';

    usuarios.forEach(user => {
      const li = document.createElement('li');
      li.className = 'list-group-item';
      li.textContent = `${user.nombre} (${user.correo}) - ${user.edad} años`;
      lista.appendChild(li);
    });
  } catch (err) {
    console.error('❌ Error al cargar usuarios:', err);
    alert('❌ Error al cargar usuarios');
  }
}

cargarUsuarios();