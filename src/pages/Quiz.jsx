import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb';

const Quiz = () => {
  const [fields, setFields] = useState([]);
  const [selectedField, setSelectedField] = useState('');
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(true);
  const [quizStarted, setQuizStarted] = useState(false);
  const [courses, setCourses] = useState([]);
  const [recommendedCourses, setRecommendedCourses] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      try {
        const quizResponse = await fetch('/data/quiz.json');
        const quizData = await quizResponse.json();

        const courseResponse = await fetch('/data/course.json');
        const courseData = await courseResponse.json();

        const uniqueFields = [...new Set(quizData.map(item => item.field))];
        setFields(uniqueFields);
        setCourses(courseData);
        setLoading(false);
      } catch (error) {
        console.error('Error loading data:', error);
        setLoading(false);
      }
    };

    loadData();
  }, []);

  useEffect(() => {
    if (selectedField) {
      const loadQuestions = async () => {
        try {
          const [quizResponse, courseResponse] = await Promise.all([
            fetch('/data/quiz.json'),
            fetch('/data/course.json')
          ]);

          const [quizData, courseData] = await Promise.all([
            quizResponse.json(),
            courseResponse.json()
          ]);

          const fieldQuestions = quizData.filter(item => item.field === selectedField);
          setQuestions(fieldQuestions);

          if (courses.length === 0) {
            setCourses(courseData);
          }
        } catch (error) {
          console.error('Error loading questions:', error);
        }
      };
      loadQuestions();
    }
  }, [selectedField, courses.length]);

  const handleFieldSelect = (field) => {
    setSelectedField(field);
    setQuizStarted(true);
    setCurrentQuestionIndex(0);
    setSelectedAnswer('');
    setAnswers({});
    setShowResult(false);
  };

  const handleAnswerSelect = (answer) => {
    setSelectedAnswer(answer);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer) {
      const newAnswers = {
        ...answers,
        [questions[currentQuestionIndex].id]: selectedAnswer
      };
      setAnswers(newAnswers);

      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setSelectedAnswer('');
      } else {
        setShowResult(true);
      }
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setSelectedAnswer(answers[questions[currentQuestionIndex - 1].id] || '');
    }
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach(question => {
      if (answers[question.id] === question.answer) {
        correct++;
      }
    });
    return Math.round((correct / questions.length) * 100);
  };

  const getRecommendedCourses = () => {
    const correctCount = questions.filter(question =>
      answers[question.id] === question.answer
    ).length;

    const totalQuestions = questions.length;

    console.log('Debug Info:', {
      correctCount,
      totalQuestions,
      selectedField,
      coursesLength: courses.length
    });

    let recommended = [];

    if (correctCount === 5) {
      recommended = courses.filter(course =>
        course.field === selectedField &&
        course.tags.includes('advanced')
      );
      console.log('5 correct - advanced courses:', recommended);

      if (recommended.length === 0) {
        recommended = courses.filter(course => course.tags.includes('advanced'));
        console.log('No advanced courses in field, getting any advanced courses:', recommended);
      }
    } else if (correctCount === 0) {
      recommended = courses.filter(course =>
        course.field === selectedField &&
        course.tags.includes('basic')
      );
      console.log('5 wrong - basic courses:', recommended);

      if (recommended.length === 0) {
        recommended = courses.filter(course => course.tags.includes('basic'));
        console.log('No basic courses in field, getting any basic courses:', recommended);
      }
    } else {
      const wrongAnswers = questions.filter(question =>
        answers[question.id] !== question.answer
      );

      wrongAnswers.forEach(wrongQuestion => {
        console.log('Wrong question:', wrongQuestion.tag);
        const matchingCourses = courses.filter(course =>
          course.field === selectedField &&
          course.tags.includes(wrongQuestion.tag)
        );
        console.log('Matching courses for tag', wrongQuestion.tag, ':', matchingCourses);
        recommended.push(...matchingCourses);
      });
    }

    const uniqueCourses = recommended.filter((course, index, self) =>
      index === self.findIndex(c => c.id === course.id)
    ).slice(0, 5);

    console.log('Final recommended courses:', uniqueCourses);
    return uniqueCourses;
  };

  const getScoreMessage = (score) => {
    if (score >= 80) return "Excellent! You have strong knowledge in this field.";
    if (score >= 60) return "Good job! You have decent knowledge in this field.";
    if (score >= 40) return "Not bad, but there's room for improvement.";
    return "Keep learning! This field needs more study.";
  };

  const handleRetakeQuiz = () => {
    setQuizStarted(false);
    setSelectedField('');
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setSelectedAnswer('');
    setAnswers({});
    setShowResult(false);
  };

  const handleBackToHome = () => {
    navigate('/home');
  };

  if (loading) {
    return (
      <div className="container">
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-gray-600">Loading quiz data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <Breadcrumb items={[
        { label: 'Home', to: '/home' },
        { label: 'Quiz' }
      ]} />

      <div className="max-w-4xl mx-auto">
        {!quizStarted ? (
          <>
            <div className="page-header">
              <h1>Career Knowledge Quiz</h1>
              <p>Test your knowledge in different career fields. Choose a field from the dropdown to get started!</p>
            </div>

            <div className="flex flex-col items-center justify-center py-8">
              <div className="w-full max-w-md">
                <div className="relative">
                  <select
                    value={selectedField}
                    onChange={(e) => setSelectedField(e.target.value)}
                    className="w-full p-4 text-lg border-2 border-gray-300 rounded-lg focus:border-primary focus:outline-none appearance-none bg-white cursor-pointer"
                    style={{ textAlign: 'left' }}
                  >
                    <option value="">Select a career field...</option>
                    {fields.map((field, index) => {
                      return (
                        <option key={field} value={field}>
                          {field}
                        </option>
                      );
                    })}
                  </select>

                  <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                {selectedField && (
                  <div className="mt-6 text-center">
                    <button
                      onClick={() => handleFieldSelect(selectedField)}
                      className="btn btn-primary btn-lg w-full"
                    >
                      Start Quiz - {selectedField}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </>
        ) : !showResult ? (
          // Quiz Screen
          <div className="py-8">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-600">
                    Question {currentQuestionIndex + 1} of {questions.length}
                  </span>
                  <span className="text-sm font-medium text-primary">
                    {selectedField}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                  ></div>
                </div>
              </div>

              {questions[currentQuestionIndex] && (
                <>
                  <h2 className="text-2xl font-bold text-gray-800 mb-8">
                    {questions[currentQuestionIndex].question}
                  </h2>

                  <div className="space-y-4 mb-8">
                    {questions[currentQuestionIndex].options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => handleAnswerSelect(option)}
                        className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-200 ${selectedAnswer === option
                            ? 'border-primary bg-blue-50 text-primary'
                            : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                          }`}
                      >
                        <div className="flex items-center">
                          <div className={`w-4 h-4 rounded-full border-2 mr-3 ${selectedAnswer === option
                              ? 'border-primary bg-primary'
                              : 'border-gray-300'
                            }`}>
                            {selectedAnswer === option && (
                              <div className="w-2 h-2 bg-white rounded-full m-0.5"></div>
                            )}
                          </div>
                          <span className="font-medium">{option}</span>
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="flex justify-between">
                    <button
                      onClick={handlePreviousQuestion}
                      disabled={currentQuestionIndex === 0}
                      className="btn btn-outline disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Previous
                    </button>

                    <button
                      onClick={handleNextQuestion}
                      disabled={!selectedAnswer}
                      className="btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {currentQuestionIndex === questions.length - 1 ? 'Finish Quiz' : 'Next'}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        ) : (
          <div className="py-8">
            <div className="bg-white rounded-lg shadow-lg p-8 text-center">
              <div className="text-6xl mb-6">
                {calculateScore() >= 80 ? "🎉" : calculateScore() >= 60 ? "👍" : ""}
              </div>

              <h2 className="text-3xl font-bold text-gray-800 mb-4">Quiz Complete!</h2>

              <div className="mb-6">
                <div className="text-4xl font-bold text-primary mb-2">
                  {calculateScore()}%
                </div>
              </div>

              <p className="text-xl text-gray-700 mb-10 max-w-2xl mx-auto">
                {getScoreMessage(calculateScore())}
              </p>

              <div className="bg-gray-50 rounded-lg p-6 mb-10">
                <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">Question Review</h3>
                <div className="space-y-3">
                  {questions.map((question, index) => {
                    const userAnswer = answers[question.id];
                    const isCorrect = userAnswer === question.answer;

                    return (
                      <div key={question.id} className="flex items-center justify-between p-3 bg-white rounded-lg">
                        <span className="text-sm font-medium text-gray-700">
                          Q{index + 1}: {question.question.substring(0, 50)}...
                        </span>
                        <div className="flex items-center gap-2">
                          <span className={`text-sm font-medium ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                            {isCorrect ? '✓ Correct' : '✗ Wrong'}
                          </span>
                          {!isCorrect && (
                            <span className="text-xs text-gray-500">
                              Answer: {question.answer}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>


              {courses.length > 0 && getRecommendedCourses().length > 0 && (
                <div className="bg-blue-50 rounded-lg p-8 mb-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4 text-left">
                    {(() => {
                      const correctCount = questions.filter(question =>
                        answers[question.id] === question.answer
                      ).length;

                      if (correctCount === 5) {
                        return "Advanced Courses - Ready for the Next Level!";
                      } else if (correctCount === 0) {
                        return "Basic Courses - Build Your Foundation";
                      } else {
                        return "Recommended Courses to Improve Your Knowledge";
                      }
                    })()}
                  </h3>
                  <p className="text-gray-600 mb-4 text-left">
                    {(() => {
                      const correctCount = questions.filter(question =>
                        answers[question.id] === question.answer
                      ).length;

                      if (correctCount === 5) {
                        return "Excellent! You got all 5 questions correct. Here are some advanced courses to take your skills to the next level:";
                      } else if (correctCount === 0) {
                        return "Don't worry! Everyone starts somewhere. Here are some basic courses to help you build a strong foundation:";
                      } else {
                        return "Based on the questions you answered incorrectly, here are some courses that can help you improve:";
                      }
                    })()}
                  </p>
                  <div className="flex flex-wrap justify-center gap-4">
                    {getRecommendedCourses().map((course) => {
                      const isAdvanced = course.tags.includes('advanced');
                      const isBasic = course.tags.includes('basic');
                      const otherTags = course.tags.filter(tag => tag !== 'advanced' && tag !== 'basic');

                      return (
                        <div
                          key={course.id}
                          className="bg-white rounded-xl p-4 border border-gray-200 hover:border-blue-400 hover:shadow-lg transition-all duration-300 cursor-pointer flex-shrink-0 w-64"
                          onClick={() => navigate(`/course/${course.id}`)}
                        >
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="font-semibold text-gray-800 text-sm">{course.title}</h4>
                            <div className="flex flex-wrap gap-1">
                              {isAdvanced && (
                                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full font-medium">
                                  Advanced
                                </span>
                              )}
                              {isBasic && (
                                <span className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded-full font-medium">
                                  Basic
                                </span>
                              )}
                              {otherTags.length > 0 && (
                                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                                  {otherTags.join(', ')}
                                </span>
                              )}
                            </div>
                          </div>
                          <p className="text-xs text-gray-600">{course.description}</p>
                          <div className="mt-3 flex items-center text-blue-600 text-xs font-medium">
                            <span>View Course Details</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="flex gap-4 justify-center">
                <button
                  onClick={handleRetakeQuiz}
                  className="btn btn-primary"
                >
                  Take Another Quiz
                </button>
                <button
                  onClick={handleBackToHome}
                  className="btn btn-primary"
                >
                  Back to Home
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Quiz;