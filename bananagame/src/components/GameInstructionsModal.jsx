import { useState } from 'react'
import DancingBanana from './DancingBanana'

export default function GameInstructionsModal({ isOpen, onClose, onPlaySound }) {
  const [activeCategory, setActiveCategory] = useState('howtoplay')

  if (!isOpen) return null

  const handleCategorySwitch = (cat) => {
    if (onPlaySound) onPlaySound('pop')
    setActiveCategory(cat)
  }

  const handleClose = () => {
    if (onPlaySound) onPlaySound('click')
    onClose()
  }

  return (
    <div className="game-instructions-overlay" role="dialog" aria-modal="true">
      <div className="game-instructions-card">
        {/* Header with Mascot & Title */}
        <div className="instructions-header">
          <div className="instructions-mascot">
            <DancingBanana mood="dancing" size="compact" showSpeech={false} />
          </div>
          <div className="instructions-title-group">
            <div className="instructions-badge">📖 OFFICIAL GUIDE</div>
            <h2>Jungle Math Game Instructions</h2>
            <p>Master the banana equations, beat the 30s timer, and become the Jungle Champion!</p>
          </div>
          <button
            type="button"
            className="instructions-close-btn"
            onClick={handleClose}
            title="Close Instructions"
          >
            ✖
          </button>
        </div>

        {/* Category Navigation Tabs */}
        <div className="instructions-tabs-row">
          <button
            type="button"
            className={`inst-tab-btn ${activeCategory === 'howtoplay' ? 'active-tab' : ''}`}
            onClick={() => handleCategorySwitch('howtoplay')}
          >
            🎮 How to Play
          </button>
          <button
            type="button"
            className={`inst-tab-btn ${activeCategory === 'timerlives' ? 'active-tab' : ''}`}
            onClick={() => handleCategorySwitch('timerlives')}
          >
            ⏱️ Timer & Lives
          </button>
          <button
            type="button"
            className={`inst-tab-btn ${activeCategory === 'scoring' ? 'active-tab' : ''}`}
            onClick={() => handleCategorySwitch('scoring')}
          >
            🍌 Points & Streaks
          </button>
          <button
            type="button"
            className={`inst-tab-btn ${activeCategory === 'protips' ? 'active-tab' : ''}`}
            onClick={() => handleCategorySwitch('protips')}
          >
            💡 Pro Tips & Clues
          </button>
        </div>

        {/* Content Body Based on Active Tab */}
        <div className="instructions-body-pane">
          {activeCategory === 'howtoplay' && (
            <div className="inst-section fade-in">
              <h3 className="pane-title">How to Play in 4 Simple Steps</h3>
              <div className="inst-steps-grid">
                <div className="inst-step-card">
                  <div className="inst-step-badge">Step 1</div>
                  <span className="inst-step-icon">🔍</span>
                  <h4>Study the Equation</h4>
                  <p>Look at the top rows first. Each row has visual banana bunches representing unknown numbers.</p>
                </div>

                <div className="inst-step-card">
                  <div className="inst-step-badge">Step 2</div>
                  <span className="inst-step-icon">🧮</span>
                  <h4>Calculate the Missing Value</h4>
                  <p>Determine the value of single bananas and perform the math operations (+, -, ×) to deduce the missing digit (0-9).</p>
                </div>

                <div className="inst-step-card">
                  <div className="inst-step-badge">Step 3</div>
                  <span className="inst-step-icon">⏱️</span>
                  <h4>Beat the 30s Countdown</h4>
                  <p>Each puzzle gives you exactly 30 seconds! Watch the clock in the top bar before it hits 0s.</p>
                </div>

                <div className="inst-step-card">
                  <div className="inst-step-badge">Step 4</div>
                  <span className="inst-step-icon">🍌</span>
                  <h4>Tap & Check Answer</h4>
                  <p>Press the keypad number (0-9) and hit <strong>CHECK ANSWER 🍌</strong> to collect your golden points!</p>
                </div>
              </div>
            </div>
          )}

          {activeCategory === 'timerlives' && (
            <div className="inst-section fade-in">
              <h3 className="pane-title">⏱️ 30s Countdown, ❤️ Hearts & 💀 Game Over</h3>
              <div className="inst-mechanics-grid">
                <div className="inst-mechanic-box box-timer">
                  <div className="mechanic-box-header">
                    <span className="mechanic-icon">⏱️</span>
                    <h4>30-Second Countdown Timer</h4>
                  </div>
                  <ul>
                    <li>Every puzzle gives you <strong>30 seconds</strong> to deduce the solution.</li>
                    <li>When the timer reaches <strong>&le; 6 seconds</strong>, it pulses urgent red and plays soft ticking warning sounds.</li>
                    <li>Solving the puzzle resets the timer back to <strong>30 seconds</strong> for the next round.</li>
                  </ul>
                </div>

                <div className="inst-mechanic-box box-lives">
                  <div className="mechanic-box-header">
                    <span className="mechanic-icon">❤️</span>
                    <h4>3 Hearts / Lives System</h4>
                  </div>
                  <ul>
                    <li>You start each game session with <strong>3 Hearts (❤️❤️❤️)</strong>.</li>
                    <li>Submitting a wrong number costs <strong>1 Heart (❤️❤️🖤)</strong>.</li>
                    <li>You can try another number on the same puzzle until you solve it or run out of hearts!</li>
                  </ul>
                </div>

                <div className="inst-mechanic-box box-gameover">
                  <div className="mechanic-box-header">
                    <span className="mechanic-icon">💀</span>
                    <h4>Game Over Conditions</h4>
                  </div>
                  <ul>
                    <li><strong>Out of Time:</strong> The 30-second timer hits 0s.</li>
                    <li><strong>Out of Lives:</strong> All 3 hearts are lost.</li>
                    <li>Shows your <strong>Total Score</strong>, <strong>Time Used</strong>, and round reached.</li>
                  </ul>
                </div>

                <div className="inst-mechanic-box box-restart">
                  <div className="mechanic-box-header">
                    <span className="mechanic-icon">🔄</span>
                    <h4>Instant Restart Button</h4>
                  </div>
                  <ul>
                    <li>Tap <strong>🔄 Restart</strong> in the top HUD or Game Over screen at any time.</li>
                    <li>Instantly restarts the run from <strong>Round 1</strong> with 3 fresh hearts and a reset 30s timer with zero popups!</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeCategory === 'scoring' && (
            <div className="inst-section fade-in">
              <h3 className="pane-title">🍌 Points, Streaks & Multipliers</h3>
              <div className="inst-scoring-table">
                <div className="score-row-item">
                  <span className="s-badge badge-green">+100 Pts</span>
                  <div className="s-desc">
                    <strong>Standard Correct Solution</strong>
                    <small>Awarded on every verified correct answer</small>
                  </div>
                </div>
                <div className="score-row-item">
                  <span className="s-badge badge-gold">+25 Pts</span>
                  <div className="s-desc">
                    <strong>First-Attempt Speed Bonus</strong>
                    <small>Solve the puzzle on your very first try without any wrong guesses</small>
                  </div>
                </div>
                <div className="score-row-item">
                  <span className="s-badge badge-amber">+50 Pts</span>
                  <div className="s-desc">
                    <strong>3x Streak Bonus</strong>
                    <small>Answer 3 puzzles correctly in a row</small>
                  </div>
                </div>
                <div className="score-row-item">
                  <span className="s-badge badge-purple">+100 Pts</span>
                  <div className="s-desc">
                    <strong>5x Streak & Session Bonus</strong>
                    <small>Conquer all 5 rounds to unlock the Session Victory Crown 👑</small>
                  </div>
                </div>
              </div>

              <div className="difficulty-multipliers-row">
                <div className="diff-card-pill diff-easy">
                  <span className="d-icon">🌱</span>
                  <strong>Easy Mode</strong>
                  <span>1.0x Points • Unlimited Clues</span>
                </div>
                <div className="diff-card-pill diff-med">
                  <span className="d-icon">⚡</span>
                  <strong>Medium Mode</strong>
                  <span>1.25x Points • 1 Clue Per Round</span>
                </div>
                <div className="diff-card-pill diff-hard">
                  <span className="d-icon">🔥</span>
                  <strong>Hard Mode</strong>
                  <span>1.5x Points • No Clues Allowed</span>
                </div>
              </div>
            </div>
          )}

          {activeCategory === 'protips' && (
            <div className="inst-section fade-in">
              <h3 className="pane-title">💡 Pro Deduction Tips & Controls</h3>
              <div className="inst-tips-grid">
                <div className="tip-card">
                  <span className="tip-ico">🍌</span>
                  <h4>Count Banana Fingers!</h4>
                  <p>A bunch might look the same, but count the individual bananas: a bunch of 3 bananas is worth 3, while a bunch of 4 is worth 4!</p>
                </div>
                <div className="tip-card">
                  <span className="tip-ico">✖️</span>
                  <h4>Order of Operations</h4>
                  <p>Remember that multiplication (×) is evaluated before addition (+) or subtraction (-)!</p>
                </div>
                <div className="tip-card">
                  <span className="tip-ico">🔍</span>
                  <h4>Use Image Zoom</h4>
                  <p>Click the magnifying glass toggle on the puzzle to zoom into tiny details and count fruit clearly.</p>
                </div>
                <div className="tip-card">
                  <span className="tip-ico">💡</span>
                  <h4>Use the Clue Button</h4>
                  <p>Stuck on an equation? Tap the 💡 Clue button to reveal helpful hints about what to look for.</p>
                </div>
                <div className="tip-card">
                  <span className="tip-ico">🎵</span>
                  <h4>Musical Bubble Keypad</h4>
                  <p>Each number 0 through 9 plays an adorable musical bubble pop note on the pentatonic scale!</p>
                </div>
                <div className="tip-card">
                  <span className="tip-ico">💃</span>
                  <h4>Tickle Benny the Mascot</h4>
                  <p>Click Benny the Dancing Banana on the side to hear him squeak, giggle, and celebrate with you!</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Action */}
        <div className="instructions-footer">
          <button type="button" className="instructions-gotit-btn" onClick={handleClose}>
            <span>GOT IT! LET'S PLAY 🍌</span>
          </button>
        </div>
      </div>
    </div>
  )
}
