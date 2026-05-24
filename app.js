// App State Database & Controller
document.addEventListener('DOMContentLoaded', () => {
    // Initial State Check or Loading from LocalStorage
    initDatabase();
    
    // Core event listeners
    initTheme();
    initTabs();
    initDashboard();
    initFreelanceJobs();
    initAffiliate();
    initResources();
    initGoalTracker();
    
    // Initial Render
    renderAll();
});

// ================= DATABASE INITIALIZATION & MOCK DATA =================
let state = {
    theme: 'light',
    monthlyGoal: 15000000,
    earnings: [
        { id: 1, date: '2026-05-18', title: 'Thiết kế Landing Page Bất Động Sản', source: 'Freelance', amount: 3500000 },
        { id: 2, date: '2026-05-19', title: 'Hoa hồng Shopee Affiliate - Đợt 1', source: 'Affiliate', amount: 450000 },
        { id: 3, date: '2026-05-20', title: 'Nhập liệu danh sách khách hàng CRM', source: 'Freelance', amount: 800000 },
        { id: 4, date: '2026-05-22', title: 'Viết 3 bài Blog chuẩn SEO du lịch', source: 'Freelance', amount: 1200000 },
        { id: 5, date: '2026-05-23', title: 'Hoa hồng Tiktok Shop - Tai nghe Bluetooth', source: 'Affiliate', amount: 320000 }
    ],
    affiliateLinks: [
        { id: 1, name: 'Tai nghe chụp tai Baseus H1 Pro', originalUrl: 'https://shopee.vn/product/123/456', shortUrl: 'earnhub.cc/aff/baseush1', platform: 'Tiktok', commission: 12, clicks: 128, sales: 8, earned: 240000 },
        { id: 2, name: 'Giá đỡ Laptop Nhôm Orico', originalUrl: 'https://shopee.vn/product/789/101', shortUrl: 'earnhub.cc/aff/orico-stand', platform: 'Facebook', commission: 8, clicks: 45, sales: 2, earned: 48000 },
        { id: 3, name: 'Bàn phím cơ không dây KTT Strawberry', originalUrl: 'https://shopee.vn/product/111/222', shortUrl: 'earnhub.cc/aff/ktt-kb', platform: 'Blog', commission: 10, clicks: 210, sales: 15, earned: 1350000 }
    ],
    appliedJobs: 4,
    acceptedJobs: 2,
    completedDailyTasks: []
};

