import React, { useState } from 'react';
import FloatingHearts from './components/FloatingHearts';
import Hero from './components/Hero';
import Story from './components/Story';
import Reunion from './components/Reunion';
import Message from './components/Message';

function App() {
  const [step, setStep] = useState(0);

  const nextStep = () => setStep(s => s + 1);

  return (
    <div className="app-container">
      <div className="bg-hearts" />
      <FloatingHearts />

      {step === 0 && <Hero onStart={nextStep} />}
      {step === 1 && <Story onNext={nextStep} />}
      {step === 2 && <Reunion onNext={nextStep} />}
      {step === 3 && <Message />}
    </div>
  );
}

export default App;
