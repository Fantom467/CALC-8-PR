function calculate() {
  var a = document.getElementById("a").value;
  var b = document.getElementById("b").value;
  var op = document.getElementById("op").value;

  var errorEl = document.getElementById("error");
  var resultEl = document.getElementById("result");
  errorEl.textContent = "";

  var x = Number(a);
  var y = Number(b);
  var r;

  if (op === "add") {
    r = x + y;
  } else if (op === "sub") {
    r = x - y;
  } else if (op === "mul") {
    r = x * y;
  } else {
    r = x / y;
  }

  resultEl.textContent = "Результат: " + r;
}

document.getElementById("calc-form").addEventListener("submit", function (event) {
  event.preventDefault(); // не отправлять форму и не перезагружать страницу
  calculate();
});
