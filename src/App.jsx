import { useState, useEffect, useRef } from 'react'
import { PAPERS, KEYWORDS } from './data'
import './App.css'

const getTargetFruit = (title) => {
  const t = title.toLowerCase();
  if (t.includes('strawberry') || t.includes('berry')) return '🍓';
  if (t.includes('citrus') || t.includes('orange') || t.includes('lemon')) return '🍊';
  if (t.includes('apple')) return '🍎';
  if (t.includes('banana')) return '🍌';
  if (t.includes('grape') || t.includes('vineyard')) return '🍇';
  if (t.includes('watermelon') || t.includes('melon')) return '🍉';
  return null;
};

function App() {
  const [step, setStep] = useState('select-keywords'); 
  const [selectedKeywords, setSelectedKeywords] = useState([]);
  const [recommendedPapers, setRecommendedPapers] = useState([]);
  const [selectedPaper, setSelectedPaper] = useState(null);
  const [gameResult, setGameResult] = useState(null);
  const [collectedIds, setCollectedIds] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('paper-game-collection');
    if (saved) {
      setCollectedIds(JSON.parse(saved));
    }
  }, []);

  const saveToCollection = (paperId) => {
    if (!collectedIds.includes(paperId)) {
      const newIds = [...collectedIds, paperId];
      setCollectedIds(newIds);
      localStorage.setItem('paper-game-collection', JSON.stringify(newIds));
    }
  };

  const toggleKeyword = (id) => {
    if (selectedKeywords.includes(id)) {
      setSelectedKeywords(selectedKeywords.filter(k => k !== id));
    } else {
      setSelectedKeywords([...selectedKeywords, id]);
    }
  };

  const handleConfirmKeywords = () => {
    // STRICT FILTERING: Paper must match EXACTLY the selected keywords
    // The paper's keywords must be the same set as selectedKeywords (no more, no less)
    const filtered = PAPERS.filter(paper => {
      return paper.keywords.length === selectedKeywords.length && 
             selectedKeywords.every(selectedKw => paper.keywords.includes(selectedKw));
    });

    const finalPapers = filtered.map(p => {
      const isPlantPaper = p.keywords.includes('plants');
      return {
        ...p,
        gameType: isPlantPaper ? 'slice' : 'match'
      };
    });

    setRecommendedPapers(finalPapers);
    setStep('recommend-papers');
  };

  const handleRandomRecommendation = () => {
    // Clear any selection so the UI reflects "Random Mode"
    setSelectedKeywords([]);

    // Select 4 to 6 random papers
    const count = Math.floor(Math.random() * 3) + 4; // 4, 5, or 6
    const shuffled = [...PAPERS].sort(() => 0.5 - Math.random());
    const randomSelection = shuffled.slice(0, count);

    const finalPapers = randomSelection.map(p => {
      const isPlantPaper = p.keywords.includes('plants');
      return {
        ...p,
        gameType: isPlantPaper ? 'slice' : 'match'
      };
    });

    setRecommendedPapers(finalPapers);
    setStep('recommend-papers');
  };

  const handleSelectPaper = (paper) => {
    setSelectedPaper(paper);
    setStep('game');
  };

  const onGameComplete = (success) => {
    if (success && selectedPaper) {
      saveToCollection(selectedPaper.id);
    }
    setGameResult(success ? 'won' : 'lost');
    setStep('result');
  };

  const onExitGame = () => {
    setStep('select-keywords');
  };

  return (
    <div className="container">
      {step === 'select-keywords' && (
        <div className="step-content">
          <button className="library-btn-fixed" onClick={() => setStep('library')}>
              📚 我的收藏 ({collectedIds.length})
          </button>
          
          <div className="home-header">
            <h1>选择你感兴趣的领域</h1>
          </div>
          
          <div className="keyword-grid">
            {KEYWORDS.map(kw => (
              <div 
                key={kw.id} 
                className={`keyword-card ${selectedKeywords.includes(kw.id) ? 'active' : ''}`}
                onClick={() => toggleKeyword(kw.id)}
              >
                <span className="icon">{kw.icon}</span>
                <span>{kw.label}</span>
              </div>
            ))}
          </div>

          <div className="action-buttons">
            <button 
              disabled={selectedKeywords.length === 0}
              onClick={handleConfirmKeywords}
              className="next-btn"
            >
              推荐论文
            </button>
            <button 
              disabled={selectedKeywords.length > 0}
              onClick={handleRandomRecommendation}
              className="random-btn"
            >
              🎲 随机推荐
            </button>
          </div>
        </div>
      )}

      {step === 'library' && (
        <div className="step-content">
          <h1>已收藏的论文</h1>
          <div className="paper-list">
            {collectedIds.length === 0 ? (
               <p>你还没有收藏任何论文。去玩游戏解锁吧！</p>
            ) : (
              collectedIds.map(id => {
                const paper = PAPERS.find(p => p.id === id);
                if (!paper) return null;
                return (
                  <div key={id} className="paper-card unlocked">
                    <h3>✅ {paper.title}</h3>
                    <div className="tags">
                      {paper.keywords.map(k => (
                        <span key={k} className="tag">
                          {KEYWORDS.find(kw => kw.id === k)?.label || k}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })
            )}
          </div>
          <button onClick={() => setStep('select-keywords')}>返回首页</button>
        </div>
      )}

      {step === 'recommend-papers' && (
        <div className="step-content">
          <h1>为您推荐的论文</h1>
          {selectedKeywords.length > 0 ? (
            <p className="filter-info">
              筛选条件: {selectedKeywords.map(k => KEYWORDS.find(kw => kw.id === k)?.label).join(' + ')}
            </p>
          ) : (
            <p className="filter-info">🎲 随机推荐模式</p>
          )}
          
          <div className="paper-list">
            {recommendedPapers.length === 0 ? (
               <p>没有找到相关论文。</p>
            ) : (
              recommendedPapers.map((paper, idx) => (
                <div key={idx} className="paper-card" onClick={() => handleSelectPaper(paper)}>
                  <h3>{paper.title}</h3>
                  <div className="tags">
                    {paper.keywords.map(k => (
                      <span key={k} className="tag">
                        {KEYWORDS.find(kw => kw.id === k)?.label || k}
                      </span>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
          <button onClick={() => setStep('select-keywords')}>重新选择</button>
        </div>
      )}

      {step === 'game' && selectedPaper && (
        <GameManager 
          paper={selectedPaper} 
          onComplete={onGameComplete} 
          onExit={onExitGame}
        />
      )}

      {step === 'result' && (
        <div className="step-content">
          {gameResult === 'won' ? (
            <div className="victory">
              <h1>🎉 挑战成功!</h1>
              <p>论文已加入您的收藏库。</p>
              <div className="paper-display">
                <h2>{selectedPaper.title}</h2>
                <div className="paper-body">
                  {selectedPaper.content}
                </div>
              </div>
            </div>
          ) : (
            <div className="defeat">
              <h1>❌ 挑战失败</h1>
              <p>时间耗尽或生命值归零。</p>
              <button onClick={() => setStep('game')} style={{marginRight: '10px'}}>重试</button>
            </div>
          )}
          <button onClick={() => setStep('select-keywords')}>回到首页</button>
        </div>
      )}
    </div>
  )
}

function GameManager({ paper, onComplete, onExit }) {
  if (paper.gameType === 'slice') {
    let targetFruit = getTargetFruit(paper.title);
    // If no specific fruit is detected, pick a random one to ensure "Show the target emoji" requirement
    if (!targetFruit) {
      const fallbackFruits = ['🍎', '🍌', '🍉', '🍇', '🍓', '🍊'];
      targetFruit = fallbackFruits[paper.id % fallbackFruits.length];
    }
    return <FruitSlicerGame onComplete={onComplete} onExit={onExit} targetFruit={targetFruit} />;
  }
  return <MatchGame onComplete={onComplete} onExit={onExit} />;
}

function GameHeader({ title, onPause, isPaused, onExit, extraInfo, timeRemaining }) {
  return (
    <div className="game-header">
      <div className="game-info">
        <h3>{title}</h3>
        {extraInfo}
      </div>
      <div className="game-timer" style={{color: timeRemaining < 5 ? 'red' : 'inherit'}}>
         ⏱️ {timeRemaining}s
      </div>
      <div className="game-controls">
        <button onClick={onPause}>{isPaused ? "▶️" : "⏸️"}</button>
        <button onClick={onExit} className="exit-btn">🚪</button>
      </div>
    </div>
  );
}

function MatchGame({ onComplete, onExit }) {
  const emojis = ['🐞', '🐝', '🦋', '🦗', '🕷️', '🦂', '🦟', '🪲'];
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [solved, setSolved] = useState([]);
  const [isPaused, setIsPaused] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30); 
  
  useEffect(() => {
    if (isPaused) return;
    if (timeLeft <= 0) {
      onComplete(false);
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, isPaused, onComplete]);

  useEffect(() => {
    const deck = [...emojis, ...emojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({ id: index, emoji }));
    setCards(deck);
  }, []);

  const handleClick = (id) => {
    if (isPaused || flipped.length === 2 || solved.includes(id) || flipped.includes(id)) return;
    
    const newFlipped = [...flipped, id];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      const [first, second] = newFlipped;
      if (cards[first].emoji === cards[second].emoji) {
        setSolved([...solved, first, second]);
        setFlipped([]);
        if (solved.length + 2 === cards.length) {
          onComplete(true);
        }
      } else {
        setTimeout(() => setFlipped([]), 1000);
      }
    }
  };

  return (
    <div className="game-container">
      <GameHeader 
        title="连连看" 
        onPause={() => setIsPaused(!isPaused)} 
        isPaused={isPaused} 
        onExit={onExit}
        timeRemaining={timeLeft}
        extraInfo={<span>匹配所有图标</span>}
      />
      
      {isPaused ? (
        <div className="pause-overlay">游戏暂停</div>
      ) : (
        <div className="match-grid">
          {cards.map(card => (
            <div 
              key={card.id} 
              className={`card ${flipped.includes(card.id) || solved.includes(card.id) ? 'flipped' : ''}`}
              onClick={() => handleClick(card.id)}
            >
              {(flipped.includes(card.id) || solved.includes(card.id)) ? card.emoji : '?'}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function FruitSlicerGame({ onComplete, onExit, targetFruit }) {
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [fruits, setFruits] = useState([]);
  const [isPaused, setIsPaused] = useState(false);
  const [timeLeft, setTimeLeft] = useState(20);
  const [slicePath, setSlicePath] = useState([]);
  const [isCutting, setIsCutting] = useState(false);
  
  const containerRef = useRef(null);
  const lastSpawnTime = useRef(0);
  const animationFrameRef = useRef();
  const fruitsRef = useRef([]); 

  const targetScore = 5; // Reduced to 5
  
  useEffect(() => {
    fruitsRef.current = fruits;
  }, [fruits]);

  useEffect(() => {
    if (isPaused) return;
    if (timeLeft <= 0) {
      onComplete(false);
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, isPaused, onComplete]);

  useEffect(() => {
    if (lives <= 0) {
      onComplete(false);
    }
  }, [lives, onComplete]);

  useEffect(() => {
    const spawnFruits = (timestamp) => {
      if (isPaused) return;

      if (timestamp - lastSpawnTime.current > 1500) { 
        const count = Math.floor(Math.random() * 3) + 1;
        const newBatch = [];
        const baseFruitTypes = ['🍎', '🍌', '🍉', '🍇', '🍓', '🍊'];
        
        const fruitTypes = targetFruit 
          ? [...baseFruitTypes, targetFruit, targetFruit, targetFruit, targetFruit] 
          : baseFruitTypes;

        for(let i=0; i<count; i++) {
          const isLeft = Math.random() > 0.5;
          const size = 0.9 + Math.random() * 0.4;
          
          const g = 0.018; 
          const targetH = 50 + Math.random() * 30; 
          const vy = -Math.sqrt(2 * g * targetH); 

          const t_flight = Math.abs(2 * vy / g);
          const startX = isLeft ? -10 : 110;
          const targetX = isLeft ? (50 + Math.random() * 50) : (0 + Math.random() * 50);
          const dist = targetX - startX;
          const vx = dist / t_flight;

          newBatch.push({
            id: Date.now() + Math.random() + i,
            type: fruitTypes[Math.floor(Math.random() * fruitTypes.length)],
            x: startX,
            y: 100,
            vx: vx,
            vy: vy,
            gravity: g,
            rotation: 0,
            rotationSpeed: (Math.random() - 0.5) * 3,
            scale: size,
            isHit: false,
            hitTime: null
          });
        }
        
        setFruits(prev => [...prev, ...newBatch]);
        lastSpawnTime.current = timestamp;
      }
    };

    const updatePhysics = () => {
      if (!isPaused) {
        const now = Date.now();
        setFruits(prev => prev
          .map(f => {
            if (f.isHit) {
              return f;
            }
            return {
              ...f,
              x: f.x + f.vx,
              y: f.y + f.vy,
              vy: f.vy + f.gravity,
              rotation: f.rotation + f.rotationSpeed
            };
          })
          .filter(f => {
            if (f.isHit) {
              return (now - f.hitTime) < 1000;
            }
            return f.y < 120 && f.x > -30 && f.x < 130;
          }) 
        );
      }
    };

    const loop = (timestamp) => {
      spawnFruits(timestamp);
      updatePhysics();
      animationFrameRef.current = requestAnimationFrame(loop);
    };

    animationFrameRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animationFrameRef.current);
  }, [isPaused, targetFruit]); 

  const handleMouseDown = (e) => {
    setIsCutting(true);
    updateSlicePath(e);
  };

  const handleMouseUp = () => {
    setIsCutting(false);
    setSlicePath([]);
  };

  const handleMouseMove = (e) => {
    if (!isCutting || isPaused) return;
    
    updateSlicePath(e);
    checkCollisions(e);
  };

  const updateSlicePath = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    setSlicePath(prev => {
      const newPath = [...prev, { x, y }];
      if (newPath.length > 10) return newPath.slice(1); 
      return newPath;
    });
  };

  const checkCollisions = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const mouseX = ((e.clientX - rect.left) / rect.width) * 100; 
    const mouseY = ((e.clientY - rect.top) / rect.height) * 100; 

    setFruits(prev => {
      let hasChange = false;
      const nextFruits = prev.map(f => {
        if (f.isHit) return f; 

        const dx = mouseX - f.x;
        const dy = mouseY - f.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        
        if (dist < 5 * f.scale) {
          hasChange = true;
          processHit(f);
          return { ...f, isHit: true, hitTime: Date.now() };
        }
        return f;
      });
      return hasChange ? nextFruits : prev;
    });
  };

  const processHit = (fruit) => {
    if (targetFruit) {
      if (fruit.type === targetFruit) {
        setScore(s => {
          const newScore = s + 1;
          if (newScore >= targetScore) onComplete(true);
          return newScore;
        });
      } else {
        setLives(l => l - 1);
      }
    } else {
      setScore(s => {
        const newScore = s + 1;
        if (newScore >= targetScore) onComplete(true);
        return newScore;
      });
    }
  };

  const getPathString = () => {
    if (slicePath.length < 2) return '';
    return slicePath.map((p, i) => `${i===0?'M':'L'} ${p.x} ${p.y}`).join(' ');
  };

  return (
    <div className="game-container">
      <GameHeader 
        title="切水果"
        onPause={() => setIsPaused(!isPaused)} 
        isPaused={isPaused} 
        onExit={onExit}
        timeRemaining={timeLeft}
        extraInfo={
          <div style={{display:'flex', gap:'1rem', fontSize: '1rem', alignItems: 'center'}}>
            <span>得分: <b style={{color: '#4caf50'}}>{score}</b>/{targetScore}</span>
            {targetFruit && (
              <span className="target-indicator">
                🎯 目标: <span style={{fontSize: '1.5rem'}}>{targetFruit}</span>
              </span>
            )}
            <span style={{color: lives < 2 ? 'red' : '#ff5252'}}>❤️ {lives}</span>
          </div>
        }
      />
      
      <div 
        className={`slice-area ${isPaused ? 'paused' : ''}`}
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseUp}
        onContextMenu={(e) => e.preventDefault()} 
      >
        {isPaused && <div className="pause-overlay">游戏暂停</div>}
        
        <svg className="slice-trace">
          <path d={getPathString()} stroke="white" strokeWidth="4" fill="none" strokeLinecap="round" style={{opacity: 0.7}} />
        </svg>

        {fruits.map(f => (
          <div 
            key={f.id} 
            className={`fruit ${f.isHit ? 'hit' : ''}`}
            style={{ 
              left: `${f.x}%`, 
              top: `${f.y}%`, 
              fontSize: `${f.scale * 3.5}rem`,
              transform: `rotate(${f.rotation}deg)` 
            }}
          >
            {f.type}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App