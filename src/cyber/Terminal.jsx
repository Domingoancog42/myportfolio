import React, { useRef, useState } from 'react';
import { terminalResponses } from './portfolioData';

const welcome = [{ command: 'whoami', output: ['Domingo E. Ancog Jr.'] }, { command: 'status', output: ['Available for opportunities.'] }];

export const Terminal = () => {
  const [history, setHistory] = useState(welcome);
  const [value, setValue] = useState('');
  const inputRef = useRef(null);
  const runCommand = (event) => {
    event.preventDefault();
    const command = value.trim().toLowerCase();
    if (!command) return;
    if (command === 'clear') setHistory([]);
    else if (command === 'status') setHistory((current) => [...current, { command, output: ['Available for opportunities.'] }]);
    else setHistory((current) => [...current, { command, output: terminalResponses[command] || [`command not found: ${command}`, 'Type help to view available commands.'] }]);
    setValue('');
  };
  return <section className="terminal-section" aria-labelledby="terminal-title"><div className="section-heading compact-heading"><p>{'// LIVE_TERMINAL'}</p><h2 id="terminal-title">Interface <span>ready.</span></h2></div><div className="terminal-window" onClick={() => inputRef.current?.focus()}><div className="terminal-topbar"><span className="terminal-dots" aria-hidden="true"><i /><i /><i /></span><span>domingo@portfolio: ~</span><span>SECURE SHELL</span></div><div className="terminal-body" aria-live="polite">{history.map((entry, index) => <div className="terminal-entry" key={`${entry.command}-${index}`}><p><span>domingo@portfolio:~$</span> {entry.command}</p>{entry.output.map((line) => <p className="terminal-output" key={line}>{line}</p>)}</div>)}<form onSubmit={runCommand} className="terminal-input-row"><label htmlFor="terminal-command" className="sr-only">Enter a terminal command</label><span>domingo@portfolio:~$</span><input ref={inputRef} id="terminal-command" value={value} onChange={(event) => setValue(event.target.value)} autoComplete="off" spellCheck="false" placeholder="type help" /><span className="terminal-cursor" aria-hidden="true" /></form></div></div></section>;
};

export default Terminal;
