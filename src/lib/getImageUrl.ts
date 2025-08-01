import { getDayOfYear } from './getDayOfYear';

const TOTAL_IMAGES = 89;
const BUCKET_URL = 'https://firebasestorage.googleapis.com/v0/b/affirmation-station-tc7qu.firebasestorage.app/o';

export const getImageUrl = () => {
  // We'll use a fixed start date to begin our sequence.
  const startDate = new Date('2024-01-01');
  const today = new Date();
  
  // Calculate the difference in days between today and the start date.
  const oneDay = 1000 * 60 * 60 * 24;
  const daysPassed = Math.floor((today.getTime() - startDate.getTime()) / oneDay);
  
  // The image number will be the number of days passed, looping back every 89 days.
  const imageNumber = (daysPassed % TOTAL_IMAGES) + 1;
  
  const imageName = `background_images/${imageNumber}.jpg`;
  const encodedImageName = encodeURIComponent(imageName);
  return `${BUCKET_URL}/${encodedImageName}?alt=media`;
};
