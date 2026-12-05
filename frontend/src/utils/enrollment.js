const MONTH_NAMES = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const monthKey = (date) => `${date.getFullYear()}-${date.getMonth()}`;

export function enrollmentByMonth(students, monthsBack = 6) {
  const now = new Date();
  const buckets = [];

  for (let i = monthsBack - 1; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    buckets.push({
      key: monthKey(date),
      month: MONTH_NAMES[date.getMonth()],
      students: 0,
    });
  }

  students.forEach((student) => {
    const bucket = buckets.find(
      (item) => item.key === monthKey(new Date(student.createdAt))
    );
    if (bucket) bucket.students += 1;
  });

  return buckets;
}