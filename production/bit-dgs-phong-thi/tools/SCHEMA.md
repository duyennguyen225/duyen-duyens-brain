# Quy ước dữ liệu game "Phòng Thi DGS" (điều phối viên, 15/10)

Mỗi môn = 1 file JS trong scratchpad, gán vào biến toàn cục:
`window.DGS_DATA = window.DGS_DATA || {}; window.DGS_DATA.anh = { ... };` (khoá: `anh`, `toan`, `van`).

```js
{
  id: "anh", name: "English", subtitle: "...", minutesNote: "...",
  des: [                                   // ĐÚNG 2 đề, thứ tự: full rồi short
    {
      id: "anh-full", mode: "full",        // "full" | "short"
      name: "Đề Full — 90 phút", minutes: 90,
      intro: "1-3 câu dặn trước khi làm (cách chia giờ)",
      sections: [
        {
          title: "Part A — Reading 1", minutes: 15,   // giờ gợi ý cho phần
          passage: "Đoạn đọc (nếu có). Dùng \\n\\n tách đoạn.",  // tuỳ chọn
          passageTitle: "Tên bài đọc",                          // tuỳ chọn
          items: [ /* câu hỏi, xem 2 loại dưới */ ]
        }
      ]
    }
  ]
}
```

## 2 loại câu hỏi

**1. Trắc nghiệm (game tự chấm)**
```js
{ type: "mc", q: "Câu hỏi", options: ["A ...","B ...","C ...","D ..."], answer: 1,  // chỉ số 0-3
  why: "Giải thích vì sao đúng / vì sao các phương án khác sai (1-3 câu)",
  tag: "nghĩa của từ" }    // nhãn dạng câu: dùng cho báo cáo câu sai
```

**2. Câu viết trên giấy (Bit tự tick checklist, ba mẹ duyệt)**
```js
{ type: "write", q: "Đề bài / câu hỏi", lines: 6,      // số dòng kẻ in ra giấy (ô cố định)
  hint: "Gợi ý khung trước khi viết (vd: 4 ô Chuyện – Nghĩ – Làm – Học). Không phải bài mẫu.",
  keyPoints: ["Điểm mấu chốt cần làm nổi bật 1", "..."],   // 2-5 ý: ĐIỀU người chấm tìm, KHÔNG phải câu mẫu
  checklist: ["Đầu mục tick được 1 (cụ thể, quan sát được trên giấy)", "..."],  // 3-6 mục, mỗi mục Bit trả lời Đạt/Chưa
  solution: ["Bước 1 ...", "Bước 2 ..."],   // CHỈ cho Toán tự luận & đọc hiểu có đáp án khách quan; bỏ trống cho bài viết mở
  answer: "Đáp số / ý đúng ngắn",            // CHỈ khi có đáp án khách quan
  tag: "tự luận" }
```

## Luật nội dung
- Luật giữ giọng: bài viết mở (Anh writing, Văn viết đoạn, câu liên hệ bản thân) **không có bài mẫu, không có câu mẫu để chép**. keyPoints là hướng ("Có một khoảnh khắc cụ thể: ai, ở đâu, lúc nào"), không phải nội dung thay Bit.
- checklist phải **tick được bằng cách nhìn vào tờ giấy** (vd "Câu đầu tiên trả lời thẳng đề, ≤ 15 từ", "Có ít nhất 1 tên/nơi/con số thật", "Tô vòng động từ: kể chuyện đã qua đều ở thì quá khứ"). Tránh mục mơ hồ ("bài hay").
- Đề **mới**, không chép đề thi thử #1 (lantern, pets, village, argument, chim di cư, làng Tà Xùa) và không chép nguyên đề thật các năm (Santa, hành tinh, Mai–Bảo, san hô, làng trên núi, tranh luận) — được dùng **cùng dạng**.
- Mọi đáp án trắc nghiệm/Toán phải tính lại 2 lần.
- Tiếng Việt có dấu đầy đủ; câu hỏi Anh bằng tiếng Anh, `why`/`hint`/`keyPoints`/`checklist` có thể tiếng Việt (ba mẹ đọc) — riêng checklist môn Anh nên có từ khoá tiếng Anh khi cần (vd "on the other hand").
- Không emoji trong dữ liệu.
