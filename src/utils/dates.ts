/** Content dates are ISO calendar dates (YYYY-MM-DD), displayed without timezone shifts. */
export function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00.000Z`));
}
