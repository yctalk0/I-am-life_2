
const BUCKET_URL = 'https://firebasestorage.googleapis.com/v0/b/affirmation-station-tc7qu.firebasestorage.app/o';

// A map of descriptive names for images in each category.
// You can add as many as you like here. The code will pick one randomly.
const imageMap: { [key: string]: string[] } = {
  'deep-affirm': ['health-and-wellness.jpg', 'manifesting-abundance.jpg', 'mindful-breathing.jpg', 'peaceful-night.jpg', 'self-love-mirror.jpg', 'vibrational-healing.jpg', 'chakra-alignment.jpg', 'cosmic-energy.jpg', 'universal-message.jpg', 'creative-journaling.jpg'],
  'sound-healing': ['singing-bowl-therapy.jpg', 'tibetan-bell-meditation.jpg'],
  'message-templates': ['business-communication.jpg', 'personal-greetings.jpg'],
  // Add other categories here. You will need to upload images with these names to the corresponding folders in Firebase Storage.
};

export const getImageUrl = (folder: string, specificImage?: string) => {
  let imageName = '';

  if (specificImage) {
    // If a specific image name is provided, use it.
    imageName = `${folder}/${specificImage}`;
  } else if (folder === 'background_images') {
    // For the main background, stick to the random number logic.
    const imageNumber = Math.floor(Math.random() * 120) + 1;
    imageName = `${folder}/${imageNumber}.jpg`;
  } else {
    // For other folders, pick a random image from the predefined map.
    const imageList = imageMap[folder];
    if (imageList && imageList.length > 0) {
      const randomImage = imageList[Math.floor(Math.random() * imageList.length)];
      imageName = `${folder}/${randomImage}`;
    } else {
      // Fallback if the folder is not in the map or has no images.
      return 'https://placehold.co/300x160.png';
    }
  }

  const encodedImageName = encodeURIComponent(imageName);
  const imageUrl = `${BUCKET_URL}/${encodedImageName}?alt=media`;

  // Only store the main background image in localStorage
  if (folder === 'background_images' && typeof window !== 'undefined') {
    localStorage.setItem('backgroundImageUrl', imageUrl);
  }

  return imageUrl;
};
