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
  "id": "268",
  "slug": "xnk-post-clearance-audit-prep",
  "title": "Chuẩn bị hồ sơ và giải trình khi kiểm tra sau thông quan hải quan",
  "description": "Hướng dẫn rà soát rủi ro toàn diện trước kỳ Kiểm tra sau thông quan (KTSTQ) tại trụ sở cơ quan hải quan hoặc tại trụ sở doanh nghiệp, chuẩn bị bộ hồ sơ 5 năm và chiến lược giải trình các sai sót thường gặp.",
  "category": "Xuất Nhập Khẩu, Hải quan & Logistics",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Quyết định KTSTQ (nếu đã có)",
      "detail": "Phạm vi kiểm tra (theo chuyên đề mã HS, trị giá, C/O, hay toàn bộ hoạt động gia công/SXXK) và thời kỳ kiểm tra."
    },
    {
      "field": "Danh sách tờ khai trong kỳ kiểm tra",
      "detail": "Dữ liệu export từ phần mềm VNACCS và sổ sách kế toán tương ứng."
    },
    {
      "field": "Hồ sơ chứng từ lưu trữ",
      "detail": "Hợp đồng, Invoice, P/L, B/L, C/O, chứng từ thanh toán ngân hàng, báo cáo quyết toán, định mức."
    },
    {
      "field": "Báo cáo tài chính & Sổ kho kế toán",
      "detail": "Số liệu tài khoản 152, 154, 155, 131, 331 để đối chiếu chéo với số liệu khai báo hải quan."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Phân tích phạm vi Quyết định KTSTQ và thành lập tổ ứng phó",
      "actions": [
        "Đọc kỹ Quyết định KTSTQ: xác định rõ thời kỳ kiểm tra (1-5 năm), đối tượng kiểm tra (mã HS, C/O, trị giá hay tồn kho NPL) và thời hạn kiểm tra.",
        "Phân công đầu mối phối hợp giữa 3 bộ phận: Xuất nhập khẩu - Kế toán - Kho/Sản xuất."
      ]
    },
    {
      "stepTitle": "Tự rà soát 4 nhóm rủi ro trọng yếu trước khi tiếp đoàn",
      "actions": [
        "Nhóm 1 (Mã HS & Thuế): Kiểm tra các mã hàng có thuế suất 0% hoặc có sự thay đổi mã HS giữa các lần nhập.",
        "Nhóm 2 (Xuất xứ C/O): Kiểm tra các C/O có dấu hiệu bất thường, hóa đơn bên thứ 3, hoặc hàng quá cảnh thiếu chứng từ vận tải thẳng.",
        "Nhóm 3 (Trị giá & Thanh toán): Đối chiếu công nợ và chứng từ thanh toán ngân hàng khớp với giá khai báo.",
        "Nhóm 4 (Gia công/SXXK): Kiểm tra chênh lệch tồn kho NPL giữa Hải quan và Sổ kế toán (TK 152, 155)."
      ]
    },
    {
      "stepTitle": "Sắp xếp hồ sơ chứng từ khoa học theo từng tờ khai",
      "actions": [
        "Đóng tập đầy đủ hồ sơ giấy/file mềm theo thứ tự ngày tờ khai, kẹp sẵn chứng từ thanh toán ngân hàng và tài liệu kỹ thuật (Catalogue).",
        "Chuẩn bị sẵn bảng giải trình cho các trường hợp đặc biệt (hủy hàng, hao hụt cao, đổi mã hàng nội bộ)."
      ]
    },
    {
      "stepTitle": "Làm việc với đoàn kiểm tra và xử lý Biên bản kiểm tra",
      "actions": [
        "Cung cấp tài liệu đúng trọng tâm yêu cầu, ghi chép đầy đủ các vấn đề đoàn kiểm tra đặt ra.",
        "Rà soát kỹ dự thảo Biên bản kiểm tra trước khi ký; nếu có điểm chưa đồng tình về căn cứ pháp lý hoặc số liệu, thực hiện quyền giải trình bổ sung trong thời hạn quy định (thường 5 ngày làm việc) trước khi ban hành Kết luận KTSTQ."
      ]
    },
    {
      "stepTitle": "Thực hiện Kết luận KTSTQ và khắc phục hệ thống nội bộ",
      "actions": [
        "Nộp đủ số thuế ấn định/tiền phạt theo Kết luận KTSTQ đúng hạn (hoặc thực hiện quyền khiếu nại hành chính nếu có căn cứ pháp lý rõ ràng).",
        "Cập nhật lại quy trình chuẩn hóa mã HS, C/O và đối soát kế toán - XNK hàng quý để phòng ngừa lặp lại sai sót."
      ]
    }
  ],
  "rules": [
    "Thời hiệu KTSTQ là 05 năm kể từ ngày đăng ký tờ khai hải quan (doanh nghiệp bắt buộc lưu giữ hồ sơ ít nhất 5 năm).",
    "Mức phạt khai sai dẫn đến thiếu số tiền thuế phải nộp thường là 20% số tiền thuế thiếu + tiền chậm nộp 0.03%/ngày.",
    "Chủ động phát hiện và khai bổ sung TRƯỚC khi có quyết định KTSTQ giúp doanh nghiệp tránh bị phạt hành chính nặng (hoặc chỉ nộp thuế thiếu + chậm nộp)."
  ],
  "pitfalls": [
    "Không lưu giữ đủ chứng từ gốc (đặc biệt là C/O, B/L, Catalogue và chứng từ thanh toán) sau 2-3 năm do thay đổi nhân sự XNK.",
    "Số liệu tồn kho trên Báo cáo quyết toán của XNK không khớp với Báo cáo tài chính của Kế toán.",
    "Ký Biên bản KTSTQ vội vàng mà không đọc kỹ phần số liệu ấn định thuế hoặc không gửi văn bản giải trình bảo lưu ý kiến đúng hạn."
  ],
  "checklist": [
    "Checklist tự kiểm toán hải quan nội bộ theo 4 nhóm rủi ro (HS, C/O, Trị giá, Quyết toán).",
    "Danh mục sắp xếp hồ sơ 5 năm chuẩn bị đón đoàn KTSTQ.",
    "Mẫu văn bản giải trình chênh lệch số liệu hoặc bảo vệ quan điểm phân loại mã HS.",
    "Quy trình phối hợp liên phòng ban (XNK - Kế toán - Kho) trong kỳ kiểm tra."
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
