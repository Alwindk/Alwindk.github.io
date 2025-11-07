import { TestResult } from '../types';

const RESULTS_KEY = 'vcaTestResults';
const MAX_RESULTS = 10; // Store the last 10 results

export const getTestResults = (): TestResult[] => {
  try {
    const resultsJson = localStorage.getItem(RESULTS_KEY);
    if (resultsJson) {
      return JSON.parse(resultsJson);
    }
  } catch (error) {
    console.error("Could not parse test results from localStorage", error);
  }
  return [];
};

export const saveTestResult = (newResult: TestResult) => {
  try {
    const existingResults = getTestResults();
    const updatedResults = [newResult, ...existingResults].slice(0, MAX_RESULTS);
    localStorage.setItem(RESULTS_KEY, JSON.stringify(updatedResults));
  } catch (error) {
    console.error("Could not save test result to localStorage", error);
  }
};
