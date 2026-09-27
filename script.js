const ROTATION_SPEED = 35; // degrees per second while a test button is held
const MATCH_TOLERANCE = 0.7;
const MATCH_HOLD_MS = 1200;
const MIN_START_OFFSET = 18;
const MAX_START_OFFSET = 45;
const CAMERA_SCENES = ['camera-scene.png', 'reference-park.png'];

const app = document.querySelector('#app');
const fileInput = document.querySelector('#reference-input');
const preview = document.querySelector('#reference-preview');
const smallPreview = document.querySelector('#reference-small');
const placeholder = document.querySelector('#upload-placeholder');
const changePhoto = document.querySelector('#change-photo');
const openCamera = document.querySelector('#open-camera');
const uploadScreen = document.querySelector('#upload-screen');
const cameraScreen = document.querySelector('#camera-screen');
const cameraScene = document.querySelector('#camera-scene');
const guide = document.querySelector('#guide');
const orientationIndicator = document.querySelector('#phone-icon');
const remainingArc = document.querySelector('#remaining-arc');
const arrowHead = document.querySelector('#arrow-head');
const instruction = document.querySelector('.camera-instruction');
const title = document.querySelector('#instruction-title');
const detail = document.querySelector('#instruction-detail');
const changeCameraReference = document.querySelector('#change-camera-reference');
const targetMarker = document.querySelector('#target-marker');
const shutterButton = document.querySelector('#shutter-button');
const captureFeedback = document.querySelector('#capture-feedback');

let imageUrl = null;
let selectedReference = null;
let currentFileKey = null;
let currentAngle = 0;
let phase = 'guiding';
let matchArmed = true;
let rotationStartedAfterMatch = false;
let rotationDirection = 0;
let animationFrame = null;
let lastFrameTime = null;
let shakeTimer;
let matchTimer;
let captureTimer;

fileInput.addEventListener('change', () => {
  const file = fileInput.files[0];
  if (!file || !file.type.startsWith('image/')) return;
  const fileKey = `${file.name}:${file.size}:${file.lastModified}:${file.type}`;
  fileInput.value = '';
  if (fileKey === currentFileKey) return;

  if (imageUrl) URL.revokeObjectURL(imageUrl);
  imageUrl = URL.createObjectURL(file);
  const direction = Math.random() < 0.5 ? -1 : 1;
  let targetAngle = direction * (20 + Math.floor(Math.random() * 21));
  if (targetAngle === selectedReference?.targetAngle) targetAngle = -targetAngle;

  selectedReference = { src: imageUrl, targetAngle };
  currentFileKey = fileKey;
  preview.src = imageUrl;
  smallPreview.src = imageUrl;
  preview.hidden = false;
  placeholder.hidden = true;
  changePhoto.hidden = false;
  openCamera.disabled = false;
  const markerPosition = pointOnCircle(targetAngle - 90);
  targetMarker.setAttribute('cx', markerPosition.x);
  targetMarker.setAttribute('cy', markerPosition.y);

  if (!cameraScreen.hidden) {
    stopRotation();
    clearTimeout(matchTimer);
    clearTimeout(shakeTimer);
    app.classList.remove('shake');
    phase = 'guiding';
    matchArmed = true;
    guide.hidden = false;
    instruction.hidden = false;
    guide.classList.remove('matched');
    renderCameraOrientation();
    renderGuidance();
  }
});

changeCameraReference.addEventListener('click', () => fileInput.click());

openCamera.addEventListener('click', () => {
  if (!selectedReference) return;
  stopRotation();
  clearTimeout(matchTimer);
  const scene = CAMERA_SCENES[Math.floor(Math.random() * CAMERA_SCENES.length)];
  cameraScene.style.backgroundImage = `url("${scene}")`;
  const side = Math.random() < 0.5 ? -1 : 1;
  const offset = MIN_START_OFFSET + Math.floor(Math.random() * (MAX_START_OFFSET - MIN_START_OFFSET + 1));
  currentAngle = selectedReference.targetAngle + side * offset;
  phase = 'guiding';
  matchArmed = true;
  guide.hidden = false;
  instruction.hidden = false;
  guide.classList.remove('matched');
  renderCameraOrientation();
  renderGuidance();
  uploadScreen.hidden = true;
  cameraScreen.hidden = false;
  app.classList.add('camera-active');
  document.body.classList.add('camera-mode');
});

shutterButton.addEventListener('click', () => {
  clearTimeout(captureTimer);
  captureFeedback.classList.remove('active');
  shutterButton.classList.remove('capturing');
  void captureFeedback.offsetWidth;
  captureFeedback.classList.add('active');
  shutterButton.classList.add('capturing');
  captureTimer = setTimeout(() => {
    captureFeedback.classList.remove('active');
    shutterButton.classList.remove('capturing');
  }, 280);
});

for (const [selector, direction] of [['#rotate-left', -1], ['#rotate-right', 1]]) {
  const button = document.querySelector(selector);
  button.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    button.setPointerCapture(event.pointerId);
    startRotation(direction);
  });
  button.addEventListener('pointerup', stopRotation);
  button.addEventListener('pointercancel', stopRotation);
  button.addEventListener('lostpointercapture', stopRotation);
  button.addEventListener('keydown', (event) => {
    if ((event.key === ' ' || event.key === 'Enter') && !event.repeat) {
      event.preventDefault();
      startRotation(direction);
    }
  });
  button.addEventListener('keyup', (event) => {
    if (event.key === ' ' || event.key === 'Enter') stopRotation();
  });
}
window.addEventListener('blur', stopRotation);

