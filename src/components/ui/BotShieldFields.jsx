import React, { useState, useCallback } from 'react';
import { ShieldCheck, RefreshCw } from 'lucide-react';
import { WebliixInput, WebliixLabel } from './WebliixInput';

function generateChallenge() {
  const a = Math.floor(Math.random() * 8) + 2; // 2..9
  const b = Math.floor(Math.random() * 7) + 1; // 1..7
  return { a, b, answer: String(a + b) };
}

/**
 * Reusable anti-bot hook providing:
 * 1) Real offscreen text honeypot field (traps form-filling bots)
 * 2) Minimum dwell-time timestamp check (traps instant script submits)
 * 3) Accessible human math verification challenge
 */
export function useBotProtection() {
  const [honeypot, setHoneypot] = useState('');
  const [loadedAt, setLoadedAt] = useState(() => Date.now());
  const [challenge, setChallenge] = useState(() => generateChallenge());
  const [humanAnswer, setHumanAnswer] = useState('');
  const [botError, setBotError] = useState('');

  const refreshChallenge = useCallback(() => {
    setChallenge(generateChallenge());
    setHumanAnswer('');
    setBotError('');
  }, []);

  const resetProtection = useCallback(() => {
    setHoneypot('');
    setLoadedAt(Date.now());
    setChallenge(generateChallenge());
    setHumanAnswer('');
    setBotError('');
  }, []);

  const validateHuman = useCallback(() => {
    if (honeypot.trim().length > 0) {
      return { valid: true, isBot: true }; // silently trap on server/client
    }
    if (!humanAnswer.trim() || humanAnswer.trim() !== challenge.answer) {
      setBotError(`Please answer the security check (${challenge.a} + ${challenge.b} = ${challenge.a + challenge.b} is wrong? Enter the correct sum).`.replace(`${challenge.a + challenge.b} is wrong? `, ''));
      setBotError(`Please enter the correct answer for ${challenge.a} + ${challenge.b}.`);
      return { valid: false, isBot: false };
    }
    setBotError('');
    return { valid: true, isBot: false };
  }, [honeypot, humanAnswer, challenge]);

  const getBotPayload = useCallback(
    () => ({
      honeypot,
      submissionTimestamp: loadedAt,
      humanCheckAnswer: humanAnswer.trim(),
      humanCheckExpected: challenge.answer,
    }),
    [honeypot, loadedAt, humanAnswer, challenge.answer]
  );

  return {
    honeypot,
    setHoneypot,
    challenge,
    humanAnswer,
    setHumanAnswer: (val) => {
      setHumanAnswer(val);
      if (botError) setBotError('');
    },
    botError,
    refreshChallenge,
    resetProtection,
    validateHuman,
    getBotPayload,
  };
}

/**
 * Renders the offscreen honeypot input + accessible human math check widget
 */
export function BotShieldFields({ protection, idPrefix = 'bot', compact = false }) {
  const { honeypot, setHoneypot, challenge, humanAnswer, setHumanAnswer, botError, refreshChallenge } = protection;

  return (
    <>
      {/* Offscreen CSS honeypot field (invisible to humans, visible in DOM to automated bots) */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '-9999px',
          width: '1px',
          height: '1px',
          overflow: 'hidden',
          opacity: 0,
          pointerEvents: 'none',
        }}
      >
        <label htmlFor={`${idPrefix}-website-url`}>Leave this field blank if you are human</label>
        <input
          id={`${idPrefix}-website-url`}
          type="text"
          name="website_url"
          tabIndex={-1}
          autoComplete="new-password"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {/* Interactive Human Check */}
      <div className={compact ? 'p-3 theme-rounded-input glass-spatial border border-theme-border/80 space-y-2' : 'p-3.5 theme-rounded-card glass-spatial border border-theme-border/80 space-y-2'}>
        <div className="flex items-center justify-between gap-2">
          <WebliixLabel htmlFor={`${idPrefix}-human-check`} required className="!mb-0 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>Human Verification: {challenge.a} + {challenge.b} = ?</span>
          </WebliixLabel>
          <button
            type="button"
            onClick={refreshChallenge}
            aria-label="New verification question"
            className="p-1 text-theme-muted hover:text-theme-primary transition-colors"
            title="New question"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
        <WebliixInput
          id={`${idPrefix}-human-check`}
          type="text"
          inputMode="numeric"
          required
          maxLength={6}
          autoComplete="off"
          placeholder={`Enter ${challenge.a} + ${challenge.b}`}
          value={humanAnswer}
          onChange={(e) => setHumanAnswer(e.target.value)}
          className={compact ? '!py-2 text-xs' : ''}
        />
        {botError && (
          <p className="text-[11px] font-mono text-rose-400">{botError}</p>
        )}
      </div>
    </>
  );
}
