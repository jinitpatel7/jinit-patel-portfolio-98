const wide = matchMedia("(min-width: 960px)");

document.querySelectorAll<HTMLElement>("[data-roles]").forEach((list) => {
  const buttons = [...list.querySelectorAll<HTMLButtonElement>(".role")];
  const set = (button: HTMLButtonElement, open: boolean) => {
    button.setAttribute("aria-expanded", String(open));
    document.getElementById(button.getAttribute("aria-controls")!)!.toggleAttribute("data-open", open);
  };
  const select = (button: HTMLButtonElement) => buttons.forEach((other) => set(other, other === button));

  buttons.forEach((button) =>
    button.addEventListener("click", () => {
      // The desktop panel always shows one role. On phones, each role opens and closes on its own.
      if (wide.matches) select(button);
      else set(button, button.getAttribute("aria-expanded") !== "true");
    }),
  );
  wide.addEventListener("change", () => {
    if (wide.matches) select(buttons.find((button) => button.getAttribute("aria-expanded") === "true") ?? buttons[0]!);
  });

  const fromHash = () => {
    const button = buttons.find((item) => item.parentElement!.id === location.hash.slice(1));
    if (!button) return;
    select(button);
    button.scrollIntoView({ block: wide.matches ? "center" : "start" });
  };
  window.addEventListener("hashchange", fromHash);
  fromHash();
});
