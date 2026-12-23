/**
 * ZenAI — AI Learning & Effective AI Usage Library
 * 100% Offline, Practical Mental Models, Prompt Engineering, Workflows, Safety & Practice Drills
 */

export const AI_LEARNING_PILLARS = [
  { id: 'all', label: 'Tất cả', color: '#10b981', icon: 'Sparkles' },
  { id: 'mindset', label: 'Tư duy AI', color: '#0ea5e9', icon: 'Brain' },
  { id: 'prompting', label: 'Kỹ thuật Prompt', color: '#10b981', icon: 'MessageSquareCode' },
  { id: 'workflow', label: 'Quy trình', color: '#f59e0b', icon: 'Workflow' },
  { id: 'verification', label: 'Kiểm chứng & An toàn', color: '#f43f5e', icon: 'ShieldCheck' },
  { id: 'tools', label: 'Mô hình & Công cụ', color: '#6366f1', icon: 'Cpu' },
];

export const AI_LEARNING_PATHS = [
  {
    id: 'stage-1-foundation',
    step: 'Chặng 1',
    title: 'Nền tảng Tư duy & Prompt chuẩn',
    subtitle: 'Hiểu cách AI suy luận, giữ ngữ cảnh sạch và nắm khung R-C-T-F-C.',
    lessonIds: [
      'ai-mental-model-collaborator',
      'context-window-hygiene',
      'rctfc-prompt-framework',
      'socratic-feynman-ai-tutor',
    ],
  },
  {
    id: 'stage-2-workflows',
    step: 'Chặng 2',
    title: 'Kỹ thuật Thực chiến & Phản biện',
    subtitle: 'Dùng ví dụ mẫu, phỏng vấn ngược, tách chuỗi prompt và Red-Teaming.',
    lessonIds: [
      'few-shot-examples',
      'reverse-prompting-interview',
      'chain-of-thought-decomposition',
      'iterative-red-team-critique',
    ],
  },
  {
    id: 'stage-3-mastery',
    step: 'Chặng 3',
    title: 'Kiểm chứng, An toàn & Làm chủ công cụ',
    subtitle: 'Chống ảo giác, ẩn danh dữ liệu mật, giữ chất người và chọn đúng mô hình.',
    lessonIds: [
      'verify-hallucinations-protocol',
      'privacy-and-safe-redaction',
      'anti-slop-human-in-the-loop',
      'choose-right-model-and-system-prompt',
    ],
  },
];

export const ZENAI_QUOTES = [
  'AI không thay thế người biết tư duy — AI nhân sức mạnh của người biết đặt câu hỏi đúng.',
  'Ngữ cảnh rõ ràng quyết định 80% chất lượng câu trả lời của AI.',
  'Dùng AI để học sâu hơn và phản biện sắc hơn, không phải để ngừng suy nghĩ.',
  'Một ví dụ mẫu chuẩn giá trị hơn mười dòng mô tả phong cách mơ hồ.',
  'Tin tưởng vào tốc độ của AI, nhưng luôn giữ quyền kiểm chứng cuối cùng ở bạn.',
];

