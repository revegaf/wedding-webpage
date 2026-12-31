document.addEventListener("DOMContentLoaded", function () {
	// 1. Checklist gating
	const master = document.querySelector("[data-controls-checklist]");
	if (master) {
		const tbody = master.closest("tbody");
		const boxes = tbody
			? tbody.querySelectorAll("input[type='checkbox']")
			: [];

		const syncChecklist = () => {
			boxes.forEach((box) => {
				if (box === master) return;
				box.disabled = !master.checked;
				if (!master.checked) box.checked = false;
			});
		};

		syncChecklist();
		master.addEventListener("change", syncChecklist);
	}

	// 2. Submit gating (works for any form with [data-gates-submit])
	document.querySelectorAll("[data-gates-submit]").forEach((gate) => {
		const form = gate.closest("form");
		const submitBtn = form?.querySelector("input[type='submit'], button[type='submit']");
		if (!submitBtn) return;

		const syncSubmit = () => {
			submitBtn.disabled = !gate.checked;
		};

		syncSubmit();
		gate.addEventListener("change", syncSubmit);
		form.addEventListener("reset", () => setTimeout(syncSubmit, 0));
	});
});