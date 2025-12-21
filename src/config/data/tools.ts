/**
 * AI Tools Data
 * Available AI tools configuration for Features section
 */

import { ToolItem, FileData } from "@/types";

export const aiTools: ToolItem[] = [
  { icon: "/images/report.svg", title: "Tạo báo cáo" },
  { icon: "/images/summarize.svg", title: "Tóm tắt" },
  { icon: "/images/cloud.svg", title: "Số hóa tài liệu" },
  { icon: "/images/record.svg", title: "Bóc băng ghi âm" },
  { icon: "/images/search.svg", title: "Phân tích tham mưu" },
  { icon: "/images/assistant.svg", title: "Tra cứu pháp luật" },
];

export const sampleFiles: FileData[] = [
  { type: "file", name: "Nghị quyết 123 NQ/-CP" },
  { type: "recording", name: "Ghi âm cuộc họp lãnh đạo" },
  { type: "file", name: "Báo cáo tài chính Q3 2024" },
  { type: "file", name: "Phân tích thị trường AI" },
  { type: "recording", name: "Cuộc họp với khách hàng" },
];