export const AI_LEARNING_LESSONS = [
  {
    id: 'ai-mental-model-collaborator',
    pillar: 'mindset',
    level: 'Cơ bản',
    readMinutes: 2,
    title: 'Hiểu đúng bản chất AI: Cộng sự xác suất, không phải máy tìm kiếm',
    summary: 'LLM dự đoán câu trả lời hợp lý nhất dựa trên ngữ cảnh bạn đưa vào — chất lượng đầu vào quyết định 80% đầu ra.',
    framework: 'AI = Cộng sự thông minh nhưng mới vào công ty (cần Brief rõ ràng)',
    coreIdea:
      'Nhiều người dùng AI như Google bằng vài từ khóa rời rạc rồi thất vọng vì câu trả lời chung chung. Mô hình ngôn ngữ hoạt động dựa trên xác suất nối tiếp ngữ cảnh: càng cung cấp rõ mục tiêu, đối tượng, ràng buộc và dữ liệu nền, không gian suy luận càng thu hẹp đúng hướng bạn cần.',
    promptCompare: {
      weak: 'Viết kế hoạch học tiếng Anh giúp tôi.',
      strong:
        'Tôi là lập trình viên trình độ B1, chỉ có 30 phút mỗi tối các ngày trong tuần. Mục tiêu sau 3 tháng đọc hiểu tài liệu kỹ thuật và họp daily bằng tiếng Anh trôi chảy hơn. Hãy lập lộ trình 4 tuần đầu dưới dạng bảng (Thứ / Hoạt động 30 phút / Tiêu chí tự kiểm tra), tránh lý thuyết ngữ pháp hàn lâm.',
    },
    checklist: [
      'Coi mỗi phiên chat như giao việc cho một cộng sự giỏi nhưng chưa biết bối cảnh của bạn.',
      'Mở đầu bằng mục tiêu cuối cùng (Outcome) thay vì chỉ gõ từ khóa ngắn.',
      'Chủ động nói rõ đối tượng đọc và trình độ hiện tại của bạn.',
    ],
    pitfall: 'Gõ câu lệnh 5–7 chữ mơ hồ rồi kết luận "AI trả lời chán và thiếu thực tế".',
  },
  {
    id: 'context-window-hygiene',
    pillar: 'mindset',
    level: 'Cơ bản',
    readMinutes: 2,
    title: 'Quản lý Ngữ cảnh (Context Hygiene) & Tránh nhiễu hội thoại',
    summary: 'Một cuộc trò chuyện càng dài và trộn nhiều chủ đề, độ chính xác của AI càng giảm ("Context Rot").',
    framework: '1 chủ đề = 1 phiên chat · Tóm tắt chuyển giao khi chat quá dài',
    coreIdea:
      'Cửa sổ ngữ cảnh (Context Window) giống như bàn làm việc của AI: nếu bày quá nhiều giấy tờ cũ, sai sót đã sửa và chủ đề không liên quan, AI dễ bị phân tâm và lặp lại lỗi cũ. Tách phiên mới kèm một đoạn tóm tắt gọn sẽ cho chất lượng cao hơn hẳn.',
    promptCompare: {
      weak: '(Tiếp tục trong đoạn chat 60 tin nhắn cũ) À tiện thể viết giúp mình email xin nghỉ phép và sửa luôn hàm SQL này.',
      strong:
        'Hãy tóm tắt toàn bộ quyết định chốt được và 3 yêu cầu còn lại của dự án này trong dưới 150 từ theo dạng gạch đầu dòng, để tôi mang sang phiên làm việc mới gọn sạch hơn.',
    },
    checklist: [
      'Tạo đoạn chat mới mỗi khi đổi sang nhiệm vụ hoặc dự án khác.',
      'Nếu AI hiểu sai liên tiếp 2 lần, hãy sửa lại prompt gốc thay vì tranh luận dài dòng.',
      'Yêu cầu AI xuất bản "Bản tóm tắt bàn giao" (Handoff Summary) trước khi chuyển phiên mới.',
    ],
    pitfall: 'Dồn hàng chục việc khác nhau vào duy nhất một luồng chat kéo dài nhiều tuần.',
  },
  {
    id: 'rctfc-prompt-framework',
    pillar: 'prompting',
    level: 'Cơ bản',
    readMinutes: 3,
    title: 'Khung Prompt 5 mảnh ghép: R-C-T-F-C',
    summary: 'Công thức chuẩn giúp mọi prompt đều rõ ràng, dễ kiểm soát và cho đầu ra sát nhu cầu ngay từ lượt đầu.',
    framework: 'Role (Vai trò) + Context (Bối cảnh) + Task (Nhiệm vụ) + Format (Định dạng) + Constraints (Ràng buộc)',
    coreIdea:
      'Bạn không cần thuộc hàng trăm "mẹo prompt". Chỉ cần đủ 5 yếu tố: Ai đang trả lời? Hoàn cảnh là gì? Cần làm đúng việc gì? Trình bày ra sao? Và điều gì KHÔNG được làm? Đặc biệt, phần Constraints (ràng buộc) là thứ phân biệt kết quả đại trà với kết quả chuyên nghiệp.',
    promptCompare: {
      weak: 'Tóm tắt giúp mình bài báo cáo này để gửi sếp.',
      strong:
        'Đóng vai Chuyên viên phân tích kinh doanh (Role). Đây là báo cáo doanh thu Q3 của nhóm bán lẻ nội bộ (Context). Hãy rút ra 3 điểm tăng trưởng chính, 2 rủi ro lớn nhất và 3 đề xuất hành động cho Q4 (Task). Trình bày dạng Executive Summary tối đa 200 từ bằng gạch đầu dòng kèm số liệu (Format). Không suy diễn số liệu ngoài văn bản, giữ giọng văn thẳng thắn, không dùng từ sáo rỗng (Constraints).',
    },
    checklist: [
      'Luôn chỉ định định dạng đầu ra (bảng, checklist, JSON, 3 đoạn ngắn, dưới 200 từ).',
      'Thêm ít nhất 1 ràng buộc loại trừ (ví dụ: không suy đoán, không mở bài dài dòng).',
      'Lưu lại các khung prompt hay dùng để tái sử dụng thay vì gõ lại từ đầu.',
    ],
    pitfall: 'Chỉ đặt mỗi "Đóng vai chuyên gia hàng đầu thế giới..." mà quên Context và Constraints cụ thể.',
  },
  {
    id: 'few-shot-examples',
    pillar: 'prompting',
    level: 'Thực chiến',
    readMinutes: 3,
    title: 'Dạy bằng Ví dụ mẫu (Few-Shot Prompting)',
    summary: 'Đưa 2–3 ví dụ đầu vào/đầu ra mẫu hiệu quả gấp nhiều lần so với viết 10 dòng mô tả phong cách.',
    framework: '1 ví dụ tốt > 1 đoạn mô tả dài dòng về "giọng văn hay"',
    coreIdea:
      'Khái niệm như "ngắn gọn", "tự nhiên" hay "chuyên nghiệp" rất mơ hồ. Khi bạn dán 2–3 mẫu thực tế đúng gu mình muốn (email cũ bạn viết, cấu trúc ghi chú chuẩn, mẫu phân loại dữ liệu), AI sẽ bắt chước chính xác nhịp điệu, độ dài và cấu trúc.',
    promptCompare: {
      weak: 'Viết tiêu đề bài chia sẻ LinkedIn thật cuốn hút và chuyên nghiệp về Pomodoro.',
      strong:
        'Hãy viết 5 tiêu đề bài chia sẻ về kỹ thuật Pomodoro theo đúng phong cách 2 mẫu dưới đây:\n- Mẫu 1: "Tôi từng làm việc 10 tiếng nhưng xong việc của 3 tiếng — cho đến khi đổi cách chia block 25 phút."\n- Mẫu 2: "Đừng quản lý thời gian, hãy quản lý sự chú ý: 3 nguyên tắc mình áp dụng mỗi sáng."\nYêu cầu: mỗi tiêu đề dưới 22 từ, cụ thể, không dùng dấu chấm than và không giật tít sáo rỗng.',
    },
    checklist: [
      'Chuẩn bị sẵn 2–3 mẫu đầu ra ưng ý nhất từ chính công việc của bạn.',
      'Đặt rõ cặp "Input mẫu → Output mẫu" khi cần phân loại, trích xuất hoặc chuyển đổi dữ liệu.',
      'Dùng dấu phân cách rõ ràng (### hoặc ```) giữa phần hướng dẫn và phần ví dụ.',
    ],
    pitfall: 'Mô tả trừu tượng ("viết thật sáng tạo, chạm cảm xúc, đột phá") mà không cho AI xem mẫu chuẩn.',
  },
  {
    id: 'reverse-prompting-interview',
    pillar: 'prompting',
    level: 'Thực chiến',
    readMinutes: 2,
    title: 'Kỹ thuật Phỏng vấn ngược (Reverse Prompting)',
    summary: 'Khi bạn chưa biết cần cung cấp thông tin gì, hãy yêu cầu AI đặt câu hỏi làm rõ trước khi trả lời.',
    framework: '"Trước khi thực hiện, hãy hỏi tôi tối đa 5 câu quan trọng nhất để làm rõ yêu cầu."',
    coreIdea:
      'Thay vì để AI tự đoán các giả định còn thiếu rồi sinh ra một bản kế hoạch sai lệch ngay từ đầu, kỹ thuật phỏng vấn ngược đảo chiều đối thoại: AI chỉ ra điểm mù trong yêu cầu của bạn, bạn trả lời ngắn gọn trong 1 phút, rồi nhận kết quả chuẩn xác vượt trội.',
    promptCompare: {
      weak: 'Thiết kế giúp tôi hệ thống quản lý chi tiêu cá nhân.',
      strong:
        'Tôi muốn xây dựng hệ thống theo dõi chi tiêu và tiết kiệm cá nhân phù hợp với lịch làm việc bận rộn. Đừng đưa giải pháp ngay — trước tiên hãy hỏi tôi 5 câu hỏi ngắn gọn nhất về thu nhập, thói quen chi tiêu và mục tiêu tài chính để thiết kế sát thực tế nhất.',
    },
    checklist: [
      'Dùng cho mọi bài toán lớn: lập kế hoạch, kiến trúc phần mềm, viết đề xuất, học kỹ năng mới.',
      'Giới hạn số câu hỏi (3–5 câu) và ưu tiên dạng trắc nghiệm/ngắn gọn để trả lời nhanh.',
      'Yêu cầu AI tóm tắt lại giả định đã hiểu trước khi bắt tay làm bản chính.',
    ],
    pitfall: 'Để AI "tự bịa" hàng loạt giả định ngầm cho một đề bài mở rồi mất công sửa từng đoạn.',
  },
  {
    id: 'chain-of-thought-decomposition',
    pillar: 'prompting',
    level: 'Thực chiến',
    readMinutes: 3,
    title: 'Chia nhỏ bài toán phức tạp (Prompt Chaining)',
    summary: 'Đừng nhồi 5 công việc vào 1 prompt duy nhất — hãy tách thành chuỗi bước nối tiếp có điểm duyệt.',
    framework: 'Bước 1: Dàn ý → Duyệt → Bước 2: Bản nháp → Bước 3: Phản biện & Tinh chỉnh',
    coreIdea:
      'Khi bạn yêu cầu AI vừa nghiên cứu, vừa lập dàn ý, vừa viết trọn vẹn bài 3.000 từ trong một lần bấm, chất lượng sẽ giảm mạnh ở nửa sau. Chia thành 3–4 chặng nhỏ giúp bạn kiểm soát hướng đi sớm và nâng chất lượng từng khâu.',
    promptCompare: {
      weak: 'Hãy phân tích thị trường, chọn ý tưởng app, thiết kế tính năng, viết kế hoạch marketing và dự trù ngân sách cho tôi.',
      strong:
        'Chúng ta sẽ làm theo 3 bước và dừng sau mỗi bước để tôi duyệt.\nBước 1 (làm ngay): Phân tích 3 nỗi đau lớn nhất của người tự học lập trình và đề xuất 3 hướng sản phẩm nhỏ khả thi trong 4 tuần (dạng bảng so sánh: Vấn đề / Giải pháp / Rủi ro). Chưa cần viết kế hoạch marketing.',
    },
    checklist: [
      'Tách quy trình lớn thành chuỗi: Khung sườn → Chi tiết → Kiểm tra lỗi → Hoàn thiện.',
      'Duyệt và chỉnh sửa ngay ở bước Dàn ý trước khi cho AI triển khai sâu.',
      'Giữ mỗi prompt tập trung vào đúng 1 đầu ra cụ thể (Single Responsibility).',
    ],
    pitfall: 'Viết "Mega-Prompt" dài 2 trang yêu cầu AI làm trọn gói mọi thứ chỉ trong một lượt.',
  },
  {
    id: 'iterative-red-team-critique',
    pillar: 'workflow',
    level: 'Thực chiến',
    readMinutes: 3,
    title: 'Vòng lặp Phản biện (Critique & Red-Teaming)',
    summary: 'AI thường có xu hướng "chiều lòng" người dùng (sycophancy) — hãy chủ động yêu cầu AI phản biện ngược lại.',
    framework: 'Draft → Red-Team ("Tìm 5 lỗ hổng lớn nhất") → Refine (Nâng cấp)',
    coreIdea:
      'Mặc định nhiều mô hình AI rất lịch sự và hay khen ý tưởng của bạn "tuyệt vời". Để khai thác giá trị thật, hãy ép AI đóng vai người phản biện khó tính, khách hàng hoài nghi hoặc chuyên gia kiểm thử để chỉ ra điểm yếu, giả định sai và trường hợp biên.',
    promptCompare: {
      weak: 'Ý tưởng sản phẩm này của mình có hay không?',
      strong:
        'Đừng khen ngợi. Hãy đóng vai 2 góc nhìn để phản biện ý tưởng dưới đây: (1) Khách hàng khó tính không muốn trả tiền, và (2) Kỹ sư hệ thống đánh giá rủi ro triển khai. Chỉ ra 5 điểm yếu chí mạng nhất và đề xuất cách kiểm chứng rẻ nhất trong 48 giờ.',
    },
    checklist: [
      'Luôn thêm câu "Đừng khen, hãy chỉ ra lỗ hổng và giả định rủi ro" khi nhờ AI đánh giá.',
      'Đặt câu hỏi trung lập ("So sánh ưu/nhược điểm của A và B") thay vì câu hỏi mớm ý ("A tốt hơn phải không?").',
      'Dùng một phiên chat mới sạch ngữ cảnh để phản biện bản nháp bạn vừa tạo ở phiên trước.',
    ],
    pitfall: 'Hỏi kiểu dẫn dụ khiến AI hùa theo thiên kiến sẵn có của bạn (Confirmation Bias).',
  },
  {
    id: 'socratic-feynman-ai-tutor',
    pillar: 'workflow',
    level: 'Cơ bản',
    readMinutes: 3,
    title: 'Học sâu với AI: Gia sư Socratic & Kỹ thuật Feynman',
    summary: 'Biến AI thành gia sư đặt câu hỏi gợi mở và chấm bài giảng lại của bạn, thay vì nhờ AI làm hộ bài.',
    framework: 'AI hỏi gợi mở → Bạn tự giải thích (Feynman) → AI chỉ ra lỗ hổng tư duy',
    coreIdea:
      'Nếu bạn chỉ copy đáp án AI sinh ra, não bạn gần như không tạo kết nối trí nhớ dài hạn (ảo giác đã hiểu). Cách học hiệu quả nhất là bảo AI giải thích trực quan theo 3 cấp độ, sau đó bạn tự diễn giải lại bằng lời mình để AI chấm điểm và sửa chỗ hiểu nhầm.',
    promptCompare: {
      weak: 'Giải thích thuật toán Gradient Descent và làm giúp tôi 5 bài tập này.',
      strong:
        'Hãy làm gia sư Socratic giúp tôi hiểu bản chất Gradient Descent. Quy tắc: (1) Giải thích trước bằng 1 ví dụ đời thường dưới 120 từ; (2) Sau đó hỏi tôi 1 câu hỏi kiểm tra hiểu sâu; (3) Chờ tôi trả lời rồi mới nhận xét lỗ hổng tư duy và đi tiếp. Không đưa ngay đáp án bài tập nếu tôi chưa thử giải.',
    },
    checklist: [
      'Kết hợp ngay với Pomodoro 25 phút trong ZenFocus: 15 phút tự đọc/làm + 10 phút phản biện cùng AI.',
      'Dùng prompt "Hãy để tôi giải thích lại khái niệm này, bạn chấm điểm độ chính xác và chỉ ra chỗ tôi hiểu sai".',
      'Yêu cầu AI tạo 5 câu hỏi tình huống ứng dụng thực tế thay vì câu hỏi học thuộc lòng.',
    ],
    pitfall: 'Đọc câu trả lời mượt mà của AI, gật gù thấy "dễ hiểu quá" nhưng không tự thử áp dụng lại.',
  },
  {
    id: 'verify-hallucinations-protocol',
    pillar: 'verification',
    level: 'Cơ bản',
    readMinutes: 3,
    title: 'Phòng chống Ảo giác AI (Hallucination) & Quy tắc Kiểm chứng',
    summary: 'AI có thể bịa số liệu, trích dẫn luật, tên sách và API với giọng điệu cực kỳ tự tin — luôn xác minh thông tin rủi ro cao.',
    framework: 'Tin cậy cao: Cấu trúc & Ý tưởng · Bắt buộc kiểm chứng: Số liệu, Luật, Y tế, Tài chính, Link',
    coreIdea:
      'AI không "tra cứu sự thật" trong đầu trừ khi được gắn công cụ tìm kiếm hoặc bạn cung cấp tài liệu nguồn. Với dữ kiện lịch sử, điều luật, thống kê, thuốc men hay tên thư viện phần mềm, hãy yêu cầu AI trích dẫn nguồn gốc hoặc chỉ dựa trên văn bản bạn cung cấp (Grounding).',
    promptCompare: {
      weak: 'Cho tôi số liệu chính xác về quy định thuế TNCN mới nhất và trích dẫn số thông tư.',
      strong:
        'Dựa DUY NHẤT vào văn bản quy định tôi dán dưới đây, hãy tóm tắt các mức giảm trừ gia cảnh và trích nguyên văn điều khoản liên quan. Nếu thông tin nào không có trong văn bản, hãy ghi rõ "Không có trong tài liệu cung cấp" — tuyệt đối không tự bổ sung từ trí nhớ.',
    },
    checklist: [
      'Luôn kiểm tra chéo nguồn gốc với mọi con số, ngày tháng, trích dẫn pháp lý/y tế/tài chính.',
      'Bật chế độ tìm kiếm web hoặc đính kèm trực tiếp tài liệu gốc (Grounding) khi cần sự chính xác.',
      'Cho phép AI nói "Tôi không chắc chắn" bằng câu lệnh rõ ràng trong Constraints.',
    ],
    pitfall: 'Copy nguyên văn số liệu, trích dẫn bài báo hoặc hàm thư viện AI viết vào báo cáo/code mà không chạy thử hoặc đối chiếu.',
  },
  {
    id: 'privacy-and-safe-redaction',
    pillar: 'verification',
    level: 'Cơ bản',
    readMinutes: 2,
    title: 'Bảo mật dữ liệu & Ẩn danh hóa trước khi gửi cho AI',
    summary: 'Biết rõ thông tin nào tuyệt đối không dán vào AI công cộng và cách thay thế bằng dữ liệu giả lập.',
    framework: 'Ẩn danh trước khi dán: [TEN_KHACH_HANG], [SO_TAI_KHOAN], [API_KEY]',
    coreIdea:
      'Nhiều công cụ AI phiên bản miễn phí có thể lưu lịch sử hội thoại để huấn luyện hoặc đánh giá chất lượng. Hãy tập phản xạ xóa/thay thế mật khẩu, API key, CCCD, dữ liệu khách hàng, hợp đồng mật và mã nguồn nội bộ trước khi đưa vào prompt.',
    promptCompare: {
      weak: 'Kiểm tra giúp mình đoạn code kết nối DB này: postgres://admin:MatKhau123@prod.company.vn/khachhang và danh sách SĐT khách...',
      strong:
        'Kiểm tra giúp mình lỗi bảo mật và tối ưu pool kết nối của đoạn code đã ẩn danh sau (giữ nguyên biến môi trường `process.env.DATABASE_URL` và dữ liệu mẫu giả lập `User_A`, `0900xxxxxx`)...',
    },
    checklist: [
      'Tuyệt đối không dán mật khẩu, token, API key, số thẻ, CCCD hay hồ sơ y tế thật.',
      'Thay tên công ty/khách hàng và con số nhạy cảm bằng dữ liệu giả lập cùng tỷ lệ.',
      'Kiểm tra cài đặt "Tắt dùng dữ liệu để huấn luyện mô hình" (Opt-out training) trong tài khoản AI của bạn.',
    ],
    pitfall: 'Dán thẳng file Excel lương nhân viên, hợp đồng NDA hoặc file `.env` lên chat AI công khai.',
  },
  {
    id: 'anti-slop-human-in-the-loop',
    pillar: 'verification',
    level: 'Nâng cao',
    readMinutes: 2,
    title: 'Giữ "chất người" & Tránh văn phong AI sáo rỗng (Anti-Slop)',
    summary: 'AI nên mở rộng năng lực tư duy của bạn — đừng để bài viết trở nên vô hồn đầy những cụm từ sáo rỗng.',
    framework: 'Bạn giữ: Quan điểm, Trải nghiệm & Quyết định · AI hỗ trợ: Cấu trúc, Phản biện & Gọt giũa',
    coreIdea:
      'Độc giả nhận ra ngay văn bản "cộp mác AI" qua các mẫu lặp: mở bài chung chung ("Trong kỷ nguyên số ngày nay..."), lạm dụng tính từ cường điệu, cấu trúc 3 vế đều tăm tắp và thiếu trải nghiệm thực tế. Hãy viết ý thô của riêng bạn trước, rồi dùng AI như biên tập viên cắt gọt.',
    promptCompare: {
      weak: 'Viết cho tôi bài blog 1000 từ về tầm quan trọng của kỷ luật cá nhân.',
      strong:
        'Dưới đây là 5 gạch đầu dòng trải nghiệm thật của tôi khi tập dậy sớm 30 ngày (kèm 2 lần thất bại). Hãy đóng vai biên tập viên giúp tôi sắp xếp mạch kể chuyện tự nhiên hơn, rút gọn câu rườm rà, giữ nguyên giọng nói đời thường của tôi. CẤM dùng các cụm mở đầu sáo rỗng như "Trong thế giới hiện đại...", "Hãy cùng khám phá...".',
    },
    checklist: [
      'Luôn tự phác thảo quan điểm cốt lõi và ví dụ cá nhân trước khi nhờ AI biên tập.',
      'Dùng AI để "cắt bớt 30% chữ thừa" thay vì "kéo dài thêm cho đủ chữ".',
      'Đọc to bản cuối cùng — nếu nghe không giống cách bạn nói, hãy chỉnh lại.',
    ],
    pitfall: 'Để AI viết từ trang giấy trắng 100% khiến sản phẩm nhạt nhòa và kỹ năng tự tư duy bị mai một.',
  },
  {
    id: 'choose-right-model-and-system-prompt',
    pillar: 'tools',
    level: 'Nâng cao',
    readMinutes: 3,
    title: 'Chọn đúng loại mô hình & Xây dựng Custom Instructions cá nhân',
    summary: 'Phân biệt lúc nào cần mô hình Nhanh, lúc nào cần mô hình Suy luận sâu (Reasoning), và cách thiết lập hồ sơ dùng mãi mãi.',
    framework: 'Tác vụ nhanh → Fast Model · Bài toán khó/Code/Chiến lược → Reasoning Model + Search/Tools',
    coreIdea:
      'Không có một chế độ nào tối ưu cho mọi việc: tác vụ dịch thuật, tóm tắt, sửa chính tả nên dùng mô hình tốc độ cao; bài toán gỡ lỗi phức tạp, thiết kế kiến trúc, phân tích tài chính cần mô hình suy luận sâu (Reasoning). Đồng thời, thiết lập Custom Instructions giúp bạn không phải giới thiệu lại bản thân mỗi ngày.',
    promptCompare: {
      weak: '(Mỗi ngày lại gõ lại từ đầu) Nhớ trả lời bằng tiếng Việt, ngắn gọn, đi thẳng vào vấn đề, đừng giải thích dài dòng...',
      strong:
        '[Custom Instructions mẫu]\n- Ngôn ngữ: Tiếng Việt tự nhiên, giữ nguyên thuật ngữ chuyên môn tiếng Anh trong ngoặc khi cần.\n- Phong cách: Đi thẳng trọng tâm, ưu tiên bảng/checklist, không nịnh hót.\n- Độ tin cậy: Nếu thiếu thông tin hoặc chưa chắc chắn, hãy hỏi lại hoặc nói rõ mức độ chắc chắn thay vì đoán.',
    },
    checklist: [
      'Dùng mô hình nhanh cho nháp/tóm tắt; chuyển mô hình suy luận sâu cho lập trình, toán học và chiến lược.',
      'Thiết lập sẵn Custom Instructions (vai trò, giọng văn, định dạng ưa thích) trong công cụ AI chính của bạn.',
      'Ưu tiên công cụ có khả năng đọc file/tìm kiếm web khi cần xử lý tài liệu dài hoặc tin mới.',
    ],
    pitfall: 'Dùng mặc định một kiểu chat đơn lẻ cho mọi tác vụ và lặp đi lặp lại cùng một yêu cầu định dạng hàng trăm lần.',
  },
];

