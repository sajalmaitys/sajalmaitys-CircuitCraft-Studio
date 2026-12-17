'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  Terminal,
  Send,
  Trash2,
  Cpu,
  FileCode,
  Sparkles,
} from 'lucide-react';

const SKETCH_EXAMPLES: Record<string, { title: string; code: string; desc: string }> = {
  blink: {
    title: 'Blink (Built-in LED)',
    desc: 'Classic blinking of Pin 13 LED at 1Hz frequency.',
    code: `// CircuitCraft Studio - Virtual Arduino Uno
// Example: Blink Built-in LED on Pin 13

const int ledPin = 13;

void setup() {
  pinMode(ledPin, OUTPUT);
  Serial.begin(9600);
  Serial.println("System Initialized: Blink Sketch Started");
}

void loop() {
  digitalWrite(ledPin, HIGH);
  Serial.println("Pin 13: HIGH [LED ON]");
  delay(1000);
  
  digitalWrite(ledPin, LOW);
  Serial.println("Pin 13: LOW  [LED OFF]");
  delay(1000);
}
`,
  },
  button: {
    title: 'Button Controlled LED',
    desc: 'Reads digital input from Pin 2 and drives LED on Pin 13.',
    code: `// Button Controlled LED
const int buttonPin = 2;
const int ledPin = 13;

int buttonState = 0;

void setup() {
  pinMode(ledPin, OUTPUT);
  pinMode(buttonPin, INPUT_PULLUP);
  Serial.begin(9600);
  Serial.println("Button Controller Ready. Press Button to trigger LED.");
}

void loop() {
  buttonState = digitalRead(buttonPin);
  
  if (buttonState == HIGH) {
    digitalWrite(ledPin, HIGH);
    Serial.println("Button PRESSED -> LED Activated!");
  } else {
    digitalWrite(ledPin, LOW);
  }
  delay(200);
}
`,
  },
  analogRead: {
    title: 'Analog Potentiometer Sensor',
    desc: 'Reads 10-bit analog voltage from A0 and scales to PWM on Pin 3.',
    code: `// Analog Sensor Read & PWM Dimmer
const int potPin = A0;
const int pwmPin = 3;

void setup() {
  pinMode(pwmPin, OUTPUT);
  Serial.begin(9600);
  Serial.println("Analog ADC Telemetry Online (A0 -> Pin 3 PWM)");
}

void loop() {
  int sensorValue = analogRead(potPin);
  int outputValue = map(sensorValue, 0, 1023, 0, 255);
  
  analogWrite(pwmPin, outputValue);
  
  Serial.print("ADC: ");
  Serial.print(sensorValue);
  Serial.print(" | PWM Duty: ");
  Serial.println(outputValue);
  
  delay(500);
}
`,
  },
};

