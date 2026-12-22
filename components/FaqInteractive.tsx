"use client";
import { useEffect } from "react";

const PLUS = '<svg viewBox="0 0 24 24" width="14" height="14" style="display:block" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
const MINUS = '<svg viewBox="0 0 24 24" width="14" height="14" style="display:block" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14"/></svg>';

/** Wires up the static FAQ markup: accordion, search box and topic filter. */
export default function FaqInteractive() {
  useEffect(() => {
    const root = document.querySelector('[data-name="Search and topic controls"]')?.parentElement;
    if (!root) return;
    const input = root.querySelector<HTMLInputElement>("#faq-search");
    const select = root.querySelector<HTMLSelectElement>("#faq-topic");
    const sections = Array.from(root.children).filter(
      (el) => el.querySelector(':scope > [data-name="Topic heading"]')
    ) as HTMLElement[];

    type Card = { el: HTMLElement; q: string; text: string; answer: HTMLElement; toggle: HTMLElement | null };
    const data = sections.map((sec) => {
      const title = sec.querySelector('[data-name="Topic heading"] p')?.textContent?.trim() ?? "";
      const count = sec.querySelector<HTMLElement>('[data-name="Question count"] p');
      const cards: Card[] = Array.from(sec.children)
        .filter((c) => c.querySelector(':scope > [data-name="Question"]'))
        .map((c) => {
          const el = c as HTMLElement;
          const qRow = el.querySelector<HTMLElement>(':scope > [data-name="Question"]')!;
          const answer = el.querySelector<HTMLElement>(':scope > [data-name="Answer"]')!;
          return {
            el, answer,
            q: qRow.textContent?.trim().toLowerCase() ?? "",
            text: (qRow.textContent + " " + answer.textContent).toLowerCase(),
            toggle: qRow.querySelector<HTMLElement>('[data-name="Text"] p'),
          };
        });
      return { sec, title, count, cards };
    });

    const OPEN_BG = ["#edf4ee", "#bed6c9"], CLOSED_BG = ["#f7f9f7", "#dee7e0"];
    const all: Card[] = data.flatMap((d) => d.cards);
    const setOpen = (c: Card, open: boolean, animate = true) => {
      const a = c.answer;
      if (!c.el.dataset.init) {
        c.el.dataset.init = "1";
        a.style.overflow = "hidden";
        c.el.style.transition = "background-color .35s ease, border-color .35s ease, gap .35s ease";
      }
      a.style.transition = animate ? "max-height .35s ease, opacity .3s ease" : "none";
      a.style.display = "";
      if (open) {
        a.style.maxHeight = a.scrollHeight + "px";
        a.style.opacity = "1";
      } else {
        a.style.maxHeight = "0px";
        a.style.opacity = "0";
      }
      c.el.style.gap = open ? "16px" : "0px";
      c.el.style.backgroundColor = (open ? OPEN_BG : CLOSED_BG)[0];
      c.el.style.borderColor = (open ? OPEN_BG : CLOSED_BG)[1];
      if (c.toggle) {
        const t = c.toggle;
        t.innerHTML = open ? MINUS : PLUS;
        t.style.cssText = "display:flex;align-items:center;justify-content:center;width:100%;height:100%;margin:0;line-height:0;font-size:16px";
        const box = t.parentElement as HTMLElement | null;
        if (box) box.style.cssText += ";display:flex;align-items:center;justify-content:center";
      }
      c.el.dataset.open = open ? "1" : "0";
    };
    // only one answer open at a time
    const openOnly = (c: Card | null, animate = true) => all.forEach((x) => setOpen(x, x === c, animate));

    // accordion: first card open, rest closed
    const cleanups: (() => void)[] = [];
    openOnly(all[0] ?? null, false);
    all.forEach((c) => {
      const row = c.el.querySelector<HTMLElement>(':scope > [data-name="Question"]')!;
      row.style.cursor = "pointer";
      const h = () => (c.el.dataset.open === "1" ? setOpen(c, false) : openOnly(c));
      row.addEventListener("click", h);
      cleanups.push(() => row.removeEventListener("click", h));
    });

    // topic dropdown options
    if (select && select.options.length <= 1) {
      data.forEach((d, i) => {
        const o = document.createElement("option");
        o.value = String(i);
        o.textContent = d.title;
        select.appendChild(o);
      });
    }

    // empty state
    let empty = root.querySelector<HTMLElement>("#faq-empty");
    if (!empty) {
      empty = document.createElement("p");
      empty.id = "faq-empty";
      empty.textContent = "No questions match your search. Try different words or choose All topics.";
      empty.className = "font-inter text-[18px] text-[#42594e]";
      empty.style.display = "none";
      root.appendChild(empty);
    }

    const apply = () => {
      const term = (input?.value ?? "").trim().toLowerCase();
      const topic = select?.value ?? "all";
      let total = 0;
      data.forEach((d, i) => {
        let shown = 0;
        d.cards.forEach((c) => {
          const ok = (!term || c.text.includes(term)) && (topic === "all" || topic === String(i));
          c.el.style.display = ok ? "" : "none";
          if (ok) shown++;
        });
        d.sec.style.display = shown ? "" : "none";
        if (d.count) d.count.textContent = `${shown} ${shown === 1 ? "question" : "questions"}`;
        total += shown;
      });
      empty!.style.display = total ? "none" : "";
      if (term) {
        const first = all.find((c) => c.el.style.display !== "none") ?? null;
        openOnly(first);
      }
    };
    input?.addEventListener("input", apply);
    select?.addEventListener("change", apply);
    return () => {
      cleanups.forEach((f) => f());
      input?.removeEventListener("input", apply);
      select?.removeEventListener("change", apply);
    };
  }, []);
  return null;
}
