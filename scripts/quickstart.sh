#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="268"
SKILL_SLUG="xnk-post-clearance-audit-prep"
REPO_URL="https://github.com/vbc-official/xnk-post-clearance-audit-prep.git"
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
  printf '  - %s: %s\n' "Quyết định KTSTQ (nếu đã có)" "Phạm vi kiểm tra (theo chuyên đề mã HS, trị giá, C/O, hay toàn bộ hoạt động gia công/SXXK) và thời kỳ kiểm tra."
  printf '  - %s: %s\n' "Danh sách tờ khai trong kỳ kiểm tra" "Dữ liệu export từ phần mềm VNACCS và sổ sách kế toán tương ứng."
  printf '  - %s: %s\n' "Hồ sơ chứng từ lưu trữ" "Hợp đồng, Invoice, P/L, B/L, C/O, chứng từ thanh toán ngân hàng, báo cáo quyết toán, định mức."
  printf '  - %s: %s\n' "Báo cáo tài chính & Sổ kho kế toán" "Số liệu tài khoản 152, 154, 155, 131, 331 để đối chiếu chéo với số liệu khai báo hải quan."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Checklist tự kiểm toán hải quan nội bộ theo 4 nhóm rủi ro (HS, C/O, Trị giá, Quyết toán)."
  printf '%s\n' "2. [ ] Danh mục sắp xếp hồ sơ 5 năm chuẩn bị đón đoàn KTSTQ."
  printf '%s\n' "3. [ ] Mẫu văn bản giải trình chênh lệch số liệu hoặc bảo vệ quan điểm phân loại mã HS."
  printf '%s\n' "4. [ ] Quy trình phối hợp liên phòng ban (XNK - Kế toán - Kho) trong kỳ kiểm tra."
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
