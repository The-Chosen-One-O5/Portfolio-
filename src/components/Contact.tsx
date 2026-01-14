import React from 'react';
import { Mail, MessageCircle } from 'lucide-react';
import { HapticPresets } from '../utils/haptics';

const Contact: React.FC = () => {
  const handleEmailCopy = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      HapticPresets.flowSuccess();
    } catch (err) {
      console.error('Failed to copy email:', err);
    }
  };

  return (
    <section id="contact" className="py-16 max-w-5xl mx-auto px-6 mb-20">
      {/* Section Header */}
       <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl font-medium text-header">
            <span className="text-primary">#</span>Contact
          </h2>
          <div className="h-[1px] bg-primary w-32 md:w-64"></div>
        </div>

        <div className="flex flex-col md:flex-row justify-between gap-12">
            <div className="md:w-1/2 text-secondary">
                <p className="mb-6">
                    If you have any requests or questions, don't hesitate to contact me.
                </p>
            </div>

            <div className="border border-secondary p-4 flex flex-col gap-4 bg-background w-fit">
                <h3 className="text-header font-medium mb-2">Message me here</h3>

                <div
                  onPointerDown={HapticPresets.click}
                  className="flex items-center gap-2 text-secondary hover:text-header transition-colors cursor-pointer"
                >
                    <MessageCircle size={20} />
                    <span>Discord</span>
                </div>

                <div
                  onPointerDown={() => handleEmailCopy('shakthinathan@proton.me')}
                  className="flex items-center gap-2 text-secondary hover:text-header transition-colors cursor-pointer"
                  title="Click to copy email"
                >
                    <Mail size={20} />
                    <span>shakthinathan@proton.me</span>
                </div>
            </div>
        </div>
    </section>
  );
};

export default Contact;
