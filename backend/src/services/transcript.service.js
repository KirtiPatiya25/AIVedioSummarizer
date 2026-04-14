const getVideoId = (url) => {
  const match = url.match(
    /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/
  );
  if (!match) throw new Error('Invalid YouTube URL');
  return match[1];
};

module.exports = { getVideoId };





