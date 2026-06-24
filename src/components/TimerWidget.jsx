import React, { useState, useEffect } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";

const TimerWidget = () => {
  const [setHours, setSetHours] = useState(0);
  const [setMinutes, setSetMinutes] = useState(0);
  const [setSeconds, setSetSeconds] = useState(0);

  const [timeLeft, setTimeLeft] = useState(0);
  const [totalSeconds, setTotalSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      setIsActive(false);
      playBeep();
      alert("Time is up!");
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft]);

  const playBeep = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      osc.type = "sine";
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      gainNode.gain.setValueAtTime(0.5, ctx.currentTime);
      osc.start();
      osc.stop(ctx.currentTime + 1.2); // Beep for 1.2 seconds
    } catch (err) {
      console.warn("Audio Context failed to start (browser autoplay block).", err);
    }
  };

  const handleStartStop = () => {
    if (isActive) {
      setIsActive(false);
    } else {
      const total = setHours * 3600 + setMinutes * 60 + setSeconds;
      if (total > 0) {
        setTimeLeft(total);
        setTotalSeconds(total);
        setIsActive(true);
      }
    }
  };

  const handleReset = () => {
    setIsActive(false);
    setTimeLeft(0);
    setTotalSeconds(0);
  };

  const adjustTime = (type, unit, amount) => {
    if (isActive) return; // disable during active timer

    if (type === "hours") {
      setSetHours((prev) => Math.max(0, prev + amount));
    } else if (type === "minutes") {
      let next = setMinutes + amount;
      if (next >= 60) {
        setSetHours((h) => h + 1);
        next = 0;
      } else if (next < 0) {
        if (setHours > 0) {
          setSetHours((h) => h - 1);
          next = 59;
        } else {
          next = 0;
        }
      }
      setSetMinutes(next);
    } else if (type === "seconds") {
      let next = setSeconds + amount;
      if (next >= 60) {
        setSetMinutes((m) => {
          if (m + 1 >= 60) {
            setSetHours((h) => h + 1);
            return 0;
          }
          return m + 1;
        });
        next = 0;
      } else if (next < 0) {
        if (setMinutes > 0 || setHours > 0) {
          setSetSeconds(59);
          adjustTime("minutes", "minutes", -1);
          return;
        } else {
          next = 0;
        }
      }
      setSetSeconds(next);
    }
  };

  // Format time remaining for circular display
  const formatTimeText = (secondsTotal) => {
    const h = Math.floor(secondsTotal / 3600);
    const m = Math.floor((secondsTotal % 3600) / 60);
    const s = secondsTotal % 60;
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  // SVG parameters
  const radius = 60;
  const strokeDasharray = 2 * Math.PI * radius; // ~377
  const progress = totalSeconds > 0 ? timeLeft / totalSeconds : 1;
  const strokeDashoffset = strokeDasharray * (1 - progress);

  const displayTime = isActive ? timeLeft : (setHours * 3600 + setMinutes * 60 + setSeconds);

  return (
    <div className="widget-timer">
      <div className="timer-circle-section">
        <svg className="timer-circle-svg">
          <circle className="timer-circle-bg" cx="70" cy="70" r={radius} />
          <circle
            className="timer-circle-progress"
            cx="70"
            cy="70"
            r={radius}
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
          />
        </svg>
        <span className="timer-circle-text">{formatTimeText(displayTime)}</span>
      </div>

      <div className="timer-controls-section">
        <div className="timer-setters">
          <div className="timer-setter-col">
            <span className="timer-setter-label">Hours</span>
            <button className="timer-arrow-btn" onClick={() => adjustTime("hours", null, 1)}>
              <ChevronUp size={20} />
            </button>
            <span className="timer-value">{setHours.toString().padStart(2, "0")}</span>
            <button className="timer-arrow-btn" onClick={() => adjustTime("hours", null, -1)}>
              <ChevronDown size={20} />
            </button>
          </div>

          <span className="timer-colon">:</span>

          <div className="timer-setter-col">
            <span className="timer-setter-label">Minutes</span>
            <button className="timer-arrow-btn" onClick={() => adjustTime("minutes", null, 1)}>
              <ChevronUp size={20} />
            </button>
            <span className="timer-value">{setMinutes.toString().padStart(2, "0")}</span>
            <button className="timer-arrow-btn" onClick={() => adjustTime("minutes", null, -1)}>
              <ChevronDown size={20} />
            </button>
          </div>

          <span className="timer-colon">:</span>

          <div className="timer-setter-col">
            <span className="timer-setter-label">Seconds</span>
            <button className="timer-arrow-btn" onClick={() => adjustTime("seconds", null, 1)}>
              <ChevronUp size={20} />
            </button>
            <span className="timer-value">{setSeconds.toString().padStart(2, "0")}</span>
            <button className="timer-arrow-btn" onClick={() => adjustTime("seconds", null, -1)}>
              <ChevronDown size={20} />
            </button>
          </div>
        </div>

        <button className="timer-action-btn" onClick={handleStartStop}>
          {isActive ? "Pause" : "Start"}
        </button>
      </div>
    </div>
  );
};

export default TimerWidget;
