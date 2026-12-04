"use client";
import { motion } from "framer-motion";
import { IconeWhatsApp } from "./Icones";
import { linkWhatsApp, loja } from "@/lib/loja";

export default function BotaoWhatsApp() {
  return (
    <motion.a
      href={linkWhatsApp(`Olá! Vim pelo site da ${loja.marca} e gostaria de saber mais sobre as peças.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar pelo WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-oliva text-marfim shadow-lg shadow-oliva-escuro/25 transition-colors duration-500 hover:bg-oliva-escuro md:bottom-8 md:right-8"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
    >
      <IconeWhatsApp />
    </motion.a>
  );
}
