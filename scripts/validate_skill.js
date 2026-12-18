#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function renderFullPlaybook(payload) {
  const val = validateInput(payload || {});
  const out = [
    `# Playbook: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `Ready: ${val.ready} (${val.readinessPercent}%)`,
    "",
    "## Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((s, i) => {
    out.push(`${i + 1}. ${s.stepTitle}`);
    s.actions.forEach((a) => out.push(`   - ${a}`));
  });
  out.push("", "## Rules");
  SKILL_SPEC.rules.forEach((r) => out.push(`- ${r}`));
  return out.join("\n");
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
