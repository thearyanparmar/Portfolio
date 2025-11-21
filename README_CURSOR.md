# Custom Cursor Integration

## Installation

1.  **Dependencies**: Ensure you have Tailwind CSS installed. No other heavy libraries are required.
    ```bash
    # Optional: Install clsx if you want to refactor class conditionals
    npm install clsx
    ```

2.  **Files**: Place the generated files in your project:
    - `components/Cursor.tsx`
    - `hooks/usePrefersReducedMotion.ts`

## Usage

1.  **Mount**: Add `<Cursor />` to your root layout (`app/layout.tsx` or `pages/_app.tsx`).
    ```tsx
    import Cursor from '@/components/Cursor';
    
    export default function RootLayout({ children }) {
      return (
        <html>
          <body>
            <Cursor />
            {children}
          </body>
        </html>
      );
    }
    ```

2.  **Hover Effects**: The cursor automatically detects `a` tags and `button` elements. To trigger the hover effect on other elements, add the `data-cursor="hover"` attribute.
    ```jsx
    <div data-cursor="hover">Hover me!</div>
    ```

3.  **Labels**: To show a small text label next to the cursor on hover, add `data-cursor-label="Your Text"`.
    ```jsx
    <div data-cursor="hover" data-cursor-label="View Project">
      Project Card
    </div>
    ```

## Configuration

You can customize the cursor via props:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `particleCount` | `number` | `12` | Number of trail particles. |
| `baseColor` | `string` | `'bg-black dark:bg-white'` | Tailwind classes for default color. |
| `hoverColor` | `string` | `'bg-blue-500'` | Tailwind classes for hover state. |
| `mixBlendMode` | `string` | `'difference'` | CSS mix-blend-mode for contrast. |

## Accessibility & Performance

- **Reduced Motion**: The cursor automatically disables the trail and custom movement if the user has `prefers-reduced-motion: reduce` enabled in their OS settings.
- **Mobile**: The custom cursor is hidden on touch devices (via CSS media queries) to prevent interference with native touch interactions.
- **Performance**: Uses `requestAnimationFrame` and `translate3d` for 60fps+ performance without triggering React re-renders.
