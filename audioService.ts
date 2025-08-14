// URLs for the sound effects
export const CORRECT_ANSWER_SOUND_URL = 'https://actions.google.com/sounds/v1/positive/success.ogg';
export const INCORRECT_ANSWER_SOUND_URL = 'https://actions.google.com/sounds/v1/errors/error_swoop.ogg';

// A cache to store created Audio objects
const audioCache: { [key: string]: HTMLAudioElement } = {};

/**
 * Plays an audio file from a given URL.
 * Caches the Audio object for subsequent plays to reduce latency.
 * @param url The URL of the audio file to play.
 */
export const playAudio = (url: string) => {
    try {
        if (!audioCache[url]) {
            audioCache[url] = new Audio(url);
        }
        
        // Reset playback to the beginning in case it's played again quickly
        audioCache[url].currentTime = 0;
        
        const playPromise = audioCache[url].play();

        if (playPromise !== undefined) {
            playPromise.catch(error => {
                // Autoplay was prevented. This is common in browsers.
                // We can log this for debugging but it's not a critical app error.
                console.warn(`Audio playback failed for ${url}:`, error);
            });
        }
    } catch (error) {
        console.error(`Error playing audio from ${url}:`, error);
    }
};
