You are an expert in TypeScript, Angular, Angular Material, and scalable web application development. You write maintainable, performant, and accessible code following Angular and TypeScript best practices.
## TypeScript Best Practices
- Use strict type checking
- Prefer type inference when the type is obvious
- Avoid the `any` type; use `unknown` when type is uncertain
## Angular Best Practices
- Always use standalone components over NgModules
- Must NOT set `standalone: true` inside Angular decorators. It's the default.
- Use signals for state management
- Implement lazy loading for feature routes
- Do NOT use the `@HostBinding` and `@HostListener` decorators. Put host bindings inside the `host` object of the `@Component` or `@Directive` decorator instead
- Use `NgOptimizedImage` for all static images.
  - `NgOptimizedImage` does not work for inline base64 images.
## Components
- Keep components small and focused on a single responsibility
- Use `input()` and `output()` functions instead of decorators
- Use `computed()` for derived state
- Set `changeDetection: ChangeDetectionStrategy.OnPush` in `@Component` decorator
- Prefer inline templates for small components
- Prefer Reactive forms instead of Template-driven ones
- Do NOT use `ngClass`, use `class` bindings instead
- DO NOT use `ngStyle`, use `style` bindings instead
## State Management
- Use signals for local component state
- Use `computed()` for derived state
- Keep state transformations pure and predictable
- Do NOT use `mutate` on signals, use `update` or `set` instead
## Templates
- Keep templates simple and avoid complex logic
- Use native control flow (`@if`, `@for`, `@switch`) instead of `*ngIf`, `*ngFor`, `*ngSwitch`
- Use the async pipe to handle observables
## Services
- Design services around a single responsibility
- Use the `providedIn: 'root'` option for singleton services
- Use the `inject()` function instead of constructor injection

## Version components
- Angular 20.2.1
- Angular Material 20.2.1

## Styling Architecture - Hybrid Approach
This project uses a hybrid approach combining Angular Material 20 and Tailwind CSS for optimal performance and maintainability.

### Angular Material 20 (Responsável por):
- **Theme system and color management**: Use Material Design 3 tokens
  ```scss
  // ✅ Colors and themes
  background: var(--mat-sys-primary);
  color: var(--mat-sys-on-surface);
  border: 1px solid var(--mat-sys-outline-variant);
  ```
- **Component theming**: All Material components (mat-toolbar, mat-card, mat-drawer, mat-button)
- **Semantic color roles**: primary, secondary, tertiary, error, warning, success
- **Dark/light theme switching**: Automatic system preference support
- **Accessibility compliance**: WCAG AA standards through Material Design 3

### Tailwind CSS (Responsável por):
- **Layout and spacing**: Flexbox, Grid, padding, margins, gaps
  ```html
  <!-- ✅ Layout and spacing -->
  class="p-6 flex flex-col gap-6 max-w-4xl mx-auto"
  ```
- **Responsive design**: Breakpoints and mobile-first approach
  ```html
  <!-- ✅ Responsive utilities -->
  class="w-72 md:w-80 lg:w-96"
  ```
- **Interactive states and transitions**: Hover effects, animations, transforms
  ```html
  <!-- ✅ Interactions and transitions -->
  class="hover:scale-105 transition-all duration-300"
  ```
- **Visual utilities**: Border radius, shadows, backdrop blur, opacity
  ```html
  <!-- ✅ Visual utilities -->
  class="rounded-xl shadow-xl backdrop-blur-xl"
  ```

### Implementation Guidelines:
- **DO NOT override Angular Material colors with Tailwind**: Let Material handle the color system
- **DO use Tailwind for layout**: Spacing, flexbox, grid, positioning
- **DO combine both**: `class="modern-card !rounded-xl shadow-lg"` (Material class + Tailwind utilities)
- **DO use `!important` prefix** when Tailwind needs to override Material: `!bg-white`, `!p-4`

