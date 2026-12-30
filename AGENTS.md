# Repository Guidelines

## Project Structure

Margin is a pnpm workspace. The Expo and React Native app lives in `artifacts/margin/`. Within that directory, put Expo Router screens in `app/`, shared UI in `components/`, hooks in `hooks/`, and images and fonts in `assets/`. The `lib/` directory contains the Supabase client, capture queue, and export logic.

Use the root `supabase/functions/` for Edge Functions such as `transcribe`. Add numbered SQL migrations under `supabase/migrations/`, following names like `016_performance_indexes.sql`. Check which Supabase directory you are editing because the mobile app also contains a copy.

## Local Setup and Commands

Use Node.js 22+ and pnpm. Set `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY` in `artifacts/margin/.env`. Keep the Gemini API key in Supabase Edge Function secrets.

Run these commands from the repository root.

- `pnpm install` installs workspace dependencies.
- `pnpm --filter @workspace/margin dev` starts Expo on localhost and clears the Metro cache.
- `pnpm --filter @workspace/margin typecheck` checks the mobile app without emitting JavaScript.
- `pnpm typecheck` checks TypeScript projects across the workspace.
- `pnpm build` runs type checks followed by each available package build.

## Coding Style and Naming

Use strict TypeScript, two-space indentation, double quotes, and semicolons. Format changed files with Prettier. Use PascalCase for components (`CommentsSheet.tsx`), camelCase for utilities (`captureQueue.ts`), and a `use` prefix for hooks. Follow Expo Router conventions for routes such as `app/journal/[id].tsx`. Use `@/` for imports from the mobile app root.

## Testing Guidelines

The workspace has no configured test runner, test naming convention, or coverage threshold. Run `pnpm typecheck` and exercise affected flows on a device or emulator. For transcription changes, capture a sample page, correct a word, search for the correction, and verify that the original image remains unchanged.

## Commits and Pull Requests

Follow recent commits with a short, imperative subject such as `Fix Android emulator hang on app load`. In pull requests, describe the user-visible change, link relevant issues, and list checks and platforms tested. Include screenshots for UI changes using sample journal content.
