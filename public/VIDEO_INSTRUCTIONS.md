# Video Setup Instructions

## Adding Your Video

To display a video in the hero section, place your video file in this `public` folder with the name:

**`video.mp4`**

### Supported Formats:
- MP4 (recommended)
- WebM
- OGG

### Recommended Video Specifications:
- **Resolution:** 1920x1080 (Full HD) or 1280x720 (HD)
- **Aspect Ratio:** 16:9
- **Duration:** 10-30 seconds (for looping)
- **File Size:** Under 10MB for optimal loading
- **Codec:** H.264 for MP4

### File Location:
```
/public/video.mp4
```

### If you want to use a different filename or format:

Edit the video source in `/src/App.jsx` (around line 102):

```jsx
<source src="/your-video-name.mp4" type="video/mp4" />
```

### Temporary Placeholder:
Until you add your video, the video element will show a black background or browser's default video placeholder.

