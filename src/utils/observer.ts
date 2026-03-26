import { Accessor, onCleanup } from "solid-js";

// The Intersection Callback logic
export const onIntersect = (entry: IntersectionObserverEntry, observer: IntersectionObserver) => {
  if (entry.isIntersecting) {
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  }
};

// The Directive Function (addObserver)
export const addObserver = (el: HTMLElement, accessor: Accessor<(entry: IntersectionObserverEntry, observer: IntersectionObserver) => void>) => {
  const callback = accessor();

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => callback(entry, observer));
  }, { threshold: 0.2 }); // 0.2 is often better for mobile scrolling than 0.5

  observer.observe(el);

  // Clean up to prevent memory leaks
  onCleanup(() => observer.disconnect());
};