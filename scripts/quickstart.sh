#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="173"
SKILL_SLUG="mkt-packaging-unboxing-experience"
REPO_URL="https://github.com/vbc-official/mkt-packaging-unboxing-experience.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Loại sản phẩm & Giá trị đơn" "Sản phẩm dễ vỡ hay bền, kích thước đóng gói, mức giá (phổ thông hay cao cấp/quà tặng)."
  printf '  - %s: %s\n' "Mục tiêu điểm chạm mở hộp" "Xin đánh giá 5 sao, hướng dẫn sử dụng đúng cách để giảm khiếu nại, mời vào cộng đồng hay tặng mã mua lần sau."
  printf '  - %s: %s\n' "Ngân sách bao bì/in ấn thêm" "Chi phí tối đa cho phép trên mỗi đơn hàng (ví dụ: 2.000đ - 15.000đ/đơn)."
  printf '  - %s: %s\n' "Kênh bán hàng chủ lực" "Website/Social tự giao hay qua sàn TMĐT (Shopee, TikTok Shop, Lazada) để tuân thủ quy định chèn thông tin."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Sơ đồ các lớp trải nghiệm mở hộp (Ngoài hộp - Nắp trong - Lớp lót - Thiệp/Tem)."
  printf '%s\n' "2. [ ] Nội dung hoàn chỉnh cho Thiệp cảm ơn 2 mặt (Lời chào, Hướng dẫn nhanh, Hỗ trợ, CTA mã QR)."
  printf '%s\n' "3. [ ] Gợi ý phương án tối ưu chi phí in ấn theo 2 mức ngân sách (Tiết kiệm vs. Cao cấp)."
  printf '%s\n' "4. [ ] Checklist kiểm tra nhãn hàng hóa NĐ 43/2017 và quy định sàn TMĐT."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
