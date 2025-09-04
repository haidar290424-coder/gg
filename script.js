document.getElementById('myForm').addEventListener('submit', function(event) {
  let name = document.getElementById('name').value;
  let email = document.getElementById('email').value;

  if (name === '' || email === '') {
    alert('Harap isi semua field!');
    event.preventDefault(); // Mencegah form dari submit
  } else {
    alert('Formulir berhasil di-submit!');
  }
});
