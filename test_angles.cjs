for (let id = 1; id <= 7; id++) {
  const targetAngle = -90 - ((id - 1) * 360) / 7;
  const normalized = ((targetAngle % 360) + 360) % 360;
  const rad = (normalized * Math.PI) / 180;
  const dx = Math.cos(rad);
  const dy = Math.sin(rad);
  
  let polarity = '';
  if (dx < -0.2) polarity = 'left';
  else if (dx > 0.2) polarity = 'right';
  else if (dy < 0) polarity = 'up';
  else polarity = 'down';
  
  console.log(`Id ${id}: dx=${dx.toFixed(2)}, dy=${dy.toFixed(2)} -> ${polarity}`);
}
