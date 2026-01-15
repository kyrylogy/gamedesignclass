import { useState, useEffect } from 'react';
import './App.css';

interface Zone {
  id: string;
  name: string;
  color: string;
  hoverColor: string;
}

interface Event {
  title: string;
  description: string;
  options: string[];
}

const ZONES: Zone[] = [
  { id: 'red', name: 'Politics', color: 'bg-red-500', hoverColor: 'hover:bg-red-600' },
  { id: 'blue', name: 'Economy', color: 'bg-blue-500', hoverColor: 'hover:bg-blue-600' },
  { id: 'green', name: 'Environment', color: 'bg-green-500', hoverColor: 'hover:bg-green-600' },
  { id: 'yellow', name: 'Technology', color: 'bg-yellow-500', hoverColor: 'hover:bg-yellow-600' },
  { id: 'purple', name: 'Society', color: 'bg-purple-500', hoverColor: 'hover:bg-purple-600' }
];

const EVENTS: Record<string, Event[]> = {
  red: [
    {
      title: 'Election Crisis',
      description: 'A disputed election threatens regional stability. How will your nation respond?',
      options: ['Send peacekeepers', 'Impose sanctions', 'Offer mediation', 'Stay neutral']
    },
    {
      title: 'Border Dispute',
      description: 'Neighboring countries clash over territorial claims.',
      options: ['Military support', 'Diplomatic negotiation', 'International court', 'Close borders']
    }
  ],
  blue: [
    {
      title: 'Market Crash',
      description: 'Stock markets plunge 30% in a single day. What economic policy will you implement?',
      options: ['Emergency stimulus', 'Raise interest rates', 'Freeze trading', 'Let market stabilize']
    },
    {
      title: 'Trade War',
      description: 'Major trading partners impose tariffs on your exports.',
      options: ['Retaliate with tariffs', 'Seek WTO arbitration', 'Find new markets', 'Negotiate deal']
    }
  ],
  green: [
    {
      title: 'Climate Catastrophe',
      description: 'Extreme weather events devastate multiple regions. What action will you take?',
      options: ['Emergency climate fund', 'Renewable energy push', 'Disaster relief only', 'Research investment']
    },
    {
      title: 'Species Extinction',
      description: 'A critical ecosystem species faces immediate extinction.',
      options: ['Protected reserves', 'Captive breeding', 'Habitat restoration', 'Limited intervention']
    }
  ],
  yellow: [
    {
      title: 'AI Breakthrough',
      description: 'A powerful new AI system raises ethical and security concerns.',
      options: ['Strict regulation', 'Open development', 'Military application', 'International treaty']
    },
    {
      title: 'Cyber Attack',
      description: 'Critical infrastructure is targeted by sophisticated hackers.',
      options: ['Counter-attack', 'Strengthen defenses', 'International coalition', 'Offline backup systems']
    }
  ],
  purple: [
    {
      title: 'Refugee Crisis',
      description: 'Millions flee conflict and seek asylum in your region.',
      options: ['Open borders', 'Refugee camps', 'Selective admission', 'Financial aid only']
    },
    {
      title: 'Education Reform',
      description: 'Youth unemployment reaches record highs.',
      options: ['Free university', 'Vocational training', 'Tech bootcamps', 'Apprenticeships']
    }
  ]
};