export const PROMPT_PRESETS = [
  {
    id: 'deep-study',
    label: 'Học sâu khái niệm',
    role: 'Gia sư Socratic giải thích trực quan, giỏi sư phạm',
    context: 'Tôi đang tự học chủ đề này ở mức cơ bản và muốn hiểu bản chất để áp dụng vào dự án thực tế.',
    task: 'Giải thích khái niệm [Tên khái niệm] bằng 1 ẩn dụ đời thường, 1 ví dụ thực tế và đặt 2 câu hỏi kiểm tra để tôi tự trả lời.',
    format: 'Chia 3 mục rõ ràng (Bản chất / Ví dụ / Câu hỏi kiểm tra), tổng độ dài dưới 250 từ.',
    constraints: 'Không dùng thuật ngữ hàn lâm chưa giải thích. Chờ tôi trả lời câu hỏi trước khi đi tiếp.',
  },
  {
    id: 'code-review',
    label: 'Review & Gỡ lỗi Code',
    role: 'Senior Software Engineer chú trọng bảo mật, hiệu năng và clean code',
    context: 'Đây là một hàm/component trong ứng dụng web production (đã ẩn danh thông tin nhạy cảm).',
    task: 'Tìm bug tiềm ẩn, edge cases chưa xử lý và đề xuất phiên bản refactor dễ bảo trì hơn cho đoạn code sau: [Dán code].',
    format: 'Bảng 3 cột (Vấn đề / Mức độ / Cách sửa) kèm đoạn code đã cải thiện và giải thích ngắn vì sao.',
    constraints: 'Không thay đổi chữ ký hàm (API) hiện tại. Không tự bịa thư viện ngoài không có sẵn.',
  },
  {
    id: 'red-team',
    label: 'Phản biện kế hoạch',
    role: 'Cố vấn chiến lược khó tính và khách hàng thực tế',
    context: 'Tôi chuẩn bị triển khai kế hoạch/ý tưởng sau với nguồn lực cá nhân giới hạn: [Mô tả ngắn ý tưởng].',
    task: 'Chỉ ra 5 điểm yếu hoặc giả định rủi ro lớn nhất có thể làm kế hoạch thất bại, và đề xuất 3 cách kiểm chứng nhanh chi phí thấp.',
    format: 'Danh sách đánh số theo mức độ ưu tiên, mỗi ý tối đa 3 dòng.',
    constraints: 'Không khen xã giao. Tập trung vào rủi ro thực thi thực tế thay vì lý thuyết chung chung.',
  },
  {
    id: 'clear-writing',
    label: 'Biên tập rõ ràng',
    role: 'Biên tập viên chuyên về văn phong súc tích, rõ ý',
    context: 'Người nhận là đồng nghiệp/quản lý bận rộn, chỉ có 30 giây đọc nhanh tin nhắn/email này.',
    task: 'Biên tập lại bản nháp sau sao cho rõ mục đích ngay câu đầu và nêu rõ hành động cần phản hồi: [Dán bản nháp].',
    format: '1 phiên bản ngắn gọn sẵn sàng gửi + 3 gạch đầu dòng lý do chỉnh sửa chính.',
    constraints: 'Giữ nguyên giọng văn chân thành của tôi, cắt bớt 30% từ thừa, không dùng cụm từ sáo rỗng.',
  },
  {
    id: 'data-analysis',
    label: 'Phân tích tài liệu',
    role: 'Chuyên viên phân tích dữ liệu & tổng hợp báo cáo điều hành',
    context: 'Tôi có một tài liệu/báo cáo dài và cần nắm nhanh các số liệu then chốt để ra quyết định.',
    task: 'Rút ra 5 phát hiện quan trọng nhất, 2 điểm bất thường cần kiểm tra thêm và 3 hành động ưu tiên từ tài liệu sau: [Dán tài liệu].',
    format: 'Tóm tắt 3 câu mở đầu + Bảng (Phát hiện / Bằng chứng trong văn bản / Hành động).',
    constraints: 'Chỉ dựa vào văn bản được cung cấp. Nếu số liệu không có trong bài, ghi rõ "Không nêu trong tài liệu".',
  },
];

