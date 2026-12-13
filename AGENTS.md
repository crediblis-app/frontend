# Crediblis Frontend Engineering Guide

Apply these conventions to all changes unless a more specific `AGENTS.md` exists below the edited file or the user gives a newer explicit instruction.

## Source Of Truth

- Read surrounding code before editing and follow the patterns the user has already established.
- Inspect the working tree and preserve user-owned changes. Never revert unrelated work.
- Corrections the user has made are the strongest local reference. Read them before editing nearby code and do not replace them with copied defaults.
- VitaStock (`../../vitastock/apps/frontend`) is the reference codebase. Follow its patterns unless TanStack Start/Router gives a better-fitting equivalent; when diverging, say so and why.
- Treat Figma screens, screenshots and product notes as source material. Do not invent missing flows or approximate a visible design.
- Once the backend exists, derive request, response and form types from its API schema. Do not hand-write backend contract types.
- Port from VitaStock deliberately: drop what TanStack Start makes redundant (Next-only directives in `src/pages`, nuqs, manual loading/error branches that the router's pending/error components already cover), and say what was dropped.

## Working Discipline

- Keep changes scoped. No speculative abstractions, placeholder flows or unrelated cleanup.
- The user keeps the dev server running. Do not run `pnpm build`, start servers or open ports to verify; use the running dev server or ask.
- Run the narrowest relevant checks: `pnpm lint:type-check`, `pnpm lint:eslint`, `pnpm lint:knip`. When formatting is needed, run `pnpm lint:format` before the final lint and type-check.
- Install packages when a task needs them; do not install speculatively.
- Do not edit generated files: `src/routeTree.gen.ts` and `.monicon/`. Register icons in `monicon.config.ts`.
- Do not report a feature as complete while behavior or verification is unfinished. Say exactly what was and was not checked.

## Routing (TanStack Start)

- Routes live in `src/pages` in folder style: `folder/page.tsx` for a page, `folder/layout.tsx` for a layout (`indexToken: "page"`, `routeToken: "layout"`). No flat-named route files such as `_auth.tsx` or `posts.$id.tsx`.
- Use Next-style route groups for URL-less wrappers: `(home)`, `(protected)`. A group only wraps routes when it has a `layout.tsx`.
- Public pages under `(home)` are server-rendered. `(protected)` and `auth` set `ssr: false` with `SplashScreen` as `pendingComponent`; children inherit it.
- Auth and role guards belong in `beforeLoad` on the layout that owns the boundary: the session guard on `(protected)/layout.tsx`, role checks on each role layout. Throw `redirect(...)`.
- Router-wide defaults (`defaultErrorComponent`, `defaultNotFoundComponent`, preload settings) live in `src/router.tsx`.
- Use `NavLinkEphemeral` (wrapping a `Button`) for declarative navigation instead of button-driven `navigate` calls. Link or navigation data defined outside JSX (nav items, back links, redirect targets shared with `navigate`) always goes through `linkOptions`; never a plain or `as const` object.
- Server data goes through `queryOptions`/`mutationOptions` in `src/lib/react-query`. Routes prefetch in `loader` with `context.queryClient.query({ ...someQuery(), staleTime: "static" })` and components read with `useSuspenseQuery`. Name the result after its query and read `.data` from it (`const professionalQueryResult = useSuspenseQuery(professionalQuery(id))`, `useMutation` → `...MutationResult`); don't destructure `{ data: x }`. Until an endpoint exists, the `queryFn`/`mutationFn` calls `src/lib/api/mockApi.ts`, never inline dummy data in a page.
- Tables use the TanStack Table data-table (`useDataTable`, `createDataTableColumnHelper`, `DashboardDataTable`), with column defs and `globalFilter`/column filters, not hand-built rows or manual filtering.
- Route-owned URL state (search, filters, tabs) uses the route's `validateSearch` and typed search params, not hand-built query strings or React state.

## Placement And Ownership

- Page-specific components go in a `-components/` folder next to the routes that use them (the `-` keeps them out of the router). Root-level page pieces live in `src/pages/-components` (`Main`, `NotFound`, `ErrorPage`).
- `src/components` holds only app-wide reusable pieces: `ui/`, `animated/`, `common/`, `icons/`. Keep generic UI primitives free of Crediblis page styling.
- Keep state, queries, forms and helpers local to the route or component that owns them. Extract only when reused or genuinely independent.
- Pages wrap their content in `Main`. Role layouts own shared chrome and padding (for example `DashboardHeader`).
- Page files order: `Route` definition, static data, the page component, then page-section components and helpers below their first consumer.
- Do not export page-local helpers or components.
- Image assets are grouped by area (`src/assets/images/patient/`) and re-exported from an `index.ts` using `?responsive` imports, rendered with `ImageResponsive`.

## React And TypeScript

- Components are function declarations. Non-component functions are arrow functions.
- Destructure props at the top of the component.
- Export at the definition, or once at the bottom of a single-export file (`export { Main };`). Route files export only `Route`.
- No nested ternaries. Keep a clear single-level ternary; use guards, a lookup object or a small IIFE for multi-branch values.
- Single-line `if` only for a bare `return`, `break` or `continue` guard.
- Don't name tiny one-use values, types or class maps unless the name adds meaning. Derive item types from data where it reads well, e.g. `(typeof exploreCareData)[number]`.
- No broad fallbacks that make missing data look valid.
- Use `defineEnum` for flat enum-like constants, with one source of truth.
- JSX conditionals by branch count:
   - No fallback: `{condition && (...)}`.
   - One condition with a fallback: `Show.Root` + `Show.Fallback`, written positively.
   - Two or more states: `Switch.Root` + `Switch.Match` + `Switch.Default`. Pass a possibly missing value as `when` and use the function child to receive it narrowed.
- In `src/pages`, use `For` / `ForWithWrapper` (`as="nav"` etc. for the wrapper), not JSX `.map()`. Pass a count to `For` instead of `Array.from`.
- No raw `<button>` outside `src/components/ui` primitives: use `Button`, with `unstyled={true}` for text or icon buttons that don't take a button variant. `Button` already defaults `type="button"`.
- Standalone inputs (search) use `Form.InputGroup` with `Form.InputPrimitive`; never render `Form.Input` outside field context.

## Markup And Styling

- Use semantic elements: `header`, `main`, `section` (with a heading), `article`, `nav`, `footer`, `ul`/`li`. Don't use `section` as a layout wrapper.
- Use `Card` only for genuinely card-like content.
- Prefer parent `gap-*`; use `mt-*` for a single extra separation. When more than one child would carry the same (or nearly the same) `mt-*`, move it to the parent's `gap-*`, wrapping those children in a flex column if needed, and keep `mt-*` only for the difference on a child that needs more room. No `space-*`.
- Use pixel values for arbitrary sizes (`text-[14px]`, `rounded-[24px]`); no rem.
- Colors come from the `crediblis-*` tokens in `tailwind.css`, named after the Figma styles (`bg-crediblis-teal-normal`). Only colors used in the designs are defined; add a token when a new screen uses one. Write token values as `hsl(h, s%, l%)`.
- Body text is `grey-normal`, headings `grey-dark-hover`. Font is Poppins (variable, self-hosted).
- `cnJoin` for conditional class lists, `cnMerge` when caller overrides must merge.
- A Tailwind class string lives in exactly one of three places: directly in a `className`/`classNames` prop, inside a `cnJoin`/`cnMerge` (or `tv`) call, or in a `tw` tagged template. Never a bare string in an object, array or variable (`{ className: "max-lg:col-span-2" }`, `const classes = "..."`): write `tw\`max-lg:col-span-2\`` so tooling sorts and checks it.
- Don't pass `className` and `classNames` to the same component.
- No decorative shadows, gradients or transitions without a design reason.
- Use the existing breakpoints (`sm` 480, `md` 768, `lg` 1000, `xl` 1280). Check layouts at mobile and desktop sizes.

## Comments

- Comment only what the code can't say: a non-obvious reason, an ordering rule, a required eslint-disable reason. No placeholders or restating the code.
- Don't annotate deliberate exceptions to these conventions that are already understood, such as `.map` instead of `For` inside animate-ui `TabsAnimated.ContentList` (it reads its direct children's `value`). Just write the code.
- Prefixes: `// ==` explanation, `// NOTE -` important note, `// TODO -` pending work.

## Final Review

- Follows Crediblis/VitaStock patterns; any TanStack-driven divergence is called out.
- No nested ternaries, fallback-less `Show`, single-branch `Switch`, page JSX `.map()`, raw colors where a token exists, or `className`/`classNames` collision.
- Loading, error and empty states work; visible controls do something.
- Narrowest checks run, and anything not verified is stated.
