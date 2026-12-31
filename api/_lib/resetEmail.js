// The password reset email, in the language the visitor was using on the site.

const COPY = {
  en: {
    dir: 'ltr',
    subject: 'Reset your TradeStep password',
    hello: (name) => `Hello ${name},`,
    body: 'We received a request to reset the password for your TradeStep account. Use the button below to choose a new one. The link works once and expires in 30 minutes.',
    button: 'Choose a new password',
    ignore: 'If you did not ask for this, you can ignore this email. Your password stays the same.',
    never: 'TradeStep will never ask for your password, trading passwords or card details by email or phone.',
  },
  ur: {
    dir: 'rtl',
    subject: 'اپنا TradeStep پاس ورڈ ری سیٹ کریں',
    hello: (name) => `السلام علیکم ${name}،`,
    body: 'ہمیں آپ کے TradeStep اکاؤنٹ کا پاس ورڈ ری سیٹ کرنے کی درخواست ملی ہے۔ نیا پاس ورڈ چننے کے لیے نیچے دیا گیا بٹن استعمال کریں۔ یہ لنک ایک ہی بار کام کرتا ہے اور 30 منٹ میں ختم ہو جاتا ہے۔',
    button: 'نیا پاس ورڈ چنیں',
    ignore: 'اگر آپ نے یہ درخواست نہیں کی تو اس ای میل کو نظر انداز کر دیں۔ آپ کا پاس ورڈ وہی رہے گا۔',
    never: 'TradeStep کبھی ای میل یا فون پر آپ کا پاس ورڈ، ٹریڈنگ پاس ورڈ یا کارڈ کی تفصیلات نہیں مانگے گا۔',
  },
  ar: {
    dir: 'rtl',
    subject: 'إعادة تعيين كلمة مرور TradeStep',
    hello: (name) => `مرحبًا ${name}،`,
    body: 'تلقّينا طلبًا لإعادة تعيين كلمة مرور حسابك في TradeStep. استخدم الزر أدناه لاختيار كلمة مرور جديدة. يعمل الرابط مرة واحدة فقط وتنتهي صلاحيته خلال 30 دقيقة.',
    button: 'اختر كلمة مرور جديدة',
    ignore: 'إذا لم تطلب ذلك، يمكنك تجاهل هذه الرسالة. ستبقى كلمة مرورك كما هي.',
    never: 'لن تطلب TradeStep أبدًا كلمة مرورك أو كلمات مرور التداول أو بيانات البطاقة عبر البريد الإلكتروني أو الهاتف.',
  },
};

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export function resetEmail({ name, link, lang }) {
  const c = COPY[lang] ?? COPY.en;
  const first = String(name || '').trim().split(/\s+/)[0] || '';
  const text = [c.hello(first), '', c.body, '', link, '', c.ignore, '', c.never].join('\n');
  const html = `<!doctype html><html dir="${c.dir}"><body style="margin:0;background:#f4f6fb;font-family:Arial,Helvetica,sans-serif;color:#0b1f4b">
  <div style="max-width:520px;margin:0 auto;padding:32px 20px">
    <div style="background:#ffffff;border-radius:16px;padding:28px;text-align:${c.dir === 'rtl' ? 'right' : 'left'}" dir="${c.dir}">
      <div style="font-size:22px;font-weight:bold;margin-bottom:18px">TradeStep</div>
      <p style="margin:0 0 12px;font-size:15px;line-height:1.6">${escape(c.hello(first))}</p>
      <p style="margin:0 0 22px;font-size:15px;line-height:1.6">${escape(c.body)}</p>
      <p style="margin:0 0 22px;text-align:center"><a href="${escape(link)}" style="display:inline-block;background:#0b1f4b;color:#ffffff;text-decoration:none;font-weight:bold;padding:13px 24px;border-radius:999px">${escape(c.button)}</a></p>
      <p style="margin:0 0 12px;font-size:13px;line-height:1.6;color:#4a5878">${escape(c.ignore)}</p>
      <p style="margin:0;font-size:12px;line-height:1.6;color:#6f87b3">${escape(c.never)}</p>
    </div>
  </div></body></html>`;
  return { subject: c.subject, text, html };
}
