import Image from "next/image";
import { HERO_SCREEN } from "@/data/hero-layout";
import {
  HERO_MOTION,
  whatsappMessageMotionTarget,
} from "./motion/hero-motion-config";

const ICON_PATH = "/icons/whatsapp-screen";

type ChatMessage = {
  id: string;
  step: number;
  author?: string;
  text: string;
  time: string;
  tone?: "green" | "teal" | "red" | "purple";
  variant: "incoming" | "outgoing";
  status?: "single" | "double";
};

const chatMessages: ChatMessage[] = [
  {
    id: "context-lead",
    step: 1,
    author: "Facebook Ads",
    text: "Sobrado no Residencial Giverny\nSorocaba • Código CA0017",
    time: "10:24",
    tone: "teal",
    variant: "incoming",
  },
  {
    id: "amanda-first",
    step: 2,
    author: "Amanda",
    text: "Olá! Vi o anúncio do Sobrado no Residencial Giverny e gostaria de saber mais.",
    time: "10:24",
    tone: "green",
    variant: "incoming",
  },
  {
    id: "ana-intro",
    step: 3,
    text: "Olá, Amanda! Sou a Ana, assistente virtual do Maurício. Posso te passar os detalhes.",
    time: "10:25",
    variant: "outgoing",
    status: "double",
  },
  {
    id: "amanda-visit",
    step: 4,
    author: "Amanda",
    text: "Quero saber sobre quartos, valor e disponibilidade para visita.",
    time: "10:26",
    tone: "purple",
    variant: "incoming",
  },
  {
    id: "ana-details",
    step: 5,
    text: "O sobrado tem 3 quartos, valor de R$ 750.000 e posso agendar uma visita para você.",
    time: "10:27",
    variant: "outgoing",
    status: "double",
  },
];

function WhatsAppIcon({
  name,
  className,
  size,
}: {
  name: string;
  className?: string;
  size: number;
}) {
  return (
    <Image
      src={`${ICON_PATH}/${name}.svg`}
      alt=""
      width={size}
      height={size}
      className={className}
    />
  );
}

function StatusBar() {
  return (
    <div className="relative h-[38px] bg-gradient-to-b from-[#006c61] to-[#075e54] px-[14px] pt-[11px] text-white">
      <p className="text-[11px] font-semibold leading-none tracking-[-0.01em]">
        12:30
      </p>
      <div className="absolute left-1/2 top-[11px] h-[19px] w-[64px] -translate-x-1/2 rounded-full bg-black shadow-[inset_0_0_0_1px_rgba(255,255,255,0.03)]" />
      <div className="absolute right-[11px] top-[12px] flex items-center gap-[4px] opacity-95">
        <WhatsAppIcon name="cellular" size={12} className="h-[10px] w-[12px]" />
        <WhatsAppIcon name="wifi" size={12} className="size-[11px]" />
        <WhatsAppIcon name="battery" size={16} className="h-[9px] w-4" />
      </div>
    </div>
  );
}

function ChatHeader() {
  return (
    <div
      data-motion={HERO_MOTION.whatsappHeader}
      className="flex h-[41px] items-center gap-[7px] bg-[#075e54] px-[9px] pb-[8px] text-white shadow-[0_1px_0_rgba(0,0,0,0.08)]"
    >
      <WhatsAppIcon name="back-arrow" size={15} className="size-[15px] shrink-0" />
      <div className="grid size-[28px] shrink-0 place-items-center overflow-hidden rounded-full bg-white/95">
        <WhatsAppIcon
          name="avatar-placeholder"
          size={28}
          className="size-[28px]"
        />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[12px] font-semibold leading-[1.05] tracking-[-0.01em]">
          Ana IA
        </p>
        <p className="mt-[2px] truncate text-[8px] font-medium leading-none text-white/78">
          Assistente do Maurício
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-[10px] opacity-95">
        <WhatsAppIcon name="video" size={15} className="size-[15px]" />
        <WhatsAppIcon name="phone" size={15} className="size-[15px]" />
        <WhatsAppIcon
          name="more-vertical"
          size={14}
          className="h-[15px] w-[4px]"
        />
      </div>
    </div>
  );
}

function DatePill() {
  return (
    <div className="relative z-10 self-center rounded-[7px] bg-[#e7f1f5] px-[9px] py-[4px] text-[7px] font-semibold uppercase leading-none text-[#75838a] shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
      Hoje
    </div>
  );
}

