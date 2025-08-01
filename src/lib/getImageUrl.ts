import { getDayOfYear } from './getDayOfYear';

const TOTAL_IMAGES = 89;
const BUCKET_URL = 'https://firebasestorage.googleapis.com/v0/b/affirmation-station-tc7qu.firebasestorage.app/o';

export const getImageUrl = () => {
  const dayOfYear = getDayOfYear();
  const imageNumber = (dayOfYear % TOTAL_IMAGES) + 1;
  const imageName = `background_images/${imageNumber}.jpg`;
  const encodedImageName = encodeURIComponent(imageName);
  return `${BUCKET_URL}/${encodedImageName}?alt=media`;
};
