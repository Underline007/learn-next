"use client";

import * as React from "react";
import Image from "next/image";
import {
  CloudLightningIcon,
  MoreHorizontalIcon,
  PlusIcon,
  RefreshCwIcon,
  SearchIcon,
  SendIcon,
  SettingsIcon,
  ShareIcon,
  Grid3X3Icon,
  StarIcon,
  XIcon,
  EditIcon,
  PanelRight,
  FileIcon,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/shared/Logo";
import { aiTools, sampleFiles } from "@/config/data";
import { theme, gradients } from "@/config";
import { cn } from "@/lib/utils";
import type { ChatMessage } from "@/types";

const topNavIcons = [SettingsIcon, ShareIcon, Grid3X3Icon];

/**
 * Features Demo Client Component
 * Interactive AI chatbot demo interface
 *
 * This component MUST be a client component due to:
 * - Chat state management (messages, input)
 * - Sidebar collapse state
 * - Event handlers (onClick, onChange, onKeyDown)
 */
export function FeaturesDemoClient() {
  const [inputValue, setInputValue] = React.useState("");
  const [messages, setMessages] = React.useState<ChatMessage[]>([]);
  const [leftCollapsed, setLeftCollapsed] = React.useState(false);
  const chatEndRef = React.useRef<HTMLDivElement | null>(null);

  const handleSend = React.useCallback(() => {
    if (!inputValue.trim()) return;

    setMessages((prev) => [...prev, { role: "user", text: inputValue }]);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "Xin chào, tôi là Antco AI" },
      ]);
    }, 500);

    setInputValue("");
  }, [inputValue]);

  const handleClear = React.useCallback(() => setMessages([]), []);

  return (
    <div
      className="w-full max-w-[1520px] border-4 lg:border-[16px] border-[#dfe5ee30] rounded-3xl overflow-hidden"
      style={{ backgroundColor: theme.colors.background.lightBlue }}
    >
      <TopNavBar />

      <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr_minmax(250px,304px)] gap-4 lg:gap-6 p-4 md:p-6">
        <LeftSidebar
          collapsed={leftCollapsed}
          onToggle={() => setLeftCollapsed((v) => !v)}
        />

        <ChatSection
          messages={messages}
          inputValue={inputValue}
          onInputChange={setInputValue}
          onSend={handleSend}
          onClear={handleClear}
          chatEndRef={chatEndRef}
        />

        <RightSidebar />
      </div>
    </div>
  );
}

/**
 * Top Navigation Bar
 * Static navigation with buttons
 */
