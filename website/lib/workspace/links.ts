// Public navigation is unchanged unless the local test build explicitly opts in.
export const workspacePilot = process.env.NEXT_PUBLIC_AICV_WORKSPACE_PILOT === '1';
const routes: Record<string,string> = {
  B07:'SK06:minutes', UD27:'SK06:minutes',
  B02:'SK07:tracker', UD28:'SK07:tracker',
  B01:'SK10:invite', UD10:'SK10:invite',
  B08:'SK10:clarify', UD14:'SK10:clarify',
  UD24:'SK08:claim-check', UD25:'SK08:scope-check',
  UD11:'SK10:reschedule', UD13:'SK10:rewrite',
  UD23:'SK09:compare', UD12:'SK10:acknowledge',
};
export function workspaceHref(code: string) {
  return workspacePilot && Object.hasOwn(routes,code) ? '/workspace/?task='+encodeURIComponent(routes[code]) : null;
}