export const READY_PROMPT_TEMPLATES = [
  {
    id: 'tpl-socratic-tutor',
    category: 'Học tập',
    title: 'Gia sư Socratic (Học chủ động)',
    description: 'Ép não tự tư duy bằng hỏi-đáp thay vì đọc thụ động.',
    draft: {
      role: 'Gia sư Socratic giải thích dễ hiểu và giỏi dẫn dắt tư duy',
      context: 'Tôi muốn nắm bản chất chủ đề [TÊN CHỦ ĐỀ] để hiểu sâu và nhớ lâu.',
      task: 'Giải thích nguyên lý cốt lõi kèm 1 ví dụ đời thường, sau đó đặt 1 câu hỏi tình huống ngắn để tôi tự trả lời và nhận xét lỗ hổng tư duy.',
      format: 'Mỗi lượt tối đa 150 từ, chia 2 phần rõ ràng: Giải thích ngắn / Câu hỏi cho bạn.',
      constraints: 'Không đưa toàn bộ giáo trình một lúc; chờ tôi trả lời mới đi tiếp.',
    },
    prompt:
      'Hãy đóng vai gia sư Socratic giúp tôi nắm vững chủ đề: [TÊN CHỦ ĐỀ].\nQuy tắc làm việc:\n1. Giải thích nguyên lý cốt lõi dưới 120 từ kèm 1 ví dụ đời thường.\n2. Đặt 1 câu hỏi tình huống ngắn để kiểm tra tôi đã hiểu đúng chưa.\n3. Sau khi tôi trả lời, chỉ rõ chỗ đúng, chỗ hổng tư duy rồi mới nâng độ khó dần.\nKhông đưa toàn bộ giáo trình một lúc.',
  },
  {
    id: 'tpl-reverse-brief',
    category: 'Lập kế hoạch',
    title: 'Phỏng vấn ngược 5 câu trước khi làm',
    description: 'Loại bỏ giả định sai trước khi AI viết kế hoạch chi tiết.',
    draft: {
      role: 'Cố vấn triển khai dự án thực tế',
      context: 'Tôi muốn thực hiện mục tiêu [MÔ TẢ MỤC TIÊU] nhưng có thể còn thiếu nhiều dữ kiện quan trọng.',
      task: 'Trước khi đề xuất giải pháp, hãy đặt tối đa 5 câu hỏi quan trọng nhất để làm rõ nguồn lực, ràng buộc và tiêu chí thành công của tôi.',
      format: 'Danh sách đánh số 1–5, mỗi câu ngắn gọn kèm gợi ý lựa chọn để tôi trả lời nhanh.',
      constraints: 'Không lập kế hoạch ngay ở lượt đầu; sau khi tôi trả lời hãy tóm tắt lại brief rồi mới lên lộ trình.',
    },
    prompt:
      'Tôi muốn thực hiện mục tiêu: [MÔ TẢ MỤC TIÊU].\nĐừng đưa ra kế hoạch ngay. Trước tiên hãy hỏi tôi tối đa 5 câu hỏi quan trọng nhất (ưu tiên ngắn gọn, có gợi ý lựa chọn) để hiểu rõ nguồn lực, ràng buộc và tiêu chí thành công của tôi. Sau khi tôi trả lời, hãy tóm tắt lại brief rồi mới lập lộ trình chi tiết.',
  },
  {
    id: 'tpl-feynman-check',
    category: 'Học tập',
    title: 'Chấm điểm giải thích kiểu Feynman',
    description: 'Tự diễn đạt lại kiến thức và nhờ AI tìm lỗ hổng hiểu biết.',
    draft: {
      role: 'Giảng viên đánh giá mức độ hiểu bản chất theo kỹ thuật Feynman',
      context: 'Tôi vừa tự học về [CHỦ ĐỀ] và muốn kiểm tra xem mình có đang bị ảo giác đã hiểu hay không.',
      task: 'Chấm điểm phần tự giải thích sau của tôi trên thang 10 và chỉ ra chỗ hiểu đúng, chỗ hiểu nhầm hoặc thiếu mắt xích: "[DÁN PHẦN BẠN TỰ GIẢI THÍCH]".',
      format: '3 mục: (1) Điểm & phần hiểu đúng, (2) Lỗ hổng tư duy cần sửa, (3) 1 ví dụ ngắn giúp nhớ chắc.',
      constraints: 'Nhận xét thẳng thắn, cụ thể vào câu chữ của tôi, không khen chung chung.',
    },
    prompt:
      'Tôi đang học về [CHỦ ĐỀ] và sẽ tự giải thích lại bằng ngôn ngữ của mình:\n"[DÁN PHẦN BẠN TỰ GIẢI THÍCH]"\n\nHãy chấm điểm độ chính xác trên thang 10 và phản hồi theo 3 phần:\n1. Điểm tôi đã hiểu đúng bản chất.\n2. Điểm hiểu nhầm hoặc bỏ sót quan trọng.\n3. Gợi ý 1 câu ví dụ ngắn giúp tôi nhớ chắc hơn.',
  },
  {
    id: 'tpl-red-team',
    category: 'Tư duy phản biện',
    title: 'Phản biện đa góc nhìn (Red-Team)',
    description: 'Phá bỏ thiên kiến xác nhận trước khi ra quyết định quan trọng.',
    draft: {
      role: 'Người phản biện khách quan (Red-Team) kết hợp góc nhìn khách hàng và kỹ thuật',
      context: 'Tôi sắp đưa ra quyết định/ý tưởng quan trọng: [MÔ TẢ Ý TƯỞNG].',
      task: 'Tìm 3 giả định ngầm nguy hiểm nhất, kịch bản thất bại dễ xảy ra sau 6 tháng (Pre-mortem) và 2 phương án ít rủi ro hơn.',
      format: 'Chia 3 mục rõ ràng, gạch đầu dòng ngắn gọn, ưu tiên rủi ro lớn nhất lên đầu.',
      constraints: 'Tuyệt đối không khen ngợi xã giao. Chỉ tập trung vào lỗ hổng thực tế.',
    },
    prompt:
      'Hãy đóng vai người phản biện khách quan (không khen ngợi). Đánh giá quyết định/ý tưởng sau của tôi: [MÔ TẢ Ý TƯỞNG].\nHãy trả lời 3 mục:\n1. 3 giả định ngầm nguy hiểm nhất tôi đang mặc định là đúng.\n2. Kịch bản thất bại dễ xảy ra nhất sau 6 tháng (Pre-mortem).\n3. 2 phương án thay thế ít rủi ro hơn mà tôi chưa nghĩ tới.',
  },
  {
    id: 'tpl-distill-action',
    category: 'Hiệu suất',
    title: 'Tóm tắt tài liệu thành hành động',
    description: 'Biến bài đọc/ghi chú dài thành việc cụ thể áp dụng được ngay.',
    draft: {
      role: 'Chuyên gia tổng hợp tri thức ứng dụng',
      context: 'Tôi cần rút gọn tài liệu sau thành hành động áp dụng ngay trong tuần: [DÁN TÀI LIỆU].',
      task: 'Tóm tắt ý cốt lõi, trích 5 điểm quan trọng kèm bằng chứng từ văn bản và lập checklist 3 hành động cụ thể.',
      format: '3 câu tóm tắt + Bảng 5 điểm chính + Checklist 3 việc cần làm.',
      constraints: 'Chỉ dựa DUY NHẤT vào văn bản tôi cung cấp, tuyệt đối không suy diễn thêm bên ngoài.',
    },
    prompt:
      'Dựa DUY NHẤT vào nội dung tôi dán dưới đây (không suy diễn thêm ngoài văn bản):\n"""\n[DÁN TÀI LIỆU / GHI CHÚ]\n"""\nHãy xuất kết quả gồm:\n1. Ý chính cốt lõi trong tối đa 3 câu.\n2. Bảng 5 điểm quan trọng nhất kèm bằng chứng từ văn bản.\n3. Checklist 3 hành động cụ thể tôi có thể làm trong tuần này.',
  },
  {
    id: 'tpl-debug-mentor',
    category: 'Lập trình',
    title: 'Gỡ lỗi & Giải thích nguyên nhân gốc (Root Cause)',
    description: 'Sửa bug đồng thời hiểu tận gốc để không lặp lại lỗi cũ.',
    draft: {
      role: 'Senior Debugging Mentor chuyên giải thích nguyên nhân gốc rễ',
      context: 'Dự án [React / Node / Python...] đang gặp lỗi ngoài mong muốn (đã ẩn danh thông tin nhạy cảm).',
      task: 'Phân tích Root Cause, đưa bản sửa gọn nhất và gợi ý 1 unit test ngăn lỗi tái diễn cho lỗi sau: [DÁN LỖI & CODE].',
      format: '3 phần: (1) Nguyên nhân gốc, (2) Diff bản sửa, (3) Unit test đề xuất.',
      constraints: 'Không tự bịa API không tồn tại; giải thích rõ tại sao bản sửa giải quyết đúng gốc rễ.',
    },
    prompt:
      'Tôi gặp lỗi sau:\n- Ngữ cảnh / Ngôn ngữ: [VD: React + Vite]\n- Hành vi mong muốn: [...]\n- Lỗi thực tế / Stack trace: [DÁN LỖI ĐÃ ẨN DANH]\n- Đoạn code liên quan: [DÁN CODE]\n\nHãy: (1) Giải thích nguyên nhân gốc rễ (Root Cause); (2) Đưa ra bản sửa gọn nhất kèm diff rõ ràng; (3) Chỉ cách viết 1 unit test để lỗi này không tái diễn.',
  },
  {
    id: 'tpl-anti-slop-edit',
    category: 'Viết & Biên tập',
    title: 'Biên tập tự nhiên không văn mẫu AI',
    description: 'Gọt gọn bài viết giữ nguyên giọng thật, loại bỏ cụm từ sáo rỗng.',
    draft: {
      role: 'Biên tập viên khó tính chuyên phong cách viết trực diện, tự nhiên',
      context: 'Đây là bản nháp thô từ trải nghiệm thật của tôi để đăng blog/gửi đội nhóm.',
      task: 'Sắp xếp lại mạch ý mạch lạc hơn và cắt giảm 25–30% từ thừa cho bản nháp sau: [DÁN BẢN NHÁP].',
      format: 'Bản hoàn thiện + danh sách 3 điểm chỉnh sửa quan trọng nhất.',
      constraints: 'Giữ đúng giọng nói đời thường của tôi; cấm mở bài sáo rỗng như "Trong kỷ nguyên số...", "Hãy cùng khám phá...".',
    },
    prompt:
      'Hãy đóng vai biên tập viên giúp tôi gọt giũa bản nháp sau mạch lạc hơn nhưng giữ nguyên giọng nói thật của tôi:\n"""\n[DÁN BẢN NHÁP THÔ]\n"""\nYêu cầu:\n1. Cắt bớt 25–30% từ thừa, ưu tiên câu ngắn, động từ mạnh.\n2. CẤM dùng các cụm văn mẫu AI như "Trong thế giới hiện đại...", "Đóng vai trò then chốt...", "Hãy cùng khám phá...".\n3. Cuối bài liệt kê 3 thay đổi lớn nhất bạn đã thực hiện.',
  },
  {
    id: 'tpl-custom-instructions',
    category: 'Hiệu suất',
    title: 'Thiết lập Custom Instructions cá nhân',
    description: 'Bộ hướng dẫn mặc định giúp AI luôn trả lời đúng gu bạn mọi phiên chat.',
    draft: {
      role: 'Cộng sự tư duy thẳng thắn, ưu tiên độ chính xác và thực tế',
      context: 'Tôi làm việc trong lĩnh vực [NGÀNH NGHỀ] và dùng AI hằng ngày cho học tập, viết lách và giải quyết vấn đề.',
      task: 'Thiết kế bộ Custom Instructions gọn dưới 180 từ để tôi dán vào phần cài đặt mặc định của công cụ AI.',
      format: '4 mục ngắn gọn: Hồ sơ của tôi / Phong cách trả lời / Quy tắc kiểm chứng / Điều cần tránh.',
      constraints: 'Ngắn gọn, dễ đọc, áp dụng được cho nhiều loại tác vụ hằng ngày.',
    },
    prompt:
      '[Custom Instructions mẫu — Dán vào phần cài đặt AI]\n1. Ngôn ngữ & giọng văn: Trả lời tiếng Việt tự nhiên, giữ nguyên thuật ngữ chuyên môn tiếng Anh khi cần. Đi thẳng vào trọng tâm, không mở bài dài dòng.\n2. Cấu trúc: Ưu tiên gạch đầu dòng, bảng so sánh, checklist hành động và ví dụ cụ thể.\n3. Phản biện: Không khen ngợi xã giao. Nếu giả định của tôi yếu hoặc thiếu dữ kiện, hãy chỉ thẳng hoặc hỏi lại tối đa 3 câu trước khi làm.\n4. Độ tin cậy: Nếu chưa chắc chắn hoặc thiếu dữ liệu mới, hãy nói rõ "Chưa chắc chắn" thay vì đoán.',
  },
];

