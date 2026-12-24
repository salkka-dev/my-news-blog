(() => {
  const finder = document.getElementById("term-finder");
  const input = document.getElementById("term-query");
  const count = document.getElementById("term-count");
  const normalize = text => text.normalize("NFC").toLowerCase().replace(/[^a-z가-힣0-9]/g, "");
  const rows = Array.from(document.querySelectorAll("#terms li"), el => ({
    el, text: normalize(el.dataset.terms + " " + el.textContent)
  }));
  function update() {
    const q = normalize(input.value);
    let shown = 0;
    for (const row of rows) {
      row.el.hidden = !row.text.includes(q);
      if (!row.el.hidden) shown++;
    }
    count.textContent = shown ? `전체 ${rows.length}개 중 ${shown}개 표시` : "일치하는 용어가 없습니다. 단어를 줄이거나 약어로 검색해 보세요.";
  }
  input.addEventListener("input", update);
  document.getElementById("clear-query").addEventListener("click", () => {
    input.value = "";
    update();
    input.focus();
  });
  finder.hidden = false;
  window.addEventListener("pageshow", update);
  update();
})();
