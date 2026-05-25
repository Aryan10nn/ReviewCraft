import { useState } from 'react';
import Footer from './components/Footer';
import GeneratorForm from './components/GeneratorForm';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import ReviewGrid from './components/ReviewGrid';
import Toast from './components/Toast';
import { generateReviews, getReviewSignature } from './utils/reviewEngine';

const REVIEW_HISTORY_KEY = 'reviewcraft-used-review-signatures';

function readReviewHistory() {
  try {
    return JSON.parse(window.localStorage.getItem(REVIEW_HISTORY_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveReviewHistory(history) {
  try {
    window.localStorage.setItem(REVIEW_HISTORY_KEY, JSON.stringify(history));
  } catch {
    // The app can still generate reviews if storage is unavailable.
  }
}

export default function App() {
  const [placeName, setPlaceName] = useState('Fit24');
  const [tone, setTone] = useState('frustrated');
  const [length, setLength] = useState('medium');
  const [reviews, setReviews] = useState([]);
  const [usedReviewSignatures, setUsedReviewSignatures] = useState(readReviewHistory);
  const [isGenerating, setIsGenerating] = useState(false);
  const [toast, setToast] = useState(null);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const showToast = (message) => {
    const id = Date.now();
    setToast({ id, message });
    window.setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 2400);
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    setReviews([]);
    scrollToSection('results');

    window.setTimeout(() => {
      const nextReviews = generateReviews({
        placeName,
        tone,
        length,
        count: 1,
        excludeReviews: usedReviewSignatures,
      });
      const nextHistory = [
        ...usedReviewSignatures,
        ...nextReviews.map((review) => getReviewSignature(review.review)),
      ];

      setReviews(nextReviews);
      setUsedReviewSignatures(nextHistory);
      saveReviewHistory(nextHistory);
      setIsGenerating(false);
      window.setTimeout(() => scrollToSection('results'), 0);
    }, 800);
  };

  const copyText = async (text, successMessage) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }

      showToast(successMessage);
      return true;
    } catch {
      showToast('Copy failed. Please try again.');
      return false;
    }
  };

  const handleCopyReview = (review) => copyText(review, 'Review copied to clipboard!');

  const handleClear = () => {
    setReviews([]);
    showToast('Review cleared');
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-craft-black text-craft-text">
      <Hero onStart={() => scrollToSection('generator')} />

      <section
        id="generator"
        className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
      >
        <GeneratorForm
          placeName={placeName}
          setPlaceName={setPlaceName}
          tone={tone}
          setTone={setTone}
          length={length}
          setLength={setLength}
          onGenerate={handleGenerate}
          isGenerating={isGenerating}
        />

        <ReviewGrid
          reviews={reviews}
          isGenerating={isGenerating}
          onCopyReview={handleCopyReview}
          onRegenerate={handleGenerate}
          onClear={handleClear}
        />
      </section>

      <HowItWorks />
      <Footer />
      <Toast toast={toast} />
    </main>
  );
}
