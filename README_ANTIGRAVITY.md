# Antigravity Feature

This feature adds a "lift + floating particles" interaction to the portfolio site. It includes a visual lift of the page content and a particle system that reacts to user interaction.

## Integration

The feature is integrated into the root layout (`app/layout.tsx`) and uses a global style definition (`styles/globals.css`).

### Components

- `components/Antigravity.tsx`: The core component handling the canvas, particle system, and interaction logic.
- `hooks/usePrefersReducedMotion.ts`: A hook to respect the user's motion preferences.

### Setup

1.  **Layout**: Ensure `app/layout.tsx` wraps the content in `<div id="ag-root">` and includes `<Antigravity />`.
2.  **Styles**: Ensure `styles/globals.css` is imported and contains the `#ag-root` and `.ag-active` styles.

## Usage

-   **Toggle**: Click the floating button in the bottom-right corner or press the **'G'** key to toggle the effect.
-   **Interaction**: When active, clicking or tapping anywhere on the screen spawns particles and triggers a "pulse" lift effect.
-   **Ambient**: Particles are emitted ambiently from the left side.

## Configuration

The `Antigravity` component accepts the following props:

-   `particleCount` (number, default: 100): Max number of particles (approximate control via logic).
-   `intensity` (number, default: 1): Multiplier for particle spawn rate and burst size.

## Accessibility

-   **Reduced Motion**: The feature automatically disables itself if the user has `prefers-reduced-motion: reduce` enabled in their OS settings.
-   **Keyboard**: The toggle button is focusable and the feature can be toggled via the 'G' key.
-   **ARIA**: The canvas is hidden from screen readers (`aria-hidden="true"`), and the toggle button has appropriate `aria-label` and `aria-pressed` attributes.

## Testing

Run the tests to verify functionality:

```bash
npm test tests/Antigravity.test.tsx
```
