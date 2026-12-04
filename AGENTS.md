<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

Demo account avatars are square-cropped in the browser and saved per username in localStorage, keeping this prototype account-specific without remote storage.

Demo transfer approval validation lives in `src/lib/transfer-approval.ts` so the fixed approval-code gate can be tested independently of the transfer page.
