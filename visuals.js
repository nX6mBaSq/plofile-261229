const waveCanvases = document.querySelectorAll('.transition canvas');

function drawWave(canvas) {
  const { width, height } = canvas.getBoundingClientRect();
  if (width === 0 || height === 0) return;

  const context = canvas.getContext('2d');
  if (!context) return;

  const scale = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  context.scale(scale, scale);

  const mirrored = canvas.dataset.direction === 'left';
  if (mirrored) {
    context.translate(width, 0);
    context.scale(-1, 1);
  }

  const stroke = context.createLinearGradient(0, 0, width, 0);
  stroke.addColorStop(0, 'rgba(255, 255, 255, 0)');
  stroke.addColorStop(.24, 'rgba(255, 255, 255, .01)');
  stroke.addColorStop(.62, 'rgba(255, 255, 255, .105)');
  stroke.addColorStop(1, 'rgba(255, 255, 255, .035)');
  context.strokeStyle = stroke;
  context.lineWidth = .85;

  const strands = 13;
  for (let strand = 0; strand < strands; strand++) {
    const offset = (strand - (strands - 1) / 2) / strands;
    context.beginPath();
    for (let point = 0; point <= 96; point++) {
      const position = point / 96;
      const wave = Math.sin((position + .17) * Math.PI * 1.35) * -.25;
      const spacing = .29 + position * .36;
      const y = height * (.49 + wave + offset * spacing);
      if (point === 0) context.moveTo(0, y);
      else context.lineTo(width * position, y);
    }
    context.stroke();
  }
}

if ('ResizeObserver' in window) {
  const waveLayout = new ResizeObserver((entries) => {
    for (const { target } of entries) drawWave(target);
  });
  for (const canvas of waveCanvases) waveLayout.observe(canvas);
} else {
  for (const canvas of waveCanvases) drawWave(canvas);
}
