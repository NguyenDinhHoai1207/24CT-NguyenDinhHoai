import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Item } from '../models/Item.js';
import { getDBStatus } from '../config/db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const fallbackItemsPath = path.join(__dirname, '../../data/fallback_items.json');

const getVietnamTimestamp = () => {
  const now = new Date();
  const vietnamTime = new Date(now.getTime() + 7 * 60 * 60 * 1000);
  return `${vietnamTime.toISOString().slice(0, -1)}+07:00`;
};

const INITIAL_ITEMS = [
  {
    _id: 'item-1',
    title: 'Kế hoạch triển khai Marketing sản phẩm',
    category: 'Marketing',
    status: 'In Progress',
    priority: 'Low',
    value: 1200,
    assignee: 'Nguyễn Marketing',
    dueDate: '2026-09-15',
    description: 'Chiến dịch quảng bá ra mắt phiên bản mới trên đa nền tảng mạng xã hội và email marketing.'
  },
  {
    _id: 'item-2',
    title: 'Thiết kế giao diện UI/UX App Mobile',
    category: 'Design',
    status: 'Completed',
    priority: 'High',
    value: 1500,
    assignee: 'Trần Designer',
    dueDate: '2026-08-20',
    description: 'Hoàn thiện toàn bộ Figma prototype và design system cho ứng dụng di động.'
  },
  {
    _id: 'item-3',
    title: 'Phát triển REST API với Node.js & Express',
    category: 'Development',
    status: 'Completed',
    priority: 'Urgent',
    value: 2000,
    assignee: 'Lê Backend',
    dueDate: '2026-08-25',
    description: 'Xây dựng kiến trúc microservices và xác thực JWT token cho hệ thống.'
  },
  {
    _id: 'item-4',
    title: 'Tối ưu hóa truy vấn MongoDB Database',
    category: 'Development',
    status: 'In Progress',
    priority: 'High',
    value: 700,
    assignee: 'Phạm DBA',
    dueDate: '2026-09-01',
    description: 'Thiết lập Indexing và Aggregate pipeline để giảm tải thời gian truy xuất dữ liệu.'
  },
  {
    _id: 'item-5',
    title: 'Khảo sát ý kiến người dùng thử nghiệm',
    category: 'Research',
    status: 'Pending',
    priority: 'Medium',
    value: 0,
    assignee: 'Hoàng QA',
    dueDate: '2026-09-10',
    description: 'Thu thập phản hồi từ 50 khách hàng đầu tiên về trải nghiệm giao diện người dùng.'
  }
];

const ensureFallbackFile = () => {
  const dir = path.dirname(fallbackItemsPath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(fallbackItemsPath)) {
    fs.writeFileSync(fallbackItemsPath, JSON.stringify(INITIAL_ITEMS, null, 2), 'utf8');
  }
};

const readItems = () => {
  ensureFallbackFile();
  try {
    const raw = fs.readFileSync(fallbackItemsPath, 'utf8');
    return JSON.parse(raw);
  } catch {
    return INITIAL_ITEMS;
  }
};

const writeItems = (data) => {
  ensureFallbackFile();
  fs.writeFileSync(fallbackItemsPath, JSON.stringify(data, null, 2), 'utf8');
};

// GET /api/items
export const getItems = async (req, res) => {
  try {
    if (getDBStatus()) {
      let count = await Item.countDocuments();
      if (count === 0) {
        await Item.insertMany(INITIAL_ITEMS);
      }
      const items = await Item.find().sort({ createdAt: -1 });
      return res.json({ success: true, storage: 'mongodb', data: items });
    } else {
      const items = readItems();
      return res.json({ success: true, storage: 'local_file', data: items });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/items
export const createItem = async (req, res) => {
  try {
    const { title, category, status, priority, value, assignee, dueDate, description } = req.body;
    if (!title) {
      return res.status(400).json({ success: false, message: 'Tiêu đề không được để trống!' });
    }

    if (getDBStatus()) {
      const newItem = await Item.create({
        title,
        category: category || 'General',
        status: status || 'Pending',
        priority: priority || 'Medium',
        value: Number(value) || 0,
        assignee: assignee || 'Admin',
        dueDate: dueDate || '',
        description: description || ''
      });
      return res.json({ success: true, storage: 'mongodb', data: newItem, message: 'Thêm mục mới thành công!' });
    } else {
      const items = readItems();
      const timestamp = getVietnamTimestamp();
      const newItem = {
        _id: `item-${Date.now()}`,
        title,
        category: category || 'General',
        status: status || 'Pending',
        priority: priority || 'Medium',
        value: Number(value) || 0,
        assignee: assignee || 'Admin',
        dueDate: dueDate || '',
        description: description || '',
        createdAt: timestamp,
        updatedAt: timestamp
      };
      items.unshift(newItem);
      writeItems(items);
      return res.json({ success: true, storage: 'local_file', data: newItem, message: 'Thêm mục mới thành công!' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// PUT /api/items/:id
export const updateItem = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    if (getDBStatus()) {
      const updated = await Item.findByIdAndUpdate(id, updateData, { new: true });
      if (!updated) {
        return res.status(404).json({ success: false, message: 'Không tìm thấy mục cần sửa!' });
      }
      return res.json({ success: true, storage: 'mongodb', data: updated, message: 'Cập nhật thành công!' });
    } else {
      const items = readItems();
      const idx = items.findIndex((it) => it._id === id);
      if (idx === -1) {
        return res.status(404).json({ success: false, message: 'Không tìm thấy mục cần sửa!' });
      }
      items[idx] = {
        ...items[idx],
        ...updateData,
        updatedAt: getVietnamTimestamp()
      };
      writeItems(items);
      return res.json({ success: true, storage: 'local_file', data: items[idx], message: 'Cập nhật thành công!' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE /api/items/:id
export const deleteItem = async (req, res) => {
  try {
    const { id } = req.params;
    if (getDBStatus()) {
      await Item.findByIdAndDelete(id);
      return res.json({ success: true, storage: 'mongodb', message: 'Đã xóa mục thành công!' });
    } else {
      let items = readItems();
      items = items.filter((it) => it._id !== id);
      writeItems(items);
      return res.json({ success: true, storage: 'local_file', message: 'Đã xóa mục thành công!' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/items/reset
export const resetItems = async (req, res) => {
  try {
    if (getDBStatus()) {
      await Item.deleteMany({});
      const items = await Item.insertMany(INITIAL_ITEMS);
      return res.json({ success: true, storage: 'mongodb', data: items, message: 'Đã khôi phục dữ liệu mẫu!' });
    } else {
      writeItems(INITIAL_ITEMS);
      return res.json({ success: true, storage: 'local_file', data: INITIAL_ITEMS, message: 'Đã khôi phục dữ liệu mẫu!' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};