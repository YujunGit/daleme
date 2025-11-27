export const generateTextToImage = (text: string, width = 600, height = 800): string => {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  
  if (!ctx) return '';

  // Background
  const colors = ['#FDE68A', '#FCA5A5', '#BFDBFE', '#A7F3D0', '#DDD6FE']; // Pastel Tailwind colors
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  ctx.fillStyle = randomColor;
  ctx.fillRect(0, 0, width, height);

  // Text Config
  ctx.fillStyle = '#18181B'; // Zinc-900
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  
  // Font scaling
  const fontSize = Math.floor(width / 10);
  ctx.font = `bold ${fontSize}px sans-serif`;

  // Word wrap logic
  const words = text.split('');
  let line = '';
  const lines = [];
  const maxWidth = width * 0.8;
  const lineHeight = fontSize * 1.4;

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n];
    const metrics = ctx.measureText(testLine);
    const testWidth = metrics.width;
    if (testWidth > maxWidth && n > 0) {
      lines.push(line);
      line = words[n];
    } else {
      line = testLine;
    }
  }
  lines.push(line);

  // Draw Lines
  let y = (height - (lines.length * lineHeight)) / 2 + (lineHeight / 2);
  
  for (let i = 0; i < lines.length; i++) {
    ctx.fillText(lines[i], width / 2, y);
    y += lineHeight;
  }

  // Watermark
  ctx.font = '20px sans-serif';
  ctx.fillStyle = 'rgba(0,0,0,0.5)';
  ctx.fillText('@搭了么', width / 2, height - 40);

  return canvas.toDataURL('image/png');
};