function App() {
  const [screen, setScreen] = useState<string>('zone-select');
  const [selectedZone, setSelectedZone] = useState<Zone | null>(null);
  const [currentEvent, setCurrentEvent] = useState<Event | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(180);
  const [timerActive, setTimerActive] = useState<boolean>(false);
  const [votes, setVotes] = useState<Record<string, number>>({});
  const [hasVoted, setHasVoted] = useState<boolean>(false);

  useEffect(() => {
    let interval: number;
    if (timerActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(t => t - 1);
      }, 1000);
    } else if (timeLeft === 0 && timerActive) {
      setTimerActive(false);
      setScreen('voting');
    }
    return () => clearInterval(interval);
  }, [timerActive, timeLeft]);

  const selectZone = (zone: Zone) => {
    const zoneEvents = EVENTS[zone.id];
    // eslint-disable-next-line react-hooks/purity
    const randomEvent = zoneEvents[Math.floor(Math.random() * zoneEvents.length)];

    setSelectedZone(zone);
    setCurrentEvent(randomEvent);
    setScreen('event-card');
  };

  const startTimer = () => {
    setTimerActive(true);
    setScreen('discussion');
  };

  const castVote = (option: string) => {
    setVotes(prev => ({
      ...prev,
      [option]: (prev[option] || 0) + 1
    }));
    setHasVoted(true);
  };

  const finishVoting = () => {
    setScreen('results');
  };

  const resetGame = () => {
    setScreen('zone-select');
    setSelectedZone(null);
    setCurrentEvent(null);
    setTimeLeft(180);
    setTimerActive(false);
    setVotes({});
    setHasVoted(false);
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1 className="title">Global Events</h1>
          <p className="subtitle">Educational Board Game Companion</p>
        </header>

        {screen === 'zone-select' && (
          <div className="content">
            <h2 className="section-title">Select a Learning Zone</h2>
            <div className="zone-grid">
              {ZONES.map(zone => (
                <button
                  key={zone.id}
                  onClick={() => selectZone(zone)}
                  className={`zone-button ${zone.id}`}
                >
                  {zone.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {screen === 'event-card' && currentEvent && selectedZone && (
          <div className="card">
            <div className={`zone-badge ${selectedZone.id}`}>
              {selectedZone.name}
            </div>
            <h2 className="card-title">{currentEvent.title}</h2>
            <p className="card-description">{currentEvent.description}</p>

            <div className="options-section">
              <h3 className="options-title">Options to Consider:</h3>
              <ul className="options-list">
                {currentEvent.options.map((option, idx) => (
                  <li key={idx} className="option-item">
                    <span className="option-number">{idx + 1}</span>
                    {option}
                  </li>
                ))}
              </ul>
            </div>

            <button onClick={startTimer} className="primary-button">
              Start Discussion Timer
            </button>
          </div>
        )}

        {screen === 'discussion' && (
          <div className="card text-center">
            <div className="clock-icon">⏰</div>
            <h2 className="discussion-title">Discussion Time</h2>
            <div className="timer">{formatTime(timeLeft)}</div>
            <p className="discussion-text">Discuss the options with your team</p>
            <div className="info-box">
              <p>Voting will begin when the timer reaches 0:00</p>
            </div>
          </div>
        )}

        {screen === 'voting' && currentEvent && (
          <div className="card">
            <div className="voting-header">
              <span className="users-icon">👥</span>
              <h2 className="card-title">Anonymous Voting</h2>
            </div>

            <p className="voting-prompt">
              Cast your vote for: <strong>{currentEvent.title}</strong>
            </p>

            <div className="voting-options">
              {currentEvent.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => castVote(option)}
                  disabled={hasVoted}
                  className={`voting-button ${hasVoted ? 'disabled' : ''}`}
                >
                  <span className="vote-number">{idx + 1}</span>
                  <span>{option}</span>
                  {hasVoted && votes[option] > 0 && (
                    <span className="checkmark">✓</span>
                  )}
                </button>
              ))}
            </div>

            {hasVoted && (
              <div className="vote-confirmation">
                <p className="vote-recorded">✓ Vote recorded</p>
                <button onClick={finishVoting} className="success-button">
                  Show Results
                </button>
              </div>
            )}
          </div>
        )}

        {screen === 'results' && currentEvent && (
          <div className="card">
            <h2 className="section-title">Voting Results</h2>

            <div className="results-list">
              {currentEvent.options.map((option, idx) => {
                const voteCount = votes[option] || 0;
                const totalVotes = Object.values(votes).reduce((a, b) => a + b, 0);
                const percentage = totalVotes > 0 ? Math.round((voteCount / totalVotes) * 100) : 0;
                const isWinner = voteCount === Math.max(...Object.values(votes));

                return (
                  <div key={idx} className={`result-item ${isWinner && voteCount > 0 ? 'winner' : ''}`}>
                    <div className="result-header">
                      <span className="result-option">{option}</span>
                      <span className="result-votes">{voteCount} votes</span>
                    </div>
                    <div className="progress-bar">
                      <div
                        className={`progress-fill ${isWinner && voteCount > 0 ? 'winner' : ''}`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <div className="result-percentage">{percentage}%</div>
                  </div>
                );
              })}
            </div>

            <div className="winner-box">
              <h3 className="winner-title">Winning Decision</h3>
              <p className="winner-text">
                {currentEvent.options[Object.values(votes).indexOf(Math.max(...Object.values(votes)))]}
              </p>
            </div>

            <button onClick={resetGame} className="primary-button">
              New Global Event
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;