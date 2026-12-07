/**
 * ZenFocus Core Financial Knowledge Library & Financial Calculators
 * 100% Offline, Evergreen Personal Finance & Investing Fundamentals
 */

export const KNOWLEDGE_PILLARS = [
  { id: 'all', label: 'Tất cả', color: '#10b981', icon: 'Sparkles' },
  { id: 'cashflow', label: 'Dòng tiền', color: '#0ea5e9', icon: 'Wallet' },
  { id: 'safety', label: 'Phòng thủ', color: '#f59e0b', icon: 'ShieldCheck' },
  { id: 'investing', label: 'Đầu tư', color: '#10b981', icon: 'TrendingUp' },
  { id: 'metrics', label: 'Chỉ số', color: '#6366f1', icon: 'Calculator' },
  { id: 'psychology', label: 'Tâm lý', color: '#ec4899', icon: 'Brain' },
];

export const CORE_FINANCIAL_TOPICS = [
  {
    id: 'rule-50-30-20',
    pillar: 'cashflow',
    title: 'Quy tắc ngân sách 50 / 30 / 20',
    readMinutes: 2,
    summary: 'Khung phân bổ thu nhập ròng đơn giản giúp cân bằng chi tiêu hiện tại và tích lũy tương lai.',
    formula: '50% Thiết yếu · 30% Mong muốn · 20% Tiết kiệm & Đầu tư',
    coreIdea:
      'Thay vì theo dõi từng khoản nhỏ một cách áp lực, hãy chia thu nhập sau thuế thành 3 giỏ lớn. Khi thu nhập tăng, giữ nguyên hoặc giảm tỷ lệ thiết yếu để đẩy phần đầu tư lên 30–40%.',
    example:
      'Thu nhập ròng 18 triệu/tháng → Tối đa 9 triệu cho nhà ở, ăn uống cơ bản, hóa đơn; 5,4 triệu cho giải trí, mua sắm; tối thiểu 3,6 triệu gửi quỹ dự phòng hoặc đầu tư định kỳ.',
    checklist: [
      'Tính chính xác thu nhập ròng (sau thuế, BHXH) hàng tháng.',
      'Rà soát các khoản chi cố định để đảm bảo không vượt quá 50–55%.',
      'Điều chỉnh tỷ lệ linh hoạt theo giai đoạn sống (độc thân có thể tiết kiệm 30%+).',
    ],
    pitfall: 'Nhầm lẫn giữa "Mong muốn" (cà phê mỗi ngày, nâng cấp điện thoại) với "Thiết yếu", khiến mục 50% bị phình to.',
  },
  {
    id: 'pay-yourself-first',
    pillar: 'cashflow',
    title: 'Nguyên tắc "Trả cho bản thân trước"',
    readMinutes: 2,
    summary: 'Trích tiền tiết kiệm và đầu tư ngay ngày nhận lương, chỉ tiêu phần còn lại.',
    formula: 'Thu nhập − Tiết kiệm/Đầu tư = Ngân sách chi tiêu',
    coreIdea:
      'Đa số mọi người dùng công thức "Thu nhập − Chi tiêu = Tiết kiệm" nên cuối tháng thường bằng 0. Hãy đảo ngược công thức bằng lệnh chuyển khoản tự động ngay sau ngày lĩnh lương.',
    example:
      'Ngày mùng 1 nhận lương → Tự động chuyển 20% sang tài khoản tiết kiệm/đầu tư riêng biệt không liên kết thẻ chi tiêu, sau đó sống thoải mái trong 80% còn lại.',
    checklist: [
      'Mở tài khoản tích lũy tách riêng khỏi tài khoản chi tiêu hàng ngày.',
      'Thiết lập lệnh chuyển tiền định kỳ tự động trong 24h sau ngày nhận lương.',
    ],
    pitfall: 'Để chung tiền tiết kiệm trong tài khoản thanh toán khiến rất dễ "mượn tạm" cho các đợt khuyến mãi.',
  },
  {
    id: 'lifestyle-inflation',
    pillar: 'cashflow',
    title: 'Kiểm soát Lạm phát lối sống (Lifestyle Creep)',
    readMinutes: 2,
    summary: 'Giữ mức tăng chi tiêu chậm hơn tốc độ tăng thu nhập để khoảng thặng dư ngày càng lớn.',
    formula: 'Tăng lương +X → Dành tối thiểu 50% phần tăng thêm cho Đầu tư',
    coreIdea:
      'Khi lương tăng từ 12 triệu lên 25 triệu nhưng tiền thuê nhà, ăn uống, mua sắm cũng tăng tương ứng, bạn vẫn mắc kẹt ở vòng lặp "sống qua tháng" dù kiếm nhiều tiền hơn.',
    example:
      'Được tăng lương thêm 4 triệu/tháng → Tự thưởng nâng cấp chất lượng sống 1,5 triệu/tháng, và tăng mức đầu tư định kỳ thêm 2,5 triệu/tháng.',
    checklist: [
      'Áp dụng quy tắc chờ 72 giờ trước mọi món đồ không thiết yếu trên 1 triệu đồng.',
      'Mỗi lần tăng lương hoặc nhận thưởng, tự động nâng định mức tích lũy trước tiên.',
    ],
    pitfall: 'Dùng các khoản thưởng bất thường làm chuẩn mực chi tiêu cố định hàng tháng.',
  },
  {
    id: 'emergency-fund',
    pillar: 'safety',
    title: 'Quỹ dự phòng khẩn cấp (3–6 tháng chi phí)',
    readMinutes: 3,
    summary: 'Tấm đệm an toàn bảo vệ bạn khỏi mất việc, ốm đau và giúp không phải bán tháo tài sản đầu tư.',
    formula: 'Quỹ dự phòng = (3 đến 6) × Chi phí thiết yếu hàng tháng',
    coreIdea:
      'Đây là nền móng bắt buộc trước khi đầu tư rủi ro. Người làm công ăn lương ổn định nên dự phòng 3–6 tháng; người làm freelance hoặc có người phụ thuộc nên hướng tới 6–12 tháng.',
    example:
      'Chi phí thiết yếu là 8 triệu/tháng → Mục tiêu quỹ dự phòng từ 24 đến 48 triệu, chia làm 1 phần gửi tài khoản thanh khoản nhanh và phần còn lại gửi tiết kiệm kỳ hạn ngắn 1–3 tháng.',
    checklist: [
      'Tính tổng chi phí sống tối thiểu mỗi tháng (nhà, ăn, điện nước, y tế).',
      'Ưu tiên tính thanh khoản & an toàn tuyệt đối, KHÔNG bỏ quỹ dự phòng vào cổ phiếu hay crypto.',
      'Bổ sung lại ngay khi buộc phải rút dùng cho tình huống khẩn cấp.',
    ],
    pitfall: 'Lấy quỹ dự phòng đi mua vé du lịch hoặc "bắt đáy" chứng khoán khi thị trường giảm.',
  },
  {
    id: 'risk-and-insurance',
    pillar: 'safety',
    title: 'Quản trị rủi ro & Nguyên tắc mua Bảo hiểm',
    readMinutes: 3,
    summary: 'Bảo vệ thu nhập trước các biến cố lớn mà quỹ dự phòng không thể gánh nổi.',
    formula: 'Bảo vệ trước · Đầu tư sau · Phí bảo hiểm ≤ 8–10% thu nhập năm',
    coreIdea:
      'Bảo hiểm sinh ra để chuyển giao rủi ro tài chính nghiêm trọng (tai nạn, bệnh hiểm nghèo, mất trụ cột), KHÔNG phải kênh đầu tư sinh lời cao. Luôn ưu tiên BHYT và bảo vệ sức khỏe/người trụ cột trước.',
    example:
      'Luôn duy trì BHYT liên tục 5 năm để hưởng quyền lợi tối đa, bổ sung bảo hiểm sức khỏe rời hoặc bảo hiểm nhân thọ tử kỳ nếu gia đình có con nhỏ/khoản vay lớn.',
    checklist: [
      'Đọc kỹ điều khoản loại trừ, thời gian chờ và hạn mức chi trả trước khi ký.',
      'Giữ tổng phí bảo hiểm trong ngưỡng an toàn 5–10% thu nhập để tránh đứt gánh giữa đường.',
    ],
    pitfall: 'Kỳ vọng bảo hiểm liên kết đầu tư sẽ lãi như chứng khoán hoặc đóng phí quá sức (20–30% thu nhập).',
  },
  {
    id: 'smart-debt-management',
    pillar: 'safety',
    title: 'Quản trị Nợ: Nợ tốt vs. Nợ xấu & Cách thoát nợ',
    readMinutes: 3,
    summary: 'Phân biệt nợ sinh lời với nợ bào mòn tài sản, và chọn chiến lược trả nợ tối ưu.',
    formula: 'Tổng trả nợ hàng tháng (DTI) nên < 35% thu nhập ròng',
    coreIdea:
      'Nợ tốt có lãi suất hợp lý và giúp tăng năng lực kiếm tiền hoặc sở hữu tài sản tăng giá dài hạn. Nợ xấu là nợ tiêu dùng, thẻ tín dụng trả chậm (25–35%/năm). Khi trả nhiều khoản nợ, dùng phương pháp Avalanche (trả lãi cao nhất trước để tiết kiệm tiền lãi) hoặc Snowball (trả khoản nhỏ nhất trước để tạo động lực).',
    example:
      'Thẻ tín dụng lãi 30%/năm luôn cần ưu tiên tất toán trước khi nghĩ đến việc đầu tư (vì gần như không kênh an toàn nào sinh lời ổn định 30%/năm).',
    checklist: [
      'Luôn thanh toán 100% dư nợ thẻ tín dụng đúng hạn mỗi tháng.',
      'Liệt kê toàn bộ khoản vay kèm lãi suất thực tế (APR) để xếp thứ tự ưu tiên trả.',
    ],
    pitfall: 'Chỉ trả mức tối thiểu trên thẻ tín dụng hoặc vay tiêu dùng trả góp chồng chéo nhiều nơi.',
  },
  {
    id: 'compound-interest-rule-72',
    pillar: 'investing',
    title: 'Sức mạnh Lãi kép & Quy tắc 72',
    readMinutes: 3,
    summary: 'Kỳ quan giúp tiền sinh ra tiền theo hàm mũ khi bạn đủ kiên nhẫn và bắt đầu sớm.',
    formula: 'A = P × (1 + r)^n   |   Số năm nhân đôi ≈ 72 ÷ Lãi suất (%/năm)',
    coreIdea:
      'Lãi kép phụ thuộc vào 3 biến: số tiền góp, lãi suất và đặc biệt là THỜI GIAN (số mũ n). Bắt đầu đầu tư sớm 5–10 năm với số tiền vừa phải thường thắng người bắt đầu muộn với số vốn gấp đôi.',
    example:
      'Với lợi suất trung bình 10%/năm, tài sản nhân đôi sau khoảng 72 ÷ 10 = 7,2 năm. Góp đều 3 triệu/tháng trong 20 năm ở mức 10%/năm: tổng gốc 720 triệu, nhưng tổng giá trị đạt ~2,28 tỷ đồng!',
    checklist: [
      'Tái đầu tư toàn bộ cổ tức và tiền lãi thay vì rút ra tiêu.',
      'Bắt đầu từ số tiền nhỏ ngay hôm nay thay vì chờ "khi nào giàu mới đầu tư".',
    ],
    pitfall: 'Ngắt quãng lãi kép bằng việc rút vốn sớm hoặc chạy theo lợi nhuận 50–100%/năm đầy rủi ro lừa đảo.',
  },
  {
    id: 'asset-allocation',
    pillar: 'investing',
    title: 'Phân bổ tài sản & Đa dạng hóa (Asset Allocation)',
    readMinutes: 3,
    summary: 'Không bỏ tất cả trứng vào một giỏ — cân bằng giữa tăng trưởng và an toàn.',
    formula: 'Tỷ trọng Tài sản tăng trưởng ≈ (100 đến 110) − Tuổi (tham khảo)',
    coreIdea:
      'Hơn 80% biến động danh mục dài hạn đến từ cách bạn phân bổ giữa các lớp tài sản (Tiền gửi/Trái phiếu, Cổ phiếu/ETF, Vàng, Bất động sản), chứ không phải chọn từng mã riêng lẻ. Tái cân bằng danh mục mỗi 6–12 tháng giúp tự động "bán cao, mua thấp".',
    example:
      'Người 28 tuổi có khẩu vị cân bằng: 20% tiền gửi/trái phiếu an toàn, 60% quỹ ETF cổ phiếu/cổ phiếu đầu ngành, 10% vàng phòng hộ lạm phát, 10% dự phòng cơ hội.',
    checklist: [
      'Xác định rõ mục tiêu ngắn hạn (<3 năm: gửi tiết kiệm) vs. dài hạn (>5 năm: cổ phiếu/ETF).',
      'Tái cân bằng danh mục định kỳ 1–2 lần/năm khi tỷ trọng lệch quá 5–10%.',
    ],
    pitfall: 'Dồn 100% tài sản vào 1 mã cổ phiếu duy nhất hoặc 1 loại tài sản theo phong trào.',
  },
  {
    id: 'dca-investing',
    pillar: 'investing',
    title: 'Trung bình giá định kỳ (DCA — Dollar-Cost Averaging)',
    readMinutes: 2,
    summary: 'Đầu tư một khoản cố định theo lịch đều đặn để giảm rủi ro đoán đỉnh/đáy.',
    formula: 'Đầu tư cố định X đồng vào ngày cố định mỗi tháng (bất kể tin tức)',
    coreIdea:
      'Ngay cả chuyên gia cũng rất khó đoán đúng đáy thị trường liên tục. Với DCA vào tài sản chất lượng (như quỹ ETF chỉ số thị trường rộng), khi giá cao bạn mua ít đơn vị hơn, khi giá giảm bạn mua được nhiều đơn vị hơn — hạ giá vốn bình quân một cách kỷ luật.',
    example:
      'Trích đều 3 triệu vào ngày mùng 5 hàng tháng mua chứng chỉ quỹ ETF VN30/VN100 hoặc quỹ mở cổ phiếu uy tín trong ít nhất 5–10 năm.',
    checklist: [
      'Chỉ áp dụng DCA cho tài sản có xu hướng tăng trưởng dài hạn (ETF chỉ số, doanh nghiệp đầu ngành).',
      'Duy trì đều đặn cả khi thị trường đi xuống — đó mới là lúc DCA phát huy hiệu quả nhất.',
    ],
    pitfall: 'Áp dụng DCA để "gồng lỗ" vào các cổ phiếu rác, doanh nghiệp làm ăn thua lỗ kéo dài.',
  },
  {
    id: 'net-worth-assets',
    pillar: 'metrics',
    title: 'Tài sản ròng (Net Worth) & Tài sản vs. Tiêu sản',
    readMinutes: 2,
    summary: 'Thước đo trung thực nhất của sức khỏe tài chính — không phải mức lương hàng tháng.',
    formula: 'Tài sản ròng (Net Worth) = Tổng Tài sản − Tổng Nợ phải trả',
    coreIdea:
      'Thu nhập cao chỉ là dòng chảy; tài sản ròng mới là lượng nước bạn giữ lại được. Hiểu đơn giản: Tài sản giúp tạo ra dòng tiền hoặc tăng giá trị theo thời gian; Tiêu sản khiến bạn tốn thêm chi phí duy trì và mất giá dần.',
    example:
      'Người có 500 triệu tiền gửi/ETF và nợ 0 đồng có Net Worth = +500 triệu, vững vàng hơn người lương 40 triệu nhưng vay mua xe tiêu sản 700 triệu và nợ thẻ tín dụng.',
    checklist: [
      'Cập nhật bảng Tài sản ròng định kỳ mỗi quý (3 tháng/lần).',
      'Tập trung chuyển hóa thu nhập chủ động thành tài sản sinh dòng tiền thụ động.',
    ],
    pitfall: 'Đánh giá sự giàu có qua vẻ bề ngoài (xe sang, đồ hiệu) thay vì tài sản ròng thực tế.',
  },
  {
    id: 'fire-rule-4-percent',
    pillar: 'metrics',
    title: 'Tự do tài chính & Quy tắc 4% (FIRE)',
    readMinutes: 3,
    summary: 'Cách tính "Con số Tự do Tài chính" giúp bạn biết đích đến cụ thể của hành trình tích lũy.',
    formula: 'Con số Tự do Tài chính = 25 × Chi phí sống hàng năm',
    coreIdea:
      'Nghiên cứu Trinity Study cho thấy nếu bạn sở hữu danh mục đầu tư cân bằng cổ phiếu/trái phiếu và chỉ rút 4%/năm (điều chỉnh theo lạm phát), danh mục có xác suất rất cao duy trì được trên 30 năm. Con số 25× xuất phát từ 1 ÷ 0,04 = 25.',
    example:
      'Nếu mức sống thoải mái của bạn là 15 triệu/tháng (180 triệu/năm) → Con số FIRE tham khảo là 25 × 180 triệu = 4,5 tỷ đồng tài sản đầu tư sinh lời.',
    checklist: [
      'Giảm chi phí không cần thiết giúp giảm đồng thời mục tiêu 25× và tăng tốc độ tích lũy.',
      'Tại thị trường biến động cao, có thể cân nhắc tỷ lệ rút an toàn hơn là 3,5% (tương đương ~28,5× chi phí năm).',
    ],
    pitfall: 'Tính gộp căn nhà đang ở (không tạo dòng tiền) vào con số danh mục rút 4%.',
  },
  {
    id: 'inflation-real-return',
    pillar: 'metrics',
    title: 'Lạm phát & Lãi suất thực (Sức mua của tiền)',
    readMinutes: 2,
    summary: 'Tiền đứng yên đồng nghĩa với mất giá — luôn đánh giá lợi nhuận sau khi trừ lạm phát.',
    formula: 'Lãi suất thực ≈ Lãi suất danh nghĩa − Tỷ lệ lạm phát',
    coreIdea:
      'Nếu lạm phát ở mức 4%/năm, một bát phở 50.000đ hôm nay sẽ thành ~74.000đ sau 10 năm và ~110.000đ sau 20 năm. Giữ toàn bộ tiền dài hạn trong tài khoản không kỳ hạn (0,1%/năm) khiến sức mua âm thầm bốc hơi.',
    example:
      'Gửi tiết kiệm lãi 5,5%/năm khi lạm phát 3,5%/năm → Lãi suất thực chỉ khoảng +2%/năm (giúp bảo toàn vốn, chưa đủ tạo đột phá tài sản).',
    checklist: [
      'Chỉ giữ tiền mặt đủ cho chi tiêu ngắn hạn và quỹ dự phòng khẩn cấp.',
      'Đưa phần vốn dài hạn (>5 năm) vào các tài sản có lợi suất kỳ vọng vượt lạm phát.',
    ],
    pitfall: 'Nhìn vào con số tiền mặt không giảm mà nghĩ rằng mình "không mất gì".',
  },
  {
    id: 'behavioral-biases',
    pillar: 'psychology',
    title: 'Thiên kiến tâm lý: FOMO, Sợ lỗ & Chi phí chìm',
    readMinutes: 3,
    summary: 'Kẻ thù lớn nhất của nhà đầu tư thường không phải thị trường, mà là cảm xúc của chính mình.',
    formula: 'Kỷ luật hệ thống > Cảm xúc nhất thời',
    coreIdea:
      'Ba cái bẫy kinh điển: (1) FOMO — mua đuổi khi mọi người khoe lãi; (2) Loss Aversion — nỗi đau mất tiền mạnh gấp đôi niềm vui kiếm tiền nên dễ bán tháo ở đáy; (3) Sunk Cost — cố giữ khoản đầu tư sai lầm chỉ vì "đã lỡ tốn quá nhiều tiền/thời gian".',
    example:
      'Viết sẵn 1 trang "Nguyên tắc đầu tư cá nhân" (tỷ trọng phân bổ, điều kiện mua/bán) khi tâm trí tỉnh táo, và chỉ hành động đúng theo nguyên tắc đó khi thị trường biến động mạnh.',
    checklist: [
      'Không kiểm tra bảng giá cổ phiếu/coin liên tục mỗi giờ nếu bạn đầu tư dài hạn.',
      'Tự hỏi: "Nếu hôm nay đang cầm tiền mặt, mình có mua lại tài sản này không?" để vượt qua bẫy chi phí chìm.',
    ],
    pitfall: 'Ra quyết định mua/bán ngay sau khi đọc tin giật gân trên mạng xã hội.',
  },
  {
    id: 'opportunity-cost',
    pillar: 'psychology',
    title: 'Chi phí cơ hội & Tư duy Giá trị theo Thời gian',
    readMinutes: 2,
    summary: 'Mỗi đồng bạn tiêu hôm nay không chỉ tốn mệnh giá hiện tại, mà còn đánh đổi sức sinh lời tương lai.',
    formula: 'Chi phí thực = Giá mua + Lợi ích bị bỏ lỡ từ phương án tốt nhất kế tiếp',
    coreIdea:
      'Quản lý tài chính giỏi không phải là sống keo kiệt, mà là chi tiêu có chủ đích: mạnh tay cho thứ thật sự nâng cao sức khỏe, tri thức, hạnh phúc — và cắt bỏ mạnh mẽ thứ không mang lại giá trị.',
    example:
      'Một khoản mua sắm bốc đồng 5 triệu hôm nay nếu được đầu tư ở mức 10%/năm trong 15 năm có thể trở thành ~20,8 triệu. Nghĩ đến con số này giúp bạn chọn lọc thứ đáng mua hơn hẳn.',
    checklist: [
      'Đầu tư mạnh nhất vào năng lực kiếm tiền của bản thân (kỹ năng, ngoại ngữ, sức khỏe).',
      'Quy đổi các món đồ đắt tiền sang "số giờ làm việc" cần thiết để mua chúng.',
    ],
    pitfall: 'Tiết kiệm từng vài nghìn đồng nhưng bỏ qua việc nâng cấp kỹ năng để tăng thu nhập chính.',
  },
];

