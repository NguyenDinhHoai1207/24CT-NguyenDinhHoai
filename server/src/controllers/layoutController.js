import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Layout } from '../models/Layout.js';
import { getDBStatus } from '../config/db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const fallbackFilePath = path.join(__dirname, '../../data/fallback_layouts.json');

// Dữ liệu mẫu ban đầu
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

// Đảm bảo file fallback tồn tại
const ensureFallbackFile = () => {
  const dir = path.dirname(fallbackFilePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(fallbackFilePath)) {
    fs.writeFileSync(fallbackFilePath, JSON.stringify([DEFAULT_LAYOUT], null, 2), 'utf8');
  }
};

const readFallbackData = () => {
  ensureFallbackFile();
  try {
    const raw = fs.readFileSync(fallbackFilePath, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    return [DEFAULT_LAYOUT];
  }
};

const writeFallbackData = (data) => {
  ensureFallbackFile();
  fs.writeFileSync(fallbackFilePath, JSON.stringify(data, null, 2), 'utf8');
};

// GET /api/layouts/current
export const getCurrentLayout = async (req, res) => {
  try {
    const slug = req.query.slug || 'default';
    if (getDBStatus()) {
      let layout = await Layout.findOne({ slug });
      if (!layout) {
        layout = await Layout.create(DEFAULT_LAYOUT);
      }
      return res.json({ success: true, storage: 'mongodb', data: layout });
    } else {
      const list = readFallbackData();
      let layout = list.find((item) => item.slug === slug) || list[0] || DEFAULT_LAYOUT;
      return res.json({ success: true, storage: 'local_file', data: layout });
    }
  } catch (error) {
    console.error('Error fetching layout:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/layouts
export const saveLayout = async (req, res) => {
  try {
    const { title, slug = 'default', theme, blocks } = req.body;
    if (getDBStatus()) {
      const updated = await Layout.findOneAndUpdate(
        { slug },
        { title, slug, theme, blocks },
        { new: true, upsert: true, setDefaultsOnInsert: true }
      );
      return res.json({
        success: true,
        storage: 'mongodb',
        message: 'Lưu giao diện vào MongoDB thành công!',
        data: updated
      });
    } else {
      const list = readFallbackData();
      const index = list.findIndex((item) => item.slug === slug);
      const newLayout = {
        title: title || 'Trang Web Của Tôi',
        slug,
        theme: theme || DEFAULT_LAYOUT.theme,
        blocks: blocks || [],
        updatedAt: new Date().toISOString()
      };
      if (index >= 0) {
        list[index] = { ...list[index], ...newLayout };
      } else {
        list.push(newLayout);
      }
      writeFallbackData(list);
      return res.json({
        success: true,
        storage: 'local_file',
        message: 'Lưu giao diện vào bộ nhớ cục bộ thành công!',
        data: newLayout
      });
    }
  } catch (error) {
    console.error('Error saving layout:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/layouts/reset
export const resetLayout = async (req, res) => {
  try {
    const slug = req.body.slug || 'default';
    if (getDBStatus()) {
      await Layout.findOneAndDelete({ slug });
      const created = await Layout.create(DEFAULT_LAYOUT);
      return res.json({
        success: true,
        storage: 'mongodb',
        message: 'Đã khôi phục giao diện mẫu ban đầu!',
        data: created
      });
    } else {
      writeFallbackData([DEFAULT_LAYOUT]);
      return res.json({
        success: true,
        storage: 'local_file',
        message: 'Đã khôi phục giao diện mẫu ban đầu!',
        data: DEFAULT_LAYOUT
      });
    }
  } catch (error) {
    console.error('Error resetting layout:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};
