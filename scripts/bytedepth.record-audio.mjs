// Test-only: mirror the actual Web Audio output into a local recording stream.
export async function installAudioCapture(context) {
  await context.addInitScript(() => {
    const originalConnect = AudioNode.prototype.connect;
    const mirrored = new WeakSet();
    let streamDestination;
    let recorder;
    const chunks = [];

    AudioNode.prototype.connect = function (destination, ...args) {
      const result = originalConnect.call(this, destination, ...args);
      if (destination !== this.context.destination || mirrored.has(this)) return result;
      if (!recorder) {
        streamDestination = this.context.createMediaStreamDestination();
        recorder = new MediaRecorder(streamDestination.stream, { mimeType: 'audio/webm;codecs=opus' });
        recorder.ondataavailable = event => chunks.push(event.data);
        recorder.start();
      }
      if (streamDestination.context === this.context) {
        originalConnect.call(this, streamDestination);
        mirrored.add(this);
      }
      return result;
    };

    window.expeditionRecordingStarted = () => recorder?.state === 'recording';
    window.finishExpeditionRecording = async () => {
      await new Promise(resolve => {
        recorder.addEventListener('stop', resolve, { once: true });
        recorder.stop();
      });
      return [...new Uint8Array(await new Blob(chunks, { type: recorder.mimeType }).arrayBuffer())];
    };
  });
}
