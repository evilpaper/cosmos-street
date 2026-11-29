/**
 * Short rising world text — same lifespan shape as sparkles / explosions.
 */
function makeFloatingText(text, x, y) {
  const DURATION = 2 * 60;
  const RISE_SPEED = 0.8;
  const offsetX = -((String(text).length * FONT_WIDTH) / 2);

  let age = 0;
  let posX = x;
  let posY = y;
  let done = false;

  return {
    isDone() {
      return done;
    },

    update() {
      if (done) {
        return;
      }

      posX -= scrollSpeed;
      posY -= RISE_SPEED;
      age += 1;

      if (age >= DURATION) {
        done = true;
      }
    },

    draw() {
      if (done) {
        return;
      }

      print(text, Math.round(posX + offsetX), Math.round(posY));
    },
  };
}
