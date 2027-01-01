// Version B — 光學編輯室
(function () {
  var form = document.getElementById('cform');
  var msg = document.getElementById('formmsg');
  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (!form.name.value.trim() || !form.phone.value.trim()) {
        msg.textContent = '請填寫姓名與聯絡電話。';
        return;
      }
      msg.textContent = '此為展示版表單，尚未連接後台；請以電話 04-2471-7580 與我們聯絡。';
    });
  }
  var y = document.getElementById('y');
  if (y) y.textContent = new Date().getFullYear();
})();
