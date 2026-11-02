import { explainOperation } from './lessonMeaning';
export function explainAction(label: string, level = 'L01') {
  return explainOperation(label, level);
}
