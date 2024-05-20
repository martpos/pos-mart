export function formatDateToMonthDayYear(
  dateString: string | null | undefined
): string {
  if (dateString) {
    const date = new Date(dateString);

    const month = date.getMonth() + 1;
    const day = date.getDate();
    const year = date.getFullYear();

    return `${month}/${day}/${year}`;
  }

  return "";
}
