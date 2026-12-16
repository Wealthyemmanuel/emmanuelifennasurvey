import React from 'react';
import { CountdownTimer } from './components/CountdownTimer';
import { SystemeIoForm } from './components/SystemeIoForm';
import bookMockupImg from './assets/images/book_mockup.png';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] text-neutral-900 font-sans antialiased selection:bg-amber-200 selection:text-neutral-900">
      {/* 7-Day Simple Countdown Timer */}
      <CountdownTimer />

      {/* Main Single-Column Letter Container */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Simple Bold Headline */}
        <div className="text-center mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-extrabold text-neutral-900 font-serif leading-tight">
            How to Turn a Personal Letter to a Friend Into Persuasive Affiliate Review Copy
          </h1>
        </div>

        {/* Product Book Mockup Picture */}
        <div className="flex justify-center mb-10">
          <img
            src={bookMockupImg}
            alt="How to Turn a Personal Letter to a Friend Into Persuasive Affiliate Review Copy"
            className="w-56 sm:w-72 md:w-80 h-auto drop-shadow-2xl rounded-sm"
          />
        </div>

        {/* The Exact Letter Body */}
        <div className="bg-white rounded-xl border border-neutral-200/90 shadow-xs p-6 sm:p-10 md:p-12 space-y-6 text-neutral-800 font-serif text-lg sm:text-xl leading-relaxed">
          <p className="text-neutral-900 font-semibold text-xl sm:text-2xl">
            Dear Friend,
          </p>

          <p>
            I know that your time is valuable, so I’ll get right to the point.
          </p>

          <p className="text-2xl sm:text-3xl font-bold text-red-600 font-sans tracking-tight">
            I need your advice!
          </p>

          <p>
            I’m putting the finishing touches on a new ebook called{' '}
            <strong className="text-neutral-900 font-bold">
              “How to Turn a Review Letter to a Friend Into Persuasive Affiliate Copy,”
            </strong>{' '}
            and I want to make sure that I don’t leave anything out.
          </p>

          <p>
            So, will you let me know your biggest questions about converting cold traffic to buyers? It could be anything...{' '}
            <em className="text-neutral-900 italic">even if you think it’s silly.</em>
          </p>

          <p>
            All you have to do is type your answers in the 3 boxes below and click submit. In exchange for your advice, if you also leave your email address, I’ll send you a free copy of the ebook before we release it to the market. (Should be ready in a few weeks.)
          </p>

          <div className="pt-2">
            <p className="font-sans font-bold text-neutral-900 text-lg sm:text-xl">
              Ok, here’s the easy form:
            </p>
          </div>

          {/* The Systeme.io Survey Form */}
          <div className="my-6 font-sans">
            <SystemeIoForm />
          </div>

          {/* Privacy Guarantee Note */}
          <p className="text-xs sm:text-sm text-neutral-500 font-sans italic">
            * We will never sell or rent your email address to any unauthorized third party.
          </p>

          {/* Sign-Off */}
          <p className="pt-4">
            Thank you very much for helping make this the best{' '}
            <strong className="text-neutral-900 font-semibold">
              “How to Turn a Review Letter to a Friend Into Persuasive Affiliate Copy”
            </strong>{' '}
            resource possible.
          </p>

          <div className="pt-2">
            <p className="text-base text-neutral-700">Sincerely,</p>
            <p className="font-['Caveat',cursive] text-4xl sm:text-5xl text-neutral-900 font-bold tracking-wide my-2">
              Emmanuel Ifenna
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
