import React, { useState } from 'react';

const ContactForm = ({
    formData,
    setFormData,
    handleEmailSubmit,
    isSubmitting,
    submitMessage
}) => {
    const [focusedField, setFocusedField] = useState(null);

    const handleInputChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const inputClasses = (field) => `
        w-full px-4 py-3.5 rounded-xl text-indigo-100
        bg-indigo-950/20 border
        placeholder-indigo-400/30
        transition-all duration-400 ease-out
        focus:outline-none
        ${focusedField === field
            ? 'border-violet-500/50 bg-indigo-950/30 shadow-md shadow-violet-500/10'
            : 'border-indigo-800/20 hover:border-indigo-700/30'
        }
    `;

    return (
        <div className="glass-card rounded-2xl p-8">
            <h3 className="text-xl font-semibold text-indigo-200 mb-6">Send me a message</h3>

            <div className="space-y-5">
                <div>
                    <label htmlFor="name" className="block text-xs font-medium text-indigo-300/60 mb-2 uppercase tracking-wider">
                        Name
                    </label>
                    <input
                        type="text"
                        id="name"
                        value={formData.from_name}
                        onChange={(e) => handleInputChange('from_name', e.target.value)}
                        onFocus={() => setFocusedField('name')}
                        onBlur={() => setFocusedField(null)}
                        placeholder="Your name"
                        className={inputClasses('name')}
                    />
                </div>

                <div>
                    <label htmlFor="email" className="block text-xs font-medium text-indigo-300/60 mb-2 uppercase tracking-wider">
                        Email
                    </label>
                    <input
                        type="email"
                        id="email"
                        value={formData.from_email}
                        onChange={(e) => handleInputChange('from_email', e.target.value)}
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField(null)}
                        placeholder="your.email@example.com"
                        className={inputClasses('email')}
                    />
                </div>

                <div>
                    <label htmlFor="message" className="block text-xs font-medium text-indigo-300/60 mb-2 uppercase tracking-wider">
                        Message
                    </label>
                    <textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => handleInputChange('message', e.target.value)}
                        onFocus={() => setFocusedField('message')}
                        onBlur={() => setFocusedField(null)}
                        placeholder="Your message..."
                        rows="4"
                        className={`${inputClasses('message')} resize-vertical`}
                    />
                </div>

                <button
                    type="button"
                    onClick={handleEmailSubmit}
                    disabled={isSubmitting}
                    className="btn-glow w-full py-3.5 px-6 rounded-xl font-semibold text-white
                        bg-gradient-to-r from-indigo-600 to-violet-600
                        hover:from-indigo-500 hover:to-violet-500
                        disabled:from-indigo-800 disabled:to-violet-800 disabled:cursor-not-allowed
                        transition-all duration-300
                        hover:scale-[1.02] disabled:scale-100
                        shadow-lg shadow-indigo-500/15 hover:shadow-violet-500/25
                        active:scale-[0.98]"
                >
                    {isSubmitting ? (
                        <span className="inline-flex items-center gap-2">
                            <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="opacity-25" />
                                <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="opacity-75" />
                            </svg>
                            Sending...
                        </span>
                    ) : 'Send Message'}
                </button>
            </div>

            {submitMessage && (
                <div
                    className="mt-5 p-4 rounded-xl border animate-fade-in-up"
                    style={{
                        background: submitMessage.includes('successfully')
                            ? 'rgba(34, 197, 94, 0.08)'
                            : 'rgba(98, 229, 140, 0.08)',
                        borderColor: submitMessage.includes('successfully')
                            ? 'rgba(34, 197, 94, 0.2)'
                            : 'rgba(98, 229, 140, 0.2)',
                    }}
                >
                    <p className={`text-sm text-center ${submitMessage.includes('successfully') ? 'text-green-300' : 'text-indigo-300'}`}>
                        {submitMessage}
                    </p>
                </div>
            )}
        </div>
    );
};

export default ContactForm;