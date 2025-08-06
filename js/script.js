// Várd meg, hogy betöltődjön a TinyMCE
document.addEventListener('DOMContentLoaded', function() {
  tinymce.init({
    selector: '#my-editor',      // melyik textarea lesz szerkesztő
    height: 300,                 // a szerkesztő magassága
    plugins: [
      'anchor autolink charmap codesample emoticons link lists media',
      'searchreplace table visualblocks wordcount'
    ],
    toolbar: [
      'undo redo | bold italic underline strikethrough',
      'alignleft aligncenter alignright alignjustify',
      'bullist numlist outdent indent | link image media | removeformat'
    ].join(' | '),
    menubar: false
  });

  // Gomb esemény – lekéri és kiírja a tartalmat
  const btn = document.getElementById('get-content');
  btn.addEventListener('click', function() {
    // tinymce.get('my-editor') visszaadja a szerkesztőt
    const tartalom = tinymce.get('my-editor').getContent();
    console.log('Szerkesztő tartalma:', tartalom);
    alert('A tartalom konzolra íródott vagy itt láthatod:\n\n' + tartalom);
  });
});
