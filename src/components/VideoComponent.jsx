function VideoComponent() {
  return (
    <div>
      <h2>Video Component</h2>

      <iframe
        width="500"
        height="280"
        src="https://www.youtube.com/embed/dQw4w9WgXcQ"
        title="Video"
        allowFullScreen
      ></iframe>
    </div>
  );
}

export default VideoComponent;