export const CodeHardwareLab: React.FC = () => {
  const [selectedExample, setSelectedExample] = useState('blink');
  const [code, setCode] = useState(SKETCH_EXAMPLES.blink.code);
  const [isRunning, setIsRunning] = useState(false);
  const [pin13State, setPin13State] = useState(false);
  const [pin3Pwm, setPin3Pwm] = useState(128);
  const [baudRate, setBaudRate] = useState('9600');
  const [serialInput, setSerialInput] = useState('');
  const [serialLogs, setSerialLogs] = useState<Array<{ time: string; text: string; fromUser?: boolean }>>([
    { time: '00:00:00', text: 'CircuitCraft Virtual AVR-GCC Compiler 14.1.0 Ready.' },
  ]);

  const serialEndRef = useRef<HTMLDivElement>(null);

  // Switch sketch example
  const handleSelectExample = (key: string) => {
    setSelectedExample(key);
    setCode(SKETCH_EXAMPLES[key].code);
    setIsRunning(false);
    setPin13State(false);
    setSerialLogs((prev) => [
      ...prev,
      { time: new Date().toLocaleTimeString(), text: `Loaded example: ${SKETCH_EXAMPLES[key].title}` },
    ]);
  };

  // Compile & Upload Simulation
  const handleVerify = () => {
    setSerialLogs((prev) => [
      ...prev,
      { time: new Date().toLocaleTimeString(), text: 'Compiling sketch via AVR-GCC toolchain...' },
      { time: new Date().toLocaleTimeString(), text: 'Sketch uses 2,148 bytes (6%) of flash memory.' },
      { time: new Date().toLocaleTimeString(), text: 'Global variables use 184 bytes (8%) of dynamic RAM.' },
      { time: new Date().toLocaleTimeString(), text: 'Binary verification: OK. Ready to Run.' },
    ]);
  };

  // Run / Stop loop
  const handleToggleRun = () => {
    if (!isRunning) {
      handleVerify();
      setIsRunning(true);
      setSerialLogs((prev) => [
        ...prev,
        { time: new Date().toLocaleTimeString(), text: `Booting ATmega328P @ 16.0MHz (${baudRate} baud)...` },
      ]);
    } else {
      setIsRunning(false);
      setPin13State(false);
      setSerialLogs((prev) => [
        ...prev,
        { time: new Date().toLocaleTimeString(), text: 'Simulation suspended by user.' },
      ]);
    }
  };

  // Simulated microcontroller tick loop
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setPin13State((prev) => !prev);
      const now = new Date().toLocaleTimeString();

      if (selectedExample === 'blink') {
        setSerialLogs((prev) => [
          ...prev.slice(-40),
          { time: now, text: pin13State ? 'Pin 13: LOW [LED OFF]' : 'Pin 13: HIGH [LED ON]' },
        ]);
      } else if (selectedExample === 'analogRead') {
        const val = Math.floor(Math.random() * 200) + 400;
        const pwm = Math.floor((val / 1023) * 255);
        setPin3Pwm(pwm);
        setSerialLogs((prev) => [
          ...prev.slice(-40),
          { time: now, text: `ADC A0: ${val} (2.45V) | PWM Duty: ${pwm}/255` },
        ]);
      } else if (selectedExample === 'button') {
        setSerialLogs((prev) => [
          ...prev.slice(-40),
          { time: now, text: `Polling Pin 2: Ready.` },
        ]);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, pin13State, selectedExample]);

  // Scroll serial to bottom
  useEffect(() => {
    serialEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [serialLogs]);

  const handleSendSerial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!serialInput.trim()) return;
    setSerialLogs((prev) => [
      ...prev,
      { time: new Date().toLocaleTimeString(), text: `> ${serialInput}`, fromUser: true },
    ]);
    setSerialInput('');
  };

  return (
    <div className="flex-1 flex h-full bg-slate-950 overflow-hidden">
      {/* Left Code Editor Panel */}
      <div className="w-1/2 flex flex-col border-r border-slate-800 bg-slate-950">
        {/* Editor Toolbar */}
        <div className="h-12 px-4 border-b border-slate-800 bg-slate-900/90 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-200">
              <FileCode className="w-4 h-4 text-cyan-400" />
              <span>firmware.ino</span>
            </div>

            {/* Example Sketch Selector */}
            <select
              value={selectedExample}
              onChange={(e) => handleSelectExample(e.target.value)}
              className="bg-slate-950 border border-slate-700/70 text-slate-200 text-xs rounded-lg px-2.5 py-1 focus:outline-none focus:border-cyan-500"
            >
              {Object.entries(SKETCH_EXAMPLES).map(([key, item]) => (
                <option key={key} value={key}>
                  {item.title}
                </option>
              ))}
            </select>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleVerify}
              title="Verify & Compile"
              className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Verify</span>
            </button>

            <button
              onClick={handleToggleRun}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all shadow-md ${
                isRunning
                  ? 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 border border-amber-500/40'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-900/30'
              }`}
            >
              {isRunning ? (
                <>
                  <Pause className="w-3.5 h-3.5 fill-current" />
                  <span>Halt</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Upload & Run</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Code Area */}
        <div className="flex-1 p-4 font-mono text-xs overflow-auto bg-slate-950">
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full h-full bg-transparent text-slate-100 resize-none focus:outline-none leading-relaxed font-mono selection:bg-cyan-900/60"
            spellCheck={false}
          />
        </div>

        {/* Editor Status Footer */}
        <div className="h-7 px-4 border-t border-slate-800 bg-slate-900/60 flex items-center justify-between text-[11px] text-slate-400 font-mono">
          <span>Arduino Uno (ATmega328P)</span>
          <span>C++ / Wiring Language</span>
        </div>
      </div>

      {/* Right Side: Virtual Board & Serial Monitor */}
      <div className="w-1/2 flex flex-col bg-slate-900/40">
        {/* Virtual Board Simulation Canvas */}
        <div className="h-64 border-b border-slate-800 p-4 flex items-center justify-center bg-slate-950 relative overflow-hidden">
          {/* Virtual Arduino Uno Hardware Display */}
          <div className="relative w-96 h-52 bg-cyan-950/80 border-2 border-cyan-500/50 rounded-2xl p-4 shadow-2xl flex flex-col justify-between">
            {/* Top Bar: USB & Power */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-6 bg-slate-400 rounded-sm border border-slate-600 flex items-center justify-center text-[9px] font-bold text-slate-800">
                  USB
                </div>
                <div className="w-6 h-6 bg-slate-900 rounded-md border border-slate-700" />
              </div>

              {/* Status LEDs */}
              <div className="flex items-center gap-3 text-[10px] font-mono">
                <div className="flex items-center gap-1">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      isRunning ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 'bg-slate-700'
                    }`}
                  />
                  <span className="text-slate-300">ON</span>
                </div>

                <div className="flex items-center gap-1">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      isRunning && pin13State
                        ? 'bg-amber-400 shadow-[0_0_10px_#fbbf24]'
                        : 'bg-slate-700'
                    }`}
                  />
                  <span className="text-slate-300">L (Pin 13)</span>
                </div>

                <div className="flex items-center gap-1">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isRunning ? 'bg-sky-400 animate-ping' : 'bg-slate-700'
                    }`}
                  />
                  <span className="text-slate-400">TX</span>
                </div>
              </div>
            </div>

            {/* Microcontroller Chip */}
            <div className="my-auto mx-auto w-48 h-12 bg-slate-900 border border-slate-700 rounded-lg flex items-center justify-center shadow-inner">
              <span className="text-[11px] font-mono font-bold tracking-widest text-slate-400">
                ATMEGA328P-PU
              </span>
            </div>

            {/* Bottom Headers */}
            <div className="flex items-center justify-between text-[10px] font-mono border-t border-cyan-800/60 pt-2 text-slate-300">
              <div className="flex gap-2">
                <span className="text-cyan-400">5V</span>
                <span className="text-cyan-400">GND</span>
                <span>A0</span>
                <span>A1</span>
              </div>
              <div className="flex gap-2">
                <span>D2</span>
                <span className="text-amber-400">D3~ ({pin3Pwm})</span>
                <span className={pin13State ? 'text-amber-400 font-bold' : ''}>D13</span>
                <span>GND</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Half: Virtual Serial Monitor */}
        <div className="flex-1 flex flex-col bg-slate-950">
          {/* Serial Monitor Header */}
          <div className="h-10 px-4 border-b border-slate-800 bg-slate-900/90 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-200">
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              <span>Serial Monitor</span>
            </div>

            <div className="flex items-center gap-3">
              <select
                value={baudRate}
                onChange={(e) => setBaudRate(e.target.value)}
                className="bg-slate-950 border border-slate-700 text-slate-300 text-[11px] font-mono rounded px-2 py-0.5"
              >
                <option value="9600">9600 baud</option>
                <option value="19200">19200 baud</option>
                <option value="115200">115200 baud</option>
              </select>

              <button
                onClick={() => setSerialLogs([])}
                title="Clear Output"
                className="p-1 rounded text-slate-400 hover:text-slate-200"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Serial Logs Feed */}
          <div className="flex-1 p-3 overflow-y-auto font-mono text-xs space-y-1">
            {serialLogs.map((log, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="text-[10px] text-slate-600">{log.time}</span>
                <span className={log.fromUser ? 'text-amber-300 font-bold' : 'text-emerald-400'}>
                  {log.text}
                </span>
              </div>
            ))}
            <div ref={serialEndRef} />
          </div>

          {/* Serial Send Bar */}
          <form onSubmit={handleSendSerial} className="p-2 border-t border-slate-800 flex gap-2">
            <input
              type="text"
              placeholder="Send message to MCU..."
              value={serialInput}
              onChange={(e) => setSerialInput(e.target.value)}
              className="flex-1 bg-slate-900 border border-slate-700/80 rounded-lg px-3 py-1.5 text-xs text-slate-100 font-mono focus:outline-none focus:border-cyan-500"
            />
            <button
              type="submit"
              className="px-3 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
