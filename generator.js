"use strict";

// One Packet, One Genius Upgrade
// Deterministic entry generator: the same sentence is produced on every run.

function generateEntry() {
  const technique = "Swirl a beaten egg into the simmering broth";
  const effect =
    "so it sets in silky ribbons that coat every noodle like a rich restaurant sauce";
  return `${technique} ${effect}.`;
}

module.exports = { generateEntry };
