
const TOTAL_IMAGES = 120;
const BUCKET_URL = 'https://firebasestorage.googleapis.com/v0/b/affirmation-station-tc7qu.firebasestorage.app/o';

export const getImageUrl = () => {
  const imageNumber = Math.floor(Math.random() * TOTAL_IMAGES) + 1;
  const imageName = `background_images/${imageNumber}.jpg`;
  const encodedImageName = encodeURIComponent(imageName);
  const imageUrl = `${BUCKET_URL}/${encodedImageName}?alt=media`;
  
  // Store the URL in localStorage so it can be retrieved by other pages.
  if (typeof window !== 'undefined') {
    localStorage.setItem('backgroundImageUrl', imageUrl);
  }
  
  return imageUrl;
};