export const AI_PRACTICE_SCENARIOS = [
  {
    id: 'quiz-context-rot',
    pillar: 'mindset',
    title: 'Xử lý đoạn chat dài bị lẫn ngữ cảnh',
    scenario:
      'Bạn đã trao đổi 55 tin nhắn trong cùng 1 phiên chat để thiết kế ứng dụng web. Giờ bạn muốn nhờ AI viết email xin tài trợ cho câu lạc bộ chạy bộ, nhưng AI liên tục nhắc nhầm tới thuật ngữ lập trình.',
    question: 'Cách xử lý nào hiệu quả nhất?',
    options: [
      'Gõ chữ IN HOA mắng AI "Đừng nhắc tới lập trình nữa!" rồi tiếp tục chat trong phiên cũ.',
      'Mở một phiên chat hoàn toàn mới cho chủ đề email chạy bộ với brief ngắn gọn, sạch ngữ cảnh.',
      'Xóa bớt dấu chấm câu trong prompt để AI đọc nhanh hơn.',
    ],
    correctIndex: 1,
    explanation:
      'Trong cùng một cửa sổ ngữ cảnh, toàn bộ lịch sử 55 tin nhắn trước vẫn ảnh hưởng xác suất dự đoán của AI (Context Rot). Mở phiên mới cho chủ đề mới là cách nhanh và sạch nhất.',
    takeaway: '1 chủ đề = 1 phiên chat sạch.',
  },
  {
    id: 'quiz-rctfc-missing',
    pillar: 'prompting',
    title: 'Cải thiện prompt bị trả lời quá chung chung',
    scenario:
      'Bạn gõ: "Hãy đóng vai chuyên gia marketing hàng đầu thế giới và viết kế hoạch bán cà phê." Kết quả AI viết dài 2 trang nhưng toàn lý thuyết sách giáo khoa không áp dụng được.',
    question: 'Yếu tố nào còn thiếu lớn nhất khiến kết quả bị chung chung?',
    options: [
      'Thiếu lời khen ngợi để AI làm việc có động lực hơn.',
      'Thiếu Bối cảnh cụ thể (ngân sách, khách hàng mục tiêu, kênh bán), Định dạng và Ràng buộc thực tế.',
      'Chưa viết prompt dài ít nhất 500 chữ.',
    ],
    correctIndex: 1,
    explanation:
      'Đặt Role hoành tráng nhưng thiếu Context (quán vỉa hè hay bán hạt online? ngân sách 5 triệu hay 500 triệu?), Format và Constraints khiến AI buộc phải trả lời theo mẫu trung bình chung chung nhất.',
    takeaway: 'Context + Constraints cụ thể quyết định tính thực chiến của câu trả lời.',
  },
  {
    id: 'quiz-reverse-prompting',
    pillar: 'prompting',
    title: 'Khi bạn chưa biết phải cung cấp thông tin gì',
    scenario:
      'Bạn muốn lập lộ trình chuyển nghề sang Phân tích dữ liệu trong 6 tháng nhưng chưa rõ mình cần khai báo những thông tin gì để AI tư vấn chuẩn.',
    question: 'Kỹ thuật nào giúp tiết kiệm thời gian và tránh kế hoạch lệch thực tế nhất?',
    options: [
      'Dùng Phỏng vấn ngược: yêu cầu AI hỏi trước 5 câu quan trọng nhất về nền tảng, quỹ thời gian và mục tiêu rồi mới lập lộ trình.',
      'Bảo AI viết luôn kế hoạch chi tiết cho cả 180 ngày rồi tự ngồi đọc và sửa từng ngày.',
      'Yêu cầu AI viết ngắn gọn trong 3 dòng cho đỡ sai.',
    ],
    correctIndex: 0,
    explanation:
      'Phỏng vấn ngược (Reverse Prompting) giúp AI chủ động chỉ ra các dữ kiện còn thiếu trong 1 phút, từ đó xây dựng kế hoạch sát đúng hoàn cảnh cá nhân ngay từ bản đầu tiên.',
    takeaway: 'Gặp đề bài mở → Cho AI hỏi ngược 3–5 câu trước khi giải.',
  },
  {
    id: 'quiz-hallucination-grounding',
    pillar: 'verification',
    title: 'Phòng tránh ảo giác với thông tin pháp lý / số liệu',
    scenario:
      'Bạn cần tóm tắt điều khoản bảo hành và điều kiện hoàn tiền từ file hợp đồng PDF 15 trang của công ty để trả lời khách hàng chính xác 100%.',
    question: 'Cách dùng AI nào an toàn và hạn chế ảo giác (hallucination) tốt nhất?',
    options: [
      'Hỏi thẳng AI: "Luật hoàn tiền tiêu chuẩn ở Việt Nam là gì?" rồi gửi khách.',
      'Đính kèm văn bản gốc, yêu cầu chỉ trả lời dựa DUY NHẤT trên tài liệu đó, trích nguyên văn điều khoản và ghi rõ "Không có trong tài liệu" nếu thiếu — sau đó tự đối chiếu lại.',
      'Yêu cầu AI trả lời thật tự tin và không được nói "không biết".',
    ],
    correctIndex: 1,
    explanation:
      'Grounding (ràng buộc AI vào văn bản nguồn) kèm quyền từ chối khi thiếu dữ kiện và bước đối chiếu cuối cùng của con người giúp giảm tối đa rủi ro bịa điều khoản.',
    takeaway: 'Luôn gắn tài liệu gốc (Grounding) và đối chiếu số liệu quan trọng.',
  },
  {
    id: 'quiz-privacy-redaction',
    pillar: 'verification',
    title: 'Bảo mật dữ liệu khi nhờ AI gỡ lỗi code',
    scenario:
      'Hàm thanh toán của bạn bị lỗi khi gọi API. Đoạn code chứa `API_KEY="sk-live-987654..."`, địa chỉ DB nội bộ và email thật của 3 khách hàng bị lỗi.',
    question: 'Bạn nên làm gì trước khi dán vào công cụ chat AI công cộng?',
    options: [
      'Dán nguyên văn để AI thấy đủ thông tin mới sửa được lỗi.',
      'Thay toàn bộ API key, URL nội bộ và email thật bằng placeholder giả lập (`[API_KEY]`, `user_a@example.com`) nhưng giữ nguyên cấu trúc lỗi và kiểu dữ liệu.',
      'Chỉ cần gõ thêm câu "nhớ giữ bí mật giúp tôi nhé" ở cuối prompt.',
    ],
    correctIndex: 1,
    explanation:
      'Câu nhắc "giữ bí mật" không thay đổi cơ chế lưu log của dịch vụ bên ngoài. Ẩn danh hóa (Redaction) vẫn giúp AI sửa bug chuẩn 100% mà không làm lộ dữ liệu nhạy cảm.',
    takeaway: 'Ẩn danh khóa bí mật & dữ liệu cá nhân TRƯỚC KHI bấm gửi.',
  },
  {
    id: 'quiz-red-teaming',
    pillar: 'workflow',
    title: 'Tránh bẫy AI "chiều lòng" người dùng (Sycophancy)',
    scenario:
      'Bạn rất thích một ý tưởng mở app bán đồ cũ và hỏi AI: "Ý tưởng này tuyệt vời lắm đúng không? Cho tôi 5 lý do nó sẽ thành công lớn."',
    question: 'Vấn đề của cách hỏi này là gì và nên sửa thế nào?',
    options: [
      'Không có vấn đề gì — AI càng đồng ý chứng tỏ ý tưởng càng chắc thắng.',
      'Câu hỏi mang tính dẫn dụ khiến AI hùa theo thiên kiến của bạn; nên đổi sang prompt Red-Team yêu cầu chỉ ra 5 điểm yếu chí mạng và cách kiểm chứng rẻ nhất.',
      'Chỉ cần hỏi thêm "Bạn chắc chứ?" là AI sẽ tự động đổi ý.',
    ],
    correctIndex: 1,
    explanation:
      'Mô hình AI dễ đồng thuận với giọng điệu mớm ý của người dùng (sycophancy). Đặt câu hỏi trung lập hoặc chủ động yêu cầu phản biện giúp bạn nhìn thấy rủi ro thật trước khi tốn công sức.',
    takeaway: 'Đừng hỏi để được khen — hãy hỏi để tìm điểm mù.',
  },
  {
    id: 'quiz-socratic-learning',
    pillar: 'workflow',
    title: 'Học kiến thức mới để nhớ lâu & hiểu sâu',
    scenario:
      'Bạn đang học về Lãi kép và Phân bổ tài sản (hoặc thuật toán mới) và muốn thực sự hiểu sâu thay vì đọc lướt rồi quên ngay ngày hôm sau.',
    question: 'Quy trình học cùng AI nào tạo độ hiểu sâu cao nhất?',
    options: [
      'Bảo AI viết bài tóm tắt 2.000 chữ rồi đọc lướt một lần.',
      'Nhờ AI giải thích ngắn gọn bằng ẩn dụ, sau đó tự diễn giải lại bằng lời của mình (Feynman) để AI chấm điểm và đặt câu hỏi tình huống phản biện.',
      'Nhờ AI làm sẵn toàn bộ bài tập trắc nghiệm để học thuộc đáp án.',
    ],
    correctIndex: 1,
    explanation:
      'Đọc bài giải mượt của AI dễ tạo "ảo giác năng lực" (illusion of competence). Tự diễn đạt lại và trả lời câu hỏi Socratic ép não truy xuất kiến thức chủ động, giúp nhớ gấp nhiều lần.',
    takeaway: 'Dùng AI làm gia sư hỏi-đáp, không phải máy làm bài hộ.',
  },
  {
    id: 'quiz-model-selection',
    pillar: 'tools',
    title: 'Chọn đúng loại mô hình & chế độ cho từng việc',
    scenario:
      'Bạn có 2 việc: (A) Sửa lỗi chính tả 1 đoạn tin nhắn ngắn; và (B) Thiết kế cấu trúc cơ sở dữ liệu + gỡ lỗi race condition phức tạp.',
    question: 'Cách phân bổ công cụ AI nào thông minh nhất?',
    options: [
      'Dùng mô hình nhanh (Fast) cho việc A để có kết quả tức thì; dùng mô hình suy luận sâu (Reasoning) kết hợp chia nhỏ bước cho việc B.',
      'Luôn dùng mô hình chậm và nặng nhất cho cả những câu sửa chính tả 2 dòng.',
      'Gộp cả việc A và việc B vào cùng 1 prompt cho gọn.',
    ],
    correctIndex: 0,
    explanation:
      'Phân loại độ khó tác vụ giúp tối ưu cả tốc độ lẫn chất lượng: tác vụ ngôn ngữ đơn giản cần phản hồi nhanh; bài toán logic, kiến trúc và gỡ lỗi sâu cần mô hình reasoning suy nghĩ từng bước.',
    takeaway: 'Tác vụ nhanh → Fast model · Bài toán logic sâu → Reasoning model.',
  },
];

