(() => {
  const stage = document.getElementById('game-stage');
  if (!stage) return;
  let lastTap = null;

  // Some WebKit gesture paths can still zoom over positioned touch controls.
  // Stop only the second nearby press of the same driving control. These
  // controls use pointerdown/up, not touch-generated clicks. Other buttons,
  // intentional pinch and two-thumb inputs must retain their normal events.
  stage.addEventListener('touchstart', (event) => {
    const control = event.target instanceof Element
      ? event.target.closest('.touch-controls .touch-btn, .touch-controls .touch-swipe')
      : null;
    const point = event.changedTouches[0];
    if (!control || !point || event.touches.length !== 1) {
      lastTap = null;
      return;
    }

    const now = event.timeStamp;
    const elapsed = lastTap ? now - lastTap.time : Number.POSITIVE_INFINITY;
    const nearby = lastTap
      && Math.hypot(point.clientX - lastTap.x, point.clientY - lastTap.y) <= 30;
    if (event.cancelable && lastTap?.control === control && nearby && elapsed >= 0 && elapsed <= 360) {
      event.preventDefault();
    }
    lastTap = {control, time: now, x: point.clientX, y: point.clientY};
  }, {passive: false, capture: true});
})();
