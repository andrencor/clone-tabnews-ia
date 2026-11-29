"use client";

import dynamic from "next/dynamic";

// Carregado só no cliente: o react-confetti usa o tamanho da janela
// (window.innerWidth/innerHeight) como largura e altura padrão.
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confetti() {
  return <ReactConfetti recycle={false} />;
}