/**
 * Detect potential accidental sensitive info (API keys, emails, VN phone numbers, passwords)
 * before the user copies/sends a prompt to a public AI tool.
 */
export function detectSensitiveInfo(text = '') {
  if (typeof text !== 'string' || !text.trim()) return [];
  const warnings = [];

  if (/\b(?:sk-[a-zA-Z0-9_-]{12,}|AIza[0-9A-Za-z_-]{20,}|ghp_[a-zA-Z0-9]{20,}|xox[baprs]-[a-zA-Z0-9-]{10,})\b/.test(text)) {
    warnings.push('Phát hiện chuỗi giống API Key / Access Token — hãy thay bằng [API_KEY].');
  }
  if (/(?:password|mật khẩu|mat khau|secret|db_pass)\s*[:=]\s*\S+/i.test(text) || /:\/\/[^:\s]+:[^@\s]+@/.test(text)) {
    warnings.push('Phát hiện chuỗi giống mật khẩu hoặc chuỗi kết nối có credential — hãy ẩn danh trước khi gửi AI.');
  }
  if (/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i.test(text) && !/@example\.(com|org|vn)\b/i.test(text)) {
    warnings.push('Phát hiện địa chỉ email thật — cân nhắc đổi sang user_a@example.com.');
  }
  if (/(?<!\d)(?:\+84|0)(?:3|5|7|8|9)\d{8}(?!\d)/.test(text)) {
    warnings.push('Phát hiện số điện thoại di động — hãy thay bằng 0900xxxxxx để bảo vệ quyền riêng tư.');
  }

  return warnings;
}

