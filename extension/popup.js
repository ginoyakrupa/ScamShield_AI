const $ = id => document.getElementById(id);
chrome.tabs.query({ active: true, currentWindow: true }, async ([tab]) => {
  if (!/^https?:/.test(tab.url || "")) {
    $("status").textContent = "This page cannot be checked. Open a website.";
    return;
  }
  try {
    const res = await fetch("http://127.0.0.1:5000/check", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: tab.url })
    });
    const r = await res.json();
    if (!res.ok) throw Error(r.error);
    $("status").textContent = r.host;
    $("result").hidden = false;
    $("score").textContent = r.safe + "% safe";
    $("score").style.color = { SAFE: "#4ade80", CAUTION: "#fbbf24", DANGER: "#ff6b74" }[r.verdict];
    $("safe").textContent = r.safe + "%";
    $("risk").textContent = r.danger + "%";
    $("verdict").textContent = r.verdict;
    if (r.original) {
      $("fake").hidden = false;
      $("fake").textContent = `Possibly fake: ${r.host}. Original site: ${r.original}`;
    }
    $("advice").textContent = "Can you use it? " + r.advice;
    if (r.original_url) $("orig").replaceChildren(Object.assign(document.createElement("a"), { href: r.original_url, textContent: r.original_url, target: "_blank", rel: "noreferrer" }));
    else $("orig").textContent = "Not known. We have no verified record for this site.";
    $("checks").replaceChildren(...r.checks.map(([t, ok]) => Object.assign(document.createElement("li"), { textContent: (ok ? "✅ " : "❌ ") + t })));
    $("ai").textContent = `AI model risk score: ${r.ai_score}% (final result also uses safety rules)`;
    const text = ["ScamShield AI report", `Date: ${new Date().toLocaleString()}`, `URL: ${r.url}`,
      `Safe: ${r.safe}%`, `Danger: ${r.danger}%`, `AI model risk score: ${r.ai_score}%`, `Result: ${r.verdict}`,
      `Advice: ${r.advice}`, `Original website: ${r.original_url || "Not known"}`, "", "Details:",
      ...r.checks.map(([t, ok]) => `- ${t}: ${ok ? "Yes" : "No"}`), "", "Why:", ...r.reasons.map(t => "- " + t),
      "", "This is an estimate, not a guarantee."].join("\n");
    $("download").href = "data:text/plain;charset=utf-8," + encodeURIComponent(text);
    $("reasons").replaceChildren(...r.reasons.map(t => Object.assign(document.createElement("li"), { textContent: t })));
  } catch {
    $("status").textContent = "Server is off or the URL could not be checked. Run python app.py.";
  }
});
