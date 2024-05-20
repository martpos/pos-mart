export function calculateTimeAgo(
  dateString: string | null | undefined
): { time: number; name: string } | string {
  if (!dateString) {
    return "Fecha inválida";
  }

  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    return "Fecha inválida";
  }

  const now = new Date();
  const diffTime = now.getTime() - date.getTime();

  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  const diffHours = Math.floor(
    (diffTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const diffMinutes = Math.floor((diffTime % (1000 * 60 * 60)) / (1000 * 60));
  const diffSeconds = Math.floor((diffTime % (1000 * 60)) / 1000);

  if (diffDays > 0) {
    return { time: diffDays, name: "d" };
  } else if (diffHours > 0) {
    return { time: diffHours, name: "h" };
  } else if (diffMinutes > 0) {
    return { time: diffMinutes, name: "m" };
  } else {
    return { time: diffSeconds, name: "s" };
  }
}