// 50+ MMO & Freelance Platforms Resources
const RESOURCES_DB = [
    // --- CHỦ ĐỘNG (Freelance / Active Earning) ---
    {
        id: 1, name: 'Upwork', category: 'active', sub: 'Freelance Quốc Tế', capital: 'no-capital',
        pot: '5M - 100M+ / tháng', diff: 'Khó', url: 'https://www.upwork.com',
        desc: 'Nền tảng việc làm tự do lớn nhất thế giới. Cần tiếng Anh tốt, kỹ năng chuyên môn vững (Dev, Design, Marketing, Dịch thuật).',
        steps: ['Tối ưu profile 100% chuyên nghiệp', 'Mua Connect để nộp thầu việc làm', 'Viết proposal nhắm trực tiếp vào vấn đề của khách', 'Hoàn thành và nhận thanh toán bảo mật qua Upwork Escrow.']
    },
    {
        id: 2, name: 'Fiverr', category: 'active', sub: 'Freelance Quốc Tế', capital: 'no-capital',
        pot: '3M - 50M+ / tháng', diff: 'Trung bình', url: 'https://www.fiverr.com',
        desc: 'Chợ dịch vụ trực tuyến. Thay vì nộp đơn tìm việc, bạn đăng các gói dịch vụ (Gigs) từ $5 để khách hàng tự vào mua.',
        steps: ['Tạo Gig với hình ảnh & video bắt mắt', 'Tối ưu từ khóa chuẩn SEO Fiverr', 'Đặt giá khởi điểm rẻ để lấy những đánh giá 5 sao đầu tiên', 'Nâng cấp dịch vụ mở rộng để tăng giá trị đơn hàng.']
    },
    {
        id: 3, name: 'Freelancer.com', category: 'active', sub: 'Freelance Quốc Tế', capital: 'no-capital',
        pot: '3M - 40M / tháng', diff: 'Trung bình', url: 'https://www.freelancer.com',
        desc: 'Cung cấp hàng ngàn dự án đấu thầu và các cuộc thi (Contest) thiết kế/ý tưởng nơi bạn có thể nộp bài và nhận giải.',
        steps: ['Đăng ký và xác minh hồ sơ', 'Tham gia các Contest để tích lũy portfolio nếu chưa có kinh nghiệm đấu thầu', 'Gửi thầu sớm và đưa ra đề xuất giá hợp lý', 'Thực hiện dự án qua Milestone Payment.']
    },
    {
        id: 4, name: 'vLance', category: 'active', sub: 'Freelance Việt Nam', capital: 'no-capital',
        pot: '2M - 20M / tháng', diff: 'Dễ', url: 'https://www.vlance.vn',
        desc: 'Mạng lưới kết nối freelancer lớn nhất Việt Nam. Phù hợp cho người mới bắt đầu muốn tích lũy kinh nghiệm và làm việc nội địa.',
        steps: ['Tạo tài khoản và điền đầy đủ kỹ năng', 'Lọc việc làm phù hợp ngân sách và liên hệ khách hàng', 'Chào giá cạnh tranh và cam kết thời gian hoàn thành', 'Nhận tiền qua hệ thống giao dịch bảo đảm của vLance.']
    },
    {
        id: 5, name: 'TopCV Jobs', category: 'active', sub: 'Việc Làm Remote', capital: 'no-capital',
        pot: '5M - 30M / tháng', diff: 'Trung bình', url: 'https://www.topcv.vn',
        desc: 'Cung cấp hàng trăm công việc remote, bán thời gian, CTV dịch thuật, viết content tại các doanh nghiệp Việt Nam.',
        steps: ['Sử dụng công cụ tạo CV chuẩn chuyên nghiệp trên TopCV', 'Tìm kiếm với bộ lọc "Làm việc từ xa (Remote)"', 'Ứng tuyển trực tuyến và tham gia phỏng vấn online.']
    },
    {
        id: 6, name: 'Toptal', category: 'active', sub: 'Freelance Đẳng Cấp Cao', capital: 'no-capital',
        pot: '50M - 200M+ / tháng', diff: 'Cực Khó', url: 'https://www.toptal.com',
        desc: 'Chỉ nhận Top 3% freelancer xuất sắc nhất thế giới. Thử thách tuyển chọn vô cùng gắt gao nhưng thù lao cực kỳ khổng lồ.',
        steps: ['Nộp đơn đăng ký năng lực chuyên môn sâu', 'Vượt qua vòng phỏng vấn tiếng Anh và tư duy giải thuật', 'Hoàn thành bài test kỹ năng thực tế trong 1-2 tuần', 'Được khớp nối trực tiếp với các tập đoàn Fortune 500.']
    },
    {
        id: 7, name: 'Guru', category: 'active', sub: 'Freelance Doanh Nghiệp', capital: 'no-capital',
        pot: '5M - 50M / tháng', diff: 'Trung bình', url: 'https://www.guru.com',
        desc: 'Nền tảng lâu đời kết nối các doanh nghiệp vừa và nhỏ với các chuyên gia lập trình, viết lách, thiết kế.',
        steps: ['Tạo profile và xác minh năng lực', 'Thiết lập các nhóm dịch vụ đặc thù', 'Gửi báo giá thông minh dựa trên Milestone.']
    },
    {
        id: 8, name: 'PeoplePerHour', category: 'active', sub: 'Freelance Châu Âu', capital: 'no-capital',
        pot: '5M - 60M / tháng', diff: 'Trung bình', url: 'https://www.peopleperhour.com',
        desc: 'Nền tảng mạnh ở thị trường Anh và Châu Âu, định giá công việc theo giờ làm rất minh bạch.',
        steps: ['Đăng ký làm Freelancer đã được phê duyệt', 'Đặt mức giá theo giờ (Hourly rate) hợp lý', 'Ứng tuyển các dự án ngắn hạn lấy tiền ngay.']
    },
    {
        id: 9, name: '99designs', category: 'active', sub: 'Freelance Designer', capital: 'no-capital',
        pot: '10M - 80M / tháng', diff: 'Khó', url: 'https://99designs.com',
        desc: 'Thiên đường của các nhà thiết kế đồ họa. Hoạt động chủ yếu qua hình thức thi đấu thiết kế logo, áo thun, bao bì sản phẩm.',
        steps: ['Đăng tải các tác phẩm thiết kế mẫu xuất sắc nhất', 'Tham gia các cuộc thi thiết kế mở của khách hàng', 'Thắng cuộc và nhận bản quyền chuyển giao file thiết kế để nhận thưởng.']
    },
    {
        id: 10, name: 'Remotive', category: 'active', sub: 'Việc Làm Remote Công Nghệ', capital: 'no-capital',
        pot: '20M - 150M / tháng', diff: 'Khó', url: 'https://remotive.com',
        desc: 'Bảng tin tuyển dụng việc làm toàn thời gian từ xa cho lập trình viên, hỗ trợ khách hàng, marketing toàn cầu.',
        steps: ['Đăng ký nhận bản tin việc làm hàng ngày', 'Tìm kiếm vị trí "Worldwide" hoặc cho phép ứng viên từ Việt Nam', 'Nộp đơn trực tiếp cho bộ phận nhân sự của công ty nước ngoài.']
    },

    // --- THỤ ĐỘNG & TIẾP THỊ LIÊN KẾT (Affiliate & Passive) ---
    {
        id: 11, name: 'Shopee Affiliate Program', category: 'passive', sub: 'Affiliate Việt Nam', capital: 'no-capital',
        pot: '2M - 100M+ / tháng', diff: 'Dễ', url: 'https://affiliate.shopee.vn',
        desc: 'Chương trình tiếp thị liên kết phổ biến nhất Việt Nam. Hoa hồng cực tốt khi bạn chia sẻ link mua sắm đồ gia dụng, thời trang, mỹ phẩm.',
        steps: ['Đăng ký tài khoản Shopee Affiliate', 'Chọn các sản phẩm đang "Hot trend" hoặc có mức hoa hồng cao', 'Tạo link rút gọn tiếp thị liên kết', 'Chia sẻ lên mạng xã hội (Facebook, TikTok, Group săn sale) để nhận hoa hồng từ mỗi đơn hàng thành công.']
    },
    {
        id: 12, name: 'Lazada Affiliate', category: 'passive', sub: 'Affiliate Việt Nam', capital: 'no-capital',
        pot: '1M - 50M / tháng', diff: 'Dễ', url: 'https://affiliate.lazada.vn',
        desc: 'Chương trình tiếp thị liên kết chính thức của Lazada. Cung cấp tỉ lệ chia sẻ hoa hồng hấp dẫn cho các thương hiệu Mall chính hãng.',
        steps: ['Đăng ký tài khoản tiếp thị qua cổng Lazada Affiliate', 'Lấy link banner hoặc sản phẩm khuyến mãi lớn', 'Tạo nội dung đánh giá sản phẩm thật tâm để kích thích người mua click link.']
    },
    {
        id: 13, name: 'TikTok Shop Affiliate', category: 'passive', sub: 'Affiliate Video', capital: 'no-capital',
        pot: '5M - 200M+ / tháng', diff: 'Trung bình', url: 'https://seller-vn.tiktok.com',
        desc: 'Cách kiếm tiền bùng nổ nhất hiện nay. Gắn link sản phẩm trực tiếp vào video ngắn hoặc livestream TikTok để nhận hoa hồng.',
        steps: ['Mở tài khoản TikTok có trên 1000 người theo dõi (hoặc đăng ký tài khoản Tiktok Shop Seller)', 'Vào mục "Sàn sản phẩm" tìm mẫu thử miễn phí hoặc sản phẩm hoa hồng cao', 'Làm video review chân thực và gắn link giỏ hàng màu vàng.']
    },
    {
        id: 14, name: 'Amazon Associates', category: 'passive', sub: 'Affiliate Quốc Tế', capital: 'no-capital',
        pot: '5M - 150M+ / tháng', diff: 'Khó', url: 'https://affiliate-program.amazon.com',
        desc: 'Chương trình tiếp thị liên kết lớn nhất thế giới, bán hàng cho người dùng Mỹ và Châu Âu bằng USD.',
        steps: ['Tạo Website blog bằng tiếng Anh chuyên review ngách (Niche Site)', 'Đăng ký Amazon Associates', 'Gắn link sản phẩm Amazon vào các bài viết so sánh, đánh giá chuyên sâu.']
    },
    {
        id: 15, name: 'AccessTrade', category: 'passive', sub: 'Mạng Affiliate Tổng Hợp', capital: 'no-capital',
        pot: '2M - 50M / tháng', diff: 'Dễ', url: 'https://accesstrade.vn',
        desc: 'Mạng lưới tiếp thị liên kết lớn nhất Việt Nam, tổng hợp chiến dịch từ tài chính, giáo dục, thương mại điện tử, du lịch.',
        steps: ['Tạo tài khoản AccessTrade Publisher', 'Chọn các chiến dịch tài chính (mở thẻ ngân hàng) hoặc thương mại để bắt đầu', 'Tạo link và chạy chiến dịch qua phễu quảng cáo hoặc chia sẻ cá nhân.']
    },
    {
        id: 16, name: 'Dinos Affiliate', category: 'passive', sub: 'Affiliate CPO', capital: 'no-capital',
        pot: '5M - 100M / tháng', diff: 'Trung bình', url: 'https://dinos.vn',
        desc: 'Mạng lưới tiếp thị liên kết chuyên về các sản phẩm CPO (Cost Per Order - nhận hoa hồng ngay khi khách hàng xác nhận mua qua điện thoại).',
        steps: ['Đăng ký tài khoản Publisher tại Dinos', 'Học cách chạy quảng cáo Facebook/Google hoặc xây dựng phễu pre-landing page thu hút', 'Chia sẻ link và tối ưu tỷ lệ chốt đơn của telesale.']
    },
    {
        id: 17, name: 'AdFlex CPO', category: 'passive', sub: 'Affiliate CPO', capital: 'no-capital',
        pot: '5M - 80M / tháng', diff: 'Trung bình', url: 'https://adflex.vn',
        desc: 'Nền tảng phân phối tiếp thị liên kết dạng CPO đời đầu vô cùng uy tín với các ngách sản phẩm sinh lý, làm đẹp, sức khỏe.',
        steps: ['Liên hệ AM (Affiliate Manager) để duyệt tài khoản', 'Chọn sản phẩm tốt đang chạy ổn định', 'Tạo trang đệm kích thích mua hàng và chạy quảng cáo chuyển đổi.']
    },
    {
        id: 18, name: 'Youtube Partner Program (AdSense)', category: 'passive', sub: 'Sáng Tạo Nội Dung', capital: 'no-capital',
        pot: '5M - 300M+ / tháng', diff: 'Khó', url: 'https://www.youtube.com',
        desc: 'Kiếm tiền từ doanh thu quảng cáo hiển thị trên các video của bạn khi đạt đủ điều kiện của YouTube.',
        steps: ['Đạt 1,000 sub và 4,000 giờ xem hợp lệ (hoặc 10M view Shorts)', 'Đăng ký bật kiếm tiền và liên kết tài khoản Google AdSense', 'Duy trì đăng video chất lượng cao đều đặn để nhận tiền thụ động hàng tháng từ lượt xem.']
    },
    {
        id: 19, name: 'TikTok Creator Academy', category: 'passive', sub: 'Sáng Tạo Nội Dung', capital: 'no-capital',
        pot: '2M - 50M / tháng', diff: 'Trung bình', url: 'https://www.tiktok.com',
        desc: 'Nhận quỹ nhà sáng tạo nội dung hoặc nhận tiền donate qua livestream, nhận booking từ các brand lớn.',
        steps: ['Xây dựng kênh TikTok tập trung vào một ngách giá trị (học tập, mẹo vặt, review)', 'Sản xuất video có kịch bản giữ chân người xem tốt', 'Tham gia Creator Marketplace để nhận các hợp đồng tài trợ từ nhãn hàng.']
    },
    {
        id: 20, name: 'Gumroad', category: 'passive', sub: 'Bán Sản Phẩm Số', capital: 'no-capital',
        pot: '5M - 100M+ / tháng', diff: 'Trung bình', url: 'https://gumroad.com',
        desc: 'Nền tảng bán tài liệu, template Notion, ebook, khóa học, ảnh số trực tiếp cho khách hàng toàn cầu.',
        steps: ['Tạo sản phẩm số chất lượng (ví dụ: Template Notion quản lý tài chính)', 'Đăng tải lên Gumroad và định giá bán bằng USD', 'Quảng bá sản phẩm trên Pinterest, Twitter hoặc Group cộng đồng liên quan.']
    },

    // --- KHÔNG CẦN VỐN & NHIỆM VỤ ĐƠN GIẢN (No-Capital / Micro Tasks) ---
    {
        id: 21, name: 'ySense', category: 'no-capital', sub: 'Làm Khảo Sát & Nhiệm Vụ', capital: 'no-capital',
        pot: '500k - 3M / tháng', diff: 'Dễ', url: 'https://www.ysense.com',
        desc: 'Trang web trả tiền cho bạn làm khảo sát ý kiến thị trường, cài đặt ứng dụng kiểm thử hoặc xem video.',
        steps: ['Đăng ký tài khoản miễn phí', 'Trả lời đầy đủ thông tin hồ sơ khảo sát để nhận được nhiều đề xuất phù hợp', 'Thực hiện khảo sát hàng ngày và rút tiền qua Paypal.']
    },
    {
        id: 22, name: 'Toluna Influencers', category: 'no-capital', sub: 'Khảo Sát Kiếm Thưởng', capital: 'no-capital',
        pot: '300k - 2M / tháng', diff: 'Dễ', url: 'https://toluna.com',
        desc: 'Cộng đồng khảo sát người tiêu dùng uy tín hỗ trợ ngôn ngữ tiếng Việt hoàn chỉnh, đổi điểm thưởng lấy thẻ cào hoặc tiền mặt.',
        steps: ['Tải app Toluna và đăng ký tài khoản', 'Tham gia khảo sát nhanh hằng ngày', 'Đổi điểm tích lũy lấy Voucher mua sắm hoặc tiền mặt Paypal.']
    },
    {
        id: 23, name: 'Swagbucks', category: 'no-capital', sub: 'Nhiệm Vụ Nhận Quà', capital: 'no-capital',
        pot: '500k - 4M / tháng', diff: 'Dễ', url: 'https://www.swagbucks.com',
        desc: 'Một trong những nền tảng GPT (Get Paid To) lớn nhất hành tinh. Bạn kiếm điểm SB qua việc mua sắm, lướt web, chơi game.',
        steps: ['Cài đặt tiện ích mở rộng Swagbucks', 'Chơi game đạt cấp độ yêu cầu hoặc thực hiện các nhiệm vụ tìm kiếm hàng ngày', 'Rút tiền qua thẻ quà tặng Amazon hoặc Paypal.']
    },
    {
        id: 24, name: 'UserTesting', category: 'no-capital', sub: 'Thử Nghiệm Trải Nghiệm Web', capital: 'no-capital',
        pot: '2M - 10M / tháng', diff: 'Trung bình', url: 'https://www.usertesting.com',
        desc: 'Nhận $10 cho mỗi 20 phút trải nghiệm trang web hoặc ứng dụng di động mới và ghi âm lại lời nhận xét của bạn bằng tiếng Anh.',
        steps: ['Chuẩn bị máy tính có micro chất lượng tốt', 'Đăng ký tài khoản và vượt qua bài kiểm tra thử giọng nói nói tiếng Anh lưu loát', 'Nhận dự án test web thực tế, nói rõ suy nghĩ của bạn khi duyệt web và nhận thanh toán bảo đảm.']
    },
    {
        id: 25, name: 'Remotasks', category: 'no-capital', sub: 'Dán Nhãn Dữ Liệu AI', capital: 'no-capital',
        pot: '1M - 8M / tháng', diff: 'Dễ', url: 'https://www.remotasks.com',
        desc: 'Dạy AI thông minh hơn bằng cách dán nhãn hình ảnh, khoanh vùng vật thể, dịch thuật câu từ đơn giản.',
        steps: ['Đăng ký và hoàn thành các khóa đào tạo miễn phí ngắn trên trang web', 'Lựa chọn các task dán nhãn xe hơi, người đi bộ để huấn luyện xe tự lái', 'Nhận thanh toán hàng tuần qua ví Paypal hoặc Airtm.']
    },
    {
        id: 26, name: 'Shutterstock Contributor', category: 'passive', sub: 'Bán Ảnh Sáng Tạo', capital: 'no-capital',
        pot: '1M - 20M / tháng', diff: 'Trung bình', url: 'https://submit.shutterstock.com',
        desc: 'Nếu bạn yêu thích nhiếp ảnh hoặc thiết kế vector, hãy tải ảnh lên Shutterstock. Mỗi lượt tải về của khách hàng sẽ đem lại cho bạn hoa hồng bản quyền.',
        steps: ['Chụp ảnh chất lượng cao hoặc vẽ thiết kế vector gốc', 'Upload lên trang dành cho Contributor kèm thẻ tag mô tả chuẩn xác', 'Tích lũy kho ảnh lớn để có dòng tiền thụ động ổn định hàng tháng.']
    },
    {
        id: 27, name: 'Canva Creators', category: 'passive', sub: 'Thiết Kế Mẫu Canva', capital: 'no-capital',
        pot: '2M - 40M / tháng', diff: 'Trung bình', url: 'https://www.canva.com/creators',
        desc: 'Thiết kế các mẫu slide, thiệp mời, bài đăng Facebook trên Canva và nhận hoa hồng khi người dùng Canva Pro sử dụng mẫu của bạn.',
        steps: ['Đăng ký chương trình Canva Creator', 'Thiết kế các mẫu template sáng tạo, hữu ích', 'Xuất bản công khai và tối ưu hóa từ khóa mô tả.']
    },
    {
        id: 28, name: 'Etsy', category: 'passive', sub: 'Kinh Doanh Handmade & Số', capital: 'no-capital',
        pot: '10M - 150M / tháng', diff: 'Khó', url: 'https://www.etsy.com',
        desc: 'Chợ thương mại điện tử chuyên về đồ handmade, vintage và đặc biệt là các tệp kỹ thuật số (thiệp cưới in sẵn, tranh treo tường kỹ thuật số).',
        steps: ['Mở gian hàng Etsy', 'Tạo mock-up sản phẩm số lôi cuốn', 'Giao sản phẩm tự động qua link download khi khách hoàn tất thanh toán.']
    },
    {
        id: 29, name: 'Teepublic & Redbubble (POD)', category: 'passive', sub: 'Print On Demand (POD)', capital: 'no-capital',
        pot: '2M - 30M / tháng', diff: 'Dễ', url: 'https://www.redbubble.com',
        desc: 'Hình thức in theo yêu cầu. Bạn chỉ cần tải thiết kế đồ họa độc đáo của bạn lên, Redbubble sẽ lo khâu in lên áo, cốc, ốp lưng và vận chuyển cho khách.',
        steps: ['Sử dụng Canva hoặc Photoshop để thiết kế các slogan, hình vẽ độc lạ', 'Upload file PNG trong suốt lên Redbubble', 'Hệ thống tự động hiển thị trên 50+ loại sản phẩm để khách chọn mua.']
    },
    {
        id: 30, name: 'Medium Partner Program', category: 'passive', sub: 'Viết Lách Kiếm Tiền', capital: 'no-capital',
        pot: '1M - 30M / tháng', diff: 'Khó', url: 'https://medium.com',
        desc: 'Đăng tải các bài viết chia sẻ kiến thức bổ ích bằng tiếng Anh. Nhận tiền tương ứng với thời gian các thành viên trả phí của Medium đọc bài viết của bạn.',
        steps: ['Đăng ký chương trình Medium Partner Program', 'Viết các bài viết chuyên sâu về công nghệ, tâm lý, kỹ năng sống', 'Quảng bá bài viết để thu hút người đọc đăng ký thành viên.']
    },
    {
        id: 31, name: 'Substack', category: 'passive', sub: 'Bản Tin Trả Phí', capital: 'no-capital',
        pot: '5M - 100M / tháng', diff: 'Khó', url: 'https://substack.com',
        desc: 'Nền tảng cho phép bạn xuất bản bản tin email. Bạn có thể cài đặt chế độ đăng ký trả phí định kỳ để đọc các bài viết độc quyền.',
        steps: ['Tạo bản tin về một chủ đề ngách cực kỳ chuyên sâu (ví dụ: Bản tin phân tích tài chính)', 'Xây dựng lượng người đọc miễn phí ban đầu', 'Chuyển đổi sang gói trả phí định kỳ tháng/năm khi nội dung đủ giá trị.']
    },
    {
        id: 32, name: 'Unica / Edumall Instructor', category: 'passive', sub: 'Bán Khóa Học Online', capital: 'no-capital',
        pot: '5M - 80M / tháng', diff: 'Trung bình', url: 'https://unica.vn',
        desc: 'Đóng gói kiến thức chuyên môn của bạn (excel, thiết kế, nấu ăn, yoga) thành video khóa học ngắn và bán bản quyền trọn đời.',
        steps: ['Lên giáo trình khóa học rõ ràng từng bài giảng', 'Quay dựng video chất lượng âm thanh hình ảnh rõ nét', 'Hợp tác với Unica/Edumall để phân phối khóa học tới học viên.']
    },
    {
        id: 33, name: 'Freepik Contributor', category: 'passive', sub: 'Bán File Đồ Họa', capital: 'no-capital',
        pot: '3M - 50M / tháng', diff: 'Trung bình', url: 'https://contributor.freepik.com',
        desc: 'Nền tảng tải xuống tài nguyên đồ họa lớn nhất châu Âu. Thù lao dựa trên số lượt tải file vector, PSD, ảnh chụp của bạn.',
        steps: ['Đăng ký tài khoản Contributor', 'Nộp 10 tác phẩm tốt nhất để đội ngũ thiết kế của Freepik duyệt chất lượng', 'Đăng tải đều đặn để lọt top tìm kiếm thịnh hành.']
    },
    {
        id: 34, name: 'Google Opinion Rewards', category: 'no-capital', sub: 'Khảo Sát Google', capital: 'no-capital',
        pot: '100k - 500k / tháng', diff: 'Dễ', url: 'https://surveys.google.com/google-opinion-rewards/',
        desc: 'Ứng dụng chính thức của Google gửi các câu hỏi khảo sát cực ngắn dựa trên lịch sử tìm kiếm hoặc di chuyển của bạn.',
        steps: ['Tải app Google Opinion Rewards trên Android/iOS', 'Bật định vị GPS định kỳ khi di chuyển', 'Nhận tiền thưởng tích lũy mua ứng dụng CH Play hoặc nhận qua Paypal.']
    },
    {
        id: 35, name: 'TryMyUI', category: 'no-capital', sub: 'Kiểm Thử Trải Nghiệm', capital: 'no-capital',
        pot: '1M - 5M / tháng', diff: 'Trung bình', url: 'https://www.tryinteractive.com/',
        desc: 'Tương tự UserTesting, nhận tiền bằng cách ghi âm lại quá trình bạn sử dụng một phần mềm mẫu của nhà phát triển.',
        steps: ['Đăng ký tham gia Tester', 'Thực hiện test kiểm tra giọng nói rõ ràng', 'Nhận thanh toán đều đặn qua Paypal mỗi tối thứ Sáu.']
    },
    {
        id: 36, name: 'SproutGigs (Picoworkers)', category: 'no-capital', sub: 'Nhiệm Vụ Nhỏ (Micro Jobs)', capital: 'no-capital',
        pot: '500k - 3M / tháng', diff: 'Dễ', url: 'https://sproutgigs.com',
        desc: 'Chợ làm các công việc siêu nhỏ như: follow tài khoản mạng xã hội, click xem bài viết, đăng ký tài khoản diễn đàn.',
        steps: ['Chọn các công việc có tỷ lệ phê duyệt cao từ người thuê', 'Gửi bằng chứng hoàn thành (ảnh chụp màn hình, mã code)', 'Nhận tiền đô lẻ tích lũy rút về ví điện tử.']
    },
    {
        id: 37, name: 'Clickworker', category: 'no-capital', sub: 'Nhiệm Vụ Dữ Liệu AI', capital: 'no-capital',
        pot: '1M - 6M / tháng', diff: 'Dễ', url: 'https://www.clickworker.com',
        desc: 'Đối tác lớn của Microsoft UHRS, cung cấp các tác vụ kiểm thử tìm kiếm, sửa lỗi chính tả, so sánh dữ liệu thông minh.',
        steps: ['Tạo tài khoản và thi vượt qua kỳ đánh giá UHRS', 'Thực hiện các task kiểm duyệt kết quả tìm kiếm của Bing', 'Thanh toán trực tiếp về tài khoản ngân hàng liên kết Payoneer.']
    },
    {
        id: 38, name: 'Voice123', category: 'active', sub: 'Thu Âm & Đọc Lồng Tiếng', capital: 'no-capital',
        pot: '5M - 40M / tháng', diff: 'Khó', url: 'https://voice123.com',
        desc: 'Nếu sở hữu giọng nói truyền cảm, ấm áp hoặc hài hước, bạn có thể nhận hợp đồng lồng tiếng quảng cáo, đọc sách nói chuyên nghiệp.',
        steps: ['Trang bị micro lọc âm tốt', 'Thu âm 3 file demo giọng đọc mẫu hay nhất', 'Ứng tuyển các dự án tìm kiếm giọng nói lồng tiếng Việt/Anh toàn cầu.']
    },
    {
        id: 39, name: 'VibeTick (Thu âm review)', category: 'active', sub: 'Sáng Tạo Nội Dung Giọng Nói', capital: 'no-capital',
        pot: '2M - 15M / tháng', diff: 'Dễ', url: '#',
        desc: 'Nhận kịch bản và thu âm các câu chuyện, bài học hoặc nội dung quảng cáo ngắn để ghép vào video TikTok/Facebook Reels.',
        steps: ['Luyện tập giọng đọc tự nhiên, tránh nói ngọng nói lắp', 'Tham gia các group tuyển dụng Voice Talent trên Facebook', 'Nhận thù lao tính theo số lượng từ hoặc độ dài video.']
    },
    {
        id: 40, name: 'AdSense cho Blog cá nhân', category: 'passive', sub: 'Sở Hữu Website', capital: 'no-capital',
        pot: '2M - 50M / tháng', diff: 'Khó', url: 'https://www.google.com/adsense',
        desc: 'Viết các bài chia sẻ kiến thức lên website riêng của bạn. Đăng ký Google AdSense để hiển thị quảng cáo tự động kiếm tiền thụ động.',
        steps: ['Tạo blog bằng WordPress hoặc Blogger miễn phí', 'Viết tối thiểu 20-30 bài viết độc quyền dài trên 1000 từ hữu ích', 'Gửi đơn đăng ký xét duyệt và chèn mã quảng cáo vào giao diện web.']
    },
    {
        id: 41, name: 'Ezoic', category: 'passive', sub: 'Mạng Quảng Cáo Cao Cấp', capital: 'no-capital',
        pot: '5M - 100M / tháng', diff: 'Khó', url: 'https://www.ezoic.com',
        desc: 'Mạng lưới quảng cáo trung gian tối ưu doanh thu bằng AI, đem lại thu nhập RPM (doanh thu trên 1000 lượt xem) gấp 2-3 lần Google AdSense.',
        steps: ['Tích hợp website đã có lượng traffic tối thiểu 10,000 lượt xem/tháng', 'Cài đặt plugin định vị vị trí quảng cáo thông minh', 'Theo dõi tối ưu hóa lợi nhuận định kỳ.']
    },
    {
        id: 42, name: 'Amazon KDP (Kindle Direct Publishing)', category: 'passive', sub: 'Bán Sách Tự Xuất Bản', capital: 'no-capital',
        pot: '5M - 100M+ / tháng', diff: 'Khó', url: 'https://kdp.amazon.com',
        desc: 'Tự xuất bản sách ebook hoặc sách giấy (đặc biệt là sách ít chữ như sổ tay, tập tô màu cho trẻ em) lên hệ thống phân phối của Amazon.',
        steps: ['Thiết kế bìa sách đẹp mắt bằng Canva', 'Tạo nội dung ruột sách (ví dụ: Các bài toán đố vui, bảng biểu theo dõi thói quen)', 'Upload file PDF lên hệ thống KDP định giá USD để bán toàn cầu.']
    },
    {
        id: 43, name: 'Lập trình Plugin / Extension', category: 'passive', sub: 'Phát Triển Phần Mềm', capital: 'no-capital',
        pot: '10M - 200M+ / tháng', diff: 'Khó', url: '#',
        desc: 'Lập trình các tiện ích mở rộng cho Chrome hoặc plugin cho WordPress giải quyết một vấn đề bức thiết của người dùng và thu phí bản quyền.',
        steps: ['Tìm kiếm các ý tưởng cải tiến tiện ích lướt web', 'Lập trình sản phẩm MVP tối giản', 'Phát hành miễn phí các tính năng cơ bản và bán phiên bản Premium nâng cao.']
    },
    {
        id: 44, name: 'Fiverr Affiliate Program', category: 'passive', sub: 'Affiliate Dịch Vụ', capital: 'no-capital',
        pot: '2M - 30M / tháng', diff: 'Dễ', url: 'https://affiliates.fiverr.com',
        desc: 'Giới thiệu những người làm freelancer chất lượng trên Fiverr cho doanh nghiệp có nhu cầu thuê và nhận hoa hồng lên tới $150 cho mỗi khách hàng mới.',
        steps: ['Đăng ký tài khoản Fiverr Affiliate Publisher', 'Tìm các freelancer có điểm đánh giá cực cao trong mảng Dev/Design', 'Tạo link giới thiệu gửi cho các startup, chủ shop online đang cần thiết kế logo hoặc làm web.']
    },
    {
        id: 45, name: 'Hostinger Affiliate', category: 'passive', sub: 'Affiliate Lưu Trữ Web', capital: 'no-capital',
        pot: '5M - 50M / tháng', diff: 'Trung bình', url: 'https://www.hostinger.vn/tiep-thi-lien-ket',
        desc: 'Nhận mức chia sẻ hoa hồng cực khủng lên tới 60% cho mỗi giao dịch mua Hosting lưu trữ web thông qua link giới thiệu của bạn.',
        steps: ['Viết bài hướng dẫn làm website hoặc tạo landing page', 'Gắn link khuyến mãi mua Hosting Hostinger giá rẻ kèm mã giảm giá riêng', 'Hỗ trợ kỹ thuật cài đặt web miễn phí cho những ai mua qua link để kích thích mua hàng.']
    },
    {
        id: 46, name: 'Civi System', category: 'passive', sub: 'Affiliate CPA Việt Nam', capital: 'no-capital',
        pot: '1M - 15M / tháng', diff: 'Dễ', url: 'https://civi.vn',
        desc: 'Mạng lưới tiếp thị liên kết đời đầu của Việt Nam chuyên sâu các mặt hàng sức khỏe, giáo dục, tài chính nội địa.',
        steps: ['Đăng ký tài khoản publisher', 'Chọn sản phẩm tốt phù hợp tệp khách hàng cá nhân', 'Đăng tải các nội dung tư vấn sức khỏe hữu ích kèm link khuyên dùng sản phẩm.']
    },
    {
        id: 47, name: 'Klook Affiliate', category: 'passive', sub: 'Affiliate Du Lịch', capital: 'no-capital',
        pot: '2M - 20M / tháng', diff: 'Dễ', url: 'https://www.klook.com/vi/affiliate/',
        desc: 'Nhận hoa hồng khi giới thiệu khách du lịch đặt vé tham quan, tour du lịch, sim 4G thông qua hệ thống đặt vé trực tuyến Klook.',
        steps: ['Viết review lịch trình du lịch tự túc chi tiết (Phú Quốc, Thái Lan, Singapore)', 'Đặt link mua vé tham quan, vé tàu xe của Klook trực tiếp vào bài hướng dẫn', 'Nhận hoa hồng thụ động khi khách mua vé chuẩn bị cho chuyến đi.']
    },
    {
        id: 48, name: 'Airbnb Referral Program', category: 'passive', sub: 'Affiliate Lưu Trú', capital: 'no-capital',
        pot: '3M - 30M / tháng', diff: 'Dễ', url: 'https://www.airbnb.com',
        desc: 'Giới thiệu chủ nhà mới đăng ký cho thuê phòng trên Airbnb hoặc giới thiệu khách thuê nhà nhận điểm tín dụng du lịch giá trị.',
        steps: ['Chia sẻ mã giảm giá đặt phòng Airbnb cho hội nhóm đam mê du lịch', 'Học cách làm dịch vụ Co-host quản lý nhà hộ các chủ nhà bận rộn để nhận phần trăm doanh thu thực tế.']
    },
    {
        id: 49, name: 'Optimise Media', category: 'passive', sub: 'Affiliate Toàn Cầu', capital: 'no-capital',
        pot: '5M - 80M / tháng', diff: 'Trung bình', url: 'https://www.optimisemedia.com',
        desc: 'Mạng lưới affiliate đa quốc gia chất lượng cung cấp chiến dịch quảng cáo tài chính, bảo hiểm, du lịch từ các thương hiệu hàng đầu thế giới.',
        steps: ['Xác thực nguồn traffic sạch từ blog hoặc fanpage cá nhân', 'Lựa chọn các chiến dịch tài chính ngân hàng số tiện lợi', 'Nhận thanh toán minh bạch định kỳ hàng tháng bằng VNĐ.']
    },
    {
        id: 50, name: 'Săn Airdrop Crypto (Retroactive)', category: 'no-capital', sub: 'Thử Nghiệm Blockchain', capital: 'no-capital',
        pot: '0đ - 200M+ (Biến động)', diff: 'Khó', url: '#',
        desc: 'Trải nghiệm sớm các dự án tài chính phi tập trung, mạng lưới testnet để được tặng coin/token miễn phí khi dự án phát hành chính thức.',
        steps: ['Tạo ví tiền điện tử cá nhân an toàn (Metamask, TrustWallet)', 'Tham gia thực hiện các nhiệm vụ testnet, trải nghiệm swap, làm nhiệm vụ Galxe, Layer3', 'Theo dõi lịch phát hành token và claim thưởng phân phối.']
    }
];

