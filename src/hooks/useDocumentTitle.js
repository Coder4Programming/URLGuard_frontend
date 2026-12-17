import { useEffect } from 'react';

/**
 * Updates the browser document title and optional meta description on route transitions.
 */
export function useDocumentTitle(title, description) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title ? `${title} | URLGuard` : 'URLGuard — Think Before You Click';

    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (meta) {
        meta.setAttribute('content', description);
      }
    }

    return () => {
      document.title = previousTitle;
    };
  }, [title, description]);
}
