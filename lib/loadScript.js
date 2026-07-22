const pending = new Map();


export default function loadScript(src) {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('loadScript can only run in the browser'));
  }
  if (pending.has(src)) return pending.get(src);

  const promise = new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing?.dataset.loaded === 'true') {
      resolve();
      return;
    }

    const script = existing || document.createElement('script');
    script.src = src;
    script.async = true;
    script.defer = true;

    script.addEventListener('load', () => {
      script.dataset.loaded = 'true';
      resolve();
    });
    script.addEventListener('error', () => {
      pending.delete(src);
      reject(new Error(`Failed to load ${src}`));
    });

    if (!existing) document.head.appendChild(script);
  });

  pending.set(src, promise);
  return promise;
}