export function calculateRuleOf72(annualRate) {
  const rate = Number(annualRate);
  if (!Number.isFinite(rate) || rate <= 0) return null;
  return Number((72 / rate).toFixed(1));
}

export function calculateCompoundInterest({
  principal = 0,
  monthlyContribution = 0,
  annualRate = 10,
  years = 10,
}) {
  const safePrincipal = Math.max(0, Number(principal) || 0);
  const safeMonthly = Math.max(0, Number(monthlyContribution) || 0);
  const safeRate = Math.max(0, Number(annualRate) || 0) / 100;
  const safeYears = Math.max(1, Math.min(60, Math.round(Number(years) || 1)));

  const monthlyRate = safeRate / 12;
  let balance = safePrincipal;
  let totalContributed = safePrincipal;
  const yearlyBreakdown = [];

  for (let year = 1; year <= safeYears; year++) {
    for (let month = 1; month <= 12; month++) {
      balance = balance * (1 + monthlyRate) + safeMonthly;
      totalContributed += safeMonthly;
    }
    yearlyBreakdown.push({
      year,
      balance: Math.round(balance),
      contributed: Math.round(totalContributed),
      interest: Math.round(Math.max(0, balance - totalContributed)),
    });
  }

  const finalAmount = Math.round(balance);
  const roundedContributed = Math.round(totalContributed);
  const totalInterest = Math.max(0, finalAmount - roundedContributed);

  return {
    finalAmount,
    totalContributed: roundedContributed,
    totalInterest,
    yearlyBreakdown,
  };
}

export function calculateFireNumber(monthlyExpense = 0, safeWithdrawalRate = 4) {
  const safeMonthly = Math.max(0, Number(monthlyExpense) || 0);
  const safeSWR = Math.max(1, Math.min(10, Number(safeWithdrawalRate) || 4));
  const annualExpense = Math.round(safeMonthly * 12);
  const multiplier = 100 / safeSWR;
  const fireTarget = Math.round(annualExpense * multiplier);
  const emergencyFund6m = Math.round(safeMonthly * 6);

  return {
    annualExpense,
    multiplier: Number(multiplier.toFixed(1)),
    fireTarget,
    emergencyFund6m,
  };
}