// 12 High-Quality Freelance Jobs for simulation
const MOCK_JOBS = [
    {
        id: 101, title: 'Thiết kế landing page bán hàng khóa học', category: 'design', budget: 1500000,
        platform: 'Fiverr', duration: '3 ngày', difficulty: 'Dễ',
        desc: 'Cần thiết kế 1 landing page bằng Figma hoặc Canva giới thiệu khóa học lập trình cơ bản cho trẻ em. Yêu cầu giao diện màu sắc tươi sáng, năng động, tối ưu trên di động.',
        skills: ['Figma', 'UI Design', 'Landing Page']
    },
    {
        id: 102, title: 'Dịch thuật tài liệu kỹ thuật Anh - Việt (5000 từ)', category: 'translation', budget: 2200000,
        platform: 'Upwork', duration: '5 ngày', difficulty: 'Trung bình',
        desc: 'Cần biên dịch tài liệu hướng dẫn sử dụng thiết bị y tế đo điện tim từ tiếng Anh sang tiếng Việt. Yêu cầu dịch chính xác thuật ngữ chuyên ngành và trình bày chuẩn định dạng Word.',
        skills: ['Biên dịch', 'Tiếng Anh', 'Y học']
    },
    {
        id: 103, title: 'Xây dựng website bán hàng bằng React & Tailwind', category: 'it', budget: 8500000,
        platform: 'Upwork', duration: '10 ngày', difficulty: 'Khó',
        desc: 'Cần lập trình viên hoàn thiện trang web bán giày thể thao bao gồm trang chủ, trang chi tiết sản phẩm, giỏ hàng và thanh toán. Sử dụng Tailwind CSS, ReactJS, quản lý state bằng Redux hoặc Context API.',
        skills: ['ReactJS', 'Tailwind CSS', 'JavaScript']
    },
    {
        id: 104, title: 'Nhập liệu hóa đơn mua hàng lên file Excel', category: 'entry', budget: 600000,
        platform: 'Freelancer', duration: '2 ngày', difficulty: 'Dễ',
        desc: 'Có sẵn khoảng 300 hóa đơn dạng ảnh chụp, cần nhập các thông tin: Ngày, Mã hóa đơn, Tên công ty, Số tiền trước thuế, Thuế suất vào file mẫu Excel. Cam kết tính bảo mật dữ liệu.',
        skills: ['Excel', 'Data Entry', 'Cẩn thận']
    },
    {
        id: 105, title: 'Thiết kế Logo & Bộ nhận diện quán cafe Acoustic', category: 'design', budget: 4000000,
        platform: 'vLance', duration: '7 ngày', difficulty: 'Trung bình',
        desc: 'Cần thiết kế logo phong cách cổ điển, ấm cúng kèm 2 mẫu menu, thiết kế cốc và cardvisit cho quán cafe acoustic tại Hà Nội.',
        skills: ['Logo Design', 'Illustrator', 'Branding']
    },
    {
        id: 106, title: 'Viết 10 bài viết chuẩn SEO ngách Mỹ Phẩm', category: 'translation', budget: 1500000,
        platform: 'Fiverr', duration: '4 ngày', difficulty: 'Dễ',
        desc: 'Yêu cầu viết 10 bài content chia sẻ mẹo dưỡng da, review kem chống nắng, độ dài 800-1000 từ/bài, chuẩn SEO từ khóa chính phụ, không copy, văn phong tự nhiên.',
        skills: ['SEO Content', 'Copywriting', 'Mỹ phẩm']
    },
    {
        id: 107, title: 'Phát triển Chatbot Telegram báo giá vàng & crypto', category: 'it', budget: 3000000,
        platform: 'Fiverr', duration: '4 ngày', difficulty: 'Trung bình',
        desc: 'Lập trình bot Telegram bằng Python/Node.js, gọi API lấy dữ liệu giá vàng SJC và giá Coin (BTC, ETH, BNB) tự động trả về khi người dùng gõ lệnh /gia.',
        skills: ['Node.js', 'Python', 'Telegram API']
    },
    {
        id: 108, title: 'Trực Page chăm sóc khách hàng & chốt đơn online', category: 'entry', budget: 2500000,
        platform: 'Facebook', duration: '30 ngày', difficulty: 'Dễ',
        desc: 'Cần 1 bạn trực fanpage quần áo trẻ em, ca tối từ 18:00 - 22:30. Công việc là trả lời tin nhắn của khách theo mẫu sẵn, tạo đơn hàng trên phần mềm KiotViet. Lương cứng + thưởng đơn.',
        skills: ['Chăm sóc khách hàng', 'Tư vấn', 'KiotViet']
    },
    {
        id: 109, title: 'Lập trình App di động Flutter bán vé xem phim', category: 'it', budget: 15000000,
        platform: 'Upwork', duration: '15 ngày', difficulty: 'Khó',
        desc: 'Dự án yêu cầu code app đặt vé xem phim bằng Flutter cho cả iOS & Android, giao diện đẹp mắt, tích hợp cổng thanh toán MoMo/VNPAY và quét mã QR vé vào cổng.',
        skills: ['Flutter', 'Dart', 'Payment Gateway']
    },
    {
        id: 110, title: 'Chỉnh sửa dựng video Tiktok review đồ công nghệ (5 video)', category: 'design', budget: 1200000,
        platform: 'vLance', duration: '3 ngày', difficulty: 'Dễ',
        desc: 'Có sẵn video quay thô dài 5-10 phút. Cần dựng thành 5 video Tiktok ngắn dưới 60s, thêm sub chữ chạy sinh động, hiệu ứng âm thanh bắt tai, zoom-in zoom-out hiện đại.',
        skills: ['Capcut', 'Premiere Pro', 'Video Editing']
    }
];

