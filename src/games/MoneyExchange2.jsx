import React, { useState } from 'react';
import { User, Users, ArrowRight, Heart, ArrowLeftRight } from 'lucide-react';

const MoneyExchange2 = () => {
  const [round, setRound] = useState(1);
  const [step, setStep] = useState('start'); // start, offer, result, fairness, finished
  const [playerMoney, setPlayerMoney] = useState(10);
  const [partnerMoney, setPartnerMoney] = useState(5);
  const [offer, setOffer] = useState(0);
  const [fairness, setFairness] = useState(5);

  const handleOfferChange = (e) => {
    setOffer(Number(e.target.value));
  };

  const startRound = () => {
    if (round === 1) {
      setPlayerMoney(10);
      setPartnerMoney(5);
      setOffer(0);
    } else {
      setPlayerMoney(5);
      setPartnerMoney(5);
      setOffer(0);
    }
    setStep('offer');
  };

  const submitOffer = () => {
    if (round === 1) {
      // Round 1: Give $0-$5
      setPlayerMoney(10 - offer);
      setPartnerMoney(5 + offer);
    } else {
      // Round 2: Give/Take -$5 to +$5
      // offer is between -5 and 5
      setPlayerMoney(5 - offer);
      setPartnerMoney(5 + offer);
    }
    setStep('result');
  };

  const submitFairness = () => {
    if (round === 1) {
      setRound(2);
      setStep('start');
    } else {
      setStep('finished');
    }
  };

  if (step === 'finished') {
    return (
      <div className="text-center card" style={{ maxWidth: '500px', margin: '0 auto', padding: '3rem' }}>
        <h2 className="text-2xl font-bold mb-4">Game Over!</h2>
        <p className="text-xl mb-6">Thank you for participating.</p>
        <button onClick={() => window.location.reload()} className="btn btn-primary">Play Again</button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
      <div className="card mb-8" style={{ padding: '2rem' }}>
        <h2 className="text-2xl font-bold mb-4">Money Exchange #2 - Round {round}</h2>
        {round === 1 ? (
          <p className="text-secondary mb-4">
            You have <span className="text-success font-bold">$10</span>. Partner has <span className="text-success font-bold">$5</span>.
            <br />
            You can give up to $5 to your partner.
          </p>
        ) : (
          <p className="text-secondary mb-4">
            Both have <span className="text-success font-bold">$5</span>.
            <br />
            You can <span className="text-success">GIVE</span> or <span className="text-danger">TAKE</span> up to $5.
          </p>
        )}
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
          {step === 'result' && (
            <div className="text-accent-primary font-bold flex flex-col items-center">
              {offer > 0 ? (
                <>
                  <Heart size={32} className="mb-2 text-danger" fill="currentColor" />
                  Gift Sent
                </>
              ) : offer < 0 ? (
                <>
                  <ArrowLeftRight size={32} className="mb-2 text-warning" />
                  Taken
                </>
              ) : (
                <span className="text-secondary">No Change</span>
              )}
            </div>
          )}
        </div>

        <div className="text-center">
          <div className="bg-slate-700 p-4 rounded-full mb-2 mx-auto w-16 h-16 flex items-center justify-center">
            <Users size={32} />
          </div>
          <div className="font-bold">Partner</div>
          <div className="text-success text-xl">${partnerMoney}</div>
        </div>
      </div>

      {step === 'start' && (
        <button onClick={startRound} className="btn btn-primary text-xl">
          Start Round {round}
        </button>
      )}

      {step === 'offer' && (
        <div className="card" style={{ padding: '2rem' }}>
          <h3 className="text-xl font-bold mb-4">
            {round === 1 ? 'How much will you give?' : 'Give (+) or Take (-)?'}
          </h3>
          <div className="flex items-center justify-center gap-4 mb-6">
            <input
              type="range"
              min={round === 1 ? "0" : "-5"}
              max="5"
              step="1"
              value={offer}
              onChange={handleOfferChange}
              className="w-full max-w-xs accent-accent-primary"
            />
            <div className={`text-2xl font-bold w-16 ${offer < 0 ? 'text-danger' : 'text-success'}`}>
              {offer > 0 ? '+' : ''}{offer}
            </div>
          </div>
          <button onClick={submitOffer} className="btn btn-primary w-full">
            Confirm
          </button>
        </div>
      )}

      {step === 'result' && (
        <div className="card" style={{ padding: '2rem' }}>
          <h3 className="text-xl font-bold mb-4">Transaction Complete</h3>
          <p className="mb-6">
            {offer > 0 ? `You gave $${offer}.` : offer < 0 ? `You took $${Math.abs(offer)}.` : 'You did nothing.'}
            <br />
            <span className="text-secondary text-sm">Now rate the fairness.</span>
          </p>
          <button onClick={() => setStep('fairness')} className="btn btn-primary">Next</button>
        </div>
      )}

      {step === 'fairness' && (
        <div className="card" style={{ padding: '2rem' }}>
          <h3 className="text-xl font-bold mb-4">Rate Fairness</h3>
          <p className="mb-6 text-secondary">
            How fair was this transaction?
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
          <button onClick={submitFairness} className="btn btn-primary">Submit</button>
        </div>
      )}
    </div>
  );
};

export default MoneyExchange2;
