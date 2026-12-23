import { motion } from "framer-motion";
import CountUp from "./CountUp";

const WEEKS = 26;
const DAY = 24 * 60 * 60 * 1000;

// Dates are handled as UTC midnights, so time zones can't shift a square
const today = new Date(new Date().toISOString().slice(0, 10));
const firstDay = new Date(today - (today.getUTCDay() + (WEEKS - 1) * 7) * DAY); // a Sunday

function showDate(date, options) {
  return new Date(date).toLocaleDateString("en-IN", { ...options, timeZone: "UTC" });
}

// 0 = nothing that day, 4 = a very busy day
function level(count) {
  if (count === 0) return 0;
  if (count < 3) return 1;
  if (count < 6) return 2;
  if (count < 10) return 3;
  return 4;
}

// days: an object like { "2026-12-23": 4 }
// unit: what is being counted, for example "commit"
// showStreak: also show the most days in a row
// children: anything to show under the squares, for example a link
function ActivityCalendar({ days, unit, showStreak = false, children }) {
  const squares = []; // one per day
  const months = []; // the names above the squares
  let total = 0;
  let activeDays = 0;
  let streak = 0;
  let bestStreak = 0;

  for (let time = firstDay.getTime(); time <= today.getTime(); time += DAY) {
    const date = new Date(time).toISOString().slice(0, 10);
    const count = days[date] ?? 0;
    const week = Math.floor(squares.length / 7);

    if (date.endsWith("-01") && week < WEEKS - 1) {
      months.push({ name: showDate(date, { month: "short" }), column: week + 1 });
    }

    squares.push({ date, count, week });
    total += count;
    activeDays += count > 0 ? 1 : 0;
    streak = count > 0 ? streak + 1 : 0;
    bestStreak = Math.max(bestStreak, streak);
  }

  return (
    <div className="lc-card calendar">
      <div className="calendar-numbers">
        <p><strong><CountUp value={total} /></strong> {unit}s</p>
        <p><strong><CountUp value={activeDays} /></strong> active days</p>
        {showStreak && (
          <p><strong><CountUp value={bestStreak} /></strong> days best streak</p>
        )}
        <p>in the last {WEEKS} weeks</p>
      </div>

      <div className="calendar-months" aria-hidden="true">
        {months.map((month) => (
          <span key={month.name} style={{ gridColumnStart: month.column }}>
            {month.name}
          </span>
        ))}
      </div>

      <motion.div
        className="calendar-squares"
        role="img"
        aria-label={`Calendar: ${total} ${unit}s on ${activeDays} days in the last ${WEEKS} weeks`}
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.3 }}
      >
        {squares.map((day) => (
          <motion.span
            key={day.date}
            className={`calendar-level-${level(day.count)}`}
            title={`${showDate(day.date, { day: "numeric", month: "short", year: "numeric" })}: ${day.count} ${unit}${day.count === 1 ? "" : "s"}`}
            variants={{ hidden: { opacity: 0, scale: 0 }, shown: { opacity: 1, scale: 1 } }}
            transition={{ duration: 0.25, delay: day.week * 0.04 }}
          />
        ))}
      </motion.div>

      {children}
    </div>
  );
}

export default ActivityCalendar;