// Recommended Tasks for Dashboard
const DAILY_TASKS_POOL = [
    { id: 't1', text: 'Ứng tuyển 1 công việc Freelance phù hợp năng lực', done: false, xp: '+20 XP', action: 'freelance' },
    { id: 't2', text: 'Tạo 1 link tiếp thị liên kết mới cho sản phẩm hot trend', done: false, xp: '+15 XP', action: 'affiliate' },
    { id: 't3', text: 'Mô phỏng 10 lượt click link Affiliate để nhận hoa hồng thử nghiệm', done: false, xp: '+25 XP', action: 'affiliate' },
    { id: 't4', text: 'Đọc hướng dẫn 3 nguồn kiếm tiền trong kho cẩm nang', done: false, xp: '+10 XP', action: 'resources' },
    { id: 't5', text: 'Đặt mục tiêu tài chính thông minh cho tháng đầu tiên', done: false, xp: '+5 XP', action: 'tracker' }
];

// ================= INITIALIZE STATE =================
function initDatabase() {
    const savedState = localStorage.getItem('earnhub_state');
    if (savedState) {
        try {
            state = JSON.parse(savedState);
            // Ensure necessary fields exist
            if (!state.earnings) state.earnings = [];
            if (!state.affiliateLinks) state.affiliateLinks = [];
            if (!state.completedDailyTasks) state.completedDailyTasks = [];
            if (state.appliedJobs === undefined) state.appliedJobs = 0;
            if (state.acceptedJobs === undefined) state.acceptedJobs = 0;
        } catch (e) {
            console.error("Lỗi parse LocalStorage:", e);
        }
    } else {
        saveToLocalStorage();
    }
}

