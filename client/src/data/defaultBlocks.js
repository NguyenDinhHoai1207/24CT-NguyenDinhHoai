export const DEFAULT_LAYOUT = {
  title: 'Ứng Dụng MERN Tùy Biến Giao Diện',
  slug: 'default',
  theme: {
    fontFamily: 'Inter',
    primaryColor: '#6366f1',
    secondaryColor: '#3b82f6',
    bgColor: '#f8fafc',
    darkMode: false
  },
  blocks: [
    {
      id: 'block-hero-1',
      type: 'hero',
      tagline: '✨ NỀN TẢNG THIẾT KẾ MERN STACK',
      title: 'Tạo Giao Diện App Đẹp & Tùy Biến Trực Tiếp',
      subtitle: 'Trải nghiệm chỉnh sửa giao diện tương tác với React, Node.js và MongoDB. Bạn có thể bấm trực tiếp vào bất kỳ văn bản nào để chỉnh sửa nội dung tức thì!',
      buttonText: 'Bắt Đầu Ngay 🚀',
      buttonLink: '#features',
      secondaryButtonText: 'Khám Phá Tính Năng',
      secondaryButtonLink: '#preview',
      imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop',
      bgColor: '#ffffff',
      textColor: '#0f172a',
      accentColor: '#6366f1',
      align: 'center',
      paddingY: 'py-20',
      items: [],
      customClasses: ''
    },
    {
      id: 'block-stats-1',
      type: 'stats',
      tagline: '',
      title: 'Số Liệu Nổi Bật',
      subtitle: '',
      buttonText: '',
      buttonLink: '#',
      imageUrl: '',
      bgColor: '#f1f5f9',
      textColor: '#0f172a',
      accentColor: '#6366f1',
      align: 'center',
      paddingY: 'py-12',
      items: [
        { id: 'st-1', value: '99.9%', label: 'Độ Tin Cậy Uptime', desc: 'Hạ tầng MERN Stack tối ưu tốc độ' },
        { id: 'st-2', value: '10x', label: 'Tốc Độ Phát Triển', desc: 'Kéo thả và chỉnh sửa trực tiếp' },
        { id: 'st-3', value: '50K+', label: 'Giao Diện Được Tạo', desc: 'Được tin dùng bởi các lập trình viên' },
        { id: 'st-4', value: '100%', label: 'Mã Nguồn Mở', desc: 'Tự do tùy biến theo nhu cầu của bạn' }
      ],
      customClasses: ''
    },
    {
      id: 'block-features-1',
      type: 'features',
      tagline: '⚡ TÍNH NĂNG ĐỘT PHÁ',
      title: 'Mọi Thứ Bạn Cần Để Tùy Chỉnh Giao Diện',
      subtitle: 'Được xây dựng trên nền tảng React 18, Tailwind CSS, Express và MongoDB cho hiệu suất mượt mà nhất.',
      buttonText: '',
      buttonLink: '#',
      imageUrl: '',
      bgColor: '#ffffff',
      textColor: '#0f172a',
      accentColor: '#6366f1',
      align: 'center',
      paddingY: 'py-16',
      items: [
        {
          id: 'feat-1',
          icon: 'Sparkles',
          title: 'Chỉnh Sửa Trực Tiếp (In-Place Edit)',
          desc: 'Chỉ cần nhấp chuột vào văn bản, tiêu đề hoặc nút bấm để sửa nội dung ngay trên trang mà không cần vào menu phức tạp.'
        },
        {
          id: 'feat-2',
          icon: 'Layers',
          title: 'Quản Lý Khối UI Linh Hoạt',
          desc: 'Thêm mới, đổi thứ tự (Lên/Xuống), nhân bản hoặc xóa các khối giao diện chỉ với 1 click.'
        },
        {
          id: 'feat-3',
          icon: 'Palette',
          title: 'Bảng Điều Khiển Phong Cách',
          desc: 'Tùy chỉnh màu nền, màu chữ, kích thước lề, căn lề văn bản và kiểu viền cho từng thành phần giao diện.'
        },
        {
          id: 'feat-4',
          icon: 'Database',
          title: 'Đồng Bộ MongoDB & REST API',
          desc: 'Lưu trữ bố cục hoàn chỉnh vào MongoDB thông qua Express backend. Hỗ trợ tự động fallback khi offline.'
        },
        {
          id: 'feat-5',
          icon: 'Smartphone',
          title: 'Xem Trước Đa Thiết Bị',
          desc: 'Chuyển đổi tức thì giữa chế độ xem Desktop, Tablet và Mobile để đảm bảo giao diện luôn hoàn hảo.'
        },
        {
          id: 'feat-6',
          icon: 'Download',
          title: 'Xuất Mã Nguồn HTML & JSON',
          desc: 'Xuất nhanh trang web thành mã HTML/Tailwind độc lập để nhúng vào dự án hoặc chia sẻ file JSON bố cục.'
        }
      ],
      customClasses: ''
    },
    {
      id: 'block-cta-1',
      type: 'cta',
      tagline: '🔥 BẮT ĐẦU NGAY HÔM NAY',
      title: 'Sẵn Sàng Xây Dựng Ứng Dụng Của Riêng Bạn?',
      subtitle: 'Tham gia cùng hàng ngàn nhà phát triển đang sử dụng MERN Stack để hiện thực hóa ý tưởng nhanh chóng.',
      buttonText: 'Tạo Dự Án Ngay ⚡',
      buttonLink: '#',
      secondaryButtonText: 'Xem Hướng Dẫn',
      secondaryButtonLink: '#',
      imageUrl: '',
      bgColor: '#4f46e5',
      textColor: '#ffffff',
      accentColor: '#38bdf8',
      align: 'center',
      paddingY: 'py-20',
      items: [],
      customClasses: ''
    },
    {
      id: 'block-pricing-1',
      type: 'pricing',
      tagline: '💎 BẢNG GIÁ LINH HOẠT',
      title: 'Chọn Gói Phù Hợp Cho Doanh Nghiệp',
      subtitle: 'Không phí ẩn. Nâng cấp hoặc hủy gói bất kỳ lúc nào.',
      buttonText: '',
      buttonLink: '#',
      imageUrl: '',
      bgColor: '#ffffff',
      textColor: '#0f172a',
      accentColor: '#6366f1',
      align: 'center',
      paddingY: 'py-16',
      items: [
        {
          id: 'pr-1',
          name: 'Cơ Bản (Starter)',
          price: 'Miễn Phí',
          period: '/vĩnh viễn',
          highlight: false,
          badge: '',
          features: ['Tối đa 3 trang giao diện', 'Chỉnh sửa trực quan cơ bản', 'Xuất file JSON', 'Hỗ trợ cộng đồng'],
          buttonText: 'Dùng Thử Miễn Phí'
        },
        {
          id: 'pr-2',
          name: 'Chuyên Nghiệp (Pro)',
          price: '299.000₫',
          period: '/tháng',
          highlight: true,
          badge: 'Phổ Biến Nhất ⭐',
          features: ['Không giới hạn trang', 'Lưu trữ MongoDB Cloud', 'Xuất mã nguồn HTML/Tailwind', 'Tùy biến CSS nâng cao', 'Hỗ trợ ưu tiên 24/7'],
          buttonText: 'Nâng Cấp Gói Pro'
        },
        {
          id: 'pr-3',
          name: 'Doanh Nghiệp (Enterprise)',
          price: 'Liên Hệ',
          period: '/dự án',
          highlight: false,
          badge: '',
          features: ['Mã nguồn tự triển khai (On-premise)', 'Tích hợp API tùy chỉnh', 'Phân quyền nhóm phát triển', 'Bảo mật chuẩn Enterprise', 'Kỹ sư hỗ trợ riêng'],
          buttonText: 'Liên Hệ Báo Giá'
        }
      ],
      customClasses: ''
    },
    {
      id: 'block-testimonials-1',
      type: 'testimonials',
      tagline: '💬 ĐÁNH GIÁ TỪ NGƯỜI DÙNG',
      title: 'Khách Hàng Nói Gì Về Chúng Tôi',
      subtitle: 'Xem cảm nhận của các kỹ sư và chuyên viên sản phẩm sau khi sử dụng trình chỉnh sửa.',
      buttonText: '',
      buttonLink: '#',
      imageUrl: '',
      bgColor: '#f8fafc',
      textColor: '#0f172a',
      accentColor: '#6366f1',
      align: 'center',
      paddingY: 'py-16',
      items: [
        {
          id: 'tm-1',
          quote: 'Giao diện chỉnh sửa rất trực quan và tốc độ phản hồi cực nhanh. Chúng tôi tiết kiệm được 70% thời gian dựng landing page.',
          author: 'Nguyễn Văn An',
          role: 'Lead Full-Stack Engineer @ TechCorp',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
          rating: 5
        },
        {
          id: 'tm-2',
          quote: 'Khả năng đồng bộ MongoDB và lưu trữ linh hoạt giúp việc tích hợp vào hệ sinh thái ứng dụng của chúng tôi trở nên dễ dàng vô cùng.',
          author: 'Trần Minh Tuấn',
          role: 'Product Manager @ StartupVN',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
          rating: 5
        }
      ],
      customClasses: ''
    },
    {
      id: 'block-contact-1',
      type: 'contact',
      tagline: '📬 LIÊN HỆ VỚI CHÚNG TÔI',
      title: 'Gửi Phản Hồi Hoặc Yêu Cầu Hợp Tác',
      subtitle: 'Chúng tôi luôn lắng nghe và phản hồi mọi thắc mắc trong vòng 24 giờ.',
      buttonText: 'Gửi Tin Nhắn ✉️',
      buttonLink: '#',
      imageUrl: '',
      bgColor: '#ffffff',
      textColor: '#0f172a',
      accentColor: '#6366f1',
      align: 'center',
      paddingY: 'py-16',
      items: [],
      customClasses: ''
    },
    {
      id: 'block-faq-1',
      type: 'faq',
      tagline: '❓ HỎI ĐÁP THƯỜNG GẶP',
      title: 'Câu Hỏi Thường Gặp',
      subtitle: 'Giải đáp những thắc mắc phổ biến về việc sử dụng và triển khai hệ thống.',
      buttonText: '',
      buttonLink: '#',
      imageUrl: '',
      bgColor: '#f8fafc',
      textColor: '#0f172a',
      accentColor: '#6366f1',
      align: 'center',
      paddingY: 'py-16',
      items: [
        {
          id: 'faq-1',
          question: 'Làm thế nào để lưu bố cục vào MongoDB?',
          answer: 'Bạn chỉ cần nhấn nút "Lưu Giao Diện" ở góc trên bên phải thanh công cụ. Hệ thống sẽ tự động gọi API POST/PUT đến Express Backend để lưu vào MongoDB.'
        },
        {
          id: 'faq-2',
          question: 'Nếu tôi chưa cài đặt MongoDB thì sao?',
          answer: 'Server đã được tích hợp chế độ Hybrid Fallback thông minh. Mọi thay đổi sẽ được lưu vào file JSON cục bộ trên server, đảm bảo ứng dụng luôn chạy 100% không bị gián đoạn.'
        },
        {
          id: 'faq-3',
          question: 'Tôi có thể xuất trang thành mã HTML riêng biệt không?',
          answer: 'Có! Bấm vào biểu tượng "Xuất Code (Export)" trên thanh công cụ để sao chép mã HTML/Tailwind hoàn chỉnh hoặc tải về file HTML để đưa lên bất kỳ hosting nào.'
        }
      ],
      customClasses: ''
    },
    {
      id: 'block-footer-1',
      type: 'footer',
      tagline: '',
      title: 'MERN Editable App',
      subtitle: 'Nền tảng tạo và chỉnh sửa giao diện web hiện đại với React, Node.js, Express và MongoDB.',
      buttonText: '',
      buttonLink: '#',
      imageUrl: '',
      bgColor: '#0f172a',
      textColor: '#f8fafc',
      accentColor: '#6366f1',
      align: 'left',
      paddingY: 'py-12',
      items: [
        {
          id: 'col-1',
          title: 'Sản Phẩm',
          links: ['Tính Năng', 'Bảng Giá', 'Mẫu Giao Diện', 'Tài Liệu Hướng Dẫn']
        },
        {
          id: 'col-2',
          title: 'Công Nghệ',
          links: ['React 18', 'Node.js & Express', 'MongoDB & Mongoose', 'Tailwind CSS']
        },
        {
          id: 'col-3',
          title: 'Về Chúng Tôi',
          links: ['Giới Thiệu', 'Blog Công Nghệ', 'Liên Hệ', 'Chính Sách Bảo Mật']
        }
      ],
      customClasses: ''
    }
  ]
};

