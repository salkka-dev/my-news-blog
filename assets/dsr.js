(() => {
  const box = document.querySelector(".dsr-case");
  if (!box) return;
  const output = box.querySelector("output");
  const stress = box.dataset.case === "stress";
  const read = id => box.querySelector("#case-" + id).value;

  // 금융위원회 2026-12-10 자료 표 1·2의 당시 기준, 30년 만기와 5년 고정·주기 예시.
  const terms = {
    metro: { rate: 3, base: 100, variable: 100, mixed: 80, periodic: 40 },
    local: { rate: 1.5, base: 50, variable: 100, mixed: 60, periodic: 30 }
  };
  const principal = 300000000;
  const years = 30;
  const contract = 4.5;
  const fmt = (n, digits = 0) => n.toLocaleString("ko-KR", { maximumFractionDigits: digits });
  function paymentFactor(annualRate) {
    const monthlyRate = annualRate / 1200;
    return monthlyRate / (1 - (1 + monthlyRate) ** (-years * 12));
  }

  function update() {
    const income = (stress ? 6000 : Number(read("income"))) * 10000;
    const existing = (stress ? 520 : Number(read("debt"))) * 10000;
    const inputs = stress ? terms[read("region")] : null;
    const type = stress ? inputs[read("type")] : 0;
    const extra = stress ? inputs.rate * inputs.base * type / 10000 : 0;
    const rate = contract + extra;
    const factor = paymentFactor(rate);
    const monthly = principal * factor;
    const annual = monthly * 12 + existing;
    const ratio = annual / income * 100;
    const maxAnnual = income * 0.40;
    const limit = Math.max(0, maxAnnual - existing) / (12 * factor);
    const lines = [];
    if (stress) {
      lines.push(
        ["심사에 더한 폭", fmt(inputs.rate, 1) + "%p × " + inputs.base + "% × " + type + "% = " + fmt(extra, 3) + "%p"],
        ["약정 금리 기준 월 원리금", "연 4.5% · " + fmt(principal * paymentFactor(contract)) + "원"],
        ["심사 금리 기준 월 원리금", "연 " + fmt(rate, 3) + "% · " + fmt(monthly) + "원"]
      );
    } else {
      lines.push(
        ["새 주택담보대출 월 원리금", fmt(monthly) + "원"],
        ["기존 대출의 연간 원리금", fmt(existing) + "원"]
      );
    }
    lines.push(
      ["전체 연간 원리금", fmt(annual) + "원"],
      ["DSR", ratio.toFixed(1) + "%"],
      ["연소득 40%와의 차이", "연 " + fmt(Math.abs(maxAnnual - annual)) + "원 " + (annual > maxAnnual ? "초과" : "남음")],
      ["DSR 40%로 역산한 주담대 원금", "약 " + fmt(limit / 10000) + "만 원"]
    );
    output.replaceChildren(...lines.map(([label, value]) => {
      const row = document.createElement("span");
      const result = document.createElement("strong");
      result.textContent = value;
      row.append(label + " ", result);
      return row;
    }));
  }

  box.addEventListener("change", update);
  update();
  box.hidden = false;
})();