function saveToLocalStorage() {
    localStorage.setItem('earnhub_state', JSON.stringify(state));
}

// ================= THEME MANAGER (DARK / LIGHT MODE) =================
function initTheme() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const darkIcon = document.getElementById('theme-toggle-dark-icon');
    const lightIcon = document.getElementById('theme-toggle-light-icon');

    // Sync theme on load
    if (state.theme === 'dark') {
        document.documentElement.classList.add('dark');
        document.documentElement.classList.remove('light');
        darkIcon.classList.remove('hidden');
        lightIcon.classList.add('hidden');
    } else {
        document.documentElement.classList.add('light');
        document.documentElement.classList.remove('dark');
        lightIcon.classList.remove('hidden');
        darkIcon.classList.add('hidden');
    }

    themeToggleBtn.addEventListener('click', () => {
        if (document.documentElement.classList.contains('dark')) {
            document.documentElement.classList.remove('dark');
            document.documentElement.classList.add('light');
            lightIcon.classList.remove('hidden');
            darkIcon.classList.add('hidden');
            state.theme = 'light';
        } else {
            document.documentElement.classList.remove('light');
            document.documentElement.classList.add('dark');
            darkIcon.classList.remove('hidden');
            lightIcon.classList.add('hidden');
            state.theme = 'dark';
        }
        saveToLocalStorage();
        
        // Re-render chart since grid colors/labels might change based on theme
        renderChart();
    });

    // Mobile Sidebar controls
    const sidebar = document.getElementById('sidebar');
    const openBtn = document.getElementById('open-sidebar-btn');
    const closeBtn = document.getElementById('close-sidebar-btn');

    openBtn.addEventListener('click', () => {
        sidebar.classList.remove('-translate-x-full');
    });

    closeBtn.addEventListener('click', () => {
        sidebar.classList.add('-translate-x-full');
    });
}

// ================= NAVIGATION MANAGER (TABS) =================
function initTabs() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetTab = item.getAttribute('data-tab');
            switchTab(targetTab);
            
            // Close mobile sidebar after click
            document.getElementById('sidebar').classList.add('-translate-x-full');
        });
    });
}

function switchTab(tabId) {
    // Update Active Navigation Item style
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        const itemTab = item.getAttribute('data-tab');
        if (itemTab === tabId) {
            item.className = "nav-item flex items-center w-full gap-3 px-4 py-3 text-sm font-semibold rounded-xl text-primary-600 bg-primary-50 dark:text-primary-500 dark:bg-primary-500/10 transition-all";
        } else {
            item.className = "nav-item flex items-center w-full gap-3 px-4 py-3 text-sm font-semibold rounded-xl text-gray-500 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-gray-800/50 transition-all";
        }
    });

    // Toggle Tab Content Visiblity
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => {
        if (content.id === tabId) {
            content.classList.add('active');
        } else {
            content.classList.remove('active');
        }
    });

    // Extra renders on specific tabs
    if (tabId === 'dashboard') {
        renderDashboard();
    } else if (tabId === 'freelance') {
        renderFreelanceJobs();
    } else if (tabId === 'affiliate') {
        renderAffiliate();
    } else if (tabId === 'resources') {
        renderResources();
    } else if (tabId === 'tracker') {
        renderGoalTracker();
    }
}

// ================= RENDERING ENGINE =================
function renderAll() {
    renderDashboard();
    renderFreelanceJobs();
    renderAffiliate();
    renderResources();
    renderGoalTracker();
}

// ================= TAB 1: DASHBOARD LOGIC =================
let earningChartInstance = null;

function initDashboard() {
    // This function sets up any dashboard specific elements
}

function renderDashboard() {
    // 1. Calculate and update quick statistics
    const totals = calculateEarningsStats();
    
    document.getElementById('dashboard-total-earned').innerText = formatCurrency(totals.total);
    document.getElementById('dashboard-month-earned').innerText = formatCurrency(totals.month);
    document.getElementById('dashboard-today-earned').innerText = formatCurrency(totals.today);
    
    // 2. Monthly goal progress updates
    const currentGoal = state.monthlyGoal || 15000000;
    document.getElementById('dashboard-monthly-goal').innerText = formatCurrency(currentGoal);
    
    const goalPercent = Math.min(Math.round((totals.month / currentGoal) * 100), 100);
    document.getElementById('dashboard-goal-percent').innerText = `Tiến độ: ${goalPercent}%`;
    document.getElementById('dashboard-goal-current').innerText = `${formatCurrency(totals.month)} / ${formatCurrency(currentGoal)}`;
    document.getElementById('dashboard-goal-progress').style.width = `${goalPercent}%`;

    // 3. Render Daily tasks list
    const todoListContainer = document.getElementById('dashboard-todo-list');
    todoListContainer.innerHTML = '';
    
    DAILY_TASKS_POOL.forEach(task => {
        const isDone = state.completedDailyTasks.includes(task.id);
        const div = document.createElement('div');
        div.className = `flex items-center justify-between p-3.5 rounded-xl border transition-all ${isDone ? 'bg-gray-50 border-gray-100 text-gray-400 dark:bg-gray-800/20 dark:border-gray-800' : 'bg-white border-gray-100 dark:bg-gray-800/50 dark:border-gray-800 hover:border-primary-500/30'}`;
        
        div.innerHTML = `
            <div class="flex items-center gap-3">
                <button onclick="toggleDailyTask('${task.id}')" class="w-5 h-5 rounded-md border flex items-center justify-center transition-all ${isDone ? 'bg-primary-500 border-primary-500 text-white' : 'border-gray-300 dark:border-gray-600 hover:border-primary-500'}">
                    ${isDone ? '<i class="fa-solid fa-check text-xs"></i>' : ''}
                </button>
                <span class="text-xs sm:text-sm font-semibold ${isDone ? 'line-through' : 'text-gray-700 dark:text-gray-300'}">${task.text}</span>
            </div>
            <div class="flex items-center gap-2">
                <span class="px-1.5 py-0.5 text-[10px] font-bold bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400 rounded">${task.xp}</span>
                ${!isDone ? `
                    <button onclick="switchTab('${task.action}')" class="p-1 text-gray-400 hover:text-primary-500 transition-all" title="Đi tới chức năng">
                        <i class="fa-solid fa-arrow-up-right-from-square text-xs"></i>
                    </button>
                ` : ''}
            </div>
        `;
        todoListContainer.appendChild(div);
    });

    // 4. Render Top Resources (Grid of 3 recommended methods)
    const topGrid = document.getElementById('top-methods-grid');
    topGrid.innerHTML = '';
    // Select 3 highly potential methods (Shopee Affiliate, Upwork, TikTok Shop Affiliate)
    const topMethods = RESOURCES_DB.filter(r => [1, 11, 13].includes(r.id));
    
    topMethods.forEach(method => {
        const card = document.createElement('div');
        card.className = "p-5 border border-gray-200 dark:border-darkBorder rounded-2xl bg-white dark:bg-darkCard hover:shadow-md transition-all flex flex-col justify-between";
        card.innerHTML = `
            <div>
                <div class="flex justify-between items-start mb-3">
                    <span class="px-2 py-0.5 text-[10px] font-bold bg-primary-50 text-primary-600 dark:bg-primary-500/10 dark:text-primary-400 rounded-full">${method.sub}</span>
                    <span class="text-[10px] font-bold text-yellow-600 bg-yellow-50 dark:bg-yellow-500/10 dark:text-yellow-400 px-2 py-0.5 rounded-full"><i class="fa-solid fa-star mr-1"></i>Độ khó: ${method.diff}</span>
                </div>
                <h4 class="font-black text-base">${method.name}</h4>
                <p class="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">${method.desc}</p>
                <div class="mt-3 text-xs flex justify-between font-bold">
                    <span class="text-gray-400">Thu nhập ước tính:</span>
                    <span class="text-primary-600 dark:text-primary-500">${method.pot}</span>
                </div>
            </div>
            <div class="mt-4 pt-3 border-t border-gray-100 dark:border-darkBorder flex gap-2">
                <button onclick="viewResourceDetail(${method.id})" class="flex-1 py-1.5 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 text-xs font-bold rounded-xl transition-all text-center">Hướng dẫn</button>
                <a href="${method.url}" target="_blank" class="flex-1 py-1.5 bg-primary-500 hover:bg-primary-600 text-white text-xs font-bold rounded-xl transition-all text-center flex items-center justify-center gap-1">Khám phá <i class="fa-solid fa-arrow-up-right-from-square text-[9px]"></i></a>
            </div>
        `;
        topGrid.appendChild(card);
    });

    // 5. Render Chart
    renderChart();
}

