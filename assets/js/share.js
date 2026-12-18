// "Copy link" buttons on the paper cards. The buttons start hidden, so they
// only appear when this script runs; the link beside them always works.
document.querySelectorAll(".pub__copy").forEach(function (button) {
  var label = button.textContent;
  var status = button.parentNode.querySelector(".pub__copied");
  var timer;
  button.hidden = false;
  button.addEventListener("click", function () {
    var copied = navigator.clipboard
      ? navigator.clipboard.writeText(button.dataset.url)
      : Promise.reject();
    copied.then(function () {
      button.textContent = "Copied";
      status.textContent = "Link copied";
      clearTimeout(timer);
      timer = setTimeout(function () {
        button.textContent = label;
        status.textContent = "";
      }, 2000);
    }).catch(function () {
      // Copying was blocked: select the address so it can be copied by hand.
      var link = button.parentNode.querySelector("a");
      window.getSelection().selectAllChildren(link);
    });
  });
});
