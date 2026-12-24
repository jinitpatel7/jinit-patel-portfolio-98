const form = document.querySelector<HTMLFormElement>("#contact-form");

if (form) {
  const button = form.querySelector<HTMLButtonElement>("button[type=submit]")!;
  const sent = document.querySelector<HTMLElement>("#form-sent")!;
  const failed = document.querySelector<HTMLElement>("#form-error")!;
  const label = button.textContent;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    if (data.get("_gotcha")) return;
    button.disabled = true;
    button.textContent = "Sending…";
    failed.hidden = true;
    try {
      const response = await fetch(form.action, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error(`Form service returned ${response.status}`);
      form.reset();
      form.hidden = true;
      sent.hidden = false;
      sent.focus();
    } catch {
      failed.hidden = false;
    } finally {
      button.disabled = false;
      button.textContent = label;
    }
  });

  document.querySelector("#form-again")?.addEventListener("click", () => {
    sent.hidden = true;
    form.hidden = false;
    form.querySelector<HTMLInputElement>("input[name=name]")?.focus();
  });
}