function calculateEarningsStats() {
    const now = new Date();
    const todayStr = formatDate(now);
    const thisMonth = now.getMonth();
    const thisYear = now.getFullYear();

    let total = 0;
    let today = 0;
    let month = 0;

    state.earnings.forEach(earn => {
        const amt = parseFloat(earn.amount);
        total += amt;

        if (earn.date === todayStr) {
            today += amt;
        }

        const earnDate = new Date(earn.date);
        if (earnDate.getMonth() === thisMonth && earnDate.getFullYear() === thisYear) {
            month += amt;
        }
    });

    return { total, today, month };
}

function toggleDailyTask(taskId) {
    const index = state.completedDailyTasks.indexOf(taskId);
    if (index > -1) {
        state.completedDailyTasks.splice(index, 1);
    } else {
        state.completedDailyTasks.push(taskId);
        Swal.fire({
            title: 'Tuyệt vời! 🎉',
            text: 'Bạn đã hoàn thành nhiệm vụ và tích lũy kinh nghiệm mmo!',
            icon: 'success',
            timer: 1500,
            showConfirmButton: false,
            toast: true,
            position: 'top-end'
        });
    }
    saveToLocalStorage();
    renderDashboard();
}

function renderChart() {
    const ctx = document.getElementById('earningChart');
    if (!ctx) return;

    // Get earnings of the last 7 days
    const last7Days = [];
    const last7DaysLabels = [];
    const last7DaysAmounts = [];

    for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const dateStr = formatDate(d);
        last7Days.push(dateStr);
        // Format label as Day/Month
        last7DaysLabels.push(`${d.getDate()}/${d.getMonth() + 1}`);
        
        // Sum earnings for this day
        const daySum = state.earnings
            .filter(e => e.date === dateStr)
            .reduce((sum, e) => sum + parseFloat(e.amount), 0);
        last7DaysAmounts.push(daySum);
    }

    const isDark = document.documentElement.classList.contains('dark');
    const gridColor = isDark ? '#334155' : '#f1f5f9';
    const textColor = isDark ? '#94a3b8' : '#64748b';

    if (earningChartInstance) {
        earningChartInstance.destroy();
    }

    earningChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: last7DaysLabels,
            datasets: [{
                label: 'Thu Nhập (VNĐ)',
                data: last7DaysAmounts,
                borderColor: '#10B981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                borderWidth: 3,
                tension: 0.3,
                fill: true,
                pointBackgroundColor: '#10B981',
                pointHoverRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `Thu nhập: ${formatCurrency(context.raw)}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        color: 'transparent'
                    },
                    ticks: {
                        color: textColor,
                        font: {
                            weight: 'bold'
                        }
                    }
                },
                y: {
                    grid: {
                        color: gridColor
                    },
                    ticks: {
                        color: textColor,
                        font: {
                            weight: 'bold'
                        },
                        callback: function(value) {
                            if (value >= 1000000) return (value / 1000000) + 'M';
                            if (value >= 1000) return (value / 1000) + 'K';
                            return value;
                        }
                    }
                }
            }
        }
    });
}

// ================= TAB 2: FREELANCE JOBS LOGIC =================
let activeCategory = 'all';

function initFreelanceJobs() {
    // Search input handler
    const searchInput = document.getElementById('job-search-input');
    searchInput.addEventListener('input', () => {
        renderFreelanceJobs();
    });

    // Filter categories click handlers
    const filters = document.querySelectorAll('#job-filters button');
    filters.forEach(btn => {
        btn.addEventListener('click', () => {
            filters.forEach(b => {
                b.className = "filter-btn px-4 py-2 text-sm font-semibold rounded-xl bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 dark:bg-darkCard dark:text-gray-400 dark:border-darkBorder dark:hover:bg-gray-800 transition-all";
            });
            btn.className = "filter-btn px-4 py-2 text-sm font-semibold rounded-xl bg-primary-500 text-white shadow-sm transition-all";
            activeCategory = btn.getAttribute('data-category');
            renderFreelanceJobs();
        });
    });
}

function refreshJobsList() {
    Swal.fire({
        title: 'Đang đồng bộ việc làm...',
        text: 'Đang tải danh sách việc mới từ các nền tảng freelance toàn cầu.',
        icon: 'info',
        timer: 1000,
        showConfirmButton: false,
        didOpen: () => {
            Swal.showLoading();
        }
    }).then(() => {
        renderFreelanceJobs();
        Swal.fire({
            title: 'Cập nhật thành công! ⚡',
            text: 'Đã cập nhật các việc làm remote mới nhất.',
            icon: 'success',
            timer: 1500,
            showConfirmButton: false,
            toast: true,
            position: 'top-end'
        });
    });
}

function renderFreelanceJobs() {
    const container = document.getElementById('job-list-container');
    const searchVal = document.getElementById('job-search-input').value.toLowerCase();
    
    // Update top applicant stats
    document.getElementById('stats-jobs-applied').innerText = state.appliedJobs;
    document.getElementById('stats-jobs-accepted').innerText = state.acceptedJobs;

    container.innerHTML = '';

    // Filter jobs
    const filteredJobs = MOCK_JOBS.filter(job => {
        const matchesCategory = activeCategory === 'all' || job.category === activeCategory;
        const matchesSearch = job.title.toLowerCase().includes(searchVal) || 
                              job.desc.toLowerCase().includes(searchVal) ||
                              job.skills.some(s => s.toLowerCase().includes(searchVal));
        return matchesCategory && matchesSearch;
    });

    if (filteredJobs.length === 0) {
        container.innerHTML = `
            <div class="bg-white dark:bg-darkCard border border-gray-200 dark:border-darkBorder rounded-2xl p-12 text-center text-gray-400">
                <i class="fa-solid fa-folder-open text-5xl mb-3 block"></i>
                Không tìm thấy công việc nào phù hợp với bộ lọc hiện tại. Thử lại với từ khóa khác nhé!
            </div>
        `;
        return;
    }

    filteredJobs.forEach(job => {
        const card = document.createElement('div');
        card.className = "bg-white dark:bg-darkCard dark:border-darkBorder border border-gray-200 p-6 rounded-2xl shadow-sm space-y-4 hover:shadow-md transition-all";
        
        let diffColor = "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400";
        if (job.difficulty === 'Trung bình') diffColor = "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400";
        if (job.difficulty === 'Khó') diffColor = "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400";

        const skillsHtml = job.skills.map(s => `<span class="px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-lg text-xs font-semibold">${s}</span>`).join('');

        card.innerHTML = `
            <div class="flex flex-col sm:flex-row justify-between items-start gap-2">
                <div>
                    <div class="flex items-center gap-2 flex-wrap">
                        <span class="px-2 py-0.5 text-xs font-bold bg-primary-100 text-primary-700 dark:bg-primary-500/10 dark:text-primary-400 rounded">${job.platform}</span>
                        <span class="px-2 py-0.5 text-xs font-bold rounded ${diffColor}">${job.difficulty}</span>
                        <span class="text-xs text-gray-400 font-semibold"><i class="fa-regular fa-clock mr-1"></i>Hạn: ${job.duration}</span>
                    </div>
                    <h3 class="font-black text-lg text-gray-800 dark:text-white mt-2">${job.title}</h3>
                </div>
                <div class="text-right sm:text-right w-full sm:w-auto">
                    <p class="text-xs text-gray-400 font-semibold">Ngân sách dự chi</p>
                    <p class="text-lg font-black text-primary-600 dark:text-primary-500">${formatCurrency(job.budget)}</p>
                </div>
            </div>
            
            <p class="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">${job.desc}</p>
            
            <div class="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-gray-100 dark:border-darkBorder">
                <div class="flex flex-wrap gap-1.5">
                    ${skillsHtml}
                </div>
                <button onclick="applyForJob(${job.id})" class="px-5 py-2 bg-primary-500 hover:bg-primary-600 text-white text-xs font-bold rounded-xl transition-all shadow-md shadow-primary-500/10 flex items-center gap-1.5">
                    Nộp Hồ Sơ (Apply) <i class="fa-solid fa-paper-plane text-[10px]"></i>
                </button>
            </div>
        `;
        container.appendChild(card);
    });
}

function applyForJob(jobId) {
    const job = MOCK_JOBS.find(j => j.id === jobId);
    if (!job) return;

    Swal.fire({
        title: 'Nộp hồ sơ Freelance',
        html: `
            <div class="text-left space-y-3">
                <p class="text-sm font-semibold">Công việc: <span class="text-primary-500">${job.title}</span></p>
                <p class="text-sm font-semibold">Ngân sách: <span class="text-green-500">${formatCurrency(job.budget)}</span></p>
                <div class="space-y-1">
                    <label class="block text-xs font-bold text-gray-400 uppercase">Viết Thư Chào Giá (Proposal) của bạn:</label>
                    <textarea id="swal-proposal" class="w-full p-3 text-sm border rounded-xl focus:ring-2 focus:ring-primary-500 dark:bg-gray-800 dark:border-gray-700 min-h-[100px]" placeholder="Chào anh/chị, tôi có 2 năm kinh nghiệm trong mảng này và đã từng thực hiện dự án tương tự..."></textarea>
                </div>
            </div>
        `,
        showCancelButton: true,
        confirmButtonText: 'Gửi Hồ Sơ',
        cancelButtonText: 'Hủy bỏ',
        customClass: {
            confirmButton: 'px-5 py-2.5 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-xl shadow-md transition-all',
            cancelButton: 'px-5 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold rounded-xl ml-3'
        },
        buttonsStyling: false,
        preConfirm: () => {
            const proposal = document.getElementById('swal-proposal').value;
            if (!proposal || proposal.trim().length < 10) {
                Swal.showValidationMessage('Vui lòng viết thư thầu chi tiết tối thiểu 10 ký tự!');
                return false;
            }
            return { proposal };
        }
    }).then((result) => {
        if (result.isConfirmed) {
            state.appliedJobs += 1;
            saveToLocalStorage();
            renderFreelanceJobs();

            // Simulate client review loader
            Swal.fire({
                title: 'Hồ sơ đã gửi! Đang chờ duyệt...',
                text: 'Khách hàng đang xem xét proposal của bạn.',
                icon: 'info',
                timer: 2000,
                showConfirmButton: false,
                didOpen: () => {
                    Swal.showLoading();
                }
            }).then(() => {
                // 50% success simulation
                const isApproved = Math.random() > 0.4;
                if (isApproved) {
                    state.acceptedJobs += 1;
                    
                    // Log the earnings!
                    const incomeItem = {
                        id: Date.now(),
                        date: formatDate(new Date()),
                        title: `Dự án Freelance: ${job.title}`,
                        source: 'Freelance',
                        amount: job.budget
                    };
                    state.earnings.unshift(incomeItem);
                    saveToLocalStorage();
                    
                    // Quick task update check
                    triggerDailyTaskDone('t1');

                    Swal.fire({
                        title: 'Chúc mừng! 🎉 Bạn đã trúng thầu!',
                        html: `
                            <div class="space-y-2">
                                <p class="text-sm">Khách hàng rất thích proposal của bạn và quyết định thuê bạn thực hiện dự án này.</p>
                                <p class="text-lg font-bold text-green-500">+ ${formatCurrency(job.budget)} đã được cộng vào tài khoản.</p>
                            </div>
                        `,
                        icon: 'success'
                    }).then(() => {
                        renderAll();
                    });
                } else {
                    Swal.fire({
                        title: 'Hồ sơ chưa được duyệt 😞',
                        text: 'Khách hàng đã lựa chọn đối tác khác. Đừng nản lòng, hãy tối ưu thư chào hàng và nộp các công việc khác nhé!',
                        icon: 'warning'
                    });
                }
            });
        }
    });
}

// ================= TAB 3: AFFILIATE LOGIC =================
function initAffiliate() {
    const affForm = document.getElementById('affiliate-form');
    affForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('aff-product-name').value;
        const originalUrl = document.getElementById('aff-original-url').value;
        const platform = document.getElementById('aff-platform').value;
        const commission = parseInt(document.getElementById('aff-commission').value);

        // Generate clean simulation shortened URL
        const randomSlug = Math.random().toString(36).substring(2, 8);
        const shortUrl = `earnhub.cc/aff/${randomSlug}`;

        const newLink = {
            id: Date.now(),
            name,
            originalUrl,
            shortUrl,
            platform,
            commission,
            clicks: 0,
            sales: 0,
            earned: 0
        };

        state.affiliateLinks.unshift(newLink);
        
        // Quick task update check
        triggerDailyTaskDone('t2');

        saveToLocalStorage();
        renderAffiliate();
        affForm.reset();

        Swal.fire({
            title: 'Tạo link thành công! 🥳',
            html: `
                <div class="text-left space-y-2">
                    <p class="text-xs font-bold text-gray-400 uppercase">Link rút gọn tiếp thị:</p>
                    <div class="flex items-center gap-2 p-2 bg-gray-100 dark:bg-gray-800 rounded-xl">
                        <span class="text-sm font-bold text-primary-500 overflow-x-auto select-all flex-1">${shortUrl}</span>
                        <button onclick="copyToClipboard('${shortUrl}')" class="px-2.5 py-1 bg-primary-500 text-white rounded text-xs font-bold hover:bg-primary-600 transition-all">Copy</button>
                    </div>
                </div>
            `,
            icon: 'success'
        });
    });
}

function renderAffiliate() {
    const listContainer = document.getElementById('affiliate-list-container');
    const emptyState = document.getElementById('affiliate-empty-state');
    
    listContainer.innerHTML = '';

    if (state.affiliateLinks.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    } else {
        emptyState.classList.add('hidden');
    }

    state.affiliateLinks.forEach(link => {
        const row = document.createElement('tr');
        row.className = "hover:bg-gray-50/50 dark:hover:bg-gray-800/20";
        row.innerHTML = `
            <td class="py-3.5 pr-2 max-w-[200px] truncate">
                <p class="font-bold text-gray-800 dark:text-white truncate" title="${link.name}">${link.name}</p>
                <span class="text-[10px] text-gray-400 font-medium truncate block" title="${link.originalUrl}">${link.originalUrl}</span>
            </td>
            <td class="py-3.5 px-2 font-semibold">
                <span class="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded-lg text-xs text-gray-600 dark:text-gray-300">${link.platform}</span>
            </td>
            <td class="py-3.5 px-2">
                <div class="flex items-center gap-1">
                    <span class="text-xs font-bold text-secondary-500 select-all">${link.shortUrl}</span>
                    <button onclick="copyToClipboard('${link.shortUrl}')" class="text-gray-400 hover:text-secondary-500 p-1 transition-all">
                        <i class="fa-regular fa-copy"></i>
                    </button>
                </div>
            </td>
            <td class="py-3.5 px-2 text-center font-bold">${link.clicks}</td>
            <td class="py-3.5 px-2 text-center font-bold text-blue-500">${link.sales}</td>
            <td class="py-3.5 px-2 text-right font-black text-green-500">${formatCurrency(link.earned)}</td>
            <td class="py-3.5 pl-2 text-right">
                <div class="flex items-center justify-end gap-1.5">
                    <button onclick="simulateTraffic(${link.id})" class="p-1.5 bg-primary-500/10 text-primary-500 hover:bg-primary-500 hover:text-white rounded-lg transition-all" title="Giả lập traffic & clicks">
                        <i class="fa-solid fa-chart-line"></i>
                    </button>
                    <button onclick="deleteAffiliateLink(${link.id})" class="p-1.5 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-lg transition-all" title="Xóa link">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            </td>
        `;
        listContainer.appendChild(row);
    });
}

function simulateTraffic(linkId) {
    const link = state.affiliateLinks.find(l => l.id === linkId);
    if (!link) return;

    // Simulate traffic activity
    Swal.fire({
        title: 'Bắt đầu gửi traffic giả lập...',
        text: 'Đang chia sẻ link lên các mạng xã hội để kiểm tra lượt tương tác của người xem.',
        icon: 'info',
        timer: 1500,
        showConfirmButton: false,
        didOpen: () => {
            Swal.showLoading();
        }
    }).then(() => {
        // Mock random traffic outcomes: 10 to 45 clicks, and potentially some purchases
        const addClicks = Math.floor(Math.random() * 35) + 10;
        // 15% conversion chance per click
        const addSales = Math.floor(addClicks * (Math.random() * 0.1));
        
        // Calculate simulated commission earnings
        // We simulate a mock average cart value of 250,000 VND
        const avgCartValue = 250000;
        const addEarned = Math.round(addSales * avgCartValue * (link.commission / 100));

        link.clicks += addClicks;
        link.sales += addSales;
        link.earned += addEarned;

        // Save simulated clicks/sales state
        saveToLocalStorage();

        // Check if daily task to simulate clicks is completed
        if (addClicks >= 10) {
            triggerDailyTaskDone('t3');
        }

        if (addSales > 0 && addEarned > 0) {
            // Log commission to actual wallet earnings!
            const incomeItem = {
                id: Date.now(),
                date: formatDate(new Date()),
                title: `Hoa hồng tiếp thị: ${link.name} (${addSales} đơn hàng)`,
                source: 'Affiliate',
                amount: addEarned
            };
            state.earnings.unshift(incomeItem);
            saveToLocalStorage();

            Swal.fire({
                title: 'Tuyệt vời! Doanh thu nổ súng! 💸',
                html: `
                    <div class="space-y-2">
                        <p class="text-sm">Chiến dịch của bạn nhận được <b>+${addClicks} clicks</b>.</p>
                        <p class="text-sm">Chuyển đổi thành công <b>+${addSales} đơn hàng</b>!</p>
                        <p class="text-lg font-black text-green-500">+${formatCurrency(addEarned)} đã được lưu vào ví thu nhập của bạn.</p>
                    </div>
                `,
                icon: 'success'
            }).then(() => {
                renderAll();
            });
        } else {
            Swal.fire({
                title: 'Ghi nhận click thành công 📈',
                text: `Hệ thống tiếp thị của bạn thu về thêm +${addClicks} clicks kiểm thử, nhưng chưa chuyển đổi thành đơn hàng đợt này. Hãy tiếp tục chia sẻ nhé!`,
                icon: 'info'
            }).then(() => {
                renderAll();
            });
        }
    });
}

function deleteAffiliateLink(linkId) {
    Swal.fire({
        title: 'Bạn có chắc chắn?',
        text: 'Hành động này sẽ xóa vĩnh viễn liên kết tiếp thị này và dữ liệu clicks liên quan.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Đồng ý xóa',
        cancelButtonText: 'Hủy bỏ',
        customClass: {
            confirmButton: 'px-5 py-2.5 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl shadow-md transition-all',
            cancelButton: 'px-5 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold rounded-xl ml-3'
        },
        buttonsStyling: false
    }).then((result) => {
        if (result.isConfirmed) {
            state.affiliateLinks = state.affiliateLinks.filter(l => l.id !== linkId);
            saveToLocalStorage();
            renderAffiliate();
            Swal.fire({
                title: 'Đã xóa!',
                text: 'Liên kết tiếp thị đã được dọn dẹp sạch sẽ.',
                icon: 'success',
                timer: 1500,
                showConfirmButton: false,
                toast: true,
                position: 'top-end'
            });
        }
    });
}

// ================= TAB 4: RESOURCES LOGIC =================
let activeResFilter = 'all';

function initResources() {
    const resFilters = document.querySelectorAll('.res-filter-btn');
    resFilters.forEach(btn => {
        btn.addEventListener('click', () => {
            resFilters.forEach(b => {
                b.className = "res-filter-btn px-3.5 py-1.5 text-xs font-bold rounded-xl bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 dark:bg-darkCard dark:text-gray-400 dark:border-darkBorder dark:hover:bg-gray-800 transition-all shadow-sm";
            });
            btn.className = "res-filter-btn px-3.5 py-1.5 text-xs font-bold rounded-xl bg-primary-500 text-white transition-all shadow-sm";
            activeResFilter = btn.getAttribute('data-filter');
            renderResources();
        });
    });
}

function renderResources() {
    const container = document.getElementById('resources-grid-container');
    container.innerHTML = '';

    const filteredResources = RESOURCES_DB.filter(res => {
        if (activeResFilter === 'all') return true;
        if (activeResFilter === 'passive') return res.category === 'passive';
        if (activeResFilter === 'active') return res.category === 'active';
        if (activeResFilter === 'no-capital') return res.capital === 'no-capital';
        return true;
    });

    filteredResources.forEach(res => {
        const card = document.createElement('div');
        card.className = "p-5 border border-gray-200 dark:border-darkBorder rounded-2xl bg-white dark:bg-darkCard hover:shadow-md transition-all flex flex-col justify-between";
        
        let diffColor = "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400";
        if (res.diff === 'Trung bình') diffColor = "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400";
        if (res.diff === 'Khó' || res.diff === 'Cực Khó') diffColor = "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400";

        card.innerHTML = `
            <div class="space-y-3">
                <div class="flex justify-between items-start">
                    <span class="px-2.5 py-1 text-[10px] font-bold bg-primary-100 text-primary-700 dark:bg-primary-500/10 dark:text-primary-400 rounded-full uppercase tracking-wider">${res.sub}</span>
                    <span class="px-2 py-0.5 text-[10px] font-bold rounded-full ${diffColor}"><i class="fa-solid fa-circle-exclamation mr-1"></i>${res.diff}</span>
                </div>
                <h3 class="font-black text-lg">${res.name}</h3>
                <p class="text-xs text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-3">${res.desc}</p>
                <div class="pt-2 flex flex-col gap-1 text-xs font-semibold">
                    <div class="flex justify-between">
                        <span class="text-gray-400">Tiềm năng thu nhập:</span>
                        <span class="text-primary-600 dark:text-primary-400">${res.pot}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-gray-400">Yêu cầu vốn:</span>
                        <span class="text-green-600 dark:text-green-400">0 VNĐ (Miễn phí)</span>
                    </div>
                </div>
            </div>
            <div class="mt-5 pt-3 border-t border-gray-100 dark:border-darkBorder flex gap-2">
                <button onclick="viewResourceDetail(${res.id})" class="flex-1 py-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 text-xs font-bold rounded-xl transition-all">
                    <i class="fa-solid fa-graduation-cap mr-1"></i> Xem Chi Tiết
                </button>
                <a href="${res.url}" target="_blank" class="px-3 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-xl text-xs font-bold flex items-center justify-center transition-all">
                    <i class="fa-solid fa-arrow-up-right-from-square"></i>
                </a>
            </div>
        `;
        container.appendChild(card);
    });
}

function viewResourceDetail(id) {
    const res = RESOURCES_DB.find(r => r.id === id);
    if (!res) return;

    // Build the list of steps
    const stepsHtml = res.steps.map((step, idx) => `
        <div class="flex gap-3">
            <div class="flex items-center justify-center w-6 h-6 rounded-full bg-primary-500 text-white font-bold text-xs shrink-0">${idx + 1}</div>
            <p class="text-sm font-semibold text-gray-700 dark:text-gray-300 mt-0.5">${step}</p>
        </div>
    `).join('');

    Swal.fire({
        title: `Cẩm Nang Hướng Dẫn: ${res.name}`,
        html: `
            <div class="text-left space-y-4">
                <div class="p-4 bg-gray-50 dark:bg-gray-800/40 border dark:border-gray-800 rounded-2xl">
                    <p class="text-xs text-gray-400 font-bold uppercase mb-1">Mô tả tổng quan</p>
                    <p class="text-sm font-medium leading-relaxed">${res.desc}</p>
                </div>
                <div>
                    <h4 class="font-black text-sm text-primary-500 uppercase tracking-wider mb-3"><i class="fa-solid fa-list-check mr-1"></i> Các bước triển khai thực tế</h4>
                    <div class="space-y-3.5">
                        ${stepsHtml}
                    </div>
                </div>
            </div>
        `,
        confirmButtonText: 'Đã hiểu & Bắt đầu làm ngay',
        customClass: {
            confirmButton: 'w-full py-2.5 bg-primary-500 hover:bg-primary-600 text-white font-black rounded-xl shadow-md transition-all'
        },
        buttonsStyling: false
    });

    // Mark daily task read-resources as done
    triggerDailyTaskDone('t4');
}

// ================= TAB 5: GOAL TRACKER LOGIC =================
function initGoalTracker() {
    // Save setting goal
    const goalInput = document.getElementById('setting-monthly-goal');
    if (goalInput) {
        goalInput.value = state.monthlyGoal;
    }

    // Manual Log Income Submit
    const manualForm = document.getElementById('log-income-form');
    manualForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const title = document.getElementById('log-title').value;
        const amount = parseFloat(document.getElementById('log-amount').value);
        const source = document.getElementById('log-source').value;

        addIncome(title, amount, source);
        manualForm.reset();
    });

    // Modal manual Log Income Submit
    const modalForm = document.getElementById('modal-log-income-form');
    modalForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const title = document.getElementById('modal-log-title').value;
        const amount = parseFloat(document.getElementById('modal-log-amount').value);
        const source = document.getElementById('modal-log-source').value;

        addIncome(title, amount, source);
        modalForm.reset();
        closeLogIncomeModal();
    });
}

function renderGoalTracker() {
    const listContainer = document.getElementById('income-history-list');
    const emptyState = document.getElementById('income-empty-state');
    
    listContainer.innerHTML = '';

    if (state.earnings.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    } else {
        emptyState.classList.add('hidden');
    }

    // Sort earnings by date desc
    const sortedEarnings = [...state.earnings].sort((a, b) => new Date(b.date) - new Date(a.date));

    sortedEarnings.forEach(earn => {
        const row = document.createElement('tr');
        row.className = "hover:bg-gray-50/50 dark:hover:bg-gray-800/20";
        
        let srcIcon = '<i class="fa-solid fa-coins text-yellow-500"></i>';
        if (earn.source === 'Freelance') srcIcon = '<i class="fa-solid fa-briefcase text-blue-500"></i>';
        if (earn.source === 'Affiliate') srcIcon = '<i class="fa-solid fa-share-nodes text-green-500"></i>';
        if (earn.source === 'Youtube/Blog') srcIcon = '<i class="fa-solid fa-play text-red-500"></i>';

        row.innerHTML = `
            <td class="py-3.5 pr-2 font-semibold text-xs text-gray-500 dark:text-gray-400">${earn.date}</td>
            <td class="py-3.5 px-2 font-bold text-gray-800 dark:text-white max-w-[250px] truncate" title="${earn.title}">${earn.title}</td>
            <td class="py-3.5 px-2">
                <span class="flex items-center gap-1.5 text-xs font-semibold">
                    ${srcIcon} ${earn.source}
                </span>
            </td>
            <td class="py-3.5 pl-2 text-right font-black text-primary-600 dark:text-primary-500">+ ${formatCurrency(earn.amount)}</td>
            <td class="py-3.5 pl-2 text-right">
                <button onclick="deleteIncomeRecord(${earn.id})" class="p-1.5 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-lg transition-all" title="Xóa giao dịch">
                    <i class="fa-solid fa-trash-can text-xs"></i>
                </button>
            </td>
        `;
        listContainer.appendChild(row);
    });
}

function saveMonthlyGoalSetting() {
    const goalVal = parseFloat(document.getElementById('setting-monthly-goal').value);
    if (!goalVal || goalVal < 100000) {
        Swal.fire({
            title: 'Lỗi cấu hình',
            text: 'Vui lòng đặt mục tiêu hợp lệ tối thiểu 100,000 VNĐ!',
            icon: 'error'
        });
        return;
    }

    state.monthlyGoal = goalVal;
    
    // Mark setting goal daily task done
    triggerDailyTaskDone('t5');

    saveToLocalStorage();
    renderAll();

    Swal.fire({
        title: 'Cài đặt thành công! 🎯',
        text: `Mục tiêu tài chính tháng mới đã cập nhật thành ${formatCurrency(goalVal)}. Hãy nỗ lực đạt được nó nhé!`,
        icon: 'success',
        timer: 2000,
        showConfirmButton: false
    });
}

function addIncome(title, amount, source) {
    const newItem = {
        id: Date.now(),
        date: formatDate(new Date()),
        title,
        amount,
        source
    };

    state.earnings.unshift(newItem);
    saveToLocalStorage();
    renderAll();

    Swal.fire({
        title: 'Ghi thu nhập thành công! 💰',
        text: `+ ${formatCurrency(amount)} đã được ghi nhận vào tổng thu nhập.`,
        icon: 'success',
        timer: 1500,
        showConfirmButton: false,
        toast: true,
        position: 'top-end'
    });
}

function deleteIncomeRecord(recordId) {
    Swal.fire({
        title: 'Bạn muốn xóa bản ghi này?',
        text: 'Hành động này sẽ khấu trừ trực tiếp số tiền này khỏi các báo cáo tổng quan.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Đồng ý xóa',
        cancelButtonText: 'Hủy bỏ',
        customClass: {
            confirmButton: 'px-5 py-2.5 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl shadow-md transition-all',
            cancelButton: 'px-5 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold rounded-xl ml-3'
        },
        buttonsStyling: false
    }).then((result) => {
        if (result.isConfirmed) {
            state.earnings = state.earnings.filter(e => e.id !== recordId);
            saveToLocalStorage();
            renderAll();
            Swal.fire({
                title: 'Đã xóa hoàn tất!',
                icon: 'success',
                timer: 1500,
                showConfirmButton: false,
                toast: true,
                position: 'top-end'
            });
        }
    });
}

function clearAllIncomeHistory() {
    Swal.fire({
        title: 'Xóa toàn bộ lịch sử?',
        text: 'Lưu ý: Tất cả lịch sử dòng tiền kiếm được sẽ bị Reset về 0đ và không thể khôi phục.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Có, reset toàn bộ',
        cancelButtonText: 'Hủy bỏ',
        customClass: {
            confirmButton: 'px-5 py-2.5 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl shadow-md transition-all',
            cancelButton: 'px-5 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold rounded-xl ml-3'
        },
        buttonsStyling: false
    }).then((result) => {
        if (result.isConfirmed) {
            state.earnings = [];
            state.appliedJobs = 0;
            state.acceptedJobs = 0;
            state.completedDailyTasks = [];
            saveToLocalStorage();
            renderAll();
            Swal.fire({
                title: 'Đã khôi phục cài đặt gốc!',
                icon: 'success',
                timer: 1500,
                showConfirmButton: false,
                toast: true,
                position: 'top-end'
            });
        }
    });
}

// ================= GLOBAL HELPER UTILITIES =================
function triggerDailyTaskDone(taskId) {
    if (!state.completedDailyTasks.includes(taskId)) {
        state.completedDailyTasks.push(taskId);
        saveToLocalStorage();
    }
}

function formatCurrency(num) {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' })
        .format(num)
        .replace('₫', 'đ');
}

function formatDate(date) {
    const yyyy = date.getFullYear();
    let mm = date.getMonth() + 1;
    let dd = date.getDate();

    if (dd < 10) dd = '0' + dd;
    if (mm < 10) mm = '0' + mm;

    return yyyy + '-' + mm + '-' + dd;
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        Swal.fire({
            title: 'Đã sao chép! 📋',
            text: `Liên kết ${text} sẵn sàng để chia sẻ.`,
            icon: 'success',
            timer: 1200,
            showConfirmButton: false,
            toast: true,
            position: 'top-end'
        });
    }).catch(err => {
        console.error('Không thể copy: ', err);
    });
}

// Modal functions
function openLogIncomeModal() {
    const modal = document.getElementById('log-income-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    setTimeout(() => {
        modal.firstElementChild.classList.remove('scale-95');
        modal.firstElementChild.classList.add('scale-100');
    }, 10);
}

function closeLogIncomeModal() {
    const modal = document.getElementById('log-income-modal');
    modal.firstElementChild.classList.remove('scale-100');
    modal.firstElementChild.classList.add('scale-95');
    setTimeout(() => {
        modal.classList.remove('flex');
        modal.classList.add('hidden');
    }, 150);
}
