import { useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router';

const scrollPositions = new Map();

function scrollToPosition(position) {
  window.scrollTo({
    left: position.left,
    top: position.top,
    behavior: 'instant',
  });
}

function scrollToHash(hash) {
  let id = hash.slice(1);

  try {
    id = decodeURIComponent(id);
  } catch {
    // Keep the literal hash when it is not valid encoded text.
  }

  const target = document.getElementById(id);

  if (!target) return;
  if (target instanceof HTMLDetailsElement) target.open = true;

  if (typeof target.scrollIntoView === 'function') {
    target.scrollIntoView();
  } else {
    scrollToPosition({
      left: window.scrollX,
      top: target.getBoundingClientRect().top + window.scrollY,
    });
  }
}

function ScrollToTop({ mainRef }) {
  const location = useLocation();
  const navigationType = useNavigationType();
  const previousLocation = useRef(location);
  const currentLocationKey = useRef(location.key);
  const animationFrame = useRef(null);
  const popstatePending = useRef(false);

  const finishPopstateRestoration = (restorePosition) => {
    if (typeof window.requestAnimationFrame !== 'function') {
      restorePosition?.();
      popstatePending.current = false;
      return;
    }

    animationFrame.current = window.requestAnimationFrame(() => {
      restorePosition?.();
      animationFrame.current = window.requestAnimationFrame(() => {
        animationFrame.current = null;
        popstatePending.current = false;
      });
    });
  };

  useLayoutEffect(() => {
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';

    return () => {
      if (previousRestoration === undefined) {
        delete window.history.scrollRestoration;
      } else {
        window.history.scrollRestoration = previousRestoration;
      }
    };
  }, []);

  useLayoutEffect(() => {
    const saveCurrentPosition = () => {
      const historyKey = window.history.state?.key;
      const activeKey = currentLocationKey.current;
      if (popstatePending.current) return;

      // The browser can update history.state before React commits the matching
      // route. Ignore those transition scroll events until the keys agree.
      if (historyKey !== undefined && historyKey !== activeKey) return;

      scrollPositions.set(activeKey, {
        left: window.scrollX,
        top: window.scrollY,
      });
    };
    const handlePopState = () => {
      // history.state already refers to the destination here, while the
      // viewport can still contain the outgoing route's scroll position.
      popstatePending.current = true;
    };

    saveCurrentPosition();
    window.addEventListener('scroll', saveCurrentPosition, { passive: true });
    // Run before React Router's bubble-phase popstate handler so recording is
    // suspended before it can commit the destination route.
    window.addEventListener('popstate', handlePopState, true);

    return () => {
      window.removeEventListener('scroll', saveCurrentPosition);
      window.removeEventListener('popstate', handlePopState, true);
      saveCurrentPosition();
    };
  }, []);

  useLayoutEffect(() => {
    const previous = previousLocation.current;
    const locationChanged = previous.key !== location.key;
    const routeChanged =
      previous.pathname !== location.pathname || previous.search !== location.search;
    const restoringPopstate = navigationType === 'POP' && popstatePending.current;

    if (locationChanged && !restoringPopstate) {
      popstatePending.current = false;
    }

    if (locationChanged) {
      currentLocationKey.current = location.key;
    }

    if (location.hash) {
      if (typeof window.requestAnimationFrame === 'function') {
        animationFrame.current = window.requestAnimationFrame(() => {
          scrollToHash(location.hash);
          animationFrame.current = null;
          if (restoringPopstate) finishPopstateRestoration();
        });
      } else {
        scrollToHash(location.hash);
        if (restoringPopstate) finishPopstateRestoration();
      }

      if (routeChanged) {
        mainRef.current?.focus({ preventScroll: true });
      }
    } else if (locationChanged) {
      if (navigationType === 'POP') {
        const savedPosition = scrollPositions.get(location.key) ?? { left: 0, top: 0 };
        scrollToPosition(savedPosition);
        if (restoringPopstate) {
          finishPopstateRestoration(() => scrollToPosition(savedPosition));
        }
      } else {
        scrollPositions.set(location.key, { left: 0, top: 0 });
        scrollToPosition({ left: 0, top: 0 });
      }

      if (routeChanged) {
        mainRef.current?.focus({ preventScroll: true });
      }
    }

    previousLocation.current = location;

    return () => {
      if (animationFrame.current !== null) {
        window.cancelAnimationFrame?.(animationFrame.current);
        animationFrame.current = null;
      }
    };
  }, [location, mainRef, navigationType]);

  return null;
}

export default ScrollToTop;
