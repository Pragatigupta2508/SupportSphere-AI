import natural from "natural";
import { trainingData } from "./intents";

const classifier = new natural.BayesClassifier();

trainingData.forEach((item) => {
  classifier.addDocument(item.text, item.intent);
});

classifier.train();

export default classifier;