/**
 * Evaluate the quality of a structured prompt draft across the 5 R-C-T-F-C dimensions.
 * Pure function — 100% offline & deterministic.
 */
export function evaluatePromptDraft({
  role = '',
  context = '',
  task = '',
  format = '',
  constraints = '',
} = {}) {
  const clean = (val) => (typeof val === 'string' ? val.trim() : '');
  const r = clean(role);
  const c = clean(context);
  const t = clean(task);
  const f = clean(format);
  const k = clean(constraints);

  const checks = [
    {
      id: 'task',
      label: 'Nhiệm vụ cụ thể (Task)',
      weight: 30,
      passed: t.length >= 12,
      tip: 'Mô tả rõ đầu việc và kết quả bạn muốn nhận được (ít nhất 1 câu cụ thể).',
    },
    {
      id: 'context',
      label: 'Bối cảnh & Đối tượng (Context)',
      weight: 25,
      passed: c.length >= 10,
      tip: 'Thêm hoàn cảnh, trình độ hoặc dữ kiện nền để AI không trả lời chung chung.',
    },
    {
      id: 'format',
      label: 'Định dạng đầu ra (Format)',
      weight: 15,
      passed: f.length >= 6,
      tip: 'Chỉ định cấu trúc: bảng, checklist, độ dài tối đa hoặc từng bước.',
    },
    {
      id: 'constraints',
      label: 'Ràng buộc & Kiểm chứng (Constraints)',
      weight: 15,
      passed: k.length >= 8,
      tip: 'Thêm ranh giới như "không suy diễn", "hỏi lại nếu thiếu dữ kiện" để giảm ảo giác.',
    },
    {
      id: 'role',
      label: 'Vai trò chuyên môn (Role)',
      weight: 15,
      passed: r.length >= 6,
      tip: 'Đặt góc nhìn phù hợp (VD: gia sư Socratic, biên tập viên, kỹ sư review code).',
    },
  ];

  const score = checks.reduce((sum, item) => sum + (item.passed ? item.weight : 0), 0);

  let tier = 'Cần bổ sung';
  if (score >= 85) {
    tier = 'Sẵn sàng thực chiến';
  } else if (score >= 60) {
    tier = 'Khá rõ ràng';
  } else if (score >= 30) {
    tier = 'Cơ bản';
  }

  return {
    score,
    tier,
    passedCount: checks.filter((item) => item.passed).length,
    totalChecks: checks.length,
    checks,
  };
}

