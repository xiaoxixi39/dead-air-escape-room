// DEAD AIR clue chain: four digits hidden in plain sight, read in broadcast order.
// Clock (3) -> level meter (6) -> gold record (1) -> neon street sign (9).
window.DEAD_AIR_CLUES = [
  { id: "clock", digit: "3", label: "Stopped wall clock", orderWord: "time" },
  { id: "meter", digit: "6", label: "Level meter needle stuck at 6", orderWord: "level" },
  { id: "gold", digit: "1", label: "One gold record, No. 1 single", orderWord: "record" },
  { id: "neon", digit: "9", label: "Neon 9 outside the window", orderWord: "street" }
];
window.DEAD_AIR_CODE = window.DEAD_AIR_CLUES.map(function (clue) { return clue.digit; }).join("");
window.deadAirClueOrderText = function () {
  return window.DEAD_AIR_CLUES.map(function (clue) { return clue.orderWord; }).join(" -> ");
};
