import { useState, useEffect } from 'react';
import LandingScreen from './screens/LandingScreen';
import MainBoxesScreen from './screens/MainBoxesScreen';
import FinalQuestionScreen from './screens/FinalQuestionScreen';
import OutcomeScreen from './screens/OutcomeScreen';
import EndMessageScreen from './screens/EndMessageScreen';
import BackgroundAudioController from './components/BackgroundAudioController';
import FadeTransition from './components/FadeTransition';

type AppState = 'landing' | 'boxes' | 'final-question' | 'outcome' | 'end';
type OutcomeType = 'yes' | 'no' | null;

function App() {
    const [appState, setAppState] = useState<AppState>('landing');
    const [outcome, setOutcome] = useState<OutcomeType>(null);
    const [audioEnabled, setAudioEnabled] = useState(false);

    const handleLandingClick = () => {
        setAppState('boxes');
        setAudioEnabled(true);
    };

    const handleBoxesComplete = () => {
        setAppState('final-question');
    };

    const handleYesClick = () => {
        setOutcome('yes');
        setAppState('outcome');
    };

    const handleNoClick = () => {
        setOutcome('no');
        setAppState('outcome');
    };

    const handleOutcomeComplete = () => {
        setAppState('end');
    };

    return (
        <div className="min-h-screen w-full overflow-x-hidden">
            <BackgroundAudioController enabled={audioEnabled} />
            
            <FadeTransition show={appState === 'landing'}>
                <LandingScreen onClickMe={handleLandingClick} />
            </FadeTransition>

            <FadeTransition show={appState === 'boxes'}>
                <MainBoxesScreen onComplete={handleBoxesComplete} />
            </FadeTransition>

            <FadeTransition show={appState === 'final-question'}>
                <FinalQuestionScreen onYes={handleYesClick} onNo={handleNoClick} />
            </FadeTransition>

            <FadeTransition show={appState === 'outcome'}>
                <OutcomeScreen outcome={outcome!} onComplete={handleOutcomeComplete} />
            </FadeTransition>

            <FadeTransition show={appState === 'end'}>
                <EndMessageScreen />
            </FadeTransition>
        </div>
    );
}

export default App;
