// The one total for the whole site: everything delivered, whether it was built with n8n or Lovable.
// Lists never type how many they show; they count their own cards and pass the number here.
export const TOTAL_PROJECTS = 32;

export const shownOfTotal = (shown: number, what: string) =>
  `${shown} ${what} — Selected from ${TOTAL_PROJECTS}+ Projects`;

export const arShownOfTotal = (shown: number, where = "") =>
  `نفّذت أكثر من ${TOTAL_PROJECTS} مشروعاً، وهذه ${shown} منها${where && ` ${where}`}`;
