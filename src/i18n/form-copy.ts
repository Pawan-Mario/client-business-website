import type { Locale } from '@/i18n/config';

interface FormEnhancementCopy {
  otherProduct: string;
  specifyProduct: string;
  specifyPlaceholder: string;
  selectProduct: string;
  customRequired: string;
  loading: string;
  successTitle: string;
  successBody: string;
  reference: string;
  failure: string;
}

export const formEnhancementCopy: Record<Locale, FormEnhancementCopy> = {
  en: {
    otherProduct: 'Other / Not Listed', specifyProduct: 'Specify Product Name',
    specifyPlaceholder: 'Enter the product you are looking for', selectProduct: 'Please select a product.',
    customRequired: 'Specify the product name.', loading: 'Submitting enquiry…',
    successTitle: 'Thank you for your enquiry!',
    successBody: 'Your requirement has been submitted successfully. Our team will get in touch with you shortly.',
    reference: 'Enquiry reference',
    failure: 'Unable to submit your enquiry at the moment. Please try again or contact us directly via WhatsApp.',
  },
  hi: {
    otherProduct: 'अन्य / सूची में नहीं', specifyProduct: 'उत्पाद का नाम बताएं',
    specifyPlaceholder: 'जिस उत्पाद की आपको आवश्यकता है उसका नाम लिखें', selectProduct: 'कृपया कोई उत्पाद चुनें।',
    customRequired: 'कृपया उत्पाद का नाम बताएं।', loading: 'पूछताछ भेजी जा रही है…',
    successTitle: 'आपकी पूछताछ के लिए धन्यवाद!',
    successBody: 'आपकी आवश्यकता सफलतापूर्वक भेज दी गई है। हमारी टीम शीघ्र ही आपसे संपर्क करेगी।',
    reference: 'पूछताछ संदर्भ',
    failure: 'इस समय आपकी पूछताछ भेजी नहीं जा सकी। कृपया पुनः प्रयास करें या WhatsApp के माध्यम से सीधे संपर्क करें।',
  },
  fr: {
    otherProduct: 'Autre / Non répertorié', specifyProduct: 'Précisez le nom du produit',
    specifyPlaceholder: 'Saisissez le produit que vous recherchez', selectProduct: 'Veuillez sélectionner un produit.',
    customRequired: 'Veuillez préciser le nom du produit.', loading: 'Envoi de la demande…',
    successTitle: 'Merci pour votre demande !',
    successBody: 'Votre demande a été envoyée avec succès. Notre équipe vous contactera prochainement.',
    reference: 'Référence de la demande',
    failure: 'Impossible d’envoyer votre demande pour le moment. Réessayez ou contactez-nous directement via WhatsApp.',
  },
  ar: {
    otherProduct: 'أخرى / غير مدرجة', specifyProduct: 'حدّد اسم المنتج',
    specifyPlaceholder: 'أدخل اسم المنتج الذي تبحث عنه', selectProduct: 'يرجى اختيار منتج.',
    customRequired: 'يرجى تحديد اسم المنتج.', loading: 'جارٍ إرسال الاستفسار…',
    successTitle: 'شكرًا لاستفسارك!',
    successBody: 'تم إرسال متطلباتك بنجاح. سيتواصل معك فريقنا قريبًا.',
    reference: 'مرجع الاستفسار',
    failure: 'يتعذر إرسال استفسارك حاليًا. يرجى المحاولة مرة أخرى أو التواصل معنا مباشرة عبر WhatsApp.',
  },
  ja: {
    otherProduct: 'その他 / 一覧にない製品', specifyProduct: '製品名を入力',
    specifyPlaceholder: 'お探しの製品名を入力してください', selectProduct: '製品を選択してください。',
    customRequired: '製品名を入力してください。', loading: 'お問い合わせを送信中…',
    successTitle: 'お問い合わせありがとうございます。',
    successBody: 'ご要望を正常に送信しました。担当チームより追ってご連絡いたします。',
    reference: 'お問い合わせ参照番号',
    failure: '現在お問い合わせを送信できません。再度お試しいただくか、WhatsAppで直接ご連絡ください。',
  },
  de: {
    otherProduct: 'Andere / Nicht aufgeführt', specifyProduct: 'Produktname angeben',
    specifyPlaceholder: 'Geben Sie das gesuchte Produkt ein', selectProduct: 'Bitte wählen Sie ein Produkt aus.',
    customRequired: 'Bitte geben Sie den Produktnamen an.', loading: 'Anfrage wird gesendet…',
    successTitle: 'Vielen Dank für Ihre Anfrage!',
    successBody: 'Ihre Anfrage wurde erfolgreich übermittelt. Unser Team wird sich in Kürze mit Ihnen in Verbindung setzen.',
    reference: 'Anfragereferenz',
    failure: 'Ihre Anfrage kann derzeit nicht gesendet werden. Versuchen Sie es erneut oder kontaktieren Sie uns direkt über WhatsApp.',
  },
};
