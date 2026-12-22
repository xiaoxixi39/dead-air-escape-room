// DEAD AIR locks: three locks gate the escape, each opened by understanding, not guessing.
// 1. Cabinet lock (brass key)  2. Main fuse (power)  3. Door keypad (clue-chain code)
window.DEAD_AIR_LOCKS = [
  { id: "cabinet", label: "CABINET LOCK", openedBy: "Brass Key from the lamp pull cord" },
  { id: "fuse", label: "MAIN FUSE", openedBy: "Glass Fuse from the tape cabinet" },
  { id: "keypad", label: "DOOR KEYPAD", openedBy: "Four-digit code from the clue chain" }
];
window.deadAirLocksOpened = function (state) {
  var opened = 0;
  if (state.cabinetOpen) opened += 1;
  if (state.powered) opened += 1;
  if (state.escaped) opened += 1;
  return opened;
};
window.deadAirLocksHudText = function (state) {
  return "LOCKS " + window.deadAirLocksOpened(state) + " / " + window.DEAD_AIR_LOCKS.length;
};
