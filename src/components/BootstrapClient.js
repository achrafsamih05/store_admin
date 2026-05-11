'use client';

import { useEffect } from 'react';

/**
 * Loads Bootstrap's JS bundle (needed for dropdown, offcanvas, modal, etc.)
 * on the client only. Import once in the root layout.
 */
export default function BootstrapClient() {
  useEffect(() => {
    import('bootstrap/dist/js/bootstrap.bundle.min.js');
  }, []);
  return null;
}