function startRotation(direction) {
  stopRotation();
  rotationStartedAfterMatch = phase === 'matched' || phase === 'clear';
  rotationDirection = direction;
  lastFrameTime = null;
  animationFrame = requestAnimationFrame(rotateFrame);
}

function stopRotation() {
  rotationDirection = 0;
  rotationStartedAfterMatch = false;
  lastFrameTime = null;
  if (animationFrame !== null) cancelAnimationFrame(animationFrame);
  animationFrame = null;
}

function rotateFrame(time) {
  if (!rotationDirection) return;
  if (lastFrameTime !== null) {
    const elapsed = Math.min((time - lastFrameTime) / 1000, 0.05);
    const nextAngle = Math.max(-90, Math.min(90, currentAngle + rotationDirection * ROTATION_SPEED * elapsed));
    const targetAngle = selectedReference.targetAngle;
    const crossedTarget = rotationDirection > 0
      ? currentAngle < targetAngle && nextAngle >= targetAngle
      : currentAngle > targetAngle && nextAngle <= targetAngle;

    if (nextAngle === currentAngle) {
      stopRotation();
      return;
    }
    currentAngle = nextAngle;
    renderCameraOrientation();

    if (phase === 'clear' && rotationStartedAfterMatch && Math.abs(targetAngle - currentAngle) > MATCH_TOLERANCE) {
      restoreGuidance();
    } else if (phase === 'guiding') {
      if (matchArmed && (crossedTarget || Math.abs(targetAngle - currentAngle) <= MATCH_TOLERANCE)) {
        showMatch();
      } else {
        renderGuidance();
      }
    }
  }
  lastFrameTime = time;
  animationFrame = requestAnimationFrame(rotateFrame);
}

function renderGuidance() {
  const difference = selectedReference.targetAngle - currentAngle;
  const direction = Math.sign(difference) || 1;
  title.textContent = `Rotate ${direction > 0 ? 'right' : 'left'}`;
  detail.textContent = Math.abs(difference) <= 8 ? 'Almost there' : 'A little more';
  drawDistanceArrow(difference);
}

function renderCameraOrientation() {
  cameraScene.style.transform = `rotate(${-currentAngle}deg)`;
  const orientationDifference = phase === 'matched' ? 0 : currentAngle - selectedReference.targetAngle;
  orientationIndicator.style.transform = `rotate(${orientationDifference}deg)`;
}

function drawDistanceArrow(difference) {
  const direction = Math.sign(difference) || 1;
  const start = pointOnCircle(currentAngle - 90);
  const end = pointOnCircle(selectedReference.targetAngle - 90);
  const endRadians = (selectedReference.targetAngle - 90) * Math.PI / 180;
  const tangent = { x: -Math.sin(endRadians) * direction, y: Math.cos(endRadians) * direction };
  const arcLength = 76 * Math.abs(difference) * Math.PI / 180;
  const headLength = Math.min(13, arcLength * 0.65);
  const halfWidth = Math.min(6, headLength * 0.46);
  const base = { x: end.x - tangent.x * headLength, y: end.y - tangent.y * headLength };
  const side = { x: -tangent.y * halfWidth, y: tangent.x * halfWidth };

  remainingArc.setAttribute('d', `M ${start.x} ${start.y} A 76 76 0 ${Math.abs(difference) > 180 ? 1 : 0} ${direction > 0 ? 1 : 0} ${end.x} ${end.y}`);
  arrowHead.setAttribute('d', `M ${base.x + side.x} ${base.y + side.y} L ${end.x} ${end.y} L ${base.x - side.x} ${base.y - side.y}`);
}

function showMatch() {
  phase = 'matched';
  matchArmed = false;
  rotationStartedAfterMatch = false;
  remainingArc.setAttribute('d', '');
  arrowHead.setAttribute('d', '');
  guide.classList.add('matched');
  orientationIndicator.style.transform = 'rotate(0deg)';
  title.textContent = 'Matched';
  detail.textContent = 'Orientation aligned';
  signalMatch();
  clearTimeout(matchTimer);
  matchTimer = setTimeout(() => {
    guide.hidden = true;
    instruction.hidden = true;
    phase = 'clear';
  }, MATCH_HOLD_MS);
}

function restoreGuidance() {
  phase = 'guiding';
  matchArmed = true;
  guide.hidden = false;
  instruction.hidden = false;
  guide.classList.remove('matched');
  renderGuidance();
}

function pointOnCircle(degrees) {
  const radians = degrees * Math.PI / 180;
  return { x: 100 + 76 * Math.cos(radians), y: 100 + 76 * Math.sin(radians) };
}

function signalMatch() {
  if ('vibrate' in navigator) navigator.vibrate(120);
  clearTimeout(shakeTimer);
  app.classList.remove('shake');
  void app.offsetWidth;
  app.classList.add('shake');
  shakeTimer = setTimeout(() => app.classList.remove('shake'), 450);
}
