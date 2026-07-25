const canvas = document.getElementById('animationCanvas');
const context = canvas.getContext('2d');

const frameCount = 300;
const currentFrame = index => (
  `frames/frame_${index.toString().padStart(4, '0')}.png`
);

const preloadImages = () => {
  for (let i = 0; i < frameCount; i++) {
    const img = new Image();
    img.src = currentFrame(i);
  }
};

const img = new Image();
img.src = currentFrame(0);
canvas.width = 1920; // Default width, can adjust based on actual image dimensions
canvas.height = 1080; // Default height

img.onload = function(){
  canvas.width = img.width;
  canvas.height = img.height;
  context.drawImage(img, 0, 0);
}

const updateImage = index => {
  img.src = currentFrame(index);
  context.drawImage(img, 0, 0);
}

window.addEventListener('scroll', () => {  
  const scrollTop = document.documentElement.scrollTop;
  const maxScrollTop = document.documentElement.scrollHeight - window.innerHeight;
  const scrollFraction = scrollTop / maxScrollTop;
  const frameIndex = Math.min(
    frameCount - 1,
    Math.floor(scrollFraction * frameCount)
  );
  
  requestAnimationFrame(() => updateImage(frameIndex));
});

preloadImages();
