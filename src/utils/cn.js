/**
 * Simple classnames helper for conditional classes
 */
export function cn(...args) {
  return args.filter(Boolean).join(' ');
}