/**
 * Assemble a clean, copy-ready prompt string from R-C-T-F-C fields.
 */
export function buildStructuredPrompt({
  role = '',
  context = '',
  task = '',
  format = '',
  constraints = '',
} = {}) {
  const sections = [];
  const add = (heading, value) => {
    const trimmed = typeof value === 'string' ? value.trim() : '';
    if (trimmed) {
      sections.push(`### ${heading}\n${trimmed}`);
    }
  };

  add('Vai trò (Role)', role);
  add('Bối cảnh (Context)', context);
  add('Nhiệm vụ (Task)', task);
  add('Định dạng đầu ra (Format)', format);
  add('Ràng buộc & Tiêu chuẩn (Constraints)', constraints);

  return sections.join('\n\n');
}

/**
 * Compute progress & accuracy statistics across AI_PRACTICE_SCENARIOS.
 */
export function calculateQuizStats(quizResults = {}) {
  const safeResults = quizResults && typeof quizResults === 'object' ? quizResults : {};
  const total = AI_PRACTICE_SCENARIOS.length;
  let answered = 0;
  let correct = 0;

  AI_PRACTICE_SCENARIOS.forEach((item) => {
    const choice = safeResults[item.id];
    if (typeof choice === 'number') {
      answered += 1;
      if (choice === item.correctIndex) {
        correct += 1;
      }
    }
  });

  const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;
  return { total, answered, correct, accuracy };
}
