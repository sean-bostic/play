// Finds faces on its own thread, so the picture stays smooth.
importScripts('vendor/vision_bundle.js');
let L, last = 0;
const make = async (d, n) => Vision.FaceLandmarker.createFromOptions(await Vision.FilesetResolver.forVisionTasks('vendor'), { baseOptions: { modelAssetPath: 'vendor/face_landmarker.task', delegate: d }, canvas: new OffscreenCanvas(1, 1), runningMode: 'VIDEO', numFaces: n, minFaceDetectionConfidence: .45, minTrackingConfidence: .45 });
onmessage = async ({ data: m }) => {
  if (m.start) {
    let ai = m.start;
    try { L = await make(ai, m.max); } catch (e) { if (ai === 'CPU') return postMessage({ error: String(e) }); ai = 'CPU'; try { L = await make(ai, m.max); } catch (e2) { return postMessage({ error: String(e2) }); } }
    return postMessage({ ready: ai });
  }
  const t = performance.now(); last = Math.max(last + 1, Math.round(m.t)); let faces = [];
  try { faces = L.detectForVideo(m.pic, last).faceLandmarks; } catch (e) { console.error(e); }
  m.pic.close(); postMessage({ faces, ms: performance.now() - t });
};
