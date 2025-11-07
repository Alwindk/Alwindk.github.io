const ERROR_TRACKING_KEY = 'vcaIncorrectlyAnsweredIds';

/**
 * Retrieves the list of incorrectly answered question IDs from localStorage.
 * @returns An array of question IDs.
 */
export const getIncorrectlyAnsweredIds = (): number[] => {
  try {
    const idsJson = localStorage.getItem(ERROR_TRACKING_KEY);
    if (idsJson) {
      const ids = JSON.parse(idsJson);
      // Basic validation to ensure it's an array of numbers
      if (Array.isArray(ids) && ids.every(id => typeof id === 'number')) {
        return ids;
      }
    }
  } catch (error) {
    console.error("Could not parse incorrectly answered IDs from localStorage", error);
  }
  return [];
};

/**
 * Saves the list of incorrectly answered question IDs to localStorage.
 * @param ids - An array of question IDs to save.
 */
const saveIncorrectlyAnsweredIds = (ids: number[]) => {
  try {
    localStorage.setItem(ERROR_TRACKING_KEY, JSON.stringify(ids));
  } catch (error) {
    console.error("Could not save incorrectly answered IDs to localStorage", error);
  }
};

/**
 * Adds a question ID to the list of incorrectly answered questions.
 * Ensures that no duplicates are added.
 * @param questionId - The ID of the question answered incorrectly.
 */
export const addIncorrectAnswer = (questionId: number) => {
  const currentIds = getIncorrectlyAnsweredIds();
  if (!currentIds.includes(questionId)) {
    const updatedIds = [...currentIds, questionId];
    saveIncorrectlyAnsweredIds(updatedIds);
  }
};

/**
 * Removes a question ID from the list of incorrectly answered questions.
 * This is typically used when a user answers a previously incorrect question correctly.
 * @param questionId - The ID of the question to remove.
 */
export const removeCorrectAnswer = (questionId: number) => {
  const currentIds = getIncorrectlyAnsweredIds();
  if (currentIds.includes(questionId)) {
    const updatedIds = currentIds.filter(id => id !== questionId);
    saveIncorrectlyAnsweredIds(updatedIds);
  }
};