// SPA Hash Router with page transitions
export type RouteHandler = () => string;

const routes: Record<string, RouteHandler> = {};
let currentRoute = '';

export function registerRoute(path: string, handler: RouteHandler) {
  routes[path] = handler;
}

export function navigate(path: string) {
  window.location.hash = path;
}

export function getCurrentRoute(): string {
  return currentRoute;
}

export function initRouter(defaultRoute: string = 'home') {
  const handleRoute = () => {
    const hash = window.location.hash.slice(1) || defaultRoute;
    currentRoute = hash;

    const container = document.getElementById('page-container');
    if (!container) return;

    const handler = routes[hash];
    if (handler) {
      container.style.opacity = '0';
      container.style.transform = 'translateY(10px)';

      setTimeout(() => {
        container.innerHTML = handler();
        container.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';

        // Update nav
        document.querySelectorAll('.nav-btn').forEach(btn => {
          const route = btn.getAttribute('data-route');
          btn.classList.toggle('active', route === hash);
        });

        // Show/hide nav
        const nav = document.getElementById('bottom-nav');
        if (nav) {
          nav.classList.toggle('hidden', hash === 'landing' || hash === 'language' || hash === 'profile' || hash === 'gdpr');
        }

        // Dispatch event for page scripts
        window.dispatchEvent(new CustomEvent('page-loaded', { detail: { route: hash } }));
      }, 150);
    }
  };

  window.addEventListener('hashchange', handleRoute);

  // Nav click handler
  document.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest('.nav-btn');
    if (btn) {
      const route = btn.getAttribute('data-route');
      if (route) navigate(route);
    }
  });

  handleRoute();
}
