(() => {
  const form = document.getElementById("cpi-tool");
  if (!form) return;
  const { earlier, later } = form.elements;
  const result = form.querySelector("output");

  function update() {
    if (!earlier.validity.valid || !later.validity.valid) {
      result.textContent = "두 지수 모두 0.001부터 999999까지 소수점 아래 세 자리 이내로 입력하세요.";
      return;
    }

    // 천분의 일 단위로 바꾼 뒤 증감률을 마지막에 한 번만 반올림한다.
    const a = Math.round(earlier.valueAsNumber * 1000);
    const b = Math.round(later.valueAsNumber * 1000);
    const rate = Math.round(Math.abs(b - a) * 1000 / a) / 10;
    const direction = b > a ? "상승" : "하락";
    const change = a === b ? "변동 없음" : (rate ? rate.toFixed(1) + "%" : "0.05% 미만") + " " + direction;
    result.textContent = earlier.value + " → " + later.value + "  ·  " + change;
  }

  form.addEventListener("input", update);
  form.addEventListener("submit", event => {
    event.preventDefault();
    update();
  });
  for (const button of form.querySelectorAll("button[data-before]")) {
    button.addEventListener("click", () => {
      earlier.value = button.dataset.before;
      later.value = button.dataset.after;
      update();
    });
  }
  form.hidden = false;
  update();
})();
