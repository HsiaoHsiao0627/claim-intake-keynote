const params =
  typeof window !== 'undefined'
    ? new URLSearchParams(window.location.search)
    : new URLSearchParams();

/**
 * ?print=1 lays every slide out vertically at 1920x1080 for PDF export.
 * It implies static mode, because a printed page cannot animate.
 */
export const PRINT_MODE = params.has('print');

/** ?static=1 renders every build at its final state with no animation. */
export const STATIC_MODE = params.has('static') || PRINT_MODE;