export const BLOCK_TEMPLATES = [
  {
    type: 'hero',
    name: 'Hero Banner',
    description: 'Tiêu đề lớn, hình ảnh, nút bấm CTA và nhãn nổi bật',
    icon: 'Sparkles',
    category: 'Header',
    create: () => ({
      id: `hero-${Date.now()}`,
      type: 'hero',
      tagline: '✨ GIẢI PHÁP ĐỘT PHÁ',
      title: 'Xây Dựng Giao Diện Đỉnh Cao Trong Vài Phút',
      subtitle: 'Trải nghiệm chỉnh sửa giao diện trực quan thế hệ mới. Click trực tiếp vào văn bản để chỉnh sửa tức thì.',
      buttonText: 'Bắt Đầu Ngay 🚀',
      buttonLink: '#',
      secondaryButtonText: 'Tìm Hiểu Thêm',
      secondaryButtonLink: '#',
      imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop',
      bgColor: '#ffffff',
      textColor: '#0f172a',
      accentColor: '#6366f1',
      align: 'center',
      paddingY: 'py-20',
      items: [],
      customClasses: ''
    })
  },
  {
    type: 'features',
    name: 'Danh Sách Tính Năng (Features)',
    description: 'Lưới 3 cột hoặc 4 cột giới thiệu lợi ích sản phẩm',
    icon: 'Layers',
    category: 'Content',
    create: () => ({
      id: `features-${Date.now()}`,
      type: 'features',
      tagline: '⚡ TÍNH NĂNG MẠNH MẼ',
      title: 'Đầy Đủ Công Cụ Cho Dự Án',
      subtitle: 'Tối ưu hóa quy trình làm việc với các khối giao diện được thiết kế sẵn sàng.',
      buttonText: '',
      buttonLink: '#',
      imageUrl: '',
      bgColor: '#f8fafc',
      textColor: '#0f172a',
      accentColor: '#6366f1',
      align: 'center',
      paddingY: 'py-16',
      items: [
        { id: `f-${Date.now()}-1`, icon: 'Zap', title: 'Tốc Độ Vượt Trội', desc: 'Tải trang siêu tốc với React 18 và Vite build system hiện đại.' },
        { id: `f-${Date.now()}-2`, icon: 'Shield', title: 'Bảo Mật Cao Cấp', desc: 'Xác thực chuẩn REST API kết hợp cơ sở dữ liệu MongoDB an toàn.' },
        { id: `f-${Date.now()}-3`, icon: 'Smartphone', title: 'Chuẩn Responsive', desc: 'Hiển thị mượt mà hoàn hảo trên mọi kích thước điện thoại, tablet, desktop.' }
      ],
      customClasses: ''
    })
  },
  {
    type: 'stats',
    name: 'Số Liệu & Thống Kê (Stats)',
    description: 'Hiển thị các con số ấn tượng, số liệu kinh doanh',
    icon: 'BarChart3',
    category: 'Content',
    create: () => ({
      id: `stats-${Date.now()}`,
      type: 'stats',
      tagline: '',
      title: 'Con Số Nói Lên Tất Cả',
      subtitle: '',
      buttonText: '',
      buttonLink: '#',
      imageUrl: '',
      bgColor: '#1e293b',
      textColor: '#ffffff',
      accentColor: '#38bdf8',
      align: 'center',
      paddingY: 'py-14',
      items: [
        { id: `st-${Date.now()}-1`, value: '99.9%', label: 'Uptime Cam Kết', desc: 'Hệ thống vận hành liên tục' },
        { id: `st-${Date.now()}-2`, value: '10K+', label: 'Người Dùng Tích Cực', desc: 'Đến từ hơn 30 quốc gia' },
        { id: `st-${Date.now()}-3`, value: '4.9/5', label: 'Điểm Đánh Giá', desc: 'Hơn 1.200 lượt nhận xét 5 sao' }
      ],
      customClasses: ''
    })
  },
  {
    type: 'cta',
    name: 'Kêu Gọi Hành Động (CTA)',
    description: 'Khung thông điệp nổi bật thúc đẩy người dùng đăng ký/mua hàng',
    icon: 'Megaphone',
    category: 'Marketing',
    create: () => ({
      id: `cta-${Date.now()}`,
      type: 'cta',
      tagline: '🚀 KHÔNG CẦN CHỜ ĐỢI',
      title: 'Nâng Tầm Trải Nghiệm Khách Hàng Ngay Hôm Nay',
      subtitle: 'Đăng ký nhận tư vấn miễn phí hoặc trải nghiệm bản dùng thử 14 ngày đầy đủ tính năng.',
      buttonText: 'Bắt Đầu Miễn Phí ⚡',
      buttonLink: '#',
      secondaryButtonText: 'Liên Hệ Đội Ngũ',
      secondaryButtonLink: '#',
      imageUrl: '',
      bgColor: '#4f46e5',
      textColor: '#ffffff',
      accentColor: '#38bdf8',
      align: 'center',
      paddingY: 'py-16',
      items: [],
      customClasses: ''
    })
  },
  {
    type: 'pricing',
    name: 'Bảng Giá (Pricing Table)',
    description: 'Thẻ so sánh các gói dịch vụ và bảng giá',
    icon: 'CreditCard',
    category: 'Marketing',
    create: () => ({
      id: `pricing-${Date.now()}`,
      type: 'pricing',
      tagline: '💎 BẢNG GIÁ MINH BẠCH',
      title: 'Lựa Chọn Gói Dịch Vụ Phù Hợp',
      subtitle: 'Linh hoạt nâng cấp hoặc thay đổi gói theo quy mô dự án của bạn.',
      buttonText: '',
      buttonLink: '#',
      imageUrl: '',
      bgColor: '#ffffff',
      textColor: '#0f172a',
      accentColor: '#6366f1',
      align: 'center',
      paddingY: 'py-16',
      items: [
        {
          id: `p-${Date.now()}-1`,
          name: 'Cơ Bản (Starter)',
          price: '0₫',
          period: '/tháng',
          highlight: false,
          badge: '',
          features: ['1 Dự án cá nhân', 'Chỉnh sửa trực quan', 'Cộng đồng hỗ trợ'],
          buttonText: 'Dùng Miễn Phí'
        },
        {
          id: `p-${Date.now()}-2`,
          name: 'Cao Cấp (Pro)',
          price: '199.000₫',
          period: '/tháng',
          highlight: true,
          badge: 'Khuyên Dùng 🔥',
          features: ['Không giới hạn dự án', 'Lưu trữ MongoDB Cloud', 'Xuất code HTML/Tailwind', 'Hỗ trợ 24/7'],
          buttonText: 'Đăng Ký Gói Pro'
        }
      ],
      customClasses: ''
    })
  },
  {
    type: 'testimonials',
    name: 'Lời Chứng Thực (Testimonials)',
    description: 'Đánh giá, nhận xét, trích dẫn từ khách hàng',
    icon: 'MessageSquareQuote',
    category: 'Social Proof',
    create: () => ({
      id: `testi-${Date.now()}`,
      type: 'testimonials',
      tagline: '💬 ĐÁNH GIÁ THỰC TẾ',
      title: 'Được Khách Hàng Yêu Thích',
      subtitle: 'Khám phá trải nghiệm thực tế từ các chuyên gia phát triển ứng dụng.',
      buttonText: '',
      buttonLink: '#',
      imageUrl: '',
      bgColor: '#f8fafc',
      textColor: '#0f172a',
      accentColor: '#6366f1',
      align: 'center',
      paddingY: 'py-16',
      items: [
        {
          id: `t-${Date.now()}-1`,
          quote: 'Một công cụ tuyệt vời giúp tôi xây dựng giao diện MERN stack chỉ trong tích tắc. Chỉnh sửa văn bản trực tiếp siêu tiện lợi!',
          author: 'Lê Hoàng Nam',
          role: 'Full-Stack Developer @ FinTech Asia',
          avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop',
          rating: 5
        }
      ],
      customClasses: ''
    })
  },
  {
    type: 'contact',
    name: 'Form Liên Hệ (Contact Form)',
    description: 'Biểu mẫu nhập liệu để khách hàng gửi tin nhắn',
    icon: 'Mail',
    category: 'Forms',
    create: () => ({
      id: `contact-${Date.now()}`,
      type: 'contact',
      tagline: '📬 LIÊN HỆ TRỰC TIẾP',
      title: 'Gửi Tin Nhắn Cho Chúng Tôi',
      subtitle: 'Điền thông tin bên dưới và đội ngũ hỗ trợ sẽ phản hồi bạn sớm nhất.',
      buttonText: 'Gửi Tin Nhắn Ngay 🚀',
      buttonLink: '#',
      imageUrl: '',
      bgColor: '#ffffff',
      textColor: '#0f172a',
      accentColor: '#6366f1',
      align: 'center',
      paddingY: 'py-16',
      items: [],
      customClasses: ''
    })
  },
  {
    type: 'faq',
    name: 'Hỏi Đáp FAQ',
    description: 'Danh sách các câu hỏi thường gặp dạng đóng mở Accordion',
    icon: 'HelpCircle',
    category: 'Content',
    create: () => ({
      id: `faq-${Date.now()}`,
      type: 'faq',
      tagline: '❓ GIẢI ĐÁP THẮC MẮC',
      title: 'Những Câu Hỏi Thường Gặp',
      subtitle: 'Tìm câu trả lời nhanh cho những thắc mắc phổ biến nhất.',
      buttonText: '',
      buttonLink: '#',
      imageUrl: '',
      bgColor: '#f8fafc',
      textColor: '#0f172a',
      accentColor: '#6366f1',
      align: 'center',
      paddingY: 'py-16',
      items: [
        { id: `faq-${Date.now()}-1`, question: 'Tôi có thể tải mã nguồn về không?', answer: 'Có, bạn có thể xuất toàn bộ mã HTML & Tailwind hoặc xuất định dạng JSON bất kỳ lúc nào.' },
        { id: `faq-${Date.now()}-2`, question: 'Làm sao để thay đổi màu sắc tổng thể?', answer: 'Chọn bảng màu ở thanh công cụ phía trên hoặc mở bảng Properties bên phải để tùy chỉnh màu riêng cho từng khối.' }
      ],
      customClasses: ''
    })
  },
  {
    type: 'footer',
    name: 'Chân Trang (Footer)',
    description: 'Menu điều hướng, thông tin bản quyền và liên kết chân trang',
    icon: 'LayoutTemplate',
    category: 'Footer',
    create: () => ({
      id: `footer-${Date.now()}`,
      type: 'footer',
      tagline: '',
      title: 'MERN Editable App',
      subtitle: 'Giải pháp tạo giao diện web thông minh với Node.js, React và MongoDB.',
      buttonText: '',
      buttonLink: '#',
      imageUrl: '',
      bgColor: '#0f172a',
      textColor: '#f8fafc',
      accentColor: '#6366f1',
      align: 'left',
      paddingY: 'py-12',
      items: [
        { id: `col-${Date.now()}-1`, title: 'Sản Phẩm', links: ['Tính Năng', 'Bảng Giá', 'Hướng Dẫn'] },
        { id: `col-${Date.now()}-2`, title: 'Pháp Lý', links: ['Điều Khoản', 'Bảo Mật', 'Liên Hệ'] }
      ],
      customClasses: ''
    })
  }
];

export const THEME_PRESETS = [
  { id: 'indigo', name: 'Indigo Modern', primaryColor: '#6366f1', secondaryColor: '#3b82f6', bgColor: '#f8fafc', textColor: '#0f172a' },
  { id: 'emerald', name: 'Emerald Nature', primaryColor: '#10b981', secondaryColor: '#059669', bgColor: '#f0fdf4', textColor: '#064e3b' },
  { id: 'sunset', name: 'Crimson Sunset', primaryColor: '#f43f5e', secondaryColor: '#fb7185', bgColor: '#fff1f2', textColor: '#881337' },
  { id: 'midnight', name: 'Midnight Cyber', primaryColor: '#8b5cf6', secondaryColor: '#06b6d4', bgColor: '#0f172a', textColor: '#f8fafc' },
  { id: 'minimal', name: 'Minimalist Dark', primaryColor: '#2563eb', secondaryColor: '#64748b', bgColor: '#18181b', textColor: '#fafafa' }
];