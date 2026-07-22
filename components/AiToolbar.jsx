'use client';

import { useState } from 'react';
import * as apiClient from '@/lib/ApiClient.js';
import * as razorpayCheckout from '@/lib/RazorpayCheckout.js';
import MarkdownLite from './MarkdownLite.jsx';


export default function AiToolbar({ user, paymentConfig, onSuggestions, onNotice }) {
  const [summary, setSummary] = useState(null);
  const [busy, setBusy] = useState(null); // 'suggest' | 'summarize' | 'pay'

  const handleSuggest = async () => {
    setBusy('suggest');
    try {
      const { suggestions } = await apiClient.suggestReplies();
      onSuggestions(suggestions);
    } catch (error) {
      onNotice({ type: 'error', text: error.message });
    } finally {
      setBusy(null);
    }
  };

  const handleSummarize = async () => {
    setBusy('summarize');
    try {
      const result = await apiClient.summarizeConversation();
      setSummary(result.summary);
      onNotice(null);
    } catch (error) {
      if (error.status === 403) {
        onNotice({ type: 'warn', text: 'Summaries are a premium feature. Unlock to continue.' });
      } else {
        onNotice({ type: 'error', text: error.message });
      }
    } finally {
      setBusy(null);
    }
  };

  const handleUpgrade = async () => {
    if (!paymentConfig?.enabled) {
      onNotice({ type: 'warn', text: 'Payments are not configured on this server.' });
      return;
    }

    setBusy('pay');
    try {
      const result = await razorpayCheckout.start(user, (text) =>
        onNotice({ type: 'warn', text })
      );

      if (result.status === 'dismissed') {
        onNotice({ type: 'warn', text: 'Checkout closed before payment completed.' });
      } else {
        // The socket push drives the actual unlock; this is just feedback.
        onNotice({ type: 'success', text: 'Payment verified — premium unlocked!' });
      }
    } catch (error) {
      onNotice({ type: 'error', text: error.message });
    } finally {
      setBusy(null);
    }
  };

  return (
    <>
      {summary ? (
        <div className="summary-card">
          <h4>AI Summary</h4>
          <MarkdownLite text={summary} />
        </div>
      ) : null}

      <div className="ai-bar">
        <button
          type="button"
          className="pill-button"
          onClick={handleSuggest}
          disabled={busy !== null}
        >
          {busy === 'suggest' ? <span className="spinner" /> : '✨'} Suggest reply
        </button>

        {user.isPremium ? (
          <button
            type="button"
            className="pill-button premium"
            onClick={handleSummarize}
            disabled={busy !== null}
          >
            {busy === 'summarize' ? <span className="spinner" /> : '📄'} Summarise chat
          </button>
        ) : (
          <button
            type="button"
            className="pill-button premium"
            onClick={handleUpgrade}
            disabled={busy !== null}
          >
            {busy === 'pay' ? <span className="spinner" /> : '🔓'} Unlock summaries
            {paymentConfig?.displayAmount ? ` · ${paymentConfig.displayAmount}` : ''}
          </button>
        )}

        {summary ? (
          <button type="button" className="ghost-button" onClick={() => setSummary(null)}>
            Hide summary
          </button>
        ) : null}
      </div>
    </>
  );
}
