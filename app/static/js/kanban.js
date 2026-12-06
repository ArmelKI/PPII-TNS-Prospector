document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".kanban-card");
  const columns = document.querySelectorAll(".kanban-column");
  const notice = document.getElementById("kanban-notice");
  let draggedItem = null;

  cards.forEach((card) => {
    card.addEventListener("dragstart", () => {
      draggedItem = card;
      setTimeout(() => card.classList.add("dragging"), 0);
    });

    card.addEventListener("dragend", () => {
      card.classList.remove("dragging");
      draggedItem = null;
      columns.forEach((column) => column.classList.remove("drag-over"));
    });
  });

  columns.forEach((column) => {
    column.addEventListener("dragover", (event) => {
      if (!draggedItem) return;
      event.preventDefault();
      column.classList.add("drag-over");
    });

    column.addEventListener("dragleave", () => column.classList.remove("drag-over"));

    column.addEventListener("drop", async (event) => {
      event.preventDefault();
      column.classList.remove("drag-over");

      const card = draggedItem;
      if (!card || card.closest(".kanban-column") === column) return;

      const form = card.querySelector(".kanban-status-form");
      const status = column.dataset.statut;
      card.draggable = false;
      const submit = form.querySelector("button");
      submit.disabled = true;
      notice.textContent = "";

      try {
        const response = await fetch(form.action, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id_jalon: card.dataset.id, nouveau_statut: status }),
        });
        if (!response.ok || !(await response.json()).success) throw new Error("Status was not saved");

        column.querySelector(".kanban-list").appendChild(card);
        form.elements.nouveau_statut.value = status;
      } catch {
        notice.textContent = "Le statut n’a pas pu être enregistré. Réessayez.";
      } finally {
        card.draggable = true;
        submit.disabled = false;
      }
    });
  });
});
