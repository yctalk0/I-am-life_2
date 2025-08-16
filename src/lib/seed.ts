
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyDf3eyA61vehW7lKQnU_1wPWXRCtJOR8pk",
    authDomain: "affirmation-station-tc7qu.firebaseapp.com",
    projectId: "affirmation-station-tc7qu",
    storageBucket: "affirmation-station-tc7qu.appspot.com",
    messagingSenderId: "1060188898957",
    appId: "1:1060188898957:web:a438716aa086e182c444c4",
    measurementId: "G-VGQ9JB4H5Q"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

const planetaryData = [
    { name: 'Sun', description: 'Represents self, personality, and ego.' },
    { name: 'Moon', description: 'Represents emotions, moods, and feelings.' },
    { name: 'Mercury', description: 'Represents communication, mentality, and thinking patterns.' },
    { name: 'Venus', description: 'Represents love, beauty, and money.' },
    { name: 'Mars', description: 'Represents action, desire, and aggression.' },
    { name: 'Jupiter', description: 'Represents luck, growth, and optimism.' },
    { name: 'Saturn', description: 'Represents discipline, fears, and challenges.' },
    { name: 'Uranus', description: 'Represents change, originality, and upheaval.' },
    { name: 'Neptune', description: 'Represents dreams, intuition, and healing.' },
    { name: 'Pluto', description: 'Represents power, transformation, and rebirth.' },
];

const chakraData = [
    { name: 'Root Chakra', description: 'Located at the base of the spine, it governs our sense of stability and security.' },
    { name: 'Sacral Chakra', description: 'Located in the lower abdomen, it is the center of our creativity and sensuality.' },
    { name: 'Solar Plexus Chakra', description: 'Located in the upper abdomen, it is the source of our personal power and self-esteem.' },
    { name: 'Heart Chakra', description: 'Located in the center of the chest, it is the bridge between the lower and upper chakras, and represents our ability to love and be loved.' },
    { name: 'Throat Chakra', description: 'Located in the throat, it is our center of communication and self-expression.' },
    { name: 'Third Eye Chakra', description: 'Located between the eyebrows, it is the center of our intuition and foresight.' },
    { name: 'Crown Chakra', description: 'Located at the top of the head, it is our connection to the divine.' },
];

async function seedData() {
    try {
        const planetaryCollection = collection(db, "planetary");
        for (const planet of planetaryData) {
            await addDoc(planetaryCollection, planet);
        }
        console.log("Successfully seeded planetary data");

        const chakraCollection = collection(db, "chakra");
        for (const chakra of chakraData) {
            await addDoc(chakraCollection, chakra);
        }
        console.log("Successfully seeded chakra data");

    } catch (error) {
        console.error("Error seeding data: ", error);
    }
}

seedData();
