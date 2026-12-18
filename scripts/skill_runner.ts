import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "173",
  "slug": "mkt-packaging-unboxing-experience",
  "title": "Tối ưu bao bì, thiệp cảm ơn và trải nghiệm mở hộp (Unboxing)",
  "description": "Thiết kế trải nghiệm mở hộp (Unboxing Experience), nội dung trên bao bì, thiệp cảm ơn (Thank-you Card) và ấn phẩm đính kèm (Package Insert) nhằm tăng thiện cảm thương hiệu, giảm tỷ lệ hoàn hàng, kích thích khách chụp ảnh chia sẻ và mua lại.",
  "category": "SEO, Nội dung, Social & Thương hiệu",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Loại sản phẩm & Giá trị đơn",
      "detail": "Sản phẩm dễ vỡ hay bền, kích thước đóng gói, mức giá (phổ thông hay cao cấp/quà tặng)."
    },
    {
      "field": "Mục tiêu điểm chạm mở hộp",
      "detail": "Xin đánh giá 5 sao, hướng dẫn sử dụng đúng cách để giảm khiếu nại, mời vào cộng đồng hay tặng mã mua lần sau."
    },
    {
      "field": "Ngân sách bao bì/in ấn thêm",
      "detail": "Chi phí tối đa cho phép trên mỗi đơn hàng (ví dụ: 2.000đ - 15.000đ/đơn)."
    },
    {
      "field": "Kênh bán hàng chủ lực",
      "detail": "Website/Social tự giao hay qua sàn TMĐT (Shopee, TikTok Shop, Lazada) để tuân thủ quy định chèn thông tin."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Kiểm tra Tuân thủ Nhãn mác và An toàn đóng gói",
      "actions": [
        "Rà soát các thông tin bắt buộc trên nhãn sản phẩm theo NĐ 43/2017/NĐ-CP (đặc biệt là tem phụ tiếng Việt nếu là hàng nhập khẩu).",
        "Đảm bảo lớp chống sốc, niêm phong gọn gàng, sạch sẽ để trải nghiệm thị giác ngay khi rạch băng keo đạt ấn tượng tốt."
      ]
    },
    {
      "stepTitle": "Thiết kế Điểm chạm Cảm xúc lớp ngoài và lớp trong (Layering)",
      "actions": [
        "Tối ưu chi phí thông minh: thay vì in toàn bộ thùng carton đắt đỏ, có thể dùng băng keo in logo, tem niêm phong thông điệp hoặc giấy nến gói sản phẩm.",
        "Đặt thông điệp ngắn gọn ở mặt trong nắp hộp để chào đón khách ngay giây đầu tiên mở nắp."
      ]
    },
    {
      "stepTitle": "Soạn nội dung Thiệp cảm ơn / Hướng dẫn sử dụng (Package Insert)",
      "actions": [
        "Thiết kế Thiệp 2 mặt: Mặt trước là lời cảm ơn chân thành đúng Brand Voice + Câu chuyện ngắn/Cam kết chất lượng; Mặt sau là Hướng dẫn sử dụng/bảo quản nhanh (3 bước) + Thông tin CSKH khi cần hỗ trợ.",
        "Tích hợp 1 mã QR rõ ràng dẫn tới: Video hướng dẫn chi tiết, Nhóm cộng đồng hoặc Kênh bảo hành điện tử (lưu ý tuân thủ quy định sàn TMĐT nếu bán qua sàn)."
      ]
    },
    {
      "stepTitle": "Thiết kế Lời mời chia sẻ UGC (User-Generated Content)",
      "actions": [
        "Khuyến khích khách chụp ảnh/quay video mở hộp gắn hashtag thương hiệu để nhận quà hoặc tham gia bốc thăm hàng tháng (không ép buộc hoặc mua chuộc đánh giá 5 sao sai quy định sàn).",
        "Thiết kế góc mở hộp ăn ảnh (màu sắc tương phản, câu quote ngắn in rõ) giúp khách hàng cảm thấy tự hào khi chụp ảnh khoe lên mạng xã hội."
      ]
    },
    {
      "stepTitle": "Kiểm thử Chi phí và Độ bền vận chuyển thực tế",
      "actions": [
        "Tự đóng gói và gửi thử 1-2 đơn qua đơn vị vận chuyển đường dài để kiểm tra tình trạng móp méo, ướt rách trước khi đặt in hàng loạt.",
        "Tính toán lại tổng chi phí bao bì + thiệp + nhân công đóng gói trên mỗi đơn hàng để đảm bảo nằm trong ngưỡng ngân sách cho phép."
      ]
    }
  ],
  "rules": [
    "Quy tắc 1 Mục tiêu chính trên Thiệp: Đừng nhồi nhét 5 mã QR và 10 dòng chữ nhỏ xíu lên tấm thiệp A6; hãy chọn 1 hành động ưu tiên nhất (ví dụ: Kích hoạt bảo hành hoặc Xem hướng dẫn dùng).",
    "Quy tắc Giảm khiếu nại từ trong hộp: Mọi lỗi khách hay hiểu nhầm khi nhận hàng (ví dụ: cần bóc lớp seal mỏng, cần sạc 2 tiếng trước khi bật) phải được in to, rõ ngay trên tờ nhắc đầu hộp.",
    "Quy tắc An toàn Sàn TMĐT: Không in số Zalo cá nhân hay lời kêu gọi 'lần sau mua ngoài sàn cho rẻ' vào đơn hàng sàn để tránh bị khóa gian hàng."
  ],
  "pitfalls": [
    "In bao bì quá đắt đỏ làm đội giá vốn khiến biên lợi nhuận âm dù đơn hàng nhỏ.",
    "Tặng kèm thiệp cảm ơn nhưng chữ quá nhỏ, nội dung sáo rỗng 'Cảm ơn quý khách đã ủng hộ' không có điểm nhấn thương hiệu.",
    "Ghi nội dung 'Tặng 50k nếu đánh giá 5 sao' vi phạm chính sách chống thao túng đánh giá của các sàn TMĐT."
  ],
  "checklist": [
    "Sơ đồ các lớp trải nghiệm mở hộp (Ngoài hộp - Nắp trong - Lớp lót - Thiệp/Tem).",
    "Nội dung hoàn chỉnh cho Thiệp cảm ơn 2 mặt (Lời chào, Hướng dẫn nhanh, Hỗ trợ, CTA mã QR).",
    "Gợi ý phương án tối ưu chi phí in ấn theo 2 mức ngân sách (Tiết kiệm vs. Cao cấp).",
    "Checklist kiểm tra nhãn hàng hóa NĐ 43/2017 và quy định sàn TMĐT."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
