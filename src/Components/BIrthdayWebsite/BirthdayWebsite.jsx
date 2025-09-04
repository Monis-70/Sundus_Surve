import React, { useState, useEffect } from 'react';
import { ChevronRight, Heart, Gift, Star, Sparkles, Cake } from 'lucide-react';

const BirthdayWebsite = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [showContent, setShowContent] = useState(true);
  const [balloons, setBalloons] = useState([]);
  const [hearts, setHearts] = useState([]);
  const [sparkles, setSparkles] = useState([]);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [gameActive, setGameActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [achievements, setAchievements] = useState([]);
  const [floatingTexts, setFloatingTexts] = useState([]);
  
  // Cake page states
  const [candlesLit, setCandlesLit] = useState([false, false, false]);
  const [showKnife, setShowKnife] = useState(false);
  const [knifePosition, setKnifePosition] = useState({ x: 50, y: 80 });
  const [cakeSlices, setCakeSlices] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [confetti, setConfetti] = useState([]);
  const [canBlowOut, setCanBlowOut] = useState(false);
  const [showFinalWish, setShowFinalWish] = useState(false);

  const nextPage = () => {
    setShowContent(false);
    setTimeout(() => {
      setCurrentPage(prev => (prev + 1) % pages.length);
      setShowContent(true);
      if (currentPage === 0) {
        setScore(0);
        setCombo(0);
        setGameActive(false);
        setBalloons([]);
        setHearts([]);
        setSparkles([]);
        setTimeLeft(30);
        setAchievements([]);
        setFloatingTexts([]);
        setCandlesLit([false, false, false]);
        setShowKnife(false);
        setKnifePosition({ x: 50, y: 80 });
        setCakeSlices([]);
        setIsDragging(false);
        setConfetti([]);
        setCanBlowOut(false);
        setShowFinalWish(false);
      }
    }, 300);
  };

  const generateBalloon = () => {
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FECA57', '#FF9FF3', '#54A0FF'];
    const type = Math.random() < 0.15 ? (Math.random() < 0.5 ? 'heart' : Math.random() < 0.7 ? 'star' : 'golden') : 'normal';
    
    const newBalloon = {
      id: Math.random(),
      x: Math.random() * 75 + 10,
      y: 100,
      color: type === 'golden' ? '#FFD700' : type === 'heart' ? '#FF69B4' : type === 'star' ? '#9B59B6' : colors[Math.floor(Math.random() * colors.length)],
      speed: Math.random() * 2.5 + 1.5,
      type: type,
      size: type === 'golden' ? 1.3 : type === 'heart' ? 1.2 : 1,
      wobble: Math.random() * 2,
      bounce: Math.random() * 0.5 + 0.5
    };
    setBalloons(prev => [...prev, newBalloon]);
  };

  const createHeartExplosion = (x, y) => {
    const heartCount = 5 + Math.floor(Math.random() * 3);
    const newHearts = [];
    for (let i = 0; i < heartCount; i++) {
      newHearts.push({
        id: Math.random(),
        x: x + (Math.random() - 0.5) * 30,
        y: y + (Math.random() - 0.5) * 20,
        life: 1,
        vx: (Math.random() - 0.5) * 4,
        vy: Math.random() * -3 - 1,
        size: Math.random() * 0.5 + 0.5
      });
    }
    setHearts(prev => [...prev, ...newHearts]);
  };

  const createSparkleExplosion = (x, y) => {
    const sparkleCount = 8 + Math.floor(Math.random() * 5);
    const newSparkles = [];
    for (let i = 0; i < sparkleCount; i++) {
      newSparkles.push({
        id: Math.random(),
        x: x + (Math.random() - 0.5) * 40,
        y: y + (Math.random() - 0.5) * 30,
        life: 1,
        vx: (Math.random() - 0.5) * 6,
        vy: (Math.random() - 0.5) * 6,
        size: Math.random() * 1 + 0.3,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10
      });
    }
    setSparkles(prev => [...prev, ...newSparkles]);
  };

  const addFloatingText = (text, x, y, color = '#FFD700') => {
    const newText = {
      id: Math.random(),
      text: text,
      x: x,
      y: y,
      life: 1,
      color: color
    };
    setFloatingTexts(prev => [...prev, newText]);
    setTimeout(() => {
      setFloatingTexts(prev => prev.filter(t => t.id !== newText.id));
    }, 2000);
  };

  const checkAchievements = (newScore, newCombo) => {
    const newAchievements = [];
    if (newScore >= 10 && !achievements.includes('First 10!')) {
      newAchievements.push('First 10!');
    }
    if (newScore >= 25 && !achievements.includes('Quarter Century!')) {
      newAchievements.push('Quarter Century!');
    }
    if (newCombo >= 5 && !achievements.includes('Combo Master!')) {
      newAchievements.push('Combo Master!');
    }
    if (newScore >= 50 && !achievements.includes('Balloon Popper!')) {
      newAchievements.push('Balloon Popper!');
    }
    
    if (newAchievements.length > 0) {
      setAchievements(prev => [...prev, ...newAchievements]);
      newAchievements.forEach(achievement => {
        addFloatingText(`🏆 ${achievement}`, 50, 30, '#FFD700');
      });
    }
  };

  const lightCandle = (index) => {
    if (candlesLit[index]) return;
    
    const newCandles = [...candlesLit];
    newCandles[index] = true;
    setCandlesLit(newCandles);
    
    if (newCandles.every(candle => candle)) {
      setCanBlowOut(true);
      setTimeout(() => {
        setShowKnife(true);
      }, 1500);
    }
  };

  const blowOutCandles = () => {
    setCandlesLit([false, false, false]);
    setCanBlowOut(false);
  };

  const createConfetti = () => {
    const newConfetti = [];
    for (let i = 0; i < 50; i++) {
      newConfetti.push({
        id: Math.random(),
        x: Math.random() * 100,
        y: -10,
        vx: (Math.random() - 0.5) * 4,
        vy: Math.random() * 3 + 2,
        color: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FECA57', '#FF9FF3'][Math.floor(Math.random() * 5)],
        size: Math.random() * 8 + 4,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10
      });
    }
    setConfetti(newConfetti);
  };

  const handleKnifeDrag = (e) => {
    if (!isDragging) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = e.clientX || (e.touches && e.touches[0]?.clientX);
    const clientY = e.clientY || (e.touches && e.touches[0]?.clientY);
    
    if (!clientX || !clientY || !rect) return;
    
    const x = (clientX - rect.left) / rect.width * 100;
    const y = (clientY - rect.top) / rect.height * 100;
    
    setKnifePosition({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
    
    if (x > 30 && x < 70 && y > 45 && y < 75) {
      if (cakeSlices.length === 0) {
        setCakeSlices([
          { x: 45, y: 55, id: 1 },
          { x: 55, y: 55, id: 2 },
          { x: 45, y: 65, id: 3 },
          { x: 55, y: 65, id: 4 }
        ]);
        createConfetti();
        setTimeout(() => {
          setShowFinalWish(true);
        }, 1000);
      }
    }
  };

  const startGame = () => {
    setGameActive(true);
    setScore(0);
    setCombo(0);
    setTimeLeft(30);
    setBalloons([]);
    setHearts([]);
    setSparkles([]);
    setAchievements([]);
    setFloatingTexts([]);
  };

  const popBalloon = (balloonId, balloonX, balloonY, balloonType) => {
    setBalloons(prev => prev.filter(balloon => balloon.id !== balloonId));
    
    let points = 1;
    if (balloonType === 'heart') points = 3;
    else if (balloonType === 'star') points = 5;
    else if (balloonType === 'golden') points = 10;
    
    const newScore = score + points;
    const newCombo = combo + 1;
    
    setScore(newScore);
    setCombo(newCombo);
    
    if (balloonType === 'heart') {
      createHeartExplosion(balloonX, balloonY);
      addFloatingText(`+${points} ❤️`, balloonX, balloonY, '#FF69B4');
    } else if (balloonType === 'star') {
      createSparkleExplosion(balloonX, balloonY);
      addFloatingText(`+${points} ⭐`, balloonX, balloonY, '#9B59B6');
    } else if (balloonType === 'golden') {
      createHeartExplosion(balloonX, balloonY);
      createSparkleExplosion(balloonX, balloonY);
      addFloatingText(`+${points} 💰`, balloonX, balloonY, '#FFD700');
    } else {
      createHeartExplosion(balloonX, balloonY);
      addFloatingText(`+${points}`, balloonX, balloonY, '#4ECDC4');
    }
    
    if (newCombo >= 5) {
      addFloatingText(`${newCombo}x COMBO! 🔥`, 50, 50, '#FF4757');
    }
    
    checkAchievements(newScore, newCombo);
  };

  useEffect(() => {
    if (!gameActive || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setGameActive(false);
          addFloatingText('Time Up! 🎉', 50, 40, '#FF6B6B');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameActive, timeLeft]);

  useEffect(() => {
    if (!gameActive) return;

    const gameInterval = setInterval(() => {
      setBalloons(prev => 
        prev.map(balloon => ({
          ...balloon,
          y: balloon.y - balloon.speed,
          x: balloon.x + Math.sin(Date.now() * 0.001 + balloon.wobble) * 0.5,
          bounce: balloon.bounce + 0.1
        })).filter(balloon => balloon.y > -20)
      );

      setHearts(prev =>
        prev.map(heart => ({
          ...heart,
          x: heart.x + heart.vx,
          y: heart.y + heart.vy,
          vy: heart.vy + 0.2,
          life: heart.life - 0.02
        })).filter(heart => heart.life > 0)
      );

      setSparkles(prev =>
        prev.map(sparkle => ({
          ...sparkle,
          x: sparkle.x + sparkle.vx,
          y: sparkle.y + sparkle.vy,
          vx: sparkle.vx * 0.98,
          vy: sparkle.vy * 0.98,
          rotation: sparkle.rotation + sparkle.rotationSpeed,
          life: sparkle.life - 0.015
        })).filter(sparkle => sparkle.life > 0)
      );

      if (Math.random() < 0.4) {
        generateBalloon();
      }
    }, 100);

    return () => clearInterval(gameInterval);
  }, [gameActive]);

  useEffect(() => {
    if (confetti.length === 0) return;

    const confettiInterval = setInterval(() => {
      setConfetti(prev =>
        prev.map(piece => ({
          ...piece,
          x: piece.x + piece.vx,
          y: piece.y + piece.vy,
          vy: piece.vy + 0.1,
          rotation: piece.rotation + piece.rotationSpeed
        })).filter(piece => piece.y < 110)
      );
    }, 50);

    return () => clearInterval(confettiInterval);
  }, [confetti]);

  const FloatingIcons = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute top-10 left-4 sm:top-20 sm:left-10 text-pink-300 animate-bounce" style={{animationDelay: '0s'}}>
        <Heart size={16} className="sm:w-5 sm:h-5 animate-pulse" />
      </div>
      <div className="absolute top-16 right-8 sm:top-32 sm:right-16 text-rose-300 animate-bounce" style={{animationDelay: '1s'}}>
        <Gift size={18} className="sm:w-6 sm:h-6 animate-spin" />
      </div>
      <div className="absolute top-32 left-8 sm:top-48 sm:left-20 text-pink-400 animate-bounce" style={{animationDelay: '2s'}}>
        <Star size={14} className="sm:w-5 sm:h-5 animate-ping" />
      </div>
      <div className="absolute bottom-32 right-12 sm:bottom-40 sm:right-20 text-rose-400 animate-bounce" style={{animationDelay: '0.5s'}}>
        <Sparkles size={16} className="sm:w-6 sm:h-6 animate-pulse" />
      </div>
      <div className="absolute bottom-48 left-8 sm:bottom-60 sm:left-16 text-pink-300 animate-bounce" style={{animationDelay: '1.5s'}}>
        <Cake size={16} className="sm:w-5 sm:h-5 animate-spin" />
      </div>
    </div>
  );

  const pages = [
    {
      background: "from-pink-300 via-rose-300 to-orange-200",
      content: (
        <div className="text-center px-4">
          <FloatingIcons />
          <div className="mb-6 sm:mb-8">
            <div className="text-4xl sm:text-6xl mb-3 sm:mb-4 animate-bounce">🎂✨</div>
            <h1 className="text-3xl sm:text-5xl font-bold text-white drop-shadow-lg mb-3 sm:mb-4">
              Dudu & Bubu
            </h1>
            <div className="text-lg sm:text-2xl text-white/90 drop-shadow animate-pulse">Birthday Celebration 💖</div>
          </div>
          <button
            onClick={nextPage}
            className="group bg-gradient-to-r from-pink-400 to-rose-400 text-white px-6 py-3 sm:px-8 sm:py-4 rounded-full font-semibold text-base sm:text-lg hover:from-pink-500 hover:to-rose-500 hover:scale-110 transform transition-all duration-300 ease-in-out shadow-lg hover:shadow-2xl border-2 border-white/50 hover:border-white/80"
          >
            <div className="flex items-center gap-2">
              <span className="group-hover:animate-pulse">Let's See 🎈</span>
              <ChevronRight className="group-hover:translate-x-1 transition-transform duration-300" size={18} />
            </div>
          </button>
        </div>
      )
    },
    
    {
      background: "from-blue-300 via-purple-300 to-pink-300",
      content: (
        <div className="text-center px-4 w-full max-w-md mx-auto relative">
          <FloatingIcons />
          
          <div className="mb-4 sm:mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-white drop-shadow-lg mb-3 animate-pulse">
              🎈 Pop the Balloons! 🎈
            </h2>
            <div className="flex justify-between items-center bg-white/95 rounded-xl p-3 shadow-lg">
              <div className="text-center">
                <div className="text-lg sm:text-xl font-bold text-purple-600">Score: {score}</div>
                <div className="text-xs text-gray-600">🎯</div>
              </div>
              <div className="text-center">
                <div className="text-lg sm:text-xl font-bold text-pink-600">Time: {timeLeft}s</div>
                <div className="text-xs text-gray-600">⏰</div>
              </div>
              <div className="text-center">
                <div className="text-lg sm:text-xl font-bold text-orange-600">Combo: {combo}</div>
                <div className="text-xs text-gray-600">🔥</div>
              </div>
            </div>
          </div>

          <div className="relative bg-gradient-to-t from-blue-200 via-purple-100 to-pink-100 rounded-xl h-64 sm:h-80 overflow-hidden mb-4 border-4 border-white/70 shadow-inner">
            
            {floatingTexts.map(text => (
              <div
                key={text.id}
                className="absolute font-bold text-lg pointer-events-none animate-bounce z-20"
                style={{
                  left: `${text.x}%`,
                  top: `${text.y}%`,
                  color: text.color,
                  transform: 'translateX(-50%)',
                  textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
                }}
              >
                {text.text}
              </div>
            ))}

            {hearts.map(heart => (
              <div
                key={heart.id}
                className="absolute pointer-events-none z-10"
                style={{
                  left: `${heart.x}%`,
                  top: `${heart.y}%`,
                  opacity: heart.life,
                  transform: `scale(${heart.size}) translateX(-50%)`,
                  fontSize: '20px'
                }}
              >
                ❤️
              </div>
            ))}

            {sparkles.map(sparkle => (
              <div
                key={sparkle.id}
                className="absolute pointer-events-none z-10"
                style={{
                  left: `${sparkle.x}%`,
                  top: `${sparkle.y}%`,
                  opacity: sparkle.life,
                  transform: `scale(${sparkle.size}) rotate(${sparkle.rotation}deg) translateX(-50%)`,
                  fontSize: '16px'
                }}
              >
                ✨
              </div>
            ))}

            {balloons.map(balloon => (
              <div
                key={balloon.id}
                className="absolute cursor-pointer transform transition-transform hover:scale-125 select-none z-10"
                style={{
                  left: `${balloon.x}%`,
                  bottom: `${balloon.y}%`,
                  transform: `translateX(-50%) scale(${balloon.size}) rotate(${Math.sin(balloon.bounce) * 5}deg)`
                }}
                onClick={() => popBalloon(balloon.id, balloon.x, balloon.y, balloon.type)}
              >
                <div 
                  className="w-8 h-10 sm:w-10 sm:h-12 relative animate-pulse"
                  style={{
                    backgroundColor: balloon.color,
                    borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
                    boxShadow: `0 0 20px ${balloon.color}40, inset -2px -2px 8px rgba(0,0,0,0.1), inset 2px 2px 8px rgba(255,255,255,0.3)`
                  }}
                >
                  <div className="absolute top-full left-1/2 w-0.5 h-8 bg-gray-600 transform -translate-x-1/2"></div>
                  <div 
                    className="absolute top-2 left-2 w-2 h-2 bg-white/80 rounded-full animate-ping"
                    style={{ width: '25%', height: '25%' }}
                  ></div>
                  
                  {balloon.type === 'heart' && (
                    <div className="absolute inset-0 flex items-center justify-center text-white text-xs animate-pulse">❤️</div>
                  )}
                  {balloon.type === 'star' && (
                    <div className="absolute inset-0 flex items-center justify-center text-white text-xs animate-spin">⭐</div>
                  )}
                  {balloon.type === 'golden' && (
                    <div className="absolute inset-0 flex items-center justify-center text-white text-xs animate-bounce">💰</div>
                  )}
                </div>
              </div>
            ))}

            <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-r from-green-300 to-green-400 flex items-center justify-center animate-pulse">
              <div className="text-xs sm:text-sm text-green-800 font-semibold animate-bounce">🌱🌸🌱🌸🌱</div>
            </div>
          </div>

          <div className="space-y-3">
            {!gameActive ? (
              <div className="space-y-2">
                <button
                  onClick={startGame}
                  className="group bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-purple-600 hover:via-pink-600 hover:to-red-600 hover:scale-110 transform transition-all duration-300 shadow-2xl hover:shadow-3xl border-2 border-white/50 animate-pulse"
                >
                  <span className="group-hover:animate-bounce">
                    🎈 Start Popping Adventure! 🎉
                  </span>
                </button>
                {score > 0 && (
                  <div className="text-white font-semibold bg-white/20 rounded-full py-2 px-4 backdrop-blur-sm">
                    Last Score: {score} points! 🏆
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => setGameActive(false)}
                className="group bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white px-6 py-3 rounded-full font-semibold hover:scale-105 transform transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <span>Stop Game 🛑</span>
              </button>
            )}
            
            <button
              onClick={nextPage}
              className="group bg-gradient-to-r from-white/30 to-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-full font-semibold hover:from-white/40 hover:to-white/30 hover:scale-105 transform transition-all duration-300 ease-in-out shadow-lg hover:shadow-xl border-2 border-white/40 hover:border-white/60 block mx-auto"
            >
              <div className="flex items-center gap-2 justify-center">
                <span className="group-hover:animate-pulse">Continue Celebration 🎂</span>
                <ChevronRight className="group-hover:translate-x-1 transition-transform duration-300" size={16} />
              </div>
            </button>
          </div>

          {achievements.length > 0 && (
            <div className="fixed top-20 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-yellow-900 px-4 py-2 rounded-full font-bold shadow-lg animate-bounce z-30">
              🏆 {achievements[achievements.length - 1]}
            </div>
          )}
        </div>
      )
    },

    {
      background: "from-rose-400 via-pink-400 to-purple-300",
      content: (
        <div className="text-center px-4">
          <FloatingIcons />
          <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 max-w-xs sm:max-w-md mx-auto shadow-2xl border-4 border-dashed border-rose-300">
            <div className="text-3xl sm:text-4xl mb-4 animate-spin">⭐💖⭐</div>
            <p className="text-rose-600 text-lg sm:text-xl font-medium leading-relaxed mb-6">
              It's your birthday and I had to do something special...
            </p>
            <button
              onClick={nextPage}
              className="group bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 text-white px-6 py-3 rounded-full font-semibold hover:from-rose-600 hover:via-pink-600 hover:to-purple-600 hover:scale-110 transform transition-all duration-300 shadow-lg hover:shadow-2xl border-2 border-white/50"
            >
              <div className="flex items-center gap-2">
                <span className="group-hover:animate-pulse">Continue 💕</span>
                <ChevronRight className="group-hover:translate-x-1 transition-transform duration-300" size={16} />
              </div>
            </button>
          </div>
        </div>
      )
    },

    {
      background: "from-pink-200 via-purple-200 to-rose-200",
      content: (
        <div 
          className="text-center px-4 w-full h-full relative min-h-screen"
          onMouseMove={handleKnifeDrag}
          onTouchMove={handleKnifeDrag}
          onMouseUp={() => setIsDragging(false)}
          onTouchEnd={() => setIsDragging(false)}
        >
          <FloatingIcons />
          
          {confetti.map(piece => (
            <div
              key={piece.id}
              className="absolute pointer-events-none z-30"
              style={{
                left: `${piece.x}%`,
                top: `${piece.y}%`,
                width: `${piece.size}px`,
                height: `${piece.size}px`,
                backgroundColor: piece.color,
                transform: `rotate(${piece.rotation}deg) translateX(-50%)`,
                borderRadius: '2px'
              }}
            />
          ))}

          <div className="mb-6 pt-4">
            <h2 className="text-xl sm:text-2xl font-bold text-pink-600 drop-shadow-lg mb-4 animate-pulse">
              ✨ Click candles to light them one by one, then cut the cake! ✨
            </h2>
            <div className="flex flex-wrap justify-center gap-3 mb-4">
              <button className="bg-yellow-400 hover:bg-yellow-500 text-yellow-800 px-4 py-2 rounded-full font-semibold shadow-lg hover:scale-105 transform transition-all duration-300">
                Change Cake Theme
              </button>
              {canBlowOut && (
                <button 
                  onClick={blowOutCandles}
                  className="bg-blue-400 hover:bg-blue-500 text-blue-800 px-4 py-2 rounded-full font-semibold shadow-lg hover:scale-105 transform transition-all duration-300 animate-bounce"
                >
                  💨 Blow Out Candles
                </button>
              )}
            </div>
          </div>

          {showFinalWish && (
            <div className="absolute top-16 left-1/2 transform -translate-x-1/2 z-20 text-center">
              <div className="bg-gradient-to-r from-pink-400 via-purple-400 to-rose-400 text-white px-6 py-4 rounded-2xl font-bold text-lg sm:text-xl shadow-2xl animate-bounce border-4 border-white/50 mb-4">
                🎉 Happy Birthday Blossom! 🎉
              </div>
              <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-xl border-2 border-pink-200 max-w-sm mx-auto">
                <p className="text-pink-600 text-sm sm:text-base font-medium leading-relaxed">
                  💖 Wishing you the most wonderful year ahead filled with joy, laughter, and all your heart's desires! May this special day bring you endless happiness and beautiful memories! 🎂✨
                </p>
              </div>
            </div>
          )}

          <div className="flex items-center justify-center min-h-[400px] pt-20 relative">
            
            <div className="relative mt-16">
              {/* Enhanced Realistic Cake - Bottom Layer */}
              <div className="w-56 h-28 sm:w-64 sm:h-32 bg-gradient-to-b from-amber-100 via-yellow-200 to-amber-300 rounded-2xl relative shadow-2xl border-4 border-yellow-100">
                <div className="absolute top-0 left-0 right-0 h-6 bg-gradient-to-b from-pink-200 to-pink-300 rounded-t-2xl">
                  <div className="absolute top-1 left-0 right-0 h-2 bg-white/60 rounded-t-2xl"></div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-r from-pink-300 via-rose-300 to-pink-300 rounded-b-2xl flex items-center justify-around px-2">
                  {Array.from({length: 12}).map((_, i) => (
                    <div key={i} className="w-1.5 h-2 bg-white/80 rounded-full"></div>
                  ))}
                </div>
                
                {cakeSlices.length > 0 && (
                  <div className="absolute inset-0 rounded-2xl overflow-hidden">
                    <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-yellow-600/80 transform -translate-y-1/2"></div>
                    <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-yellow-600/80 transform -translate-x-1/2"></div>
                  </div>
                )}
              </div>
              
              {/* Middle Layer */}
              <div className="w-48 h-24 sm:w-56 sm:h-28 bg-gradient-to-b from-pink-200 via-pink-300 to-pink-400 rounded-2xl absolute -top-20 left-1/2 transform -translate-x-1/2 shadow-xl border-4 border-pink-100">
                <div className="absolute top-0 left-0 right-0 h-5 bg-gradient-to-b from-purple-200 to-purple-300 rounded-t-2xl">
                  <div className="absolute top-1 left-0 right-0 h-2 bg-white/60 rounded-t-2xl"></div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-3 bg-gradient-to-r from-purple-300 via-pink-300 to-purple-300 rounded-b-2xl flex items-center justify-around px-1">
                  {Array.from({length: 10}).map((_, i) => (
                    <div key={i} className="w-1 h-1.5 bg-white/80 rounded-full"></div>
                  ))}
                </div>
                
                {cakeSlices.length > 0 && (
                  <div className="absolute inset-0 rounded-2xl overflow-hidden">
                    <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-pink-600/80 transform -translate-y-1/2"></div>
                    <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-pink-600/80 transform -translate-x-1/2"></div>
                  </div>
                )}
              </div>
              
              {/* Top Layer */}
              <div className="w-40 h-20 sm:w-48 sm:h-24 bg-gradient-to-b from-rose-200 via-rose-300 to-rose-400 rounded-2xl absolute -top-36 left-1/2 transform -translate-x-1/2 shadow-xl border-4 border-rose-100">
                <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-white/80 to-pink-200 rounded-t-2xl">
                  <div className="absolute top-1 left-0 right-0 h-1.5 bg-white/80 rounded-t-2xl"></div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-3 bg-gradient-to-r from-rose-300 via-pink-300 to-rose-300 rounded-b-2xl flex items-center justify-around">
                  {Array.from({length: 8}).map((_, i) => (
                    <div key={i} className="w-1 h-1 bg-white/80 rounded-full"></div>
                  ))}
                </div>

                {cakeSlices.length > 0 && (
                  <div className="absolute inset-0 rounded-2xl overflow-hidden">
                    <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-rose-600/80 transform -translate-y-1/2"></div>
                    <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-rose-600/80 transform -translate-x-1/2"></div>
                  </div>
                )}
              </div>

              {/* Enhanced Candles on Top of Cake */}
              <div className="absolute -top-48 left-1/2 transform -translate-x-1/2 flex space-x-8 sm:space-x-10">
                {candlesLit.map((isLit, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center cursor-pointer transform hover:scale-110 transition-all duration-300"
                    onClick={() => lightCandle(index)}
                  >
                    {isLit && (
                      <div className="relative mb-2">
                        <div className="w-4 h-6 bg-gradient-to-t from-orange-500 via-yellow-400 to-red-500 rounded-full animate-bounce shadow-2xl">
                          <div className="w-2 h-3 bg-yellow-200 rounded-full mx-auto mt-1 animate-ping"></div>
                          <div className="absolute -inset-1 bg-orange-300 rounded-full opacity-30 animate-pulse"></div>
                        </div>
                      </div>
                    )}
                    
                    <div className={`w-3 h-16 sm:w-4 sm:h-20 rounded-md shadow-xl border-2 border-opacity-30 ${
                      index === 0 ? 'bg-gradient-to-b from-yellow-200 via-yellow-400 to-yellow-600 border-yellow-300' :
                      index === 1 ? 'bg-gradient-to-b from-blue-200 via-blue-400 to-blue-600 border-blue-300' :
                      'bg-gradient-to-b from-red-200 via-red-400 to-red-600 border-red-300'
                    }`}>
                      <div className="w-1 h-full bg-white/40 rounded-l-md ml-0.5"></div>
                      {!isLit && (
                        <div className="w-1 h-3 bg-gray-800 rounded-full mx-auto -mt-1"></div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Enhanced Knife with Ribbon */}
            {showKnife && (
              <div
                className="absolute z-10 cursor-grab active:cursor-grabbing transform transition-all duration-300 hover:scale-110"
                style={{
                  left: `${knifePosition.x}%`,
                  top: `${knifePosition.y}%`,
                  transform: 'translate(-50%, -50%)'
                }}
                onMouseDown={() => setIsDragging(true)}
                onTouchStart={() => setIsDragging(true)}
              >
                <div className="relative">
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br from-red-400 to-red-600 rounded-full animate-ping"></div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-bounce">
                    <div className="w-2 h-2 bg-red-300 rounded-full mx-auto mt-1"></div>
                  </div>
                  
                  <div className="w-8 h-24 sm:w-10 sm:h-28 relative">
                    <div className="w-3 h-18 sm:w-4 sm:h-22 bg-gradient-to-r from-gray-100 via-white to-gray-200 rounded-sm shadow-2xl mx-auto border border-gray-300">
                      <div className="w-0.5 h-full bg-white rounded-full mx-auto"></div>
                      <div className="absolute top-2 left-1 w-2 h-1 bg-white/80 rounded-full"></div>
                    </div>
                    
                    <div className="w-4 h-10 sm:w-5 sm:h-12 bg-gradient-to-b from-amber-500 via-amber-700 to-amber-900 rounded-full mx-auto -mt-2 shadow-lg border-2 border-amber-400">
                      <div className="w-2 h-8 sm:h-10 bg-gradient-to-r from-amber-300 to-amber-400 rounded-full mx-auto pt-1"></div>
                      <div className="absolute top-1 left-1/2 transform -translate-x-1/2 w-3 h-1 bg-amber-600 rounded-full"></div>
                      <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-3 h-1 bg-amber-600 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {cakeSlices.length > 0 && (
            <div className="mt-6">
              <div className="bg-green-400 text-green-900 px-6 py-3 rounded-full font-bold text-lg animate-bounce inline-block shadow-lg">
                🎂 You Rock! Cake cut successfully! 🎉
              </div>
            </div>
          )}

          <button
            onClick={nextPage}
            className="group bg-gradient-to-r from-pink-400 via-purple-400 to-rose-400 text-white px-6 py-3 rounded-full font-semibold hover:from-pink-500 hover:via-purple-500 hover:to-rose-500 hover:scale-110 transform transition-all duration-300 ease-in-out shadow-lg hover:shadow-2xl border-2 border-white/50 hover:border-white/70 mt-8"
          >
            <div className="flex items-center gap-2">
              <span className="group-hover:animate-pulse">Continue Celebration 🎈</span>
              <ChevronRight className="group-hover:translate-x-1 transition-transform duration-300" size={18} />
            </div>
          </button>
        </div>
      )
    },

    {
      background: "from-purple-400 via-pink-400 to-red-300",
      content: (
        <div className="text-center px-4">
          <FloatingIcons />
          <div className="mb-6 sm:mb-8">
            <div className="text-5xl sm:text-6xl mb-4 sm:mb-6 animate-spin">🎉✨🎊</div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white drop-shadow-lg mb-4 animate-bounce">
              Happy Birthday! 🎂
            </h2>
            <p className="text-lg sm:text-xl text-white/95 drop-shadow mb-6 max-w-lg mx-auto leading-relaxed">
              Wishing Dudu & Bubu the most amazing day filled with happiness, love, and all your favorite things! 💖✨
            </p>
            <button
              onClick={nextPage}
              className="group bg-gradient-to-r from-white/30 to-white/20 backdrop-blur-sm text-white px-6 py-3 sm:px-8 sm:py-4 rounded-full font-semibold text-base sm:text-lg hover:from-white/40 hover:to-white/30 hover:scale-110 transform transition-all duration-300 ease-in-out shadow-lg hover:shadow-2xl border-2 border-white/50 hover:border-white/70"
            >
              <div className="flex items-center gap-2">
                <span className="group-hover:animate-pulse">More Surprises 🎁</span>
                <ChevronRight className="group-hover:translate-x-1 transition-transform duration-300" size={18} />
              </div>
            </button>
          </div>
        </div>
      )
    },

    {
      background: "from-yellow-300 via-orange-300 to-red-300",
      content: (
        <div className="text-center px-4">
          <FloatingIcons />
          <div className="mb-6 sm:mb-8">
            <div className="text-6xl sm:text-8xl mb-4 sm:mb-6 animate-bounce">🎂🎈🎁✨</div>
            <h2 className="text-4xl sm:text-5xl font-bold text-white drop-shadow-lg mb-4 animate-pulse">
              Celebrate! 🎉
            </h2>
            <p className="text-lg sm:text-2xl text-white/95 drop-shadow mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed">
              Hope your special day brings you lots of happiness and wonderful memories! 💖🌟
            </p>
            <div className="space-y-4">
              <button
                onClick={() => setCurrentPage(0)}
                className="group bg-gradient-to-r from-white/30 to-white/20 backdrop-blur-sm text-white px-6 py-3 sm:px-8 sm:py-4 rounded-full font-semibold text-base sm:text-lg hover:from-white/40 hover:to-white/30 hover:scale-110 transform transition-all duration-300 ease-in-out shadow-lg hover:shadow-2xl border-2 border-white/50 hover:border-white/70 block mx-auto"
              >
                <div className="flex items-center gap-2">
                  <span className="group-hover:animate-pulse">Start Over 💕</span>
                  <Heart className="group-hover:scale-125 transition-transform duration-300 text-pink-200 animate-pulse" size={18} />
                </div>
              </button>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className={`min-h-screen bg-gradient-to-br ${pages[currentPage].background} flex items-center justify-center p-2 sm:p-4 transition-all duration-700 ease-in-out relative overflow-hidden`}>
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-4 left-4 w-12 h-12 sm:top-10 sm:left-10 sm:w-20 sm:h-20 bg-white rounded-full animate-pulse"></div>
        <div className="absolute top-20 right-8 w-16 h-16 sm:top-40 sm:right-20 sm:w-32 sm:h-32 bg-white rounded-full animate-bounce"></div>
        <div className="absolute bottom-8 left-8 w-14 h-14 sm:bottom-20 sm:left-20 sm:w-24 sm:h-24 bg-white rounded-full animate-ping"></div>
        <div className="absolute bottom-20 right-4 w-10 h-10 sm:bottom-40 sm:right-10 sm:w-16 sm:h-16 bg-white rounded-full animate-spin"></div>
      </div>
      
      <div className={`transition-all duration-500 w-full ${showContent ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
        {pages[currentPage].content}
      </div>
      
      <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {pages.map((_, index) => (
          <div
            key={index}
            className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
              currentPage === index ? 'bg-white scale-125' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
      
      <style jsx>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default BirthdayWebsite;