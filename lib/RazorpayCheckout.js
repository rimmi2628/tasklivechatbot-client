import loadScript from './loadScript.js';
import * as apiClient from './ApiClient.js';

const CHECKOUT_SCRIPT = 'https://checkout.razorpay.com/v1/checkout.js';

export async function ensureScriptLoaded() {
  await loadScript(CHECKOUT_SCRIPT);
  if (!window.Razorpay) {
    throw new Error('Razorpay checkout failed to initialise.');
  }
}

export async function start(user, onStatus = () => {}) {
  onStatus('Loading checkout...');
  await ensureScriptLoaded();

  onStatus('Creating order...');
  const order = await apiClient.createOrder();

  return new Promise(function (resolve, reject) {
    // Fires after the user completes payment in the widget.
    async function onPaymentComplete(response) {
      try {
        onStatus('Verifying payment...');
        const result = await apiClient.verifyPayment(
          response.razorpay_order_id,
          response.razorpay_payment_id,
          response.razorpay_signature
        );
        resolve({ status: 'verified', payment: result });
      } catch (error) {
        reject(error);
      }
    }

    const checkout = new window.Razorpay({
      key: order.keyId,
      order_id: order.orderId,
      amount: order.amount,
      currency: order.currency,
      name: 'AI Live Chat',
      description: 'Premium - AI conversation summaries',
      prefill: {
        name: (user && user.name) || '',
        email: (user && user.email) || '',
      },
      theme: { color: '#6366f1' },
      handler: onPaymentComplete,
      modal: {
        ondismiss: function () {
          resolve({ status: 'dismissed' });
        },
      },
    });

    checkout.on('payment.failed', function (event) {
      const description = event && event.error ? event.error.description : null;
      reject(new Error(description || 'Payment failed. Please try again.'));
    });

    onStatus('Opening checkout...');
    checkout.open();
  });
}
