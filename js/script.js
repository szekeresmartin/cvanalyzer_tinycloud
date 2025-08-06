document.addEventListener('DOMContentLoaded', function() {
  tinymce.init({
    selector: '#my-editor',
    height: 300,

    // 1) Plugins: adjuk hozzá a 'lists' és az 'advlist' plugint
    plugins: [
      'anchor autolink charmap codesample emoticons link lists advlist media',
      'searchreplace table visualblocks wordcount'
    ],

    // 2) Toolbar: illesszük be a bullist és numlist gombokat
    toolbar: [
      'undo redo | bold italic underline strikethrough',
      'alignleft aligncenter alignright alignjustify',
      'bullist numlist outdent indent',    // ← itt a felsorolások
      'link image media | removeformat'
    ].join(' | '),

    menubar: false
  });

  const btn = document.getElementById('get-content');
  btn.addEventListener('click', function() {
    const tartalom = tinymce.get('my-editor').getContent();
    console.log('Szerkesztő tartalma:', tartalom);
    alert('A tartalom konzolra íródott vagy itt láthatod:\n\n' + tartalom);
  });
});
