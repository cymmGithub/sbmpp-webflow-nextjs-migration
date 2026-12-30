import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { afterEach, test } from "node:test";

// The app imports without extensions, Node needs them.
registerHooks({
  resolve: (specifier, context, next) =>
    next(/^\.\.?\/.*(?<!\.\w+)$/.test(specifier) ? `${specifier}.ts` : specifier, context),
});
const { officeState, emergencyState } = await import("./officeStatus.ts");

const winter = (local) => new Date(`${local}:00+01:00`);
const summer = (local) => new Date(`${local}:00+02:00`);
const zone = process.env.TZ;
afterEach(() => {
  if (zone === undefined) delete process.env.TZ;
  else process.env.TZ = zone;
});

const office = [
  ["open", winter("2026-12-30T10:00"), "Czynne dziś do 15:00"],
  ["before opening", winter("2026-12-30T06:30"), "Nieczynne, otwieramy dziś o 7:00"],
  ["after closing", winter("2026-12-30T20:00"), "Nieczynne, otwieramy jutro o 7:00"],
  ["holiday before a weekend", winter("2026-12-31T20:00"), "Nieczynne, otwieramy w poniedziałek o 8:00"],
  ["last minute", winter("2026-12-30T14:59"), "Czynne dziś do 15:00"],
  ["closing time", winter("2026-12-30T15:00"), "Nieczynne, otwieramy jutro o 7:00"],
  ["opening time", winter("2026-12-30T07:00"), "Czynne dziś do 15:00"],
  ["long Monday", winter("2027-01-04T17:59"), "Czynne dziś do 18:00"],
  ["Friday afternoon", winter("2027-01-08T14:00"), "Nieczynne, otwieramy w poniedziałek o 8:00"],
  ["Sunday", winter("2027-01-03T12:00"), "Nieczynne, otwieramy jutro o 8:00"],
  ["Epiphany on a Wednesday", winter("2027-01-06T10:00"), "Nieczynne, otwieramy jutro o 7:00"],
  ["Christmas Eve on a Thursday", winter("2026-12-24T09:00"), "Nieczynne, otwieramy w poniedziałek o 8:00"],
  ["Monday is a holiday", summer("2027-05-01T10:00"), "Nieczynne, otwieramy we wtorek o 7:00"],
  ["midnight", winter("2026-12-30T00:00"), "Nieczynne, otwieramy dziś o 7:00"],
];

test("state of the office", async (t) => {
  for (const [name, now, text] of office) {
    await t.test(name, () => {
      const state = officeState(now);
      assert.equal(state.text, text);
      assert.equal(state.open, text.startsWith("Czynne"));
    });
  }
});

test("Easter Monday and Corpus Christi are days off all day", () => {
  for (const date of ["2027-03-29", "2027-05-27", "2026-04-06", "2026-06-04", "2028-04-17", "2028-06-15"]) {
    for (const hour of ["00:30", "07:30", "10:00", "14:59", "17:00", "23:59"]) {
      const now = summer(`${date}T${hour}`);
      assert.match(officeState(now).text, /^Nieczynne/, `${date} ${hour}`);
      assert.equal(officeState(now).todayRow, -1);
      assert.equal(emergencyState(now).text, "Teraz odbiera pogotowie", `${date} ${hour}`);
    }
  }
});

const emergency = [
  ["Wednesday evening", winter("2026-12-30T20:00"), "Teraz odbiera pogotowie"],
  ["Wednesday night", winter("2026-12-30T06:59"), "Teraz odbiera pogotowie"],
  ["Sunday noon", winter("2027-01-03T12:00"), "Teraz odbiera pogotowie"],
  ["noon on a public holiday", winter("2027-01-01T12:00"), "Teraz odbiera pogotowie"],
  ["Monday 17:00, office open too", winter("2027-01-04T17:00"), "Teraz odbiera pogotowie"],
  ["office open", winter("2026-12-30T10:00"), "Pogotowie odbiera od 15:00. Biuro czynne dziś do 15:00."],
  ["Monday, office open", winter("2027-01-04T10:00"), "Pogotowie odbiera od 15:00. Biuro czynne dziś do 18:00."],
  ["Friday after the office closes", winter("2027-01-08T14:00"), "Pogotowie odbiera od 15:00. Biuro jest już zamknięte."],
  ["Monday before the office opens", winter("2027-01-04T07:30"), "Pogotowie odbiera od 15:00. Biuro otwieramy dziś o 8:00."],
];

test("emergency line", async (t) => {
  for (const [name, now, text] of emergency) {
    await t.test(name, () => {
      const state = emergencyState(now);
      assert.equal(state.text, text);
      assert.equal(state.onDuty, text.startsWith("Teraz"));
      assert.equal(state.short, state.onDuty ? "Teraz odbiera pogotowie" : "Pogotowie od 15:00");
      assert.equal(state.officeOpen, text.includes("Biuro czynne"));
    });
  }
});

test("row of the current day", () => {
  const row = (now) => officeState(now).todayRow;
  assert.equal(row(winter("2027-01-04T10:00")), 0);
  assert.equal(row(winter("2026-12-30T10:00")), 1);
  assert.equal(row(winter("2026-12-30T20:00")), 1);
  assert.equal(row(winter("2027-01-08T10:00")), 2);
  assert.equal(row(winter("2027-01-02T10:00")), -1);
  assert.equal(row(winter("2027-01-01T10:00")), -1);
});

test("the time zone of the device does not matter", () => {
  const times = [...office, ...emergency].map(([, now]) => now);
  const read = (tz) => {
    process.env.TZ = tz;
    return times.map((now) => [officeState(now), emergencyState(now)]);
  };
  const lublin = read("Europe/Warsaw");
  for (const tz of ["America/New_York", "Asia/Tokyo", "Pacific/Kiritimati", "UTC"]) {
    assert.deepEqual(read(tz), lublin, tz);
  }
});

test("clocks change", () => {
  // 2027-03-28 02:00 becomes 03:00; Monday 2027-03-29 is Easter Monday
  assert.equal(officeState(winter("2027-03-28T01:30")).text, "Nieczynne, otwieramy we wtorek o 7:00");
  assert.equal(officeState(summer("2026-10-23T20:00")).text, "Nieczynne, otwieramy w poniedziałek o 8:00");
});
