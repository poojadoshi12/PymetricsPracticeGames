import React, { useState } from 'react';
import { User, Users, ArrowRight, DollarSign } from 'lucide-react';

const MoneyExchange1 = () => {
  const [step, setStep] = useState('start'); // start, offer, processing, result, fairness
  const [playerMoney, setPlayerMoney] = useState(10);
  const [partnerMoney, setPartnerMoney] = useState(0);
  const [offer, setOffer] = useState(5);
  const [returned, setReturned] = useState(0);
  const [fairness, setFairness] = useState(5);

  const handleOfferChange = (e) => {
    setOffer(Number(e.target.value));
  };

  const submitOffer = () => {
    setStep('processing');
    setPlayerMoney(10 - offer);

    // Simulate partner logic
    setTimeout(() => {
      const received = offer * 3;
      // Partner returns random amount between 0 and received
      // In a trust game, a "fair" partner might return half of total or initial investment
      // Let's simulate a somewhat greedy but not terrible partner
      const partnerKeeps = Math.floor(Math.random() * (received * 0.6));
      const amountReturned = received - partnerKeeps;

      setReturned(amountReturned);
      setPartnerMoney(partnerKeeps);
      setPlayerMoney(prev => prev + amountReturned);
      setStep('result');
    }, 2000);
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
      <div className="card mb-8" style={{ padding: '2rem' }}>
        <h2 className="text-2xl font-bold mb-4">Money Exchange #1</h2>
        <p className="text-secondary mb-4">
          You have <span className="text-success font-bold">$10</span>.
          <br />
          You can send money to your partner. It will be <span className="text-accent-primary font-bold">TRIPLED</span>.
          <br />
          Your partner will then decide how much to return to you.
        </p>
      </div>

      <div className="flex justify-between items-center mb-12 px-8">
        <div className="text-center">
          <div className="bg-slate-700 p-4 rounded-full mb-2 mx-auto w-16 h-16 flex items-center justify-center">
            <User size={32} />
          </div>
          <div className="font-bold">You</div>
          <div className="text-success text-xl">${playerMoney}</div>
        </div>

        <div className="flex-1 px-4 text-center">
          {step === 'processing' && (
            <div className="animate-pulse text-accent-primary font-bold">
              Partner is deciding...
            </div>
          )}
          {step === 'result' && (
            <div className="text-success font-bold flex flex-col items-center">
              <ArrowRight size={24} className="mb-1 rotate-180" />
              Received ${returned}
            </div>
          )}
        </div>

        <div className="text-center">
          <div className="bg-slate-700 p-4 rounded-full mb-2 mx-auto w-16 h-16 flex items-center justify-center">
            <Users size={32} />
          </div>
          <div className="font-bold">Partner</div>
          <div className="text-success text-xl">
            {step === 'start' || step === 'offer' ? '$0' : '?'}
          </div>
        </div>
      </div>

      {step === 'start' && (
        <button onClick={() => setStep('offer')} className="btn btn-primary text-xl">
          Start Transaction
        </button>
      )}

      {step === 'offer' && (
        <div className="card" style={{ padding: '2rem' }}>
          <h3 className="text-xl font-bold mb-4">How much will you send?</h3>
          <div className="flex items-center justify-center gap-4 mb-6">
            <input
              type="range"
              min="0"
              max="10"
              step="1"
              value={offer}
              onChange={handleOfferChange}
              className="w-full max-w-xs accent-accent-primary"
            />
            <div className="text-2xl font-bold w-12">${offer}</div>
          </div>
          <button onClick={submitOffer} className="btn btn-primary w-full">
            Send Money
          </button>
        </div>
      )}

      {step === 'result' && (
        <div className="card" style={{ padding: '2rem' }}>
          <h3 className="text-xl font-bold mb-4">Transaction Complete</h3>
          <p className="mb-6">
            You sent ${offer} (became ${offer * 3}).
            <br />
            Partner returned ${returned}.
            <br />
            <span className="text-xl">Your Final Balance: <span className="text-success font-bold">${playerMoney}</span></span>
          </p>
          <button onClick={() => setStep('fairness')} className="btn btn-primary w-full">
            Next
          </button>
        </div>
      )}

      {step === 'fairness' && (
        <div className="card" style={{ padding: '2rem' }}>
          <h3 className="text-xl font-bold mb-4">Rate Fairness</h3>
          <p className="mb-6 text-secondary">
            How fair was your partner?
            <br />
            (0 = Unfair, 10 = Very Fair)
          </p>
          <div className="flex items-center justify-center gap-4 mb-8">
            <input
              type="range"
              min="0"
              max="10"
              step="1"
              value={fairness}
              onChange={(e) => setFairness(Number(e.target.value))}
              className="w-full max-w-xs accent-accent-primary"
            />
            <div className="text-2xl font-bold w-12">{fairness}</div>
          </div>
          <button onClick={() => window.location.reload()} className="btn btn-primary">Submit & Finish</button>
        </div>
      )}
    </div>
  );
};

export default MoneyExchange1;
