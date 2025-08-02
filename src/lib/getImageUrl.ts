
const TOTAL_IMAGES = 120;
const BUCKET_URL = 'https://firebasestorage.googleapis.com/v0/b/affirmation-station-tc7qu.firebasestorage.app/o';

export const getImageUrl = () => {
  // We'll use a fixed start date in UTC to begin our sequence.
  const startDate = new Date(Date.UTC(2024, 0, 1)); // Jan 1, 2024 UTC

  // Get current UTC time
  const now = new Date();
  
  // IST is UTC+5:30. Calculate the offset in milliseconds.
  const istOffset = 5.5 * 60 * 60 * 1000;
  
  // Create a new Date object representing the time in IST.
  const istTime = new Date(now.getTime() + istOffset);
  
  // We only care about the date part, so we'll use UTC methods on the IST time object
  // to get the start of the day in IST.
  const today = new Date(Date.UTC(istTime.getUTCFullYear(), istTime.getUTCMonth(), istTime.getUTCDate()));
  
  // Calculate the difference in days between today (in IST) and the start date (in UTC).
  const oneDay = 1000 * 60 * 60 * 24;
  const daysPassed = Math.floor((today.getTime() - startDate.getTime()) / oneDay);
  
  // The image number will be the number of days passed, looping back every 120 days.
  const imageNumber = (daysPassed % TOTAL_IMAGES) + 1;
  
  const imageName = `background_images/${imageNumber}.jpg`;
  const encodedImageName = encodeURIComponent(imageName);
  const imageUrl = `${BUCKET_URL}/${encodedImageName}?alt=media`;
  
  // Store the URL in localStorage so it can be retrieved by other pages.
  if (typeof window !== 'undefined') {
    localStorage.setItem('backgroundImageUrl', imageUrl);
  }
  
  return imageUrl;
};