function Bubble({ message }: { message: ChatMessage }) {
  const incoming = message.variant === "incoming";
  const authorColor =
    message.tone === "red"
      ? "text-[#f0435f]"
      : message.tone === "purple"
        ? "text-[#7459ff]"
        : "text-[#00a884]";

  return (
    <div
      data-motion={whatsappMessageMotionTarget(message.id)}
      data-whatsapp-message={message.id}
      data-scroll-step={message.step}
      className={`relative z-10 flex ${incoming ? "justify-start" : "justify-end"}`}
    >
      <div
        className={`relative max-w-[88%] whitespace-pre-line px-[9px] pb-[5px] pt-[7px] text-[8.6px] leading-[1.28] shadow-[0_1px_2px_rgba(0,0,0,0.12)] ${
          incoming
            ? "rounded-[8px] rounded-tl-[2px] bg-white text-[#202c24]"
            : "rounded-[8px] rounded-tr-[2px] bg-[#d9fdd3] text-[#1f2c24]"
        }`}
      >
        {incoming ? (
          <span className="absolute -left-[4px] top-0 h-0 w-0 border-y-[5px] border-r-[6px] border-y-transparent border-r-white" />
        ) : (
          <span className="absolute -right-[4px] top-0 h-0 w-0 border-l-[6px] border-y-[5px] border-l-[#d9fdd3] border-y-transparent" />
        )}
        {message.author ? (
          <p className={`mb-[3px] text-[8px] font-bold leading-none ${authorColor}`}>
            {message.author}
          </p>
        ) : null}
        <p>{message.text}</p>
        <div className="mt-[2px] flex items-center justify-end gap-[3px]">
          <span className="text-[6.5px] font-medium leading-none text-[#7d8981]">
            {message.time}
          </span>
          {!incoming && message.status ? (
            <WhatsAppIcon
              name={message.status === "double" ? "double-check" : "single-check"}
              size={10}
              className="h-[6px] w-[10px]"
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}

function ChatBody() {
  return (
    <div className="relative flex min-h-0 flex-1 flex-col gap-[7px] overflow-hidden bg-[#efe7dc] px-[9px] py-[8px]">
      <div className="absolute inset-0 opacity-[0.13] [background-image:radial-gradient(circle_at_8px_8px,#726b5f_0.7px,transparent_1px),radial-gradient(circle_at_17px_18px,#9d9589_0.7px,transparent_1px)] [background-size:20px_20px]" />
      <div className="absolute inset-0 bg-[#fffaf2]/55" />
      <DatePill />
      {chatMessages.map((message) => (
        <Bubble key={message.id} message={message} />
      ))}
    </div>
  );
}

function Composer() {
  return (
    <div className="flex items-center gap-[6px] bg-[#efe7dc] px-[8px] pb-[8px] pt-[5px]">
      <div
        data-motion={HERO_MOTION.whatsappComposer}
        className="flex h-[27px] flex-1 items-center gap-[7px] rounded-full bg-white px-[8px] text-[9px] font-medium text-[#8b918b] shadow-[0_1px_2px_rgba(0,0,0,0.12)]"
      >
        <WhatsAppIcon name="emoji" size={15} className="size-[15px] shrink-0 opacity-75" />
        <span className="min-w-0 flex-1 truncate">Mensagem</span>
        <WhatsAppIcon
          name="paperclip"
          size={14}
          className="size-[14px] shrink-0 opacity-70"
        />
        <WhatsAppIcon name="camera" size={15} className="size-[15px] shrink-0 opacity-75" />
      </div>
      <div className="grid size-[28px] place-items-center rounded-full bg-[#008069] text-white shadow-[0_1px_2px_rgba(0,0,0,0.14)]">
        <WhatsAppIcon name="microphone" size={15} className="size-[15px]" />
      </div>
    </div>
  );
}

function HomeIndicator() {
  return (
    <div className="absolute inset-x-0 bottom-[3px] z-20 flex justify-center">
      <WhatsAppIcon
        name="home-indicator"
        size={90}
        className="h-[4px] w-[72px] opacity-75"
      />
    </div>
  );
}

export function PhoneWhatsAppChat() {
  const { inset, radius } = HERO_SCREEN;

  return (
    <div
      className="pointer-events-none absolute z-10 overflow-hidden bg-[#efe7dc]"
      style={{
        left: inset.x,
        top: inset.y,
        width: inset.width,
        height: inset.height,
        borderTopLeftRadius: radius.top,
        borderTopRightRadius: radius.top,
        borderBottomLeftRadius: radius.bottom,
        borderBottomRightRadius: radius.bottom,
      }}
    >
      <div className="relative flex h-full flex-col overflow-hidden text-[#101810]">
        <StatusBar />
        <ChatHeader />
        <ChatBody />
        <Composer />
        <HomeIndicator />
      </div>
    </div>
  );
}
