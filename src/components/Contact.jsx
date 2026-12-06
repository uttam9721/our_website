import { useState } from "react";
import axios from "axios";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaGithub,
  FaLinkedin,
  FaCopy,
  FaCheck,
} from "react-icons/fa";

const Contact = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("uttammaurya377@gmail.com");
    setCopied(true);
    toast.success("Email copied: uttammaurya377@gmail.com");
    setTimeout(() => setCopied(false), 2500);
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      await axios.post(
        "https://formsubmit.co/ajax/uttammaurya377@gmail.com",
        {
          name: data.name,
          email: data.email,
          subject: data.subject,
          message: data.message,
          _subject: `New Portfolio Message from ${data.name}: ${data.subject}`,
          _replyto: data.email,
          _template: "table",
          _captcha: "false",
        },
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        }
      );
      toast.success("Message sent successfully!");
      reset();
    } catch (error) {
      toast.error("Failed to send message. Please email uttammaurya377@gmail.com directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="Contact"
      className="relative py-24 bg-[#090B0A] text-[#F5F7F4] border-t border-[#FF6B6B]/15 overflow-hidden"
    >
      <div className="absolute inset-0 tech-grid pointer-events-none opacity-40"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <span className="inline-block font-mono text-xs uppercase tracking-widest text-[#FF6B6B] mb-3">
            // 05. Get In Touch
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight">
            Let&apos;s Build Something{" "}
            <span className="text-accent-gradient">Impactful</span>
          </h2>
          <p className="text-[#929B93] text-sm sm:text-base mt-3 max-w-2xl">
            Open to full-time Frontend / Full-Stack MERN roles and high-impact engineering collaborations.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Direct Contact & CTA */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="p-6 rounded-2xl bg-[#151A17] border border-[#FF6B6B]/20 space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FF6B6B]/10 border border-[#FF6B6B]/30 flex items-center justify-center text-[#FF6B6B]">
                    <FaEnvelope />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] text-[#929B93]">Email</p>
                    <p className="text-sm font-medium text-[#F5F7F4]">
                      uttammaurya377@gmail.com
                    </p>
                  </div>
                </div>
                <button
                  onClick={copyEmail}
                  className="p-2 rounded-lg bg-[#090B0A] border border-[#FF6B6B]/20 hover:border-[#FF6B6B] text-[#FF6B6B] transition"
                  title="Copy Email"
                >
                  {copied ? <FaCheck /> : <FaCopy />}
                </button>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FF6B6B]/10 border border-[#FF6B6B]/30 flex items-center justify-center text-[#FF6B6B]">
                  <FaPhoneAlt />
                </div>
                <div>
                  <p className="font-mono text-[11px] text-[#929B93]">Phone</p>
                  <a
                    href="tel:+919721039470"
                    className="text-sm font-medium text-[#F5F7F4] hover:text-[#FF6B6B] transition"
                  >
                    +91 9721039470
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FF6B6B]/10 border border-[#FF6B6B]/30 flex items-center justify-center text-[#FF6B6B]">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <p className="font-mono text-[11px] text-[#929B93]">Location</p>
                  <p className="text-sm font-medium text-[#F5F7F4]">
                    Bangalore, India (Open to Noida, Gurgaon, Pune, Remote)
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#FF6B6B]/15 flex items-center gap-3">
                <a
                  href="https://github.com/uttam9721"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#090B0A] border border-[#FF6B6B]/20 hover:border-[#FF6B6B] text-xs font-mono text-[#F5F7F4] transition"
                >
                  <FaGithub />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/uttam-fullstack"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#090B0A] border border-[#FF6B6B]/20 hover:border-[#FF6B6B] text-xs font-mono text-[#F5F7F4] transition"
                >
                  <FaLinkedin />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Futuristic Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            onSubmit={handleSubmit(onSubmit)}
            className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#151A17] border border-[#FF6B6B]/20 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block font-mono text-xs text-[#929B93] mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  {...register("name", { required: "Name is required" })}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl bg-[#090B0A] border border-[#FF6B6B]/20 focus:border-[#FF6B6B] text-sm text-[#F5F7F4] placeholder-[#929B93]/50 outline-none transition"
                />
                {errors.name && (
                  <p className="text-xs text-rose-400 mt-1">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label className="block font-mono text-xs text-[#929B93] mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  {...register("email", { required: "Email is required" })}
                  placeholder="john@company.com"
                  className="w-full px-4 py-3 rounded-xl bg-[#090B0A] border border-[#FF6B6B]/20 focus:border-[#FF6B6B] text-sm text-[#F5F7F4] placeholder-[#929B93]/50 outline-none transition"
                />
                {errors.email && (
                  <p className="text-xs text-rose-400 mt-1">{errors.email.message}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs text-[#929B93] mb-2">
                Subject
              </label>
              <input
                type="text"
                {...register("subject", { required: "Subject is required" })}
                placeholder="Frontend / Full-Stack Role Opportunity"
                className="w-full px-4 py-3 rounded-xl bg-[#090B0A] border border-[#FF6B6B]/20 focus:border-[#FF6B6B] text-sm text-[#F5F7F4] placeholder-[#929B93]/50 outline-none transition"
              />
              {errors.subject && (
                <p className="text-xs text-rose-400 mt-1">{errors.subject.message}</p>
              )}
            </div>

            <div>
              <label className="block font-mono text-xs text-[#929B93] mb-2">
                Message
              </label>
              <textarea
                rows="4"
                {...register("message", { required: "Message is required" })}
                placeholder="Tell me about your team, project, or opportunity..."
                className="w-full px-4 py-3 rounded-xl bg-[#090B0A] border border-[#FF6B6B]/20 focus:border-[#FF6B6B] text-sm text-[#F5F7F4] placeholder-[#929B93]/50 outline-none transition resize-none"
              />
              {errors.message && (
                <p className="text-xs text-rose-400 mt-1">{errors.message.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#FF6B6B] hover:bg-[#ff8585] disabled:opacity-50 text-[#090B0A] font-display font-bold text-sm shadow-[0_0_25px_rgba(255,107,107,0.25)] transition"
            >
              <FaPaperPlane className="text-xs" />
              <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
