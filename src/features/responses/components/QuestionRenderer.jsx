import { QUESTION_TYPES } from '@/utils/constants';
import TextQuestion from './TextQuestion';
import SingleChoiceQuestion from './SingleChoiceQuestion';
import MultipleChoiceQuestion from './MultipleChoiceQuestion';
import RatingQuestion from './RatingQuestion';

const rendererMap = {
  [QUESTION_TYPES.TEXT]: TextQuestion,
  [QUESTION_TYPES.SINGLE_CHOICE]: SingleChoiceQuestion,
  [QUESTION_TYPES.MULTIPLE_CHOICE]: MultipleChoiceQuestion,
  [QUESTION_TYPES.RATING]: RatingQuestion,
};

export default function QuestionRenderer({ question, value, onChange, index }) {
  const Component = rendererMap[question.question_type];

  if (!Component) {
    return <p className="text-sm text-slate-500">Unsupported question type</p>;
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6">
      <div className="mb-4">
        <div className="flex items-start gap-2">
          <span className="text-sm font-medium text-slate-400 mt-0.5">{index + 1}.</span>
          <div>
            <h3 className="text-base font-medium text-slate-900">
              {question.text}
              {question.is_required && <span className="text-danger-500 ml-1">*</span>}
            </h3>
          </div>
        </div>
      </div>
      <div className="ml-6">
        <Component question={question} value={value} onChange={onChange} />
      </div>
    </div>
  );
}
