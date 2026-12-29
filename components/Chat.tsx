"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { CHAT, type Lang } from "@/lib/content";

const pop = { initial: { opacity: 0, y: 14, scale: 0.96 }, animate: { opacity: 1, y: 0, scale: 1 } };

/* deposit: this customer has to pay a deposit before "confirm" counts */
export default function Chat({ lang, deposit }: { lang: Lang; deposit: boolean }) {
  const [picked, setPicked] = useState<number | null>(null);
  const [paid, setPaid] = useState(false);
  const reply = picked === null ? null : CHAT.replies[picked];
  const asking = deposit && picked === 0;
  const status = !reply ? CHAT.waiting : asking ? (paid ? CHAT.deposit.review : CHAT.deposit.status) : reply.status;
  const restart = () => { setPicked(null); setPaid(false); };

  return (
    <div className="chat">
      <div className="chat-top"><span>{CHAT.store[lang]}</span><small>{CHAT.demo[lang]}</small></div>
      <div className="chat-log" aria-live="polite">
        <div className="bubble has-photo">
          <Image src="/app/order-photo-2.webp" alt={CHAT.photo[lang]} width={720} height={451} sizes="380px" />
          <p>{CHAT.message[lang]}</p>
        </div>
        {!reply && (
          <>
            <div className="quick">
              {CHAT.replies.map((r, i) => <button key={i} onClick={() => setPicked(i)}>{r.button[lang]}</button>)}
            </div>
            <small>{CHAT.hint[lang]}</small>
          </>
        )}
        {reply && (
          <>
            <motion.p className="bubble is-me" {...pop}>{reply.button[lang]}</motion.p>
            <motion.p className="bubble" {...pop} transition={{ delay: 0.7 }}>{(asking ? CHAT.deposit.ask : reply.answer)[lang]}</motion.p>
          </>
        )}
        {paid && (
          <>
            <motion.p className="bubble is-me" {...pop}>{CHAT.deposit.sent[lang]}</motion.p>
            <motion.p className="bubble" {...pop} transition={{ delay: 0.7 }}>{CHAT.deposit.thanks[lang]}</motion.p>
          </>
        )}
        {reply && (
          <motion.div className="quick" key={paid ? "paid" : "open"} {...pop} transition={{ delay: 1.3 }}>
            {asking && !paid
              ? <button onClick={() => setPaid(true)}>{CHAT.deposit.send[lang]}</button>
              : <button onClick={restart}>{CHAT.again[lang]}</button>}
          </motion.div>
        )}
      </div>
      <div className="chat-status"><span>{CHAT.tag[lang]}</span><b>{status[lang]}</b></div>
    </div>
  );
}
