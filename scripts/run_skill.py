#!/usr/bin/env python3
"""Python runner and input validator for mkt-packaging-unboxing-experience."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
