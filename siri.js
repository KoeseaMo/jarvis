document.querySelectorAll(".kopieren").forEach((k) => {
  k.addEventListener("click", async () => {
    const text = document.getElementById(k.dataset.ziel).textContent;
    try {
      await navigator.clipboard.writeText(text);
      k.textContent = "Kopiert ✓";
    } catch {
      const r = document.createRange();
      r.selectNodeContents(document.getElementById(k.dataset.ziel));
      const s = getSelection(); s.removeAllRanges(); s.addRange(r);
      k.textContent = "Markiert – jetzt Kopieren tippen";
    }
    setTimeout(() => { k.textContent = "Text kopieren"; }, 2500);
  });
});
