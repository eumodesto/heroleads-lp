import Image from "next/image";
import { HERO_SCREEN } from "@/data/hero-layout";
import {
  heroAssistant,
  heroConversationMessages,
} from "../data/hero-conversation";
import { HERO_MOTION } from "../motion/hero-motion-config";
import { WhatsAppMessage } from "./WhatsAppMessage";

const ICON_PATH = "/icons/whatsapp-screen";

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
          {heroAssistant.name} IA
        </p>
        <p className="mt-[2px] truncate text-[8px] font-medium leading-none text-white/78">
          {heroAssistant.role}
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
    <div
      data-motion={HERO_MOTION.whatsappDatePill}
      className="relative z-10 shrink-0 self-center rounded-[7px] bg-[#e7f1f5] px-[9px] py-[4px] text-[8px] font-semibold uppercase leading-none text-[#75838a] shadow-[0_1px_2px_rgba(0,0,0,0.08)]"
    >
      Hoje
    </div>
  );
}

function ChatBody() {
  return (
    <div className="relative min-h-0 flex-1 overflow-hidden bg-[#efe7dc]">
      <div className="absolute inset-0 opacity-[0.13] [background-image:radial-gradient(circle_at_8px_8px,#726b5f_0.7px,transparent_1px),radial-gradient(circle_at_17px_18px,#9d9589_0.7px,transparent_1px)] [background-size:20px_20px]" />
      <div className="absolute inset-0 bg-[#fffaf2]/55" />
      <div
        data-motion={HERO_MOTION.whatsappChatViewport}
        className="relative h-full overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.35)_9%,black_22%,black_100%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.35)_9%,black_22%,black_100%)]"
      >
        <div
          data-motion={HERO_MOTION.whatsappChatStream}
          className="relative flex flex-col gap-[7px] px-[9px] pt-[8px] pb-[28px] will-change-transform"
        >
          <DatePill />
          {heroConversationMessages.map((message) => (
            <WhatsAppMessage key={message.id} message={message} />
          ))}
        </div>
      </div>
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
