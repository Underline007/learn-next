/**
 * Process Steps Data
 * Four-step development process configuration
 */

import { ProcessStep } from "@/types";

export const processSteps: ProcessStep[] = [
  {
    id: 1,
    title: "Xác định vấn đề",
    description:
      "Antco đề cao sự tương tác và thấu hiểu để xác định và tìm ra các thách thức mà đối tác đang gặp phải",
    icon: "/images/Solution.svg",
  },
  {
    id: 2,
    title: "Triển khai demo",
    description:
      "Dựa từ sự thấu hiểu, từ nền tảng công nghệ, Antco sẽ tạo ra những demo cho các giải pháp sáng tạo, phù hợp nhất cho từng sản phẩm.",
    icon: "/images/Solution-2.svg",
  },
  {
    id: 3,
    title: "Xây dựng giải pháp cộng tác",
    description:
      "Antco phối hợp để phát triển và tích hợp giải pháp liên tục giúp khách hàng dễ dàng theo dõi tiến độ và đưa ra phản hồi kịp thời, tối đa hoá chất lượng sản phẩm.",
    icon: "/images/Solution-1.svg",
  },
  {
    id: 4,
    title: "Phát triển đề xuất",
    description:
      "Antco xây dựng các đề xuất giải pháp chi tiết để đáp ứng và cải tiến sản phẩm theo sự đổi mới công nghệ cho đối tác.",
    icon: "/images/Solution-3.svg",
  },
];