function TopNavBar() {
  return (
    <div className="flex items-center justify-between px-2 py-1 mt-2 sm:px-4 sm:py-2 md:px-6 md:py-4 border-b border-[#dee4ed30] rounded-3xl">
      <Logo />
      <div className="flex items-center gap-1.5 sm:gap-1.5 md:gap-3 mt-1 sm:mt-0">
        <Button
          className={cn(
            "flex items-center justify-center rounded-full",
            "w-9 h-9 sm:w-auto sm:h-auto",
            gradients.primary,
            "text-white text-xs font-semibold gap-1 sm:gap-1.5 px-0 sm:px-4 sm:py-2"
          )}
        >
          <CloudLightningIcon className="w-4 h-4 mr-1 sm:w-5 sm:h-5" />
          <span className="hidden sm:inline">Nâng cấp</span>
        </Button>

        {topNavIcons.map((Icon, i) => (
          <Button
            key={i}
            size="sm"
            variant="ghost"
            className="rounded-full w-9 h-9 flex items-center justify-center bg-black/5 backdrop-blur-md"
          >
            <Icon className="w-5 h-5 text-neutral-1" />
          </Button>
        ))}

        <Avatar className="bg-primary-2 w-7 h-7 sm:w-9 sm:h-9 md:w-10 md:h-10">
          <AvatarFallback className="text-white font-semibold text-[10px] sm:text-sm md:text-base">
            T
          </AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
}

/**
 * Left Sidebar Component
 * Collapsible sidebar with data files
 */
interface LeftSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

function LeftSidebar({ collapsed, onToggle }: LeftSidebarProps) {
  return (
    <Card
      className={cn(
        "hidden lg:block h-auto rounded-3xl transition-[width] duration-300",
        collapsed ? "lg:w-[72px]" : "lg:w-[304px]"
      )}
    >
      <Card.Content
        className={cn(
          "flex flex-col h-full",
          collapsed ? "p-2 gap-2" : "p-3 lg:p-4 gap-3 lg:gap-4"
        )}
      >
        <SidebarHeader collapsed={collapsed} onToggle={onToggle} />
        <SidebarActions collapsed={collapsed} />
        <SidebarSearch collapsed={collapsed} />
        {!collapsed && <FilesList />}
      </Card.Content>
    </Card>
  );
}

interface SidebarHeaderProps {
  collapsed: boolean;
  onToggle: () => void;
}

function SidebarHeader({ collapsed, onToggle }: SidebarHeaderProps) {
  return (
    <div
      className={cn(
        "flex items-center border-b pb-2",
        collapsed ? "justify-center" : "justify-between"
      )}
    >
      {!collapsed && (
        <span className="text-sm font-semibold text-neutral-1">Dữ liệu</span>
      )}
      <Button
        size="sm"
        variant="ghost"
        className="h-8 w-8 rounded-md border border-[#CFDBEB] bg-white"
        onClick={onToggle}
        aria-label={collapsed ? "Mở sidebar" : "Thu gọn sidebar"}
        title={collapsed ? "Mở sidebar" : "Thu gọn sidebar"}
      >
        <PanelRight
          className={cn(
            "w-4 h-4 text-neutral-1 transition-transform",
            collapsed && "rotate-180"
          )}
        />
      </Button>
    </div>
  );
}

interface SidebarActionsProps {
  collapsed: boolean;
}

function SidebarActions({ collapsed }: SidebarActionsProps) {
  if (collapsed) {
    return (
      <div className="flex flex-col items-center gap-2">
        <Button
          size="sm"
          variant="outline"
          className="h-10 w-10 rounded-md border border-[#CFDBEB] bg-white text-primary"
          title="Thêm"
        >
          <PlusIcon className="w-4 h-4" />
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="h-10 w-10 rounded-md border border-[#CFDBEB] bg-white text-primary"
          title="Khám phá"
        >
          <StarIcon className="w-4 h-4" />
        </Button>
      </div>
    );
  }

  return (
    <div className="flex gap-2">
      <Button
        variant="outline"
        className="flex-1 rounded-md border border-[#CFDBEB] bg-white text-primary text-xs lg:text-sm"
      >
        <PlusIcon className="w-4 h-4 mr-1" /> Thêm
      </Button>
      <Button
        variant="outline"
        className="flex-1 rounded-md border border-[#CFDBEB] bg-white text-primary text-xs lg:text-sm"
      >
        <StarIcon className="w-4 h-4 mr-1" /> Khám phá
      </Button>
    </div>
  );
}

interface SidebarSearchProps {
  collapsed: boolean;
}

function SidebarSearch({ collapsed }: SidebarSearchProps) {
  if (collapsed) {
    return (
      <div
        className="flex items-center justify-center rounded-md border border-[#CFDBEB] p-2 bg-white"
        title="Tìm kiếm"
      >
        <SearchIcon className="w-4 h-4 text-neutral-3" />
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 rounded-md border border-[#CFDBEB] px-2 py-1.5 text-sm bg-white">
      <SearchIcon className="w-4 h-4 text-neutral-3" />
      <span className="text-neutral-3">Tìm kiếm</span>
    </div>
  );
}

function FilesList() {
  return (
    <div className="flex flex-col gap-2 overflow-y-auto text-xs">
      {sampleFiles.map((file, i) => (
        <div
          key={i}
          className="flex items-center justify-between border px-2 py-1.5 rounded-md"
        >
          <div className="flex items-center gap-2">
            {file.type === "file" ? (
              <FileIcon className="w-4 h-4 text-neutral-1" />
            ) : (
              <Image
                src="/images/recording.svg"
                alt="Recording"
                width={16}
                height={16}
                className="w-4 h-4"
              />
            )}
            <span className="text-neutral-1">{file.name}</span>
          </div>
          <XIcon className="w-4 h-4 text-neutral-3" />
        </div>
      ))}
    </div>
  );
}

/**
 * Chat Section Component
 * Main chat interface with messages and input
 */
interface ChatSectionProps {
  messages: ChatMessage[];
  inputValue: string;
  onInputChange: (value: string) => void;
  onSend: () => void;
  onClear: () => void;
  chatEndRef: React.RefObject<HTMLDivElement | null>;
}

function ChatSection({
  messages,
  inputValue,
  onInputChange,
  onSend,
  onClear,
  chatEndRef,
}: ChatSectionProps) {
  return (
    <Card className="h-[70vh] min-h-[500px] lg:h-[739px] rounded-3xl">
      <Card.Content className="flex flex-col h-full">
        <ChatHeader onClear={onClear} />
        <ChatMessages
          messages={messages}
          inputValue={inputValue}
          onInputChange={onInputChange}
          onSend={onSend}
          chatEndRef={chatEndRef}
        />
        {messages.length > 0 && (
          <ChatFooter
            inputValue={inputValue}
            onInputChange={onInputChange}
            onSend={onSend}
          />
        )}
      </Card.Content>
    </Card>
  );
}

interface ChatHeaderProps {
  onClear: () => void;
}

function ChatHeader({ onClear }: ChatHeaderProps) {
  return (
    <div className="flex justify-between items-center border-b px-3 py-2 text-sm">
      <h3 className="font-semibold text-neutral-1">Chat</h3>
      <Button variant="outline" size="sm" className="text-xs" onClick={onClear}>
        <RefreshCwIcon className="w-4 h-4 mr-1" /> Làm mới
      </Button>
    </div>
  );
}

interface ChatMessagesProps {
  messages: ChatMessage[];
  inputValue: string;
  onInputChange: (value: string) => void;
  onSend: () => void;
  chatEndRef: React.RefObject<HTMLDivElement | null>;
}

function ChatMessages({
  messages,
  inputValue,
  onInputChange,
  onSend,
  chatEndRef,
}: ChatMessagesProps) {
  return (
    <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 flex flex-col gap-3">
      {messages.length === 0 ? (
        <EmptyState
          inputValue={inputValue}
          onInputChange={onInputChange}
          onSend={onSend}
        />
      ) : (
        <>
          {messages.map((msg, i) => (
            <ChatBubble key={i} message={msg} />
          ))}
          <div ref={chatEndRef} />
        </>
      )}
    </div>
  );
}

interface EmptyStateProps {
  inputValue: string;
  onInputChange: (value: string) => void;
  onSend: () => void;
}

function EmptyState({ inputValue, onInputChange, onSend }: EmptyStateProps) {
  return (
    <div className="flex flex-col flex-1 justify-center items-center gap-6 text-center">
      <div className="flex flex-col items-center gap-4">
        <Image
          src="/images/logo_icon.svg"
          alt="welcome"
          width={73}
          height={105}
          className="w-16 h-16"
        />
        <span className={cn("text-base md:text-lg font-semibold", gradients.primaryText)}>
          Chào mừng đến với Antco AI!
        </span>
      </div>

      <div className="w-full max-w-[600px]">
        <ChatInput
          value={inputValue}
          onChange={onInputChange}
          onSend={onSend}
        />
      </div>
    </div>
  );
}

interface ChatBubbleProps {
  message: ChatMessage;
}

function ChatBubble({ message }: ChatBubbleProps) {
  return (
    <div
      className={cn(
        "max-w-[75%] text-[14px] leading-[20px]",
        message.role === "user"
          ? "ml-auto bg-[#EEF2F8] text-[#000] rounded-[12px_0px_12px_12px] px-4 py-3"
          : "mr-auto bg-white text-[#000] border border-[#CFDBEB] rounded-[0px_12px_12px_12px] px-4 py-3"
      )}
    >
      {message.text}
    </div>
  );
}

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
}

function ChatInput({ value, onChange, onSend }: ChatInputProps) {
  return (
    <div className="flex items-center border gap-2 rounded-lg px-3 py-2 bg-white">
      <Input
        placeholder="Start typing..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSend()}
        className="flex-1 text-sm border-0 ring-0 outline-none shadow-none focus:border-0 focus:ring-0 focus:outline-none focus-visible:ring-0"
      />
      <Button
        size="sm"
        onClick={onSend}
        disabled={!value.trim()}
        className={cn(
          "rounded-full transition-colors",
          value.trim()
            ? gradients.primary + " text-white"
            : "bg-black/5 text-neutral-3"
        )}
      >
        <SendIcon className="w-4 h-4" />
      </Button>
    </div>
  );
}

interface ChatFooterProps {
  inputValue: string;
  onInputChange: (value: string) => void;
  onSend: () => void;
}

function ChatFooter({ inputValue, onInputChange, onSend }: ChatFooterProps) {
  return (
    <div className="mt-auto mx-3 mb-3">
      <ChatInput value={inputValue} onChange={onInputChange} onSend={onSend} />
    </div>
  );
}

/**
 * Right Sidebar Component
 * Tools and progress display
 */
function RightSidebar() {
  return (
    <Card className="hidden lg:block h-auto lg:h-[739px] rounded-3xl">
      <Card.Content className="flex flex-col h-full p-0">
        <ToolsHeader />
        <ToolsGrid />
        <ProgressSection />
        <NotesSection />
      </Card.Content>
    </Card>
  );
}

function ToolsHeader() {
  return (
    <div
      className="flex items-center justify-between w-full px-5 py-4 bg-white border-b"
      style={{ borderColor: theme.colors.border.light }}
    >
      <h3
        className="font-semibold text-[14px] leading-[17px]"
        style={{ color: theme.colors.text.primary }}
      >
        Công cụ
      </h3>
      <MoreHorizontalIcon
        className="w-5 h-5"
        style={{ color: theme.colors.text.primary }}
      />
    </div>
  );
}

function ToolsGrid() {
  return (
    <div className="flex flex-col items-center w-full px-4 py-5 gap-6 bg-white">
      <div className="grid grid-cols-2 gap-3 w-full max-w-[272px]">
        {aiTools.map((tool, i) => (
          <div
            key={i}
            className="relative flex flex-col items-start p-3 gap-2 w-full bg-white rounded-lg shadow-sm border"
            style={{ borderColor: theme.colors.border.lightBlue }}
          >
            <div className="flex items-center justify-center w-8 h-8 bg-white rounded-full shadow-sm">
              <Image
                src={tool.icon}
                alt={tool.title}
                width={20}
                height={20}
                className="w-5 h-5"
              />
            </div>
            <span
              className="text-[14px] font-semibold"
              style={{ color: theme.colors.text.primary }}
            >
              {tool.title}
            </span>
            <div className="absolute -top-10 -left-10 w-[120px] h-[120px] bg-[#2B90FA12] blur-[40px] -z-10" />
          </div>
        ))}
      </div>
    </div>
  );
}

function ProgressSection() {
  return (
    <div className="px-5 py-4 space-y-3 bg-white rounded-3xl">
      <h4
        className="font-semibold text-[14px]"
        style={{ color: theme.colors.text.primary }}
      >
        Tiến trình (1)
      </h4>
      <div
        className="p-3 rounded-lg border bg-white shadow-sm space-y-2"
        style={{ borderColor: theme.colors.border.blue }}
      >
        <div className="flex items-center gap-2">
          <RefreshCwIcon
            className="w-4 h-4"
            style={{ color: theme.colors.brand.primary }}
          />
          <span
            className="font-semibold text-xs"
            style={{ color: theme.colors.text.primary }}
          >
            Ghi âm cuộc họp lãnh đạo
          </span>
        </div>
        <p className="text-xs" style={{ color: theme.colors.text.primary }}>
          Đang tạo báo cáo...
        </p>
        <div className="flex items-center gap-2">
          <div
            className="flex-1 h-1.5 rounded-full overflow-hidden"
            style={{ backgroundColor: theme.colors.background.blue }}
          >
            <div
              className={cn("h-1.5 w-[20%] rounded-full", gradients.primary)}
            />
          </div>
          <span className="text-xs" style={{ color: theme.colors.text.primary }}>
            20%
          </span>
        </div>
      </div>
    </div>
  );
}

function NotesSection() {
  return (
    <div className="px-5 py-4 space-y-2 bg-white">
      <div className="flex items-center justify-between">
        <h4
          className="font-semibold text-[14px]"
          style={{ color: theme.colors.text.primary }}
        >
          Ghi chú
        </h4>
        <Button
          size="sm"
          variant="ghost"
          className="rounded-full p-1 w-8 h-8 bg-black/5"
        >
          <EditIcon className="w-4 h-4" style={{ color: theme.colors.text.primary }} />
        </Button>
      </div>
      <span className="text-xs" style={{ color: theme.colors.text.primary }}>
        Chưa có ghi chú nào
      </span>
    </div>
  );
}
