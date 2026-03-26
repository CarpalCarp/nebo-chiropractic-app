export type ObserverCallback = (entry: IntersectionObserverEntry, observer: IntersectionObserver) => void;

declare module 'solid-js' {
  namespace JSX {
    interface Directives {
      addObserver: ObserverCallback;
    }
  }
}